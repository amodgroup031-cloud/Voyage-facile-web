import json, sys, base64, pathlib
from playwright.sync_api import sync_playwright

import os
HERE = pathlib.Path(__file__).resolve().parent
IMG = pathlib.Path(os.environ.get('VF_IMG','/tmp/vf-www/img'))
OUT = pathlib.Path(os.environ.get('VF_OUT','/tmp/gt-out'))
OUT.mkdir(parents=True, exist_ok=True)

def b64(p):
    p = pathlib.Path(p)
    mime = 'image/png' if p.suffix == '.png' else ('image/webp' if p.suffix == '.webp' else 'image/jpeg')
    return f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode()

LOGO = b64(HERE / 'logo-guinee-tours.jpg')

PLANE = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>'
WA = '<svg viewBox="0 0 32 32" width="1em" height="1em" fill="currentColor"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.4z"/></svg>'

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;font-family:Montserrat,Poppins,sans-serif;background:#0A3326;color:#fff;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.bg.blur{filter:blur(28px) brightness(.55) saturate(1.2);transform:scale(1.15)}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,32,24,.85) 0%,rgba(5,32,24,.35) 12%,rgba(10,51,38,0) 24%,rgba(10,51,38,0) 36%,rgba(10,51,38,.75) 50%,#0A3326 62%,#0A3326 100%)}
.top{position:absolute;top:48px;left:56px;right:56px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:20px;background:rgba(5,32,24,.82);padding:14px 30px 14px 14px;border-radius:32px;box-shadow:0 8px 30px rgba(0,0,0,.3)}
.brand img{width:104px;height:104px;border-radius:22px;object-fit:cover;box-shadow:0 8px 30px rgba(0,0,0,.35)}
.brand .n{font-weight:800;font-size:40px;letter-spacing:2px;line-height:1}
.brand .s{font-weight:700;font-size:19px;letter-spacing:5px;color:#D4AF37;margin-top:8px}
.chip{background:#D4AF37;color:#052018;font-weight:800;font-size:24px;letter-spacing:3px;padding:14px 26px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.card{position:absolute;top:185px;left:50%;transform:translateX(-50%) rotate(-2deg);width:500px;height:530px;border-radius:36px;background-size:cover;background-position:center;border:10px solid #fff;box-shadow:0 30px 60px rgba(0,0,0,.45)}
.card:after{content:"";position:absolute;right:-34px;top:-34px;width:96px;height:96px;border-radius:50%;background:#D4AF37;}
.plane{position:absolute;right:-16px;top:-14px;z-index:2;font-size:56px;color:#fff;transform:rotate(45deg)}
.txt{position:absolute;left:64px;right:64px;bottom:250px}
.kick{font-weight:700;font-size:30px;color:#D4AF37;letter-spacing:1px;margin-bottom:14px;text-transform:uppercase}
h1{font-weight:900;font-size:92px;line-height:1.02;letter-spacing:-1px}
h1 .o{color:#D4AF37}
p.sub{font-weight:500;font-size:34px;line-height:1.35;margin-top:22px;color:#E6EFE9}
.foot{position:absolute;left:0;right:0;bottom:0;height:200px;padding:0 64px;display:flex;align-items:center;justify-content:space-between;background:#052018;border-top:6px solid #D4AF37}
.cta{white-space:nowrap;background:#D4AF37;color:#052018;font-weight:800;font-size:32px;padding:26px 36px;border-radius:20px;display:flex;align-items:center;gap:14px}
.wa{text-align:right}
.wa .l{font-size:22px;font-weight:600;color:#A9C2B4;letter-spacing:2px}
.wa .num{white-space:nowrap;font-size:42px;font-weight:800;display:flex;align-items:center;gap:12px;justify-content:flex-end;margin-top:6px}
.wa .num svg{color:#25D366}
"""

def html(ad):
    photo = b64(HERE / ad['photo'] if ad['photo']=='arafat-real.jpg' else IMG / ad['photo'])
    if ad.get('mode') == 'card':
        visual = f'<div class="bg blur" style="background-image:url({photo})"></div><div class="shade"></div><div class="card" style="background-image:url({photo})"><div class="plane">{PLANE}</div></div>'
    else:
        visual = f'<div class="bg" style="background-image:url({photo});height:900px;bottom:auto;background-position:{ad.get("pos","center")}"></div><div class="shade"></div>'
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>
{visual}
<div class="top"><div class="brand"><img src="{LOGO}"><div><div class="n">GUINEE TOURS</div><div class="s">AND TRAVELS SARL</div></div></div><div class="chip">{ad['chip']}</div></div>
<div class="txt"><div class="kick">{ad.get('kick','')}</div><h1>{ad['title']}</h1><p class="sub">{ad['sub']}</p></div>
<div class="foot"><div class="cta"><span style="display:inline-flex;transform:rotate(90deg)">{PLANE}</span> {ad.get('cta','Demandez votre prix')}</div><div class="wa"><div class="l">RÉPONSE RAPIDE</div><div class="num">{WA} Écrivez-nous</div></div></div>
</body></html>"""

def render(ads):
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1080, 'height': 1350})
        for ad in ads:
            pg.set_content(html(ad), wait_until='load')
            pg.wait_for_timeout(150)
            pg.screenshot(path=str(OUT / f"{ad['id']}.png"))
        b.close()

if __name__ == '__main__':
    ads = json.load(open(sys.argv[1]))
    render(ads)
    print('ok', len(ads))
