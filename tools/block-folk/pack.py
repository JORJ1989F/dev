"""Packs the block characters for the studio: packs/block-folk/ (index.json, thumbs.webp, toys-N.bin), in the form tools/packgame.py writes. Run tools/packsmall.py and tools/packindex.py after it.
Produced by Jack Orville Rose Jr."""
import json,base64,io,re,sys,zlib,pathlib,shutil,collections
from PIL import Image
S=pathlib.Path(sys.argv[1]); O=pathlib.Path(sys.argv[2])/'packs/block-folk'; shutil.rmtree(O,True); O.mkdir(parents=True)
L=[json.loads(p.read_text()) for p in sorted(S.glob('*.json'))]; G=list(dict.fromkeys(d['group'] for d in L)); TH=96; COLS=20
atlas=Image.new('RGBA',(TH*COLS,TH*((len(L)+COLS-1)//COLS)),(0,0,0,0)); rows=[]; buf=b''; fi=0; keys=set()
ANIM={'idle':[0,2],'walk':[2,6],'jump':[8,1],'fall':[9,1],'hit':[10,1],'act':[11,1]}
KIND={'human':'Block person','quad':'Block animal','bat':'Block flyer','slime':'Block hopper','drone':'Block floater'}
img=lambda s: Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGBA')
for i,d in enumerate(L):
    k=re.sub(r'[^a-z0-9]+','_',d['name'].lower().replace("'",'')).strip('_'); assert k not in keys,k; keys.add(k)
    im=img(d['sheet']); fw,fh,cols,fn,cx=d['fr']; a=im.crop((0,0,fw,fh)).getchannel('A').point(lambda v:255 if v>90 else 0); x0,y0,x1,y1=a.getbbox()
    bx0,by0,bx1,by1=d['body']; y0=max(0,min(by0,fh-20)); H=y1-y0
    if d['rig']=='human': half=max(H*.2,min(H*.27,(bx1-bx0)/2*.8)); c=cx*fw; bx=[max(0,c-half),y0,min(fw,c+half),y1]
    else: w9=(x1-x0)*(.08 if d['rig']=='quad' else .14); bx=[x0+w9,y0,x1-w9,y1]
    o=io.BytesIO(); im.save(o,'WEBP',quality=80,alpha_quality=90,method=5); sheet=o.getvalue(); raw=base64.b64decode(d['mesh']); z=zlib.compressobj(9,8,-15,9); mesh=z.compress(raw)+z.flush()
    head=json.dumps({'fr':dict(ANIM,w=fw,h=fh,c=cols,b=[round(v,1) for v in bx]),'j':d['j'],**({'rig':d['rig']} if d['rig']!='human' else {})},separators=(',',':')).encode()
    t=img(d['thumb']).resize((TH,TH),Image.LANCZOS); atlas.paste(t,((i%COLS)*TH,(i//COLS)*TH))
    if len(buf)>1_900_000: (O/f'toys-{fi}.bin').write_bytes(buf); fi+=1; buf=b''
    rows.append([k,d['name'],G.index(d['group']),KIND[d['rig']],'',fi,len(buf),len(head),len(sheet),len(mesh),round(d['tall'],2),round((bx[2]-bx[0])/H,3)]); buf+=head+sheet+mesh
(O/f'toys-{fi}.bin').write_bytes(buf); atlas.save(O/'thumbs.webp',quality=86,method=6)
(O/'index.json').write_text(json.dumps({'by':'Produced by Jack Orville Rose Jr.','id':'block-folk','name':'Block Folk','about':'Five hundred characters built from bricks: town workers, athletes, knights, pirates, robots, monsters, heroes, holiday folk, animal people and animals. Each one walks, jumps, falls and swings, in 2D and in 3D.','groups':G,'cols':COLS,'th':TH,'toys':rows},separators=(',',':'),ensure_ascii=False))
print(len(rows),'characters',fi+1,'files',sum(f.stat().st_size for f in O.iterdir())>>10,'KB',dict(collections.Counter(d['group'] for d in L)))
