# the small maps in the 3D world window: tools/thumbs/worlds.jpg, 6 across and 5 down, in the order of tools/worlds3.js.   python3 tools/worldpics.py
import sys, io, base64; sys.path.insert(0,'/home/claude/gds/test/both')
from m1 import *
from PIL import Image
LAND={'rolling':('meadowland',4),'knife':('alpine',2),'marble':('blossomland',3),'squares':('canyonland',2),'rain3':('steppe',1),'scree':('badlands',1),'lava3':('lavaland',2),'cracks3':('savanna',2),'plates3':('beachland',1),'isles3':('beachland',3),'craters3':('moonland',1),'dunes3':('dunes',1),'river3':('farmland',2),'canyons3':('outback',1),'mesas3':('canyonland',1),'karst':('bamboogrove',1),'fjords':('taiga',2),'spots3':('candyland',2),'frost3':('snowfield',1),'steps3':('basaltland',1),'hedges':('farmland',1),'hollows':('shroomland',1),'blocks3':('meadowland',1),'village3':('autumnwood',2),'rings3':('chalkcliff',1),'tiles3':('farmland',1),'climates':('meadowland',1),'spiral3':('alpine',1),'julia3':('coralreef',1),'delta':('mangrove',1)}
with sync_playwright() as p:
    b,pg=open_page(p); pg.set_default_timeout(0); pg.click('.tab[data-tab="levels"]'); pg.click('text=Add 3D')
    pg.wait_for_function("document.body.classList.contains('d3') && !document.querySelector('#load3') && window.STUDIO && STUDIO.P && STUDIO.P.objects"); pg.wait_for_timeout(500); pg.evaluate('window.requestAnimationFrame = () => 0'); pg.wait_for_timeout(1200)
    ids=pg.evaluate("Object.keys(GDS3.WORLDS)"); W,H=252,158; S=Image.new('RGB',(W*6,H*5))
    for k,i in enumerate(ids):
        q=pg.evaluate("""([id,l,s])=>{ const R=GDS3.worldPlan({method:id,seed:s,size:'medium',land:l}), c=document.createElement('canvas'); c.width=c.height=280; GDS3.drawWorld(c,R); return c.toDataURL('image/png').split(',')[1]; }""",[i,LAND[i][0],LAND[i][1]])
        im=Image.open(io.BytesIO(base64.b64decode(q))).convert('RGB').resize((W,W)); y=(W-H)//2; S.paste(im.crop((0,y,W,y+H)),((k%6)*W,(k//6)*H))
    S.save('/home/claude/gds/tools/thumbs/worlds.jpg',quality=84,optimize=True); print(S.size); b.close()
