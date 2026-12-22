# צילום איורים לבדיקה: python3 tools/shot.py out.png "js expression returning html" [w h]
import sys,asyncio,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();w,h=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>3 else (1200,900)
    pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print(m.text))
    pg.goto(f'http://127.0.0.1:{s.server_port}/tools/blank.html')
    pg.evaluate("async()=>{"+sys.argv[2]+"}");pg.wait_for_timeout(300);pg.screenshot(path=sys.argv[1]);b.close()
