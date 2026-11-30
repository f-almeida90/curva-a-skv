"""Gera gestao/index.html (arquivo único, offline) a partir de gestao/src.html.
Embute os scripts compartilhados e as fontes IBM Plex em base64.
Uso: python3 tools/build_gestao.py"""
import base64, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
src = (R / 'gestao/src.html').read_text(encoding='utf-8')
fontes = [('Plex', 400, 'ibm-plex-sans-latin-400-normal'), ('Plex', 500, 'ibm-plex-sans-latin-500-normal'), ('Plex', 600, 'ibm-plex-sans-latin-600-normal'),
          ('PlexC', 600, 'ibm-plex-sans-condensed-latin-600-normal'), ('PlexM', 400, 'ibm-plex-mono-latin-400-normal'), ('PlexM', 500, 'ibm-plex-mono-latin-500-normal')]
css = ''.join("@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:%d;font-display:swap}\n" %
              (f, base64.b64encode((R / 'fonts' / (n + '.woff2')).read_bytes()).decode(), w) for f, w, n in fontes)
src = src.replace('/*INLINE-FONTS*/', css)
src = re.sub(r'/\*INLINE:(.+?)\*/', lambda m: (R / 'gestao' / m.group(1)).resolve().read_text(encoding='utf-8'), src)
(R / 'gestao/index.html').write_text(src, encoding='utf-8')
print('gestao/index.html', len(src) // 1024, 'KB')
