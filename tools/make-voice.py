import json, os, re, sys, time, base64, subprocess, urllib.request, urllib.error
KEY = os.environ.get('GEMINI_API_KEY', '').strip(); VOICE = os.environ.get('GEMINI_VOICE', '').strip() or 'Leda'
MODEL = 'gemini-3.1-flash-tts-preview'
PROMPT = ('Read this aloud in Hebrew like a cheerful, cool older sister talking to her 9-year-old brother: upbeat and proud of him, '
          'natural pace, normal pitch, not exaggerated: ')
os.makedirs('clips', exist_ok=True)
if not KEY: sys.exit('no key')
t0 = time.time()
for it in json.load(open('texts.json', encoding='utf-8')):
    path = f"clips/{it['id']}.mp3"
    if os.path.exists(path): continue
    body = {'contents': [{'parts': [{'text': PROMPT + it['say']}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': VOICE}}}}}
    for attempt in range(8):
        if time.time() - t0 > 5400: sys.exit('time is up')
        try:
            req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(body).encode(), method='POST', headers={'x-goog-api-key': KEY, 'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=120) as r: d = json.loads(r.read())
            part = d['candidates'][0]['content']['parts'][0]['inlineData']; rate = re.search(r'rate=(\d+)', part.get('mimeType', ''))
            open('/tmp/a.pcm', 'wb').write(base64.b64decode(part['data']))
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', rate[1] if rate else '24000', '-ac', '1', '-i', '/tmp/a.pcm', '-c:a', 'libmp3lame', '-b:a', '48k', path], check=True)
            print('ok', it['id'], os.path.getsize(path), flush=True); break
        except urllib.error.HTTPError as e:
            m = e.read().decode('utf-8', 'replace'); ids = set(re.findall(r'"quotaId":\s*"([^"]+)"', m)); print('error', it['id'], e.code, ids or m[:200], flush=True)
            if e.code in (401, 403) or any('PerDay' in q for q in ids): sys.exit('stopped')
            w = re.search(r'"retryDelay":\s*"(\d+)', m); time.sleep(min(90, int(w[1]) + 1 if w else 20))
        except Exception as e:
            print('retry', it['id'], type(e).__name__, flush=True); time.sleep(5)
