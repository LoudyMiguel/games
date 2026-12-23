"""Builds the game: python3 make.py [output folder]
src/*.js joined in alphabetical order -> game.js (comments removed), shell.html -> index.html.
The heavy files (photo surfaces, skies, sounds, map pictures, fonts, three.js) are not rebuilt: they are read from the output folder
(tex/, sfx/, maps/, fonts/, lib/), where pack.py put them once. READABLE=1 keeps the comments, to debug."""
import glob,hashlib,json,os,re,subprocess,sys
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import minif
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,"..")
js="\n".join(open(f,encoding="utf-8").read() for f in sorted(glob.glob(HERE+"/src/*.js")))
keys=lambda d,ext: {os.path.basename(f)[:-len(ext)]:d+"/"+os.path.basename(f) for f in sorted(glob.glob(os.path.join(out,d,"*"+ext)))}
tex=keys("tex",".js"); base=tex.pop("base"); art=tex.pop("art")
credits=json.load(open(HERE+"/sound-credits.json",encoding="utf-8"))
for mark,val in (("/*__TEX_PACKS__*/ {}",tex),("/*__SFX_PACKS__*/ {}",keys("sfx",".js")),("/*__MAP_ART__*/ {}",keys("maps",".webp")),("/*__SND_CREDITS__*/ []",credits)):
    if js.count(mark)!=1: raise SystemExit("marker missing in src/: "+mark)
    js=js.replace(mark,json.dumps(val,ensure_ascii=False,separators=(",",":")))
page=open(HERE+"/shell.html",encoding="utf-8").read()
if not os.environ.get("READABLE"):
    js=minif.js(js); a=page.index("<style>")+7; b=page.index("</style>"); page=page[:a]+minif.css(page[a:b])+page[b:]
ver=hashlib.sha1((js+page).encode()).hexdigest()[:8]
page=page.replace("<head>\n","<head>\n",1).replace('<meta name="theme-color"','<meta name="cod-build" content="'+ver+'">\n<meta name="theme-color"',1)
page=page.replace("</head>",'<script src="./'+art+'"></script>\n</head>',1).replace("<!--SCRIPTS-->",'<script src="./'+base+'"></script>\n<script src="./lib/three.js"></script>\n<script src="./game.js?v='+ver+'"></script>')
open(os.path.join(out,"game.js"),"w",encoding="utf-8").write(js); open(os.path.join(out,"index.html"),"w",encoding="utf-8").write(page)
r=subprocess.run(["node","--check",os.path.join(out,"game.js")],capture_output=True,text=True)
if r.returncode: raise SystemExit("\n".join(r.stderr.split("\n")[:5]))
print("built",ver,"game.js",len(js)//1024,"KB, page",len(page)//1024,"KB")
