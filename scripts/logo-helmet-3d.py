# Builds the logo helmet in Blender and renders it at evenly spaced angles (transparent PNGs).
# blender -b --factory-startup -P scripts/logo-helmet-3d.py -- OUT_DIR SIZE SAMPLES FRAME,FRAME,... TURN_FRAMES
# The site uses 36 frames at 384px / 64 samples, scaled to 128px on #050608 and joined in one row
# (public/images/logo-helmet-spin.webp), plus frame 0 as public/images/logo-helmet-3d.webp.
import bpy, sys, math, numpy as np
from mathutils import Matrix, Vector
args=sys.argv[sys.argv.index('--')+1:]
OUT=args[0]; RES=int(args[1]); SAMPLES=int(args[2]); FRAMES=[int(x) for x in args[3].split(',')]; N=int(args[4])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def mat(name,col,rough=.4,metal=0,coat=0,emit=0):
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    lin=[((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4) for c in col]
    b.inputs['Base Color'].default_value=(*lin,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*lin,1); b.inputs['Emission Strength'].default_value=emit
    return m
hx=lambda h:[int(h[i:i+2],16)/255 for i in (0,2,4)]
WHITE=mat('white',hx('F1F1F3'),.38,0,.3); BLACK=mat('black',hx('15171D'),.42); VISOR=mat('visor',hx('030406'),.09,0,1)
ORANGE=mat('orange',hx('FF6A13'),.35,0,.6,.75); STAR=mat('star',hx('FFFFFF'),.4,0,0,2.2); BLUE=mat('blue',hx('1A55FF'),.4,0,0,1.0)
MATS=[WHITE,BLACK,VISOR,ORANGE,STAR]
sm=lambda e0,e1,x:(lambda t:t*t*(3-2*t))(np.clip((x-e0)/(e1-e0),0,1))
# --- shell: revolved profile with front/back shaping -------------------------
NU,NV=1300,760
u=np.linspace(-math.pi,math.pi,NU,endpoint=False)           # 0 = front (-Y), + = +X
prof=[]                                                      # (r,z)
for t in np.linspace(0.0005,1,NV):
    if t<.60:
        a=t/.60*math.radians(100); prof.append((math.sin(a),math.cos(a)))
    else:
        s=(t-.60)/.40; z=math.cos(math.radians(100))-s*.72
        prof.append((math.sin(math.radians(100))-.17*s**1.3,z))
P=np.array(prof); U,_=np.meshgrid(u,np.zeros(NV)); R=np.repeat(P[:,:1],NU,1); Z=np.repeat(P[:,1:],NU,1)
A=np.abs(U)
front=np.clip(np.cos(U),0,1); low=sm(-.15,-.85,Z)
# visor opening
zc,h=.08,.66; aw=1.22
wn=np.where(Z>zc,2.5,2.2)
M=((A/aw)**2.3+(np.abs(Z-zc)/h)**wn)
inside=M<1
D=np.zeros_like(R)
D+=.050*sm(1.42,1.30,M)*sm(1.0,1.04,M)                      # raised frame
D+=.040*sm(1.42,1.30,M)*sm(1.0,1.04,M)*sm(.2,.55,Z)         # brow
D+=np.where(inside,-.035+.085*np.sqrt(np.clip(1-M,0,1)),0)   # visor bulge
D+=.11*low*front**2                                         # chin
groove=lambda x,w:np.exp(-(x/w)**2)
seam=np.zeros_like(R)
out=M>1.45
seam+=np.where(out&(Z>.05),groove(A-1.75+.25*Z,.012),0)
seam+=np.where(out&(A>1.76-.25*Z),groove(Z-.50,.012),0)
D-=.022*np.clip(seam,0,1)
# dark armour regions
jaw=(-.68-.05*np.cos(U)); d1=np.abs(Z-jaw)<.050
notch=(A>.95)&(A<1.35)&(Z<jaw+.05)&(Z>jaw-.16)
back=(A>2.72)&(Z<.28)&(Z>-.42); backin=(A>2.80)&(Z<.21)&(Z>-.35)
cres=np.zeros_like(R,bool)
ey=np.sin(A)*1.0;
ear_d=np.sqrt(((A-math.pi/2-.05)*1.0)**2+(Z+.06)**2)
cres=(ear_d<.60)&(ear_d>.46)&(((Z>.05)&(A>1.2))|((Z<-.18)&(A<1.9)))
neck=Z<-.82
dark=((d1|notch)&(M>1.35))|cres|neck|(back&~backin)
D-=np.where(dark&~neck,.022,0)
D+=np.where(neck,-.03+.05*np.sin(np.clip((-.82-Z)/.075,0,1)*math.pi),0)
D-=np.where(inside,0,0)
RR=R+D*np.clip(R*3,0,1)
X=RR*np.sin(U)*.97; Y=-RR*np.cos(U)*1.06
ZZ=Z*1.06-.05*low*front
idx=np.zeros_like(R,int); idx[dark]=1; idx[(M<1.06)&(M>=1)]=1; idx[inside]=2
vis=M<.93
T=np.clip((U+1.08)/1.65,0,1.25)
cz=-.20+.30*T**2.0; hw=.005+.125*T**1.6
idx[vis&(np.abs(Z-cz)<hw)&(U>-1.08)]=3
sx,sz=np.abs(U-.08),np.abs(Z-.38); S=.17
idx[vis&(np.sqrt(sx)+np.sqrt(sz*.92)<math.sqrt(S))]=4
V=np.stack([X,Y,ZZ],-1).reshape(-1,3)
i=np.arange(NV-1)[:,None]*NU; j=np.arange(NU)[None]; j2=(j+1)%NU
F=np.stack([i+j,i+NU+j,i+NU+j2,i+j2],-1).reshape(-1,4)
me=bpy.data.meshes.new('shell'); me.from_pydata(V.tolist(),[],F.tolist())
for m in MATS: me.materials.append(m)
me.polygons.foreach_set('material_index',idx[:-1].reshape(-1).astype(np.int32)); me.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); me.update()
shell=bpy.data.objects.new('shell',me); sc.collection.objects.link(shell)
root=bpy.data.objects.new('root',None); sc.collection.objects.link(root); shell.parent=root
def lathe(name,pts,m,side,seg=160):
    vs=[];fs=[]
    for (r,x) in pts:
        for k in range(seg):
            a=2*math.pi*k/seg; vs.append((side*(x-.07),.07+r*math.cos(a),-.06+r*math.sin(a)))
    for p in range(len(pts)-1):
        for k in range(seg):
            q=(k+1)%seg; f=(p*seg+k,p*seg+q,(p+1)*seg+q,(p+1)*seg+k); fs.append(f)
    d=bpy.data.meshes.new(name); d.from_pydata(vs,[],fs); d.materials.append(m)
    for p in d.polygons: p.use_smooth=True
    o=bpy.data.objects.new(name,d); sc.collection.objects.link(o); o.parent=root
    b=o.modifiers.new('n','EDGE_SPLIT'); b.split_angle=math.radians(35)
    bpy.context.view_layer.objects.active=o
for s in (1,-1):
    lathe('earbase',[(.44,.80),(.44,1.00),(.42,1.035),(.38,1.05),(.325,1.05),(.315,1.03),(.315,.95)],WHITE,s)
    lathe('eargap',[(.33,.98),(.33,1.02),(.27,1.02),(.27,.98)],BLACK,s)
    lathe('ring',[(.300,1.0),(.300,1.045),(.285,1.06),(.235,1.06),(.220,1.045),(.220,1.0)],BLUE,s)
    lathe('cap',[(.222,1.0),(.222,1.035),(.18,1.05),(.0001,1.055)],BLACK,s)
    # fin
    fv=[(s*.86,.40,.10),(s*.80,.60,.02),(s*.88,.66,.52),(s*.95,.40,.10),(s*.90,.60,.02),(s*.91,.66,.52)]
    d=bpy.data.meshes.new('fin'); d.from_pydata(fv,[],[(0,1,2),(3,5,4),(0,3,4,1),(1,4,5,2),(2,5,3,0)]); d.materials.append(BLACK)
    o=bpy.data.objects.new('fin',d); sc.collection.objects.link(o); o.parent=root
# --- lights, camera ------------------------------------------------------------
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True
bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=(.75,.8,1,1); bg.inputs[1].default_value=.10
def area(loc,size,power,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=col
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o); return o
k=area((-3.4,-4.0,4.6),2.6,360); k.visible_glossy=False
area((4.4,-2.2,2.0),.5,85,sy=4.5)
area((3.2,3.4,2.6),2,150,(.8,.87,1)); area((-4,2.8,1.2),2,120,(.75,.84,1))
b=area((0,-4,-3.5),3,22); b.visible_glossy=False
cam=bpy.data.cameras.new('c'); cam.lens=121; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
el=math.radians(8); dist=8.4; tgt=Vector((0,0,-.02)); co.location=tgt+Vector((0,-dist*math.cos(el),dist*math.sin(el))); co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler()
sc.render.engine='CYCLES'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True
try:
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
    for d in pr.devices: d.use=True
    sc.cycles.device='GPU'
except Exception as e: print('cpu',e)
sc.render.resolution_x=sc.render.resolution_y=RES; sc.render.film_transparent=True
sc.view_settings.view_transform='Standard'
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
YAW=40; TILT=Matrix.Rotation(math.radians(9),4,'Y')
for f in FRAMES:
    root.matrix_world=TILT@Matrix.Rotation(math.radians(YAW+360*f/N),4,'Z')
    sc.render.filepath=f'{OUT}/f{f:02d}.png'; bpy.ops.render.render(write_still=True)
