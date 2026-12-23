"""Optional local transcription of the selected excerpt."""
from faster_whisper import WhisperModel
import json,pathlib
cut=pathlib.Path('src/cut.json')
data=json.loads(cut.read_text())
model=WhisperModel('small',device='cpu',compute_type='int8')
segments,_=model.transcribe('public/'+data['speech'],word_timestamps=True,beam_size=3)
words=[w for s in segments for w in s.words or []]
labels=[]
for w in words:
    if labels and len(labels[-1]['text']+w.word)<=16 and w.end-labels[-1]['start']<1.6:
        labels[-1]['text']+=w.word
        labels[-1]['end']=w.end
    else:
        labels.append(dict(start=w.start,end=w.end,text=w.word.strip()))
data['captions']=labels
cut.write_text(json.dumps(data,ensure_ascii=False,indent=2))
