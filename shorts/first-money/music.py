import numpy as np,wave
sr=48000
track=np.zeros(sr*60)
rng=np.random.default_rng(83)
def play(start,hz,d,vol,kind=0):
 a=int(sr*start)
 t=np.arange(min(int(sr*d),len(track)-a))/sr
 w=2*np.pi*t*hz
 s=np.sin(w)+.38*np.sin(2.01*w)*np.exp(-8*t)+.16*np.sin(4.02*w)
 if kind==1:s=np.sin(w+18*(1-np.exp(-39*t)))
 if kind==2:s=rng.standard_normal(len(t))*.35
 if kind==3:s=np.sin(w+np.sin(24*t)*51)
 track[a:a+len(t)]+=s*vol*np.exp(-5*t/d)*np.minimum(t*260,1)
def f(m):return 440*2**((m-69)/12)
for b in range(24):
 root=[50,46,53,48,50,46,43,45][b%8]
 chord=[0,3 if root in [50,43] else 4,7,12,14,19]
 for k in range(8):
  x=b*2.5+k*.3125
  if k%4==0:play(x,f(root-12),1.1,.24);play(x,63,.28,.14,1)
  if k%2:play(x,0,.08,.07,2)
  if k in [2,6]:play(x,435,.11,.08)
  n=[[3,4,5,2,1,2,3,2],[2,1,2,3,5,4,3,1],[1,2,3,5,4,2,1,0]][(b//2)%3][k]
  if k not in [3,7] or b%2:play(x,f(root+chord[n]+12),.63,.095)
  if k%2==0:play(x,f(root+chord[k//2]),1.6,.084)
for x in [0.35,40.7,41,41.4,41.7,42,46.53,55.4,59]:
 for r in [1,1.5,2.13]:play(x,920*r,1.1,.08)
for x in [5.4,6.3,8,10.6,28.6,38.3,56,58.6]:
 for y in [0,.17]:play(x+y,1650+y*1350,.21,.065,3)
for x in [25.3+j*.42 for j in range(6)]+[36.64,46.5]:
 play(x,82,.45,.32,1);play(x,0,.17,.22,2)
for x in range(5,60,5):play(x-.13,0,.48,.08,2)
track[-sr:]*=np.linspace(1,0,sr)
with wave.open("music.wav","wb") as out:
 out.setparams((1,2,sr,0,"NONE","NONE"));out.writeframes((np.tanh(track)*30000).astype('<i2').tobytes())
