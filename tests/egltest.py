# Replays the exact shader, buffers and uniforms captured by verify.cjs on a real GLES 2 driver.
import ctypes as c, base64,json,sys
from PIL import Image
E=c.CDLL('libEGL.so.1'); G=c.CDLL('libGLESv2.so.2')
I=c.c_int; U=c.c_uint; P=c.c_void_p; F=c.c_float; S=c.c_char_p
def fn(lib,name,restype,*args):
 f=getattr(lib,name);f.restype=restype;f.argtypes=args;return f
def ints(*v):return (I*len(v))(*v)
def egl(name,r,*a):return fn(E,name,r,*a)
def gl(name,r,*a):return fn(G,name,r,*a)
d=egl('eglGetPlatformDisplay',P,U,P,P)(0x31dd,None,None);ma=I();mi=I()
assert egl('eglInitialize',U,P,P,P)(d,c.byref(ma),c.byref(mi)), 'EGL init'
config=P();n=I()
assert egl('eglChooseConfig',U,P,P,P,I,P)(d,ints(0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3033,1,0x3040,4,0x3038),c.byref(config),1,c.byref(n)) and n.value
assert egl('eglBindAPI',U,U)(0x30a0)
w,h=(390,844) if 'Portrait' in sys.argv[1] else (960,540)
surf=egl('eglCreatePbufferSurface',P,P,P,P)(d,config,ints(0x3057,w,0x3056,h,0x3038))
ctx=egl('eglCreateContext',P,P,P,P,P)(d,config,None,ints(0x3098,2,0x3038))
assert egl('eglMakeCurrent',U,P,P,P,P)(d,surf,surf,ctx)
print(gl('glGetString',S,U)(0x1f01))
def shader(code,type):
 sh=gl('glCreateShader',U,U)(type);source=S(code.encode());gl('glShaderSource',None,U,I,P,P)(sh,1,c.byref(source),None);gl('glCompileShader',None,U)(sh)
 ok=I();gl('glGetShaderiv',None,U,U,P)(sh,0x8b81,c.byref(ok))
 if not ok.value:
  log=c.create_string_buffer(4096);gl('glGetShaderInfoLog',None,U,I,P,P)(sh,4096,None,log);raise RuntimeError(log.value)
 return sh
programs={}
def program(shaders):
 key=tuple(shaders)
 if key in programs:return programs[key]
 p=gl('glCreateProgram',U)()
 for source,t in zip(shaders,[0x8b31,0x8b30]):gl('glAttachShader',None,U,U)(p,shader(source,t))
 gl('glLinkProgram',None,U)(p);ok=I();gl('glGetProgramiv',None,U,U,P)(p,0x8b82,c.byref(ok))
 if not ok.value:
  log=c.create_string_buffer(4096);gl('glGetProgramInfoLog',None,U,I,P,P)(p,4096,None,log);raise RuntimeError(log.value)
 programs[key]=p
 return p
gl('glViewport',None,I,I,I,I)(0,0,w,h);gl('glDepthFunc',None,U)(0x203);gl('glBlendFunc',None,U,U)(0x302,0x303)
buffer=U();gl('glGenBuffers',None,I,P)(1,c.byref(buffer))
for file in sys.argv[1:]:
 data=json.load(open(file))
 gl('glDepthMask',None,c.c_ubyte)(1);gl('glClearColor',None,F,F,F,F)(*data[0]['clear']);gl('glClear',None,U)(0x4100)
 for draw in data:
  p=program(draw['shaders']);gl('glUseProgram',None,U)(p)
  for en,cap in [(draw['depth'],0xb71),(draw['blending'],0xbe2)]:gl('glEnable' if en else 'glDisable',None,U)(cap)
  gl('glDepthMask',None,c.c_ubyte)(draw['depthWrite'])
  for name,values in draw['uniforms'].items():
   u=gl('glGetUniformLocation',I,U,S)(p,name.encode());gl('glUniform%df'%len(values),None,I,*([F]*len(values)))(u,*values)
  gl('glBindBuffer',None,U,U)(0x8892,buffer.value)
  raw=base64.b64decode(draw['data']);gl('glBufferData',None,U,c.c_ssize_t,P,U)(0x8892,len(raw),raw,0x88e0)
  for i in range(8):gl('glDisableVertexAttribArray',None,U)(i)
  for name in draw['attrs']:
   a=gl('glGetAttribLocation',I,U,S)(p,name.encode())
   if a<0:continue
   size,offset={'aXY':(2,0),'aPos':(3,0),'aColor':(4,12),'aNormal':(3,28),'aMat':(1,40)}[name]
   gl('glEnableVertexAttribArray',None,U)(a);gl('glVertexAttribPointer',None,U,I,U,c.c_ubyte,I,P)(a,size,0x1406,0,0 if name=='aXY' else 44,P(offset))
  gl('glDrawArrays',None,U,I,I)(4,0,draw['n'])
  err=gl('glGetError',U)();assert not err,hex(err)
 pix=c.create_string_buffer(w*h*4);gl('glReadPixels',None,I,I,I,I,U,U,P)(0,0,w,h,0x1908,0x1401,pix)
 img=Image.frombytes('RGBA',(w,h),pix.raw).transpose(Image.Transpose.FLIP_TOP_BOTTOM);out=file.replace('-draws.json','.png');img.save(out);print(out, len(data),'draws',sum(x['n'] for x in data),'vertices')
