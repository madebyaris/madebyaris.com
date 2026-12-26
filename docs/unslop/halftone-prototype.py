from PIL import Image,ImageDraw,ImageOps,ImageFilter
S='public/aris.png'
im=Image.open(S).convert('RGB');g=im.convert('L')
m=Image.new('L',im.size,0)
ImageDraw.Draw(m).polygon([(243,352),(262,310),(292,270),(330,238),(368,233),(402,246),(430,285),(440,335),(440,390),(425,440),(408,478),(440,486),(470,495),(560,545),(594,640),(594,733),(15,733),(80,560),(200,525),(258,512),(270,485),(280,470),(268,425),(248,390)],fill=255)
m=m.filter(ImageFilter.GaussianBlur(2))
def half(box,cols,ink,paper,pos,px=10):
    c=g.crop(box);k=m.crop(box);rows=round(cols*c.height/c.width)
    c=c.resize((cols,rows),Image.LANCZOS);k=k.resize((cols,rows),Image.LANCZOS)
    o=Image.new('RGB',(cols*px,rows*px),paper);d=ImageDraw.Draw(o);n=0
    for y in range(rows):
        for x in range(cols):
            if k.getpixel((x,y))<128: continue
            v=min(1,max(0,(c.getpixel((x,y))-18)/150))
            t=v**.75 if pos else (1-v)**1.3
            r=t**.5*(.6 if pos else .66)*px
            if r<.1*px: continue
            n+=1;X=x*px+px/2;Y=y*px+px/2;d.ellipse((X-r,Y-r,X+r,Y+r),fill=ink)
    print(cols,rows,n);return o
A=half((200,205,500,645),75,'#FFFFFF','#3A57FC',True)
B=half((200,205,500,645),75,'#3A57FC','#FFF8EE',False)
C=half((225,215,465,500),48,'#0B0C0E','#FFAC51',False)
hh=700;ims=[i.resize((round(i.width*hh/i.height),hh),Image.LANCZOS) for i in(A,B,C)]
s=Image.new('RGB',(sum(i.width for i in ims)+40,hh),'white');x=0
for i in ims:s.paste(i,(x,0));x+=i.width+20
s.save('docs/unslop/halftone-direction.png')
