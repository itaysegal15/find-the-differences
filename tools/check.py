# בודק את כל הסצנות בפיקסלים וקובע אילו שינויים כשירים. כותב js/data/hitboxes.js.   python3 tools/check.py
# שינוי כשיר אם הוא ברור לעין. חפץ נעלם או נוסף רק אם הוא קטן ולא בולט, ולא קשור לדמות הראשית.
import sys,os,json,threading,http.server
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=S.serve_forever,daemon=True).start()
NEVER={'medal','lasso','water','zzz','drops','showerdrops','basketflowers','frog','speed'}   # שייך לדמות או לסיפור שלה
JS="""async()=>{const D=await import('/js/engine/diffs.js'),{SCENES}=await import('/js/scenes/index.js');const W=800,H=600;
const px=async(s,a)=>{const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(D.renderScene(s,a));await im.decode();const c=new OffscreenCanvas(W,H),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);return x.getImageData(0,0,W,H).data};
const diff=(a,b)=>{let x0=W,y0=H,x1=-1,y1=-1,n=0,st=0;const m=new Uint8Array(W*H);for(let k=0;k<W*H;k++){const q=k*4,v=Math.abs(a[q]-b[q])+Math.abs(a[q+1]-b[q+1])+Math.abs(a[q+2]-b[q+2]);if(v>24){const x=k%W,y=k/W|0;m[k]=1;n++;if(v>90)st++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return{box:[x0,y0,x1,y1],n,st,m}};
window.M=async i=>{const s=SCENES[i],b=await px(s,[]),out=[];for(const d of [...D.sceneDiffs(s),...D.decorDiffs(s)]){const r=diff(b,await px(s,[d.id]));out.push({id:d.id,type:d.type,box:r.box,n:r.n,st:r.st})}return{id:s.id,animal:s.animal,out,kb:D.renderScene(s).length/1024|0}};
// בדיקת דגימה: 5 שינויים יחד משנים אך ורק את התיבות שלהם
window.V=async(i,sets)=>{const s=SCENES[i],b=await px(s,[]);let stray=0;for(const set of sets){const r=diff(b,await px(s,set.map(q=>q.id)));for(let k=0;k<W*H;k++)if(r.m[k]){const x=k%W,y=k/W|0;if(!set.some(({box:[a,c,d,e]})=>x>=a-1&&x<=d+1&&y>=c-1&&y<=e+1))stray++}}return stray};
return SCENES.length}"""
import random;random.seed(3)
bad=[];data={};animals={};info=[]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://127.0.0.1:{S.server_port}/tools/blank.html');n=g.evaluate(JS)
    for i in range(n):
        try:r=g.evaluate(f'M({i})')
        except Exception as e: bad.append(f'scene {i}: '+str(e)[:200]);continue
        animals[r['animal']]=animals.get(r['animal'],0)+1;ok={};gone={o['id'].split(':')[0]:o['st'] for o in r['out'] if o['id'].endswith(':gone')}
        for o in r['out']:
            x0,y0,x1,y1=o['box'];w,h=x1-x0,y1-y0;big=w*h>9000 or max(w,h)>130;base=o['id'].split(':')[0]
            if o['st']<320 or w<16 or h<14: continue
            if o['type'] in('gone','add') and (big or base in NEVER): continue
            if o['id'].endswith(':flip') and (o['st']<max(420,.42*gone.get(base,0)) or w*h>26000): continue
            if w*h>90000: continue
            if ':' in o['id'] and o['st']<.09*w*h: continue   # קו דק (כמו חוט של עפיפון) אינו הבדל הוגן
            ok[o['id']]=o['box']
        data[r['id']]=ok;extra=len({k.split(':')[0] for k in ok if ':' in k});total=len({k.split(':')[0] for k in r['out'] and [o['id'] for o in r['out']] if ':' in k})
        info.append(f"{r['id']}: {len(ok)} שינויים כשירים, {extra}/{total} חפצי תפאורה, {r['kb']}KB")
        if len(ok)<20: bad.append(f"{r['id']}: רק {len(ok)} שינויים כשירים")
        ids=list(ok);sets=[]
        while len(sets)<6:
            c=random.sample(ids,5);t=lambda a,b:a[0]<b[2]+4 and b[0]<a[2]+4 and a[1]<b[3]+4 and b[1]<a[3]+4
            if any(t(ok[c[a]],ok[c[z]]) for a in range(5) for z in range(a)): continue
            sets.append([{'id':q,'box':ok[q]} for q in c])
        st=g.evaluate('([i,s])=>V(i,s)',[i,sets])
        if st>20: bad.append(f"{r['id']}: {st} פיקסלים לא מתוכננים")
    b.close()
if n!=40 or len(animals)!=8 or set(animals.values())!={5}: bad.append(f'{n} סצנות {animals}')
open('js/data/hitboxes.js','w').write('// נוצר אוטומטית על ידי tools/check.py: כל השינויים הכשירים והתיבה [x0,y0,x1,y1] שכל אחד משנה (800x600)\nexport const BOXES = '+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('},"','},\n"')+';\n')
print('\n'.join(info));print('\n'.join(bad) or 'הכל תקין')
