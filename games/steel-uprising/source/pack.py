"""One-time step: turns the raw pictures and sounds in assets/ into small scripts (they load the same way everywhere, even in a closed
frame). python3 pack.py <assets folder> <output folder>"""
import base64,glob,json,os,shutil,sys
A,O=sys.argv[1:3]
b64=lambda f: base64.b64encode(open(f,"rb").read()).decode()
uri=lambda f: "data:image/webp;base64,"+b64(f)
def put(p,s): os.makedirs(os.path.dirname(os.path.join(O,p)),exist_ok=True); open(os.path.join(O,p),"w",encoding="utf-8").write(s)
tex=lambda k,v: put("tex/"+k+".js","texPack("+json.dumps(k)+","+json.dumps(v)+");\n")
stem=lambda f: os.path.splitext(os.path.basename(f))[0]
for d in sorted(glob.glob(A+"/tex/*/")): tex(os.path.basename(d[:-1]),{k:uri(d+k+".webp") for k in ("map","normal","rough")})
for f in glob.glob(A+"/sky/*.webp"): tex("sky_"+stem(f),{"map":uri(f)})
for f in glob.glob(A+"/fx/*.webp"): tex("fx_"+stem(f),{"map":uri(f)})
for f in glob.glob(A+"/vendor/hdri/*.exr"): tex("hdri_"+stem(f),b64(f))
for d in sorted(glob.glob(A+"/sfx/*/")):
    m=json.load(open(d+"meta.json",encoding="utf-8")); s={stem(f):m["s"][stem(f)]+[b64(f)] for f in sorted(glob.glob(d+"*.mp3"))}
    if s: put("sfx/"+os.path.basename(d[:-1])+".js","sfxPack("+json.dumps(os.path.basename(d[:-1]))+","+json.dumps({"rate":m["rate"],"s":s},separators=(",",":"))+");\n")
put("tex/art.js","document.documentElement.style.setProperty('--key-art',"+json.dumps("url("+uri(A+"/menu-bg.webp")+")")+");\n")
put("tex/base.js","window.SOCLE="+json.dumps({"depth":uri(A+"/menu-depth.webp"),"grain":uri(A+"/arme/surface.webp"),"tissus":uri(A+"/tenue/tissus.webp"),"teinte":uri(A+"/tenue/teinte.webp"),"anim":None})+";\n")
for d in ("maps","fonts"):
    os.makedirs(O+"/"+d,exist_ok=True)
    for f in glob.glob(A+"/"+d+"/*"): shutil.copy(f,O+"/"+d)
os.makedirs(O+"/lib",exist_ok=True); shutil.copy(A+"/vendor/three-r147.js",O+"/lib/three.js"); shutil.copy(A+"/icon.png",O+"/icon.png")
