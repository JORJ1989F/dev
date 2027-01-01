# puts the pictures of the stages on one sheet, ten across, and writes the list for the window
import json, pathlib; from PIL import Image
L=json.load(open('/tmp/stagepics/list.json')); w,h=320,200; o=Image.new('RGB',(w*10,h*-(-len(L)//10)))
for k,s in enumerate(L): o.paste(Image.open('/tmp/stagepics/'+s[0]+'.png').convert('RGB').resize((w,h),Image.LANCZOS),(k%10*w,k//10*h))
o.save('/home/claude/gds/tools/thumbs/stages.jpg',quality=82,optimize=True)
pathlib.Path('/home/claude/gds/src/editor-more9zm-list.js').write_text('/* The fighting stages, in the order of their pictures. Made by tools/stagesheet.py, do not edit by hand. */\nconst STAGES9 = '+json.dumps(L,ensure_ascii=False)+';\n'); print(len(L),o.size)
