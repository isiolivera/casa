"""Arma los collages de looks con el mismo estilo de los 53 originales.

Uso, desde la carpeta ropa/:
  python3 estilo/componer.py look-62        un look (o varios)
  python3 estilo/componer.py --todos        todos

Lee ropa.json. Cada look trae "composicion": lista de [id, x, y] en cm, en orden
de dibujo (lo ultimo queda encima). x = centro de la prenda, y = borde superior.
Cada prenda trae "alto_cm", su alto real aproximado. Necesita Pillow y numpy.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageFilter

R = Path(__file__).resolve().parent.parent
W, H, S = 900, 1200, 6.45  # lienzo en px y px por cm (139,5 x 186 cm)
D = json.loads((R / 'ropa.json').read_text(encoding='utf-8'))
P = {p['id']: p for p in D['prendas']}


def fondo():
    rng = np.random.default_rng(1)
    b = np.full((H, W, 3), (219, 211, 200), float) + rng.normal(0, 1.1, (H, W, 1))
    y, x = np.mgrid[0:H, 0:W]
    b *= (1.03 - .06 * ((x / W + y / H) / 2))[..., None]
    return Image.fromarray(b.clip(0, 255).astype('uint8'))


def componer(look):
    c = fondo()
    for k, x, y in look['composicion']:
        im = Image.open(R / P[k]['imagen']).convert('RGBA')
        im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 25)).getbbox())
        h = round(P[k]['alto_cm'] * S)
        im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
        pos = (round(x * S - im.width / 2), round(y * S))
        a = Image.new('L', (W, H))
        a.paste(im.getchannel('A'), pos)
        # sombra amplia y suave, mas una corta de contacto
        for dx, dy, bl, op in [(4, 7, 8.5, .30), (1, 2, 2.5, .25)]:
            s = ImageChops.offset(a, dx, dy).filter(ImageFilter.GaussianBlur(bl))
            c.paste((58, 46, 36), (0, 0), s.point(lambda v: int(v * op)))
        c.paste(im.convert('RGB'), pos, im.getchannel('A'))
    c.save(R / look['imagen'], quality=88)


if __name__ == '__main__':
    q = sys.argv[1:]
    for l in D['looks']:
        if '--todos' in q or l['id'] in q:
            componer(l)
            print(l['imagen'])
