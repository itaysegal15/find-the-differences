# משחק אוטומטי בדפדפן אמיתי במסך טלפון: python3 tools/e2e.py OUTDIR
import sys,os,threading,http.server
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=S.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{S.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':760},device_scale_factor=2,has_touch=True,is_mobile=True);g=c.new_page();errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    sh=lambda n:g.screenshot(path=f'{out}/{n}.png')
    g.goto(U);g.wait_for_selector('body.ready');g.wait_for_timeout(700);sh('home')
    g.tap('#btnplay',force=True);g.wait_for_selector('#game.on');g.wait_for_timeout(700);sh('game')
    J='()=>({score:__game.score,lives:__game.lives,level:__game.level,over:__game.over,d:__game.current.diffs.map(d=>({x:d.x,y:d.y,f:!!d.found}))})'
    def pt(i,x,y):
        q=g.locator('.pic').nth(i).bounding_box();return q['x']+x/800*q['width'],q['y']+y/600*q['height']
    def miss():
        r=g.evaluate("async()=>{const m=await import('/js/engine/picker.js');for(let x=9;x<800;x+=9)for(let y=9;y<600;y+=9)if([[0,0],[14,0],[-14,0],[0,14],[0,-14]].every(([a,b])=>!m.hitTest(__game.current.diffs,x+a,y+b))&&x>30&&y>30)return[x,y]}");g.touchscreen.tap(*pt(0,*r))
    s=g.evaluate(J)
    for k,d in enumerate(s['d'][:3]): g.touchscreen.tap(*pt(k%2,d['x'],d['y']));g.wait_for_timeout(150)
    miss();miss();g.wait_for_timeout(250);sh('mid');s=g.evaluate(J);assert (s['score'],s['lives'])==(3,2),s
    assert g.locator('#picA .mark').count()==3==g.locator('#picB .mark').count()
    for d in s['d']: g.touchscreen.tap(*pt(0,d['x'],d['y']))
    g.wait_for_timeout(1300);sh('win');g.wait_for_timeout(3000);s=g.evaluate(J);assert s['level']==2 and s['score']==5 and s['lives']==2,s;sh('level2')
    assert g.evaluate("JSON.parse(localStorage['find-the-differences-v1']).best")==5
    g.wait_for_timeout(900);miss();g.wait_for_timeout(1000);miss();g.wait_for_timeout(1500);sh('hint');g.wait_for_selector('#end.on');g.wait_for_timeout(1000);sh('end')
    g.tap('#btnhome',force=True);g.wait_for_timeout(1000);assert g.inner_text('#home .best')=='5'
    g.reload();g.wait_for_selector('body.ready');assert g.inner_text('#home .best')=='5'
    g.goto(U+'#debug');g.reload();g.wait_for_timeout(1200);sh('debug')
    for n,w,h in [('small',360,600),('tablet',820,1180),('wide',1280,800)]:
        q=b.new_page(viewport={'width':w,'height':h});q.goto(U);q.wait_for_selector('body.ready');q.wait_for_timeout(500);q.screenshot(path=f'{out}/{n}-home.png');q.click('#btnplay',force=True);q.wait_for_timeout(1500);q.screenshot(path=f'{out}/{n}-game.png')
        assert q.evaluate("[...document.querySelectorAll('.pic')].every(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth})"),n
    # יציאה באמצע והמשך
    g.goto(U);g.reload();g.wait_for_selector('body.ready');g.click('#btnplay',force=True);g.wait_for_timeout(1500);s=g.evaluate(J);q=s['d'][0];g.touchscreen.tap(*pt(0,q['x'],q['y']));miss();g.wait_for_timeout(300);sc=g.evaluate('__game.current.scene.id')
    g.tap('#ghome',force=True);g.wait_for_timeout(1000);sh('cont');g.reload();g.wait_for_selector('body.ready');g.tap('#btncont',force=True);g.wait_for_timeout(1700);s=g.evaluate(J);sh('resumed')
    assert (s['score'],s['lives'],g.evaluate('__game.current.scene.id'),g.locator('#picA .mark').count())==(1,2,sc,1),s
    # קול ומוזיקה: כל קובצי הקריינות נטענים ומפוענחים
    miss_=g.evaluate("async()=>{const V=await import('/js/data/voice-lines.js'),o=[];const c=new OfflineAudioContext(1,1,44100);for(const id of [...Object.keys(V.YES),...Object.keys(V.NO),...Object.values(V.NAME),...Object.keys(V.SCENE),'record']){const r=await fetch('/assets/voice/'+id+'.mp3');if(!r.ok){o.push(id);continue}await c.decodeAudioData(await r.arrayBuffer())}return o}");print('קבצי קול חסרים:',len(miss_),miss_[:6])
    # חגיגת 40
    g.goto(U);g.reload();g.wait_for_selector('body.ready');g.tap('#btnplay',force=True);g.wait_for_timeout(1500);g.evaluate("__game.completed=39");
    for d in g.evaluate(J)['d']: g.touchscreen.tap(*pt(0,d['x'],d['y']))
    g.wait_for_selector('#grand.on');g.wait_for_timeout(900);sh('grand')
    b.close();print('שגיאות:',errs)
