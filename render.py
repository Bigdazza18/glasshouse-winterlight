import os,sys,pathlib,subprocess
os.environ.update(QT_QPA_PLATFORM='offscreen',QT_QUICK_BACKEND='software')
from PySide6.QtQuick import QQuickView
from PySide6.QtQml import QQmlComponent
from PySide6.QtCore import QUrl
from PySide6.QtGui import QGuiApplication,QImage,QPainter
import imageio_ffmpeg
app=QGuiApplication([])
v=QQuickView()
p=pathlib.Path('winterlight/main.qml').absolute()
src=p.read_text().replace('import Eos.Window 0.1','').replace('WebOSWindow','Item').replace('__TVWEB_LEVEL__','1').replace('running: true','running: false')
src='\n'.join(l for l in src.splitlines() if not l.startswith(('    appId','    windowType','    title','    color')))
comp=QQmlComponent(v.engine());comp.setData(src.encode(),QUrl.fromLocalFile(str(p)))
root=comp.create()
if not root:sys.exit(str(comp.errors()))
v.setContent(QUrl.fromLocalFile(str(p)),comp,root)
v.show()
def frame(t):
 from PySide6.QtTest import QTest
 root.setProperty('clock',t)
 if len(sys.argv)==1 or t==2: QTest.qWait(150)
 app.processEvents()
 v.update()
 app.processEvents()
 return v.grabWindow()
if len(sys.argv)==1:
 sheet=QImage(1200,1014,QImage.Format_RGB32)
 pen=QPainter(sheet)
 for j,t in enumerate([6,20.7,34,49.5,63,82]):
  im=frame(t)
  if j==0: im.scaledToWidth(960).save('winterlight/preview.jpg','JPG',92)
  pen.drawImage(j%2*600,j//2*338,im.scaledToWidth(600))
 pen.end();sheet.save('Winterlight.jpg','JPG',95)
else:
 proc=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgra','-s','1920x1080','-r','25','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart','Winterlight.mp4'],stdin=subprocess.PIPE)
 for n in range(2100):
  im=frame(2+n/25).convertToFormat(QImage.Format_ARGB32)
  proc.stdin.write(im.bits())
 proc.stdin.close();sys.exit(proc.wait())
