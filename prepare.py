"""Generate an edit from input/. Requires FFmpeg and Python 3.10+."""
import subprocess as sp, json, pathlib, re, math, sys, shutil
P=pathlib.Path
def run(*args):
    return sp.run(['ffmpeg','-hide_banner','-y',*map(str,args)],check=True,stderr=sp.PIPE,text=True).stderr
def duration(p):
    return float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
def select(p,limit):
    log=run('-i',p,'-vn','-af','silencedetect=noise=-35dB:d=0.32','-f','null','-')
    length=duration(p)
    points=[0]+[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',log) if float(v)<length]+[length]
    segments=[]
    for i,a in enumerate(points[:-1]):
        for b in points[i+1:]:
            if b-a>limit: break
            segments.append((b-a,a,b))
    if not segments: raise ValueError('Keine passende Pause gefunden. start und end in job.json setzen.')
    _,a,b=max(segments,key=lambda r:r[0])
    return max(0,a-.08),b
def build(folder):
    folder=P(folder)
    cfg=folder/'job.json'
    c=json.loads(cfg.read_text()) if cfg.exists() else {}
    output=P('public')
    output.mkdir(exist_ok=True)
    files=sorted(p for p in folder.iterdir() if p.is_file() and not p.name.startswith('.'))
    speech=next((p for p in files if p.stem.lower() in ('rede','speech')),None)
    visuals=[p for p in files if p.suffix.lower() in ['.mp4','.mov','.jpg','.jpeg','.png','.webp','.m4v']]
    track=next((p for p in files if p.stem.lower()=='matryoshka'),None)
    if not track and c.get("useOriginalTrack",False):
        sp.run(["node","scripts/restore-audio.mjs"],check=True)
        track=P("assets/audio/matryoshka-ii.wav")
    d={k:c[k] for k in ['label','source','focus','beats','hold','step','lines'] if k in c}
    for key in ['beats','hold','step']:
        if type(d.get(key,1))!=int or not 1<=d.get(key,1)<=1024: raise ValueError(key)
    if not speech and len(visuals)==1 and visuals[0].suffix.lower() in ['.mp4','.mov','.m4v'] and not c.get('mode')=='mix': speech=visuals[0]
    if speech:
        if len(visuals)>1: raise ValueError('Rede und Montage in separate Ordner legen.')
        a,b=(float(c['start']),float(c['end'])) if 'start' in c else select(speech,float(c.get('seconds',30)))
        if not 0<=a<b<=duration(speech)+.01: raise ValueError('Ungültiger Zeitbereich')
        print('O-Ton in Sekunden',round(a,3),round(b,3))
        run('-ss',a,'-i',speech,'-t',b-a,'-map','0:v:0','-map','0:a:0','-vf','scale=1280:-2,fps=30','-pix_fmt','yuv420p','-c:v','libx264','-c:a','aac',output/'speech.mp4')
        d.update(speech='speech.mp4',frames=max(1,math.floor((b-a)*60)))
        d.setdefault('lines',['O-TON'])
        d.setdefault('label','REDE')
        d.setdefault('source',f'{a:.1f} – {b:.1f} s')
    elif visuals:
        d.setdefault('beats',4*len(visuals))
        d.setdefault('label','MONTAGE')
        d.setdefault('source','')
        d.setdefault('lines',[c.get('message','')])
        d['media']=[]
        for i,p in enumerate(visuals):
            if p.suffix.lower() in ['.mp4','.mov','.m4v']:
                name=f'clip{i}.mp4'
                run('-stream_loop','-1','-i',p,'-t',d.get('step',1)*60/145+.1,'-an','-vf','scale=1280:-2,fps=30','-pix_fmt','yuv420p','-c:v','libx264',output/name)
            else:
                name=f'image{i}'+p.suffix.lower()
                shutil.copyfile(p,output/name)
            d['media'].append(name)
    if track:
        offset=float(c.get('offset',0))
        length=d.get('frames',round(d.get('beats',32)*3600/145))/60
        if offset<0 or duration(track)<length+offset-.05: raise ValueError('Track zu kurz oder Offset ungültig')
        run('-ss',offset,'-i',track,'-t',length,'-vn',output/'music.wav')
        d['track']='music.wav'
    P('src/cut.json').write_text(json.dumps(d,ensure_ascii=False,indent=2))
if __name__=='__main__':
    try: build(sys.argv[1] if len(sys.argv)>1 else 'input')
    except sp.CalledProcessError as e:
        print((e.stderr or '')[-800:])
        raise
