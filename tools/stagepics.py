# pictures of the fighting stages: tools/thumbs/stages.jpg, ten across, and the list that goes with it. Delete /tmp/stagepics/<id>.png after changing a stage.
import sys, base64, json, pathlib; sys.path.insert(0,'/home/claude/gds/test/both')
from m1 import *
from PIL import Image
D=pathlib.Path('/tmp/stagepics'); D.mkdir(exist_ok=True); part=sys.argv[1] if len(sys.argv)>1 else ''
with sync_playwright() as p:
    b,pg=open_page(p,1440,900); pg.set_default_timeout(200000); pg.click('.tab[data-tab="levels"]'); pg.click('text=Add 3D')
    pg.wait_for_function("document.body.classList.contains('d3') && !document.querySelector('#load3') && window.STUDIO && STUDIO.P && STUDIO.P.objects"); pg.wait_for_timeout(600); pg.evaluate('window.requestAnimationFrame = () => 0')
    L=pg.evaluate('GDS3.STAGES'); todo=[s['id'] for s in L if not (D/(s['id']+'.png')).exists()]
    if part: a,n=map(int,part.split('/')); todo=todo[a::n]
    for i in todo:
        r=pg.evaluate("""async id=>{ const p=GDS3.stageLevel(id,{fighters:2}), W=STUDIO.world; W.load(p); const c=W.cam.clone(), big=p.game.blast.x>29, sm=p.game.blast.x<20; c.fov=42; c.position.set(0,big?6:5,big?36:sm?22:28); c.lookAt(0,big?4:2.6,0); c.aspect=1.6; c.updateProjectionMatrix(); c.updateMatrixWorld(); for(const e of W.objs.values()) if(e.asset.ghost) e.g.visible=false; try{W.tick(.016,c.position)}catch(e){} const b=await W.screen.shot(480,300,c), a=new Uint8Array(await b.arrayBuffer()); let s=''; for(let i=0;i<a.length;i+=8192) s+=String.fromCharCode(...a.subarray(i,i+8192)); return btoa(s); }""",i)
        (D/(i+'.png')).write_bytes(base64.b64decode(r)); print(i,flush=True)
    b.close()
if not part or len(sys.argv)>2:
    w,h=320,200; rows=-(-len(L)//10); o=Image.new('RGB',(w*10,h*rows))
    for k,s in enumerate(L):
        f=D/(s['id']+'.png')
        if f.exists(): o.paste(Image.open(f).convert('RGB').resize((w,h),Image.LANCZOS),(k%10*w,k//10*h))
    o.save('/home/claude/gds/tools/thumbs/stages.jpg',quality=82,optimize=True)
    pathlib.Path('/home/claude/gds/src/editor-more9zm-list.js').write_text('/* The fighting stages, in the order of their pictures. Made by tools/stagepics.py, do not edit by hand. */\nconst STAGES9 = '+json.dumps([[s['id'],s['name'],s['kind'],s['text']] for s in L],ensure_ascii=False)+';\n'); print(len(L),o.size)
