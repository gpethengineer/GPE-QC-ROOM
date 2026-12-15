# สร้าง index.html จาก template.html + data/*.json แล้วประทับเวอร์ชันให้ sw.js
# ใช้: python tools/qc-build/build.py   (รันจากโฟลเดอร์ไหนก็ได้)
import pathlib,time
here=pathlib.Path(__file__).resolve().parent
qc=here.parent.parent   # รากของ repo (หน้าเว็บอยู่ที่ราก)
t=(here/'template.html').read_text(encoding='utf-8')
t=t.replace('__RECTS__',(here/'data/rects.json').read_text(encoding='utf-8')).replace('__INST__',(here/'data/inst.json').read_text(encoding='utf-8').replace('<','\\u003c'))
(qc/'index.html').write_text(t,encoding='utf-8')
ver=time.strftime('%Y%m%d%H%M%S')
sw=qc/'sw.js';s=sw.read_text(encoding='utf-8')
import re
s=re.sub(r"const V='gpeqc-[^']*'","const V='gpeqc-"+ver+"'",s)
sw.write_text(s,encoding='utf-8')
print('index.html built · sw version',ver)
