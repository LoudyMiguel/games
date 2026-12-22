/* Mountain Rush, adapted from Fayfa Rush (MIT). Three.js (MIT). See CREDITS.md and licences/. */
(()=>{var V2=Object.defineProperty;var me=(s,t)=>()=>(s&&(t=s(s=0)),t);var qu=(s,t)=>{for(var e in t)V2(s,e,{get:t[e],enumerable:!0})};function Bs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pi[s&255]+Pi[s>>8&255]+Pi[s>>16&255]+Pi[s>>24&255]+"-"+Pi[t&255]+Pi[t>>8&255]+"-"+Pi[t>>16&15|64]+Pi[t>>24&255]+"-"+Pi[e&63|128]+Pi[e>>8&255]+"-"+Pi[e>>16&255]+Pi[e>>24&255]+Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]).toLowerCase()}function Se(s,t,e){return Math.max(t,Math.min(e,s))}function G2(s,t){return(s%t+t)%t}function Yu(s,t,e){return(1-e)*s+e*t}function Yi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function qf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function uo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jp(){let s=uo("canvas");return s.style.display="block",s}function fo(s){s in U0||(U0[s]=!0,console.warn(s))}function Qp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function H2(){let s={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(n.r=ms(n.r),n.g=ms(n.g),n.b=ms(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(n.r=co(n.r),n.g=co(n.g),n.b=co(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===on?oa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vr]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:k0,fromXYZ:N0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:t,whitePoint:i,transfer:We,toXYZ:k0,fromXYZ:N0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),s}function ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function co(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ju(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){ur.fromArray(s,r);let a=n.x*Math.abs(ur.x)+n.y*Math.abs(ur.y)+n.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function ff(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function ty(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function Xi(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Se(s,-65504,65504),ds.floatView[0]=s;let t=ds.uint32View[0],e=t>>23&511;return ds.baseTable[e]+((t&8388607)>>ds.shiftTable[e])}function ea(s){let t=s>>10;return ds.uint32View[0]=ds.mantissaTable[ds.offsetTable[t]+(s&1023)]+ds.exponentTable[t],ds.floatView[0]}function ny(s,t,e,i,n,r,o,a){let l;if(t.side===Ci?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Li,a),l===null)return null;kl.copy(a),kl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:s}}function Nl(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Pl),s.getVertexPosition(l,Dl),s.getVertexPosition(c,Ll);let h=ny(s,t,e,i,Pl,Dl,Ll,Y0);if(h){let u=new G;fs.getBarycoord(Y0,Pl,Dl,Ll,u),n&&(h.uv=fs.getInterpolatedAttribute(n,a,l,c,u,new Ot)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,u,new Ot)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};fs.getNormal(Pl,Dl,Ll,d.normal),h.face=d,h.barycoord=u}return h}function Er(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function zi(s){let t={};for(let e=0;e<s.length;e++){let i=Er(s[e]);for(let n in i)t[n]=i[n]}return t}function sy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}function Bl(s,t,e,i,n,r){oo.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Ko.x=r*oo.x-n*oo.y,Ko.y=n*oo.x+r*oo.y):Ko.copy(oo),s.copy(t),s.x+=Ko.x,s.y+=Ko.y,s.applyMatrix4(im)}function Hl(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(oc.fromBufferAttribute(a,n),ac.fromBufferAttribute(a,r),e.distanceSqToSegment(oc,ac,vf,ep)>i)return;vf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vf);if(!(c<t.near||c>t.far))return{distance:c,point:ep.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function rp(s,t,e,i,n,r,o){let a=Af.distanceSqToPoint(s);if(a<e){let l=new G;Af.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Yf(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function op(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function fy(s,t){let e=1-s;return e*e*t}function dy(s,t){return 2*(1-s)*s*t}function py(s,t){return s*s*t}function na(s,t,e,i){return fy(s,t)+dy(s,e)+py(s,i)}function my(s,t){let e=1-s;return e*e*e*t}function gy(s,t){let e=1-s;return 3*e*e*s*t}function vy(s,t){return 3*(1-s)*s*s*t}function xy(s,t){return s*s*s*t}function sa(s,t,e,i,n){return my(s,t)+gy(s,e)+vy(s,i)+xy(s,n)}function _y(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=nm(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Ty(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return wa(r,o,e,a,l,c,0),o}function nm(s,t,e,i,n){let r;if(n===Ny(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=ap(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ap(o/i|0,s[o],s[o+1],r);return r&&_o(r,r.next)&&(Ma(r),r=r.next),r}function wr(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(_o(e,e.next)||ni(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wa(s,t,e,i,n,r,o){if(!s)return;!o&&r&&Iy(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?wy(s,i,n,r):by(s)){t.push(l.i,s.i,c.i),Ma(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Sy(wr(s),t),wa(s,t,e,i,n,r,2)):o===2&&My(s,t,e,i,n,r):wa(wr(s),t,e,i,n,r,1);break}}}function by(s){let t=s.prev,e=s,i=s.next;if(ni(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),d=Math.max(n,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ia(n,a,r,l,o,c,p.x,p.y)&&ni(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wy(s,t,e,i){let n=s.prev,r=s,o=s.next;if(ni(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),v=Math.max(a,l,c),g=Math.max(h,u,d),m=Ef(f,p,t,e,i),x=Ef(v,g,t,e,i),_=s.prevZ,b=s.nextZ;for(;_&&_.z>=m&&b&&b.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==n&&_!==o&&ia(a,h,l,u,c,d,_.x,_.y)&&ni(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=g&&b!==n&&b!==o&&ia(a,h,l,u,c,d,b.x,b.y)&&ni(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==n&&_!==o&&ia(a,h,l,u,c,d,_.x,_.y)&&ni(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=g&&b!==n&&b!==o&&ia(a,h,l,u,c,d,b.x,b.y)&&ni(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sy(s,t){let e=s;do{let i=e.prev,n=e.next.next;!_o(i,n)&&rm(i,e,e.next,n)&&Sa(i,n)&&Sa(n,i)&&(t.push(i.i,e.i,n.i),Ma(e),Ma(e.next),e=s=n),e=e.next}while(e!==s);return wr(e)}function My(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ly(o,a)){let l=om(o,a);o=wr(o,o.next),l=wr(l,l.next),wa(o,t,e,i,n,r,0),wa(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ty(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=nm(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Dy(c))}n.sort(Ay);for(let r=0;r<n.length;r++)e=Ey(n[r],e);return e}function Ay(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Ey(s,t){let e=Cy(s,t);if(!e)return t;let i=om(e,s);return wr(i,i.next),wr(e,e.next)}function Cy(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(_o(s,e))return e;do{if(_o(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&sm(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Sa(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ry(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Ry(s,t){return ni(s.prev,s,t.prev)<0&&ni(t.next,s,s.next)<0}function Iy(s,t,e,i){let n=s;do n.z===0&&(n.z=Ef(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Py(n)}function Py(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function Ef(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Dy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function sm(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function ia(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&sm(s,t,e,i,n,r,o,a)}function Ly(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Uy(s,t)&&(Sa(s,t)&&Sa(t,s)&&ky(s,t)&&(ni(s.prev,s,t.prev)||ni(s,t.prev,t))||_o(s,t)&&ni(s.prev,s,s.next)>0&&ni(t.prev,t,t.next)>0)}function ni(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function _o(s,t){return s.x===t.x&&s.y===t.y}function rm(s,t,e,i){let n=Zl(ni(s,t,e)),r=Zl(ni(s,t,i)),o=Zl(ni(e,i,s)),a=Zl(ni(e,i,t));return!!(n!==r&&o!==a||n===0&&Yl(s,e,t)||r===0&&Yl(s,i,t)||o===0&&Yl(e,s,i)||a===0&&Yl(e,t,i))}function Yl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zl(s){return s>0?1:s<0?-1:0}function Uy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Sa(s,t){return ni(s.prev,s,s.next)<0?ni(s,t,s.next)>=0&&ni(s,s.prev,t)>=0:ni(s,t,s.prev)<0||ni(s,s.next,t)<0}function ky(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function om(s,t){let e=Cf(s.i,s.x,s.y),i=Cf(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ap(s,t,e,i){let n=Cf(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Cf(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ny(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}function lp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function cp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function jl(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function zy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kf(s,t,e,i){let n=Xy(i);switch(e){case Gf:return s*t;case Zn:return s*t/n.components*n.byteLength;case Wc:return s*t/n.components*n.byteLength;case za:return s*t*2/n.components*n.byteLength;case qc:return s*t*2/n.components*n.byteLength;case Hf:return s*t*3/n.components*n.byteLength;case ji:return s*t*4/n.components*n.byteLength;case Xc:return s*t*4/n.components*n.byteLength;case Fa:case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zc:case Kc:return Math.max(s,16)*Math.max(t,8)/4;case Yc:case jc:return Math.max(s,8)*Math.max(t,8)/2;case $c:case Jc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case rh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ch:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case uh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ph:case mh:case gh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vh:case xh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yh:case _h:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xy(s){switch(s){case ci:case Ff:return{byteLength:1,components:1};case Mo:case Bf:case Ni:return{byteLength:2,components:1};case Gc:case Hc:return{byteLength:2,components:4};case Mn:case Vc:case Nn:return{byteLength:4,components:1};case Of:case Vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var fp,Lf,dp,Uf,Rc,Yn,Li,Ci,Ut,bs,mr,kn,kf,Nf,pp,Os,mp,gp,vp,xp,yp,_p,bp,wp,Jl,Ql,Sp,Mp,Tp,Ap,Ep,Cp,Rp,Ip,Pp,Ic,Pc,Dc,gr,Lc,Uc,kc,Nc,zc,Dp,Lp,ws,Up,kp,Np,zp,Fp,Bp,Op,zf,Tr,Ar,Fc,Bc,ka,Ui,Wn,tc,Ai,Vp,Na,Ie,Oc,gi,ci,Ff,Bf,Mo,Vc,Mn,Nn,Ni,Gc,Hc,To,Of,Vf,Gf,Hf,ji,ho,Ao,Zn,Wc,za,qc,Xc,Fa,Ba,Oa,Va,Yc,Zc,jc,Kc,$c,Jc,Qc,th,eh,ih,nh,sh,rh,oh,ah,lh,ch,hh,uh,fh,dh,ph,mh,gh,vh,xh,yh,_h,ra,ec,Kl,wf,Sf,Mf,Gp,Hp,bh,Wp,on,Ti,vr,oa,We,pr,Tf,qp,Xp,Yp,Ga,Zp,jp,Kp,$p,ic,jn,Wf,Ln,aa,gs,Pi,Xu,nc,Ot,Un,G,Zu,L0,ve,ju,U0,k0,N0,Ue,qr,sc,W2,po,q2,$u,ki,Re,rc,pi,la,mo,xn,as,In,bl,Xr,Yr,Zr,Ls,Us,hr,qo,wl,Sl,ur,X2,Xo,Qu,qn,ls,tf,Ml,ks,ef,Tl,nf,go,ue,jr,Pn,Y2,Z2,Ns,Al,en,z0,F0,Ei,ca,j2,B0,Kr,cs,El,Yo,K2,$2,O0,V0,G0,H0,J2,$r,sf,ai,Dn,hs,rf,us,Jr,Qr,W0,of,af,lf,cf,hf,uf,fs,tm,zs,Cl,ge,Di,Q2,yn,li,ds,ha,fi,Rl,ey,Fe,xr,ua,fa,ke,iy,gn,df,to,nn,Zo,wi,qe,q0,fr,Il,X0,Pl,Dl,Ll,pf,Ul,Y0,kl,Ye,_n,em,ry,oy,Pe,vs,Fs,Z0,j0,di,eo,io,yr,da,_r,ps,ay,vo,Xn,pa,Bi,xo,Vs,no,jo,so,ro,oo,Ko,im,zl,$o,Fl,K0,mf,$0,br,bn,Zi,ao,J0,Ol,Q0,ly,Jo,Qo,xs,gf,cy,hy,vn,dr,uy,Vl,Gs,yo,oc,ac,tp,ta,Gl,vf,ep,lc,ip,np,ma,cc,sp,Af,Wl,ql,ga,va,ys,xa,ya,hc,wn,_a,uc,Xl,xf,yf,_f,Sn,fc,dc,pc,mc,gc,ba,vc,yy,Rf,Ta,Aa,Ge,Ea,bo,Ca,Hs,Ra,Sr,wo,xc,Mr,yc,_c,bc,sn,Ws,wc,Sc,Mc,Ia,qs,Tc,$l,Ac,am,So,lo,Ec,Pa,Da,La,bf,hp,up,If,_s,Pf,Ua,rn,Cc,Zf,Fy,jf,By,Oy,Vy,Gy,Hy,Wy,qy,Df,ti,G4,$f=me(()=>{fp=0,Lf=1,dp=2,Uf=1,Rc=2,Yn=3,Li=0,Ci=1,Ut=2,bs=0,mr=1,kn=2,kf=3,Nf=4,pp=5,Os=100,mp=101,gp=102,vp=103,xp=104,yp=200,_p=201,bp=202,wp=203,Jl=204,Ql=205,Sp=206,Mp=207,Tp=208,Ap=209,Ep=210,Cp=211,Rp=212,Ip=213,Pp=214,Ic=0,Pc=1,Dc=2,gr=3,Lc=4,Uc=5,kc=6,Nc=7,zc=0,Dp=1,Lp=2,ws=0,Up=1,kp=2,Np=3,zp=4,Fp=5,Bp=6,Op=7,zf=300,Tr=301,Ar=302,Fc=303,Bc=304,ka=306,Ui=1e3,Wn=1001,tc=1002,Ai=1003,Vp=1004,Na=1005,Ie=1006,Oc=1007,gi=1008,ci=1009,Ff=1010,Bf=1011,Mo=1012,Vc=1013,Mn=1014,Nn=1015,Ni=1016,Gc=1017,Hc=1018,To=1020,Of=35902,Vf=35899,Gf=1021,Hf=1022,ji=1023,ho=1026,Ao=1027,Zn=1028,Wc=1029,za=1030,qc=1031,Xc=1033,Fa=33776,Ba=33777,Oa=33778,Va=33779,Yc=35840,Zc=35841,jc=35842,Kc=35843,$c=36196,Jc=37492,Qc=37496,th=37808,eh=37809,ih=37810,nh=37811,sh=37812,rh=37813,oh=37814,ah=37815,lh=37816,ch=37817,hh=37818,uh=37819,fh=37820,dh=37821,ph=36492,mh=36494,gh=36495,vh=36283,xh=36284,yh=36285,_h=36286,ra=2300,ec=2301,Kl=2302,wf=2400,Sf=2401,Mf=2402,Gp=3200,Hp=3201,bh=0,Wp=1,on="",Ti="srgb",vr="srgb-linear",oa="linear",We="srgb",pr=7680,Tf=519,qp=512,Xp=513,Yp=514,Ga=515,Zp=516,jp=517,Kp=518,$p=519,ic=35044,jn=35048,Wf="300 es",Ln=2e3,aa=2001,gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=Math.PI/180,nc=180/Math.PI;Ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let T=Math.sqrt(_),y=Math.atan2(T,m*x);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T}let b=a*x;if(l=l*g+d*b,c=c*g+f*b,h=h*g+p*b,u=u*g+v*b,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(L0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(L0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zu.copy(this).projectOnVector(t),this.sub(Zu)}reflect(t){return this.sub(Zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zu=new G,L0=new Un,ve=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],x=n[1],_=n[4],b=n[7],T=n[2],y=n[5],M=n[8];return r[0]=o*v+a*x+l*T,r[3]=o*g+a*_+l*y,r[6]=o*m+a*b+l*M,r[1]=c*v+h*x+u*T,r[4]=c*g+h*_+u*y,r[7]=c*m+h*b+u*M,r[2]=d*v+f*x+p*T,r[5]=d*g+f*_+p*y,r[8]=d*m+f*b+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ju.makeScale(t,e)),this}rotate(t){return this.premultiply(ju.makeRotation(-t)),this}translate(t,e){return this.premultiply(ju.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ju=new ve;U0={};k0=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N0=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ue=H2();sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qr===void 0&&(qr=uo("canvas")),qr.width=t.width,qr.height=t.height;let n=qr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=qr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ms(e[i]/255)*255):e[i]=ms(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W2=0,po=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W2++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ku(n[o].image)):r.push(Ku(n[o]))}else r=Ku(n);i.url=r}return e||(t.images[this.uuid]=i),i}};q2=0,$u=new G,ki=class s extends gs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Wn,n=Wn,r=Ie,o=gi,a=ji,l=ci,c=s.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q2++}),this.uuid=Bs(),this.name="",this.source=new po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ki.DEFAULT_IMAGE=null;ki.DEFAULT_MAPPING=zf;ki.DEFAULT_ANISOTROPY=1;Re=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,T=(m+1)/2,y=(h+d)/4,M=(u+v)/4,A=(p+g)/4;return _>b&&_>T?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=y/i,r=M/i):b>T?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=y/n,r=A/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=M/r,n=A/r),this.set(i,n,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends gs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new ki(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new po(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends rc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends ki{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},mo=class extends ki{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bl.copy(i.boundingBox)),bl.applyMatrix4(t.matrixWorld),this.union(bl)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qo),wl.subVectors(this.max,qo),Xr.subVectors(t.a,qo),Yr.subVectors(t.b,qo),Zr.subVectors(t.c,qo),Ls.subVectors(Yr,Xr),Us.subVectors(Zr,Yr),hr.subVectors(Xr,Zr);let e=[0,-Ls.z,Ls.y,0,-Us.z,Us.y,0,-hr.z,hr.y,Ls.z,0,-Ls.x,Us.z,0,-Us.x,hr.z,0,-hr.x,-Ls.y,Ls.x,0,-Us.y,Us.x,0,-hr.y,hr.x,0];return!Ju(e,Xr,Yr,Zr,wl)||(e=[1,0,0,0,1,0,0,0,1],!Ju(e,Xr,Yr,Zr,wl))?!1:(Sl.crossVectors(Ls,Us),e=[Sl.x,Sl.y,Sl.z],Ju(e,Xr,Yr,Zr,wl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new G,new G,new G,new G,new G,new G,new G,new G],In=new G,bl=new xn,Xr=new G,Yr=new G,Zr=new G,Ls=new G,Us=new G,hr=new G,qo=new G,wl=new G,Sl=new G,ur=new G;X2=new xn,Xo=new G,Qu=new G,qn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X2.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Xo,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(Qu)),this.expandByPoint(Xo.copy(t.center).sub(Qu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ls=new G,tf=new G,Ml=new G,ks=new G,ef=new G,Tl=new G,nf=new G,go=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){tf.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(tf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ml),a=ks.dot(this.direction),l=-ks.dot(Ml),c=ks.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(tf).addScaledVector(Ml,d),f}intersectSphere(t,e){ls.subVectors(t.center,this.origin);let i=ls.dot(this.direction),n=ls.dot(ls)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,i,n,r){ef.subVectors(e,t),Tl.subVectors(i,t),nf.crossVectors(ef,Tl);let o=this.direction.dot(nf),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ks.subVectors(this.origin,t);let l=a*this.direction.dot(Tl.crossVectors(ks,Tl));if(l<0)return null;let c=a*this.direction.dot(ef.cross(ks));if(c<0||l+c>o)return null;let h=-a*ks.dot(nf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,g)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/jr.setFromMatrixColumn(t,0).length(),r=1/jr.setFromMatrixColumn(t,1).length(),o=1/jr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y2,t,Z2)}lookAt(t,e,i){let n=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Ns.crossVectors(i,en),Ns.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Ns.crossVectors(i,en)),Ns.normalize(),Al.crossVectors(en,Ns),n[0]=Ns.x,n[4]=Al.x,n[8]=en.x,n[1]=Ns.y,n[5]=Al.y,n[9]=en.y,n[2]=Ns.z,n[6]=Al.z,n[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],b=i[11],T=i[15],y=n[0],M=n[4],A=n[8],S=n[12],w=n[1],E=n[5],C=n[9],R=n[13],P=n[2],D=n[6],U=n[10],O=n[14],z=n[3],H=n[7],B=n[11],q=n[15];return r[0]=o*y+a*w+l*P+c*z,r[4]=o*M+a*E+l*D+c*H,r[8]=o*A+a*C+l*U+c*B,r[12]=o*S+a*R+l*O+c*q,r[1]=h*y+u*w+d*P+f*z,r[5]=h*M+u*E+d*D+f*H,r[9]=h*A+u*C+d*U+f*B,r[13]=h*S+u*R+d*O+f*q,r[2]=p*y+v*w+g*P+m*z,r[6]=p*M+v*E+g*D+m*H,r[10]=p*A+v*C+g*U+m*B,r[14]=p*S+v*R+g*O+m*q,r[3]=x*y+_*w+b*P+T*z,r[7]=x*M+_*E+b*D+T*H,r[11]=x*A+_*C+b*U+T*B,r[15]=x*S+_*R+b*O+T*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+v*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=u*g*c-v*d*c+v*l*f-a*g*f-u*l*m+a*d*m,_=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,b=h*v*c-p*u*c+p*a*f-o*v*f-h*a*m+o*u*m,T=p*u*l-h*v*l-p*a*d+o*v*d+h*a*g-o*u*g,y=e*x+i*_+n*b+r*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=x*M,t[1]=(v*d*r-u*g*r-v*n*f+i*g*f+u*n*m-i*d*m)*M,t[2]=(a*g*r-v*l*r+v*n*c-i*g*c-a*n*m+i*l*m)*M,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*M,t[4]=_*M,t[5]=(h*g*r-p*d*r+p*n*f-e*g*f-h*n*m+e*d*m)*M,t[6]=(p*l*r-o*g*r-p*n*c+e*g*c+o*n*m-e*l*m)*M,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*M,t[8]=b*M,t[9]=(p*u*r-h*v*r-p*i*f+e*v*f+h*i*m-e*u*m)*M,t[10]=(o*v*r-p*a*r+p*i*c-e*v*c-o*i*m+e*a*m)*M,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*M,t[12]=T*M,t[13]=(h*v*n-p*u*n+p*i*d-e*v*d-h*i*g+e*u*g)*M,t[14]=(p*a*n-o*v*n-p*i*l+e*v*l+o*i*g-e*a*g)*M,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*M,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,g=o*u,m=a*u,x=l*c,_=l*h,b=l*u,T=i.x,y=i.y,M=i.z;return n[0]=(1-(v+m))*T,n[1]=(f+b)*T,n[2]=(p-_)*T,n[3]=0,n[4]=(f-b)*y,n[5]=(1-(d+m))*y,n[6]=(g+x)*y,n[7]=0,n[8]=(p+_)*M,n[9]=(g-x)*M,n[10]=(1-(d+v))*M,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=jr.set(n[0],n[1],n[2]).length(),o=jr.set(n[4],n[5],n[6]).length(),a=jr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Pn.copy(this);let c=1/r,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Ln)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===aa)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Ln)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===aa)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},jr=new G,Pn=new ue,Y2=new G(0,0,0),Z2=new G(1,1,1),Ns=new G,Al=new G,en=new G,z0=new ue,F0=new Un,Ei=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return z0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(z0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return F0.setFromEuler(this),this.setFromQuaternion(F0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},j2=0,B0=new G,Kr=new Un,cs=new ue,El=new G,Yo=new G,K2=new G,$2=new Un,O0=new G(1,0,0),V0=new G(0,1,0),G0=new G(0,0,1),H0={type:"added"},J2={type:"removed"},$r={type:"childadded",child:null},sf={type:"childremoved",child:null},ai=class s extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j2++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Ei,i=new Un,n=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new ve}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.premultiply(Kr),this}rotateX(t){return this.rotateOnAxis(O0,t)}rotateY(t){return this.rotateOnAxis(V0,t)}rotateZ(t){return this.rotateOnAxis(G0,t)}translateOnAxis(t,e){return B0.copy(t).applyQuaternion(this.quaternion),this.position.add(B0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(O0,t)}translateY(t){return this.translateOnAxis(V0,t)}translateZ(t){return this.translateOnAxis(G0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?El.copy(t):El.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Yo,El,this.up):cs.lookAt(El,Yo,this.up),this.quaternion.setFromRotationMatrix(cs),n&&(cs.extractRotation(n.matrixWorld),Kr.setFromRotationMatrix(cs),this.quaternion.premultiply(Kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(H0),$r.child=t,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J2),sf.child=t,this.dispatchEvent(sf),sf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(H0),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,K2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,$2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};ai.DEFAULT_UP=new G(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Dn=new G,hs=new G,rf=new G,us=new G,Jr=new G,Qr=new G,W0=new G,of=new G,af=new G,lf=new G,cf=new Re,hf=new Re,uf=new Re,fs=class s{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Dn.subVectors(t,e),n.cross(Dn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Dn.subVectors(n,e),hs.subVectors(i,e),rf.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(hs),l=Dn.dot(rf),c=hs.dot(hs),h=hs.dot(rf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return cf.setScalar(0),hf.setScalar(0),uf.setScalar(0),cf.fromBufferAttribute(t,e),hf.fromBufferAttribute(t,i),uf.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(cf,r.x),o.addScaledVector(hf,r.y),o.addScaledVector(uf,r.z),o}static isFrontFacing(t,e,i,n){return Dn.subVectors(i,e),hs.subVectors(t,e),Dn.cross(hs).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Dn.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Jr.subVectors(n,i),Qr.subVectors(r,i),of.subVectors(t,i);let l=Jr.dot(of),c=Qr.dot(of);if(l<=0&&c<=0)return e.copy(i);af.subVectors(t,n);let h=Jr.dot(af),u=Qr.dot(af);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Jr,o);lf.subVectors(t,r);let f=Jr.dot(lf),p=Qr.dot(lf);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Qr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return W0.subVectors(r,n),a=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(W0,a);let m=1/(g+v+d);return o=v*m,a=d*m,e.copy(i).addScaledVector(Jr,o).addScaledVector(Qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Cl={h:0,s:0,l:0};ge=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Ue.workingColorSpace){if(t=G2(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ff(o,r,t+1/3),this.g=ff(o,r,t),this.b=ff(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,n),this}setStyle(t,e=Ti){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ti){let i=tm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ti){return Ue.workingToColorSpace(Di.copy(this),t),Math.round(Se(Di.r*255,0,255))*65536+Math.round(Se(Di.g*255,0,255))*256+Math.round(Se(Di.b*255,0,255))}getHexString(t=Ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Di.copy(this),e);let i=Di.r,n=Di.g,r=Di.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Di.copy(this),e),t.r=Di.r,t.g=Di.g,t.b=Di.b,t}getStyle(t=Ti){Ue.workingToColorSpace(Di.copy(this),t);let e=Di.r,i=Di.g,n=Di.b;return t!==Ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(Cl);let i=Yu(zs.h,Cl.h,e),n=Yu(zs.s,Cl.s,e),r=Yu(zs.l,Cl.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Di=new ge;ge.NAMES=tm;Q2=0,yn=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q2++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=mr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ql,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ql&&(i.blendDst=this.blendDst),this.blendEquation!==Os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},li=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ds=ty();ha=class{static toHalfFloat(t){return Xi(t)}static fromHalfFloat(t){return ea(t)}},fi=new G,Rl=new Ot,ey=0,Fe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ey++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Rl.fromBufferAttribute(this,e),Rl.applyMatrix3(t),this.setXY(e,Rl.x,Rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix3(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}},xr=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}},ua=class extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}},fa=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=ea(this.array[t*this.itemSize]);return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=Xi(e),this}getY(t){let e=ea(this.array[t*this.itemSize+1]);return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=Xi(e),this}getZ(t){let e=ea(this.array[t*this.itemSize+2]);return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=Xi(e),this}getW(t){let e=ea(this.array[t*this.itemSize+3]);return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=Xi(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=Xi(e),this.array[t+1]=Xi(i),this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array)),this.array[t+0]=Xi(e),this.array[t+1]=Xi(i),this.array[t+2]=Xi(n),this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array),r=be(r,this.array)),this.array[t+0]=Xi(e),this.array[t+1]=Xi(i),this.array[t+2]=Xi(n),this.array[t+3]=Xi(r),this}},ke=class extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},iy=0,gn=new ue,df=new ai,to=new G,nn=new xn,Zo=new xn,wi=new G,qe=class s extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?ua:xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return df.lookAt(t),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(wi.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(wi),wi.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(wi)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(wi.addVectors(nn.min,Zo.min),nn.expandByPoint(wi),wi.addVectors(nn.max,Zo.max),nn.expandByPoint(wi)):(nn.expandByPoint(Zo.min),nn.expandByPoint(Zo.max))}nn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)wi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(to.fromBufferAttribute(t,c),wi.add(to)),n=Math.max(n,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new G,l[A]=new G;let c=new G,h=new G,u=new G,d=new Ot,f=new Ot,p=new Ot,v=new G,g=new G;function m(A,S,w){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),a[A].add(v),a[S].add(v),a[w].add(v),l[A].add(g),l[S].add(g),l[w].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,S=x.length;A<S;++A){let w=x[A],E=w.start,C=w.count;for(let R=E,P=E+C;R<P;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new G,b=new G,T=new G,y=new G;function M(A){T.fromBufferAttribute(n,A),y.copy(T);let S=a[A];_.copy(S),_.sub(T.multiplyScalar(T.dot(S))).normalize(),b.crossVectors(y,S);let E=b.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,E)}for(let A=0,S=x.length;A<S;++A){let w=x[A],E=w.start,C=w.count;for(let R=E,P=E+C;R<P;R+=3)M(t.getX(R+0)),M(t.getX(R+1)),M(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},q0=new ue,fr=new go,Il=new qn,X0=new G,Pl=new G,Dl=new G,Ll=new G,pf=new G,Ul=new G,Y0=new G,kl=new G,Ye=class extends ai{constructor(t=new qe,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(pf.fromBufferAttribute(u,t),o?Ul.addScaledVector(pf,h):Ul.addScaledVector(pf.sub(e),h))}e.add(Ul)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(Il.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Il,X0)===null||fr.origin.distanceToSquared(X0)>(t.far-t.near)**2))&&(q0.copy(r).invert(),fr.copy(t.ray).applyMatrix4(q0),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,T=_;b<T;b+=3){let y=a.getX(b),M=a.getX(b+1),A=a.getX(b+2);n=Nl(this,m,t,i,c,h,u,y,M,A),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);n=Nl(this,o,t,i,c,h,u,x,_,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,T=_;b<T;b+=3){let y=b,M=b+1,A=b+2;n=Nl(this,m,t,i,c,h,u,y,M,A),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=g,_=g+1,b=g+2;n=Nl(this,o,t,i,c,h,u,x,_,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};_n=class s extends qe{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function p(v,g,m,x,_,b,T,y,M,A,S){let w=b/M,E=T/A,C=b/2,R=T/2,P=y/2,D=M+1,U=A+1,O=0,z=0,H=new G;for(let B=0;B<U;B++){let q=B*E-R;for(let st=0;st<D;st++){let et=st*w-C;H[v]=et*x,H[g]=q*_,H[m]=P,c.push(H.x,H.y,H.z),H[v]=0,H[g]=0,H[m]=y>0?1:-1,h.push(H.x,H.y,H.z),u.push(st/M),u.push(1-B/A),O+=1}}for(let B=0;B<A;B++)for(let q=0;q<M;q++){let st=d+q+D*B,et=d+q+D*(B+1),Q=d+(q+1)+D*(B+1),j=d+(q+1)+D*B;l.push(st,et,j),l.push(et,Q,j),z+=6}a.addGroup(f,z,S),f+=z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};em={clone:Er,merge:zi},ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ry,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=sy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vs=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new G,Z0=new Ot,j0=new Ot,di=class extends vs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Z0,j0),e.subVectors(j0,Z0)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xu*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},eo=-90,io=1,yr=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new di(eo,io,t,e);n.layers=this.layers,this.add(n);let r=new di(eo,io,t,e);r.layers=this.layers,this.add(r);let o=new di(eo,io,t,e);o.layers=this.layers,this.add(o);let a=new di(eo,io,t,e);a.layers=this.layers,this.add(a);let l=new di(eo,io,t,e);l.layers=this.layers,this.add(l);let c=new di(eo,io,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},da=class extends ki{constructor(t=[],e=Tr,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_r=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new da(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new _n(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ci,blending:bs});r.uniforms.tEquirect.value=e;let o=new Ye(n,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=Ie),new yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},ps=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ps;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xn=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bi=new G,xo=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bi.fromBufferAttribute(this,e),Bi.applyMatrix4(t),this.setXYZ(e,Bi.x,Bi.y,Bi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bi.fromBufferAttribute(this,e),Bi.applyNormalMatrix(t),this.setXYZ(e,Bi.x,Bi.y,Bi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bi.fromBufferAttribute(this,e),Bi.transformDirection(t),this.setXYZ(e,Bi.x,Bi.y,Bi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),n=be(n,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vs=class extends yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jo=new G,so=new G,ro=new G,oo=new Ot,Ko=new Ot,im=new ue,zl=new G,$o=new G,Fl=new G,K0=new Ot,mf=new Ot,$0=new Ot,br=class extends ai{constructor(t=new Vs){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new qe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pa(e,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new xo(i,3,0,!1)),no.setAttribute("uv",new xo(i,2,3,!1))}this.geometry=no,this.material=t,this.center=new Ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),im.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;Bl(zl.set(-.5,-.5,0),ro,o,so,n,r),Bl($o.set(.5,-.5,0),ro,o,so,n,r),Bl(Fl.set(.5,.5,0),ro,o,so,n,r),K0.set(0,0),mf.set(1,0),$0.set(1,1);let a=t.ray.intersectTriangle(zl,$o,Fl,!1,jo);if(a===null&&(Bl($o.set(-.5,.5,0),ro,o,so,n,r),mf.set(0,1),a=t.ray.intersectTriangle(zl,Fl,$o,!1,jo),a===null))return;let l=t.ray.origin.distanceTo(jo);l<t.near||l>t.far||e.push({distance:l,point:jo.clone(),uv:fs.getInterpolation(jo,zl,$o,Fl,K0,mf,$0,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};bn=class extends ki{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ai,h=Ai,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zi=class extends Fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ao=new ue,J0=new ue,Ol=[],Q0=new xn,ly=new ue,Jo=new Ye,Qo=new qn,xs=class extends Ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ao),Q0.copy(t.boundingBox).applyMatrix4(ao),this.boundingBox.union(Q0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ao),Qo.copy(t.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(Qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),t.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ao),J0.multiplyMatrices(i,ao),Jo.matrixWorld=J0,Jo.raycast(t,Ol);for(let o=0,a=Ol.length;o<a;o++){let l=Ol[o];l.instanceId=r,l.object=this,e.push(l)}Ol.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(n*this.count),n,this.count,Zn,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gf=new G,cy=new G,hy=new ve,vn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=gf.subVectors(i,e).cross(cy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gf),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hy.getNormalMatrix(t),n=this.coplanarPoint(gf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new qn,uy=new Ot(.5,.5),Vl=new G,Gs=class{constructor(t=new vn,e=new vn,i=new vn,n=new vn,r=new vn,o=new vn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],b=r[14],T=r[15];if(n[0].setComponents(c-o,f-h,m-p,T-x).normalize(),n[1].setComponents(c+o,f+h,m+p,T+x).normalize(),n[2].setComponents(c+a,f+u,m+v,T+_).normalize(),n[3].setComponents(c-a,f-u,m-v,T-_).normalize(),i)n[4].setComponents(l,d,g,b).normalize(),n[5].setComponents(c-l,f-d,m-g,T-b).normalize();else if(n[4].setComponents(c-l,f-d,m-g,T-b).normalize(),e===Ln)n[5].setComponents(c+l,f+d,m+g,T+b).normalize();else if(e===aa)n[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=uy.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Vl.x=n.normal.x>0?t.max.x:t.min.x,Vl.y=n.normal.y>0?t.max.y:t.min.y,Vl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yo=class extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oc=new G,ac=new G,tp=new ue,ta=new go,Gl=new qn,vf=new G,ep=new G,lc=class extends ai{constructor(t=new qe,e=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)oc.fromBufferAttribute(e,n-1),ac.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=oc.distanceTo(ac);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(n),Gl.radius+=r,t.ray.intersectsSphere(Gl)===!1)return;tp.copy(n).invert(),ta.copy(t.ray).applyMatrix4(tp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),x=h.getX(v+1),_=Hl(this,t,ta,l,m,x,v);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=Hl(this,t,ta,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=Hl(this,t,ta,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Hl(this,t,ta,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ip=new G,np=new G,ma=class extends lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)ip.fromBufferAttribute(e,n),np.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ip.distanceTo(np);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},cc=class extends yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sp=new ue,Af=new go,Wl=new qn,ql=new G,ga=class extends ai{constructor(t=new qe,e=new cc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(n),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;sp.copy(n).invert(),Af.copy(t.ray).applyMatrix4(sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);ql.fromBufferAttribute(u,g),rp(ql,g,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)ql.fromBufferAttribute(u,p),rp(ql,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};va=class extends ki{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ys=class extends ki{constructor(t,e,i=Mn,n,r,o,a=Ai,l=Ai,c,h=ho,u=1){if(h!==ho&&h!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xa=class extends ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ya=class s extends qe{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],g=i/2,m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function x(){let b=new G,T=new G,y=0,M=(e-t)/i;for(let A=0;A<=r;A++){let S=[],w=A/r,E=w*(e-t)+t;for(let C=0;C<=n;C++){let R=C/n,P=R*l+a,D=Math.sin(P),U=Math.cos(P);T.x=E*D,T.y=-w*i+g,T.z=E*U,u.push(T.x,T.y,T.z),b.set(D,M,U).normalize(),d.push(b.x,b.y,b.z),f.push(R,1-w),S.push(p++)}v.push(S)}for(let A=0;A<n;A++)for(let S=0;S<r;S++){let w=v[S][A],E=v[S+1][A],C=v[S+1][A+1],R=v[S][A+1];(t>0||S!==0)&&(h.push(w,E,R),y+=3),(e>0||S!==r-1)&&(h.push(E,C,R),y+=3)}c.addGroup(m,y,0),m+=y}function _(b){let T=p,y=new Ot,M=new G,A=0,S=b===!0?t:e,w=b===!0?1:-1;for(let C=1;C<=n;C++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;let E=p;for(let C=0;C<=n;C++){let P=C/n*l+a,D=Math.cos(P),U=Math.sin(P);M.x=S*U,M.y=g*w,M.z=S*D,u.push(M.x,M.y,M.z),d.push(0,w,0),y.x=D*.5+.5,y.y=U*.5*w+.5,f.push(y.x,y.y),p++}for(let C=0;C<n;C++){let R=T+C,P=E+C;b===!0?h.push(P,P+1,R):h.push(P+1,P,R),A+=3}c.addGroup(m,A,b===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hc=class s extends qe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new G,b=new G,T=new G;for(let y=0;y<e.length;y+=3)f(e[y+0],_),f(e[y+1],b),f(e[y+2],T),l(_,b,T,x)}function l(x,_,b,T){let y=T+1,M=[];for(let A=0;A<=y;A++){M[A]=[];let S=x.clone().lerp(b,A/y),w=_.clone().lerp(b,A/y),E=y-A;for(let C=0;C<=E;C++)C===0&&A===y?M[A][C]=S:M[A][C]=S.clone().lerp(w,C/E)}for(let A=0;A<y;A++)for(let S=0;S<2*(y-A)-1;S++){let w=Math.floor(S/2);S%2===0?(d(M[A][w+1]),d(M[A+1][w]),d(M[A][w])):(d(M[A][w+1]),d(M[A+1][w+1]),d(M[A+1][w]))}}function c(x){let _=new G;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(x),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let x=new G;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let b=g(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;o.push(b,1-T)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],b=o[x+2],T=o[x+4],y=Math.max(_,b,T),M=Math.min(_,b,T);y>.9&&M<.1&&(_<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let b=x*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){let x=new G,_=new G,b=new G,T=new G,y=new Ot,M=new Ot,A=new Ot;for(let S=0,w=0;S<r.length;S+=9,w+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),y.set(o[w+0],o[w+1]),M.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),T.copy(x).add(_).add(b).divideScalar(3);let E=g(T);v(y,w+0,x,E),v(M,w+2,_,E),v(A,w+4,b,E)}}function v(x,_,b,T){T<0&&x.x===1&&(o[_]=x.x-1),b.x===0&&b.z===0&&(o[_]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new Ot:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,n=[],r=[],o=[],a=new G,l=new ue;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Se(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Se(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_a=class extends wn{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ot){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uc=class extends _a{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Xl=new G,xf=new Yf,yf=new Yf,_f=new Yf,Sn=class extends wn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new G){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Xl.subVectors(n[0],n[1]).add(n[0]),c=Xl);let u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Xl.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),xf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),yf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),_f.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(xf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_f.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(xf.calc(l),yf.calc(l),_f.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new G().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};fc=class extends wn{constructor(t=new Ot,e=new Ot,i=new Ot,n=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Ot){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,n.x,r.x,o.x,a.x),sa(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends wn{constructor(t=new G,e=new G,i=new G,n=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new G){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,n.x,r.x,o.x,a.x),sa(t,n.y,r.y,o.y,a.y),sa(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pc=class extends wn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends wn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends wn{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(na(t,n.x,r.x,o.x),na(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends wn{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(na(t,n.x,r.x,o.x),na(t,n.y,r.y,o.y),na(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(op(a,l.x,c.x,h.x,u.x),op(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Ot().fromArray(n))}return this}},yy=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:Sn,CubicBezierCurve:fc,CubicBezierCurve3:dc,EllipseCurve:_a,LineCurve:pc,LineCurve3:mc,QuadraticBezierCurve:gc,QuadraticBezierCurve3:ba,SplineCurve:vc});Rf=class{static triangulate(t,e,i=2){return _y(t,e,i)}},Ta=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];lp(t),cp(i,t);let o=t.length;e.forEach(lp);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,cp(i,e[l]);let a=Rf.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Aa=class s extends hc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ge=class s extends qe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*d-o;for(let _=0;_<c;_++){let b=_*u-r;p.push(b,-x,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let _=x+c*m,b=x+c*(m+1),T=x+1+c*(m+1),y=x+1+c*m;f.push(_,b,y),f.push(b,T,y)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ea=class s extends qe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,d=new G,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,b=0;m===0&&o===0?b=.5/e:m===i&&l===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let y=T/e;u.x=-t*Math.cos(n+y*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(n+y*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(y+b,1-_),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let _=h[m][x+1],b=h[m][x],T=h[m+1][x],y=h[m+1][x+1];(m!==0||o>0)&&f.push(_,b,y),(m!==i-1||l<Math.PI)&&f.push(b,T,y)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bo=class s extends qe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new G,u=new G,d=new G;for(let f=0;f<=i;f++)for(let p=0;p<=n;p++){let v=p/n*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=n;p++){let v=(n+1)*f+p-1,g=(n+1)*(f-1)+p-1,m=(n+1)*(f-1)+p,x=(n+1)*f+p;o.push(v,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ca=class s extends qe{constructor(t=new ba(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Ot,h=new G,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),x(),m()}function g(_){h=t.getPointAt(_/e,h);let b=o.normals[_],T=o.binormals[_];for(let y=0;y<=n;y++){let M=y/n*Math.PI*2,A=Math.sin(M),S=-Math.cos(M);l.x=S*b.x+A*T.x,l.y=S*b.y+A*T.y,l.z=S*b.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let b=1;b<=n;b++){let T=(n+1)*(_-1)+(b-1),y=(n+1)*_+(b-1),M=(n+1)*_+b,A=(n+1)*(_-1)+b;p.push(T,y,A),p.push(y,M,A)}}function x(){for(let _=0;_<=e;_++)for(let b=0;b<=n;b++)c.x=_/e,c.y=b/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new yy[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Hs=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends Hs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Sr=class extends yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wo=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xc=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Mr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Mr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wf,endingEnd:wf}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,a=2*e-i;break;case Mf:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:o=t,l=2*i-e;break;case Mf:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*v+.5*p,b=f*g-f*v;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+x*o[c+T]+_*o[l+T]+b*o[u+T];return r}},_c=class extends Mr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},bc=class extends Mr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},sn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jl(e,this.TimeBufferType),this.values=jl(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jl(t.times,Array),values:jl(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case ec:e=this.InterpolantFactoryMethodLinear;break;case Kl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&zy(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=ec;Ws=class extends sn{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=ra;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;wc=class extends sn{constructor(t,e,i,n){super(t,e,i,n)}};wc.prototype.ValueTypeName="color";Sc=class extends sn{constructor(t,e,i,n){super(t,e,i,n)}};Sc.prototype.ValueTypeName="number";Mc=class extends Mr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ia=class extends sn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;qs=class extends sn{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=ra;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;Tc=class extends sn{constructor(t,e,i,n){super(t,e,i,n)}};Tc.prototype.ValueTypeName="vector";$l={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ac=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},am=new Ac,So=class{constructor(t){this.manager=t!==void 0?t:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";lo=new WeakMap,Ec=class extends So{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=$l.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=lo.get(o);u===void 0&&(u=[],lo.set(o,u)),u.push({onLoad:e,onError:n})}return o}let a=uo("img");function l(){h(),e&&e(this);let u=lo.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}lo.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),$l.remove(`image:${t}`);let d=lo.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}lo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$l.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},Pa=class extends So{constructor(t){super(t)}load(t,e,i,n){let r=new ki,o=new Ec(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Da=class extends ai{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},La=class extends Da{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bf=new ue,hp=new G,up=new G,If=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hp.setFromMatrixPosition(t.matrixWorld),e.position.copy(hp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_s=class extends vs{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pf=class extends If{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new Pf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},rn=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Cc=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Zf="\\[\\]\\.:\\/",Fy=new RegExp("["+Zf+"]","g"),jf="[^"+Zf+"]",By="[^"+Zf.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",jf),Vy=/(WCOD+)?/.source.replace("WCOD",By),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jf),Hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jf),Wy=new RegExp("^"+Oy+Vy+Gy+Hy+"$"),qy=["material","materials","bones","map"],Df=class{constructor(t,e,i){let n=i||ti.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ti=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fy,"")}static parseTrackName(t){let e=Wy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);qy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ti.Composite=Df;ti.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ti.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ti.prototype.GetterByBindingType=[ti.prototype._getValue_direct,ti.prototype._getValue_array,ti.prototype._getValue_arrayElement,ti.prototype._getValue_toArray];ti.prototype.SetterByBindingTypeAndVersioning=[[ti.prototype._setValue_direct,ti.prototype._setValue_direct_setNeedsUpdate,ti.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_array,ti.prototype._setValue_array_setNeedsUpdate,ti.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_arrayElement,ti.prototype._setValue_arrayElement_setNeedsUpdate,ti.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_fromArray,ti.prototype._setValue_fromArray_setNeedsUpdate,ti.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];G4=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Pm(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function $y(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}function Db(s,t,e,i,n,r,o){let a=new ge(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function v(_){let b=!1,T=p(_);T===null?m(a,l):T&&T.isColor&&(m(T,1),b=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,b){let T=p(b);T&&(T.isCubeTexture||T.mapping===ka)?(h===void 0&&(h=new Ye(new _n(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Er(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Cr.copy(b.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(Cr)),h.material.toneMapped=Ue.getTransfer(T.colorSpace)!==We,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ye(new Ge(2,2),new Pe({name:"BackgroundMaterial",uniforms:Er(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ue.getTransfer(T.colorSpace)!==We,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,b){_.getRGB(wh,Xf(s)),i.buffers.color.setClear(wh.r,wh.g,wh.b,b,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:g,dispose:x}}function Lb(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(w,E,C,R,P){let D=!1,U=u(R,C,E);r!==U&&(r=U,c(r.object)),D=f(w,R,C,P),D&&p(w,R,C,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(w,E,C,R),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,E,C){let R=C.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let D=P[E.id];D===void 0&&(D={},P[E.id]=D);let U=D[R];return U===void 0&&(U=d(l()),D[R]=U),U}function d(w){let E=[],C=[],R=[];for(let P=0;P<e;P++)E[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:R,object:w,attributes:{},index:null}}function f(w,E,C,R){let P=r.attributes,D=E.attributes,U=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let B=P[z],q=D[z];if(q===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),B===void 0||B.attribute!==q||q&&B.data!==q.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function p(w,E,C,R){let P={},D=E.attributes,U=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let B=D[z];B===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));let q={};q.attribute=B,B&&B.data&&(q.data=B.data),P[z]=q,U++}r.attributes=P,r.attributesNum=U,r.index=R}function v(){let w=r.newAttributes;for(let E=0,C=w.length;E<C;E++)w[E]=0}function g(w){m(w,0)}function m(w,E){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[w]=1,R[w]===0&&(s.enableVertexAttribArray(w),R[w]=1),P[w]!==E&&(s.vertexAttribDivisor(w,E),P[w]=E)}function x(){let w=r.newAttributes,E=r.enabledAttributes;for(let C=0,R=E.length;C<R;C++)E[C]!==w[C]&&(s.disableVertexAttribArray(C),E[C]=0)}function _(w,E,C,R,P,D,U){U===!0?s.vertexAttribIPointer(w,E,C,P,D):s.vertexAttribPointer(w,E,C,R,P,D)}function b(w,E,C,R){v();let P=R.attributes,D=C.getAttributes(),U=E.defaultAttributeValues;for(let O in D){let z=D[O];if(z.location>=0){let H=P[O];if(H===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){let B=H.normalized,q=H.itemSize,st=t.get(H);if(st===void 0)continue;let et=st.buffer,Q=st.type,j=st.bytesPerElement,F=Q===s.INT||Q===s.UNSIGNED_INT||H.gpuType===Vc;if(H.isInterleavedBufferAttribute){let X=H.data,ht=X.stride,yt=H.offset;if(X.isInstancedInterleavedBuffer){for(let mt=0;mt<z.locationSize;mt++)m(z.location+mt,X.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let mt=0;mt<z.locationSize;mt++)g(z.location+mt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let mt=0;mt<z.locationSize;mt++)_(z.location+mt,q/z.locationSize,Q,B,ht*j,(yt+q/z.locationSize*mt)*j,F)}else{if(H.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)m(z.location+X,H.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let X=0;X<z.locationSize;X++)g(z.location+X);s.bindBuffer(s.ARRAY_BUFFER,et);for(let X=0;X<z.locationSize;X++)_(z.location+X,q/z.locationSize,Q,B,q*j,q/z.locationSize*X*j,F)}}else if(U!==void 0){let B=U[O];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(z.location,B);break;case 3:s.vertexAttrib3fv(z.location,B);break;case 4:s.vertexAttrib4fv(z.location,B);break;default:s.vertexAttrib1fv(z.location,B)}}}}x()}function T(){A();for(let w in i){let E=i[w];for(let C in E){let R=E[C];for(let P in R)h(R[P].object),delete R[P];delete E[C]}delete i[w]}}function y(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let C in E){let R=E[C];for(let P in R)h(R[P].object),delete R[P];delete E[C]}delete i[w.id]}function M(w){for(let E in i){let C=i[E];if(C[w.id]===void 0)continue;let R=C[w.id];for(let P in R)h(R[P].object),delete R[P];delete C[w.id]}}function A(){S(),o=!0,r!==n&&(r=n,c(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Ub(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];e.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kb(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(M){return!(M!==ji&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let A=M===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ci&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Nn&&!A)}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:T,maxSamples:y}}function Nb(s){let t=this,e=null,i=0,n=!1,r=!1,o=new vn,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,_=x*4,b=m.clippingState||null;l.value=b,b=h(p,d,_,f);for(let T=0;T!==_;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=f;_!==v;++_,b+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function zb(s){let t=new WeakMap;function e(o,a){return a===Fc?o.mapping=Tr:a===Bc&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _r(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function Bb(s){let t=[],e=[],i=[],n=s,r=s-Co+1+lm.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Co?l=lm[o-s+Co-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*f),_=new Float32Array(g*p*f),b=new Float32Array(m*p*f);for(let y=0;y<f;y++){let M=y%3*2/3-1,A=y>2?0:-1,S=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];x.set(S,v*p*y),_.set(d,g*p*y);let w=[y,y,y,y,y,y];b.set(w,m*p*y)}let T=new qe;T.setAttribute("position",new Fe(x,v)),T.setAttribute("uv",new Fe(_,g)),T.setAttribute("faceIndex",new Fe(b,m)),t.push(T),n>Co&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function um(s,t,e){let i=new pi(s,t,e);return i.texture.mapping=ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sh(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Ob(s,t,e){let i=new Float32Array(Pr),n=new G(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function fm(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function dm(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function fd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vb(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fc||l===Bc,h=l===Tr||l===Ar;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Th(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Th(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Gb(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Hb(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let _=0,b=x.length;_<b;_+=3){let T=x[_+0],y=x[_+1],M=x[_+2];d.push(T,y,y,M,M,T)}}else if(p!==void 0){let x=p.array;v=p.version;for(let _=0,b=x.length/3-1;_<b;_+=3){let T=_+0,y=_+1,M=_+2;d.push(T,y,y,M,M,T)}}else return;let g=new(qf(d)?ua:xr)(d,1);g.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Wb(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,d*o,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,i,1)}function u(d,f,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x]*v[x];e.update(m,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Xb(s,t,e){let i=new WeakMap,n=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let b=a.attributes.position.count*_,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*T*4*u),M=new la(y,b,T,u);M.type=Nn,M.needsUpdate=!0;let A=_*4;for(let w=0;w<u;w++){let E=g[w],C=m[w],R=x[w],P=b*T*4*w;for(let D=0;D<E.count;D++){let U=D*A;f===!0&&(n.fromBufferAttribute(E,D),y[P+U+0]=n.x,y[P+U+1]=n.y,y[P+U+2]=n.z,y[P+U+3]=0),p===!0&&(n.fromBufferAttribute(C,D),y[P+U+4]=n.x,y[P+U+5]=n.y,y[P+U+6]=n.z,y[P+U+7]=0),v===!0&&(n.fromBufferAttribute(R,D),y[P+U+8]=n.x,y[P+U+9]=n.y,y[P+U+10]=n.z,y[P+U+11]=R.itemSize===4?n.w:1)}}d={count:u,texture:M,size:new Ot(b,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Yb(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function Io(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=mm[n];if(r===void 0&&(r=new Float32Array(n),mm[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function vi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function xi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Eh(s,t){let e=gm[t];e===void 0&&(e=new Int32Array(t),gm[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Zb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vi(e,t))return;s.uniform2fv(this.addr,t),xi(e,t)}}function Kb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vi(e,t))return;s.uniform3fv(this.addr,t),xi(e,t)}}function $b(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vi(e,t))return;s.uniform4fv(this.addr,t),xi(e,t)}}function Jb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(vi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xi(e,t)}else{if(vi(e,i))return;ym.set(i),s.uniformMatrix2fv(this.addr,!1,ym),xi(e,i)}}function Qb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(vi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xi(e,t)}else{if(vi(e,i))return;xm.set(i),s.uniformMatrix3fv(this.addr,!1,xm),xi(e,i)}}function tw(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(vi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xi(e,t)}else{if(vi(e,i))return;vm.set(i),s.uniformMatrix4fv(this.addr,!1,vm),xi(e,i)}}function ew(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function iw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vi(e,t))return;s.uniform2iv(this.addr,t),xi(e,t)}}function nw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vi(e,t))return;s.uniform3iv(this.addr,t),xi(e,t)}}function sw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vi(e,t))return;s.uniform4iv(this.addr,t),xi(e,t)}}function rw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ow(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vi(e,t))return;s.uniform2uiv(this.addr,t),xi(e,t)}}function aw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vi(e,t))return;s.uniform3uiv(this.addr,t),xi(e,t)}}function lw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vi(e,t))return;s.uniform4uiv(this.addr,t),xi(e,t)}}function cw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(pm.compareFunction=Ga,r=pm):r=Dm,e.setTexture2D(t||r,n)}function hw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Um,n)}function uw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||km,n)}function fw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Lm,n)}function dw(s){switch(s){case 5126:return Zb;case 35664:return jb;case 35665:return Kb;case 35666:return $b;case 35674:return Jb;case 35675:return Qb;case 35676:return tw;case 5124:case 35670:return ew;case 35667:case 35671:return iw;case 35668:case 35672:return nw;case 35669:case 35673:return sw;case 5125:return rw;case 36294:return ow;case 36295:return aw;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return hw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return fw}}function pw(s,t){s.uniform1fv(this.addr,t)}function mw(s,t){let e=Io(t,this.size,2);s.uniform2fv(this.addr,e)}function gw(s,t){let e=Io(t,this.size,3);s.uniform3fv(this.addr,e)}function vw(s,t){let e=Io(t,this.size,4);s.uniform4fv(this.addr,e)}function xw(s,t){let e=Io(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function yw(s,t){let e=Io(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _w(s,t){let e=Io(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bw(s,t){s.uniform1iv(this.addr,t)}function ww(s,t){s.uniform2iv(this.addr,t)}function Sw(s,t){s.uniform3iv(this.addr,t)}function Mw(s,t){s.uniform4iv(this.addr,t)}function Tw(s,t){s.uniform1uiv(this.addr,t)}function Aw(s,t){s.uniform2uiv(this.addr,t)}function Ew(s,t){s.uniform3uiv(this.addr,t)}function Cw(s,t){s.uniform4uiv(this.addr,t)}function Rw(s,t,e){let i=this.cache,n=t.length,r=Eh(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),xi(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Dm,r[o])}function Iw(s,t,e){let i=this.cache,n=t.length,r=Eh(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),xi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Um,r[o])}function Pw(s,t,e){let i=this.cache,n=t.length,r=Eh(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),xi(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||km,r[o])}function Dw(s,t,e){let i=this.cache,n=t.length,r=Eh(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),xi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Lm,r[o])}function Lw(s){switch(s){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return vw;case 35674:return xw;case 35675:return yw;case 35676:return _w;case 5124:case 35670:return bw;case 35667:case 35671:return ww;case 35668:case 35672:return Sw;case 35669:case 35673:return Mw;case 5125:return Tw;case 36294:return Aw;case 36295:return Ew;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Dw}}function _m(s,t){s.seq.push(t),s.map[t.id]=t}function Uw(s,t,e){let i=s.name,n=i.length;for(nd.lastIndex=0;;){let r=nd.exec(i),o=nd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){_m(e,c===void 0?new sd(a,s,t):new rd(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new od(a),_m(e,u)),e=u}}}function bm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function zw(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Fw(s){Ue._getMatrix(wm,Ue.workingColorSpace,s);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(s)){case oa:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Sm(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zw(s.getShaderSource(t),a)}else return r}function Bw(s,t){let e=Fw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ow(s,t){let e;switch(t){case Up:e="Linear";break;case kp:e="Reinhard";break;case Np:e="Cineon";break;case zp:e="ACESFilmic";break;case Bp:e="AgX";break;case Op:e="Neutral";break;case Fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Vw(){Ue.getLuminanceCoefficients(Mh);let s=Mh.x.toFixed(4),t=Mh.y.toFixed(4),e=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Hw(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ww(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ha(s){return s!==""}function Mm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function ad(s){return s.replace(qw,Yw)}function Yw(s,t){let e=we[t];if(e===void 0){let i=Xw.get(t);if(i!==void 0)e=we[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ad(e)}function Am(s){return s.replace(Zw,jw)}function jw(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Em(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kw(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function $w(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jw(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function Qw(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zc:t="ENVMAP_BLENDING_MULTIPLY";break;case Dp:t="ENVMAP_BLENDING_MIX";break;case Lp:t="ENVMAP_BLENDING_ADD";break}return t}function tS(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function eS(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Kw(e),c=$w(e),h=Jw(e),u=Qw(e),d=tS(e),f=Gw(e),p=Hw(r),v=n.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ha).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ha).join(`
`),m.length>0&&(m+=`
`)):(g=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),m=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ws?"#define TONE_MAPPING":"",e.toneMapping!==ws?we.tonemapping_pars_fragment:"",e.toneMapping!==ws?Ow("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Bw("linearToOutputTexel",e.outputColorSpace),Vw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),o=ad(o),o=Mm(o,e),o=Tm(o,e),a=ad(a),a=Mm(a,e),a=Tm(a,e),o=Am(o),a=Am(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+g+o,b=x+m+a,T=bm(n,n.VERTEX_SHADER,_),y=bm(n,n.FRAGMENT_SHADER,b);n.attachShader(v,T),n.attachShader(v,y),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function M(E){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(v)||"",R=n.getShaderInfoLog(T)||"",P=n.getShaderInfoLog(y)||"",D=C.trim(),U=R.trim(),O=P.trim(),z=!0,H=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,T,y);else{let B=Sm(n,T,"vertex"),q=Sm(n,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+B+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||O==="")&&(H=!1);H&&(E.diagnostics={runnable:z,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:O,prefix:m}})}n.deleteShader(T),n.deleteShader(y),A=new Ro(n,v),S=Ww(n,v)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(v,kw)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=y,this}function nS(s,t,e,i,n,r,o){let a=new ca,l=new ld,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,E,C,R){let P=C.fog,D=R.geometry,U=S.isMeshStandardMaterial?C.environment:null,O=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),z=O&&O.mapping===ka?O.image.height:null,H=p[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=B!==void 0?B.length:0,st=0;D.morphAttributes.position!==void 0&&(st=1),D.morphAttributes.normal!==void 0&&(st=2),D.morphAttributes.color!==void 0&&(st=3);let et,Q,j,F;if(H){let Ve=Kn[H];et=Ve.vertexShader,Q=Ve.fragmentShader}else et=S.vertexShader,Q=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),F=l.getFragmentShaderID(S);let X=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),yt=R.isInstancedMesh===!0,mt=R.isBatchedMesh===!0,gt=!!S.map,Vt=!!S.matcap,k=!!O,Tt=!!S.aoMap,xt=!!S.lightMap,vt=!!S.bumpMap,ct=!!S.normalMap,ne=!!S.displacementMap,It=!!S.emissiveMap,Wt=!!S.metalnessMap,qt=!!S.roughnessMap,Dt=S.anisotropy>0,N=S.clearcoat>0,I=S.dispersion>0,$=S.iridescence>0,dt=S.sheen>0,bt=S.transmission>0,ut=Dt&&!!S.anisotropyMap,Xt=N&&!!S.clearcoatMap,At=N&&!!S.clearcoatNormalMap,Qt=N&&!!S.clearcoatRoughnessMap,ee=$&&!!S.iridescenceMap,Mt=$&&!!S.iridescenceThicknessMap,zt=dt&&!!S.sheenColorMap,fe=dt&&!!S.sheenRoughnessMap,ie=!!S.specularMap,Ft=!!S.specularColorMap,_e=!!S.specularIntensityMap,Y=bt&&!!S.transmissionMap,Pt=bt&&!!S.thicknessMap,Lt=!!S.gradientMap,jt=!!S.alphaMap,Et=S.alphaTest>0,_t=!!S.alphaHash,te=!!S.extensions,ye=ws;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ye=s.toneMapping);let $e={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:Q,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:F,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:mt,batchingColor:mt&&R._colorsTexture!==null,instancing:yt,instancingColor:yt&&R.instanceColor!==null,instancingMorph:yt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?s.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:vr,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:Vt,envMap:k,envMapMode:k&&O.mapping,envMapCubeUVHeight:z,aoMap:Tt,lightMap:xt,bumpMap:vt,normalMap:ct,displacementMap:d&&ne,emissiveMap:It,normalMapObjectSpace:ct&&S.normalMapType===Wp,normalMapTangentSpace:ct&&S.normalMapType===bh,metalnessMap:Wt,roughnessMap:qt,anisotropy:Dt,anisotropyMap:ut,clearcoat:N,clearcoatMap:Xt,clearcoatNormalMap:At,clearcoatRoughnessMap:Qt,dispersion:I,iridescence:$,iridescenceMap:ee,iridescenceThicknessMap:Mt,sheen:dt,sheenColorMap:zt,sheenRoughnessMap:fe,specularMap:ie,specularColorMap:Ft,specularIntensityMap:_e,transmission:bt,transmissionMap:Y,thicknessMap:Pt,gradientMap:Lt,opaque:S.transparent===!1&&S.blending===mr&&S.alphaToCoverage===!1,alphaMap:jt,alphaTest:Et,alphaHash:_t,combine:S.combine,mapUv:gt&&v(S.map.channel),aoMapUv:Tt&&v(S.aoMap.channel),lightMapUv:xt&&v(S.lightMap.channel),bumpMapUv:vt&&v(S.bumpMap.channel),normalMapUv:ct&&v(S.normalMap.channel),displacementMapUv:ne&&v(S.displacementMap.channel),emissiveMapUv:It&&v(S.emissiveMap.channel),metalnessMapUv:Wt&&v(S.metalnessMap.channel),roughnessMapUv:qt&&v(S.roughnessMap.channel),anisotropyMapUv:ut&&v(S.anisotropyMap.channel),clearcoatMapUv:Xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:At&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&v(S.sheenRoughnessMap.channel),specularMapUv:ie&&v(S.specularMap.channel),specularColorMapUv:Ft&&v(S.specularColorMap.channel),specularIntensityMapUv:_e&&v(S.specularIntensityMap.channel),transmissionMapUv:Y&&v(S.transmissionMap.channel),thicknessMapUv:Pt&&v(S.thicknessMap.channel),alphaMapUv:jt&&v(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ct||Dt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(gt||jt),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:st,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&Ue.getTransfer(S.map.colorSpace)===We,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(S.emissiveMap.colorSpace)===We,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ut,flipSided:S.side===Ci,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&S.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function m(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)w.push(E),w.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(x(w,S),_(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let w=p[S.type],E;if(w){let C=Kn[w];E=em.clone(C.uniforms)}else E=S.uniforms;return E}function T(S,w){let E;for(let C=0,R=h.length;C<R;C++){let P=h[C];if(P.cacheKey===w){E=P,++E.usedTimes;break}}return E===void 0&&(E=new eS(s,w,S,r),h.push(E)),E}function y(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function M(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:T,releaseProgram:y,releaseShaderCache:M,programs:h,dispose:A}}function sS(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function rS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Cm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rm(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,d,f,p,v,g){let m=o(u,d,f,p,v,g);f.transmission>0?i.push(m):f.transparent===!0?n.push(m):e.push(m)}function l(u,d,f,p,v,g){let m=o(u,d,f,p,v,g);f.transmission>0?i.unshift(m):f.transparent===!0?n.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||rS),i.length>1&&i.sort(d||Cm),n.length>1&&n.sort(d||Cm)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function oS(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Rm,s.set(i,[o])):n>=r.length?(o=new Rm,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function aS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ge};break;case"SpotLight":e={position:new G,direction:new G,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function lS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function hS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function uS(s){let t=new aS,e=lS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let n=new G,r=new ue,o=new ue;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,_=0,b=0,T=0,y=0,M=0;c.sort(hS);for(let S=0,w=c.length;S<w;S++){let E=c[S],C=E.color,R=E.intensity,P=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*R,u+=C.g*R,d+=C.b*R;else if(E.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(E.sh.coefficients[U],R);M++}else if(E.isDirectionalLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,z=e.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=E.shadow.matrix,x++}i.directional[f]=U,f++}else if(E.isSpotLight){let U=t.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(C).multiplyScalar(R),U.distance=P,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,i.spot[v]=U;let O=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,O.updateMatrices(E),E.castShadow&&y++),i.spotLightMatrix[v]=O.matrix,E.castShadow){let z=e.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=D,b++}v++}else if(E.isRectAreaLight){let U=t.get(E);U.color.copy(C).multiplyScalar(R),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=U,g++}else if(E.isPointLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let O=E.shadow,z=e.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=E.shadow.matrix,_++}i.point[p]=U,p++}else if(E.isHemisphereLight){let U=t.get(E);U.skyColor.copy(E.color).multiplyScalar(R),U.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[m]=U,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==b||A.numSpotMaps!==T||A.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+T-y,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=M,A.directionalLength=f,A.pointLength=p,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=b,A.numSpotMaps=T,A.numLightProbes=M,i.version=cS++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let _=c[m];if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let b=i.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=i.hemi[v];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function Im(s){let t=new uS(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fS(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Im(s),t.set(n,[a])):r>=o.length?(a=new Im(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function mS(s,t,e){let i=new Gs,n=new Ot,r=new Ot,o=new Re,a=new wo({depthPacking:Hp}),l=new xc,c={},h=e.maxTextureSize,u={[Li]:Ci,[Ci]:Li,[Ut]:Ut},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:dS,fragmentShader:pS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new qe;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uf;let m=this.type;this.render=function(y,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),C=s.state;C.setBlending(bs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=m!==Yn&&this.type===Yn,P=m===Yn&&this.type!==Yn;for(let D=0,U=y.length;D<U;D++){let O=y[D],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let H=z.getFrameExtents();if(n.multiply(H),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/H.x),n.x=r.x*H.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/H.y),n.y=r.y*H.y,z.mapSize.y=r.y)),z.map===null||R===!0||P===!0){let q=this.type!==Yn?{minFilter:Ai,magFilter:Ai}:{};z.map!==null&&z.map.dispose(),z.map=new pi(n.x,n.y,q),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let B=z.getViewportCount();for(let q=0;q<B;q++){let st=z.getViewport(q);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),C.viewport(o),z.updateMatrices(O,q),i=z.getFrustum(),b(M,A,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Yn&&x(z,A),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,w,E)};function x(y,M){let A=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new pi(n.x,n.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(M,null,A,d,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(M,null,A,f,v,null)}function _(y,M,A,S){let w=null,E=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let C=w.uuid,R=M.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let D=P[R];D===void 0&&(D=w.clone(),P[R]=D,M.addEventListener("dispose",T)),w=D}if(w.visible=M.visible,w.wireframe=M.wireframe,S===Yn?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:u[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=s.properties.get(w);C.light=A}return w}function b(y,M,A,S,w){if(y.visible===!1)return;if(y.layers.test(M.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===Yn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);let R=t.update(y),P=y.material;if(Array.isArray(P)){let D=R.groups;for(let U=0,O=D.length;U<O;U++){let z=D[U],H=P[z.materialIndex];if(H&&H.visible){let B=_(y,H,S,w);y.onBeforeShadow(s,y,M,A,R,B,z),s.renderBufferDirect(A,null,R,B,y,z),y.onAfterShadow(s,y,M,A,R,B,z)}}}else if(P.visible){let D=_(y,P,S,w);y.onBeforeShadow(s,y,M,A,R,D,null),s.renderBufferDirect(A,null,R,D,y,null),y.onAfterShadow(s,y,M,A,R,D,null)}}let C=y.children;for(let R=0,P=C.length;R<P;R++)b(C[R],M,A,S,w)}function T(y){y.target.removeEventListener("dispose",T);for(let A in c){let S=c[A],w=y.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}function vS(s,t){function e(){let Y=!1,Pt=new Re,Lt=null,jt=new Re(0,0,0,0);return{setMask:function(Et){Lt!==Et&&!Y&&(s.colorMask(Et,Et,Et,Et),Lt=Et)},setLocked:function(Et){Y=Et},setClear:function(Et,_t,te,ye,$e){$e===!0&&(Et*=ye,_t*=ye,te*=ye),Pt.set(Et,_t,te,ye),jt.equals(Pt)===!1&&(s.clearColor(Et,_t,te,ye),jt.copy(Pt))},reset:function(){Y=!1,Lt=null,jt.set(-1,0,0,0)}}}function i(){let Y=!1,Pt=!1,Lt=null,jt=null,Et=null;return{setReversed:function(_t){if(Pt!==_t){let te=t.get("EXT_clip_control");_t?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Pt=_t;let ye=Et;Et=null,this.setClear(ye)}},getReversed:function(){return Pt},setTest:function(_t){_t?X(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(_t){Lt!==_t&&!Y&&(s.depthMask(_t),Lt=_t)},setFunc:function(_t){if(Pt&&(_t=gS[_t]),jt!==_t){switch(_t){case Ic:s.depthFunc(s.NEVER);break;case Pc:s.depthFunc(s.ALWAYS);break;case Dc:s.depthFunc(s.LESS);break;case gr:s.depthFunc(s.LEQUAL);break;case Lc:s.depthFunc(s.EQUAL);break;case Uc:s.depthFunc(s.GEQUAL);break;case kc:s.depthFunc(s.GREATER);break;case Nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}jt=_t}},setLocked:function(_t){Y=_t},setClear:function(_t){Et!==_t&&(Pt&&(_t=1-_t),s.clearDepth(_t),Et=_t)},reset:function(){Y=!1,Lt=null,jt=null,Et=null,Pt=!1}}}function n(){let Y=!1,Pt=null,Lt=null,jt=null,Et=null,_t=null,te=null,ye=null,$e=null;return{setTest:function(Ve){Y||(Ve?X(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(Ve){Pt!==Ve&&!Y&&(s.stencilMask(Ve),Pt=Ve)},setFunc:function(Ve,os,Hn){(Lt!==Ve||jt!==os||Et!==Hn)&&(s.stencilFunc(Ve,os,Hn),Lt=Ve,jt=os,Et=Hn)},setOp:function(Ve,os,Hn){(_t!==Ve||te!==os||ye!==Hn)&&(s.stencilOp(Ve,os,Hn),_t=Ve,te=os,ye=Hn)},setLocked:function(Ve){Y=Ve},setClear:function(Ve){$e!==Ve&&(s.clearStencil(Ve),$e=Ve)},reset:function(){Y=!1,Pt=null,Lt=null,jt=null,Et=null,_t=null,te=null,ye=null,$e=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,x=null,_=null,b=null,T=null,y=null,M=new ge(0,0,0),A=0,S=!1,w=null,E=null,C=null,R=null,P=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=O>=2);let H=null,B={},q=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),et=new Re().fromArray(q),Q=new Re().fromArray(st);function j(Y,Pt,Lt,jt){let Et=new Uint8Array(4),_t=s.createTexture();s.bindTexture(Y,_t),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<Lt;te++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Pt,0,s.RGBA,1,1,jt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(Pt+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return _t}let F={};F[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(s.DEPTH_TEST),o.setFunc(gr),vt(!1),ct(Lf),X(s.CULL_FACE),Tt(bs);function X(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function ht(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function yt(Y,Pt){return u[Y]!==Pt?(s.bindFramebuffer(Y,Pt),u[Y]=Pt,Y===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Pt),Y===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Pt),!0):!1}function mt(Y,Pt){let Lt=f,jt=!1;if(Y){Lt=d.get(Pt),Lt===void 0&&(Lt=[],d.set(Pt,Lt));let Et=Y.textures;if(Lt.length!==Et.length||Lt[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,te=Et.length;_t<te;_t++)Lt[_t]=s.COLOR_ATTACHMENT0+_t;Lt.length=Et.length,jt=!0}}else Lt[0]!==s.BACK&&(Lt[0]=s.BACK,jt=!0);jt&&s.drawBuffers(Lt)}function gt(Y){return p!==Y?(s.useProgram(Y),p=Y,!0):!1}let Vt={[Os]:s.FUNC_ADD,[mp]:s.FUNC_SUBTRACT,[gp]:s.FUNC_REVERSE_SUBTRACT};Vt[vp]=s.MIN,Vt[xp]=s.MAX;let k={[yp]:s.ZERO,[_p]:s.ONE,[bp]:s.SRC_COLOR,[Jl]:s.SRC_ALPHA,[Ep]:s.SRC_ALPHA_SATURATE,[Tp]:s.DST_COLOR,[Sp]:s.DST_ALPHA,[wp]:s.ONE_MINUS_SRC_COLOR,[Ql]:s.ONE_MINUS_SRC_ALPHA,[Ap]:s.ONE_MINUS_DST_COLOR,[Mp]:s.ONE_MINUS_DST_ALPHA,[Cp]:s.CONSTANT_COLOR,[Rp]:s.ONE_MINUS_CONSTANT_COLOR,[Ip]:s.CONSTANT_ALPHA,[Pp]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(Y,Pt,Lt,jt,Et,_t,te,ye,$e,Ve){if(Y===bs){v===!0&&(ht(s.BLEND),v=!1);return}if(v===!1&&(X(s.BLEND),v=!0),Y!==pp){if(Y!==g||Ve!==S){if((m!==Os||b!==Os)&&(s.blendEquation(s.FUNC_ADD),m=Os,b=Os),Ve)switch(Y){case mr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kn:s.blendFunc(s.ONE,s.ONE);break;case kf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}x=null,_=null,T=null,y=null,M.set(0,0,0),A=0,g=Y,S=Ve}return}Et=Et||Pt,_t=_t||Lt,te=te||jt,(Pt!==m||Et!==b)&&(s.blendEquationSeparate(Vt[Pt],Vt[Et]),m=Pt,b=Et),(Lt!==x||jt!==_||_t!==T||te!==y)&&(s.blendFuncSeparate(k[Lt],k[jt],k[_t],k[te]),x=Lt,_=jt,T=_t,y=te),(ye.equals(M)===!1||$e!==A)&&(s.blendColor(ye.r,ye.g,ye.b,$e),M.copy(ye),A=$e),g=Y,S=!1}function xt(Y,Pt){Y.side===Ut?ht(s.CULL_FACE):X(s.CULL_FACE);let Lt=Y.side===Ci;Pt&&(Lt=!Lt),vt(Lt),Y.blending===mr&&Y.transparent===!1?Tt(bs):Tt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let jt=Y.stencilWrite;a.setTest(jt),jt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),It(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?X(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(Y){w!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),w=Y)}function ct(Y){Y!==fp?(X(s.CULL_FACE),Y!==E&&(Y===Lf?s.cullFace(s.BACK):Y===dp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),E=Y}function ne(Y){Y!==C&&(U&&s.lineWidth(Y),C=Y)}function It(Y,Pt,Lt){Y?(X(s.POLYGON_OFFSET_FILL),(R!==Pt||P!==Lt)&&(s.polygonOffset(Pt,Lt),R=Pt,P=Lt)):ht(s.POLYGON_OFFSET_FILL)}function Wt(Y){Y?X(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function qt(Y){Y===void 0&&(Y=s.TEXTURE0+D-1),H!==Y&&(s.activeTexture(Y),H=Y)}function Dt(Y,Pt,Lt){Lt===void 0&&(H===null?Lt=s.TEXTURE0+D-1:Lt=H);let jt=B[Lt];jt===void 0&&(jt={type:void 0,texture:void 0},B[Lt]=jt),(jt.type!==Y||jt.texture!==Pt)&&(H!==Lt&&(s.activeTexture(Lt),H=Lt),s.bindTexture(Y,Pt||F[Y]),jt.type=Y,jt.texture=Pt)}function N(){let Y=B[H];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function I(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qt(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function zt(Y){et.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),et.copy(Y))}function fe(Y){Q.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function ie(Y,Pt){let Lt=c.get(Pt);Lt===void 0&&(Lt=new WeakMap,c.set(Pt,Lt));let jt=Lt.get(Y);jt===void 0&&(jt=s.getUniformBlockIndex(Pt,Y.name),Lt.set(Y,jt))}function Ft(Y,Pt){let jt=c.get(Pt).get(Y);l.get(Pt)!==jt&&(s.uniformBlockBinding(Pt,jt,Y.__bindingPointIndex),l.set(Pt,jt))}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},H=null,B={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,x=null,_=null,b=null,T=null,y=null,M=new ge(0,0,0),A=0,S=!1,w=null,E=null,C=null,R=null,P=null,et.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ht,bindFramebuffer:yt,drawBuffers:mt,useProgram:gt,setBlending:Tt,setMaterial:xt,setFlipSided:vt,setCullFace:ct,setLineWidth:ne,setPolygonOffset:It,setScissorTest:Wt,activeTexture:qt,bindTexture:Dt,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:$,texImage2D:ee,texImage3D:Mt,updateUBOMapping:ie,uniformBlockBinding:Ft,texStorage2D:At,texStorage3D:Qt,texSubImage2D:dt,texSubImage3D:bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Xt,scissor:zt,viewport:fe,reset:_e}}function xS(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,I){return f?new OffscreenCanvas(N,I):uo("canvas")}function v(N,I,$){let dt=1,bt=Dt(N);if((bt.width>$||bt.height>$)&&(dt=$/Math.max(bt.width,bt.height)),dt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ut=Math.floor(dt*bt.width),Xt=Math.floor(dt*bt.height);u===void 0&&(u=p(ut,Xt));let At=I?p(ut,Xt):u;return At.width=ut,At.height=Xt,At.getContext("2d").drawImage(N,0,0,ut,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+ut+"x"+Xt+")."),At}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){s.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(N,I,$,dt,bt=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut=I;if(I===s.RED&&($===s.FLOAT&&(ut=s.R32F),$===s.HALF_FLOAT&&(ut=s.R16F),$===s.UNSIGNED_BYTE&&(ut=s.R8)),I===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ut=s.R8UI),$===s.UNSIGNED_SHORT&&(ut=s.R16UI),$===s.UNSIGNED_INT&&(ut=s.R32UI),$===s.BYTE&&(ut=s.R8I),$===s.SHORT&&(ut=s.R16I),$===s.INT&&(ut=s.R32I)),I===s.RG&&($===s.FLOAT&&(ut=s.RG32F),$===s.HALF_FLOAT&&(ut=s.RG16F),$===s.UNSIGNED_BYTE&&(ut=s.RG8)),I===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ut=s.RG8UI),$===s.UNSIGNED_SHORT&&(ut=s.RG16UI),$===s.UNSIGNED_INT&&(ut=s.RG32UI),$===s.BYTE&&(ut=s.RG8I),$===s.SHORT&&(ut=s.RG16I),$===s.INT&&(ut=s.RG32I)),I===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(ut=s.RGB8UI),$===s.UNSIGNED_SHORT&&(ut=s.RGB16UI),$===s.UNSIGNED_INT&&(ut=s.RGB32UI),$===s.BYTE&&(ut=s.RGB8I),$===s.SHORT&&(ut=s.RGB16I),$===s.INT&&(ut=s.RGB32I)),I===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(ut=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(ut=s.RGBA16UI),$===s.UNSIGNED_INT&&(ut=s.RGBA32UI),$===s.BYTE&&(ut=s.RGBA8I),$===s.SHORT&&(ut=s.RGBA16I),$===s.INT&&(ut=s.RGBA32I)),I===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(ut=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(ut=s.R11F_G11F_B10F)),I===s.RGBA){let Xt=bt?oa:Ue.getTransfer(dt);$===s.FLOAT&&(ut=s.RGBA32F),$===s.HALF_FLOAT&&(ut=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ut=Xt===We?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(ut=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ut=s.RGB5_A1)}return(ut===s.R16F||ut===s.R32F||ut===s.RG16F||ut===s.RG32F||ut===s.RGBA16F||ut===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function b(N,I){let $;return N?I===null||I===Mn||I===To?$=s.DEPTH24_STENCIL8:I===Nn?$=s.DEPTH32F_STENCIL8:I===Mo&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Mn||I===To?$=s.DEPTH_COMPONENT24:I===Nn?$=s.DEPTH_COMPONENT32F:I===Mo&&($=s.DEPTH_COMPONENT16),$}function T(N,I){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ai&&N.minFilter!==Ie?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function y(N){let I=N.target;I.removeEventListener("dispose",y),A(I),I.isVideoTexture&&h.delete(I)}function M(N){let I=N.target;I.removeEventListener("dispose",M),w(I)}function A(N){let I=i.get(N);if(I.__webglInit===void 0)return;let $=N.source,dt=d.get($);if(dt){let bt=dt[I.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&S(N),Object.keys(dt).length===0&&d.delete($)}i.remove(N)}function S(N){let I=i.get(N);s.deleteTexture(I.__webglTexture);let $=N.source,dt=d.get($);delete dt[I.__cacheKey],o.memory.textures--}function w(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(I.__webglFramebuffer[dt]))for(let bt=0;bt<I.__webglFramebuffer[dt].length;bt++)s.deleteFramebuffer(I.__webglFramebuffer[dt][bt]);else s.deleteFramebuffer(I.__webglFramebuffer[dt]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[dt])}else{if(Array.isArray(I.__webglFramebuffer))for(let dt=0;dt<I.__webglFramebuffer.length;dt++)s.deleteFramebuffer(I.__webglFramebuffer[dt]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let dt=0;dt<I.__webglColorRenderbuffer.length;dt++)I.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[dt]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let $=N.textures;for(let dt=0,bt=$.length;dt<bt;dt++){let ut=i.get($[dt]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove($[dt])}i.remove(N)}let E=0;function C(){E=0}function R(){let N=E;return N>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+n.maxTextures),E+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function D(N,I){let $=i.get(N);if(N.isVideoTexture&&Wt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let dt=N.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F($,N,I);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+I)}function U(N,I){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){F($,N,I);return}e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+I)}function O(N,I){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){F($,N,I);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+I)}function z(N,I){let $=i.get(N);if(N.version>0&&$.__version!==N.version){X($,N,I);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+I)}let H={[Ui]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[tc]:s.MIRRORED_REPEAT},B={[Ai]:s.NEAREST,[Vp]:s.NEAREST_MIPMAP_NEAREST,[Na]:s.NEAREST_MIPMAP_LINEAR,[Ie]:s.LINEAR,[Oc]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},q={[qp]:s.NEVER,[$p]:s.ALWAYS,[Xp]:s.LESS,[Ga]:s.LEQUAL,[Yp]:s.EQUAL,[Kp]:s.GEQUAL,[Zp]:s.GREATER,[jp]:s.NOTEQUAL};function st(N,I){if(I.type===Nn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Ie||I.magFilter===Oc||I.magFilter===Na||I.magFilter===gi||I.minFilter===Ie||I.minFilter===Oc||I.minFilter===Na||I.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,H[I.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,H[I.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,H[I.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,B[I.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,B[I.minFilter]),I.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,q[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ai||I.minFilter!==Na&&I.minFilter!==gi||I.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,n.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function et(N,I){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",y));let dt=I.source,bt=d.get(dt);bt===void 0&&(bt={},d.set(dt,bt));let ut=P(I);if(ut!==N.__cacheKey){bt[ut]===void 0&&(bt[ut]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),bt[ut].usedTimes++;let Xt=bt[N.__cacheKey];Xt!==void 0&&(bt[N.__cacheKey].usedTimes--,Xt.usedTimes===0&&S(I)),N.__cacheKey=ut,N.__webglTexture=bt[ut].texture}return $}function Q(N,I,$){return Math.floor(Math.floor(N/$)/I)}function j(N,I,$,dt){let ut=N.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,$,dt,I.data);else{ut.sort((Mt,zt)=>Mt.start-zt.start);let Xt=0;for(let Mt=1;Mt<ut.length;Mt++){let zt=ut[Xt],fe=ut[Mt],ie=zt.start+zt.count,Ft=Q(fe.start,I.width,4),_e=Q(zt.start,I.width,4);fe.start<=ie+1&&Ft===_e&&Q(fe.start+fe.count-1,I.width,4)===Ft?zt.count=Math.max(zt.count,fe.start+fe.count-zt.start):(++Xt,ut[Xt]=fe)}ut.length=Xt+1;let At=s.getParameter(s.UNPACK_ROW_LENGTH),Qt=s.getParameter(s.UNPACK_SKIP_PIXELS),ee=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Mt=0,zt=ut.length;Mt<zt;Mt++){let fe=ut[Mt],ie=Math.floor(fe.start/4),Ft=Math.ceil(fe.count/4),_e=ie%I.width,Y=Math.floor(ie/I.width),Pt=Ft,Lt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(s.TEXTURE_2D,0,_e,Y,Pt,Lt,$,dt,I.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,At),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,ee)}}function F(N,I,$){let dt=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(dt=s.TEXTURE_3D);let bt=et(N,I),ut=I.source;e.bindTexture(dt,N.__webglTexture,s.TEXTURE0+$);let Xt=i.get(ut);if(ut.version!==Xt.__version||bt===!0){e.activeTexture(s.TEXTURE0+$);let At=Ue.getPrimaries(Ue.workingColorSpace),Qt=I.colorSpace===on?null:Ue.getPrimaries(I.colorSpace),ee=I.colorSpace===on||At===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Mt=v(I.image,!1,n.maxTextureSize);Mt=qt(I,Mt);let zt=r.convert(I.format,I.colorSpace),fe=r.convert(I.type),ie=_(I.internalFormat,zt,fe,I.colorSpace,I.isVideoTexture);st(dt,I);let Ft,_e=I.mipmaps,Y=I.isVideoTexture!==!0,Pt=Xt.__version===void 0||bt===!0,Lt=ut.dataReady,jt=T(I,Mt);if(I.isDepthTexture)ie=b(I.format===Ao,I.type),Pt&&(Y?e.texStorage2D(s.TEXTURE_2D,1,ie,Mt.width,Mt.height):e.texImage2D(s.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,zt,fe,null));else if(I.isDataTexture)if(_e.length>0){Y&&Pt&&e.texStorage2D(s.TEXTURE_2D,jt,ie,_e[0].width,_e[0].height);for(let Et=0,_t=_e.length;Et<_t;Et++)Ft=_e[Et],Y?Lt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,zt,fe,Ft.data):e.texImage2D(s.TEXTURE_2D,Et,ie,Ft.width,Ft.height,0,zt,fe,Ft.data);I.generateMipmaps=!1}else Y?(Pt&&e.texStorage2D(s.TEXTURE_2D,jt,ie,Mt.width,Mt.height),Lt&&j(I,Mt,zt,fe)):e.texImage2D(s.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,zt,fe,Mt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Y&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,ie,_e[0].width,_e[0].height,Mt.depth);for(let Et=0,_t=_e.length;Et<_t;Et++)if(Ft=_e[Et],I.format!==ji)if(zt!==null)if(Y){if(Lt)if(I.layerUpdates.size>0){let te=Kf(Ft.width,Ft.height,I.format,I.type);for(let ye of I.layerUpdates){let $e=Ft.data.subarray(ye*te/Ft.data.BYTES_PER_ELEMENT,(ye+1)*te/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,ye,Ft.width,Ft.height,1,zt,$e)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,Mt.depth,zt,Ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,ie,Ft.width,Ft.height,Mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,Mt.depth,zt,fe,Ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Et,ie,Ft.width,Ft.height,Mt.depth,0,zt,fe,Ft.data)}else{Y&&Pt&&e.texStorage2D(s.TEXTURE_2D,jt,ie,_e[0].width,_e[0].height);for(let Et=0,_t=_e.length;Et<_t;Et++)Ft=_e[Et],I.format!==ji?zt!==null?Y?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,zt,Ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Et,ie,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Lt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,zt,fe,Ft.data):e.texImage2D(s.TEXTURE_2D,Et,ie,Ft.width,Ft.height,0,zt,fe,Ft.data)}else if(I.isDataArrayTexture)if(Y){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,ie,Mt.width,Mt.height,Mt.depth),Lt)if(I.layerUpdates.size>0){let Et=Kf(Mt.width,Mt.height,I.format,I.type);for(let _t of I.layerUpdates){let te=Mt.data.subarray(_t*Et/Mt.data.BYTES_PER_ELEMENT,(_t+1)*Et/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_t,Mt.width,Mt.height,1,zt,fe,te)}I.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,fe,Mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ie,Mt.width,Mt.height,Mt.depth,0,zt,fe,Mt.data);else if(I.isData3DTexture)Y?(Pt&&e.texStorage3D(s.TEXTURE_3D,jt,ie,Mt.width,Mt.height,Mt.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,fe,Mt.data)):e.texImage3D(s.TEXTURE_3D,0,ie,Mt.width,Mt.height,Mt.depth,0,zt,fe,Mt.data);else if(I.isFramebufferTexture){if(Pt)if(Y)e.texStorage2D(s.TEXTURE_2D,jt,ie,Mt.width,Mt.height);else{let Et=Mt.width,_t=Mt.height;for(let te=0;te<jt;te++)e.texImage2D(s.TEXTURE_2D,te,ie,Et,_t,0,zt,fe,null),Et>>=1,_t>>=1}}else if(_e.length>0){if(Y&&Pt){let Et=Dt(_e[0]);e.texStorage2D(s.TEXTURE_2D,jt,ie,Et.width,Et.height)}for(let Et=0,_t=_e.length;Et<_t;Et++)Ft=_e[Et],Y?Lt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,zt,fe,Ft):e.texImage2D(s.TEXTURE_2D,Et,ie,zt,fe,Ft);I.generateMipmaps=!1}else if(Y){if(Pt){let Et=Dt(Mt);e.texStorage2D(s.TEXTURE_2D,jt,ie,Et.width,Et.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,zt,fe,Mt)}else e.texImage2D(s.TEXTURE_2D,0,ie,zt,fe,Mt);g(I)&&m(dt),Xt.__version=ut.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function X(N,I,$){if(I.image.length!==6)return;let dt=et(N,I),bt=I.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+$);let ut=i.get(bt);if(bt.version!==ut.__version||dt===!0){e.activeTexture(s.TEXTURE0+$);let Xt=Ue.getPrimaries(Ue.workingColorSpace),At=I.colorSpace===on?null:Ue.getPrimaries(I.colorSpace),Qt=I.colorSpace===on||Xt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ee=I.isCompressedTexture||I.image[0].isCompressedTexture,Mt=I.image[0]&&I.image[0].isDataTexture,zt=[];for(let _t=0;_t<6;_t++)!ee&&!Mt?zt[_t]=v(I.image[_t],!0,n.maxCubemapSize):zt[_t]=Mt?I.image[_t].image:I.image[_t],zt[_t]=qt(I,zt[_t]);let fe=zt[0],ie=r.convert(I.format,I.colorSpace),Ft=r.convert(I.type),_e=_(I.internalFormat,ie,Ft,I.colorSpace),Y=I.isVideoTexture!==!0,Pt=ut.__version===void 0||dt===!0,Lt=bt.dataReady,jt=T(I,fe);st(s.TEXTURE_CUBE_MAP,I);let Et;if(ee){Y&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,_e,fe.width,fe.height);for(let _t=0;_t<6;_t++){Et=zt[_t].mipmaps;for(let te=0;te<Et.length;te++){let ye=Et[te];I.format!==ji?ie!==null?Y?Lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,0,0,ye.width,ye.height,ie,ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,_e,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,0,0,ye.width,ye.height,ie,Ft,ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te,_e,ye.width,ye.height,0,ie,Ft,ye.data)}}}else{if(Et=I.mipmaps,Y&&Pt){Et.length>0&&jt++;let _t=Dt(zt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,_e,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Mt){Y?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,zt[_t].width,zt[_t].height,ie,Ft,zt[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,_e,zt[_t].width,zt[_t].height,0,ie,Ft,zt[_t].data);for(let te=0;te<Et.length;te++){let $e=Et[te].image[_t].image;Y?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,0,0,$e.width,$e.height,ie,Ft,$e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,_e,$e.width,$e.height,0,ie,Ft,$e.data)}}else{Y?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ie,Ft,zt[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,_e,ie,Ft,zt[_t]);for(let te=0;te<Et.length;te++){let ye=Et[te];Y?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,0,0,ie,Ft,ye.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,te+1,_e,ie,Ft,ye.image[_t])}}}g(I)&&m(s.TEXTURE_CUBE_MAP),ut.__version=bt.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function ht(N,I,$,dt,bt,ut){let Xt=r.convert($.format,$.colorSpace),At=r.convert($.type),Qt=_($.internalFormat,Xt,At,$.colorSpace),ee=i.get(I),Mt=i.get($);if(Mt.__renderTarget=I,!ee.__hasExternalTextures){let zt=Math.max(1,I.width>>ut),fe=Math.max(1,I.height>>ut);bt===s.TEXTURE_3D||bt===s.TEXTURE_2D_ARRAY?e.texImage3D(bt,ut,Qt,zt,fe,I.depth,0,Xt,At,null):e.texImage2D(bt,ut,Qt,zt,fe,0,Xt,At,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),It(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,bt,Mt.__webglTexture,0,ne(I)):(bt===s.TEXTURE_2D||bt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,bt,Mt.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(N,I,$){if(s.bindRenderbuffer(s.RENDERBUFFER,N),I.depthBuffer){let dt=I.depthTexture,bt=dt&&dt.isDepthTexture?dt.type:null,ut=b(I.stencilBuffer,bt),Xt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=ne(I);It(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,ut,I.width,I.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ut,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ut,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xt,s.RENDERBUFFER,N)}else{let dt=I.textures;for(let bt=0;bt<dt.length;bt++){let ut=dt[bt],Xt=r.convert(ut.format,ut.colorSpace),At=r.convert(ut.type),Qt=_(ut.internalFormat,Xt,At,ut.colorSpace),ee=ne(I);$&&It(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Qt,I.width,I.height):It(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Qt,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Qt,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=i.get(I.depthTexture);dt.__renderTarget=I,(!dt.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let bt=dt.__webglTexture,ut=ne(I);if(I.depthTexture.format===ho)It(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,bt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,bt,0);else if(I.depthTexture.format===Ao)It(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,bt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function gt(N){let I=i.get(N),$=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let dt=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),dt){let bt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,dt.removeEventListener("dispose",bt)};dt.addEventListener("dispose",bt),I.__depthDisposeCallback=bt}I.__boundDepthTexture=dt}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let dt=N.texture.mipmaps;dt&&dt.length>0?mt(I.__webglFramebuffer[0],N):mt(I.__webglFramebuffer,N)}else if($){I.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[dt]),I.__webglDepthbuffer[dt]===void 0)I.__webglDepthbuffer[dt]=s.createRenderbuffer(),yt(I.__webglDepthbuffer[dt],N,!1);else{let bt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=I.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,ut)}}else{let dt=N.texture.mipmaps;if(dt&&dt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),yt(I.__webglDepthbuffer,N,!1);else{let bt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,ut)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(N,I,$){let dt=i.get(N);I!==void 0&&ht(dt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&gt(N)}function k(N){let I=N.texture,$=i.get(N),dt=i.get(I);N.addEventListener("dispose",M);let bt=N.textures,ut=N.isWebGLCubeRenderTarget===!0,Xt=bt.length>1;if(Xt||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=I.version,o.memory.textures++),ut){$.__webglFramebuffer=[];for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer[At]=[];for(let Qt=0;Qt<I.mipmaps.length;Qt++)$.__webglFramebuffer[At][Qt]=s.createFramebuffer()}else $.__webglFramebuffer[At]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer=[];for(let At=0;At<I.mipmaps.length;At++)$.__webglFramebuffer[At]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Xt)for(let At=0,Qt=bt.length;At<Qt;At++){let ee=i.get(bt[At]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&It(N)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let At=0;At<bt.length;At++){let Qt=bt[At];$.__webglColorRenderbuffer[At]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[At]);let ee=r.convert(Qt.format,Qt.colorSpace),Mt=r.convert(Qt.type),zt=_(Qt.internalFormat,ee,Mt,Qt.colorSpace,N.isXRRenderTarget===!0),fe=ne(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,zt,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,$.__webglColorRenderbuffer[At])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),yt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),st(s.TEXTURE_CUBE_MAP,I);for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0)for(let Qt=0;Qt<I.mipmaps.length;Qt++)ht($.__webglFramebuffer[At][Qt],N,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt);else ht($.__webglFramebuffer[At],N,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(I)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let At=0,Qt=bt.length;At<Qt;At++){let ee=bt[At],Mt=i.get(ee),zt=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(zt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(zt,Mt.__webglTexture),st(zt,ee),ht($.__webglFramebuffer,N,ee,s.COLOR_ATTACHMENT0+At,zt,0),g(ee)&&m(zt)}e.unbindTexture()}else{let At=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(At=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,dt.__webglTexture),st(At,I),I.mipmaps&&I.mipmaps.length>0)for(let Qt=0;Qt<I.mipmaps.length;Qt++)ht($.__webglFramebuffer[Qt],N,I,s.COLOR_ATTACHMENT0,At,Qt);else ht($.__webglFramebuffer,N,I,s.COLOR_ATTACHMENT0,At,0);g(I)&&m(At),e.unbindTexture()}N.depthBuffer&&gt(N)}function Tt(N){let I=N.textures;for(let $=0,dt=I.length;$<dt;$++){let bt=I[$];if(g(bt)){let ut=x(N),Xt=i.get(bt).__webglTexture;e.bindTexture(ut,Xt),m(ut),e.unbindTexture()}}}let xt=[],vt=[];function ct(N){if(N.samples>0){if(It(N)===!1){let I=N.textures,$=N.width,dt=N.height,bt=s.COLOR_BUFFER_BIT,ut=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xt=i.get(N),At=I.length>1;if(At)for(let ee=0;ee<I.length;ee++)e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);let Qt=N.texture.mipmaps;Qt&&Qt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ee=0;ee<I.length;ee++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(bt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(bt|=s.STENCIL_BUFFER_BIT)),At){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xt.__webglColorRenderbuffer[ee]);let Mt=i.get(I[ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,$,dt,0,0,$,dt,bt,s.NEAREST),l===!0&&(xt.length=0,vt.length=0,xt.push(s.COLOR_ATTACHMENT0+ee),N.depthBuffer&&N.resolveDepthBuffer===!1&&(xt.push(ut),vt.push(ut),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,vt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),At)for(let ee=0;ee<I.length;ee++){e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,Xt.__webglColorRenderbuffer[ee]);let Mt=i.get(I[ee]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let I=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ne(N){return Math.min(n.maxSamples,N.samples)}function It(N){let I=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Wt(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function qt(N,I){let $=N.colorSpace,dt=N.format,bt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==vr&&$!==on&&(Ue.getTransfer($)===We?(dt!==ji||bt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),I}function Dt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=Vt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=It}function yS(s,t){function e(i,n=on){let r,o=Ue.getTransfer(n);if(i===ci)return s.UNSIGNED_BYTE;if(i===Gc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Of)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Vf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ff)return s.BYTE;if(i===Bf)return s.SHORT;if(i===Mo)return s.UNSIGNED_SHORT;if(i===Vc)return s.INT;if(i===Mn)return s.UNSIGNED_INT;if(i===Nn)return s.FLOAT;if(i===Ni)return s.HALF_FLOAT;if(i===Gf)return s.ALPHA;if(i===Hf)return s.RGB;if(i===ji)return s.RGBA;if(i===ho)return s.DEPTH_COMPONENT;if(i===Ao)return s.DEPTH_STENCIL;if(i===Zn)return s.RED;if(i===Wc)return s.RED_INTEGER;if(i===za)return s.RG;if(i===qc)return s.RG_INTEGER;if(i===Xc)return s.RGBA_INTEGER;if(i===Fa||i===Ba||i===Oa||i===Va)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yc||i===Zc||i===jc||i===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$c||i===Jc||i===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$c||i===Jc)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===th||i===eh||i===ih||i===nh||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ph||i===mh||i===gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ph)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===xh||i===yh||i===_h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function SS(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Xf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ci&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ci&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,b=x.envMapRotation;_&&(g.envMap.value=_,Rr.copy(b),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),g.envMapRotation.value.setFromMatrix4(wS.makeRotationFromEuler(Rr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ci&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function MS(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let b=_.program;i.uniformBlockBinding(x,b)}function c(x,_){let b=n[x.id];b===void 0&&(p(x),b=h(x),n[x.id]=b,x.addEventListener("dispose",g));let T=_.program;i.updateUBOMapping(x,T);let y=t.render.frame;r[x.id]!==y&&(d(x),r[x.id]=y)}function h(x){let _=u();x.__bindingPointIndex=_;let b=s.createBuffer(),T=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,T,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,b),b}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=n[x.id],b=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let y=0,M=b.length;y<M;y++){let A=Array.isArray(b[y])?b[y]:[b[y]];for(let S=0,w=A.length;S<w;S++){let E=A[S];if(f(E,y,S,T)===!0){let C=E.__offset,R=Array.isArray(E.value)?E.value:[E.value],P=0;for(let D=0;D<R.length;D++){let U=R[D],O=v(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,C+P,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,_,b,T){let y=x.value,M=_+"_"+b;if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:T[M]=y.clone(),!0;{let A=T[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[M]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function p(x){let _=x.uniforms,b=0,T=16;for(let M=0,A=_.length;M<A;M++){let S=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,E=S.length;w<E;w++){let C=S[w],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,D=R.length;P<D;P++){let U=R[P],O=v(U),z=b%T,H=z%O.boundary,B=z+H;b+=H,B!==0&&T-B<O.storage&&(b+=T-B),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=b,b+=O.storage}}}let y=b%T;return y>0&&(b+=T-y),x.__size=b,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);o=[],n={},r={}}return{bind:l,update:c,dispose:m}}var Jy,Qy,t3,e3,i3,n3,s3,r3,o3,a3,l3,c3,h3,u3,f3,d3,p3,m3,g3,v3,x3,y3,_3,b3,w3,S3,M3,T3,A3,E3,C3,R3,I3,P3,D3,L3,U3,k3,N3,z3,F3,B3,O3,V3,G3,H3,W3,q3,X3,Y3,Z3,j3,K3,$3,J3,Q3,t_,e_,i_,n_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,v_,x_,y_,__,b_,w_,S_,M_,T_,A_,E_,C_,R_,I_,P_,D_,L_,U_,k_,N_,z_,F_,B_,O_,V_,G_,H_,W_,q_,X_,Y_,Z_,j_,K_,$_,J_,Q_,tb,eb,ib,nb,sb,rb,ob,ab,lb,cb,hb,ub,fb,db,pb,mb,gb,vb,xb,yb,_b,bb,wb,Sb,Mb,Tb,Ab,Eb,Cb,Rb,Ib,we,Nt,Kn,wh,Cr,Pb,Co,lm,Pr,Jf,cm,Qf,td,ed,id,Ir,Eo,hm,Fb,Th,Dm,pm,Lm,Um,km,mm,gm,vm,xm,ym,sd,rd,od,nd,Ro,kw,Nw,wm,Mh,qw,Xw,Zw,iS,ld,cd,cS,dS,pS,gS,_S,bS,hd,ud,Rr,wS,Ah,de=me(()=>{$f();$f();Jy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,t3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,r3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,a3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,f3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,p3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_3=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,b3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,w3=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,S3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,M3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C3="gl_FragColor = linearToOutputTexel( gl_FragColor );",R3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,P3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,L3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,W3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,q3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,K3=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,J3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,a_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,N_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,B_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,X_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ob=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ub=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,db=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_b=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ab=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Eb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Rb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ib=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,we={alphahash_fragment:Jy,alphahash_pars_fragment:Qy,alphamap_fragment:t3,alphamap_pars_fragment:e3,alphatest_fragment:i3,alphatest_pars_fragment:n3,aomap_fragment:s3,aomap_pars_fragment:r3,batching_pars_vertex:o3,batching_vertex:a3,begin_vertex:l3,beginnormal_vertex:c3,bsdfs:h3,iridescence_fragment:u3,bumpmap_pars_fragment:f3,clipping_planes_fragment:d3,clipping_planes_pars_fragment:p3,clipping_planes_pars_vertex:m3,clipping_planes_vertex:g3,color_fragment:v3,color_pars_fragment:x3,color_pars_vertex:y3,color_vertex:_3,common:b3,cube_uv_reflection_fragment:w3,defaultnormal_vertex:S3,displacementmap_pars_vertex:M3,displacementmap_vertex:T3,emissivemap_fragment:A3,emissivemap_pars_fragment:E3,colorspace_fragment:C3,colorspace_pars_fragment:R3,envmap_fragment:I3,envmap_common_pars_fragment:P3,envmap_pars_fragment:D3,envmap_pars_vertex:L3,envmap_physical_pars_fragment:W3,envmap_vertex:U3,fog_vertex:k3,fog_pars_vertex:N3,fog_fragment:z3,fog_pars_fragment:F3,gradientmap_pars_fragment:B3,lightmap_pars_fragment:O3,lights_lambert_fragment:V3,lights_lambert_pars_fragment:G3,lights_pars_begin:H3,lights_toon_fragment:q3,lights_toon_pars_fragment:X3,lights_phong_fragment:Y3,lights_phong_pars_fragment:Z3,lights_physical_fragment:j3,lights_physical_pars_fragment:K3,lights_fragment_begin:$3,lights_fragment_maps:J3,lights_fragment_end:Q3,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:n_,map_fragment:s_,map_pars_fragment:r_,map_particle_fragment:o_,map_particle_pars_fragment:a_,metalnessmap_fragment:l_,metalnessmap_pars_fragment:c_,morphinstance_vertex:h_,morphcolor_vertex:u_,morphnormal_vertex:f_,morphtarget_pars_vertex:d_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:g_,normal_pars_fragment:v_,normal_pars_vertex:x_,normal_vertex:y_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:M_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:E_,project_vertex:C_,dithering_fragment:R_,dithering_pars_fragment:I_,roughnessmap_fragment:P_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:L_,shadowmap_pars_vertex:U_,shadowmap_vertex:k_,shadowmask_pars_fragment:N_,skinbase_vertex:z_,skinning_pars_vertex:F_,skinning_vertex:B_,skinnormal_vertex:O_,specularmap_fragment:V_,specularmap_pars_fragment:G_,tonemapping_fragment:H_,tonemapping_pars_fragment:W_,transmission_fragment:q_,transmission_pars_fragment:X_,uv_pars_fragment:Y_,uv_pars_vertex:Z_,uv_vertex:j_,worldpos_vertex:K_,background_vert:$_,background_frag:J_,backgroundCube_vert:Q_,backgroundCube_frag:tb,cube_vert:eb,cube_frag:ib,depth_vert:nb,depth_frag:sb,distanceRGBA_vert:rb,distanceRGBA_frag:ob,equirect_vert:ab,equirect_frag:lb,linedashed_vert:cb,linedashed_frag:hb,meshbasic_vert:ub,meshbasic_frag:fb,meshlambert_vert:db,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:vb,meshnormal_frag:xb,meshphong_vert:yb,meshphong_frag:_b,meshphysical_vert:bb,meshphysical_frag:wb,meshtoon_vert:Sb,meshtoon_frag:Mb,points_vert:Tb,points_frag:Ab,shadow_vert:Eb,shadow_frag:Cb,sprite_vert:Rb,sprite_frag:Ib},Nt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Kn={basic:{uniforms:zi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:zi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:zi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:zi([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:zi([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:zi([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:zi([Nt.points,Nt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:zi([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:zi([Nt.common,Nt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:zi([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:zi([Nt.sprite,Nt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:zi([Nt.common,Nt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:zi([Nt.lights,Nt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Kn.physical={uniforms:zi([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};wh={r:0,b:0,g:0},Cr=new Ei,Pb=new ue;Co=4,lm=[.125,.215,.35,.446,.526,.582],Pr=20,Jf=new _s,cm=new ge,Qf=null,td=0,ed=0,id=!1,Ir=(1+Math.sqrt(5))/2,Eo=1/Ir,hm=[new G(-Ir,Eo,0),new G(Ir,Eo,0),new G(-Eo,0,Ir),new G(Eo,0,Ir),new G(0,Ir,-Eo),new G(0,Ir,Eo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Fb=new G,Th=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Fb}=r;Qf=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qf,td,ed),this._renderer.xr.enabled=id,t.scissorTest=!1,Sh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qf=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:Ni,format:ji,colorSpace:vr,depthBuffer:!1},n=um(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=um(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bb(r)),this._blurMaterial=Ob(r,t,e)}return n}_compileMaterial(t){let e=new Ye(this._lodPlanes[0],t);this._renderer.compile(e,Jf)}_sceneToCubeUV(t,e,i,n,r){let l=new di(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(cm),u.toneMapping=ws,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let v=new li({name:"PMREM.Background",side:Ci,depthWrite:!1,depthTest:!1}),g=new Ye(new _n,v),m=!1,x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(cm),m=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):b===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let T=this._cubeSize;Sh(n,b*T,_>2?T:0,T,T),u.setRenderTarget(n),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Tr||t.mapping===Ar;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fm());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Sh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Jf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hm[(n-r-1)%hm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pr-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Pr;g>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pr}`);let m=[],x=0;for(let M=0;M<Pr;++M){let A=M/v,S=Math.exp(-A*A/2);m.push(S),M===0?x+=S:M<g&&(x+=2*S)}for(let M=0;M<m.length;M++)m[M]=m[M]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let b=this._sizeLods[n],T=3*b*(n>_-Co?n-_+Co:0),y=4*(this._cubeSize-b);Sh(e,T,y,3*b,2*b),l.setRenderTarget(e),l.render(u,Jf)}};Dm=new ki,pm=new ys(1,1),Lm=new la,Um=new mo,km=new da,mm=[],gm=[],vm=new Float32Array(16),xm=new Float32Array(9),ym=new Float32Array(4);sd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dw(e.type)}},rd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lw(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},nd=/(\w+)(\])?(\[|\.)?/g;Ro=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Uw(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};kw=37297,Nw=0;wm=new ve;Mh=new G;qw=/^[ \t]*#include +<([\w\d./]+)>/gm;Xw=new Map;Zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;iS=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new cd(t),e.set(t,i)),i}},cd=class{constructor(t){this.id=iS++,this.code=t,this.usedTimes=0}};cS=0;dS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;gS={[Ic]:Pc,[Dc]:kc,[Lc]:Nc,[gr]:Uc,[Pc]:Ic,[kc]:Dc,[Nc]:Lc,[Uc]:gr};_S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pe({vertexShader:_S,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends gs{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new hd,m={},x=e.getContextAttributes(),_=null,b=null,T=[],y=[],M=new Ot,A=null,S=new di;S.viewport=new Re;let w=new di;w.viewport=new Re;let E=[S,w],C=new Cc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let X=T[F];return X===void 0&&(X=new vo,T[F]=X),X.getTargetRaySpace()},this.getControllerGrip=function(F){let X=T[F];return X===void 0&&(X=new vo,T[F]=X),X.getGripSpace()},this.getHand=function(F){let X=T[F];return X===void 0&&(X=new vo,T[F]=X),X.getHandSpace()};function D(F){let X=y.indexOf(F.inputSource);if(X===-1)return;let ht=T[X];ht!==void 0&&(ht.update(F.inputSource,F.frame,c||o),ht.dispatchEvent({type:F.type,data:F.inputSource}))}function U(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",O);for(let F=0;F<T.length;F++){let X=y[F];X!==null&&(y[F]=null,T[F].disconnect(X))}R=null,P=null,g.reset();for(let F in m)delete m[F];t.setRenderTarget(_),f=null,d=null,u=null,n=null,b=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(F){if(n=F,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",U),n.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,yt=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Ao:ho,yt=x.stencil?To:Mn);let gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(gt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new pi(d.textureWidth,d.textureHeight,{format:ji,type:ci,depthTexture:new ys(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,ht),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new pi(f.framebufferWidth,f.framebufferHeight,{format:ji,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),j.setContext(n),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(F){for(let X=0;X<F.removed.length;X++){let ht=F.removed[X],yt=y.indexOf(ht);yt>=0&&(y[yt]=null,T[yt].disconnect(ht))}for(let X=0;X<F.added.length;X++){let ht=F.added[X],yt=y.indexOf(ht);if(yt===-1){for(let gt=0;gt<T.length;gt++)if(gt>=y.length){y.push(ht),yt=gt;break}else if(y[gt]===null){y[gt]=ht,yt=gt;break}if(yt===-1)break}let mt=T[yt];mt&&mt.connect(ht)}}let z=new G,H=new G;function B(F,X,ht){z.setFromMatrixPosition(X.matrixWorld),H.setFromMatrixPosition(ht.matrixWorld);let yt=z.distanceTo(H),mt=X.projectionMatrix.elements,gt=ht.projectionMatrix.elements,Vt=mt[14]/(mt[10]-1),k=mt[14]/(mt[10]+1),Tt=(mt[9]+1)/mt[5],xt=(mt[9]-1)/mt[5],vt=(mt[8]-1)/mt[0],ct=(gt[8]+1)/gt[0],ne=Vt*vt,It=Vt*ct,Wt=yt/(-vt+ct),qt=Wt*-vt;if(X.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(qt),F.translateZ(Wt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),mt[10]===-1)F.projectionMatrix.copy(X.projectionMatrix),F.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Dt=Vt+Wt,N=k+Wt,I=ne-qt,$=It+(yt-qt),dt=Tt*k/N*Dt,bt=xt*k/N*Dt;F.projectionMatrix.makePerspective(I,$,dt,bt,Dt,N),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function q(F,X){X===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(X.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(n===null)return;let X=F.near,ht=F.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),C.near=w.near=S.near=X,C.far=w.far=S.far=ht,(R!==C.near||P!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=F.layers.mask|6,S.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let yt=F.parent,mt=C.cameras;q(C,yt);for(let gt=0;gt<mt.length;gt++)q(mt[gt],yt);mt.length===2?B(C,S,w):C.projectionMatrix.copy(S.projectionMatrix),st(F,C,yt)};function st(F,X,ht){ht===null?F.matrix.copy(X.matrixWorld):(F.matrix.copy(ht.matrixWorld),F.matrix.invert(),F.matrix.multiply(X.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(X.projectionMatrix),F.projectionMatrixInverse.copy(X.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=nc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(F){return m[F]};let et=null;function Q(F,X){if(h=X.getViewerPose(c||o),p=X,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let yt=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,yt=!0);for(let k=0;k<ht.length;k++){let Tt=ht[k],xt=null;if(f!==null)xt=f.getViewport(Tt);else{let ct=u.getViewSubImage(d,Tt);xt=ct.viewport,k===0&&(t.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(b))}let vt=E[k];vt===void 0&&(vt=new di,vt.layers.enable(k),vt.viewport=new Re,E[k]=vt),vt.matrix.fromArray(Tt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Tt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(xt.x,xt.y,xt.width,xt.height),k===0&&(C.matrix.copy(vt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),yt===!0&&C.cameras.push(vt)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let k=u.getDepthInformation(ht[0]);k&&k.isValid&&k.texture&&g.init(k,n.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let k=0;k<ht.length;k++){let Tt=ht[k].camera;if(Tt){let xt=m[Tt];xt||(xt=new xa,m[Tt]=xt);let vt=u.getCameraImage(Tt);xt.sourceTexture=vt}}}}for(let ht=0;ht<T.length;ht++){let yt=y[ht],mt=T[ht];yt!==null&&mt!==void 0&&mt.update(yt,X,c||o)}et&&et(F,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),p=null}let j=new Pm;j.setAnimationLoop(Q),this.setAnimationLoop=function(F){et=F},this.dispose=function(){}}},Rr=new Ei,wS=new ue;Ah=class{constructor(t={}){let{canvas:e=Jp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=Ti;let y=0,M=0,A=null,S=-1,w=null,E=new Re,C=new Re,R=null,P=new ge(0),D=0,U=e.width,O=e.height,z=1,H=null,B=null,q=new Re(0,0,U,O),st=new Re(0,0,U,O),et=!1,Q=new Gs,j=!1,F=!1,X=new ue,ht=new G,yt=new Re,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Vt(){return A===null?z:1}let k=i;function Tt(L,K){return e.getContext(L,K)}try{let L={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),k===null){let K="webgl2";if(k=Tt(K,L),k===null)throw Tt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let xt,vt,ct,ne,It,Wt,qt,Dt,N,I,$,dt,bt,ut,Xt,At,Qt,ee,Mt,zt,fe,ie,Ft,_e;function Y(){xt=new Gb(k),xt.init(),ie=new yS(k,xt),vt=new kb(k,xt,t,ie),ct=new vS(k,xt),vt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),ne=new qb(k),It=new sS,Wt=new xS(k,xt,ct,It,vt,ie,ne),qt=new zb(b),Dt=new Vb(b),N=new $y(k),Ft=new Lb(k,N),I=new Hb(k,N,ne,Ft),$=new Yb(k,I,N,ne),Mt=new Xb(k,vt,Wt),At=new Nb(It),dt=new nS(b,qt,Dt,xt,vt,Ft,At),bt=new SS(b,It),ut=new oS,Xt=new fS(xt),ee=new Db(b,qt,Dt,ct,$,f,l),Qt=new mS(b,$,vt),_e=new MS(k,ne,vt,ct),zt=new Ub(k,xt,ne),fe=new Wb(k,xt,ne),ne.programs=dt.programs,b.capabilities=vt,b.extensions=xt,b.properties=It,b.renderLists=ut,b.shadowMap=Qt,b.state=ct,b.info=ne}Y();let Pt=new ud(b,k);this.xr=Pt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=xt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=xt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(U,O,!1))},this.getSize=function(L){return L.set(U,O)},this.setSize=function(L,K,ot=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,O=K,e.width=Math.floor(L*z),e.height=Math.floor(K*z),ot===!0&&(e.style.width=L+"px",e.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(U*z,O*z).floor()},this.setDrawingBufferSize=function(L,K,ot){U=L,O=K,z=ot,e.width=Math.floor(L*ot),e.height=Math.floor(K*ot),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(q)},this.setViewport=function(L,K,ot,at){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,K,ot,at),ct.viewport(E.copy(q).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(st)},this.setScissor=function(L,K,ot,at){L.isVector4?st.set(L.x,L.y,L.z,L.w):st.set(L,K,ot,at),ct.scissor(C.copy(st).multiplyScalar(z).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(L){ct.setScissorTest(et=L)},this.setOpaqueSort=function(L){H=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,ot=!0){let at=0;if(L){let J=!1;if(A!==null){let Ct=A.texture.format;J=Ct===Xc||Ct===qc||Ct===Wc}if(J){let Ct=A.texture.type,Bt=Ct===ci||Ct===Mn||Ct===Mo||Ct===To||Ct===Gc||Ct===Hc,Jt=ee.getClearColor(),Yt=ee.getClearAlpha(),he=Jt.r,pe=Jt.g,le=Jt.b;Bt?(p[0]=he,p[1]=pe,p[2]=le,p[3]=Yt,k.clearBufferuiv(k.COLOR,0,p)):(v[0]=he,v[1]=pe,v[2]=le,v[3]=Yt,k.clearBufferiv(k.COLOR,0,v))}else at|=k.COLOR_BUFFER_BIT}K&&(at|=k.DEPTH_BUFFER_BIT),ot&&(at|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ee.dispose(),ut.dispose(),Xt.dispose(),It.dispose(),qt.dispose(),Dt.dispose(),$.dispose(),Ft.dispose(),_e.dispose(),dt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Hn),Pt.removeEventListener("sessionend",E0),lr.stop()};function Lt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function jt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=ne.autoReset,K=Qt.enabled,ot=Qt.autoUpdate,at=Qt.needsUpdate,J=Qt.type;Y(),ne.autoReset=L,Qt.enabled=K,Qt.autoUpdate=ot,Qt.needsUpdate=at,Qt.type=J}function Et(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _t(L){let K=L.target;K.removeEventListener("dispose",_t),te(K)}function te(L){ye(L),It.remove(L)}function ye(L){let K=It.get(L).programs;K!==void 0&&(K.forEach(function(ot){dt.releaseProgram(ot)}),L.isShaderMaterial&&dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,ot,at,J,Ct){K===null&&(K=mt);let Bt=J.isMesh&&J.matrixWorld.determinant()<0,Jt=k2(L,K,ot,at,J);ct.setMaterial(at,Bt);let Yt=ot.index,he=1;if(at.wireframe===!0){if(Yt=I.getWireframeAttribute(ot),Yt===void 0)return;he=2}let pe=ot.drawRange,le=ot.attributes.position,Ae=pe.start*he,Xe=(pe.start+pe.count)*he;Ct!==null&&(Ae=Math.max(Ae,Ct.start*he),Xe=Math.min(Xe,(Ct.start+Ct.count)*he)),Yt!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Yt.count)):le!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,le.count));let ri=Xe-Ae;if(ri<0||ri===1/0)return;Ft.setup(J,at,Jt,ot,Yt);let Qe,Ke=zt;if(Yt!==null&&(Qe=N.get(Yt),Ke=fe,Ke.setIndex(Qe)),J.isMesh)at.wireframe===!0?(ct.setLineWidth(at.wireframeLinewidth*Vt()),Ke.setMode(k.LINES)):Ke.setMode(k.TRIANGLES);else if(J.isLine){let ce=at.linewidth;ce===void 0&&(ce=1),ct.setLineWidth(ce*Vt()),J.isLineSegments?Ke.setMode(k.LINES):J.isLineLoop?Ke.setMode(k.LINE_LOOP):Ke.setMode(k.LINE_STRIP)}else J.isPoints?Ke.setMode(k.POINTS):J.isSprite&&Ke.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Ke.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ce=J._multiDrawStarts,ei=J._multiDrawCounts,ze=J._multiDrawCount,Qi=Yt?N.get(Yt).bytesPerElement:1,Wr=It.get(at).currentProgram.getUniforms();for(let tn=0;tn<ze;tn++)Wr.setValue(k,"_gl_DrawID",tn),Ke.render(ce[tn]/Qi,ei[tn])}else if(J.isInstancedMesh)Ke.renderInstances(Ae,ri,J.count);else if(ot.isInstancedBufferGeometry){let ce=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ei=Math.min(ot.instanceCount,ce);Ke.renderInstances(Ae,ri,ei)}else Ke.render(Ae,ri)};function $e(L,K,ot){L.transparent===!0&&L.side===Ut&&L.forceSinglePass===!1?(L.side=Ci,L.needsUpdate=!0,_l(L,K,ot),L.side=Li,L.needsUpdate=!0,_l(L,K,ot),L.side=Ut):_l(L,K,ot)}this.compile=function(L,K,ot=null){ot===null&&(ot=L),m=Xt.get(ot),m.init(K),_.push(m),ot.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),L!==ot&&L.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let at=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ct=J.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let Jt=Ct[Bt];$e(Jt,ot,J),at.add(Jt)}else $e(Ct,ot,J),at.add(Ct)}),m=_.pop(),at},this.compileAsync=function(L,K,ot=null){let at=this.compile(L,K,ot);return new Promise(J=>{function Ct(){if(at.forEach(function(Bt){It.get(Bt).currentProgram.isReady()&&at.delete(Bt)}),at.size===0){J(L);return}setTimeout(Ct,10)}xt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ve=null;function os(L){Ve&&Ve(L)}function Hn(){lr.stop()}function E0(){lr.start()}let lr=new Pm;lr.setAnimationLoop(os),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(L){Ve=L,Pt.setAnimationLoop(L),L===null?lr.stop():lr.start()},Pt.addEventListener("sessionstart",Hn),Pt.addEventListener("sessionend",E0),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(K),K=Pt.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,K,A),m=Xt.get(L,_.length),m.init(K),_.push(m),X.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Q.setFromProjectionMatrix(X,Ln,K.reversedDepth),F=this.localClippingEnabled,j=At.init(this.clippingPlanes,F),g=ut.get(L,x.length),g.init(),x.push(g),Pt.enabled===!0&&Pt.isPresenting===!0){let Ct=b.xr.getDepthSensingMesh();Ct!==null&&Hu(Ct,K,-1/0,b.sortObjects)}Hu(L,K,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(H,B),gt=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,gt&&ee.addToRenderList(g,L),this.info.render.frame++,j===!0&&At.beginShadows();let ot=m.state.shadowsArray;Qt.render(ot,L,K),j===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=g.opaque,J=g.transmissive;if(m.setupLights(),K.isArrayCamera){let Ct=K.cameras;if(J.length>0)for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++){let Yt=Ct[Bt];R0(at,J,L,Yt)}gt&&ee.render(L);for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++){let Yt=Ct[Bt];C0(g,L,Yt,Yt.viewport)}}else J.length>0&&R0(at,J,L,K),gt&&ee.render(L),C0(g,L,K);A!==null&&M===0&&(Wt.updateMultisampleRenderTarget(A),Wt.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(b,L,K),Ft.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(m=_[_.length-1],j===!0&&At.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Hu(L,K,ot,at){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)ot=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Q.intersectsSprite(L)){at&&yt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(X);let Bt=$.update(L),Jt=L.material;Jt.visible&&g.push(L,Bt,Jt,ot,yt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Q.intersectsObject(L))){let Bt=$.update(L),Jt=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),yt.copy(L.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),yt.copy(Bt.boundingSphere.center)),yt.applyMatrix4(L.matrixWorld).applyMatrix4(X)),Array.isArray(Jt)){let Yt=Bt.groups;for(let he=0,pe=Yt.length;he<pe;he++){let le=Yt[he],Ae=Jt[le.materialIndex];Ae&&Ae.visible&&g.push(L,Bt,Ae,ot,yt.z,le)}}else Jt.visible&&g.push(L,Bt,Jt,ot,yt.z,null)}}let Ct=L.children;for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++)Hu(Ct[Bt],K,ot,at)}function C0(L,K,ot,at){let J=L.opaque,Ct=L.transmissive,Bt=L.transparent;m.setupLightsView(ot),j===!0&&At.setGlobalState(b.clippingPlanes,ot),at&&ct.viewport(E.copy(at)),J.length>0&&yl(J,K,ot),Ct.length>0&&yl(Ct,K,ot),Bt.length>0&&yl(Bt,K,ot),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function R0(L,K,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[at.id]===void 0&&(m.state.transmissionRenderTarget[at.id]=new pi(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Ni:ci,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let Ct=m.state.transmissionRenderTarget[at.id],Bt=at.viewport||E;Ct.setSize(Bt.z*b.transmissionResolutionScale,Bt.w*b.transmissionResolutionScale);let Jt=b.getRenderTarget(),Yt=b.getActiveCubeFace(),he=b.getActiveMipmapLevel();b.setRenderTarget(Ct),b.getClearColor(P),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),gt&&ee.render(ot);let pe=b.toneMapping;b.toneMapping=ws;let le=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),m.setupLightsView(at),j===!0&&At.setGlobalState(b.clippingPlanes,at),yl(L,ot,at),Wt.updateMultisampleRenderTarget(Ct),Wt.updateRenderTargetMipmap(Ct),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Xe=0,ri=K.length;Xe<ri;Xe++){let Qe=K[Xe],Ke=Qe.object,ce=Qe.geometry,ei=Qe.material,ze=Qe.group;if(ei.side===Ut&&Ke.layers.test(at.layers)){let Qi=ei.side;ei.side=Ci,ei.needsUpdate=!0,I0(Ke,ot,at,ce,ei,ze),ei.side=Qi,ei.needsUpdate=!0,Ae=!0}}Ae===!0&&(Wt.updateMultisampleRenderTarget(Ct),Wt.updateRenderTargetMipmap(Ct))}b.setRenderTarget(Jt,Yt,he),b.setClearColor(P,D),le!==void 0&&(at.viewport=le),b.toneMapping=pe}function yl(L,K,ot){let at=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Ct=L.length;J<Ct;J++){let Bt=L[J],Jt=Bt.object,Yt=Bt.geometry,he=Bt.group,pe=Bt.material;pe.allowOverride===!0&&at!==null&&(pe=at),Jt.layers.test(ot.layers)&&I0(Jt,K,ot,Yt,pe,he)}}function I0(L,K,ot,at,J,Ct){L.onBeforeRender(b,K,ot,at,J,Ct),L.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(b,K,ot,at,L,Ct),J.transparent===!0&&J.side===Ut&&J.forceSinglePass===!1?(J.side=Ci,J.needsUpdate=!0,b.renderBufferDirect(ot,K,at,J,L,Ct),J.side=Li,J.needsUpdate=!0,b.renderBufferDirect(ot,K,at,J,L,Ct),J.side=Ut):b.renderBufferDirect(ot,K,at,J,L,Ct),L.onAfterRender(b,K,ot,at,J,Ct)}function _l(L,K,ot){K.isScene!==!0&&(K=mt);let at=It.get(L),J=m.state.lights,Ct=m.state.shadowsArray,Bt=J.state.version,Jt=dt.getParameters(L,J.state,Ct,K,ot),Yt=dt.getProgramCacheKey(Jt),he=at.programs;at.environment=L.isMeshStandardMaterial?K.environment:null,at.fog=K.fog,at.envMap=(L.isMeshStandardMaterial?Dt:qt).get(L.envMap||at.environment),at.envMapRotation=at.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,he===void 0&&(L.addEventListener("dispose",_t),he=new Map,at.programs=he);let pe=he.get(Yt);if(pe!==void 0){if(at.currentProgram===pe&&at.lightsStateVersion===Bt)return D0(L,Jt),pe}else Jt.uniforms=dt.getUniforms(L),L.onBeforeCompile(Jt,b),pe=dt.acquireProgram(Jt,Yt),he.set(Yt,pe),at.uniforms=Jt.uniforms;let le=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(le.clippingPlanes=At.uniform),D0(L,Jt),at.needsLights=z2(L),at.lightsStateVersion=Bt,at.needsLights&&(le.ambientLightColor.value=J.state.ambient,le.lightProbe.value=J.state.probe,le.directionalLights.value=J.state.directional,le.directionalLightShadows.value=J.state.directionalShadow,le.spotLights.value=J.state.spot,le.spotLightShadows.value=J.state.spotShadow,le.rectAreaLights.value=J.state.rectArea,le.ltc_1.value=J.state.rectAreaLTC1,le.ltc_2.value=J.state.rectAreaLTC2,le.pointLights.value=J.state.point,le.pointLightShadows.value=J.state.pointShadow,le.hemisphereLights.value=J.state.hemi,le.directionalShadowMap.value=J.state.directionalShadowMap,le.directionalShadowMatrix.value=J.state.directionalShadowMatrix,le.spotShadowMap.value=J.state.spotShadowMap,le.spotLightMatrix.value=J.state.spotLightMatrix,le.spotLightMap.value=J.state.spotLightMap,le.pointShadowMap.value=J.state.pointShadowMap,le.pointShadowMatrix.value=J.state.pointShadowMatrix),at.currentProgram=pe,at.uniformsList=null,pe}function P0(L){if(L.uniformsList===null){let K=L.currentProgram.getUniforms();L.uniformsList=Ro.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function D0(L,K){let ot=It.get(L);ot.outputColorSpace=K.outputColorSpace,ot.batching=K.batching,ot.batchingColor=K.batchingColor,ot.instancing=K.instancing,ot.instancingColor=K.instancingColor,ot.instancingMorph=K.instancingMorph,ot.skinning=K.skinning,ot.morphTargets=K.morphTargets,ot.morphNormals=K.morphNormals,ot.morphColors=K.morphColors,ot.morphTargetsCount=K.morphTargetsCount,ot.numClippingPlanes=K.numClippingPlanes,ot.numIntersection=K.numClipIntersection,ot.vertexAlphas=K.vertexAlphas,ot.vertexTangents=K.vertexTangents,ot.toneMapping=K.toneMapping}function k2(L,K,ot,at,J){K.isScene!==!0&&(K=mt),Wt.resetTextureUnits();let Ct=K.fog,Bt=at.isMeshStandardMaterial?K.environment:null,Jt=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vr,Yt=(at.isMeshStandardMaterial?Dt:qt).get(at.envMap||Bt),he=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pe=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),le=!!ot.morphAttributes.position,Ae=!!ot.morphAttributes.normal,Xe=!!ot.morphAttributes.color,ri=ws;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ri=b.toneMapping);let Qe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ke=Qe!==void 0?Qe.length:0,ce=It.get(at),ei=m.state.lights;if(j===!0&&(F===!0||L!==w)){let Fi=L===w&&at.id===S;At.setState(at,L,Fi)}let ze=!1;at.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==ei.state.version||ce.outputColorSpace!==Jt||J.isBatchedMesh&&ce.batching===!1||!J.isBatchedMesh&&ce.batching===!0||J.isBatchedMesh&&ce.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ce.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ce.instancing===!1||!J.isInstancedMesh&&ce.instancing===!0||J.isSkinnedMesh&&ce.skinning===!1||!J.isSkinnedMesh&&ce.skinning===!0||J.isInstancedMesh&&ce.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ce.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ce.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ce.instancingMorph===!1&&J.morphTexture!==null||ce.envMap!==Yt||at.fog===!0&&ce.fog!==Ct||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==At.numPlanes||ce.numIntersection!==At.numIntersection)||ce.vertexAlphas!==he||ce.vertexTangents!==pe||ce.morphTargets!==le||ce.morphNormals!==Ae||ce.morphColors!==Xe||ce.toneMapping!==ri||ce.morphTargetsCount!==Ke)&&(ze=!0):(ze=!0,ce.__version=at.version);let Qi=ce.currentProgram;ze===!0&&(Qi=_l(at,K,J));let Wr=!1,tn=!1,Wo=!1,ii=Qi.getUniforms(),pn=ce.uniforms;if(ct.useProgram(Qi.program)&&(Wr=!0,tn=!0,Wo=!0),at.id!==S&&(S=at.id,tn=!0),Wr||w!==L){ct.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ii.setValue(k,"projectionMatrix",L.projectionMatrix),ii.setValue(k,"viewMatrix",L.matrixWorldInverse);let qi=ii.map.cameraPosition;qi!==void 0&&qi.setValue(k,ht.setFromMatrixPosition(L.matrixWorld)),vt.logarithmicDepthBuffer&&ii.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ii.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,tn=!0,Wo=!0)}if(J.isSkinnedMesh){ii.setOptional(k,J,"bindMatrix"),ii.setOptional(k,J,"bindMatrixInverse");let Fi=J.skeleton;Fi&&(Fi.boneTexture===null&&Fi.computeBoneTexture(),ii.setValue(k,"boneTexture",Fi.boneTexture,Wt))}J.isBatchedMesh&&(ii.setOptional(k,J,"batchingTexture"),ii.setValue(k,"batchingTexture",J._matricesTexture,Wt),ii.setOptional(k,J,"batchingIdTexture"),ii.setValue(k,"batchingIdTexture",J._indirectTexture,Wt),ii.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&ii.setValue(k,"batchingColorTexture",J._colorsTexture,Wt));let mn=ot.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Mt.update(J,ot,Qi),(tn||ce.receiveShadow!==J.receiveShadow)&&(ce.receiveShadow=J.receiveShadow,ii.setValue(k,"receiveShadow",J.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(pn.envMap.value=Yt,pn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&K.environment!==null&&(pn.envMapIntensity.value=K.environmentIntensity),tn&&(ii.setValue(k,"toneMappingExposure",b.toneMappingExposure),ce.needsLights&&N2(pn,Wo),Ct&&at.fog===!0&&bt.refreshFogUniforms(pn,Ct),bt.refreshMaterialUniforms(pn,at,z,O,m.state.transmissionRenderTarget[L.id]),Ro.upload(k,P0(ce),pn,Wt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ro.upload(k,P0(ce),pn,Wt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ii.setValue(k,"center",J.center),ii.setValue(k,"modelViewMatrix",J.modelViewMatrix),ii.setValue(k,"normalMatrix",J.normalMatrix),ii.setValue(k,"modelMatrix",J.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Fi=at.uniformsGroups;for(let qi=0,Wu=Fi.length;qi<Wu;qi++){let cr=Fi[qi];_e.update(cr,Qi),_e.bind(cr,Qi)}}return Qi}function N2(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function z2(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,K,ot){let at=It.get(L);at.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),It.get(L.texture).__webglTexture=K,It.get(L.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ot,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,K){let ot=It.get(L);ot.__webglFramebuffer=K,ot.__useDefaultFramebuffer=K===void 0};let F2=k.createFramebuffer();this.setRenderTarget=function(L,K=0,ot=0){A=L,y=K,M=ot;let at=!0,J=null,Ct=!1,Bt=!1;if(L){let Yt=It.get(L);if(Yt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(k.FRAMEBUFFER,null),at=!1;else if(Yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(L);else if(Yt.__hasExternalTextures)Wt.rebindTextures(L,It.get(L.texture).__webglTexture,It.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let le=L.depthTexture;if(Yt.__boundDepthTexture!==le){if(le!==null&&It.has(le)&&(L.width!==le.image.width||L.height!==le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(L)}}let he=L.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(Bt=!0);let pe=It.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(pe[K])?J=pe[K][ot]:J=pe[K],Ct=!0):L.samples>0&&Wt.useMultisampledRTT(L)===!1?J=It.get(L).__webglMultisampledFramebuffer:Array.isArray(pe)?J=pe[ot]:J=pe,E.copy(L.viewport),C.copy(L.scissor),R=L.scissorTest}else E.copy(q).multiplyScalar(z).floor(),C.copy(st).multiplyScalar(z).floor(),R=et;if(ot!==0&&(J=F2),ct.bindFramebuffer(k.FRAMEBUFFER,J)&&at&&ct.drawBuffers(L,J),ct.viewport(E),ct.scissor(C),ct.setScissorTest(R),Ct){let Yt=It.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,Yt.__webglTexture,ot)}else if(Bt){let Yt=K;for(let he=0;he<L.textures.length;he++){let pe=It.get(L.textures[he]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+he,pe.__webglTexture,ot,Yt)}}else if(L!==null&&ot!==0){let Yt=It.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Yt.__webglTexture,ot)}S=-1},this.readRenderTargetPixels=function(L,K,ot,at,J,Ct,Bt,Jt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Yt=Yt[Bt]),Yt){ct.bindFramebuffer(k.FRAMEBUFFER,Yt);try{let he=L.textures[Jt],pe=he.format,le=he.type;if(!vt.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-at&&ot>=0&&ot<=L.height-J&&(L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Jt),k.readPixels(K,ot,at,J,ie.convert(pe),ie.convert(le),Ct))}finally{let he=A!==null?It.get(A).__webglFramebuffer:null;ct.bindFramebuffer(k.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(L,K,ot,at,J,Ct,Bt,Jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Yt=Yt[Bt]),Yt)if(K>=0&&K<=L.width-at&&ot>=0&&ot<=L.height-J){ct.bindFramebuffer(k.FRAMEBUFFER,Yt);let he=L.textures[Jt],pe=he.format,le=he.type;if(!vt.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ae),k.bufferData(k.PIXEL_PACK_BUFFER,Ct.byteLength,k.STREAM_READ),L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Jt),k.readPixels(K,ot,at,J,ie.convert(pe),ie.convert(le),0);let Xe=A!==null?It.get(A).__webglFramebuffer:null;ct.bindFramebuffer(k.FRAMEBUFFER,Xe);let ri=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Qp(k,ri,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ae),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ct),k.deleteBuffer(Ae),k.deleteSync(ri),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,K=null,ot=0){let at=Math.pow(2,-ot),J=Math.floor(L.image.width*at),Ct=Math.floor(L.image.height*at),Bt=K!==null?K.x:0,Jt=K!==null?K.y:0;Wt.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,Bt,Jt,J,Ct),ct.unbindTexture()};let B2=k.createFramebuffer(),O2=k.createFramebuffer();this.copyTextureToTexture=function(L,K,ot=null,at=null,J=0,Ct=null){Ct===null&&(J!==0?(fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=J,J=0):Ct=0);let Bt,Jt,Yt,he,pe,le,Ae,Xe,ri,Qe=L.isCompressedTexture?L.mipmaps[Ct]:L.image;if(ot!==null)Bt=ot.max.x-ot.min.x,Jt=ot.max.y-ot.min.y,Yt=ot.isBox3?ot.max.z-ot.min.z:1,he=ot.min.x,pe=ot.min.y,le=ot.isBox3?ot.min.z:0;else{let mn=Math.pow(2,-J);Bt=Math.floor(Qe.width*mn),Jt=Math.floor(Qe.height*mn),L.isDataArrayTexture?Yt=Qe.depth:L.isData3DTexture?Yt=Math.floor(Qe.depth*mn):Yt=1,he=0,pe=0,le=0}at!==null?(Ae=at.x,Xe=at.y,ri=at.z):(Ae=0,Xe=0,ri=0);let Ke=ie.convert(K.format),ce=ie.convert(K.type),ei;K.isData3DTexture?(Wt.setTexture3D(K,0),ei=k.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Wt.setTexture2DArray(K,0),ei=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(K,0),ei=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,K.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,K.unpackAlignment);let ze=k.getParameter(k.UNPACK_ROW_LENGTH),Qi=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Wr=k.getParameter(k.UNPACK_SKIP_PIXELS),tn=k.getParameter(k.UNPACK_SKIP_ROWS),Wo=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Qe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,he),k.pixelStorei(k.UNPACK_SKIP_ROWS,pe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,le);let ii=L.isDataArrayTexture||L.isData3DTexture,pn=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){let mn=It.get(L),Fi=It.get(K),qi=It.get(mn.__renderTarget),Wu=It.get(Fi.__renderTarget);ct.bindFramebuffer(k.READ_FRAMEBUFFER,qi.__webglFramebuffer),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,Wu.__webglFramebuffer);for(let cr=0;cr<Yt;cr++)ii&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(L).__webglTexture,J,le+cr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(K).__webglTexture,Ct,ri+cr)),k.blitFramebuffer(he,pe,Bt,Jt,Ae,Xe,Bt,Jt,k.DEPTH_BUFFER_BIT,k.NEAREST);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||It.has(L)){let mn=It.get(L),Fi=It.get(K);ct.bindFramebuffer(k.READ_FRAMEBUFFER,B2),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,O2);for(let qi=0;qi<Yt;qi++)ii?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mn.__webglTexture,J,le+qi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mn.__webglTexture,J),pn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fi.__webglTexture,Ct,ri+qi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fi.__webglTexture,Ct),J!==0?k.blitFramebuffer(he,pe,Bt,Jt,Ae,Xe,Bt,Jt,k.COLOR_BUFFER_BIT,k.NEAREST):pn?k.copyTexSubImage3D(ei,Ct,Ae,Xe,ri+qi,he,pe,Bt,Jt):k.copyTexSubImage2D(ei,Ct,Ae,Xe,he,pe,Bt,Jt);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pn?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(ei,Ct,Ae,Xe,ri,Bt,Jt,Yt,Ke,ce,Qe.data):K.isCompressedArrayTexture?k.compressedTexSubImage3D(ei,Ct,Ae,Xe,ri,Bt,Jt,Yt,Ke,Qe.data):k.texSubImage3D(ei,Ct,Ae,Xe,ri,Bt,Jt,Yt,Ke,ce,Qe):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ct,Ae,Xe,Bt,Jt,Ke,ce,Qe.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ct,Ae,Xe,Qe.width,Qe.height,Ke,Qe.data):k.texSubImage2D(k.TEXTURE_2D,Ct,Ae,Xe,Bt,Jt,Ke,ce,Qe);k.pixelStorei(k.UNPACK_ROW_LENGTH,ze),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qi),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Wr),k.pixelStorei(k.UNPACK_SKIP_ROWS,tn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wo),Ct===0&&K.generateMipmaps&&k.generateMipmap(ei),ct.unbindTexture()},this.initRenderTarget=function(L){It.get(L).__webglFramebuffer===void 0&&Wt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Wt.setTextureCube(L,0):L.isData3DTexture?Wt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Wt.setTexture2DArray(L,0):Wt.setTexture2D(L,0),ct.unbindTexture()},this.resetState=function(){y=0,M=0,A=null,ct.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}}});function ae(s,t){let e=wt(s),i=wt(t);s=Po(s-e),t=Po(t-i);let n=e&255,r=e+1&255,o=(i&255)<<8,a=(i+1&255)<<8;return it(it(Ch[n+o],Ch[r+o],s),it(Ch[n+a],Ch[r+a],s),t)}function AS(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d",{willReadFrequently:!1});return e(n,s,t,i),i}function yi(s,t,e,i=!0){let n=new va(AS(s,t,e));return n.colorSpace=i?Ti:on,n.anisotropy=8,n}function Ys(s,t,e,i=!1){let n=yi(s,t,e);return new(i?Sr:li)({map:n,alphaTest:.25,side:Ut})}function Ee(s,t,e,i=0,n=0,r=0,o=!0){let a=new Ye(t,e);return a.position.set(i,n,r),a.castShadow=a.receiveShadow=o,s.add(a),a}function Te(s,t=0,e=0,i=0){let n=new ps;return n.position.set(t,e,i),s&&s.add(n),n}function zm(s,t,e,i,n,r,o,a,l=!0){let c=Ee(s,Ms,t,e,i,n,l);return c.scale.set(r,o,a),c}function an(s,t,e=null,i=null,n=null){let r=new qe;function o(a,l,c){l&&r.setAttribute(a,new ke(l,c))}return o("position",s,3),o("color",e,3),o("uv",i,2),t&&r.setIndex(t),n?o("normal",n,3):r.computeVertexNormals(),r}var Z,ft,$n,W,se,pt,nt,Wa,wt,Jn,Rt,Nm,Je,kt,Ss,V,tt,it,lt,Po,rt,oi,Xs,Zt,TS,Ch,Ms,oe,Ze,Kt=me(()=>{de();({sin:Z,cos:ft,sqrt:$n,abs:W,round:se,min:pt,max:nt,pow:Wa,floor:wt,exp:Jn,PI:Rt,atan2:Nm,hypot:Je}=Math),kt=Rt*2,Ss=Rt/180,V=(s=0,t=0,e=0)=>new G(s,t,e),tt=s=>new ge(s),it=(s,t,e)=>s+(t-s)*e,lt=(s,t=0,e=1)=>nt(t,pt(e,s)),Po=s=>s*s*(3-2*s),rt=(s,t,e)=>Po(lt((e-s)/(t-s))),oi=(s,t,e,i)=>it(s,t,1-Jn(-e*i)),Xs=s=>s-kt*wt(s/kt+.5),Zt=s=>()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,TS=Zt(91281),Ch=Float32Array.from({length:65536},()=>TS()*2-1);Ms=new _n(1,1,1);oe=class{constructor(){this.p=[],this.c=[],this.uv=[],this.i=[],this.n=[]}v(t,e,i,n,r=0,o=0,a=null){return this.p.push(t,e,i),this.c.push(n.r,n.g,n.b),this.uv.push(r,o),a&&this.n.push(a.x,a.y,a.z),this.p.length/3-1}q(t,e,i,n,r,o=1,a=1,l=r){let c=this.v(t.x,t.y,t.z,r,0,0);this.v(e.x,e.y,e.z,r,o,0),this.v(i.x,i.y,i.z,l,o,a),this.v(n.x,n.y,n.z,l,0,a),this.i.push(c,c+1,c+2,c,c+2,c+3)}box(t,e,i,n,r,o,a,l=0,c=!1){let h=ft(l)*n/2,u=-Z(l)*n/2,d=Z(l)*o/2,f=ft(l)*o/2,p=e-r/2,v=e+r/2,g=V(t-h-d,p,i-u-f),m=V(t-h+d,p,i-u+f),x=V(t+h+d,p,i+u+f),_=V(t+h-d,p,i+u-f),b=V(g.x,v,g.z),T=V(m.x,v,m.z),y=V(x.x,v,x.z),M=V(_.x,v,_.z);this.q(b,T,y,M,a,n,o),this.q(g,m,T,b,a,o,r),this.q(m,x,y,T,a,n,r),this.q(x,_,M,y,a,o,r),this.q(_,g,b,M,a,n,r),c&&this.q(_,x,m,g,a,n,o)}rod(t,e,i,n,r=i,o=6,a=!0){let l=e.clone().sub(t).normalize(),c=V().crossVectors(l,W(l.y)>.9?V(1,0,0):V(0,1,0)).normalize(),h=V().crossVectors(l,c),u,d;for(let f=0;f<=o;f++){let p=kt*f/o,v=c.clone().multiplyScalar(ft(p)).addScaledVector(h,Z(p)),g=t.clone().addScaledVector(v,i),m=e.clone().addScaledVector(v,r);u=this.v(g.x,g.y,g.z,n,0,f/o),this.v(m.x,m.y,m.z,n,1,f/o),f?(this.i.push(u-2,u,u+1,u-2,u+1,u-1),a&&f>1&&this.i.push(d+1,u-1,u+1,d,u,u-2)):d=u}}geometry(){return an(this.p,this.i,this.c,this.uv,this.n.length?this.n:null)}finish(t,e,i=!0){if(this.p.length){let n=Ee(t,this.geometry(),e,0,0,0,i);return this.p=[],this.c=[],this.uv=[],this.i=[],this.n=[],n}}},Ze=class{constructor(t,e){this.geo=t,this.mat=e,this.m=[],this.c=[]}place(t,e,i,n,r,o,a,l,c=0,h=0){let u=new ue().makeRotationFromEuler(new Ei(c,a,h,"YXZ")).scale(V(n,r,o)).setPosition(t,e,i);this.m.push(u),this.c.push(l)}finish(t,e=!0,i=!0){if(!this.m.length)return;let n=new xs(this.geo,this.mat,this.m.length);for(let r=0;r<this.m.length;r++)n.setMatrixAt(r,this.m[r]),this.c[r]&&n.setColorAt(r,this.c[r]);return n.castShadow=e,n.receiveShadow=i,t.add(n),this.m=[],this.c=[],n}}});function _d(s){N1+=Number(s.split("?b=")[1])||0;let t=document.querySelector(".loader em"),e=Math.min(1,N1/(window.gameBytes||22e6));t&&(t.style.width=2+e*58+"%")}async function Lr(s){for(let t=0;;t++)try{let e=await fetch(s);if(!e.ok)throw new Error(e.status+" "+s);let i=new Uint8Array(await e.arrayBuffer());return _d(s),i}catch(e){if(t>2)throw e;await new Promise(i=>setTimeout(i,600*(t+1)))}}var N1,Bh=me(()=>{N1=0});var z1,F1=me(()=>{z1="./assets/materials/thicket.webp?b=828014"});var B1,O1=me(()=>{B1="./assets/materials/thicketN.jpg?b=732257"});var V1,G1=me(()=>{V1="./assets/materials/roadColor.webp?b=622774"});var H1,W1=me(()=>{H1="./assets/materials/roadNormal.jpg?b=857941"});var q1,X1=me(()=>{q1="./assets/materials/fineNormal.jpg?b=588511"});var Y1,Z1=me(()=>{Y1="./assets/materials/gutter.webp?b=329634"});var j1,K1=me(()=>{j1="./assets/materials/rock.webp?b=307504"});var $1,J1=me(()=>{$1="./assets/materials/rockN.jpg?b=290866"});var Q1,tg=me(()=>{Q1="./assets/materials/grass.webp?b=321216"});var eg,ig=me(()=>{eg="./assets/materials/stone.webp?b=320846"});var ng,sg=me(()=>{ng="./assets/materials/stoneN.jpg?b=405560"});var rg,og=me(()=>{rg="./assets/materials/stucco.webp?b=219130"});var ag,lg=me(()=>{ag="./assets/materials/concrete.webp?b=56162"});var cg,hg=me(()=>{cg="./assets/materials/moss.webp?b=198374"});var ug,fg=me(()=>{ug="./assets/materials/monsoon.webp?b=127756"});var dg,pg=me(()=>{dg="./assets/materials/morning.webp?b=91876"});var mg,gg=me(()=>{mg="./assets/materials/rain.webp?b=43550"});var vg,xg=me(()=>{vg="./assets/materials/dusk.webp?b=27392"});var yg={};qu(yg,{surfaces:()=>OS});var OS,_g=me(()=>{F1();O1();G1();W1();X1();Z1();K1();J1();tg();ig();sg();og();lg();hg();fg();pg();gg();xg();OS={roadColor:[V1,!0],roadNormal:[H1,!1],fineNormal:[q1,!1],gutter:[Y1,!0],rock:[j1,!0],rockN:[$1,!1],grass:[Q1,!0],groundCover:[z1,!0],groundCoverN:[B1,!1],stone:[eg,!0],stoneN:[ng,!1],stucco:[rg,!0],concrete:[ag,!0],moss:[cg,!0],monsoon:[ug,!1],morning:[dg,!1],rain:[mg,!1],dusk:[vg,!1]}});var bg,wg=me(()=>{bg="./assets/flora/branches.bin?b=75812"});var Sg,Mg=me(()=>{Sg="./assets/flora/bark0.webp?b=60140"});var Tg,Ag=me(()=>{Tg="./assets/flora/bark1.webp?b=68598"});var Eg,Cg=me(()=>{Eg="./assets/flora/bark2.webp?b=53466"});var Rg,Ig=me(()=>{Rg="./assets/flora/leaves0.webp?b=1985752"});var Pg,Dg=me(()=>{Pg="./assets/flora/leaves1.webp?b=1808746"});var Lg,Ug=me(()=>{Lg="./assets/flora/leaves2.webp?b=1969922"});var kg,Ng=me(()=>{kg="./assets/flora/tree0.webp?b=750916"});var zg,Fg=me(()=>{zg="./assets/flora/tree1.webp?b=635406"});var Bg,Og=me(()=>{Bg="./assets/flora/tree2.webp?b=662502"});var Vg,Gg=me(()=>{Vg="./assets/flora/tree3.webp?b=376790"});var Hg,Wg=me(()=>{Hg="./assets/flora/rockA.webp?b=163954"});var qg,Xg=me(()=>{qg="./assets/flora/fern.webp?b=92920"});var Yg,Zg=me(()=>{Yg="./assets/flora/violets.webp?b=129970"});var jg,Kg=me(()=>{jg="./assets/flora/verge.webp?b=367022"});var $g,Jg=me(()=>{$g="./assets/flora/sward.webp?b=93554"});var Qg,tv=me(()=>{Qg="./assets/flora/thicket.webp?b=101558"});var ev,iv=me(()=>{ev="./assets/flora/bank.bin?b=322110"});var nv={};qu(nv,{branches:()=>bg,plants:()=>VS,rawGeometry:()=>GS,species:()=>HS});var VS,GS,HS,sv=me(()=>{wg();Mg();Ag();Cg();Ig();Dg();Ug();Ng();Fg();Og();Gg();Wg();Xg();Zg();Kg();Jg();tv();iv();VS={leaves0:[Rg,!0],leaves1:[Pg,!0],leaves2:[Lg,!0],bark0:[Sg,!0],bark1:[Tg,!0],bark2:[Eg,!0],tree0:[kg,!0],tree1:[zg,!0],tree2:[Bg,!0],tree3:[Vg,!0],rockA:[Hg,!0],fern:[qg,!0],violets:[Yg,!0],verge:[jg,!0],sward:[$g,!0],thicket:[Qg,!0]},GS=ev,HS={rockA0:["rockA",2741,15e3],rockA1:["rockA",4748,26982],fern0:["fern",544,2352],violets0:["violets",1636,4434],verge0:["verge",354,930],sward0:["sward",18,57],sward1:["sward",9,24],thicket0:["thicket",3600,15726]}});var rv,ov=me(()=>{rv="./assets/terrain/relief.bin?b=1644687"});function av(s,t){let e=W(s),i=nt(0,e-t);return Math.sign(s)*(e*Ur+wd*i*i)}function lv(s,t,e,i){let n=W(s);if(n<=Ur*t)return e+s/Ur;let r=(Math.sqrt(Ur*Ur+4*wd*(n-t*Ur))-Ur)/(2*wd),o=t+pt(Za-1,wt(r)),a=e+o;return e+Math.sign(s)*(o+lt((n-i[a])/(i[a+1]-i[a])))}function Ts(s,t,e){let i=is(t),n=ns(e),r=pt(Me-2,wt(i)),o=pt(An-2,wt(n)),a=r+o*Me,l=i-r,c=n-o;return s[a]*(1-nt(l,c))+s[a+Me+1]*pt(l,c)+(l>=c?s[a+1]*(l-c):s[a+Me]*(c-l))}async function cv(s){let t=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer());if(e.length!==Me*An*3)throw new Error("Unexpected terrain resolution");let i=new Float32Array(Me*An);for(let n=0,r=0;n<An;n++){let o=0,a=0;for(let l=0;l<Me;l++,r++)a=a+((e[r]|e[r+Me*An]<<8)<<16>>16)<<16>>16,o=o+a<<16>>16,i[r]=o/16}return{h:i,wet:e.subarray(Me*An*2)}}var Ur,Gh,Hh,Za,Me,An,Wh,qh,wd,_i,bi,is,ns,Do=me(()=>{Kt();Ur=2,Gh=448,Hh=384,Za=144,Me=2*(Gh+Za)+1,An=2*(Hh+Za)+1,Wh=Gh+Za,qh=Hh+Za,wd=.245;_i=Float64Array.from({length:Me},(s,t)=>av(t-Wh,Gh)),bi=Float64Array.from({length:An},(s,t)=>av(t-qh,Hh));is=s=>lv(s,Gh,Wh,_i),ns=s=>lv(s,Hh,qh,bi)});var hv={};qu(hv,{readRelief:()=>WS});async function WS(){return cv(await Lr(rv))}var uv=me(()=>{ov();Do();Bh()});de();Kt();de();Kt();var Bm=[[-810,510,-6],[-680,537,0],[-550,562,6],[-452,567,10],[-372,532,16],[-307,472,26],[-243,454,33],[-182,480,37],[-119,541,39],[-39,563,43],[35,541,51],[135,508,65],[224,524,69],[352,574,67],[415,563,72],[475,503,80],[569,478,87],[633,451,94],[650,410,99],[625,377,103],[572,371,107],[461,396,114],[370,384,121],[293,326,129],[259,244,135],[216,202,138],[151,189,141],[52,219,144],[-62,290,152],[-147,300,158],[-209,274,159],[-291,244,156],[-380,264,161],[-457,310,172],[-523,320,180],[-571,301,184],[-590,264,189],[-571,228,194],[-510,214,198],[-440,189,202],[-375,118,210],[-306,79,219],[-208,87,227],[-144,65,231],[-94,5,236],[-28,-23,243],[54,-16,248],[136,15,249],[236,12,252],[328,-34,260],[362,-108,267],[406,-140,272],[480,-138,275],[563,-128,279],[599,-149,284],[595,-189,289],[546,-222,294],[407,-265,305],[337,-260,311],[243,-207,319],[128,-201,325],[47,-249,332],[-12,-319,338],[-78,-338,336],[-230,-305,331],[-307,-326,336],[-370,-376,344],[-438,-387,352],[-502,-367,359],[-568,-374,363],[-598,-403,369],[-589,-446,373],[-532,-470,377],[-419,-503,383],[-344,-562,391],[-270,-572,398],[-190,-544,403],[-118,-490,410],[-53,-479,415],[38,-495,420],[105,-547,427],[182,-578,432],[336,-595,439],[495,-613,445]],qa=new Sn(Bm.map(([s,t,e])=>V(s,e,t)));qa.arcLengthDivisions=8e3;var De=se(qa.getLength()),ts=114,es=De-158,Oi=es-ts,Dr=6.15,Ks=[new Float32Array(De+1),new Float32Array(De+1)],Tn=[],dd=0;for(let s=0;s<=De;s++){let t=qa.getPointAt(s/De),e=qa.getPointAt(nt(0,s-2)/De),i=qa.getPointAt(pt(De,s+2)/De),n=Math.atan2(i.x-e.x,e.z-i.z);s&&(n=dd+Xs(n-dd)),dd=n,Tn.push({x:t.x,y:t.y,z:t.z,yaw:n,grade:(i.y-e.y)/Je(i.x-e.x,i.z-e.z)})}var Zs=s=>Tn[lt(se(s),0,De)];for(let s=0;s<=De;s++){let t=Tn[s];t.k=(Zs(s+6).yaw-Zs(s-6).yaw)/12,t.bank=lt(-(Zs(s+19).yaw-Zs(s-19).yaw)*.087,-.098,.098)}function Ht(s,t=0,e=0){s=lt(s,0,De-.001);let i=wt(s),n=Tn[i],r=Tn[i+1],o=s-i,a=it(n.yaw,r.yaw,o),l=ft(a),c=Z(a),h=it(n.bank,r.bank,o);return{x:it(n.x,r.x,o)+l*t,y:it(n.y,r.y,o)+e+t*h,z:it(n.z,r.z,o)+c*t,yaw:a,rx:l,rz:c,bank:h,k:it(n.k,r.k,o),grade:it(n.grade,r.grade,o)}}function Le(s,t=0,e=0){let{x:i,y:n,z:r}=Ht(s,t,e);return V(i,n,r)}function ES(s,t=0,e=1){let i=Ht(s,t*e);return i.yaw+=e<0?Rt:0,i.bank*=e,i.grade*=e,i.k*=e,i.rx*=e,i.rz*=e,i}var ln=(s,t)=>t===1?ts+s:es-s,Ri=(s,t,e)=>ES(ln(s,e),t,e);function Om(s,t,e){let i=lt(ln(s,t),0,De-.001),n=wt(i),r=Tn[n],o=Tn[n+1],a=i-n;return e.x=it(r.x,o.x,a),e.z=it(r.z,o.z,a),e}var Qn=Bm.map(([s,t])=>{let e=1/0,i=0;for(let n=0;n<=De;n++){let r=Tn[n],o=(r.x-s)**2+(r.z-t)**2;o<e&&(e=o,i=n)}return i}),pd=[[Qn[10]+12,Qn[12]-7],[Qn[45]+25,Qn[48]-18],[Qn[63]+24,Qn[64]-15]];function mi(s,t=0){return pd.some(([e,i])=>s>=e-t&&s<=i+t)}var Ih=[Qn[19],Qn[36],Qn[54],Qn[70]],Vm=["Valley Run","Coffee Terraces","Cloud Viaduct","High Village","Summit Ridge"],js=[];for(let s=ts;s<es;s++){let t=Zs(s);if(W(t.k)>.006&&W(t.k)>=W(Zs(s-1).k)&&W(t.k)>W(Zs(s+1).k)){let e=js[js.length-1];if(e&&s-e.s<66&&t.k*e.k>0){if(W(e.k)>W(t.k))continue;js.pop()}js.push({s,k:t.k})}}var Fm=48,Rh=new Map,Gm=(s,t)=>wt(s/Fm)*1e3+wt(t/Fm);for(let s=0;s<=De;s+=3){let t=Tn[s],e=Gm(t.x,t.z);for(let i=-2;i<=2;i++)for(let n=-2;n<=2;n++){let r=e+i*1e3+n;Rh.has(r)||Rh.set(r,[]),Rh.get(r).push(s)}}function Ne(s,t){let e=Rh.get(Gm(s,t));if(!e)return{d:1e3,s:0,y:0,u:0};let i=1e8,n=0;for(let h=0;h<e.length;h++){let u=Tn[e[h]],d=(u.x-s)**2+(u.z-t)**2;d<i&&(i=d,n=e[h])}let r=Zs(n),o=ft(r.yaw),a=Z(r.yaw),l=(s-r.x)*o+(t-r.z)*a,c=lt((s-r.x)*a-(t-r.z)*o,-n,De-n);return{d:$n(nt(0,i-c*c)),s:n+c,y:r.y+c*r.grade+lt(l,-12,12)*r.bank,u:l}}de();Kt();de();Kt();de();Kt();var CS=`
 uniform float uClock;
 uniform vec3 uSunlight;
 uniform vec3 uSun;
 uniform float uShower;
 uniform vec4 uCars[6];
 uniform sampler2D uWater;
 attribute vec4 source;
 attribute vec4 locus;
 attribute vec4 normalX;
 varying vec4 vColor;
 varying vec2 coord;
 void main(){
   vec3 delta=source.xyz-cameraPosition;
   float dist=length(delta);
   float phase=fract(uClock*(1.49+locus.w*1.73)+source.w+locus.z);
   if(phase>=.167||dist>14.5){gl_Position=vec4(0.,0.,-4.,1.);return;}
   float cover=1.;
   for(int i=0;i<6;i++){
     vec2 dx=locus.yx-uCars[i].xy;
     if(abs(dx.y)<1.16&&abs(dx.x)<2.38)cover=0.;
   }
   float water=textureLod(uWater,vec2((locus.x+8.)*.0625,locus.y/2048.),0.).r;
   float amount=smoothstep(.18,.66,water+.093);
   float t=phase/.167;
   vec3 right=vec3(normalX.xy,normalX.z);
   vec3 fwd=vec3(normalX.z,normalX.w,-normalX.x);
   vec3 normal=normalize(cross(right,fwd));
   float r=(.009+phase*.312)/1.84;
   float seed=source.w*27.+locus.w*61.;
   float angle=uv.x*6.283185;
   float rim=sin(8.*angle+seed)*.23+.44+.23*cos(5.*angle-seed)+.15*sin(3.*angle+seed*1.43);
   float lift=sin(3.14159*sqrt(t))*(.006+.019*locus.w+.014*source.w)*(.39+.75*amount);
   float h=.0027+uv.y*lift*(.16+1.38*rim);
   vec3 move=right*(position.x-.09*uv.y)+fwd*position.z;
   vec3 p=source.xyz+move*r*(.84+.32*uv.y+.23*rim)+normal*h;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   float facing=pow(max(0.,dot(normalize(delta),uSun)),4.);
   vec3 tint=vec3(.51,.64,.77)+uSunlight*(.18+2.11*facing);
   float alpha=cover*uShower*(.035+.219*amount)*sin(sqrt(t)*3.14159)*(.27+1.1*rim)*(1.-smoothstep(5.8,14.5,dist));
   vColor=vec4(tint,alpha);coord=vec2(angle+seed,uv.y);
 }
`,RS=`
 varying vec4 vColor;
 varying vec2 coord;
 void main(){
  float crest=smoothstep(.61,.94,coord.y);
  float split=smoothstep(-.25,1.1,sin(coord.x*9.)+cos(coord.x*4.+coord.y));
  gl_FragColor=vec4(vColor.rgb,vColor.a*(.26+1.28*crest)*(.37+1.16*split));
 }
`,Ph=class{constructor(t,e){this.U=e;let i=this.geo=new rn,n=[],r=[],o=[];for(let c=0;c<=25;c++){let h=2*c,u=c/25;for(let d=0;d<=1;d++)n.push(ft(kt*u),d,Z(kt*u)),o.push(u,d);h&&r.push(h-2,h-1,h,h-1,h+1,h)}i.setIndex(r),i.setAttribute("position",new ke(n,3)),i.setAttribute("uv",new ke(o,2)),this.fields=["source","locus","normalX"].map(c=>{let h=new Zi(new Float32Array(22e3),4).setUsage(jn);return i.setAttribute(c,h),h});let a=new Pe({vertexShader:CS,fragmentShader:RS,uniforms:e,side:Ut,transparent:!0,depthWrite:!1});a.forceSinglePass=!0;let l=this.mesh=new Ye(i,a);l.frustumCulled=!1,l.renderOrder=4,l.visible=!1,l.layers.set(1),t.add(l),this.last=-1e4}refresh(t,e){if(this.mesh.visible=!e&&this.U.uShower.value>.001,!this.mesh.visible||Math.abs(this.last-t)<6.2)return;this.last=t;let i=this.U.uNoise.value.image.data,[n,r,o]=this.fields,a=0;for(let l of[3.068,61.75]){let c=l*19,h=l*4.3,u=wt(c),d=wt(h),f=c-u,p=h-d;for(let v=-12;v<12;v++)for(let g=-1;g<97;g++){let m=v+wt(l),x=g+wt((t-26)*1.84+l),_=w=>{let E=m+u&511,C=x+d&511,R=E+1&511,P=C+1&511,D=i[(C*512+E)*4+w]*(1-f)+i[(C*512+R)*4+w]*f,U=i[(P*512+E)*4+w]*(1-f)+i[(P*512+R)*4+w]*f;return(D*(1-p)+U*p)/255},b=_(2),T=_(1),y=_(3),M=(m+.5+(b-.5)*.633-l)/1.84,A=(x+.5+(y-.5)*.633-l)/1.84;if(A<0||A>De||Math.abs(M)>6.08)continue;let S=Ht(A,M);n.setXYZW(a,S.x,S.y,S.z,b),r.setXYZW(a,M,A,l,T),o.setXYZW(a,S.rx,S.bank,S.rz,S.grade),a++}}this.geo.instanceCount=a,this.fields.forEach(l=>{l.needsUpdate=!0})}};Kt();function Hm(s){for(let t of["uHead","uAim","uAcross"])s[t]={value:V()};s.uChasers={value:Array.from({length:15},()=>V(0,-15e3,0))},s.uLamps={value:Array.from({length:8},()=>V(0,-15e3,0))}}function md(s,t,e){let i=s.uChasers.value;for(let r=0;r<5;r++){let o=e?.[r+1]?.g;if(!o?.visible){i[r*3].set(0,-15e3,0);continue}let a=o.quaternion;i[r*3].set(0,.604,-2.37).applyQuaternion(a).add(o.position),i[r*3+1].set(0,-.019,-1).normalize().applyQuaternion(a),i[r*3+2].set(1,0,0).applyQuaternion(a)}let n=t.quaternion;s.uHead.value.set(0,.613,-2.375).applyQuaternion(n).add(t.position),s.uAim.value.set(0,-.019,-1).normalize().applyQuaternion(n),s.uAcross.value.set(1,0,0).applyQuaternion(n)}var IS=V(0,-15e3,0);function Wm(s,t,e){if(s.uDusk.value<.09)return;let i=[];for(let n of t){if(!n.visible)continue;let r=n.position.distanceToSquared(e);r<11881&&i.push({p:n.position,d:r})}i.sort((n,r)=>n.d-r.d),s.uLamps.value.forEach((n,r)=>n.copy(i[r]?.p||IS))}var cn=`
uniform vec3 uHead;
uniform vec3 uAim;
uniform vec3 uAcross;
uniform vec3 uLamps[8];
uniform vec3 uChasers[15];
const vec3 led=vec3(.74,.883,1.);
const vec3 amber=vec3(1.,.548,.22);
float lampsAt(vec3 p,vec3 source,vec3 axis,vec3 across){
  vec3 v=p-source;
  float z=dot(v,axis);
  if(z<0.||z>70.)return 0.;
  float t=abs(dot(v,across));
  float h=dot(v,cross(across,axis));
  vec2 q=vec2(t-.732,h+.008*z)/vec2(.102+.213*z,.064+.077*z);
  float cone=exp(-dot(q,q));
  vec2 wide=vec2(t-.735,h)/vec2(.31+.36*z,.12+.17*z);
  float spill=exp(-dot(wide,wide));
  float cutoff=1.-.884*smoothstep(.115+.022*z,.153+.08*z,h);
  float falloff=(1.-smoothstep(41.,70.,z))/(1.+.00197*z*z);
  return (cone+.26*spill)*falloff*cutoff;
}
float mainBeams(vec3 p){return lampsAt(p,uHead,uAim,uAcross);}
float chasing(int i,vec3 p){return lampsAt(p,uChasers[i*3],uChasers[i*3+1],uChasers[i*3+2]);}
float beamsPower(){
 return .73*uDusk+1.12*uNight+.13*uRain;
}
`,qm=`
vec3 lampDiffuse(vec3 p,vec3 N,vec3 albedo,float metal){
 vec3 rgb=vec3(0.);
 if(uDusk>.09){
   vec3 eye=normalize(cameraPosition-p);
   float halo=mainBeams(p);
   float lit=max(0.,dot(N,-uAim));
   rgb=(.082+lit)*led*halo*beamsPower()*(albedo*2.7+.035);
   if(distance(p,cameraPosition)<77.){
     float rivals=0.;
     for(int i=0;i<5;i++){
       if(uChasers[i*3].y==-15000.)continue;
       float beam=chasing(i,p);
       float impact=max(0.,dot(N,-uChasers[i*3+1]));
       rivals+=beam*(.08+impact);
     }
     rgb+=led*beamsPower()*min(.81,rivals*.7)*(albedo*1.2+.022);
   }
   if(distance(p,cameraPosition)<93.){
    for(int i=0;i<8;i++){
     if(uLamps[i].y==-15000.)break;
     vec3 delta=uLamps[i]-p;
     float d=dot(delta,delta);
     if(d>441.||delta.y<0.)continue;
     vec3 dir=delta*inversesqrt(.001+d);
     float att=(1.-smoothstep(187.,441.,d))*dir.y*dir.y/(24.+d);
     float spec=pow(max(0.,dot(N,normalize(dir+eye))),48.+89.*metal);
     rgb+=amber*(albedo*max(.0,dot(dir,N))+(.068+metal*.38)*spec)*att*158.*uDusk;
    }
   }
 }
 return rgb;
}
`,Xm=`
float beamsInMist(vec3 eye,vec3 ray,float reach,float jitter){
 float stepSize=min(64.,reach)/18.;
 float flux=0.;
 for(int i=0;i<18;i++){
   vec3 p=eye+ray*((float(i)+jitter)*stepSize);
   float instability=textureLod(uNoise,p.xz*.0071+vec2(.007,.002)*uClock,1.).x;
   flux+=mainBeams(p)*(.39+instability);
 }
 float forward=max(dot(-ray,uAim),0.);
 return flux*stepSize*(.0021+.0043*pow(forward,3.))*beamsPower();
}
float streetMist(vec3 eye,vec3 ray,float reach){
 float light=0.;
 for(int i=0;i<8;i++){
   if(uLamps[i].y==-15000.)break;
   vec3 toLamp=uLamps[i]-eye;
   float z=clamp(dot(ray,toLamp),0.,reach);
   vec3 p=toLamp-ray*z;
   float d=dot(p,p);
   if(d<124.){
    float bulb=exp(-3.2*d)*.089+.009*exp(-d*.093);
    float under=exp(-.072*d)*smoothstep(-.4,3.,p.y)*.026;
    light+=bulb+under;
   }
 }
 return light*uDusk;
}
`;var PS=`
uniform float uClock;
uniform float uDusk;
uniform float uNight;
uniform float uRain;
uniform float uShower;
uniform float uScreenHeight;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform vec3 travel;
uniform float cabin;
attribute vec4 offset4;
attribute vec4 shape;
varying vec4 shade;
varying vec2 local;
varying float taper;
`+cn+`
void main(){
  vec3 volume=vec3(33.,12.,33.);

  float t=uClock+shape.w*425.;
  float w=offset4.w;
  float falling=5.4+4.34*w;
  vec3 dropVelocity=vec3(1.2+.63*shape.x,-falling,-1.8);
  vec3 wind=vec3(sin(t*.71+shape.y)*.43,0.,1.1*cos(uClock*.7)+sin(uClock*.466)*.61);
  vec3 pos=mod(offset4.xyz*volume+dropVelocity*t+wind-cameraPosition+volume*.5,volume)-volume*.5;
  vec3 world=pos+cameraPosition;
  vec4 eye=viewMatrix*vec4(world,1.);
  float range=-eye.z;
  if(range<.29||shape.y>uShower*1.22){gl_Position=vec4(0.,0.,-3.,1.);return;}
  float d=length(pos);
  float nearFade=smoothstep(.31+1.18*cabin,1.17+1.44*cabin,d);
  float fade=(1.-smoothstep(11.,16.4,d))*(1.-smoothstep(3.72,5.96,abs(pos.y)))*nearFade;
  vec3 cameraMotion=mat3(viewMatrix)*(dropVelocity-travel);
  vec2 projected=cameraMotion.xy-eye.xy*cameraMotion.z/eye.z;
  float rate=length(projected);
  vec2 tangent=projected/max(rate,.001);
  vec2 widthDir=vec2(tangent.y,-tangent.x);
  float radius=(.00118+.00153*w)*(.85+.41*shape.y);
  float footprint=range*1.85/(uScreenHeight*projectionMatrix[1][1]);
  float halfWidth=max(footprint,radius);
  float span=rate*(.00313+.00453*shape.z)*mix(1.,.32,smoothstep(1.,53.,length(travel)));
  span=min(max(halfWidth,span),.043*range);
  taper=min(1.,halfWidth/span);
  eye.xy+=tangent*position.y*span+widthDir*position.x*halfWidth;
  gl_Position=projectionMatrix*eye;
  float sun=pow(max(0.,dot(pos/d,uSun)),5.);
  float flash=.47+.53*sin(w*56.+t*2.13+pos.y*1.72);
  vec3 tint=vec3(.46,.59,.81)+uSunlight*(.23+sun*(1.2+flash*2.47));
  tint+=led*mainBeams(world)*.89;
  float glint=.51+.68*flash+.45*shape.x;
  float coverage=clamp(radius/halfWidth,.22,1.);
  float alpha=fade*coverage*glint*(.163+.376*shape.z*shape.z)*(.65+.35*uShower);
  tint=mix(tint,vec3(.14,.156,.18),.89*step(.71,shape.w));
  shade=vec4(tint,alpha);
  local=position.xy;
}
`,DS=`
varying vec4 shade;
varying vec2 local;
varying float taper;
void main(){
 float d=local.x*local.x;
 float y=abs(local.y);
 float edge=1.-smoothstep(.36-taper*.32,1.,y);
 float profile=pow(max(0.,1.-d),1.47)*edge;
 gl_FragColor=vec4(shade.rgb,shade.a*profile);
}
`,Dh=class{constructor(t,e){let i=this.geom=new rn,n=new Ge(2,2);i.setIndex(n.index),i.setAttribute("position",n.attributes.position);let r=this.count=55920,o=Zt(53164);for(let c of["offset4","shape"]){let h=new Float32Array(r*4);for(let u=0;u<h.length;u++)h[u]=o();i.setAttribute(c,new Zi(h,4))}this.crowns=new Ph(t,e),this.travel=V(),this.cabin={value:0},this.U=e;let a=new Pe({uniforms:{...e,travel:{value:this.travel},cabin:this.cabin},vertexShader:PS,fragmentShader:DS,transparent:!0,depthWrite:!1}),l=this.mesh=new Ye(i,a);l.frustumCulled=!1,l.renderOrder=8,l.layers.set(1),l.visible=!1,t.add(l)}move(t,e,i){if(this.mesh.visible=this.U.uShower.value>.001,this.crowns.refresh(this.U.uCars.value[0].x,i),!this.mesh.visible)return;this.geom.instanceCount=i?10100:this.count,this.cabin.value=this.U.uSeat.value;let n=this.travel.set(0,0,0);if(t&&e){let r=t.p,o=t.vx||0;n.set(r.rz*t.v+r.rx*o,r.grade*t.v+r.bank*o,-r.rx*t.v+r.rz*o)}}},Ym=`
uniform float uShower;
vec3 impact(vec2 location,float salt,float limit){
 vec2 grid=location*1.84+salt;
 vec2 cell=floor(grid);
 vec3 rand=textureLod(uNoise,(cell+vec2(salt*19.,salt*4.3)+.5)/512.,0.).bga;
 float phase=fract(uClock*(1.49+rand.y*1.73)+rand.x+salt);
 vec2 d=fract(grid)-.5-(vec2(rand.x,rand.z)-.5)*.633;
 float r=length(d);
 float x=r-(.009+phase*.312);
 float envelope=1.-smoothstep(.04,.99,phase);
 envelope*=1.-smoothstep(.123,.196,r);
 float ring=cos(113.*x)*exp(-x*x*494.)*envelope;
 float splash=(1.-smoothstep(0.,.167,phase))*(1.-smoothstep(.001,.026,r))*(.38+rand.y);
 return vec3(ring*d/max(.0001,r),splash)*limit;
}
`;var Zm=Ym+`
uniform sampler2D uRoadColor;
uniform sampler2D uRoadNormal;
uniform sampler2D uFineNormal;
uniform sampler2D uGutter;
uniform sampler2D uWater;
uniform sampler2D uMirror;
uniform highp mat4 uMirrorView;
uniform vec4 uMirrorPlane;
uniform float uMirrorActive;
uniform float uWet;
uniform sampler2D uPrints;
uniform float uCentreS;
float satRoad(float f){return clamp(f,0.,1.);}
float expGlow(float x){return exp(-x*x);}
`,jm=`
float x=vStone.x,s=vStone.y;
float away=length(cameraPosition-vW);
vec2 roadUv=vec2(x,s);
vec4 macro=texture2D(uNoise,roadUv*vec2(.031,.0096));
vec4 longWear=texture2D(uNoise,roadUv*vec2(.213,.006));
vec4 micro=texture2D(uNoise,roadUv*.171);
float streak=(longWear.r-.5)*.92+(longWear.a-.5)*.29;
float puddleHeight=texture2D(uWater,vec2((x+8.)*.0625,s/2048.)).r+.29*(uWet-1.);
vec2 print=texture2D(uPrints,vec2((x+8.)*.0625,s/256.)).rg*(1.-smoothstep(74.,121.,abs(s-uCentreS)));
puddleHeight+=print.g*.18-print.r*.183;
float edge=smoothstep(5.05,6.27,abs(x)+.23*(micro.r-.5));
float wheelRuts=1.-smoothstep(.11,.54,abs(abs(abs(x)-2.42)-.89));
vec2 paving=roadUv/3.32+vec2(.164,.271)+.097*(macro.r-.5);
vec2 fineUV=mat2(.826,.563,-.563,.826)*roadUv*.626;
vec3 macroColor=texture2D(uRoadColor,paving).rgb;
vec3 pNormal=texture2D(uRoadNormal,paving).rgb;
vec3 qNormal=texture2D(uFineNormal,fineUV).rgb;
float aggregate=clamp(dot(macroColor,vec3(.27,.61,.12))*8.33,.085,2.04);
float breakup=(qNormal.b-.4)*.52+(pNormal.b-.77)*.45+(micro.g-.5)*.23;
float film=puddleHeight-.072*(aggregate-.85)-breakup*.31;
float aaFilm=clamp(fwidth(film)*.4,.018,.076);
float puddle=smoothstep(.528-aaFilm,.554+aaFilm,film);
float standing=smoothstep(.47,.72,puddleHeight);
float soaked=smoothstep(.10,.52,film+.1*wheelRuts);
float wet=clamp(.12+.33*soaked+.37*puddle+.18*standing,0.,1.);
float grain=(macro.a-.5)*.34+(micro.a-.5)*.16+(micro.g-.5)*.12+breakup*.92;
float wear=.98-print.r*.347+grain+streak*.59-wheelRuts*(.138+.28*(longWear.g-.5));
vec3 tarmac=mix(vec3(.055,.059,.064),vec3(.021,.024,.026),soaked)*mix(.48,1.04,aggregate)*wear;
if(edge>.001)tarmac=mix(tarmac,texture2D(uGutter,roadUv*.48).rgb*.72,edge*.9);
float line=abs(abs(x)-5.46);
float aa=min(.17,fwidth(x)*.52+.002);
float chips=(micro.g-.5)*.016+(qNormal.b-.4)*.011;
float border=1.-smoothstep(.089-aa,.089+aa,line+chips);
float stripe=1.-smoothstep(.062-aa,.062+aa,abs(x)+chips);
float dash=1.-smoothstep(1.76,1.83+min(.86,fwidth(s)),abs(mod(s,10.)-5.)+chips);
float white=max(stripe*dash,border);
vec3 paint=mix(vec3(.71,.70,.65),vec3(.95,.522,.041),step(5.,abs(x)));
float scars=.81-.33*smoothstep(.56,.73,micro.g)-.47*(1.-smoothstep(.19,.52,aggregate));
diffuseColor.rgb=mix(tarmac,paint*(.88+grain*.86)*(.93-.27*soaked),white*max(0.,scars));
diffuseColor.rgb*=1.-.49*smoothstep(5.43,6.27,abs(x));
`,Km=`
vec3 viewVec=normalize(cameraPosition-vW);
vec3 surfN=normalize(vWN);
vec3 rightN=normalize(vRoadX);
vec3 tangent=cross(surfN,rightN);
vec2 roughXY=(pNormal.xy-.5)*1.32+mat2(.826,-.563,.563,.826)*(qNormal.xy-.5)*1.02;
vec2 waterXY=vec2(micro.g-.5,micro.a-.5)*.039+vec2(macro.r-.5,longWear.r-.5)*.021;
vec2 rippled=mix(roughXY*.57,roughXY*.053+.24*waterXY,puddle)+waterXY;
rippled+=print.g*.37*(micro.ga-.5);
vec3 rainRipple=vec3(0.);
if(uShower>.001&&away<26.){
 float scale=uShower*(1.-smoothstep(7.,26.,away));
 rainRipple=impact(roadUv,3.068,scale)+impact(roadUv,61.75,scale);
 rippled+=rainRipple.xy*(.021+.078*puddle)+vec2(micro.b-.5,macro.g-.5)*scale*.034;
}
float atten=1.-smoothstep(15.,108.,away);
float grazing=satRoad(dot(surfN,viewVec));
float fres=.026+.974*pow(1.-grazing,4.8);
vec3 rn=normalize(surfN+atten*(rightN*rippled.x+tangent*rippled.y));
vec3 incident=reflect(-viewVec,rn);
float mirrorBlend=0.;
vec3 specularSky=skyTint(incident)*.49;
if(uMirrorActive>0.&&away<126.){
 float dev=dot(uMirrorPlane,vec4(vW,1.));
 vec4 mpos=uMirrorView*vec4(vW-uMirrorPlane.xyz*dev,1.);
 vec2 mc=mpos.xy/(2.*max(mpos.w,.001))+.5;
 vec2 bend=(viewMatrix*vec4(rn-surfN,0.)).xy;
 vec2 delta=vec2(bend.x,-bend.y)*vec2(.137,.39);
 vec2 specCoord=mc+delta*(.64+grazing*.7);
 vec2 safe=min(mc,1.-mc);
 float fade=smoothstep(0.,.04,min(safe.x,safe.y));
 float lod=clamp((1.-wet)*3.46+.15+(1.-puddle)*.34+abs(dev)*.33,0.,4.3);
 vec3 mirror=textureLod(uMirror,clamp(specCoord,.001,.999),lod).rgb;
 mirrorBlend=fade*(1.-smoothstep(61.,122.,away))*(1.-smoothstep(.32,3.8,abs(dev)))*uMirrorActive;
 specularSky=mix(specularSky,min(mirror,vec3(19.)),mirrorBlend);
}
float flatFres=mix(fres,.19+.81*fres,puddle*.94);
float strength=(.09+wet*.84)*flatFres;
strength+=mix(.014,.066,soaked)*(1.-puddle)*satRoad(1.+breakup);
float smoothRoad=mix(.66,.97,puddle);
float cavity=satRoad(aggregate*.69+.41+breakup*.75);
strength*=mix(cavity,1.,puddle)*smoothRoad*(1.-edge*.33);
vec3 ground=mix(outgoingLight,specularSky,satRoad(strength*(1.-print.x*.27)));
float sunHit=max(dot(incident,uSun),0.);
float sunBroad=.032*pow(sunHit,28.)+.31*pow(sunHit,162.)+1.79*pow(sunHit,1230.);
float lightLevel=satRoad((outgoingLight.g/max(diffuseColor.g,.0001)-.431)*1.91);
float glint=lightLevel*(.44+.65*wet)*mix(.56,.99,aggregate)*sunBroad;
ground+=glint*uSunlight*(1.-.84*uRain)*uSunPower*.40;
float dark=max(uDusk,uRain*.62);
if(uDusk>.09&&away<105.){
 vec3 pool=vec3(0.);
 for(int i=0;i<8;i++){
   vec3 delta=uLamps[i]-vW;
   float d=dot(delta,delta);
   if(d>2025.||delta.y<0.)continue;
   vec3 L=normalize(delta);
   float diffuse=max(dot(L,surfN),0.);
   float slant=pow(max(0.,dot(incident,L)),34.+172.*wet);
   float streakLight=pow(max(0.,dot(normalize(incident.xz),normalize(L.xz))),238.)*pow(max(0.,dot(incident,L)),13.);
   float cover=(1.-smoothstep(721.,2025.,d))*L.y/(18.+d);
   pool+=amber*(diffuseColor.rgb*diffuse*cover*188.+(.173+wet*.94)*(slant*.93+streakLight*.27)*(.66+.34*aggregate));
 }
 ground+=pool*uDusk*(1.-smoothstep(65.,105.,away));
}
if(away<118.){
 vec3 beamLight=vec3(0.);
 float ao=1.;
 for(int i=0;i<6;i++){
  vec4 car=uCars[i];
  float along=(s-car.x)*car.z;
  if(abs(along)>59.)continue;
  float dx=(x-car.y)*car.z;
  float h=car.w*car.z;
  float lateral=dx*cos(h)-along*sin(h);
  float ahead=along*cos(h)+dx*sin(h);
  float tw=abs(lateral);
  if(abs(ahead)<3.6){
   float contact=(1.-smoothstep(.83,1.31,tw))*(1.-smoothstep(1.84,2.75,abs(ahead)));
   float tyre=expGlow((tw-.91)*6.7)*expGlow((abs(ahead)-1.408)*4.7);
   ao*=1.-.54*contact-.39*tyre;
  }
  if(ahead>2.05&&ahead<56.){
    float mask=smoothstep(2.1,5.,ahead)*(1.-smoothstep(12.,55.,ahead));
    float spread=.91+.148*ahead;
    float cone=expGlow((tw-.78)/spread);
    float tinted=.132+.329*dark-.339*uNight;
    if(uDusk>.09){
      float intensity=i==0?mainBeams(vW):chasing(i-1,vW)*.533;
      float darkPuddle=(1.-.79*puddle*wet)*(1.-.19*standing);
      beamLight+=led*intensity*beamsPower()*smoothstep(1.95,3.38,ahead)*(1.-smoothstep(47.,55.,ahead))*(diffuseColor.rgb*2.05+.022)*darkPuddle;
    }
    beamLight+=tinted*led*mask*cone*(diffuseColor.rgb*1.61+.011);
  }else if(ahead< -1.98&&ahead> -14.){
    float diff=abs(tw-.72);
    float stop=uTail[i];
    if(stop<0.){
      float stream=expGlow((tw+stop)*4.07)*expGlow((ahead+2.82)*1.73);
      beamLight+=vec3(.113,.208,.673)*stream*(.15+wet*.28+.133*uDusk);
      stop=.39;
    }
    float tail=smoothstep(2.,2.45,-ahead)*exp((ahead+2.)*(.87-wet*.3))*expGlow(diff*2.56);
    beamLight+=vec3(1.,.012,.002)*tail*(.042+.11*uDusk+wet*.184)*stop;
  }
 }
 ground*=max(ao,.019);
 ground+=beamLight*clamp(1.+grain*.63+breakup*.89,.18,1.63)*(1.-smoothstep(72.,118.,away));
}
ground+=rainRipple.z*(.18+wet*.51)*(.41*uSunlight+vec3(.26,.37,.53));
outgoingLight=ground;
`;de();de();Kt();var vd={n:208,h:96,width:5824,base:-256,height:960},{n:Vi,h:Lh,width:LS,height:US,base:gd}=vd;function kS(){let s=new Uint8Array(Vi*Vi*Lh),t=Zt(703),e=Zt(4168),i=LS/Vi,n=US/Lh,r=[[-195,46,877,347,42,.61],[8,78,969,213,34,.62],[235,66,881,293,39,.58],[77,142,923,246,40,.715],[-202,127,1052,338,43,.748],[329,119,1078,355,58,.444],[-469,48,1070,304,36,.72],[-658,27,856,258,40,.47],[-946,64,422,324,44,.66],[902,67,105,297,36,.68],[1131,91,3,454,56,.62],[1090,167,-117,422,34,.6],[-1114,301,-108,481,49,.57],[-984,258,-186,321,32,.63]];for(let o=0;o<114+r.length;o++){let a=t()*kt,l=896+t()*1633,c=Z(a)*l,h=ft(a)*l,u=(475+t()*938)*.51,d=(59+t()*129)*.493,f=155-h*.16+t()*138,p;o>=114&&([c,f,h,u,d,p]=r[o-114]);let v=e()*kt,g=ft(v),m=Z(v),x=u*(.46+.55*e()),_=(p??.427+.21*e())/Math.sqrt(u*x),b=nt(1,wt(Vi*.5+(c-u)/i)),T=pt(Vi-2,se(Vi*.5+(c+u)/i)),y=nt(1,wt(Vi*.5+(h-u)/i)),M=pt(Vi-2,se(Vi*.5+(h+u)/i));for(let A=y;A<=M;A++)for(let S=b;S<=T;S++){let w=(S+.5-Vi*.5)*i,E=(A+.5-Vi*.5)*i,C=w-c,R=E-h,P=((C*g+R*m)/u)**2+((C*m-R*g)/x)**2;if(P>=1)continue;let D=f+ae(w*.005+23,E*.005-76)*d*.366,U=d*(1+.21*ae(w*.007+43,E*.0071-51)),O=lt(.82+.63*ae(w*.009+.743,E*.008+153),.32,1.44),z=nt(1,wt((D-U-gd)/n)),H=pt(Lh-2,se((D+U-gd)/n));for(let B=z;B<=H;B++){let q=gd+(B+.5)*n,st=1-P-((q-D)/U)**2;if(st<=0)continue;let et=S+(A+B*Vi)*Vi;s[et]=pt(255,s[et]+se(32768*_*O*st*st))}}}return s}function $m(){let s=new mo(kS(),Vi,Vi,Lh);return s.format=Zn,s.minFilter=Ie,s.magFilter=Ie,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0,s}var{width:Uh,base:xd,height:Jm}=vd,Qm=`
uniform highp sampler2DShadow uValleyShadow;
uniform sampler2D uRelief;
uniform mat4 uSunClip;
uniform float uShadowStep;
uniform float valleyAmount;
float sunlightAt(vec3 p){
 vec3 q=(uSunClip*vec4(p,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 q.z-=.00012;
 return mix(texture(uValleyShadow,q),.69,smoothstep(.433,.498,edge));
}
vec2 valleyAir(vec3 ray,float distanceToSurface,float j){
 float maxRange=min(distanceToSurface,1100.);
 if(maxRange<68.||uShadowStep==0.||valleyAmount<=0.)return vec2(0.);
 float tau=0.,sun=0.;
 int count=volumeSteps>22?20:volumeSteps>11?14:7;
 if(maxRange<278.)count=max(6,count/2);
 float ds=1./float(count);
 float wind=.83*uClock;
 for(int i=0;i<20;i++){
   if(i>=count)break;
   float f=(float(i)+j)*ds;
   float t=mix(68.,maxRange,.205*f+.795*f*f);
   float stepM=(maxRange-68.)*ds*(.205+1.59*f);
   vec3 p=camPos+ray*t;
   vec2 inMap=vec2(p.x,-p.z)/2560.+.5;
   float rise=p.y-textureLod(uRelief,inMap,0.).a;
   float valley=exp(-.018*abs(rise-22.));
   float loft=.51*exp(-.008*abs(p.y-214.));
   vec3 w=p-vec3(wind,.06*wind,wind*.37);
   vec2 a=(w.xz+vec2(1.42*w.y,-.92*w.y))*.00071;
   vec2 b=vec2(w.z*.843-w.x*.41,w.y*2.2+w.x*.42)*.00183;
   float noise=textureLod(uNoise,a,1.3).r*.79+textureLod(uNoise,b,1.5).g*.21;
   float cloud=smoothstep(.422,.657,noise);
   float density=.000113+.00057*cloud*(valley*1.47+loft);
   float extinct=exp(-t*.00156);
   float layer=stepM*extinct*density*uFog;
   sun+=sunlightAt(p)*layer*exp(-tau);
   tau+=layer;
 }
 return vec2(1.-exp(-tau),sun)*valleyAmount;
}

uniform highp sampler3D uBanks;
// Ray march the elongated banks only up to the first visible surface.
// This allows several forested ridges to disappear and re-emerge in
// the same valley without cutting any of their silhouettes.
vec2 mountainAir(vec3 ray,float reach,float j){
 vec2 air=valleyAir(ray,reach,j);
 if(reach<122.||valleyAmount<=0.)return air;
 float upper=min(reach,3270.);
 float lower=max(95.,610.-length(camPos.xz));
 if(upper<=lower)return air;
 vec3 wind=vec3(91.*sin(uClock*.011),2.8*sin(uClock*.027),54.*sin(uClock*.013));
 float extent=upper-lower;
 int count=volumeSteps>22?30:volumeSteps>11?21:11;
 float stepM=extent/float(count);
 float tau=0.,lit=0.;
 for(int i=0;i<30;i++){
   if(i>=count)break;
   float t=lower+(float(i)+.29+.42*j)*stepM;
   vec3 p=camPos+ray*t;
   vec3 w=p-wind;
   // Empty border texels clamp to zero. Keep the full possible vertical
   // displacement of the rolling cloud noise (36.5 + 9.5 metres).
   if(t<=125.||abs(w.x)>${Uh/2}.||abs(w.z)>${Uh/2}.||
       w.y<${xd-46}.||w.y>${xd+Jm+46}.)continue;
   vec4 roll=textureLod(uNoise,w.xz*.000647+vec2(.0003,-.0002)*uClock,1.5);
   w.y+=(roll.r-.5)*73.+(roll.g-.5)*19.;
   vec3 coord=w.xzy-vec3(0.,0.,${xd}.);
   vec3 loc=coord/vec3(${Uh}.,${Uh}.,${Jm}.)+vec3(.5,.5,0.);
   float cloud=textureLod(uBanks,loc,0.).r;
   if(cloud>.0008){
     // Soften the near edge. Preserve the view of the racing line.
     vec2 noiseUV=w.xz*.0012+vec2(w.y*.0016,w.y*-.0017);
     vec4 turbulence=textureLod(uNoise,noiseUV,1.4);
     float curl=smoothstep(.318,.701,turbulence.r*.81+turbulence.g*.19)*1.61+.204;
     float s=cloud*(255./32768.)*curl*smoothstep(125.,543.,t)*stepM;
     float sk=uShadowStep>0.?sunlightAt(p):.68;
     lit+=s*(.704+.366*sk);
     tau+=s;
   }
 }
 float cloud=(1.-exp(-tau*.914))*valleyAmount;
 float opacity=(1.-air.x)*cloud;
 return air+vec2(opacity,opacity*lit/max(tau,.0001));
}
`,t1=`
 vec4 lighting=localLights/max(fac,.0001);
 vec3 highHaze=mix(uMist,vec3(.32,.39,.51),.065)*(1.-.34*uDusk);
 float forwardScatter=.149+.123*pow(sn,4.)+.652*pow(sn,19.);
 vec3 shaftLight=uSunlight*forwardScatter*(.79+.61*sn)*uSunPower+vec3(.028,.068,.105)*(1.-.9*uDusk);
 color=mix(color,highHaze,lighting.z)+lighting.w*shaftLight;
`;Kt();var kh=`
uniform highp sampler2D zBuffer;
uniform vec4 frustum;
uniform vec2 clipRange;
uniform mat4 viewToWorld;
uniform vec2 screenStep;
uniform float uRain;
uniform vec3 uSun;
uniform vec3 uMist;
uniform vec3 uSunlight;
uniform float uFog;
uniform float uDusk;
uniform float uNight;
float linearDepth(float z){
 return clipRange.x*clipRange.y/(clipRange.y*(1.-z)+clipRange.x*z);
}
float metres(vec2 uv){return linearDepth(texture2D(zBuffer,uv).r);}
vec3 rayAt(vec2 uv){return vec3((2.*uv-1.+frustum.zw)*frustum.xy,-1.);}
// Resolve reduced-resolution pixels to a single depth texel. Derive both
// tangents from integer neighbours of that texel, even on pixel boundaries.
ivec2 screenTexel(vec2 uv){return ivec2(floor(uv*vec2(textureSize(zBuffer,0))+.01));}
vec3 eyeTexel(ivec2 i){
 ivec2 q=clamp(i,ivec2(0),textureSize(zBuffer,0)-1);
 float d=linearDepth(texelFetch(zBuffer,q,0).r);
 return rayAt((vec2(i)+.5)*screenStep)*d;
}
vec3 eyeAt(vec2 uv){return eyeTexel(screenTexel(uv));}
float random(vec2 n){return fract(52.982*fract(dot(n,vec2(.06711,.005837))));}
`,e1=kh+cn+`
layout(location=1) out highp vec4 localLight;
varying vec2 vUv;
uniform sampler2D uNoise;
uniform vec3 camPos;
uniform float uClock;
uniform float uSunPower;
uniform mat4 shaftMatrix;
uniform sampler2D shadowTex;
uniform int volumeSteps;
uniform int aoSteps;
${Xm}
${Qm}
float occlusion(vec3 center,float j){
 float reach=aoSteps>=10?529.:155.;
 if(-center.z>reach||aoSteps==0)return 0.;
 // The close kernel covers hinges and tyres. At altitude, keep a roughly
 // constant pixel footprint for the contact of houses and trees with soil.
 float broad=smoothstep(44.,367.,-center.z);
 float radius=1.+broad*3.94;
 vec2 pixel=screenStep;
 ivec2 q=screenTexel(vUv);
 vec3 right=eyeTexel(q+ivec2(1,0))-center;
 vec3 left=center-eyeTexel(q-ivec2(1,0));
 vec3 up=eyeTexel(q+ivec2(0,1))-center;
 vec3 down=center-eyeTexel(q-ivec2(0,1));
 vec3 N=normalize(cross(abs(right.z)<abs(left.z)?right:left,abs(up.z)<abs(down.z)?up:down));
 vec2 r=min(vec2(.039,.065),vec2(.45*radius)/(-center.z*frustum.xy));
 float bright=0.,n=0.;
 vec2 v=vec2(cos(j*6.283),sin(j*6.283));
 for(int i=0;i<18;i++){
  if(i>=aoSteps)break;
  float scale=(float(i)+.435+.5*j)/float(aoSteps);
  v=mat2(-.7374,.6755,-.6755,-.7374)*v;
  vec2 u=vUv+v*(r*scale*scale+pixel*1.41);
  vec3 delta=eyeAt(u)-center;
  float dist=length(delta);
  float atten=1.-smoothstep(.025,1.14*radius,dist);
  bright+=max(0.,dot(N,delta)/max(.0001,dist)-.149)*atten;
  n+=1.;
 }
 return min(.69,bright/max(n,1.)*2.63)*(1.-broad*.13)*(1.-smoothstep(.58*reach,reach,-center.z));
}
float direct(vec3 coord){
 float edges=max(abs(coord.x-.5),abs(coord.y-.5));
 if(edges>.5||coord.z<0.||coord.z>1.)return .68;
 vec4 p=texture2D(shadowTex,coord.xy);
 float depth=dot(p,vec4(.99609375,.003890991,.0000152,.0000000596));
 float lit=smoothstep(-.0012,.00019,depth-coord.z);
 return mix(lit,.68,smoothstep(.424,.5,edges));
}
void main(){
 vec3 eye=eyeAt(vUv);
 float reach=min(length(eye),105.);
 vec3 ray=normalize(mat3(viewToWorld)*eye);
 float j=random(gl_FragCoord.xy);
 float ao=occlusion(eye,j);
 float scattering=0.,density=0.;
 vec3 p0=(shaftMatrix*vec4(camPos,1.)).xyz;
 vec3 ds=(shaftMatrix*vec4(ray,0.)).xyz;
 float stepLen=reach/float(volumeSteps);
 float h=0.;
 for(int i=0;i<34;i++){
   if(i>=volumeSteps)break;
   float d=(float(i)+j)*stepLen;
   vec3 p=camPos+ray*d;
   vec2 st=(p.xz+vec2(p.y*.72,p.y*1.72)+vec2(uClock*.52,.28*uClock))*.0047;
   vec4 a=textureLod(uNoise,st,.6);
   vec4 b=textureLod(uNoise,st.yx*.27+p.y*.006,1.4);
   float turbulence=.66*a.r+.14*a.a+.2*b.g;
   float cloud=smoothstep(.475,.758,turbulence);
   float uplift=exp(-abs(p.y-camPos.y)*.056);
   float moisture=(.35+(.38+cloud*1.7)*uplift)*(.00093+.00067*uRain)*uFog;
   float sigma=moisture*stepLen;
   vec3 q=p0+ds*d;
   float lit=direct(q);
   if(uShadowStep>0.){
     float gap=max(abs(q.x-.5),abs(q.y-.5));
     if(gap>.403)lit=mix(lit,sunlightAt(p),smoothstep(.403,.5,gap));
   }
   scattering+=lit*sigma*exp(-density);
   density+=sigma;
 }
 localLight=vec4(0.,0.,mountainAir(ray,length(eye),fract(j+.417)));
 if(uDusk>.09){
   float beams=beamsInMist(camPos,ray,reach,j);
   float sodium=streetMist(camPos,ray,reach);
   localLight.xy=vec2(beams,sodium);
 }
 // Reserve B for eye-space obscurance, and A for depth-aware resampling.
 gl_FragColor=vec4(density,scattering,ao,min(1.,log2(1.-eye.z)/12.));
}
`,i1=kh+cn+`
uniform sampler2D streetVolume;
uniform sampler2D atmosphere;
uniform vec2 fogStep;
uniform float uSunPower;
vec3 resolveAir(vec3 color,vec2 uv){
 float z=metres(uv);
 vec3 volume=vec3(0.);
 vec4 localLights=vec4(0.);
 float fac=0.;
 vec2 offset=fract(uv/fogStep-.5);
 vec2 mid=uv-offset*fogStep;
 for(int i=0;i<4;i++){
  vec2 corner=vec2(float(i%2),float(i/2));
  vec4 d=texture2D(atmosphere,mid+corner*fogStep);
  vec2 uvw=1.-abs(offset-corner);
  float dz=abs(min(z,4095.)+1.-exp2(d.a*12.));
  float weight=(uvw.x*uvw.y+.067)/(1.+dz*28./max(1.,z));
  localLights+=texture2D(streetVolume,mid+corner*fogStep)*weight;
  volume+=d.rgb*weight;fac+=weight;
 }
 volume/=max(fac,.0001);
 color*=1.-volume.b*.89;
 vec3 ray=normalize(mat3(viewToWorld)*rayAt(uv));
 float sn=max(0.,dot(ray,uSun));
 float phase=.108+.42*pow(sn,4.)+1.82*pow(sn,25.);
 float fog=1.-exp(-volume.r);
 vec3 ambient=mix(uMist*.55,vec3(.26,.37,.49),.22)*(1.-.55*uDusk);
 vec3 direct=uSunlight*(.59+.41*sn)*phase*uSunPower*.72;
 ${t1}
 color=mix(color,ambient,fog)+volume.g*direct;
 color+=(led*localLights.x+amber*localLights.y)/max(fac,.0001);
 return color;
}
`,Gi=s=>({value:s});function n1(s){return{...s,uBanks:Gi($m()),valleyAmount:Gi(1),zBuffer:Gi(null),viewToWorld:Gi(new ue),frustum:Gi(new Re),clipRange:Gi(new Ot),screenStep:Gi(new Ot),camPos:Gi(V()),shaftMatrix:Gi(new ue),shadowTex:Gi(null),aoSteps:Gi(11),volumeSteps:Gi(19),atmosphere:Gi(null),streetVolume:Gi(null),fogStep:Gi(new Ot)}}function s1(s,t,e,i,n,r){let o=t.projectionMatrix.elements;s.viewToWorld.value.copy(t.matrixWorld),s.frustum.value.set(1/o[0],1/o[5],o[8],o[9]),s.clipRange.value.set(t.near,t.far),s.camPos.value.copy(t.position),s.shadowTex.value=e.shadow.map.texture,s.shaftMatrix.value.copy(e.shadow.matrix),s.zBuffer.value=i.depthTexture,s.screenStep.value.set(1/i.width,1/i.height),s.streetVolume.value=n.textures[1],s.atmosphere.value=n.texture,s.fogStep.value.set(1/n.width,1/n.height),s.aoSteps.value=r===0?6:r===4?16:11,s.volumeSteps.value=r===0?10:r===4?30:20}de();de();Kt();var Nh=class{constructor(t,e,i){let n=Math.min(i?2048:4096,t.capabilities.maxTextureSize);this.r=t,this.u=e,this.source=new _s(-1184,1184,933,-933,1,4490);let r=new ys(n,n,Mn);r.compareFunction=Ga,r.minFilter=Ie,r.magFilter=Ie,r.name="Ridge sunlight",this.map=new pi(n,n,{format:Zn,minFilter:Ai,magFilter:Ai,depthTexture:r}),this.materials=new Map,e.uValleyShadow.value=r,e.uShadowStep.value=1/n}depth(t){let e=t.alphaTest>0?t.map:null,i=(e?.uuid??"-")+"/"+t.alphaTest;if(this.materials.has(i))return this.materials.get(i);let n=new wo({map:e,alphaTest:t.alphaTest,colorWrite:!1,side:Ut});return this.materials.set(i,n),n}bake(t){let e=this.r,i=this.u,n=this.source,r=i.uSun.value;if(this.lastSun?.dot(r)>.999999&&this.map.depthTexture.version)return;let o=V(0,207,0);n.position.copy(o).addScaledVector(r,2200),n.lookAt(o),n.updateMatrixWorld();let a=e.getRenderTarget(),l=e.shadowMap.autoUpdate,c=[],h=[];try{t.traverseVisible(u=>{let d=u.material;if(d){if(!u.isMesh||d.transparent||!d.userData?.surfaceCapture||Array.isArray(d)){c.push(u),u.visible=!1;return}h.push([u,d]),u.material=this.depth(d)}}),e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.map),e.render(t,n),i.uSunClip.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.lastSun=r.clone()}finally{e.setRenderTarget(a),e.shadowMap.autoUpdate=l;for(let u of c)u.visible=!0;for(let[u,d]of h)u.material=d}}};function r1(s){s.uValleyShadow={value:null},s.uSunClip={value:new ue},s.uShadowStep={value:0},s.uShadowOrigin={value:V()}}var o1=`
 uniform highp sampler2DShadow uValleyShadow;
 uniform float uShadowStep;
 uniform mat4 uSunClip;
 uniform vec3 uShadowOrigin;
 float ridgeVisibility(vec3 point,vec3 n){
   float grazing=1.-clamp(dot(n,uSun),0.,1.);
   vec3 p=point+n*(.34+grazing*.66)*uShadowStep*4096.;
   vec3 q=(uSunClip*vec4(p,1.)).xyz*.5+.5;
   float edge=max(abs(q.x-.5),abs(q.y-.5));
   if(edge>=.497)return 1.;
   q.z-=.00013;
   vec3 a=vec3(.82,.38,0.)*uShadowStep;
   vec3 b=vec3(-.38,.82,0.)*uShadowStep;
   float sum=texture(uValleyShadow,q)*2.;
   sum+=texture(uValleyShadow,q+a)+texture(uValleyShadow,q-a);
   sum+=texture(uValleyShadow,q+b)+texture(uValleyShadow,q-b);
   return mix(sum/6.,1.,smoothstep(.451,.498,edge));
 }
`;Kt();var NS="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",zS=`
varying vec2 vUv;
uniform sampler2D heightColor;
uniform sampler2D sourceLight;
uniform sampler2D baseLight;
uniform vec3 sunlight;
uniform vec3 ambient;
uniform vec3 sunDir;
uniform float texel;
uniform int iteration;
float altitude(vec2 p){return texture2D(heightColor,p).a;}
float castSun(float h){
 vec2 delta=normalize(vec2(sunDir.x,-sunDir.z));
 float slope=sunDir.y/length(sunDir.xz);
 float shadow=0.;
 for(int j=1;j<=36;j++){
   float t=float(j);
   float d=2.1+t*1.21+.019*t*t*t;
   vec2 q=vUv+delta*(d/2560.);
   float dy=altitude(q)-(h+.82+d*slope);
   float mask=1.-smoothstep(.468,.499,max(abs(q.x-.5),abs(q.y-.5)));
   shadow=max(shadow,smoothstep(-.65-d*.013,.96+d*.013,dy)*mask);
 }
 return 1.-shadow;
}
void main(){
 vec4 base=texture2D(heightColor,vUv);
 float h=base.a;
 if(iteration==0){
   vec2 ts=vec2(texel,0.);
   vec3 normal=normalize(vec3(altitude(vUv-ts)-altitude(vUv+ts),5120.*texel,altitude(vUv+ts.yx)-altitude(vUv-ts.yx)));
   float sun=castSun(h);
   vec3 L=(ambient*(.77+.23*normal.y)+sunlight*max(0.,dot(normal,sunDir))*sun)*.3183099;
   gl_FragColor=vec4(L*base.rgb,sun);
   return;
 }
 vec3 ei=vec3(0.);
 float blocked=0.;
 vec2 unit=vec2(.9659258,.258819);
 for(int dir=0;dir<12;dir++){
   unit=mat2(.8660254,.5,-.5,.8660254)*unit;
   float prev=0.;
   for(int stepIndex=0;stepIndex<7;stepIndex++){
     float d=2.8*exp2(float(stepIndex)*.902);
     vec2 q=vUv+unit*(d/2560.);
     float dz=max(0.,altitude(q)-h-.49);
     float elevation=dz*inversesqrt(d*d+dz*dz);
     // Integrate the additional visible band in projected solid angle.
     float omega=max(0.,elevation-prev);
     vec3 Li=texture2D(sourceLight,q).rgb;
     ei+=Li*omega;
     blocked+=omega;
     prev=max(elevation,prev);
   }
 }
 ei*=.0833333;blocked*=.0833333;
 if(iteration==1){
   vec3 direct=texture2D(baseLight,vUv).rgb;
   gl_FragColor=vec4(direct*(1.-blocked*.30)+ei*base.rgb,blocked);
 }else{
   gl_FragColor=vec4(ei,blocked);
 }
}`,hn=s=>({value:s});function a1(s){r1(s),s.uBake=hn(0),s.uCacheReady=hn(0),s.uGI=hn(0),s.uFirstBounce=hn(null),s.uIrradiance=hn(null),s.uRelief=hn(null)}var l1=o1+`
 uniform sampler2D uFirstBounce;
 uniform sampler2D uIrradiance;
 uniform sampler2D uRelief;
 uniform float uGI;
 uniform float uCacheReady;
 uniform float uBake;
`,c1=`
 if(uCacheReady>.5){
   vec2 q=vec2(vW.x,-vW.z)/2560.+.5;
   float inBounds=1.-smoothstep(.432,.498,max(abs(q.x-.5),abs(q.y-.5)));
   vec4 field=texture2D(uIrradiance,q);
   float occluded=texture2D(uFirstBounce,q).a;
   float heightDelta=abs(texture2D(uRelief,q).a-vW.y);
   float keep=(1.-smoothstep(3.,22.,heightDelta))*inBounds;
   float solar=mix(1.,mix(.144,1.,occluded),keep);
   float wide=smoothstep(33.,56.,length(vW-uShadowOrigin));
   if(wide>.001&&uShadowStep>0.){
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     float direct=ridgeVisibility(vW,N);
     solar=mix(solar,min(solar,.092+.908*direct),wide);
     reflectedLight.indirectDiffuse*=1.-wide*.12*(1.-direct);
   }
   reflectedLight.directDiffuse*=solar;
   reflectedLight.directSpecular*=solar;
   reflectedLight.indirectDiffuse*=1.-field.w*keep*.685;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*field.rgb*keep*uGI;
 }else if(uShadowStep>0.&&uBake<.5){
   // On low precision targets keep direct ridge shadows without the cache.
   float fade=smoothstep(33.,56.,length(vW-uShadowOrigin));
   if(fade>.001){
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     float sun=mix(1.,.092+.908*ridgeVisibility(vW,N),fade);
     reflectedLight.directDiffuse*=sun;
     reflectedLight.directSpecular*=sun;
   }
 }
`,zh=class{constructor(t,e,i=!1){if(this.r=t,this.u=e,this.active=t.extensions.has("EXT_color_buffer_float"),this.valley=new Nh(t,e,i||!this.active),!this.active)return;let n=this.n=i?768:1280,r=(a,l=!1)=>new pi(a,a,{minFilter:Ie,magFilter:Ie,type:Ni,depthBuffer:l});this.surface=r(i?1280:2048,!0),this.direct=r(n),this.one=r(n),this.two=r(n),this.top=new _s(-1280,1280,1280,-1280,1,2500),this.top.position.set(0,1310,0),this.top.up.set(0,0,-1),this.top.lookAt(0,0,0),this.screen=new Xn,this.eye=new vs,this.uniforms={heightColor:hn(this.surface.texture),sourceLight:hn(null),baseLight:hn(null),texel:hn(1/n),sunlight:hn(tt()),ambient:hn(tt()),sunDir:e.uSun,iteration:hn(0)};let o=new Pe({vertexShader:NS,fragmentShader:zS,uniforms:this.uniforms,depthWrite:!1,depthTest:!1});Ee(this.screen,new Ge(2,2),o,0,0,0,!1).frustumCulled=!1}capture(t){if(this.valley.bake(t),!this.active||this.captured)return;let e=this.r,i=e.shadowMap.autoUpdate,n=e.getRenderTarget(),r=[];t.traverseVisible(o=>{o.material&&!o.material.userData.surfaceCapture&&(o.visible=!1,r.push(o))}),e.shadowMap.autoUpdate=!1,this.u.uBake.value=1,this.u.uGI.value=0;try{e.setRenderTarget(this.surface),e.render(t,this.top),this.captured=!0}finally{for(let o of r)o.visible=!0;e.setRenderTarget(n),e.shadowMap.autoUpdate=i,this.u.uBake.value=0}}bake(t){if(!this.active)return;let e=this.r,i=this.uniforms,n=e.getRenderTarget();i.sunlight.value.copy(t.sun.color).multiplyScalar(t.sun.intensity),i.ambient.value.copy(t.hemi.color).multiplyScalar(t.hemi.intensity);for(let[r,o]of[this.direct,this.one,this.two].entries())i.iteration.value=r,i.sourceLight.value=r===0?null:r===1?this.direct.texture:this.one.texture,i.baseLight.value=r===0?null:this.direct.texture,e.setRenderTarget(o),e.render(this.screen,this.eye);this.u.uFirstBounce.value=this.direct.texture,this.u.uIrradiance.value=this.two.texture,this.u.uRelief.value=this.surface.texture,this.u.uGI.value=1.48,this.u.uCacheReady.value=1,e.setRenderTarget(n)}};var h1=`
 uniform sampler2D uStone;
 uniform sampler2D uStoneN;
 uniform sampler2D uMoss;
 uniform sampler2D uConcrete;
 uniform sampler2D uStucco;
 uniform sampler2D uRock;
 uniform sampler2D uRockN;
 uniform sampler2D uGrass;
 uniform sampler2D uGroundCover;
 uniform sampler2D uGroundCoverN;
 uniform sampler2D uGutter;

 vec3 faceWorld(vec3 p){return normalize(cross(dFdx(p),dFdy(p)));}
 mat3 surfaceFrame(vec3 N,vec3 pos,vec2 coord){
   vec3 dx=dFdx(pos),dy=dFdy(pos);
   vec2 a=dFdx(coord),b=dFdy(coord);
   vec3 side=cross(dy,N),up=cross(N,dx);
   vec3 T=side*a.x+up*b.x;
   vec3 B=side*a.y+up*b.y;
   float l=inversesqrt(max(1.e-15,max(dot(T,T),dot(B,B))));
   return mat3(T*l,B*l,N);
 }
 vec2 wallUv(vec3 p){
   vec3 n=abs(faceWorld(p));
   if(n.y>max(n.x,n.z))return p.xz;
   return vec2(n.x>n.z?p.z:p.x,p.y);
 }
 vec3 blendAxes(sampler2D sheet,vec3 p,vec3 n){
   vec3 wt=n*n;wt*=wt;wt/=max(.0001,dot(wt,vec3(1.)));
   return texture2D(sheet,p.zy).rgb*wt.x+texture2D(sheet,p.xz).rgb*wt.y+texture2D(sheet,p.xy).rgb*wt.z;
 }
`,u1=`
vec3 shape=normalize(vWN);
float zEye=length(cameraPosition-vW);
vec2 catchment=vW.xz+vW.y*vec2(.318,-.163);
vec4 moisture=texture2D(uNoise,catchment*.00112);
vec4 drift=texture2D(uNoise,vec2(vW.x-.8*vW.z,vW.y+.14*vW.x)*.0057);
vec4 rind=texture2D(uNoise,catchment*.0345+drift.ra*.042);
vec4 grass=texture2D(uNoise,vec2(dot(vW.xz,vec2(.7,.9)),vW.y-dot(vW.xz,vec2(.19,.22)))*.118);
vec3 stoneUv=vW*vec3(.128,.155,.125)+.072*(rind.arg-.5);
vec3 flake=blendAxes(uRock,stoneUv,shape);
vec3 deepRock=blendAxes(uRock,vW*vec3(.061,.051,.073)+.155*drift.rag,shape);
float weather=mix(moisture.g,drift.r,.54);
float grit=rind.r-.5;
vec3 outcrop=mix(flake*vec3(1.07,1.24,1.48),deepRock*vec3(1.29,1.18,1.03),smoothstep(.36,.634,weather));
float clefts=smoothstep(.17,.47,rind.a*.61+drift.a*.39);
float grey=dot(outcrop,vec3(.245,.678,.077));
vec3 shale=mix(outcrop,vec3(.85,.98,1.03)*grey,.59);
float ferric=smoothstep(.49,.731,drift.a+.35*grit);
shale*=mix(vec3(.71,.83,.93),vec3(.984,.949,.89),ferric);
shale*=.48+clefts*.39+.44*drift.a+.22*grass.r;
vec3 turf=blendAxes(uGrass,vW*.103+moisture.arg*.18,shape);
float leaf=clamp(5.58*dot(turf,vec3(.19,.58,.155)),.41,1.41);
float lush=smoothstep(.393,.72,drift.r*.48+rind.r*.52+.24*(grass.r-.5));
vec3 lichen=diffuseColor.rgb*mix(vec3(.56,.682,.86),vec3(1.089,1.011,.89),lush);
lichen*=mix(vec3(1.),vec3(1.23,1.16,.81),vStone.y*.73);
// A high frequency scan of broadleaf ground cover, ferns and shaded
// gravel, projected on the banks and in the pockets between rock faces.
vec3 coverCoord=vW*vec3(.159,.171,.164)+.123*(drift.arg-.5)+.46*moisture.raa;
vec3 broadleaf=blendAxes(uGroundCover,coverCoord,shape);
vec3 leafTone=clamp(broadleaf*vec3(4.58,4.52,8.95),vec3(.061),vec3(2.31));
float under=texture2D(uNoise,vec2(vW.x-.72*vW.z,vW.y+.46*vW.z)*.013).r;
float roadside=1.-smoothstep(56.,138.,zEye);
vec3 gravelAlbedo=vec3(0.);
if(roadside>.001){
  vec3 dryBed=blendAxes(uGutter,vW*.264+drift.rga*.13,shape);
  float wear=smoothstep(.42,.69,.29*grass.a+.35*rind.r+.36*drift.g+.163*(leaf-.75));
  gravelAlbedo=dryBed*vec3(1.16,1.23,1.19)*wear;
  lichen=mix(lichen,lichen*leafTone,roadside*.92);
  float bank=smoothstep(.254,.796,vStone.x);
  lichen=mix(lichen,gravelAlbedo,roadside*(.554+.285*bank)*wear);
  lichen*=mix(vec3(1.),vec3(.72,.81,.89),roadside*(1.-.54*vStone.y));
}
lichen*=mix(vec3(1.),leafTone,(1.-roadside)*.86);
float lightShift=.753*(grass.a-.5)+.412*(rind.g-.5)+.15*(grass.b-.5);
lichen*=max(.16,.64+leaf*.36+.87*grit+.9*(moisture.r-.5)+lightShift+.348*(under-.5));
float face=vStone.x+.38*(drift.a-.5)+.56*grit+.28*(grass.r-.5);
float rootCover=smoothstep(.271,.633,moisture.a*.26+under*.42+drift.r*.32);
float cut=smoothstep(.67,.972,face-.264*vStone.y-.393*rootCover-.285*(drift.g-.5));
float wet=clamp(.24+.4*uRain+.37*weather+.24*drift.g,0.,1.);
vec3 rockN=texture2D(uRockN,vec2(vW.x*.087-vW.z*.138,vW.y*.143+vW.z*.026)+.058*drift.ar).rgb*2.-1.;
vec3 moss=mix(lichen*.78,shale*(1.-wet*.21),smoothstep(.44,.96,face));
diffuseColor.rgb=max(vec3(.0018),mix(lichen,moss,cut));
`,f1=`
 vec3 rockPerturbation=vec3(rockN.r,rockN.g,rockN.r*.61);
 vec3 leafNorm=texture2D(uGroundCoverN,coverCoord.xz).rgb*2.-1.;
 vec3 frond=vec3(leafNorm.r,leafNorm.b-.745,leafNorm.g)*(.973*roadside+.222);
 rockPerturbation=mix(frond,rockPerturbation,cut);
 float strength=(.41+.49*cut)*(1.-.64*smoothstep(18.,184.,zEye));
 normal=normalize(normal+mat3(viewMatrix)*rockPerturbation*strength);
`,d1=`
vec3 cragAxis=faceWorld(vW);
vec2 direction=vec2(dot(vW.xz,vec2(.714,-.703)),vW.y+.17*vW.x+.183*vW.z);
vec4 breaking=texture2D(uNoise,direction*vec2(.0134,.0178));
vec4 crystal=texture2D(uNoise,direction*.0931+breaking.ra*.052);
vec4 longWave=texture2D(uNoise,vW.xz*.0043+vW.y*.0017);
vec3 rockCoord=vec3(vW.x,vW.y+vW.x*.176+vW.z*.188,vW.z)*vec3(.136,.182,.121);
rockCoord+=.087*(breaking.ara-.5);
vec3 roughRock=blendAxes(uRock,rockCoord,cragAxis);
vec3 fractured=blendAxes(uRock,vW*vec3(.239,.352,.252),cragAxis);
vec3 body=mix(roughRock,fractured,.06+.58*smoothstep(.27,.654,breaking.r));
vec4 grit=texture2D(uNoise,vec2(vW.x+vW.z*.674,vW.y)*vec2(.092,.018));
float metal=smoothstep(.36,.67,.6*longWave.r+.51*breaking.a);
float waterRock=clamp(.24+.36*uRain+.46*grit.r-.28*cragAxis.y,0.,1.);
float coat=smoothstep(.55,.73,.36*crystal.r+.57*breaking.r+.158*grit.a+.125*cragAxis.y);
vec3 shadowMoss=texture2D(uGroundCover,wallUv(vW)*.121+breaking.ra*.13).rgb;
vec3 stone=body*mix(vec3(.828,1.02,1.18),vec3(1.034,.98,.92),metal);
float split=abs(sin(direction.y*2.71+2.4*breaking.a+.482*crystal.a-.27*longWave.g));
float narrow=max(.053,min(.86,.38*fwidth(split)));
float joint=(1.-smoothstep(.0,narrow+.06,split))*(1.-smoothstep(.17,.79,fwidth(split)));
stone*=1.-joint*.72*smoothstep(.29,.62,breaking.g);
float grain=clamp(.72+1.02*(crystal.g-.5)+.58*breaking.a+.38*(grit.a-.5),.28,1.46);
diffuseColor.rgb*=mix(stone,shadowMoss*vec3(.64,.933,.724),.73*coat)*grain*(1.-waterRock*.31);
`,p1=`
 vec3 fissure=texture2D(uRockN,wallUv(vW)*vec2(.139,.181)+breaking.ra*.048).xyz*2.-1.;
 float fadeN=1.-smoothstep(42.,191.,length(cameraPosition-vW));
 vec3 weathered=surfaceFrame(cragAxis,vW,wallUv(vW))*vec3(fissure.xy,0.);
 normal=normalize(normal+(mat3(viewMatrix)*weathered)*(.26+.93*fadeN));
`,m1=`
 vec3 eyeRock=normalize(cameraPosition-vW);
 vec3 nRock=normalize(normal*mat3(viewMatrix));
 vec3 spec=reflect(-eyeRock,nRock);
 float rockShape=1.-max(0.,dot(eyeRock,nRock));
 float rockLit=smoothstep(.008,.47,reflectedLight.directDiffuse.g/max(.001,diffuseColor.g));
 float shine=pow(max(0.,dot(spec,uSun)),43.);
 vec3 sheen=skyTint(spec)*(.022+.18*pow(rockShape,4.))*.29*smoothstep(-.05,.88,spec.y);
 outgoingLight+=waterRock*waterRock*(1.-.84*coat)*(sheen*(1.-.81*uDusk)+uSunlight*shine*rockLit*.174);
`,Fh=`
vec2 masonryUv=vStone;
float wetFoot=1.-smoothstep(.95,2.1,masonryUv.y);
#ifdef RETAINING
 float wallTop=vRoadX.y;
 float wallHeight=masonryUv.y-1.;
 float underRim=wallTop-wallHeight;
 float lane=vRoadX.z;
 masonryUv.x+=lane*127.81;
#endif
vec4 wallNoise=texture2D(uNoise,masonryUv*vec2(.0194,.048));
vec4 grit=texture2D(uNoise,masonryUv*vec2(.183,.021));
vec4 strata=texture2D(uNoise,masonryUv*vec2(.0053,.0135));
vec4 lime=texture2D(uNoise,masonryUv*vec2(.56,.18));
// The stone faces are scanned in two different courses. A wide mask
// chooses patches of masonry. Gradual warp varies the bond across a bend.
vec2 blockCoord=masonryUv/2.68+.043*(wallNoise.ra-.5);
vec2 inset=vec2(-.758,1.056)*blockCoord+strata.rr*.178;
float older=smoothstep(.415,.546,.74*strata.r+.18*wallNoise.r+.08*wallNoise.a);
vec3 rockTexture=mix(texture2D(uStone,blockCoord).rgb,texture2D(uStone,inset).rgb,older);
vec3 stoneData1=texture2D(uStoneN,blockCoord).rgb;
vec3 stoneData2=texture2D(uStoneN,inset).rgb;
stoneData2.r=1.-stoneData2.r;
vec3 stoneData=mix(stoneData1,stoneData2,older);
vec3 moss=texture2D(uMoss,inset*vec2(1.3,1.12)).rgb;
float mossMask=smoothstep(.52,.631,wallNoise.r+.22*(grit.r-.5)+.34*(lime.a-.5)+.07*wetFoot);
float runoff=smoothstep(.46,.74,.39*grit.r+.42*wallNoise.r+.13*grit.a+.06*lime.r);
float deposit=smoothstep(.56,.67,grit.a*.41+strata.r*.36+lime.r*.23);
float seam=0.,stain=0.,underCap=0.;
#ifdef RETAINING
 // Pipe outlets are positioned at the same stagger as the damp streaks.
 float line=mod(vStone.x-lane*.9375,4.)-2.;
 float fromPipe=1.31-wallHeight;
 float below=smoothstep(-.03,.13,fromPipe);
 float drift=.067*(wallNoise.g-.5)+.048*(grit.r-.48);
 float distPipe=abs(line+drift*fromPipe+(.072+below*.22)*(lime.r-.5));
 float runoffWidth=.102+max(0.,fromPipe)*.142;
 float trail=1.-smoothstep(runoffWidth*.35,runoffWidth,distPipe);
 float halo=1.-smoothstep(.069,.276,length(vec2(line,fromPipe)));
 stain=max(halo,trail*below*(.37+grit.a*.83));
 float joint=abs(mod(vStone.x+.014*(lime.a-.5)+6.,12.)-6.);
 seam=(1.-smoothstep(.002,.026+fwidth(joint),joint))*(1.-smoothstep(.024,.16,fwidth(joint)));
 underCap=(1.-smoothstep(.16,.59,underRim+.12*(wallNoise.a-.5)));
 mossMask=max(mossMask,smoothstep(.41,.68,grit.r)*underCap);
#endif
#ifdef FIELD_WALL
  // Soil at the top of a cultivated retaining wall spills over in irregular
  // patches. Water darkens the joints, particularly beside the lower bank.
  vec4 growth=texture2D(uNoise,(vW.xz+vW.y*vec2(.57,-.42))*.024);
  float age=.36*growth.a+.28*grit.g+.36*growth.r;
  float verdant=smoothstep(.39,.682,age+.179*(wallNoise.r-.5)+wetFoot*.068);
  mossMask=max(mossMask,verdant);
#endif
vec3 stoneTone=rockTexture*vec3(.96,1.0,1.06)*(.32+.72*stoneData.z);
stoneTone=mix(stoneTone,vec3(.73,1.24,.66)*moss,mossMask*.92);
stoneTone=mix(stoneTone,vec3(.095,.146,.061),smoothstep(.62,.85,.57*grit.r+.25*lime.g+.18*strata.a)*mossMask*.51);
stoneTone*=.72+strata.a*.5+.47*(wallNoise.g-.5)+.25*(lime.g-.5);
stoneTone+=vec3(.083,.079,.062)*deposit*(1.-.7*mossMask);
float wallWater=clamp(.19*wetFoot+.79*runoff+.81*stain+.24*uRain,0.,1.);
stoneTone*=1.-.48*wallWater;
stoneTone*=(1.-.41*wetFoot)*(1.-.75*seam)*(1.-.65*underCap);
#ifdef FIELD_WALL
 vec3 turf=texture2D(uGroundCover,masonryUv*.23+growth.ar*.27).rgb;
 float green=smoothstep(.417,.736,age+.16*(lime.g-.5));
 stoneTone=mix(stoneTone*vec3(.67,.81,.89),turf*vec3(.44,.75,.54),.89*green);
 stoneTone*=.42+.73*growth.g+.28*(wallNoise.a-.5);
#endif
#ifdef RETAINING
 diffuseColor.rgb=stoneTone;
#else
 diffuseColor.rgb=stoneTone*(.89+.65*diffuseColor.rgb);
#endif
`,g1=`
 vec2 gritNormal=stoneData.xy*2.-1.;
 normal=normalize(mat3(viewMatrix)*surfaceFrame(faceWorld(vW),vW,blockCoord)*normalize(vec3(gritNormal*1.18,1.)));
`,v1=`
 vec3 eyeRock=normalize(cameraPosition-vW);
 vec3 nRock=normalize(normal*mat3(viewMatrix));
 vec3 rockRay=reflect(-eyeRock,nRock);
 float wetAngle=1.-abs(dot(eyeRock,nRock));
 float sheen=.026+.37*pow(max(0.,wetAngle),4.7);
 float specRock=max(0.,dot(rockRay,uSun));
 float selfShade=smoothstep(.03,.89,reflectedLight.directDiffuse.g/max(.0001,diffuseColor.g));
 float rockFlash=(.12*pow(specRock,29.)+.54*pow(specRock,127.))*selfShade;
 float shiny=wallWater*wallWater*(1.-.91*mossMask)*(1.-underCap)*(.36+lime.a*.88);
 float skySpace=.07+.48*smoothstep(-.08,.62,rockRay.y);
 outgoingLight+=shiny*(skySpace*skyTint(rockRay)*sheen*(1.-.84*uDusk)+uSunlight*rockFlash*uSunPower*.54);
`,x1=`
 vec2 track=vW.xz*.26;
 vec4 grit=texture2D(uNoise,track*.18);
 vec3 slab=texture2D(uConcrete,track).rgb;
 diffuseColor.rgb*=(.43+grit.a)*(.37+slab*vec3(3.34,3.47,3.68));
`,y1=`
 vec2 parcel=vW.xz+vec2(.016,.017)*vW.y;
 vec4 grassNoise=texture2D(uNoise,parcel*.088);
 vec4 cropShift=texture2D(uNoise,parcel*.008);
 vec3 blade=texture2D(uGroundCover,parcel*.111+cropShift.rr*.16).rgb;
 float strands=clamp(dot(blade,vec3(1.51,3.06,.43)),.19,1.43);
 vec3 dry=vec3(1.08,1.04,.82),cool=vec3(.64,.87,.96);
 diffuseColor.rgb*=mix(cool,dry,smoothstep(.23,.683,cropShift.r+.19*(grassNoise.g-.5)))*max(.32,.49+.72*strands+.73*(grassNoise.r-.5));
`,_1=`
 vec2 st=wallUv(vW);
 vec3 face=texture2D(uConcrete,st*.254).rgb;
 vec3 cement=texture2D(uStucco,st*vec2(.42,.56)).rgb;
 vec4 seep=texture2D(uNoise,st*vec2(.081,.0063));
 vec4 lichen=texture2D(uNoise,st*vec2(.015,.041));
 float variability=.61+.36*seep.a+.39*lichen.r;
 float stain=smoothstep(.43,.71,.74*seep.r+.26*lichen.a);
 float micro=dot(cement,vec3(.31,.60,.09))*3.97;
 vec3 castCement=diffuseColor.rgb*(face*vec3(3.37,3.76,4.31)+.08)*(.49+.52*micro);
 diffuseColor.rgb=castCement*variability*mix(vec3(1.),vec3(.55,.58,.50),stain*.86);
`,b1=`
 vec2 st=wallUv(vW);
 vec4 noiseBrick=texture2D(uNoise,st*vec2(.073,.018));
 vec4 stains=texture2D(uNoise,st*vec2(.015,.021));
 vec3 coat=texture2D(uStucco,st*.26+noiseBrick.r*.033).rgb;
 float wornPatch=smoothstep(.51,.69,stains.r*.56+noiseBrick.a*.44);
 float roughness=dot(coat,vec3(.33,.56,.11))*4.25;
 float textureGain=mix(1.,.48+.55*roughness,.54+.38*wornPatch);
 float mildew=.88+.21*noiseBrick.g-.31*wornPatch;
 vec3 face=faceWorld(vW);
 float toe=(1.-smoothstep(.19,2.05,vStone.y+.43*(noiseBrick.a-.5)))*(1.-abs(face.y));
 vec3 stained=mix(vec3(1.),vec3(.47,.51,.425),toe*(.66+.51*stains.r));
 diffuseColor.rgb*=textureGain*mildew*vec3(.94,.955,.967)*stained;
`,w1=`
 vec2 st=wallUv(vW);
 vec4 zinc=texture2D(uNoise,st*vec2(.07,.16));
 vec4 oil=texture2D(uNoise,st*vec2(.151,.018));
 float rust=smoothstep(.62,.78,zinc.r*.46+oil.a*.31+oil.r*.23);
 diffuseColor.rgb*=.39+.21*zinc.g+.24*oil.a+.16*zinc.b;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.26,.15),rust);
`,S1=`
 vec3 nv=normalize(normal*mat3(viewMatrix));
 vec3 rr=reflect(normalize(vW-cameraPosition),nv);
 float reflected=max(0.,dot(rr,uSun));
 float fresnel=pow(1.-abs(dot(nv,normalize(vW-cameraPosition))),3.);
 vec3 horizon=mix(vec3(.026,.029,.019),skyTint(rr),smoothstep(-.15,.4,rr.y));
 outgoingLight+=horizon*(.032+.19*fresnel)*(.6+.6*zinc.r);
 outgoingLight+=uSunlight*(pow(reflected,56.)*.65+pow(reflected,430.)*1.77)*(.53+.69*zinc.g)*(1.-uRain*.85);
`,M1=`
 vec3 windowN=normalize(normal*mat3(viewMatrix));
 vec3 windowR=reflect(normalize(vW-cameraPosition),windowN);
 vec3 windowSky=skyTint(windowR);
 float glassFres=pow(1.-abs(dot(windowN,normalize(vW-cameraPosition))),4.);
 vec2 glazing=wallUv(vW);
 float blind=.7+.22*step(.5,fract(glazing.y*9.4));
 vec2 aperture=abs(vStone-.5);
 vec2 da=max(fwidth(vStone)*.6,vec2(.003));
 float sash=1.-smoothstep(.017-da.x,.017+da.x,aperture.x);
 float crossbar=1.-smoothstep(.014-da.y,.014+da.y,abs(vStone.y-.72));
 float casing=max(smoothstep(.458-da.x,.458+da.x,aperture.x),smoothstep(.459-da.y,.459+da.y,aperture.y));
 float frame=max(casing,max(sash,crossbar))*(1.-smoothstep(.075,.42,da.x));
 float shade=.85+.15*smoothstep(.014,.29,vStone.y);
 float slat=texture2D(uNoise,vW.xy*.116+vW.z*.07).r;
 float drape=smoothstep(.16,.52,aperture.x+.37*(slat-.41));
 float lit=smoothstep(.06,.13,diffuseColor.r);
 outgoingLight+=windowSky*(.073+.26*glassFres)*(.18+smoothstep(.015,.45,windowR.y)*.85)*(1.-uDusk*.76);
 outgoingLight+=vec3(2.76,1.15,.33)*max(uDusk*.83,uRain*.28)*lit*blind;
 outgoingLight=mix(outgoingLight*shade,vec3(.14,.10,.063)*(.39+slat),drape*.61);
 outgoingLight=mix(outgoingLight,vec3(.162,.146,.123)*(.34+.79*slat)*(1.-uDusk*.71),frame*.78);
`;var T1=`
uniform sampler2D uSkyMap;
uniform sampler2D uStormMap;
uniform float uShower;
uniform vec4 uSkyFrame;
varying vec3 ray;
void main(){
 vec3 d=normalize(ray);
 float sn=max(0.,dot(d,uSun));
 float az=atan(d.z,d.x)-atan(uSun.z,uSun.x);
 float pitch=asin(clamp(d.y,-1.,1.));
 float elev=max(.005,asin(uSun.y));
 float altitude=mix(pitch*uSkyFrame.y/elev,uSkyFrame.y+(pitch-elev)*(1.570796-uSkyFrame.y)/(1.570796-elev),step(elev,pitch));
 vec2 uv=vec2(uSkyFrame.x+az*.15915494,clamp(altitude*.6366198,.0001,.9999));
 float lod=clamp(log2(max(1.,length(fwidth(d))*280.)),0.,3.);
 vec3 radiance=(exp2(textureLod(uSkyMap,uv,lod).rgb*8.5)-1.)*.125*uSkyFrame.z;
 vec3 cool=vec3(.71,.87,1.08);
 vec3 lit=mix(cool,vec3(1.74,1.11,.55),pow(sn,3.7)*uSkyFrame.w);
 vec3 cloud=max(vec3(.003),radiance*lit);
 vec3 c=mix(skyTint(d)*.6,cloud,.94);
 if(uNight>.5){
   c*=vec3(.43,.61,1.21);
   c+=vec3(.004,.008,.016)+.049*uSunlight*pow(sn,15.);
 }else if(uDusk>.4){
   c*=vec3(.61,.75,1.4);
   c+=uHorizon*pow(sn,5.)*1.06;
 }
 if(uShower>.01){
   vec2 humid=vec2(uv.x-.14+uClock*.00039,clamp(uv.y*1.31+.059,0.,1.));
   vec3 grey=(exp2(textureLod(uStormMap,humid,lod).rgb*8.5)-1.)*.125;
   float edge=grey.g*.25+.16*textureLod(uNoise,humid*1.98,1.).r;
   float cover=smoothstep(.164,.42,pitch+.052*(edge-.55))*(1.-.78*pow(sn,85.));
   vec3 bank=pow(max(grey,vec3(.013)),vec3(1.53))*vec3(.021,.027,.046);
   bank+=vec3(.018,.023,.035)+(.16*pow(sn,12.)+.48*pow(sn,45.))*uSunlight;
   c=mix(c,bank,.927*cover);
 }
 float sun=.36*pow(sn,33.)+1.05*pow(sn,265.)+3.97*pow(sn,1690.);
 float disc=smoothstep(.999952,.99997,sn)*21.;
 c+=uSunlight*(sun*(1.-.7*uNight)+disc*(1.+uNight*.8))*(1.-uRain*.984);
 vec3 low=mix(uMist,uHorizon,.49)+uSunlight*pow(sn,6.)*.73;
 c=mix(low,c,smoothstep(-.026,.137,d.y));
 gl_FragColor=vec4(min(c,vec3(34.)),1.);
}
`;de();Kt();function A1(){let t=new Uint8Array(4194304),e=Zt(68054);for(let n=0;n<t.length;n+=4)t[n]=t[n+1]=128;for(let n=0;n<8400;n++){let r=e()*1024,o=e()*1024,a=.87+Math.pow(e(),4.7)*5.28,l=a*(.77+.32*e()),c=a*(.89+.56*e()),h=e()*kt;for(let u=Math.floor(r-l-2);u<=r+l+2;u++)for(let d=Math.floor(o-c-2);d<=o+c+2;d++){let f=((d+1024)%1024*1024+(u+1024)%1024)*4,p=(u-r)/l,v=(d-o)/c,g=Math.atan2(p,v),m=Math.sqrt(p*p+v*v)*(1+.073*Z(3*g+h)+.042*ft(6*g-h));if(m>1.12)continue;let x=1-rt(.814,1.105,m);t[f+2]>x*255||(t[f]=se(128+116*lt(p,-1,1)*x),t[f+1]=se(128+116*lt(v,-1,1)*x),t[f+2]=se(x*255),t[f+3]=se(255*rt(.47,.93,m)*x))}}let i=new bn(t,1024,1024,ji);return i.minFilter=gi,i.magFilter=Ie,i.generateMipmaps=!0,i.wrapS=i.wrapT=Ui,i.anisotropy=4,i.needsUpdate=!0,i}var E1=["paint","windscreen","carbon","satin"],C1=`
uniform sampler2D uDrops;
uniform highp samplerCube uStreetCube;
uniform float uCapture;
varying vec3 vLocal;
varying vec3 vAxis;
vec2 paintUV(vec3 p,vec3 n){
 vec3 a=abs(n);
 return a.y>=max(a.x,a.z)?p.xz:a.x>a.z?p.zy:p.xy;
}
`,R1=`
 vec2 anchor=paintUV(vLocal,vAxis);
 vec4 meniscus=texture2D(uDrops,anchor*1.406+.31);
 float droplet=smoothstep(.041,.75,meniscus.b);
 vec2 microSlope=meniscus.rg*2.-1.00392;
 float flake=texture2D(uNoise,anchor*1.22).b;
 diffuseColor.rgb*=1.+(flake-.5)*.16;
`,I1=`
 vec2 braid=vec2(anchor.x+anchor.y,anchor.x-anchor.y)*1050.;
 float weaveMask=1.-smoothstep(1.6,7.3,length(fwidth(braid)));
 float thread=(sin(braid.x)+cos(braid.y)+.47*sin(5.*braid.y));
 diffuseColor.rgb*=1.+.28*weaveMask*thread;
`;function P1(s){let t={paint:[.094,1.11,.4],windscreen:[.209,.64,.74],carbon:[.035,2.27,.29],satin:[.083,1.65,.48]}[s];return`
 if(uCapture<.5){
   vec3 V=normalize(vW-cameraPosition);
   vec3 N=normalize(normal*mat3(viewMatrix));
   vec3 T=normalize(abs(N.y)>.97?cross(N,vec3(0,0,1)):cross(N,vec3(0,1,0)));
   vec3 B=cross(N,T);
   float ndv=max(dot(N,-V),0.);
   float edge=pow(1.-ndv,4.);
   float coat=${t[0]}+edge*${t[2]};
   float glaze=texture2D(uNoise,anchor*.072).g-.5;
   vec3 slick=normalize(N+(T*glaze+B*(flake-.5))*.023);
   vec3 r=reflect(V,slick);
   vec3 envSpec=textureLod(uStreetCube,r,${t[1]}+glaze*.8).rgb;
   vec3 bead=normalize(slick+.85*(microSlope.x*T+microSlope.y*B));
   vec3 ray=reflect(V,bead);
   vec3 flash=textureLod(uStreetCube,ray,.62).rgb;
   envSpec=mix(envSpec,min(flash,vec3(5.2)),droplet*.9);
   float sunSpot=pow(max(0.,dot(ray,uSun)),115.)*droplet;
   float occl=smoothstep(.09,.46,vLocal.y);
   outgoingLight=mix(outgoingLight,min(envSpec,vec3(7.6)),min(.97,coat+.23*droplet)*(.33+.67*occl));
   outgoingLight+=uSunlight*sunSpot*uSunPower*.42;
   outgoingLight*=1.-meniscus.a*.24;
 }
`}var yd=`
uniform sampler2D uSidewall;
varying vec3 vLocal;
varying vec3 vAxis;
`,D1=`
 float diam=length(vLocal.yz);
 float run=atan(vLocal.y,vLocal.z)*.159154943;
 float width=vLocal.x;
 float longitudinal=abs(fract((width+.009)*20.)-.5);
 float grooved=(1.-smoothstep(.05,.114,longitudinal))*step(abs(width),.095);
 float slit=abs(fract(run*62.-abs(width)*11.)-.5);
 float carve=1.-smoothstep(.034,.143,slit);
 carve*=smoothstep(.019,.072,abs(width));
 float rim=1.-smoothstep(.055,.12,abs(fract(run*99.)-.5));
 float grip=mix(.21*rim,max(grooved,carve),smoothstep(.351,.365,diam));
 float raised=texture2D(uSidewall,vec2(run+.5,(diam-.285)*15.68)).r*step(.119,width);
 float mottled=texture2D(uNoise,vec2(width,run*2.)*.934).g;
 diffuseColor.rgb*=(.64+.65*mottled)*(1.-grip*.78);
`,L1=`
 outgoingLight*=1.-grip*.62;
 outgoingLight=outgoingLight*(1.+.67*raised)+vec3(.063,.066,.07)*raised;
 outgoingLight+=vec3(.011,.012,.015)*(1.-grip)*mottled*smoothstep(.24,.37,diam);
`,U1=`
uniform sampler2D uVinyl;
uniform float uStriped;
uniform float uTeam;
`,k1=`
 float positionX=abs(vLocal.x);
 float sideMask=smoothstep(.667,.723,positionX)*(1.-smoothstep(.86,.982,vLocal.y))*smoothstep(.114,.154,vLocal.y);
 vec2 panel=vec2(.5+vLocal.z/5.12,vLocal.y/2.56);
 if(vLocal.x>0.)panel.x=1.-panel.x;
 else panel.y+=.5;
 vec4 wrapPaint=texture2D(uVinyl,panel);
 float label=uTeam*sideMask*wrapPaint.a;
 float brightness=dot(diffuseColor.rgb,vec3(.32,.54,.14));
 float white=1.-smoothstep(.042,.088,brightness);
 vec3 primary=mix(vec3(.004,.006,.012),vec3(.935,.884,.748),white);
 vec3 trimPaint=mix(vec3(.91,.903,.76),vec3(.64,.292,.033),white);
 float w=max(.001,fwidth(positionX));
 float bar=smoothstep(.021-w,.021+w,positionX)-smoothstep(.178-w,.178+w,positionX);
 float trim=smoothstep(.19-w,.19+w,positionX)-smoothstep(.203-w,.203+w,positionX);
 float across=smoothstep(.446,.493,vLocal.y)*uStriped;
 diffuseColor.rgb=mix(diffuseColor.rgb,primary,across*bar);
 diffuseColor.rgb=mix(diffuseColor.rgb,trimPaint,across*trim);
 diffuseColor.rgb=mix(diffuseColor.rgb,wrapPaint.rgb,label);
`;de();Bh();Kt();var Oh=128,Vh=8192,Xa=null;function bd(){if(Xa)return Xa;Xa=new Uint8Array(Oh*Vh);for(let s=0,t=0;s<Vh;s++){let e=(s+.5)*.25,i=ae(3.1,e*.125),n=ae(41.2,e*.25);for(let r=0;r<Oh;r++){let o=(r+.5)/8-8,a=1-rt(.08,.55,W(W(W(o)-2.42)-.89)),l=rt(4.35,5.95,W(o)),c=ae(o*.64+2.7,e*.25+9.6)*.194+ae(o*1.25,e*.5)*.097+ae(o*2.4,e+38)*.069+ae(o*4.5,e*2)*.038,h=ae(o*2.8+.11*n,e*.125)*.076+ae(o*7.65,e*.375)*.031,u=.42+i*.124+.079*n+c+h+.058*a+.154*l;Xa[t++]=Math.round(255*lt(u))}}return Xa}function FS(s,t,e=1){let i=bd(),n=lt(t*8+63.5,0,126.999),r=s*4-.5,o=wt(n),a=wt(r),l=(a&8191)*128+o,c=(a+1&8191)*128+o,h=it(it(i[l],i[l+1],n-o),it(i[c],i[c+1],n-o),r-a)/255;return rt(.455,.76,h+(e-1)*.29)}var BS=()=>[-1,1].flatMap(s=>[0,1].map(t=>({side:s,i:t,lateral:s*(t?.928:.877),forward:t?-1.38:1.428,x:0,s:0,water:0})));function Ya(s,t){let e=s.patches||(s.patches=BS()),i=ln(s.d,s.dir),n=Z(s.angle),r=ft(s.angle),o=s.p.k,a=0,l=0;for(let c of e){let h=s.x+c.lateral*r+c.forward*n,u=(c.forward*r-c.lateral*n)/(1-lt(o*h,-.23,.23));c.s=i+u*s.dir,c.x=(h-.5*o*u*u)*s.dir,c.water=FS(c.s,c.x,t),a+=c.water,l+=c.water*c.side}s.water=a*.25,s.waterSide=l*.5}var Sd,Md,Td,Ad,Ii={};function Ed(s,t,e,i=!0){let n=new bn(s,t,e,Zn,ci);return n.minFilter=i?gi:Ie,n.magFilter=Ie,n.generateMipmaps=i,n.wrapS=Wn,n.wrapT=Ui,n.needsUpdate=!0,n}function qS(s,t){let e=s.image,i=e.width,n=e.height,o=["monsoon","morning","rain","dusk"].includes(t)?2048:/^leaves/.test(t)?1782:/^tree/.test(t)?1008:["roadColor","roadNormal","fineNormal"].includes(t)?1024:768;if(i<=o)return;let a=document.createElement("canvas");a.width=o,a.height=Math.round(n*o/i);let l=a.getContext("2d");l&&(l.imageSmoothingQuality="high",l.drawImage(e,0,0,a.width,a.height),s.image=a,s.needsUpdate=!0)}async function fv(s=!1){let[{surfaces:t},e,i]=await Promise.all([Promise.resolve().then(()=>(_g(),yg)),Promise.resolve().then(()=>(sv(),nv)),Promise.resolve().then(()=>(uv(),hv))]),n=i.readRelief(),{plants:r}=e;Md=e.species;let o=new Pa,a=Object.entries({...t,...r}).map(async([l,[c,h]])=>{let u;for(let d=0;!u;d++)try{u=await o.loadAsync(c)}catch{if(d>2)throw new Error("Could not load "+c);await new Promise(p=>setTimeout(p,600*(d+1)))}_d(c),s&&qS(u,l),u.name=l,u.colorSpace=h?Ti:on,u.wrapS=Ui,["monsoon","morning","rain","dusk"].includes(l)||(u.wrapT=Ui),u.anisotropy=["roadColor","roadNormal","fineNormal","gutter"].includes(l)?s?8:12:s?2:4,Ii[l]=u});Ii.water=Ed(bd(),Oh,Vh),Ii.water.anisotropy=8,[Td,Sd,Ad]=await Promise.all([n,Lr(e.rawGeometry),Lr(e.branches),...a])}var dv=`
uniform vec3 uFocus;
float blurDisk(float z){
 return clamp((z-uFocus.x)/max(.34,z)*uFocus.y,-.045,.037);
}
vec3 portrait(vec2 uv,vec3 c,float angle){
 float z0=metres(uv);
 float focal=abs(blurDisk(z0));
 float reach=max(focal,.0041);
 vec2 span=vec2(screenStep.x/screenStep.y,1.)*reach;
 vec3 total=c;
 float weight=1.;
 vec2 dir=vec2(cos(angle),sin(angle));
 for(int i=0;i<38;i++){
  float x=sqrt((float(i)+.61)/38.);
  vec2 coord=uv+dir*x*span;
  float z=metres(coord);
  float blur=abs(blurDisk(z));
  float cover=1.-smoothstep(blur,blur+.0032,x*reach);
  if(z>z0+1.)cover*=smoothstep(.00017,.0061,focal);
  vec3 s=texture2D(src,coord).rgb;
  float w=cover*(.67+.5*clamp(max(s.r,max(s.g,s.b)),0.,2.));
  total+=s*w;weight+=w;
  dir=mat2(-.737368,.67549,-.67549,-.737368)*dir;
 }
 return total/weight;
}
`;var pv=`
uniform sampler2D uDrops;
uniform sampler2D uNoise;
uniform sampler2D uSpatter;
uniform float uSeat;
uniform mat3 uGlassRay;
uniform vec3 uGlassOrigin;
void lens(inout vec3 image,vec2 uv){
 vec3 q=rayAt(uv);
 vec3 ray=uGlassRay*q;
 float fz=max(.1,-ray.z+1.31*ray.y);
 float d=(.89+uGlassOrigin.z-1.31*uGlassOrigin.y)/fz;
 vec2 pt=(uGlassOrigin.xy+ray.xy*d)*vec2(1.,1.64806);
 // Separate side glass on the driver's left.
 bool side=pt.x<-.444;
 if(side){
  d=(.47+uGlassOrigin.x)/max(.05,-ray.x);
  pt=uGlassOrigin.zy+ray.zy*d;
 }
 float path=metres(uv);
 if(path<max(d-.031,side?.772:1.052)||side&&pt.y<-.265)return;
 float gap=length(pt-vec2(.312,-.53));
 float rhs=length(pt-vec2(1.018,-.53));
 float edge=abs(gap-.788);
 float wet=smoothstep(.771,.808,gap)*smoothstep(.687,.721,rhs);
 wet=max(wet,1.-smoothstep(-.48,-.388,pt.y));
 if(side)wet=.58;
 vec4 film=texture2D(uDrops,pt*vec2(.944,.819)+.05);
 float mask=film.b*(.031+wet*.952);
 if(!side){
    vec4 splash=texture2D(uSpatter,(pt+vec2(.5,.4))/vec2(1.6,.8));
    if(splash.b>mask){mask=splash.b*.76;film=splash;}
 }
 float glisten=texture2D(uNoise,pt*.087).g;
 float residue=texture2D(uNoise,vec2(gap*.93,.78)).a;
 vec2 bend=(film.rg-.502)*vec2(.048,.092);
 vec3 blurred=texture2D(src,uv+bend).rgb;
 vec3 rd=normalize(mat3(viewToWorld)*q);
 float facing=pow(max(0.,dot(rd,uSun)),7.)*(1.-.84*uRain);
 vec3 spec=vec3(.27,.29,.303)+uSunlight*facing*1.17;
 image=mix(image,blurred*.72,mask);
 image+=mask*spec*(.35+max(0.,film.g-film.r)*2.27);
 image*=1.-film.a*mask*.81;
 float sweep=1.-smoothstep(.0006,.0025,edge);
 float streak=smoothstep(.42,.62,glisten)*.018+residue*.019+.016*wet;
 image=image*vec3(.961,.996,.985)+spec*(streak+sweep*(side?0.:.14));
}
`;Kt();var XS=`
float gustAt(vec2 anchor){
  float phase=dot(anchor,vec2(.272,.099));
  return sin(uClock*1.92-phase)*.62+sin(uClock*.779-phase*.61)*.38;
}
`,Xh=`
#ifdef USE_INSTANCING
 vec3 root=instanceMatrix[3].xyz;
 float top=clamp(position.y,0.,1.);
 float breeze=gustAt(root.xz+position.xz*.4);
 float tips=sin(dot(root.xz,vec2(.81,.535))+uClock*3.81+position.x*2.82+position.z)*.29;
 float sway=top*top*(breeze+tips)*(.014+uShower*.012);
 transformed.x+=sway;
 transformed.z+=.61*sway;
#endif
`,YS=`
 float gust=gustAt(position.xz);
 float phase=dot(position.xz,vec2(1.13,1.56));
 float end=uv.y;
 float flap=sin(uClock*5.93-phase+end*4.1)*.047+sin(uClock*10.63-phase*2.03+uv.x*2.7)*.022;
 float roll=end*((.12+.081*uShower)*gust+end*flap);
 transformed.x+=roll*.72;
 transformed.z+=roll;
 transformed.y+=abs(roll)*.16+.032*end*gust;
`,ZS=`
#ifdef USE_INSTANCING
 vec2 pole=instanceMatrix[3].xz;
 float end=mod(float(gl_InstanceID),2.)<.5?1.-uv.x:uv.x;
 float gust=gustAt(pole);
 float wave=sin(3.4*uClock+pole.x*1.12-end*4.42+uv.y*3.5);
 float flutter=sin(8.3*uClock-uv.y*7.7-end*9.13+pole.y*.445);
 transformed.z+=end*(gust*(.11+.09*uShower)+.052*wave+.022*flutter*end);
 transformed.y+=end*(.006*wave-.014);
#endif
`,jS=`
#ifdef USE_INSTANCING
 vec2 pos=instanceMatrix[3].xz;
 float breeze=dot(pos,vec2(.38,.113))+transformed.x*.7;
 float droop=max(0.,-transformed.y);
 transformed.x+=droop*(.038*gustAt(pos)+.013*cos(4.76*uClock+1.8*breeze));
 transformed.z+=droop*.039*sin(.74*breeze+uClock*2.);
#endif
`,mv={tree:Xh,copse:Xh,bough:Xh,bark:Xh,ivy:jS,pennant:YS,banner:ZS};function gv(s){return Object.hasOwn(mv,s)?{head:`uniform float uShower;uniform float uClock;
`+XS,body:mv[s]}:{head:"",body:""}}function vv(s,t,e,i,n,r){for(let l=0;l<=7;l++)for(let c=0;c<=6;c++){let h=c/6,u=l/7,d=t.clone().lerp(e,.026+.948*h).lerp(i,u);d.z+=(1-u)*u*Z(h*8.41+u*2.7+r)*.146,d.x+=Z(u*3.81+h*1.38+r)*.054*u*(1-u);let f=n.clone().multiplyScalar((c===0||c===6?.64:1)*(1-.23*u+.071*Z(10*h+r)));l===0&&f.lerp(tt(15719868),.32);let p=s.v(d.x,d.y,d.z,f,h,u);if(c&&l){let v=p-6-1;s.i.push(v-1,v,p-1),l<7&&s.i.push(p-1,v,p)}}}de();var xv=`
uniform mat4 lastClip;
uniform mat4 inCar[6];
uniform mat4 carToClip[6];
uniform vec4 carCentre[6];
uniform float exposureRatio;
uniform float spanLimit;
uniform int tapLimit;

vec2 streak(vec2 uv,float d){
 vec4 eye=vec4(rayAt(uv)*d,1.);
 vec4 prev=lastClip*eye;
 for(int j=0;j<6;j++){
   vec3 c=carCentre[j].xyz;
   vec3 rel=c-eye.xyz;
   if(dot(rel,rel)>8.68)continue;
   vec4 local=inCar[j]*eye;
   // A tight chassis volume above the contact plane excludes the asphalt.
   // The two mirrors and the rear wing need extra room on either side.
   float halfWidth=local.y>.714&&local.y<1.18?1.189:1.098;
   if(abs(local.z)>2.506||abs(local.x)>halfWidth||local.y<.018||local.y>1.57)continue;
   prev=carToClip[j]*local;
   break;
 }
 if(prev.w<=0.)return vec2(0.);
 vec2 travel=(uv-(prev.xy/prev.w*.5+.5))*exposureRatio;
 vec2 p=travel/screenStep;
 float px=sqrt(dot(p,p));
 return travel*(min(1.,spanLimit/max(.01,px))*smoothstep(.47,1.4,px));
}
vec3 expose(vec2 uv,vec3 base,float grain){
 if(exposureRatio<=0.)return base;
 float depth=metres(uv);
 if(uSeat>.5&&depth<1.7)return base;
 vec2 delta=streak(uv,depth);
 float extent=length(delta/screenStep);
 if(extent<.51)return base;
 // Fewer samples over short paths. Give the centre a little more weight
 // to preserve fine markings. Reject foreground objects crossing the path.
 float taps=min(float(tapLimit),ceil(1.+extent*.86));
 float w=1.46;
 vec3 sum=w*base;
 float scale=1./max(.07,depth*.235);
 for(int i=0;i<12;i++){
   if(float(i)>=taps)break;
   float t=(float(i)+.19+.62*grain)/taps-.57;
   vec2 xy=uv+delta*t;
   float dz=abs(metres(xy)-depth)*scale;
   float k=(1.-smoothstep(.36,1.,dz))*(1.-abs(t)*.54);
   sum+=texture2D(src,xy).rgb*k;
   w+=k;
 }
 return sum/w;
}
`,Cd=()=>Array.from({length:6},()=>new ue),kr=s=>({value:s}),Yh=class{constructor(){this.uniforms={lastClip:kr(new ue),inCar:kr(Cd()),carToClip:kr(Cd()),carCentre:kr(Array.from({length:6},()=>new Re)),exposureRatio:kr(0),spanLimit:kr(0),tapLimit:kr(0)},this.clip=new ue,this.oldCars=Cd(),this.prevVisible=new Array(6).fill(!1),this.pos=new G,this.rot=new Un,this.prev=-1,this.lens=null}update(t,e,i,n,r,o,a=0){let l=this.uniforms,c=i-this.prev,h=this.prev>=0&&i>=0&&c>1e-4&&c<.14&&this.lens===n&&this.pos.distanceToSquared(t.position)<121&&Math.abs(t.quaternion.dot(this.rot))>.99;if(l.exposureRatio.value=0,h){let u=.00271+a*.00314;l.exposureRatio.value=Math.min(1.2,u/c),l.spanLimit.value=o*(.0138+a*.0106),l.tapLimit.value=r===0?5:r===4?12:9,l.lastClip.value.multiplyMatrices(this.clip,t.matrixWorld)}if(this.prev=i,this.lens=n,!(i<0)){for(let u=0;u<6;u++){let d=e[u]?.g,f=!!d?.visible,p=l.carCentre.value[u].set(0,1e5,0,0);if(f){if(h&&this.prevVisible[u]){let v=l.inCar.value[u];v.multiplyMatrices(t.matrixWorldInverse,d.matrixWorld),p.set(0,.716,0,1).applyMatrix4(v),v.invert(),l.carToClip.value[u].multiplyMatrices(this.clip,this.oldCars[u])}this.oldCars[u].copy(d.matrixWorld)}this.prevVisible[u]=f}this.clip.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.pos.copy(t.position),this.rot.copy(t.quaternion)}}};de();Kt();function KS(s,t){let e=Ht(s-1.4,t),i=Ht(s+1.4,t),n=Ht(s,t),r=V(n.rx,n.bank,n.rz).cross(V(i.x-e.x,i.y-e.y,i.z-e.z)).normalize();return new vn().setFromNormalAndCoplanarPoint(r,V(n.x,n.y,n.z))}var Zh=class{constructor(t,e){this.r=t,this.u=e,this.mirror=new di,this.rt=new pi(32,32,{type:t.extensions.has("EXT_color_buffer_float")?Ni:ci,minFilter:gi,magFilter:Ie,generateMipmaps:!0,depthBuffer:!0,samples:0}),this.rt.texture.name="Wet road reflection",this.u.uMirror={value:this.rt.texture},this.u.uMirrorView={value:new ue},this.u.uMirrorPlane={value:new Re},this.u.uMirrorActive={value:0}}resize(t,e,i){let n=i===4?.9:i===0?.46:.692;this.rt.setSize(nt(4,se(t*n)),nt(4,se(e*n)))}render(t,e,i,n,r,o){let a=this.mirror,l=this.r,c=this.u,h=KS(i,n),u=h.normal,d=h.distanceToPoint(e.position);if(d<=.05||d>105){c.uMirrorActive.value=0;return}c.uMirrorActive.value=lt(1-(d-30)/75),c.uMirrorPlane.value.set(u.x,u.y,u.z,h.constant);let f=a.position.copy(e.position).addScaledVector(u,-2*d),p=e.getWorldDirection(V()).reflect(u);a.up.set(0,1,0).applyQuaternion(e.quaternion).reflect(u),a.lookAt(p.add(f)),a.near=e.near,a.far=e.far,a.updateMatrixWorld();let v=a.projectionMatrix.copy(e.projectionMatrix),g=v.elements;g[0]*=.963,g[5]*=.963,g[8]*=.963,g[9]*=-.963,c.uMirrorView.value.multiplyMatrices(v,a.matrixWorldInverse),h.constant+=.011,h.applyMatrix4(a.matrixWorldInverse);let m=new Re(...h.normal.toArray(),h.constant),x=new Re(Math.sign(m.x),Math.sign(m.y),1,1).applyMatrix4(v.clone().invert());m.multiplyScalar(2/m.dot(x)),g[2]=m.x,g[6]=m.y,g[10]=m.z+1,g[14]=m.w,a.projectionMatrixInverse.copy(v).invert();let _=l.shadowMap.autoUpdate,b=l.getRenderTarget(),T=o.position.clone();r.visible=!1,o.position.copy(f),l.shadowMap.autoUpdate=!1;try{l.setRenderTarget(this.rt),l.render(t,a)}finally{l.setRenderTarget(b),l.shadowMap.autoUpdate=_,r.visible=!0,o.position.copy(T)}}};var Oe=s=>({value:s}),_v=["uNight","uClock","uDusk","uRain","uFog","uSunPower"],bv=["uZenith","uMist","uHorizon","uSunlight","uSun"],Jh={};for(let s of _v)Jh[s]=Oe(0);for(let s of bv)Jh[s]=Oe(V());var St=Jh;a1(St);Hm(St);St.uGroveEye=Oe(new Re(0,-1e4,0,106));St.uScreenHeight=Oe(900);St.uShower=Oe(0);St.uCars=Oe(Array.from({length:6},()=>new Re(-200,0,1,0)));St.uTail=Oe(new Float32Array(6));function wv(s){for(let t=0;t<6;t++){let e=s[t];e?(St.uCars.value[t].set(e.s,e.x,e.dir,e.angle),St.uTail.value[t]=e.brake?1:e.boost?-(e.model===1?.11:.672):.45):St.uCars.value[t].x=-200}}function $S(){let s=512,t=Zt(722),e=new Uint8Array(s*s*4),i=new Float32Array(256*256);for(let o=0;o<i.length;o++)i[o]=t();function n(o,a,l){o*=l,a*=l;let c=o|0,h=a|0,u=l-1,d=c+1&u,f=(h+1&u)<<8;return o=Po(o-c),a=Po(a-h),h<<=8,it(it(i[c+h],i[d+h],o),it(i[c+f],i[d+f],o),a)}for(let o=0;o<s*s;o++){let a=o%s/s,l=(o/s|0)/s,c=n(a,l,8),h=n(a,l,16),u=n(a,l,32),d=n(a,l,64),f=n(a,l,128),p=n(a,l,256),v=o*4;e[v]=255*(.36*c+.25*h+.16*u+.11*d+.07*f+.05*p),e[v+1]=255*(.46*d+.26*f+.18*p+.1*t()),e[v+2]=255*t(),e[v+3]=255*(.42*u+.25*d+.16*f+.12*p+.05*t())}let r=new bn(e,s,s);return r.magFilter=Ie,r.minFilter=gi,r.generateMipmaps=!0,r.wrapS=r.wrapT=Ui,r.needsUpdate=!0,r}var Sv=`uniform vec4 uCars[6];uniform float uTail[6];uniform sampler2D uNoise;
`+_v.map(s=>"uniform float "+s+";").join(`
`)+`
`+bv.map(s=>"uniform vec3 "+s+";").join(`
`)+`
`,Mv=`
vec3 skyTint(vec3 dir){
 float h=max(dir.y,0.);
 float facing=max(0.,dot(dir,uSun));
 return mix(uHorizon,uZenith,1.-exp(-4.15*h)) + uSunlight*(.33*pow(facing,6.)+.30*pow(facing,19.))*(1.-uRain*.72);
}
vec3 haze(vec3 c,vec3 w){
 vec3 v=w-cameraPosition;
 float d=length(v);
 vec3 dir=v/d;
 float h=clamp(-dir.y,0.,1.);
 float sunlight=pow(max(dot(dir,uSun),0.),5.);
 float reach=max(0.,d-22.);
 float fog=reach*(.000269+.000276*smoothstep(301.,2410.,d))*uFog;
 float low=1.+h*.98+.57*clamp((135.-w.y)*.003,0.,1.);
 float peak=clamp(.48+.64*(w.y-129.)/344.,0.,1.);
 vec3 valley=mix(vec3(.61,.956,1.042),vec3(.573,.784,.917),peak);
 vec3 fCol=mix(uMist*valley,skyTint(dir),smoothstep(692.,4270.,d)*(.67-.31*peak))+uSunlight*sunlight*.081;
 float weight=exp(-fog*low);
 vec3 mist=mix(c,fCol,1.-weight);
 return mist+uSunlight*pow(max(0.,dot(dir,uSun)),35.)*.059*(1.-uRain)*smoothstep(10.,217.,d);
}
`,JS=jm,QS=Km,tM=`
vec3 eye=normalize(cameraPosition-vW);
float scatter=pow(max(dot(-eye,uSun),.0),3.);
vec3 backGlow=mix(vec3(.78,.92,.72),uSunlight*vec3(1.,1.22,.83),scatter);
outgoingLight=outgoingLight*.76+diffuseColor.rgb*backGlow*(.42+scatter*.83)*(1.0-.69*uDusk)*(1.-.876*uNight);
outgoingLight*=vec3(.94,1.09,.98);
`,yv=`
 // Remove the top projection when looking up from the road.
 if(vMapUv.x>.66667)diffuseColor.a*=smoothstep(.061,.329,normalize(cameraPosition-vW).y);
`,eM={tree:yv,copse:yv,lane:x1,garden:y1,crag:d1,terrain:u1,stone:Fh,terrace:Fh,bank:Fh,road:JS,house:b1,steel:w1,concrete:_1},iM=["lane","garden","crag","terrain","house","steel","concrete","stone","terrace","bank","window"];function hi(s,t=""){return s.userData.surfaceKind=t,s.customProgramCacheKey=()=>t+"AIR",s.userData.surfaceCapture=!!s.isMeshLambertMaterial&&!s.transparent,s.onBeforeCompile=e=>{Object.assign(e.uniforms,Jh),t==="paint"&&Object.assign(e.uniforms,s.userData.finish);let i=t==="bank"||t==="stone"||t==="terrace",n=t==="road"||i||t==="window"||t==="terrain"||t==="house",r=E1.includes(t),o=t==="tread",a=r||o,l=r?R1+(t==="carbon"?I1:t==="paint"?k1:""):o?D1:"",c=r?P1(t):o?L1:"",h=gv(t),u=t==="bough"||t==="bark"||t==="copse",d=t==="tree"||t==="bough"||t==="copse",f=u?"uniform vec4 uGroveEye;varying float vTreeLod;":"",p=u?"uniform float uBake;"+f:"",v=u?`if(uBake<.5&&vTreeLod${t==="copse"?"<=0.":">=1."})gl_Position=vec4(2.,2.,2.,1.);`:"",g=u?`
    if(uBake<.5){
      float threshold=fract(52.982*(fract(dot(gl_FragCoord.xy,vec2(.06711,.005838)))));
      if(vTreeLod ${t==="copse"?"<=":">"} threshold)discard;
    }
    `:"";e.vertexShader=p+h.head+(a?yd:"")+`varying vec3 vW; varying vec3 vWN; varying vec2 vStone;varying vec3 vRoadX;
`+e.vertexShader.replace("#include <project_vertex>",`
    ${h.body}
    ${u?"vTreeLod=smoothstep(uGroveEye.w-32.,uGroveEye.w,distance(uGroveEye.xyz,instanceMatrix[3].xyz));":""}
    #include <project_vertex>
    ${v}
    vW=(vec4(mvPosition.xyz, 1.)*viewMatrix).xyz + cameraPosition;
    vWN=vec3(0.,1.,0.);
    ${a?"vLocal=position;vAxis=normal;":""}
    ${["terrain","road"].includes(t)?"vWN=normal;":""}
    ${n?"vStone=uv;":""}
    ${t==="road"||t==="bank"?"vRoadX=color.rgb;":""}
   `);let m=t==="road"||t==="lamp"?"":s.isMeshLambertMaterial||s.isMeshStandardMaterial?"outgoingLight+=lampDiffuse(vW,inverseTransformDirection(normal,viewMatrix),diffuseColor.rgb,"+(r?".86":t==="steel"?".52":".0")+");":s.isMeshBasicMaterial&&s.map?"outgoingLight*=1.-.73*uNight;outgoingLight+=uNight*mainBeams(vW)*diffuseColor.rgb*3.11;":"";e.fragmentShader=f+(t==="bank"?`#define RETAINING
`:t==="terrace"?`#define FIELD_WALL
`:"")+(r?C1:o?yd:"")+(t==="paint"?U1:"")+`varying vec3 vW; varying vec3 vWN; varying vec2 vStone;varying vec3 vRoadX;
`+Sv+Mv+l1+cn+qm+(t==="road"?Zm:iM.includes(t)?h1:"")+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+g+(eM[t]||l)).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(d?`if(!gl_FrontFacing)normal=-normal;
`:"")+(t==="terrain"?f1:t==="crag"?p1:i?g1:"")).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 if(uBake>.5){gl_FragColor=vec4(clamp(diffuseColor.rgb,.008,.94),vW.y);return;}
`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+(s.isMeshLambertMaterial||s.isMeshStandardMaterial?c1:"")).replace("#include <opaque_fragment>",(t==="road"?QS:t==="crag"?m1:i?v1:d||t==="herb"||t==="ivy"?tM:t==="lamp"?"outgoingLight+=vec3(5.,3.,1.23)*max(uDusk,uRain*.24);":t==="window"?M1:t==="steel"?S1:c)+`
`+m+`
 outgoingLight=haze(outgoingLight,vW);
#include <opaque_fragment>`)},s}function $t(s="",t={}){return hi(new Sr({vertexColors:!0,...t}),s)}var nM=Sv+Mv+T1,ss=[{name:"Afterglow",map:"monsoon",frame:[.637329,.22473,.91,.92],sun:[.84,.203,.65],sky:3567260,horizon:16768163,haze:7836579,light:16759401,amb:12703222,power:4.86,hemi:1.71,fog:1.08,dusk:.04,rain:0},{name:"Mountain air",map:"morning",frame:[.613,.21,.89,.13],sun:[-.55,.44,.6],sky:2651564,horizon:14939391,haze:8892353,light:16771e3,amb:12901887,power:3.76,hemi:2.1,fog:.88,dusk:0,rain:0},{name:"After rain",map:"rain",frame:[.467,.606,.48,.32],sun:[.55,.44,-.66],sky:6716301,horizon:13226444,haze:10007739,light:16772041,amb:13754095,power:1.18,hemi:1.96,fog:1.99,dusk:.18,rain:1},{name:"Blue hour",map:"dusk",frame:[.59155,.219,.204,.96],sun:[-.83,.18,.36],sky:1585505,horizon:16742219,haze:5401489,light:16748382,amb:8759010,power:1.64,hemi:1.23,fog:1.35,dusk:1,rain:0},{name:"Midnight",map:"monsoon",frame:[.637329,.22473,.055,.018],sun:[-.62,.32,-.58],sky:595247,horizon:1781828,haze:1584191,light:10141183,amb:7245246,power:.71,hemi:.79,fog:1.83,dusk:1,rain:0,night:1},{name:"Sunshower",map:"monsoon",frame:[.637329,.22473,.612,.83],sun:[.84,.228,.65],sky:4152188,horizon:13610639,haze:7111055,light:16760435,amb:10993121,power:3.76,hemi:1.41,fog:1.48,dusk:.265,rain:.375,shower:1}],Kh=class{constructor(t,e){St.uNoise=Oe($S()),St.uSeat=Oe(0),St.uSpatter=Oe(null),St.uFocus=Oe(V(0,0,1)),St.uSeatLook=Oe(V(1,0,0)),St.uGlassOrigin=Oe(V()),St.uGlassRay=Oe(new ve),St.uDrops=Oe(A1()),St.uCapture=Oe(0),St.uStreetCube=Oe(null),St.uSkyMap=Oe(null),St.uStormMap=Oe(Ii.rain),St.uSkyFrame=Oe(new Re),St.uWet=Oe(1);for(let[n,r]of Object.entries(Ii))St["u"+n[0].toUpperCase()+n.slice(1)]=Oe(r);this.scene=t,this.renderer=e,this.sky=Ee(t,new Ea(5900,48,20),new Pe({uniforms:St,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:nM,side:Ci,depthWrite:!1}),0,0,0,!1),this.sky.renderOrder=9;let i=this.sun=new Ua;t.add(i,i.target),this.hemi=new La,t.add(this.hemi),e.shadowMap.enabled=!0,e.shadowMap.type=Rc,i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{near:1,far:260,left:-60,right:60,bottom:-60,top:60}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-14e-5,i.shadow.normalBias=.035,i.shadow.intensity=.88,this.set(0)}set(t){let e=this.state=ss[t];St.uSkyMap.value=Ii[e.map],St.uSkyFrame.value.set(...e.frame),St.uShower.value=e.shower||0,St.uNight.value=e.night||0,St.uSunPower.value=e.power,St.uWet.value=e.rain?1.28:1,St.uSun.value.set(...e.sun).normalize(),St.uRain.value=e.rain,St.uDusk.value=e.dusk,St.uFog.value=e.fog;for(let[i,n]of[["uZenith",e.sky],["uMist",e.haze],["uHorizon",e.horizon],["uSunlight",e.light]]){let r=tt(n);St[i].value.set(r.r,r.g,r.b)}St.uSunlight.value.multiplyScalar(e.night?.136:1-e.dusk*.73),this.sun.color.set(e.light),this.sun.intensity=e.power,this.hemi.color.set(e.amb),this.hemi.intensity=e.hemi,this.hemi.groundColor.set(e.night?1515829:e.dusk>.5?4603495:8549993),this.sky.material.uniformsNeedUpdate=!0}follow(t,e,i){St.uClock.value=e,St.uShower.value=(this.state.shower||0)*(.846+.093*Z(.479*e)+.061*Z(.984*e)),this.sky.position.copy(t.position);let n=St.uSun.value,r=this.sun,o=V(0,1,0).cross(n).normalize(),a=n.clone().cross(o),l=120/r.shadow.mapSize.x,c=r.target.position.copy(i);c.addScaledVector(o,Math.round(c.dot(o)/l)*l-c.dot(o)),c.addScaledVector(a,Math.round(c.dot(a)/l)*l-c.dot(a)),St.uShadowOrigin.value.copy(c),r.position.copy(c).addScaledVector(n,135)}},sM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",jh=(s,t,e=sM)=>new Pe({vertexShader:e,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1}),Rd="varying vec2 vUv;uniform sampler2D src;uniform vec2 px;",rM=Rd+`
uniform float firstPass;
void main(){
 vec3 col=texture2D(src,vUv).rgb*4.;
 col+=texture2D(src,vUv+px).rgb;
 col+=texture2D(src,vUv-px).rgb;
 col+=texture2D(src,vUv+vec2(px.x,-px.y)).rgb;
 col+=texture2D(src,vUv+vec2(-px.x,px.y)).rgb;
 col*=.125;
 float lum=max(max(col.r,col.g),col.b);
 col*=mix(1.,smoothstep(.65,1.55,lum),firstPass);
 gl_FragColor=vec4(min(col,vec3(5.)),1.);
}`,oM=Rd+`
void main(){
 vec3 col=texture2D(src,vUv).rgb*.227027;
 col+=(texture2D(src,vUv+px*1.384615).rgb+texture2D(src,vUv-px*1.384615).rgb)*.316216;
 col+=(texture2D(src,vUv+px*3.230769).rgb+texture2D(src,vUv-px*3.230769).rgb)*.070270;
 gl_FragColor=vec4(col,1.);
}`,aM=kh+`
varying vec2 vUv;
flat out float sunVisibility;
uniform vec3 sunPos;
void main(){
 vUv=uv;
 gl_Position=vec4(position.xy,0.,1.);
 sunVisibility=0.;
 if(sunPos.z>.001&&min(sunPos.x,sunPos.y)>.0&&max(sunPos.x,sunPos.y)<1.){
   for(int j=0;j<7;j++){
     float theta=float(j)*2.4;
     sunVisibility+=smoothstep(340.,4550.,metres(sunPos.xy+vec2(cos(theta),sin(theta))*.007))/7.;
   }
 }
}`,lM=Rd+i1+pv+dv+xv+`
uniform sampler2D glow1;uniform sampler2D glow2;uniform sampler2D glow3;
uniform float clock;uniform float dusk;uniform float aspect;
uniform vec3 sunPos;
flat in float sunVisibility;
vec3 film(vec3 v){
 v=max(vec3(0.),v-.004);
 return clamp((v*(2.51*v+0.03))/(v*(2.43*v+.59)+.14),0.,1.);
}

void main(){
 vec2 uv=vUv;vec2 off=uv-vec2(.5,.52);
 float radius=dot(off,off);
 float r=random(gl_FragCoord.xy+fract(clock)*100.);
 vec3 col=texture2D(src,uv).rgb;
 col=expose(uv,col,r);
 if(uFocus.y>0.)col=portrait(uv,col,r*6.283185);
 if(uSeat>.5)lens(col,uv);
 col=resolveAir(col,uv);
 vec3 glow=texture2D(glow1,uv).rgb*.23+texture2D(glow2,uv).rgb*.28+texture2D(glow3,uv).rgb*.49;
 col+=glow*(.245+dusk*.19);
 if(sunVisibility>0.){
   vec2 path=(sunPos.xy-uv)*vec2(aspect,1.);
   float radial=length(path);
   vec2 s=sunPos.xy-.5;
   float lens=length((off+s*.69)*vec2(aspect,1.));
   float star=0.;
   if(radial*4.7<1.)star=pow(max(0.,cos(atan(path.y,path.x)*6.)),34.)*.48*pow(max(0.,1.-radial*4.7),4.);
   col+=((star+.13*pow(max(1.-radial*1.4,0.),4.))*uSunlight+vec3(.016,.036,.021)*(1.-smoothstep(.032,.065,lens)))*sunPos.z*sunVisibility;
 }
 col*=1.-smoothstep(.05,.59,radius)*.36;
 col=film(col*(.88+.13*dusk)*uFocus.z);
 col=pow(col,vec3(.455));
 float l=dot(col,vec3(.22,.64,.14));
 col=mix(vec3(l),col,.96);
 col+=vec3(-.009,.008,.023)*(1.-l);
 col+=(r-.5)*.012;
 gl_FragColor=vec4(col,1.);
}`,$h=class{constructor(t){this.r=t,this.mirror=new Zh(t,St),this.scene=new Xn,this.cam=new vs,this.q=Ee(this.scene,new Ge(2,2),null,0,0,0,!1),this.q.frustumCulled=!1;let e=Oe(null),i=Oe(new Ot);this.down=jh(rM,{src:e,px:i,firstPass:Oe(0)}),this.blur=jh(oM,{src:e,px:i}),this.volume=n1(St),this.scatter=jh(e1,this.volume),this.shutter=new Yh,this.final=jh(lM,{...this.volume,...this.shutter.uniforms,src:Oe(null),glow1:Oe(null),glow2:Oe(null),glow3:Oe(null),clock:St.uClock,dusk:St.uDusk,sunPos:Oe(V()),aspect:Oe(1)},aM),this.hdr=t.extensions.has("EXT_color_buffer_float"),this.targets=[]}size(t,e,i=2){if(this.w===t&&this.h===e&&this.samples===i)return;this.w=t,this.h=e,St.uScreenHeight.value=e,this.samples=i;for(let o of this.targets)o.dispose();this.r.setSize(t,e,!1),this.mirror.resize(t,e,i);let n=(o,a=!1,l=1)=>new pi(nt(2,t/o|0),nt(2,e/o|0),{count:l,samples:a?i:0,depthBuffer:a,type:this.hdr?Ni:ci});this.targets=[n(1,!0),n(3),n(3),n(6),n(6),n(12),n(12),n(i===0?3:2,!1,2)],this.targets[0].depthTexture=new ys(t,e,Mn),this.targets[0].depthTexture.name="Scene depth";let r=this.final.uniforms;r.src.value=this.targets[0].texture,r.glow1.value=this.targets[1].texture,r.glow2.value=this.targets[3].texture,r.glow3.value=this.targets[5].texture,r.aspect.value=t/e}draw(t,e,i,n,r,o,a){let l=this.r,c=this.targets;l.setRenderTarget(c[0]),l.render(t,e);let h=(g,m)=>{this.q.material=g,l.setRenderTarget(m),l.render(this.scene,this.cam)};s1(this.volume,e,a,c[0],c[7],this.samples),h(this.scatter,c[7]);let u=c[0],d=this.down.uniforms;for(let g=1;g<=5;g+=2)d.src.value=u.texture,d.px.value.set(1/u.width,1/u.height),d.firstPass.value=+(g===1),h(this.down,c[g]),d.src.value=c[g].texture,d.px.value.set(1/c[g].width,0),h(this.blur,c[g+1]),d.src.value=c[g+1].texture,d.px.value.set(0,1/c[g].height),h(this.blur,c[g]),u=c[g];let f=this.final.uniforms;this.shutter.update(e,i,n,r,this.samples,this.h,o);let p=f.sunPos.value.copy(St.uSun.value).multiplyScalar(100).add(e.position).project(e),v=p.z;p.set(p.x*.5+.5,p.y*.5+.5,v>1?0:(1-St.uRain.value)*(1-St.uDusk.value*.7)*lt(1.75-nt(W(p.x),W(p.y))*1.1)),h(this.final,null)}};de();Kt();de();Kt();de();Kt();de();Kt();de();Kt();function cM(){let s=Sd,t=new DataView(s.buffer),e=0,i={};for(let[n,[r,o,a]]of Object.entries(Md)){let l=[],c=[],h=[],u=[];for(let f=0;f<o;f++){for(let p=0;p<3;p++)l.push(t.getInt16(e+p*2,!0)/32760),c.push(t.getInt8(e+p+6)/127);h.push(t.getInt16(e+10,!0)/8191,t.getInt16(e+12,!0)/8191),e+=14}for(let f=0;f<a;f++)u.push(t.getUint16(e,!0)),e+=2;let d=$t(r==="rockA"?"rockBody":"herb",{map:Ii[r],vertexColors:!1,side:Ut,alphaTest:r==="rockA"?0:.44});d.shadowSide=Ut,i[n]=new Ze(an(l,u,null,h,c),d)}return i}function En(s,t=!1,e="tree"){let i=Ii["tree"+s],n=[],r=[],o=[],a=[],c=s===1?.57:s===2?.48:s===3?.13:.41,h=t?1:4,u=t?1:4;for(let p=0;p<3;p++){if(t&&p===2){let v=n.length/3;n.push(0,.96,0),o.push(5/6,.5),a.push(0,1,0);for(let[g,m]of[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5]])n.push(g,c+.13,m),a.push(g*1.16,.83,m*1.16),o.push((2.5+.982*g)/3,.5-m*.982);for(let g=0;g<4;g++)r.push(v,v+1+g,v+1+(g+1)%4);continue}for(let v=0;v<=u;v++)for(let g=0;g<=h;g++){let m=g/h,x=v/u,_=m-.5,b=x-.5,T=n.length/3;if(p===2){let y=_*_+b*b,M=c+(1-c)*(.88-1.88*y)+.041*Z((g+v*7)*3.66);n.push(_,M,-b),a.push(_*1.55,.91,-b*1.55)}else{let y=t?0:(Z((v*19+g)*3.9)-.24)*x*.065;n.push(p?y:_,x,p?_:y),a.push(p?.12:_*1.43,.47+x*.42,p?_*1.43:.12)}o.push((p+.006+m*.988)/3,.006+x*.988),g&&v&&r.push(T-h-2,T-h-1,T,T-h-2,T,T-1)}}let d=an(n,r,null,o,a),f=$t(e,{map:i,vertexColors:!1,side:Ut,alphaTest:t?.14:.31});return f.shadowSide=Ut,new Ze(d,f)}function Tv(s,t,e){let i=cM(),n=Zt(177611),r=[],o=Zt(17115),a=tt(12174244),l=tt(14477996),c=tt(8106126);function h(p,v){let g=Ht(p,v*(10.7+13.5*o()));if(t(g.x,g.z)<g.y-.26||e(g.x,g.z,.35))return;let x=ae(g.x*.171,g.z*.144);if(x<-.3||o()<.153)return;let _=6+o()*9,b=a.clone().lerp(x<0?c:l,o()*.69);for(let T=0;T<_;T++){let y=o()*kt,M=o()*2.71,A=g.x+Z(y)*M,S=g.z+ft(y)*M;if(e(A,S,.244))continue;let w=t(A,S),E=o(),C=E<.027?"verge0":E<.049?"fern0":E<.66?"sward0":"sward1",R=(.71+x*.48)*(.57+o()*.955);E<.049&&(R*=1.86);let P=b.clone().multiplyScalar(.53+o()*.55);i[C].place(A,w-R*.116,S,R*(.8+o()*.54),R,R*.87,kt*o(),P,(o()-.5)*.412,(o()-.5)*.412)}}let u=()=>tt(13358522).lerp(tt(15530198),n()).multiplyScalar(.77+n()*.43);function d(p,v,g,m=.25,x=.03){let _=t(v.x,v.z);W(_-v.y)>4.7||i[p].place(v.x,_-x*g,v.z,g*(.68+n()*.49),g*(.8+.51*n()),g,n()*kt,u(),m*(n()-.5),m*(n()-.5))}function f(p){let v=Te(s),g=Te(s),m=Te(s);for(let[x,_]of Object.entries(i)){let b=x.startsWith("rock");_.finish(b?v:x.startsWith("sward")||x.startsWith("verge")?m:g,b||x.startsWith("thicket"),!0)}r.push({rock:v,near:g,crop:m,p:Ht(p)})}for(let p=0;p<De;p+=1)if(p>0&&p%68===0&&f(p-34),!mi(p,2.21))for(let v of[-1,1]){h(p,v);let g=Ht(p,v*(8.5+5.12*n())),m=t(g.x,g.z)-g.y,x=.59+.54*ae(g.x*.09,g.z*.09);if(n()<.14&&m>-.7&&m<5.2&&!e(g.x,g.z)){let b=n()<.54?0:1,T=1.55+3.61*n();Ne(g.x,g.z).d>7.94+T*.52&&d("rockA"+b,g,T,1.24,.23)}n()<.098&&m>.96&&d("thicket0",g,1.2+n()*1.4,.75,.11);let _=Ht(p+n(),v*(7.38+2.13*n()));n()<.24*x&&d("fern0",_,1.1+1.91*n(),.6,.11),n()<.17*x&&d("violets0",_,.45+.65*n(),.28,.11),n()<.46*x&&d("verge0",_,.61+.68*n(),.43,.11);for(let b=0;b<4;b++){let T=Ht(p+n(),v*(6.94+n()*1.4));n()<x&&d(n()<.66?"sward0":"sward1",T,.44+n()*.72,.42,.11)}}return f(De-25),(p,v)=>{for(let{p:g,rock:m,near:x,crop:_}of r){let b=(p.x-g.x)**2+(p.y-g.y)**2+(p.z-g.z)**2;m.visible=b<(v?73:138)**2,x.visible=b<(v?46:96)**2,_.visible=b<(v?48:118)**2}}}function ja(s,t,e){let i=Zt(s),n=new oe;function r(o,a,l,c,h){let u=[o,o.clone().lerp(a,.47).addScaledVector(l,-c),a,o.clone().lerp(a,.47).addScaledVector(l,c),o.clone().lerp(a,.46)];u[4].z+=.028;let d=[[.607,.441],[.557,.513],[.558,.617],[.594,.547],[.581,.542]],f=n.p.length/3;for(let p=0;p<u.length;p++){let v=u[p],g=h.clone().multiplyScalar([.52,1.07,.83,.82,1.19][p]);n.v(v.x,v.y,v.z,g,...d[p])}n.i.push(f,f+1,f+4,f+1,f+2,f+4,f+2,f+3,f+4,f+3,f,f+4)}for(let o=0;o<t;o++){let a=(o+.5+i()*.7)/t-.5,l=i()*2*Rt,c=i()*.28-.14,h=(.5+.55*i())*(1-.82*Math.abs(a)),u=7+wt(i()*8*e),d=i()*.151,f=v=>V(a*.91+c*v+.052*Z(v*6+l),.036-h*v,.067+d+.043*ft(v*11+l)+v*.052),p=f(0);for(let v=1;v<=u;v++){let g=v/u,m=f(g),x=v%2===0?1:-1,_=.007*(1-g*.68);n.q(p.clone().add(V(_,0,0)),m.clone().add(V(_,0,0)),m.clone().sub(V(_,0,0)),p.clone().sub(V(_,0,0)),tt(7954491),.23,.25);let b=(.071+i()*.14)*(1-g*.43)*e,T=x*(.42+i()*.98),y=m.clone().add(V(b*Z(T),-b*ft(T),.015+i()*b*.7)),M=tt(9029463).lerp(tt(16773005),.055+i()*.4).multiplyScalar((.48+.84*i())*(.7+.65*d+.26*g)*1.93);if(r(m,y,V(ft(T),Z(T),i()-.5),b*(.24+.191*i()),M),i()>.44){let A=m.clone().add(V(-b*.77*Z(T),-b*.71*ft(T),.073));r(m,A,V(ft(T),-Z(T),i()-.5),b*.26,M.clone().multiplyScalar(.89))}p=m}}return n.geometry()}var hM=tt(6581095),uM=tt(9997689),fM=tt(1251349),dM=tt(3159598),Qh=class{constructor(){let t=$t("ivy",{side:Ut,map:Ii.thicket,alphaTest:0});t.shadowSide=Ut,this.hangs=[new Ze(ja(24933,7,1.21),t),new Ze(ja(64861,5,.87),t),new Ze(ja(12396,4,1.03),t)],this.outlets=new oe,this.holes=new oe,this.iron=$t("steel",{side:Ut}),this.dark=$t("",{side:Ut}),this.groups=[],this.rand=Zt(69583),this.growth=Zt(31072),this.edge=En(3)}row(t,e,i){let n=7.29+i*.21,r=this.rand,o=this.growth;if(o()<.46||t%12===0||t%12===11){let h=n+.15+o()*.85,u=i-.29,d=Ht(t+o(),h*e,u),f=1.69+2.61*o();this.edge.place(d.x,d.y,d.z,f,.69+o()*1.41,f*.71,o()*Rt*2,tt(15466448).multiplyScalar(.68+.63*o()))}if(t%4===2){let h=t+.9375*e,u=6.95+(n-6.95)*2.31/(i+1),d=p=>Le(h,e*(u-p),1.31-p*.12),f=.121+.026*r();this.outlets.rod(d(-.055),d(.034),.153,dM,.139,10),this.outlets.rod(d(.02),d(f),.097,hM,.098,10),this.outlets.rod(d(f-.012),d(f+.006),.11,uM,.11,10),this.holes.rod(d(f+.006),d(f+.009),.079,fM,.078,10)}let a=ae(t*.064,349+e*7)+ae(t*.42,e*67)*.42,l=rt(-.45,.72,a);if(r()>.049+.85*l)return;let c=1+wt((.71+l)*r()*2.04);for(let h=0;h<c;h++){let u=t+(h+r())/c,d=Ht(u,n*e,i+.038),f=.78+r()*.96,p=(.4+r()**1.26*(i*.857-.21))*(.69+.42*l),v=(n-6.95)/(i+1),g=.69+r()*.62,m=this.hangs[wt(r()*this.hangs.length)],x=m.m.length,_=tt(14940057).lerp(tt(10143628),r()*.91).multiplyScalar(.76+r()*.53);m.place(0,0,0,1,1,1,0,_);let b=V(d.rz,d.grade,-d.rx).multiplyScalar(f*e),T=V(d.rx*e,0,d.rz*e),y=V(0,1,0).addScaledVector(T,v).multiplyScalar(p);m.m[x].makeBasis(b,y,T.multiplyScalar(-g)).setPosition(d.x,d.y,d.z)}}flush(t,e){let i=Te(t);this.edge.finish(i,!0,!0);for(let r of this.hangs)r.finish(i,!0,!0);this.outlets.finish(i,this.iron,!0);let n=this.holes.finish(i,this.dark,!1);n&&(n.receiveShadow=!0),i.visible=!1,this.groups.push({g:i,p:Ht(e)})}update(t,e){for(let{g:i,p:n}of this.groups)i.visible=(n.x-t.x)**2+(n.z-t.z)**2+(n.y-t.y)**2<(e?123:258)**2}};function Av(s){let t=Zt(127196),e=Zt(123797),i=new oe,n=$t("concrete",{side:Ut}),r=new Ze(ja(6673,5,1.11),$t("ivy",{side:Ut,map:Ii.thicket})),o=tt(5785912),a=tt(9601908),l=tt(10008685);function c(m){for(let x=1;x<m.length;x++){let _=m[x-1],b=m[x],T=e;if(pt(_.rise,b.rise)<.32)continue;let y=Ne(b.rim.x,b.rim.z);if(y.d>108||b.rim.y<y.y-6)continue;let M=b.rim.clone().sub(_.rim),A=M.length();if(A<.14)continue;M.divideScalar(A);let S=b.rim.clone().sub(b.lip);S.y=0,S.normalize();let w=rt(-.46,.52,ae(b.rim.x*.062,b.rim.z*.048)+.33*ae(b.rim.x*.26,b.rim.z*.24)),E=Math.atan2(-M.z,M.x);if(y.d<57){let C=3+wt(2.23*T());for(let R=0;R<C;R++){if(T()<.14+.29*w)continue;let P=(R+.51)/C,D=_.rim.clone().lerp(b.rim,P).addScaledVector(S,-.122+T()*.136),U=.126+T()*.148,O=o.clone().lerp(a,.29+T()*.537);i.box(D.x,D.y+.026+T()*.062,D.z,A/C*(.82+T()*.25),U,.267+.23*T(),O,E+.337*(T()-.5))}}if(T()<.247+.71*w){let C=.035+.37*T(),R=T(),P=_.rim.clone().lerp(b.rim,R).addScaledVector(S,-C),D=(.776+T()*1.147)*(.84+.69*w),U=D*(.32+.319*T()),O=f.clone().lerp(d,T()*.51).multiplyScalar(1.42);if(u.place(P.x,P.y-.296*U,P.z,D,U,.791*D,T()*kt,O),T()<w*.51){let z=P.clone().addScaledVector(S,-.75);h.place(z.x,z.y-D*.44,z.z,D*1.52,D*1.23,D*1.47,T()*kt,l)}}if(y.d<59&&T()<.223+w*.72){let C=1+wt(T()*1.95);for(let R=0;R<C;R++){let P=_.rim.clone().lerp(b.rim,(R+T())/C),D=.66+T()*1.21,U=.57+T()*.84,O=(.416+T()*.83)*pt(1.41,_.rise),z=V(-S.z,0,S.x).multiplyScalar(D),H=V(0,1,0).addScaledVector(S,-.106).multiplyScalar(O),B=r.m.length;r.place(0,0,0,1,1,1,0,tt(14221245).multiplyScalar(.89+T()*.72)),r.m[B].makeBasis(z,H,S.clone().multiplyScalar(U)).setPosition(P.x,P.y+.035,P.z)}}}}let h=En(2,!0),u=En(3,!0),d=tt(11784047),f=tt(7907942),p=tt(15001992);function v(m){r.m.length>=45&&r.finish(s,!1,!0),c(m);let x=m[0],_=m.at(-1),b=ae(x.rim.x*.012+6,x.rim.z*.016),T=rt(-.74,.62,b);if(t()>.742+.34*T)return;let y=t()>.446+.42*T,M=(y?1.42:2.36)+t()*.53,A=f.clone().lerp(d,t()*.62+.38*T),S=1;for(let w=.78+t()*M;w<_.run-1.08;w+=M*(.83+t()*.33)){for(;S<m.length-1&&m[S].run<w;)S++;let E=m[S-1],C=m[S],R=(w-E.run)/(C.run-E.run);if(t()<.13||E.rise<.65||C.rise<.69)continue;let P=.353+.165*t(),D=E.rim.clone().lerp(E.inside,P).lerp(C.rim.clone().lerp(C.inside,P),R),U=M*(.87+.42*t()),O=U*((y?.42:.691)+.24*t()),z=A.clone().lerp(p,t()*.39).multiplyScalar((y?1.1:1.3)*(.83+.54*t()));y?u.place(D.x,D.y-O*.205,D.z,U,O,U*.936,t()*kt,z):h.place(D.x,D.y-O*.32,D.z,U,O,U*.91,t()*kt,z)}}function g(){let m=i.finish(s,n,!1);m&&(m.receiveShadow=!0),r.finish(s,!1,!0);for(let x of[h,u]){let _=x.finish(s,!1,!0);_&&(_.name="Upland gardens")}}return{row:v,flush:g}}var Ev=tt(6179123),Cv=tt(11440240),pM=tt(8476728),r8=tt(7767617),mM=tt(4350762),gM=$t("stone",{side:Ut}),vM=$t("",{side:Ut}),xM=$t("concrete",{side:Ut}),Lo=2,Uo=870,ko=748;function Ka(s,t,e,i=!1){let n=s.finish(t,e,i);n&&(n.receiveShadow=!0)}function yM(s,t,e,i){let n=Uo+1,r=n*(ko+1),o=new Map,a=new Float32Array(r),l=new Float32Array(r);for(let f=0,p=0;f<=ko;f++)for(let v=0;v<=Uo;v++,p++){let g=v*Lo-Uo,m=f*Lo-ko,x=s(g,m);l[p]=x;let _=3.62*ae(g*.0054+3.28,m*.005)+.64*ae(g*.019+9,m*.018);a[p]=(x+_+.741*Z(x*.271)+.592*Z(x*.133))/3.62}function c(f,p,v){p<f&&([f,p]=[p,f]);let g=p-f===1?0:p-f===n?1:2,m=f*9+g*3+(v%3+3)%3,x=o.get(m);if(x)return x;let _=lt((v-a[f])/(a[p]-a[f])),b=it(f%n,p%n,_)*Lo-Uo,T=it(wt(f/n),wt(p/n),_)*Lo-ko,y={x:b,z:T,y:it(l[f],l[p],_),links:[],seen:!1};return o.set(m,y),y}function h(f,p,v){a[p]<a[f]&&([f,p]=[p,f]),a[v]<a[p]&&([p,v]=[v,p]),a[p]<a[f]&&([f,p]=[p,f]);for(let g=wt(a[f])+1;g<=a[v];g++){let m=c(f,v,g),x=g<=a[p]?c(f,p,g):c(p,v,g);m.links.push(x),x.links.push(m)}}for(let f=0;f<ko;f++)for(let p=0;p<Uo;p++){let v=f*n+p,g=v+1,m=v+n,x=m+1,_=pt(a[v],a[g],a[x],a[m]),b=nt(a[v],a[g],a[x],a[m]);if(wt(_)===wt(b))continue;let T=p*Lo-Uo+1,y=f*Lo-ko+1,M=(s(T+3,y)-s(T-3,y))/6,A=(s(T,y+3)-s(T,y-3))/6,S=Je(M,A);if(S<.176||S>1.083||e(T,y,S,i(T,y))<.412||t(T,y,3.41))continue;let w=Ne(T,y);w.d<15||mi(w.s,9)&&w.d<24||(h(v,m,x),h(v,x,g))}let u=[];function d(f){let p=[],v=f,g=0;for(;v&&!v.seen;){p.push({...v,run:g}),v.seen=!0;let b=v.links.find(T=>!T.seen);b&&(g+=Je(b.x-v.x,b.z-v.z)),v=b}if(g<9.61)return;let m=[],x=1,_=Math.ceil(g/2.041);for(let b=0;b<=_;b++){let T=g*b/_;for(;x<p.length-1&&p[x].run<T;)x++;let y=p[x-1],M=p[x],A=(T-y.run)/nt(1e-4,M.run-y.run);m.push({x:it(y.x,M.x,A),z:it(y.z,M.z,A),y:it(y.y,M.y,A),run:T})}u.push(m)}for(let f of o.values())f.links.length===1&&!f.seen&&d(f);for(let f of o.values())f.seen||d(f);return u}function Rv(s,t,e,i,n){let r=new oe,o=new oe,a=Av(s),l=yM(t,e,i,n),c=Zt(4432),h=$t("garden",{side:Ut}),u=$t("terrace",{side:Ut}),d=tt(9543229),f=tt(7628083),p=tt(6852935),v=tt(13154192),g=_=>wt(_[0].x/294)*12+wt(_[0].z/338);l.sort((_,b)=>g(_)-g(b));let m;function x(){Ka(r,s,u),Ka(o,s,h),a.flush()}for(let _ of l){let b=g(_);b!==m&&(x(),m=b);let T=_.at(-1).run,y=p.clone().lerp(c()<.23?f:d,.16+c()*.76),M=1.12+c()*.894,A=[],S=c()*101;for(let w=0;w<_.length;w++){let xt=function(It,Wt,qt,Dt){return r.v(Wt.x,Wt.y,Wt.z,qt,It.run+S,Dt)},{x:E,z:C,y:R,run:P}=_[w],D=_[nt(0,w-1)],U=_[pt(_.length-1,w+1)],O=D.z-U.z,z=U.x-D.x,H=nt(.01,Je(O,z));O/=H,z/=H;let B=t(E+2,C)-t(E-2,C),q=t(E,C+2)-t(E,C-2);O*B+z*q<0&&(O=-O,z=-z);let st=lt(Je(B,q)*.25,.253,1.1),et=rt(0,4.55,pt(P,T-P))*(.84+.223*ae(E*.068,C*.071)+.122*ae(E*.26,C*.29)+.084*c())*pt(M,st*5.26),Q=t(E,C),j=Q-.489,F=it(R,Q,.23)+et,X=V(E,j,C),ht=V(E+O*.136,F,C+z*.136),yt=lt(et/st+.69,.41,4.95),mt=E+O*yt,gt=C+z*yt,Vt=V(mt,pt(F-.06,t(mt,gt)-.135),gt),k=ht.clone().lerp(Vt,pt(.81,.38/yt));if(k.y=F+.061,A.push({rim:ht,inside:Vt,floorPos:X,lip:k,run:P,rise:et}),!w)continue;let Tt=A[w-1],vt=A[w],ct=xt(Tt,Tt.floorPos,Ev,0);xt(vt,vt.floorPos,Ev,0),xt(vt,ht,Cv,et+.53),xt(Tt,Tt.rim,Cv,Tt.rise+.53),r.i.push(ct,ct+1,ct+2,ct,ct+2,ct+3);let ne=v.clone().lerp(pM,c()*.631);o.q(Tt.rim,ht,k,Tt.lip,ne,1,1,y),o.q(Tt.lip,k,Vt,Tt.inside,y,1,1,y.clone().lerp(mM,.73))}a.row(A)}return x(),l.length}function Iv(s,t,e,i=()=>!1,n=[]){let r=t.filter(_=>_.near<180),o=[],a=Zt(273);for(let _=0;_<r.length;_++){let b=r[_];b.degree=0;for(let T=0;T<_;T++){let y=r[T],M=y.x-b.x,A=y.z-b.z,S=y.y-b.y;if(W(M)>54||W(A)>54)continue;let w=Je(M,A);w>54||w<b.r+y.r+2||W(S)>w*.718||o.push({a:b,b:y,d:w,x:M/w,z:A/w,cost:w+1.8*W(S)})}}o.sort((_,b)=>_.cost-b.cost);let l=new oe,c=new oe,h=new oe,u=0,d=tt(8875861),f=tt(13547930),p=tt(9732978),v=tt(8873029);function g(_,b,T){if(_.outward)return _.radius*(_.radius>1.9?1.238:.908);let y=ft(_.ry),M=Z(_.ry);return pt((_.w*.5+.47)/nt(.001,W(b*y-T*M)),(_.d*.5+.47)/nt(.001,W(b*M+T*y)))}function m({a:_,b,d:T,x:y,z:M}){if(!_.outward&&(_.degree>=3||b.degree>=3||_.degree>=2&&b.degree>=1||b.degree>=2&&_.degree>=1))return;let A=g(_,y,M),S=T-g(b,y,M),w=S-A;if(w<1.56||W(_.y-b.y)>w*.693)return;let E=(q,st=0)=>V(_.x+y*q-M*st,0,_.z+M*q+y*st),C=pt(3.7,w*(_.outward?.09:.23))*(2*a()-1),R=Math.ceil(w/1.6),P=[];for(let q=0;q<=R;q++){let st=q/R,et=E(it(A,S,st),Z(st*Math.PI)*C),Q=Ne(et.x,et.z);if((!_.outward||q>1)&&i(et.x,et.z,.6)||Q.d<10.47||mi(Q.s,2)&&Q.d<13.5)return;let j=e(et.x,et.z);if(W(j-it(_.y,b.y,st))>3.53||q%2===0&&r.some(F=>F!==_&&F!==b&&(F.x-et.x)**2+(F.z-et.z)**2<(F.r+1.16)**2))return;P.push(j)}let D=_.outward?.733:a()<.26?1.29:.866,U=W(b.y-_.y)>.221*w,O=Math.ceil(nt(w/(U?.49:1.17),W(_.y-b.y)/.221)),z=U?f.clone().lerp(p,a()):p.clone().lerp(v,a()*.62),H,B=0;for(let q=0;q<=O;q++){let st=q/O,et=Z(st*Math.PI)*C,Q=it(A,S,st),j=E(Q,et-D),F=E(Q,et+D);j.y=e(j.x,j.z),F.y=e(F.x,F.z);let X=st*R,ht=pt(R-1,wt(X)),yt=it(_.y,b.y,st)+.49,mt=it(P[ht],P[ht+1],X-ht),gt=nt(mt,j.y,F.y)+.104,Vt=nt(gt,yt+lt(gt-yt,-2.73,2.98)*pt(1,st*w*.24,(1-st)*w*.24));if(q){let[k,Tt]=H,xt=U?nt(B,Vt):B,vt=U?xt:Vt,ct=(N,I)=>V(N.x,I,N.z),ne=ct(k,xt),It=ct(Tt,xt),Wt=ct(j,vt),qt=ct(F,vt);c.q(ne,Wt,qt,It,z),U&&(B<Vt?c.q(ne,It,ct(Tt,B-.057),ct(k,B-.057),p):c.q(Wt,qt,ct(F,Vt-.057),ct(j,Vt-.057),p));let Dt=U?.43:.87;if(l.q(ct(k,k.y-.59),ct(j,j.y-.59),Wt,ne,d,Dt,1.2),l.q(ct(Tt,Tt.y-.59),ct(F,F.y-.59),qt,It,d,Dt,1.2),!U)for(let[N,I,$]of[[ne,Wt,1],[It,qt,-1]]){let dt=V(-M*.19*$,.089,y*.19*$);h.q(N,I,I.clone().add(dt),N.clone().add(dt),f)}}H=[j,F],B=Vt}_.degree++,_.outward||b.degree++,u++,u%39===0&&x()}function x(){Ka(l,s,gM),Ka(c,s,xM),Ka(h,s,vM)}for(let _ of o)m(_);for(let _ of n){let b=[];_.degree=0;for(let T of t){let y=T.x-_.x,M=T.z-_.z,A=Je(y,M);if(A>57||A<.1)continue;let S=y/A,w=M/A,E=S*_.outward.x+w*_.outward.z;E<-.635||W(_.y-T.y)>A*.69||b.push({a:_,b:T,d:A,x:S,z:w,cost:A+W(_.y-T.y)*1.32-4*E})}b.sort((T,y)=>T.cost-y.cost);for(let T of b)if(m(T),_.degree)break}return x(),u}de();Kt();function _M(s){let t=Zt(1011+839*s),e=new oe,i=tt(16777215),n=.12+.23*t(),r=t()*.39-.185,o=.18*(t()-.5),a=.19*(2*t()-1),l=8,c=[];for(let m=0;m<l;m++){let x=(m-.5+(t()-.5)*.51)*kt/l,_=y=>Math.sign(y)*Math.pow(W(y),.58),b=_(Z(x))*(.48+t()*.126),T=_(ft(x))*(.46+t()*.12);c.push({x:b,z:T,shear:.22*(.5-t()),split:t()>.79?.13+.12*t():0})}let h=[[-.68,.59,.54],[-.12-t()*.16,1,.84],[.5-n,.94,1.04],[.5,.48+t()*.38,1.18]];s%3===2&&h.splice(2,0,[.064,.889,.67]);let u,d;for(let m=0;m<h.length;m++){let[x,_,b]=h[m],T=m===h.length-1,y=c.map(({x:A,z:S,shear:w,split:E})=>{let C=_+(.5-t())*.143-(m===2?E:0);return V(A*C+o*x,x+A*r-S*.123+w*(T?.58:1)+(t()-.5)*.103,S*C+a*x-.173*x)}),M=i.clone().multiplyScalar(b);if(u)for(let A=0;A<l;A++){let S=(A+1)%l;e.q(u[A],u[S],y[S],y[A],d,1,1,M)}if(T||!u){let A=e.v(o*x,x+(T?.046:-.088),a*x,M);for(let S of y)e.v(S.x,S.y,S.z,M);for(let S=0;S<l;S++){let w=A+S+1,E=A+1+(S+1)%l;e.i.push(A,T?w:E,T?E:w)}}u=y,d=M}let f=e.geometry(),p=f.attributes.position,v=f.attributes.normal,g=new Map;for(let m=0;m<p.count;m++){let x=V().fromBufferAttribute(p,m).toArray().map(_=>_.toFixed(4)).join("_");g.has(x)||g.set(x,[]),g.get(x).push(m)}for(let m of g.values()){let x=V();for(let _ of m)x.add(V().fromBufferAttribute(v,_));x.normalize();for(let _ of m){let b=V().fromBufferAttribute(v,_).lerp(x,.29).normalize();v.setXYZ(_,b.x,b.y,b.z)}}return f}function Pv(s,t,e,i,n,r,o,a){let l=Zt(548442),c=$t("crag",{side:Ut}),h=Array.from({length:6},(g,m)=>new Ze(_M(m),c)),u=tt(11188931),d=tt(7432551),f=tt(12295286),p=0;function v(g,m){let x=e(g,m,3.8);if(x.grade<.51)return;let _=i(g,m),b=ae(g*.014+8.2,m*.018)+.46*ae(g*.032-.6,m*.041),T=rt(.62,1.07,x.grade+b*.34-.23*_);if(l()>.61*T||r(g,m,x.grade,_)>.43)return;let y=Ne(g,m);if(y.d<12||y.d<24&&mi(y.s,7)||n(g,m,3.8))return;let M=Nm(-x.x,-x.z),A=ft(M),S=Z(M),w=pt(6.61+l()**1.11*15.1,1.02*(y.d-8.56)),E=u.clone().lerp(f,rt(-.73,.57,ae(g*.009,m*.008))).lerp(d,.114+l()*.38),C=.153*ae(g*.002,m*.003)+.17*(l()-.5),R=.258+l()*.16,P=1+wt(l()*2.71+.6*T),D=l()>.5?-1:1;for(let U=0;U<P;U++){let O=(U?(.14+.28*U)*D:0)*w,z=(U?.254*(l()-.3):0)*w,H=g+O*A+z*S,B=m-O*S+z*A,q=w*(U?.31+.49*l():.88+.22*l());if(U&&(Ne(H,B).d<8.94+q*.69||n(H,B,.52*q)))continue;let st=t(H,B),et=q*R,Q=q*(.186+l()*.196+pt(1.1,x.grade-.46)*.354),j=E.clone().multiplyScalar((.85+l()*.38)*2.03),F=M+.21*ae(g*.04,m*.037)+.46*(l()-.5);if(h[wt(l()*h.length)].place(H,st-Q*(.199+.279*l()),B,q,Q,et,F,j,-.13-l()*.145,C+(l()-.5)*.196),p++,l()<.77){let X=H+.26*q*A*D-.15*et*S,ht=B-.26*q*S*D-.15*et*A;!n(X,ht,1)&&Ne(X,ht).d>10.8&&o(X,ht,pt(5.6,q*(.34+l()*.31)))}}}for(let g=-3;g<3;g++)for(let m=-2;m<2;m++){for(let x=0;x<805;x++)v((g+l())*325,(m+l())*404);for(let x of h){let _=x.finish(s,!1,!0);_&&(_.name="Exposed bedrock",a(_))}}return p}de();Kt();function bM(){let s=Ad,t=new DataView(s.buffer),e=0,i=()=>{let r=t.getFloat32(e,!0);return e+=4,r},n=[];for(let r=0;r<3;r++){let f=function(S,w,E){let C=w*h,R=nt(0,C-.13)*1.38;return V(S*c-R*u,C,E*c-R*d)},o=t.getUint16(e,!0),a=t.getUint16(e+2,!0),l=t.getUint16(e+4,!0);e+=8;let c=i(),h=i(),u=[.013,.05,.048][r],d=[-.031,.181,.241][r],p=[],v=[],g=[],m=[],x=[];for(let S=0;S<o;S++){let w=f(t.getInt16(e,!0)/6200,t.getInt16(e+2,!0)/6200,t.getInt16(e+4,!0)/6200);p.push(...w.toArray()),g.push(t.getInt8(e+6)/127,t.getInt8(e+7)/127,t.getInt8(e+8)/127),m.push(t.getInt16(e+10,!0)/4096,t.getInt16(e+12,!0)/4096);let E=.47+.57*lt(w.y*5.2);x.push(E,E,E),e+=14}for(let S=0;S<a;S++,e+=2)v.push(t.getUint16(e,!0));let _=an(p,v,x,m,g),b=new oe;for(let S=0;S<l*l;S++){let w=i(),E=i(),C=i(),R=i(),P=i(),D=ft(R),U=Z(R),O=f(w,E,C),z=tt(16777215),H=V(O.x,.52*(O.y-.26),O.z),B=.49+.41*lt((O.y-.34)*1.33)+.59*pt(1,H.length()*1.83);for(let q=0;q<3;q++){let st=b.p.length/3;for(let[et,Q]of[[0,0],[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let j=et?0:.041*Z(S*3.38+q),F=q===1?j:et,X=q<2?Q:j,ht=q===0?j:q===1?-et:-Q,yt=(D*F+U*ht)*P,mt=(D*ht-U*F)*P,gt=f(w+yt,E+P*X,C+mt),Vt=H.clone().multiplyScalar(.85).add(V(yt*.46,.126+X*P*.271,mt*.46)).normalize(),k=z.clone().multiplyScalar(B*(1+X*.321)),Tt=(.5+et*.987+S%l)/l,xt=1-(.5-Q*.987+wt(S/l))/l;b.v(gt.x,gt.y,gt.z,k,(Tt+q)/3,xt,Vt)}for(let et=0;et<4;et++)b.i.push(st,st+1+et,st+1+(et+1)%4)}}let T=b.geometry(),y=$t("bough",{map:Ii["leaves"+r],side:Ut,alphaTest:.275});y.shadowSide=Ut;let M=$t("bark",{map:Ii["bark"+r],side:Ut}),A=En(r,!0,"copse");n.push({branches:T,trunk:_,bark:M,mat:y,proxy:A})}if(e!==s.length)throw Error("Damaged tree geometry");return n}function Dv(s,t){let e=bM(),i=new Map,n=new Map,r=()=>e.map(u=>({bark:new Ze(u.trunk,u.bark),leaf:new Ze(u.branches,u.mat)})),o=0;function a(u,d,f,p,v,g,m,x,_,b,T){if(u>2||g<2.66||v<2.37)return!1;let y=Ne(d,p);if(y.d>38||y.d<7.014+.64*nt(v,m)||y.d>23&&g<4)return!1;let M=wt(y.s/41),A=wt(M/5);i.has(M)||i.set(M,{bounds:new xn,group:r()});let S=i.get(M);S.bounds.expandByPoint(V(d,f,p)),n.has(A)||n.set(A,e.map(P=>new Ze(P.proxy.geo,P.proxy.mat)));let{bark:w,leaf:E}=S.group[u],C=n.get(A)[u],R=_.clone().multiplyScalar(.985);return w.place(d,f,p,v,g,m,x,tt(13682359),b,T),E.place(d,f,p,v,g,m,x,R,b,T),C.place(d,f,p,v,g,m,x,_,b,T),o++,!0}function l(){for(let u of i.values()){u.near=Te(s),u.near.name="Branch meshes";for(let{bark:d,leaf:f}of u.group)d.finish(u.near),f.finish(u.near);u.near.visible=!1,u.group=null}for(let u of n.values())for(let d of u){let f=d.finish(s,!1,!0);f&&(f.name="Roadside trees",t(f))}return n.clear(),o}function c(){for(let u of i.values())u.near.visible=!1}function h(u,d,f=!1){St.uGroveEye.value.set(u.x,u.y,u.z,f?42:d?69:106);let p=St.uGroveEye.value.w+1.5;for(let{bounds:v,near:g}of i.values())g.visible=v.distanceToPoint(u)<p}return{plant:a,finish:l,reset:c,update:h}}de();Kt();Do();var Id=new Map;function Lv(s,t,e){let i=s*8192+t*8+e;if(Id.has(i))return Id.get(i);let n=[],r=(h,u)=>u*s+h;function o(h){let u=[0];for(let d=e;d<h-1;d+=e)(e===1||d!==h-2)&&u.push(d);return u.push(h-1),u}let a=o(s),l=o(t);for(let h=1;h<l.length;h++)for(let u=1;u<a.length;u++){let d=a[u-1],f=l[h-1],p=a[u],v=l[h];if(p-d<2||v-f<2)for(let g=f;g<v;g++)for(let m=d;m<p;m++){let x=r(m,g);n.push(x,x+s,x+s+1,x,x+s+1,x+1)}else if(d===0||f===0||p===s-1||v===t-1){let g=r(d+p>>1,f+v>>1),m=r(d,f),x=(_,b)=>{let T=r(_,b);n.push(g,m,T),m=T};if(d===0)for(let _=f+1;_<v;_++)x(d,_);if(x(d,v),v===t-1)for(let _=d+1;_<p;_++)x(_,v);if(x(p,v),p===s-1)for(let _=v-1;_>f;_--)x(p,_);if(x(p,f),f===0)for(let _=p-1;_>d;_--)x(_,f);x(d,f)}else n.push(r(d,f),r(d,v),r(p,v),r(d,f),r(p,v),r(p,f))}let c=new xr(n,1);return Id.set(i,c),c}function Uv(s,t){return Lv(s,t,1)}function wM(s,t,e,i){let n=s.geometry;n.computeBoundingBox(),n.computeBoundingSphere();let r=[n];for(let o of[2,4,7]){let a=new qe;for(let l in n.attributes)a.setAttribute(l,n.getAttribute(l));a.setIndex(Lv(t,e,o)),a.boundingBox=n.boundingBox,a.boundingSphere=n.boundingSphere,r.push(a)}return r}var tu=128,Pd=tu/4,Nr=[46,70,100,134,176,223,278,340,419,517,655,825,1081,1472,1924],eu=class{constructor(t){this.grid=t,this.groups=[],this.pos=V(0,-1e6,0),this.profiles=Array.from({length:4},()=>Nr.map(()=>new Float32Array(tu)))}watch(t,e=0,i=0,n=4){if(!t)return;let r=e?wM(t,e,i,n):null,o;t.isInstancedMesh?(t.computeBoundingBox(),t.computeBoundingSphere(),o=t.boundingBox):(t.geometry.boundingBox||t.geometry.computeBoundingBox(),o=t.geometry.boundingBox);let a=n===4?2:n===2?1:0;this.groups.push({box:o,o:t,levels:r,maxLevel:a})}reset(){for(let{o:t,levels:e}of this.groups)t.visible=!0,e&&(t.geometry=e[0]);this.pos.y=-1e6}skyline(t){let{grid:e,pos:i}=this,n=t>=2,r=t%2?-1:1,o=this.profiles[t],a=n?i.z:i.x,l=n?i.x:i.z,c=n?bi:_i,h=n?ns:is,u=n?is:ns,d=n?1:Me;for(let f=0;f<Nr.length;f++){let p=se(h(a+r*Nr[f])),v=o[f],g=(c[p]-a)*r;if(g<12){v.fill(-1e8);continue}let m=n?Me*p:p,x=wt(u(l-2*g));for(let _=0;_<tu;_++){let b=u(l+((_+1)/Pd-2)*g),T=1/0;for(let M=x;M<=Math.ceil(b);M++)T=pt(T,e[m+M*d]);let y=(T-i.y-4.8)/(g+(T>i.y+4.8?2:-2));v[_]=f?nt(o[f-1][_],y):y,x=wt(b)}}}blocked(t,e,i,n,r,o){if(e<91)return!1;let a=Nr.length-1;for(;a>=0&&Nr[a]+34>=e;)a--;if(a<0)return!1;let l=(2+pt(n/e,n/i)-11/pt(e,Nr[0]))*Pd,c=(2+nt(r/e,r/i)+11/pt(e,Nr[0]))*Pd;if(l<.1||c>tu-.1)return!1;let h=(o+1.89)/(o+1.89>0?e-7:i+7),u=this.profiles[t][a];for(let d=wt(l);d<=wt(c);d++)if(u[d]<=h)return!1;return!0}update(t,e,i=!1){let n=this.pos;if(n.distanceToSquared(t)<5.76&&e===this.lite&&i===this.compact)return;this.lite=e,this.compact=i,n.copy(t);for(let l=0;l<4;l++)this.skyline(l);let r=0,o=0,a=0;for(let{o:l,box:c,levels:h,maxLevel:u}of this.groups){let d=c.min.x-n.x,f=c.max.x-n.x,p=c.min.z-n.z,v=c.max.z-n.z,g=nt(d,-f,0),m=nt(p,-v,0),x=c.max.y-n.y,_=g>m?this.blocked(d>0?0:1,g,nt(f,-d),p,v,x):this.blocked(p>0?2:3,m,nt(v,-p),d,f,x);if(l.visible=!_,_){r++;continue}if(!h)continue;let b=g*g+m*m,T=b<(i?85:e?201:375)**2?0:b<(i?213:e?474:847)**2?1:2;i&&b>686**2&&u>0&&(T=3);let y=i?u===0&&b<442**2?1:3:u;l.geometry=h[pt(T,y)],T===0?o++:a++}this.last={hidden:r,detailed:o,soft:a,total:this.groups.length}}};de();Kt();function Dd(s){let t=s.getAttribute("normal");if(t?.array instanceof Float32Array&&!t.normalized){let e=t.array,i=new Int8Array(e.length);for(let n=0;n<e.length;n++)i[n]=Math.round(Math.min(1,Math.max(-1,e[n]))*127);s.setAttribute("normal",new Fe(i,t.itemSize,!0))}for(let e of["color","uv"]){let i=s.getAttribute(e);if(!(i?.array instanceof Float32Array)||i.normalized||i.isInterleavedBufferAttribute)continue;let n=i.array,r=0,o=0;for(let a=0;a<n.length;a++)n[a]<r&&(r=n[a]),n[a]>o&&(o=n[a]);if(r>=0&&o<=1){let a=e==="color"?new Uint8Array(n.length):new Uint16Array(n.length),l=e==="color"?255:65535;for(let c=0;c<a.length;c++)a[c]=Math.round(n[c]*l);s.setAttribute(e,new Fe(a,i.itemSize,!0))}else if(e==="color"&&o<=128&&r>=-128){let a=new fa(n.length,i.itemSize);for(let l=0;l<n.length;l++)a.array[l]=ha.toHalfFloat(n[l]);s.setAttribute(e,a)}}}var iu={ivy:[31,0,!1],bark:[42,0,!1],bough:[42,0,!1],herb:[47,0,!1],rockBody:[72,0,!1],crag:[287,0,!1],terrain:[1/0,1/0,!0],tree:[762,128,!0],copse:[433,181,!1],garden:[402,0,!1],concrete:[252,86,!0],steel:[197,107,!0],stone:[317,74,!0],bank:[237,89,!0],terrace:[389,0,!1],house:[1256,423,!0],window:[1256,136,!1],lane:[542,131,!1],pennant:[257,157,!1],road:[1/0,1/0,!1],sky:[1/0,1/0,!1],default:[225,104,!0]};function SM(s){if(s.name==="Highland canopy")return iu.tree;if(s.name==="Upland gardens")return[283,0,!1];let t=s.material.userData.surfaceKind;return t==="tree"&&s.isInstancedMesh&&s.geometry.attributes.position.count>50?[79,54,!1]:s.material.isShaderMaterial||s.isSprite||!s.frustumCulled?iu.sky:iu[t]||iu.default}var MM=new Set(["bark","bough","ivy","herb","crag","rockBody"]);function TM(s,t){let e=s.instanceMatrix,i=s.instanceColor,n=s.count,r,o;function a(d,f){if(!d||!f)return;let p=Math.max(f*d.itemSize,d.updateRanges[0]?.count||0);d.clearUpdateRanges(),d.addUpdateRange(0,p),d.needsUpdate=!0}let l=e.array,c=i?.array;return{select:d=>{r||(r=e.clone().setUsage(jn),o=i?.clone().setUsage(jn)),s.instanceMatrix!==r&&(s.instanceMatrix=r,s.instanceColor=o||null);let f=r.array,p=o?.array,v=0,g=!1;for(let m=0;m<n;m++){let x=m*16,_=v*16,b=d.x-l[x+12],T=d.y-l[x+13],y=d.z-l[x+14];if(!(b*b+T*T+y*y>t*t)){if(f[_+12]!==l[x+12]||f[_+13]!==l[x+13]||f[_+14]!==l[x+14]||v>=s.count){for(let M=0;M<16;M++)f[_+M]=l[x+M];if(p)for(let M=0;M<3;M++)p[v*3+M]=c[m*3+M];g=!0}v++}}g&&(a(r,v),a(o,v)),s.count=v},reset:()=>{s.instanceMatrix=e,s.instanceColor=i,s.count=n}}}var nu=class{constructor(t,e=!1,i=null){let n=new Set;this.scene=t,this.objects=[],this.primaryOnly=[],this.prev=V(0,-1e5,0),t.updateMatrixWorld(!0),t.traverse(r=>{if(!r.isMesh||!r.geometry?.attributes.position||!r.frustumCulled||r.material.isShaderMaterial)return;e&&r.geometry.attributes.position.count>=100&&!n.has(r.geometry)&&(Dd(r.geometry),n.add(r.geometry));let[o,a,l]=SM(r),c=r.isInstancedMesh?r:r.geometry;c.boundingBox||c.computeBoundingBox(),c.boundingSphere||c.computeBoundingSphere();let h=c.boundingBox.clone().applyMatrix4(r.matrixWorld),u=r.material.userData.surfaceKind,d=r.isInstancedMesh&&MM.has(u)&&r.count>1?TM(r,o):null;this.objects.push({o:r,bounds:h,distance:o,reflected:a,shade:l,roots:d,mask:r.layers.mask,cast:r.castShadow,on:!0,wet:!0})}),this.views=i?.bindMobile(this.objects),this.active=!1}reset(){if(this.active){this.views?.reset();for(let{o:t,cast:e,roots:i,mask:n}of this.objects)i?.reset(),t.castShadow=e,t.layers.mask=n;this.active=!1,this.primaryOnly.length=0,this.prev.y=-1e5}}update(t,e){if(!e){this.reset();return}if(!(this.prev.distanceToSquared(t)<4)){this.active=!0,this.prev.copy(t),this.primaryOnly.length=0;for(let i of this.objects){let{o:n,bounds:r,distance:o,reflected:a,shade:l,roots:c,cast:h,mask:u}=i,d=r.distanceToPoint(t);c&&d<=o&&c.select(t),i.on=d<=o&&(!n.isInstancedMesh||n.count>0),i.wet=i.on&&a>0&&d<a,i.on&&!i.wet&&this.primaryOnly.push(i),n.castShadow=h&&l&&d<140,n.layers.mask=i.on?u:0}this.views?.update()}}secondary(t){if(this.active){this.views?.secondary(t);for(let e of this.primaryOnly)e.o.layers.mask=t?0:e.mask}}};Kt();Do();var kv=[[-647,458,-511,430],[646,174,756,83],[-271,-544,-419,-399],[-295,-605,54,-596],[278,538,449,471],[103,-158,227,-161],[163,374,204,253],[-350,736,-181,614],[-36,-500,44,-592],[363,-290,544,-383],[376,209,382,345],[-474,-260,-284,-297],[554,680,644,608],[-698,656,-588,699],[-652,-626,-510,-512],[-104,165,20,140],[-26,-360,161,-383],[-450,-55,-385,-151],[-466,465,-260,414],[49,125,351,107],[353,-139,476,-176],[271,623,369,683],[-191,-226,68,-79],[591,-456,740,-568],[-434,275,-330,211],[-273,-529,-164,-474],[-533,726,-399,695],[234,-400,272,-267],[-278,294,-72,353],[-120,685,165,639],[-686,-384,-457,-205],[278,460,496,444],[-210,-354,-26,-360]],Nv=[];for(let s=-2;s<=2;s++)for(let t=-2;t<=2;t++)(W(s)+W(t)===1||W(s*t)===1||W(s*t)===2)&&Nv.push([s*2+Me*t*2,Je(s,t)*4]);var Ld=class{constructor(){this.nodes=[]}put(t,e){let i=this.nodes,n={index:t,f:e},r=i.length;for(;r;){let o=r-1>>1;if(i[o].f<=e)break;i[r]=i[o],r=o}i[r]=n}take(){let t=this.nodes,e=t[0].index,i=t.pop();if(t.length){let n=0;for(;;){let r=n*2+1;if(r>=t.length||(r+1<t.length&&t[r+1].f<t[r].f&&r++,t[r].f>=i.f))break;t[n]=t[r],n=r}t[n]=i}return e}};function Ud(s,t,e,i,n){let r=t*Rt,o=n*e*Z(r)*(i?1.19:1.47),a=e*ft(r)*(1+.42*Z(r));return V(s.x+s.u*a-s.v*o,s.y,s.z+s.v*a+s.u*o)}function zv(s,t){let{occupied:e,contact:i,footprint:n}=t,r=new Int8Array(s.length),o=new Float32Array(s.length),a=new Uint8Array(s.length),l=new Int32Array(s.length),c=[],h=new Uint8Array(s.length),u=y=>_i[y%Me],d=y=>bi[y/Me|0],f=y=>{if(r[y])return r[y]===1;let M=u(y),A=d(y),S=W(M)<848&&W(A)<746&&!e(M,A,5.04);if(S){let w=Ne(M,A);S=w.d>12.4&&(!mi(w.s,9)||w.d>24)}return r[y]=S?1:-1,S};function p(y,M){let A=1/0,S=-1;for(let w=-20;w<=20;w+=4)for(let E=-20;E<=20;E+=4){let C=Wh+2*se((y+w)*.25)+(qh+2*se((M+E)*.25))*Me,R=(u(C)-y)**2+(d(C)-M)**2;R<A&&f(C)&&(A=R,S=C)}return S}let v=y=>h[y]>12,g=(y,M)=>Ts(s,y,M);function m(y,M,A){if(y<0||M<0||y===M)return;let S=u(M),w=d(M),E=new Ld,C=D=>1.14*Je(u(D)-S,d(D)-w)+.82*W(s[M]-s[D]),R=C(y)*3.5+50;E.put(y,0),o[y]=0,a[y]=A,l[y]=-1;let P=0;for(;E.nodes.length&&P++<16100;){let D=E.take();if(D===M){let O=[];for(let z=M;z!==-1;z=l[z])O.push({x:u(z),y:s[z],z:d(z)});return O}if(a[D]===A+128)continue;a[D]=A+128;let U=l[D];for(let[O,z]of Nv){let H=D+O;if(a[H]===A+128||!f(H))continue;let B=W(s[D]-s[H])/z;if(B>.722||v(H))continue;let q=(D+H)*.5;if(i[q]>23||e(u(q),d(q),4.375)||h[q]>6||W(s[q]-(s[D]+s[H])*.5)>1.57)continue;let st=0;if(U>=0){let Q=u(D)-u(U),j=d(D)-d(U);if(st=1-(Q*(u(H)-u(D))+j*(d(H)-d(D)))/(z*Je(Q,j)),st>1.13)continue}let et=o[D]+z*(1+B*B*4.1+nt(0,B-.255)**2*32)+st*11;et>R||a[H]===A&&et>=o[H]||(a[H]=A,l[H]=D,o[H]=et,E.put(H,et+C(H)))}}}function x(y){if(!y||y.length<6)return;for(let R=0;R<3;R++)y=y.map((P,D)=>{if(!D||D===y.length-1)return P;let U=y[D-1],O=y[D+1],z=P.x*.52+.24*(U.x+O.x),H=P.z*.52+.24*(U.z+O.z);if(e(z,H,4.49))return P;let B=it((U.y+P.y*2+O.y)*.25,g(z,H),.26);return{x:z,y:lt(B,g(z,H)-.75,g(z,H)+.75),z:H}});let M=[],A=0,S=0,w=0;for(let R=1;R<y.length;R++){let P=y[R-1],D=y[R],U=Je(D.x-P.x,D.z-P.z),O=Math.ceil(U/1.13),z=W(P.y-D.y)/U;S=nt(S,z),z>.323&&(w+=U);for(let H=0;H<O;H++){let B=H/O,q=it(P.x,D.x,B),st=it(P.z,D.z,B);if(e(q,st,3.674)||Ne(q,st).d<10.75)return;M.push({x:q,z:st,y:it(P.y,D.y,B),run:A+U*B})}A+=U}if(M.push({...y.at(-1),run:A}),S>.802||w>.361*A)return;let E=S>.405||w>A*.083,C=E?1.21:2.12;for(let R=0;R<M.length;R++){let P=M[nt(R-1,0)],D=M[pt(R+1,M.length-1)],U=M[R],O=Je(D.x-P.x,D.z-P.z);U.u=(D.z-P.z)/O,U.v=(P.x-D.x)/O;let z=se(is(U.x)),H=se(ns(U.z));for(let B=H-6;B<=H+6;B++)for(let q=z-6;q<=z+6;q++){let st=q+B*Me,et=_i[q]-U.x,Q=bi[B]-U.z,j=Je(et,Q)-C;if(j>9.9)continue;let F=lt(se(107-10*j),1,255);F<=h[st]||(h[st]=F)}}c.push({route:M,radius:C,foot:E,length:A,maxGrade:S})}for(let y=0;y<kv.length;y++){let[M,A,S,w]=kv[y];x(m(p(M,A),p(S,w),y+1))}let _=s.slice(),b=new Float32Array(s.length);for(let{route:y,radius:M}of c)for(let A of y){let S=se(is(A.x)),w=se(ns(A.z));for(let E=w-3;E<=w+3;E++)for(let C=S-3;C<=S+3;C++){let R=C+E*Me,P=_i[C]-A.x,D=bi[E]-A.z;if(n[R]||Je(P,D)>6.2)continue;let U=1-rt(1.47,4.44,Je(P,D)-M);if(U<=0||Ne(_i[C],bi[E]).d<8.91)continue;let O=18*U-Je(P,D);b[R]&&O<=b[R]||(b[R]=O,s[R]=it(_[R],A.y-.468,U))}}for(let y of c){let{route:M,radius:A,foot:S}=y;for(let E of M){let C=E.y;for(let R=-10;R<=10;R++){let P=A*R*.1;C=nt(C,g(E.x+E.u*P,E.z+E.v*P)+.126)}E.y=C}for(let E of[-1,1]){let C=E<0?M[0]:M.at(-1);for(let R=0;R<=32;R++)for(let P=1;P<=4;P++){let D=Ud(C,R/32,P*A*.25,S,E);C.y=nt(C.y,g(D.x,D.z)+.117)}}let w=S?.791:.405;for(let E=1;E<M.length;E++){let C=M[E],R=M[E-1];C.y=nt(C.y,R.y-w*(C.run-R.run))}for(let E=M.length-2;E>=0;E--){let C=M[E],R=M[E+1];C.y=nt(C.y,R.y-w*(R.run-C.run))}y.maxGrade=0;for(let E=1;E<M.length;E++){let C=M[E],R=M[E-1];y.maxGrade=nt(y.maxGrade,W(C.y-R.y)/(C.run-R.run))}}function T(y,M,A=0){return Ts(h,y,M)>101-10*pt(A,9.4)}return{paths:c,taken:T}}Kt();Do();function Fv(s,t){let e=Zt(261755),i=[],n=[],r=[],o=36,a=new Map;function l(y,M){return Math.floor(y/o)*2e3+Math.floor(M/o)}function c(y){let M=l(y.x,y.z);for(let A=-1;A<=1;A++)for(let S=-1;S<=1;S++){let w=M+A*2e3+S;a.has(w)||a.set(w,[]),a.get(w).push(y)}}function h(y,M,A=0){let S=a.get(l(y,M));if(!S)return!1;for(let w of S){let E=y-w.x,C=M-w.z;if(W(E*w.c-C*w.s)<w.w*.5+1.1+A&&W(E*w.s+C*w.c)<w.d*.5+1.2+A)return!0}return!1}function u(y,M){return Ts(s,y,M)}function d(y,M){let A=Ne(y,M);if(A.d<92)return A.d;let S=1e12;for(let w=10;w<De;w+=32){let E=Ht(w);S=pt(S,(E.x-y)**2+(E.z-M)**2)}return Math.sqrt(S)}function f(y,M,{toward:A,mosque:S=!1,round:w=!1,hamlet:E=!1,compact:C=!1,lock:R=0}={}){if(W(y)>938||W(M)>812)return;let P=Ne(y,M);if(P.d<16||P.d<37&&mi(P.s,18))return;let D=u(y+5,M)-u(y-5,M),U=u(y,M+5)-u(y,M-5),O=Je(D,U)*.1;if(O>(S?.77:w?.66:E?.73:.61)||Ts(t,y,M)>22)return;let z=A??Math.atan2(-D,-U)+.35*(e()-.5),H=ft(z),B=Z(z),q=S?14.86:w?9.84:C?7.1+e()*4.44:7.8+e()*8.41,st=S?11.32:w?9.84:C?6.03+e()*2.81:6.73+e()*5.49,et=Je(q,st)*.5+.83;if(P.d<et+9.6||h(y,M,et+2.52)||a.get(l(y,M))?.some(gt=>Je(y-gt.x,M-gt.z)<et+gt.r+2.32))return;let j=1e5,F=-1e5,X=0;for(let gt=-1;gt<=1;gt++)for(let Vt=-1;Vt<=1;Vt++){let k=gt*(q*.5+.33),Tt=Vt*(st*.5+.48),xt=y+k*H+Tt*B,vt=M-k*B+Tt*H,ct=u(xt,vt);if(j=pt(j,ct),F=nt(F,ct),X+=ct/9,P.d<35&&Ne(xt,vt).d<10.35)return}if(F-j>(w?6.2:S?8.81:E?7.44:6.95))return;let ht=it(X,j,.093),yt=S?2:w?3:R||1+wt(Math.pow(e(),1.24)*(C?2.69:3.52)),mt={x:y,z:M,y:ht,r:et,w:q,d:st,ry:z,c:H,s:B,near:d(y,M),mosque:S,round:w,stories:yt,grade:O,seed:wt(e()*1e8)};return c(mt),r.push(mt),w?n.push(mt):i.push(mt),mt}function p(y,M,A){for(let S=0;S<40;S++){let w=Ht(y+(S?e()-.5:0)*pt(82,3*S+4),M*(S===0?24:20+e()*(S>19?29:11))),E=-w.yaw+(M<0?0:Rt);if(f(w.x,w.z,{toward:E,mosque:!A,round:A}))return}}for(let[y,M]of[[280,-1],[1854,1],[3252,-1],[4721,1],[6123,-1]])p(y,M,!1);for(let[y,M]of[[762,-1],[1661,-1],[2694,-1],[3618,1],[4483,-1],[5564,1],[5907,1],[6691,1]])p(y,M,!0);function v(y,M,A,S=53){let w=0;for(let E=0;E<A*9&&w<A;E++){let C=e()*kt,R=Math.sqrt(e())*S;f(y+Z(C)*R,M+ft(C)*R*.862,{hamlet:!0,compact:e()<.65})&&w++}}for(let[y,M,A,S]of[[-491,485,6,53],[-519,427,4,36],[-353,337,6,60],[-493,363,4,46],[420,10,7,67],[486,-9,5,50],[408,-181,6,46],[-619,309,5,40],[579,322,6,46],[178,251,6,61],[384,258,6,61],[-307,-271,6,71],[-220,160,7,46],[141,-121,8,67],[-428,-27,8,56]])v(y,M,A,S);for(let[y,M,A]of[[230,-1,5],[574,-1,4],[1210,-1,6],[1819,1,6],[2335,-1,6],[2795,1,4],[3255,1,7],[4148,-1,4],[4794,1,8],[5141,-1,6],[6053,1,6],[6607,-1,6]])for(let S=-A;S<=A;S++){let w=Ht(y+S*19,M*(18+e()*12));f(w.x,w.z,{toward:-w.yaw+(M<0?0:Rt)})||(w=Ht(y+S*19+3,M*(31+e()*21)),f(w.x,w.z,{compact:!0}))}for(let y=0;y<73;y++){let M=Ht((y+.33*e())/73*De,(e()>.5?1:-1)*(62+147*e()));v(M.x,M.z,4+wt(7*e()),43+30*e())}for(let y=0;y<61;y++){let M=(e()-.5)*1820,A=(e()-.5)*1560;Ne(M,A).d>94&&v(M,A,3+wt(7*e()),38+28*e())}for(let[y,M]of[[-555,450],[-349,264],[502,416],[19,-461],[451,-119],[-235,-309],[375,228],[-436,-537]])for(let A=0;A<37;A++){let S=A*2.4,w=7.84*Math.sqrt(A),E=y+Z(S)*w,C=M+ft(S)*w;if(!n.some(R=>Je(E-R.x,C-R.z)<86)&&f(E,C,{round:!0,hamlet:!0}))break}for(let y of r){if(y.round||y.near>67)continue;let M=Ne(y.x,y.z),A=Ht(M.s),S=A.x-y.x,w=A.z-y.z,E=y.ry,C=Math.round((Math.atan2(S,w)-E)*2/Rt);y.ry+=C*Rt*.5,C%2&&([y.w,y.d]=[y.d,y.w]),y.c=ft(y.ry),y.s=Z(y.ry)}let g=new Set;for(let y of r){if(W(y.x)>887||W(y.z)>758){g.add(y);continue}for(let M of a.get(l(y.x,y.z))){if(M===y)break;if(g.has(M))continue;let A=M.x-y.x,S=M.z-y.z,w=W(y.y-M.y);if(w<5)continue;let E=Je(A,S),C=R=>(W(A*R.c-S*R.s)*R.w+W(A*R.s+S*R.c)*R.d)*.5/E;E-C(y)-C(M)<3+w*.587&&g.add(y)}}for(let y of[i,n,r,...a.values()])for(let M=y.length-1;M>=0;M--)g.has(y[M])&&y.splice(M,1);let m=new Uint8Array(s.length),x=new Uint8Array(s.length),_=new Float32Array(s.length).fill(1/0),b=s.slice();for(let{x:y,z:M,r:A,y:S,w,d:E,c:C,s:R}of r){let P=A+9,D=w*.5+.719,U=E*.5+.719,O=W(C)*D+W(R)*U+2,z=W(R)*D+W(C)*U+2,H=W(C+R)*D+W(C-R)*U+2,B=.719+2*nt(W(C),W(R),W(C-R)),q=.719+2*nt(W(C),W(R),W(C+R)),st=wt(is(y-P)),et=Math.ceil(is(y+P)),Q=wt(ns(M-P)),j=Math.ceil(ns(M+P));for(let F=Q;F<=j;F++)for(let X=st;X<=et;X++){let ht=_i[X]-y,yt=bi[F]-M,mt=W(ht*C-yt*R)-w*.5,gt=W(ht*R+yt*C)-E*.5,Vt=Je(nt(0,mt),nt(0,gt));if(W(ht)<=O&&W(yt)<=z&&W(ht-yt)<=H&&mt<=B&&gt<=q&&(m[X+F*Me]=1),Vt>7.9)continue;let k=Ne(_i[X],bi[F]);if(k.d<9.4)continue;let Tt=(1-rt(2.44,7.75+ae(_i[X]*.19,bi[F]*.19)*.3,Vt))*rt(9.4,11,k.d),xt=X+F*Me;if(Vt>=_[xt])continue;_[xt]=Vt;let vt=S+lt(b[xt]-S,-.17,.13);s[xt]=it(b[xt],vt,Tt),x[xt]=nt(x[xt],Math.round(255*(1-rt(.2,4.3,Vt))))}}let T=[];for(let y=0;y<_.length;y++)_[y]>2.476&&_[y]<7.89&&T.push(y);for(let y=0;y<7;y++)for(let M of T){let A=(s[M-1]+s[M+1]+s[M-Me]+s[M+Me])*.25;s[M]=it(s[M],A,.58*rt(2.476,4.316,_[M])*(1-rt(5.2,7.88,_[M])))}for(let y of r){let M=1/0,A=-1/0;for(let S=0;S<=12;S++)for(let w of[-1,1])for(let E=0;E<2;E++){let C=S/6-1,R=(y.w*.5+.665)*(E?C:w),P=(y.d*.5+.665)*(E?w:C),D=u(y.x+R*y.c+P*y.s,y.z-R*y.s+P*y.c);M=pt(M,D),A=nt(A,D)}y.low=M,y.high=A,y.embed=nt(.48,y.y-y.low+.37)}return{homes:i,rounds:n,all:r,contact:x,occupied:h,footprint:m}}Do();var Ki,Si,su,rs;function je(s,t){return Ts(Si,s,t)}function kd(s,t){return Ts(su,s,t)/31}function Bv(s,t,e=3.5){let i=(je(s+e,t)-je(s-e,t))/(2*e),n=(je(s,t+e)-je(s,t-e))/(2*e);return{x:i,z:n,grade:Math.sqrt(i*i+n*n)}}function ru(s,t,e,i){let n=ae(s*.0079+14.34,t*.0081+3.71),r=ae(s*.0165+1.1,t*.0158+2.1),o=rt(-.026,.279,n*.72+r*.28+ae(s*.031,t*.027)*.14),a=(h,u,d,f)=>nt(0,1-((s-h)/d)**2-((t-u)/f)**2),l=nt(a(-570,466,104,60),a(-314,313,142,91),a(402,426,111,60),a(-41,-415,125,72),a(436,-184,85,55));return nt(o,rt(.19,.705,l+.16*r))*rt(.064,.224,e)*(1-rt(.741,1.131,e))*(1-rt(.63,.92,i))}function Ov(s,t=Td,e=!1){Si=t.h.slice(),su=t.wet,Ki=Fv(Si,su),Ki.access=zv(Si,Ki),rs=new eu(Si);let i=$t("terrain",{side:Ut}),n=tt(5736771),r=tt(8496459),o=tt(2516031),a=tt(1922613),l=tt(2380605),c=tt(9600075),h=tt(8364860),u=tt(),d=V(),f=Zt(247),p=84;for(let v=0;v<An-1;v+=p)for(let g=0;g<Me-1;g+=p){let m=pt(p,Me-g-1)+1,x=pt(p,An-1-v)+1,_=new Float32Array(m*x*3),b=new Float32Array(_.length),T=new Float32Array(_.length),y=new Float32Array(m*x*2),M=0;for(let C=v;C<v+x;C++)for(let R=g;R<g+m;R++,M++){let P=R+C*Me,D=_i[R],U=bi[C],O=Si[P],z=su[P]/31,H=nt(0,R-1),B=pt(Me-1,R+1),q=nt(0,C-1),st=pt(An-1,C+1),et=(Si[B+C*Me]-Si[H+C*Me])/(_i[B]-_i[H]),Q=(Si[R+st*Me]-Si[R+q*Me])/(bi[st]-bi[q]);d.set(-et,1,-Q).normalize();let j=Math.sqrt(et*et+Q*Q),F=ae(D*.006+13,U*.006-8),X=ae(D*.024-9,U*.021+5),ht=ae(D*.103,U*.077+4),yt=ru(D,U,j,z),mt=.23+.6*F+.59*X+.28*ht-.44*z+.16*d.z;u.copy(n).lerp(r,lt(mt)).lerp(o,lt(.41-mt)).lerp(a,rt(.23,.81,z)*.75),u.lerp(c,lt((.49*X+.28*ht+.47*F-.11)*.76)),u.lerp(h,yt*.55),u.lerp(l,rt(741,2410,nt(W(D),W(U)))*.62);let gt=0;if(R>9&&R<Me-10&&C>9&&C<An-10){let Tt=Si[P+2]+Si[P-2]+Si[P-Me*2]+Si[P+Me*2]-4*O,xt=Si[P+9]+Si[P-9]+Si[P-Me*9]+Si[P+Me*9]-4*O;gt=lt((Tt*.083+xt*.024)*pt(1,8/(_i[R+1]-D+bi[C+1]-U)),-.19,.47)}let Vt=j+.208*X+.161*ht+.25*F-.31*z;u.multiplyScalar((.84+.34*f()-gt)*(.98+.28*ae(D*.054+54,U*.051))*(1-Ki.contact[P]*.00235));let k=M*3;_[k]=D,_[k+1]=O,_[k+2]=U,b[k]=d.x,b[k+1]=d.y,b[k+2]=d.z,T[k]=u.r,T[k+1]=u.g,T[k+2]=u.b,y[2*M]=lt(Vt*.644),y[2*M+1]=yt}let A=new qe,S=(C,R,P=3)=>A.setAttribute(C,new Fe(R,P));S("position",_),S("normal",b),S("color",T),S("uv",y,2),A.setIndex(Uv(m,x)),e&&Dd(A);let w=Ee(s,A,i);w.name="Highland relief";let E=nt((_i[g+m-1]-_i[g])/(m-1),(bi[v+x-1]-bi[v])/(x-1));rs.watch(w,m,x,E<3?4:E<9?2:1)}return rs}var $s=(s,t,e=0)=>Ki.occupied(s,t,e)||Ki.access.taken(s,t,e);function Vv(s){let t=Zt(5438),e=Dv(s,A=>rs.watch(A)),i=[0,1,2,3].map(A=>En(A,!0)),n=[0,1,2,3].map(A=>En(A,!1)),r=[],o=tt(8175003),a=tt(15138786),l=tt(11790727),c=tt(14143108),h=tt(8965505),u=tt(7319196);function d(){return o.clone().lerp(a,t()*.91).multiplyScalar(.79+t()*.51)}function f(A,S,w,E,C,R,P,D=-1){let U=C*(.82+t()*.31),O=t()*Rt*2,z=.093*(t()-.5),H=.076*(t()-.5);D>=0&&e.plant(D,S,w,E,C,R,U,O,P,z,H)||A.place(S,w,E,C,R,U,O,P,z,H)}let p=Zt(68431);function v(A,S,w){let E=p()<.69?2:3,C=w*(.51+.39*p()),R=h.clone().lerp(c,p()*.67).lerp(u,p()*.54).multiplyScalar(.89+.79*p());f(i[E],A,je(A,S)-C*(E===2?.32:.15),S,w,C,R)}let g=Zt(179371),m=(A,S,w,E,C)=>{if(w<.971||E+.48*C<.012||g()>.5)return;let R=1+g()*3;for(let P=0;P<R;P++){let D=kt*g(),U=2+g()*6,O=2.3+g()*4,z=A+U*Z(D),H=S+U*ft(D);if(Ne(z,H).d>14&&!$s(z,H,.26*O)){let B=g()<.63?2:3,q=h.clone().lerp(u,g()*.83).lerp(c,g()*.31).multiplyScalar(1+g()*.4);i[B].place(z,je(z,H)-O*(B===2?.26:.11),H,O*1.49,O,O*1.37,g()*kt,q)}}},x=Pv(s,je,Bv,kd,$s,ru,v,A=>rs.watch(A));for(let A of i)rs.watch(A.finish(s,!1,!0));let _=0;for(let A=-9;A<9;A++)for(let S=-8;S<8;S++){let w=W(A+.5)>5||W(S+.5)>4,E=204;for(let C=0;C<(w?358:1464);C++){let R=(A+t())*E,P=(S+t())*E,D=Ne(R,P),U=D.d;if(U<11.91||U<24&&mi(D.s,2)||!w&&$s(R,P,.8))continue;let O=je(R,P),z=kd(R,P),H=.68*ae(R*.017+17,P*.018-7)+ae(R*.061,P*.069)*.37+.49*ae(R*.005-8.39,P*.006+4.8),B=w?.5:Bv(R,P).grade,q=rt(.78,1.65,B),st=w?0:ru(R,P,B,z),et=rt(857,1378,nt(W(R),W(P)));w||m(R,P,B,H,z);let Q=.691+.61*H+.39*z-.653*st-.126*q;if(t()>Q){!w&&st<.59&&t()<.29+q*.37&&v(R,P,2.4+t()*4.6);continue}let j=ae(R*.018+39,P*.015-15),F=rt(-.36,.793,.6*j-.34*z+.37*ae(R*.008+3,P*.011)),X=t()<.44?0:t()<.45+.21*j?1:2,ht=(.51+t()*.83)*(.9+.73*et+.14*nt(-.56,H)+z*.22)*(1-.139*q),yt=[9.4,10.2,6.94][X]*ht,mt=yt*[1.14,.87,1.24][X];if(!w){if(mt>4&&$s(R,P,.344*mt))continue;if(U<68){let Vt=(U-6.6)*1.74;O<D.y-.5&&U<35&&(Vt=pt(Vt,nt(1.9,(D.y-O+.71)*1.05))),mt>Vt&&(yt*=Vt/mt,mt=Vt)}}let gt=d().lerp(c,F*.71).lerp(u,(1-F)*.33).multiplyScalar((1-.37*et)*(X===1?1.09:1.29));if(f(i[X],R,O-.112*yt,P,mt,yt,gt,U<38?X:-1),!w&&t()<.42+H*.31){let Vt=R+mt*(t()-.5)*.91,k=P+mt*(t()-.5)*.91;!$s(Vt,k,.27)&&Ne(Vt,k).d>10.1&&v(Vt,k,mt*(.45+.36*t()))}_++}if(S%2!==0||S===-1)for(let C of i){let R=C.finish(s,!w,!w);R&&(R.name="Highland canopy",rs.watch(R))}}function b(A){let S=Te(s);for(let w of n)w.finish(S,!0,!0);r.push({o:S,p:Ht(A)})}for(let A=0;A<De;A++)if(A>0&&A%92===0&&b(A-46),!mi(A,4))for(let S of[-1,1]){let w=S*(9.14+t()*10.7),E=Ht(A,w),C=E.x,R=E.z,P=je(C,R),D=P-E.y<.58;if(!$s(C,R)&&t()<(D?.125:.47)){let U=pt((W(w)-6.7)*1.67,D?1.6+t()*2.35:3.3+t()*6.7),O=t()<.6?0:t()<.6?1:2,z=U*(O===1?1.4:.92),H=d().multiplyScalar(1.32);f(n[O],C,P-.18*z,R,U,z,H,O),t()>.26&&f(n[2],C,P-.34*z,R,U*.88,z*.71,H)}for(let U=0;U<2;U++){let O=Ht(A+t(),S*(7.38+t()*3.4)),z=.59+t()*1.55,H=je(O.x,O.z);W(H-O.y)<4.32&&f(n[3],O.x,H-.18*z,O.z,z*1.65,z,l.clone().lerp(a,t()*.8).multiplyScalar(1.01+t()*.37))}}b(De-36);let T=Rv(s,je,$s,ru,kd),y=Tv(s,je,$s),M=e.finish();return{benches:T,crags:x,trees:_,view:rs,scans:M,reset(){rs.reset(),e.reset()},update(A,S,w=!1){e.update(A,S,w),rs.update(A,S,w),y(A,S);for(let{o:E,p:C}of r)E.visible=(A.x-C.x)**2+(A.y-C.y)**2+(A.z-C.z)**2<(S?140:312)**2}}}de();Kt();var $a=tt(8883601),As=tt(1844779),zr=tt(2704460),zn=tt(15001308),AM=tt(2439747),Gv=tt(1383455),Ja=tt(14942e3),Hv=tt(13224897),Wv=tt(15221010);function EM(){let s=Ys(1536,192,(t,e,i)=>{t.fillStyle="#0c252b",t.fillRect(0,0,e,i),t.fillStyle="#daff2e",t.fillRect(0,0,e,8),t.fillRect(0,i-8,e,8),t.fillStyle="#ffffff",t.font="italic 800 118px Barlow",t.fillText("RUSH  //  SERVICE",62,136,812),t.fillStyle="#dbff29",t.fillRect(925,50,4,94),t.textAlign="right",t.font="700 99px Cairo",t.fillText("صيانة السباق",e-56,127,492)});return s.side=Li,hi(s)}function qv(s){let t=EM(),e=$t("house",{side:Ut}),i=$t("steel",{side:Ut}),n=$t("lamp",{side:Ut}),r=$t("",{side:Ut});for(let o of[1,-1]){let g=function(T,y,M){let A=Ht(a+o*M,T*o,y);return V(A.x,A.y,A.z)},m=function(T,y,M,A,S,w,E,C=u){let R=g(T,y,M);C.box(R.x,R.y,R.z,A,S,w,E,v(M),!0)},b=function(T,y,M){let A=y*3.89,S=1.853,w=[[-1,-1],[-1,1],[1,1],[1,-1]],E=g(A,3.71,T);for(let P=0;P<4;P++){let[D,U]=w[P],[O,z]=w[(P+1)%4],H=A+S*D,B=T+S*U,q=A+S*O,st=T+S*z,et=g(H,2.813,B),Q=g(q,2.813,st),j=et.clone().lerp(E,.38),F=Q.clone().lerp(E,.38);j.y-=.082,F.y-=.082;let X=M.clone().multiplyScalar(.79+.13*(P%2)+c()*.08);f.q(et,Q,F,j,X);let ht=f.v(j.x,j.y,j.z,X);f.v(F.x,F.y,F.z,X),f.v(E.x,E.y,E.z,X),f.i.push(ht,ht+1,ht+2),f.q(g(H,2.477,B),g(q,2.477,st),Q,et,P%2?M:zr),f.q(g(H,2.443,B),g(q,2.443,st),g(q,2.506,st),g(H,2.506,B),Ja),x([H,0,B],[H,2.802,B],.041,$a),m(H,.044,B,.288,.084,.291,As),x([H,2.11,B],[H*.814+q*.186,2.653,B*.814+st*.186],.027,$a)}m(A,2.451,T,1.24,.069,.094,zn,d);let C=A+y*.981;m(C,.583,T,.85,1.088,1.943,Wv),m(C,1.176,T,.896,.109,1.996,As);for(let P=0;P<5;P++)m(C-y*.436,.258+.169*P,T,.031,.037,1.82,Hv);for(let P of[-1,1])m(C,1.42,T+P*.571,.256,.394,.252,P<0?zr:zn);let R=A-y*.576;for(let P=0;P<(y>0?4:3);P++){let D=P*.247;x([R,D,T-.814],[R,D+.238,T-.814],.37,Gv,.37,15),x([R,D+.23,T-.814],[R,D+.24,T-.814],.212,As,.212,15)}},a=o>0?0:De,l=Te(s),c=Zt(619+o),h=new oe,u=new oe,d=new oe,f=new oe,p=T=>Ht(a+o*T),v=T=>-p(T).yaw+(o<0?Rt:0),x=(T,y,M,A,S=M,w=8)=>u.rod(g(...T),g(...y),M,A,S,w);m(0,2.12,3.8,12.7,6.8,7.51,zn,h),m(0,5.64,3.91,13.42,.27,8.25,zr),m(0,4.24,8.05,13.08,.126,1.38,As);let _=Ee(l,new Ge(10.81,1.18),t,...g(0,4.875,7.61).toArray());_.rotation.y=v(7.61)+Rt;for(let T of[-1,0,1]){let y=T*4.13;m(y,1.978,7.63,3.81,3.96,.18,As),m(y,1.91,7.742,3.45,3.82,.106,$a);for(let M=0;M<26;M++)m(y,.09+M*.145,7.819,3.41,.026,.049,zr);m(y,2.53,7.84,3.42,.55,.063,As);for(let M of[-1,0,1])m(y+M*1.084,2.53,7.883,.98,.42,.048,AM);m(y,4.124,8.32,2.17,.082,.21,zn,d);for(let M of[-1,1]){m(y+M*1.895,1.979,7.73,.09,3.89,.086,Hv),x([y+M*1.93,0,8.49],[y+M*1.93,.89,8.49],.093,As);for(let A of[.32,.67])x([y+M*1.93,A,8.49],[y+M*1.93,A+.13,8.49],.097,Ja)}}for(let T=-5;T<=5;T++)m(T,5.818,3.91,.096,.115,8.09,$a);for(let T of[-1,1]){let y=T*4.86;m(y,6.26,3.36,1.54,1.02,2.1,$a);for(let M=0;M<6;M++)m(y,5.923+.13*M,4.42,1.36,.057,.054,As)}b(14.43,-1,zn),b(18.46,-1,Ja),b(14.43,1,Ja),b(18.46,1,zn),o<0&&(b(25.13,-1,zn),b(29.26,-1,zr),b(25.13,1,zr),b(29.26,1,zn));for(let T of[-1,1]){let y=o>0?33:61;for(let S=20.75;S<y;S+=2.3){let w=(1.89+(S-20)*.099)*T;m(w,.036,S,.414,.069,.414,Gv),x([w,.07,S],[w,.664,S],.176,Wv,.041),x([w,.292,S],[w,.437,S],.132,zn,.096),x([w,.49,S],[w,.554,S],.089,zn,.074)}let M=o>0?26.51:42.8,A=T*4.91;m(A,.51,M,1.53,1.01,3.15,zn);for(let S=0;S<3;S++)m(A,1.116,M-1.11+S*1.11,1.52,.218,1.072,T>0?Ja:zr),m(A-T*.774,.784,M-1.11+S*1.11,.025,.12,.55,As)}h.finish(l,e),u.finish(l,i),f.finish(l,r),d.finish(l,n,!1)}}de();Kt();de();Kt();var Bd=tt(9608352),Qa=tt(8883857),Od=tt(12895682),tl=tt(4540492),jv=tt(4870738),Nd=tt(15197647),zd=tt(12594707),CM=tt(16166162),Fd=[[6.34,.587],[6.234,.624],[6.224,.676],[6.303,.737],[6.303,.79],[6.224,.856],[6.234,.91],[6.349,.956],[6.358,.944]],RM=[Qa,Bd,Od,tl,Qa,Bd,Od,Qa];function Kv(s,t,e,i,n,r){let o=.89+.091*ae(468.9,e*.082)+.074*ae(718.15,e*.26);for(let c=0;c<Fd.length-1;c++){let[h,u]=Fd[c],[d,f]=Fd[c+1];t(s,e,e+1,h*i,u,d*i,f,RM[c].clone().multiplyScalar(o))}if(e%3!==0)return;let a=Ht(e);function l(c,h,u,d,f,p,v,g=0){let m=Ht(e+g,i*h,u);c.place(m.x,m.y,m.z,d,f,p,-m.yaw,v)}l(n,6.442,.48,.138,.946,.108,Qa),l(n,6.37,.48,.023,.947,.156,Bd),l(n,6.44,.177,.192,.043,.204,tl),l(n,6.441,.952,.162,.018,.153,Od),l(n,6.339,.767,.073,.251,.16,tl);for(let c of[.655,.885])l(n,6.216,c,.023,.041,.044,jv);e%9===0&&(l(n,6.209,.775,.052,.192,.272,tl),l(r,6.178,.785,.026,.132,.188,i>0?Nd:zd),l(r,6.22,.77,.117,.096,.031,i>0?Nd:zd,-.142),l(r,6.22,.77,.117,.096,.031,i>0?zd:Nd,.142))}function $v(s,t,e,i){let n=(r,o,a,l,c,h,u)=>{let d=Ht(s,t*o,a);r.place(d.x,d.y,d.z,l,c,h,-d.yaw,u)};n(e,6.974,.702,.151,.272,.28,tl),n(i,6.887,.695,.043,.116,.189,CM),n(e,6.942,.472,.173,.108,.121,jv)}var Xv=[6373671,5454108,7293465,5400866,8938284,11703878,3819808,5462824].map(tt),Yv=tt(4802621),Zv=tt(1251612),ou=class{constructor(){this.random=Zt(5308),this.ground=new oe,this.plates=new oe,this.material=$t("",{side:Ut}),this.metal=$t("steel",{side:Ut}),this.sectors=[]}patch(t,e){let i=this.random,n=this.ground,r=Ht(t,6.04*e),o=lt(.52+ae(e*38,t*.052)*.67+ae(3,t*.29)*.26);if(mi(t,1)&&(o*=.12),i()<o*.45){let a=wt(3+i()*16*o);for(let l=0;l<a;l++){let c=e*(6.106-i()**2*.95),h=t+i()*1.94,u=Ht(h,c),d=i()*kt,f=.018+i()*.074,p=(v,g,m)=>{let x=(ft(d)*v+Z(d)*g)*f,_=(Z(d)*v-ft(d)*g)*f;return V(u.x+x*u.rx+_*u.rz,u.y+.009+u.bank*x+u.grade*_+m*f,u.z+x*u.rz-_*u.rx)};if(i()>.28){let v=Xv[wt(i()*Xv.length)],g=p(.09,1,.093+i()*.23),m=p(0,-1,.03),x=p(0,0,.055),_=p(-.53,.17,.027),b=p(.47,-.21,.09);n.q(m,_,g,x,v),n.q(m,x,g,b,v.clone().multiplyScalar(.76))}else{let v=Yv.clone().multiplyScalar(.58+i()*1.14),g=p(-.36,-.19,.01),m=p(.26,-.33,.01),x=p(.32,.46,.03),_=p(-.31,.36,0),b=p(0,0,.16+i()*.24);n.q(g,m,b,_,v),n.q(m,x,_,b,v)}}}if((t+(e===1?9:0))%31===0&&!mi(t)){let a=(l,c,h,u,d,f)=>this.plates.q(Le(t+c-u,e*(l-h),d),Le(t+c+u,e*(l-h),d),Le(t+c+u,e*(l+h),d),Le(t+c-u,e*(l+h),d),f);a(5.964,0,.177,.466,.009,Zv),a(5.964,0,.153,.441,.011,Yv);for(let l=-5;l<=5;l++)a(5.964,l*.074,.12,.021,.014,Zv);a(5.966,0,.012,.434,.018,Qa)}}flush(t,e){let i=Te(t);this.ground.finish(i,this.material,!1),this.plates.finish(i,this.metal,!1);for(let n of i.children)n.receiveShadow=!0;this.sectors.push({grp:i,p:Ht(e)})}update(t,e){for(let{p:i,grp:n}of this.sectors)n.visible=(i.x-t.x)**2+(i.z-t.z)**2+(i.y-t.y)**2<(e?96:160)**2}};de();Kt();var Vd=tt(9608610),au=tt(9544877),Js=tt(12634052),lu=tt(14475740),Jv=tt(5332322),Gd=tt(5661035),cu=class{constructor(){this.parts=new oe}sign(t,e,i,n){let r=!1,o=Ks[i===1?1:0];for(let m=-5;m<=3;m++)o[e+i*m]>.39&&(r=!0);let a=r?3.31:8.55,l=r?6.44:3.42,c=Ht(e,i*a),h=-c.yaw+(i<0?Rt:0),u=this.parts,d=(m,x,_)=>V(c.x+ft(h)*m+Z(h)*_,c.y+l+x,c.z-Z(h)*m+ft(h)*_);function f(m,x,_,b,T,y,M=au){let A=d(m,x,_);u.box(A.x,A.y,A.z,b,T,y,M,h,!0)}let p=(m,x,_,b,T,y,M,A=Vd,S=9)=>u.rod(d(m,x,_),d(b,T,y),M,A,M,S),v=d(0,0,.023),g=Ee(t,new Ge(4.3,1.97),n,v.x,v.y,v.z);g.rotation.y=h,f(0,0,-.024,4.332,2.002,.064,au);for(let m of[-1,1])f(0,m*.991,-.062,4.365,.05,.157,Js),f(m*2.158,0,-.062,.05,2.018,.157,Js),f(m*2.136,.005,.024,.016,1.965,.007,lu),f(0,m*.961,.024,4.26,.014,.007,lu);for(let m of[-1,0,1])f(0,m*.728,-.088,4.18,.102,.08,Jv),f(0,m*.728+.049,-.093,4.22,.031,.094,Js),f(0,m*.728-.049,-.093,4.22,.023,.104,au);for(let m of[-.97,.97]){for(let x of[-.728,.728])f(m,x,-.196,.18,.16,.161,Gd),p(m,x,.022,m,x,.035,.037,Jv),p(m,x,.033,m,x,.047,.024,lu,6);if(r){f(m,0,-.226,.092,1.822,.116,Vd);for(let x of[-1,1])f(m,x*.563,-.34,.156,.18,.276,Js)}else{p(m,-l-3.75,-.218,m,.912,-.218,.077);for(let x of[-.732,0,.732])f(m,x,-.243,.193,.116,.149,Js);p(m,.912,-.218,m,.957,-.218,.091,lu),p(m,-l-.44,-.218,m,-l+.261,-.218,.129,Gd),p(m,-l+.26,-.218,m,-l+.312,-.218,.138,Js)}}if(r){let m=6.557-a;p(m,-l-.4,-.41,m,.94,-.41,.149,Vd,12);for(let x of[-l+.68,-l+.86,-l+1.04,-.63,.53,.93])p(m,x,-.41,m,x+.061,-.41,.186,Js,12);p(m,-l,-.41,m,.87-l,-.41,.23,Gd,12);for(let x of[-1,1])p(m+.05,x*.566,-.41,-1.97,x*.566,-.41,.089,au);p(m,-1.88,-.41,m-1.61,.548,-.41,.07);for(let x=0;x<5;x++){let _=m-x*1.046,b=x%2===0?-1:1;p(_,b*.566,-.41,_-1.046,-b*.566,-.41,.048,Js,7)}}}finish(t){this.parts.finish(t,$t("steel",{side:Ut}))}};function Qv(s,t,e){let i=Zt(1360),n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"#addbc216"),n.addColorStop(.36,"#35644b08"),n.addColorStop(.95,"#0b1f2224"),n.addColorStop(1,"#070c1377"),s.fillStyle=n,s.fillRect(0,0,t,e);for(let r=0;r<112;r++){let o=i()*t,a=i()*e*.12,l=e*(.16+.84*i());s.fillStyle=r%5===0?"#06242012":"#042a1d08",s.fillRect(o,a,.93+2.41*i(),l)}for(let r=0;r<4e3;r++){s.fillStyle=r%3===0?"#fbebca11":"#0115170f";let o=.64+i()*1.14;s.fillRect(t*i(),e*i(),o,o)}}var Wd=tt(16381415),IM=tt(16760085),el=tt(9672859),Fr=tt(2107179),hu=tt(9075817),Es=tt(11185582),uu=tt(3553594),h7=tt(13121050),Qs={side:Ut},tx=$t("steel",Qs),ex=$t("concrete",Qs),ix=$t("",Qs),PM=$t("stone",Qs),DM=$t("bank",Qs);function nx(s){let t=new Qh,e=new oe,i=new oe,n=$t("garden",Qs),r=new oe,o=new oe,a=new oe,l=new oe,c=$t("road",Qs),h=new Ze(Ms,$t("steel",{vertexColors:!1})),u=new Ze(Ms,hi(new li)),d=new Ze(Ms,$t("",{vertexColors:!1})),f=new Ze(Ms,$t("lamp",{vertexColors:!1})),p=[],v=new ou;function g(y,M,A,S,w,E,C,R,P=0,D=1,U=1){let O=Le(M,S,w),z=Le(M,E,C),H=Le(A,S,w),B=Le(A,E,C),q=y.v(O.x,O.y,O.z,R,P,0);y.v(z.x,z.y,z.z,R,P,U),y.v(B.x,B.y,B.z,R,D,U),y.v(H.x,H.y,H.z,R,D,0),y.i.push(q,q+1,q+2,q,q+2,q+3)}for(let y=0;y<De;y+=120){let M=pt(y+120,De),A=Te(s);p.push({o:A,p:Ht(y+60)});for(let w=y;w<=M;w+=1){let E=Ht(w),C=V(-E.rx*E.bank-E.rz*E.grade,1,-E.rz*E.bank+E.rx*E.grade).normalize();for(let R of[-Dr,Dr]){let P=Le(w,R),D=r.v(P.x,P.y,P.z,{r:E.rx,g:E.bank,b:E.rz},R,w,C);R>0&&w>y&&r.i.push(D-3,D-2,D,D-3,D,D-1)}if(w===M)break;for(let R of[-1,1]){let P=R*Dr,D=R*(Dr+.72);v.patch(w,R);let U=mi(w,3);if(g(a,w,w+1,P,0,D,.04,Es),g(a,w,w+1,D,.04,D,-1.08,uu),U)Ks[R>0?1:0][w]=.29,g(a,w,w+1,D,.04,D,1.04,Es),g(a,w,w+1,D,1.04,P,1.04,Wd),g(a,w,w+1,P,1.04,P,0,Es),g(a,w,w+1,P*.999,.08,P*.999,.32,w%4<2?IM:Fr),g(a,w,w+1,P*.999,.79,P*.999,.89,uu);else{let O=R*6.4;g(a,w,w+1,O,.05,O,.18,hu),g(a,w,w+1,O,.18,D,.18,Es);let z=Le(wt(w/12)*12+6,R*14.55),H=je(z.x,z.z)-z.y;if(H>1.79){Ks[R>0?1:0][w]=lt(H/3.84);let B=H>3.1?3.19:1.98,q=R*6.95,st=R*(7.29+B*.21);g(e,w,w+1,q,-1,st,B,{r:1,g:B,b:R},w,w+1,B+1),t.row(w,R,B),g(l,w,w+1,st,B,st+R*.67,B,hu,w,w+1,.67);let et=F=>Le(F,st+R*.67,B),Q=F=>{let X=Le(F,R*14.68);return X.y=je(X.x,X.z)-.471,X},j=tt(6586691);if(i.q(et(w),Q(w),Q(w+1),et(w+1),j,1,1,j),w%12===0||w%12===11){let F=w%12===0?w:w+1,X=Q(F),ht=V(X.x,X.y-2.6,X.z);l.q(Le(F,q,-1),Le(F,st+R*.67,-1),et(F),Le(F,st,B),hu,1.55,B+1),l.q(Le(F,st+R*.67,-1),ht,X,et(F),hu,6,B+1)}g(a,w,w+1,st-.06*R,B-.18,st-.06*R,B+.06,Es),w%6===0&&$v(w,R,h,u)}else Kv(o,g,w,R,h,u)}}if(w%10===0){let R=Ht(w,0,.016);u.place(R.x,R.y,R.z,.105,.023,.19,-R.yaw,Wd)}}v.flush(s,y+60),t.flush(s,y+60),e.finish(s,DM),i.finish(s,n);let S=r.finish(s,c,!1);S.receiveShadow=!0,a.finish(s,ex),l.finish(s,PM),o.finish(A,tx),h.finish(A),u.finish(A,!1,!1)}for(let[y,M]of pd){for(let A=y-1;A<M+1;A+=2)g(a,A,A+2,-6.89,-1.01,6.89,-1.01,uu);for(let A=y+7;A<M;A+=33){let S=Ht(A);a.box(S.x,S.y-2.21,S.z,13.9,2.41,4.2,Es,-S.yaw,!0);let w=S.y-6;for(let E of[-1,1])for(let C of[-1,1]){let R=S.x+S.rx*3.65*E+S.rz*2.03*C,P=S.z+S.rz*3.65*E-S.rx*2.03*C;w=pt(w,je(R,P)-1.34)}if(a.box(S.x,(w+S.y-3.14)*.5,S.z,7.1,S.y-3.14-w,3.8,Es,-S.yaw,!0),S.y-w>10){a.box(S.x,w+1.41,S.z,9.27,2.18,5.46,Es,-S.yaw,!0);for(let E of[-1,1]){let C=S.x+S.rx*E*2.96,R=S.z+S.rz*E*2.96;a.box(C,(w+S.y-3.27)*.5,R,.917,S.y-w-3.26,4.12,Es,-S.yaw,!0)}}}}a.finish(s,ex);let m=[-1,1].map(y=>new Ze(new Ge(1,1),hi(Ys(128,128,(M,A,S)=>{M.fillStyle="#272520",M.fillRect(0,0,A,S),M.fillStyle="#ffb816",M.fillRect(4,4,A-8,S-8),M.fillStyle="#141716",M.translate(64,64),M.scale(y,1),M.beginPath(),M.moveTo(-46,-54),M.lineTo(2,-54),M.lineTo(46,0),M.lineTo(2,54),M.lineTo(-46,54),M.lineTo(-2,0),M.fill()}))));for(let{s:y,k:M}of js){if(W(M)<.0109)continue;let A=Math.sign(M),S=W(M)>.022,w=S?9:4;for(let E=0;E<w;E++){let C=y+(E-w/2+.5)*(S?10:13),R=Ht(C,-A*6.82);d.place(R.x,R.y+1.09,R.z,.091,2.21,.095,-R.yaw,el);for(let P of[-1,1]){let D=-R.yaw+A*P*.44+(P<0?Rt:0),U=A*P;m[U===1?1:0].place(R.x+Z(D)*.064,R.y+2.12,R.z+ft(D)*.064,1.12,1.15,1,D,null)}}}d.finish(s);for(let y of m)y.finish(s,!1,!1);let x=new oe,_=[],b=yi(128,128,(y,M,A)=>{let S=y.createRadialGradient(64,64,0,64,64,64);S.addColorStop(0,"#ffecd1"),S.addColorStop(.08,"#fff0d1da"),S.addColorStop(.172,"#ffde905e"),S.addColorStop(.37,"#ffbd6a20"),S.addColorStop(.67,"#ffe3bf06"),S.addColorStop(1,"#ffdeb100"),y.fillStyle=S,y.fillRect(0,0,M,A)}),T=new Vs({map:b,transparent:!0,blending:kn,depthWrite:!1});for(let y=20;y<De;y+=31){let M=mi(y);if(!(M||y<330||y>De-410||y>1890&&y<2230||y>3110&&y<3500||y>4660&&y<5300))continue;let S=y<158?y-10:y;for(let w of M||y<250||y>De-360?[-1,1]:[1]){let E=Le(S,w*7.15,-1.7),C=Le(S,w*7.15,7.55),R=Le(S,w*5.4,8.33),P=Le(S,w*4.64,8.33);x.rod(E,C,.115,el,.068),x.rod(C,R,.068,el,.06),x.rod(R,P,.13,uu,.121);let D=Ht(S,w*4.95,8.22);f.place(D.x,D.y,D.z,1.03,.085,.235,-D.yaw,tt(16772555));let U=new br(T);U.scale.set(5.3,3.36,1),U.position.set(D.x,D.y-.04,D.z),s.add(U),_.push(U)}}return x.finish(s,tx),f.finish(s,!1,!1),{surf:c,update(y,M){v.update(y,M),t.update(y,M),T.opacity=St.uDusk.value*.54;for(let A of _)A.visible=T.opacity>.06&&A.position.distanceToSquared(y)<258**2;Wm(St,_,y);for(let{o:A,p:S}of p)A.visible=(y.x-S.x)**2+(y.z-S.z)**2<(M?240:545)**2}}}function LM(s,t,e){s.save(),s.fillStyle="#14ada3";for(let i=-e;i<2*t;i+=e*.48)s.beginPath(),s.moveTo(i,0),s.lineTo(i+e*.3,0),s.lineTo(i-e*.45,e),s.lineTo(i-e*.75,e),s.fill();s.restore()}function Hd(s,t=!1){return hi(Ys(1536,192,(e,i,n)=>{e.fillStyle="#0b222a",e.fillRect(0,0,i,n),LM(e,i,n),e.fillStyle="#0b222a",e.beginPath(),e.moveTo(300,0),e.lineTo(i-155,0),e.lineTo(i-300,n),e.lineTo(155,n),e.fill(),e.fillStyle="#e4ff30",e.fillRect(0,0,i,9),e.fillRect(0,n-9,i,9),e.font=t?"900 133px Cairo":"italic 800 138px Barlow",e.fillStyle="#fff",e.textAlign="center",t&&(e.direction="rtl"),e.fillText(s,i/2,t?130:141)}))}function UM(s,t){return hi(Ys(768,352,(e,i,n)=>{e.fillStyle="#07583f",e.fillRect(0,0,i,n),e.strokeStyle="white",e.lineWidth=8,e.beginPath(),e.roundRect(12,12,i-24,n-24,18),e.stroke(),e.fillStyle="#ffffff",e.textAlign="center",e.font="700 94px Cairo",e.fillText(t,319,144,529),e.font="600 71px Outfit",e.fillText(s,319,266,542),e.lineWidth=19,e.beginPath(),e.moveTo(651,236),e.lineTo(651,112),e.moveTo(601,163),e.lineTo(651,106),e.lineTo(701,163),e.stroke(),Qv(e,i,n)}))}function sx(s,t){let e=new oe,i=new oe,n=[],r=hi(Ys(128,512,(g,m,x)=>{g.fillStyle="#dafa36",g.fillRect(0,0,m,x),g.fillStyle="#082127",g.translate(m*.72,x*.92),g.rotate(-Rt/2),g.font="italic 800 89px Barlow",g.fillText("RUSH  //",0,0)}),"banner"),o=[Hd("MOUNTAIN   //   RUSH"),Hd("FINISH")],a=new Ze(new Ge(1,1,9,16),r);function l(g,m,x){for(let _=-m;_<=m;_++)for(let b of[-1,1]){let T=g+_*x;if(W(T-g)<2)continue;let y=Ht(T,b*6.8);i.rod(V(y.x,y.y-1,y.z),V(y.x,y.y+5.1,y.z),.044,el),a.place(y.x+b*y.rx*.42,y.y+3.18,y.z+b*y.rz*.42,.94,3.76,1,-y.yaw+b*.43,null)}}function c(g){let m=Ht(g),x=Te(s,m.x,m.y,m.z);x.rotation.y=-m.yaw;let _=new Ge(14.45,1.83),b=Ee(x,_,o[0],0,6.46,.52),T=Ee(x,_,o[0],0,6.46,-.52);T.rotation.y=Rt,n.push([b,T]),i.box(m.x,m.y+6.46,m.z,14.47,1.85,1.02,Fr,-m.yaw,!0);for(let y of[-1,1]){let M=Ht(g,y*6.79);i.box(M.x,m.y+2.58,M.z,.84,6.4,.94,Fr,-m.yaw),i.box(M.x-y*M.rx*.425,m.y+3.6,M.z-y*M.rz*.425,.04,4.5,.97,tt(14350902),-m.yaw)}for(let y=-12;y<12;y++)for(let M=0;M<2;M++)e.q(Le(g+M*.5,y*.5,.024),Le(g+M*.5,y*.5+.5,.024),Le(g+.5+M*.5,y*.5+.5,.024),Le(g+.5+M*.5,y*.5,.024),(y+M)%2?Wd:Fr);l(g,3,7.53)}c(ts),c(es);let h=new oe,u=[570523,16764441,15726298,1801060,13982002].map(tt);for(let g of[203,238,1925,1954,1987,3182,3212,3241,4765,4793,4829,6607,6647]){let m=Le(g,-7.27,7.42),x=Le(g,7.27,7.42);for(let b of[-1,1])i.rod(Le(g,b*7.27,-2.4),Le(g,b*7.27,7.67),.067,el,.053);let _=b=>{let T=m.clone().lerp(x,b);return T.y-=1.03*4*b*(1-b),T};for(let b=0;b<23;b++){let T=_(b/23),y=_((b+1)/23),M=_((b+.53)/23);M.y-=.66+.12*Z(g+b),M.x+=.1,M.z+=.16,i.rod(T,y,.014,Fr,.014,4,!1),vv(h,T,y,M,u[(b+g)%5],b+.1*g)}}h.finish(s,$t("pennant",Qs));let d=hi(Ys(256,1024,(g,m,x)=>{g.fillStyle="#0f3838",g.fillRect(0,0,m,x),g.fillStyle="#e2ff2f",g.fillRect(0,0,m,161),g.fillRect(0,x-161,m,161),g.save(),g.translate(174,790),g.rotate(-Rt/2),g.fillStyle="#fff",g.font="italic 800 151px Barlow",g.fillText("SECTOR",0,0,580),g.restore()}));d.side=Li;for(let g of Ih)for(let m of[-1,1]){let x=Ht(g,m*7.41),_=Ee(s,new Ge(1.24,4.96),d,x.x,x.y+3.62,x.z);_.rotation.y=-x.yaw;let b=_.clone();b.rotation.y+=Rt,b.position.add(V(-x.rz,0,x.rx).multiplyScalar(.06)),s.add(b),i.box(x.x,x.y+2.49,x.z,.24,7.22,.18,Fr,-x.yaw),i.box(x.x,x.y+3.621,x.z,1.228,4.947,.68,Fr,-x.yaw),_.position.add(V(-x.rz,0,x.rx).multiplyScalar(.36)),b.position.add(V(x.rz,0,-x.rx).multiplyScalar(.42))}let f=new cu,p=[["Fayfa","فيفاء"],["Mountain Pass","الممر الجبلي"],["Al Qimmah","القمة"],["Jazan","جازان"],["Valley Road","طريق الوادي"]].map(g=>UM(...g));for(let g of p)g.side=Li;for(let[g,m,x]of[[289,0,1],[845,1,1],[1980,0,1],[2740,1,1],[3540,2,1],[4698,0,1],[5610,2,1],[6568,2,1],[6570,3,-1],[5183,4,-1],[4240,3,-1],[3285,4,-1],[2524,3,-1],[1840,4,-1],[538,3,-1]])f.sign(s,g,x,p[m]);f.finish(s),i.finish(s,ix),e.finish(s,ix),a.finish(s);let v;return function(g){let m=t?.ar?v??=Hd(t.l("gameTitle"),!0):o[0];for(let x=0;x<2;x++)for(let _ of n[x])_.material=x===(g===1?0:1)?m:o[1]}}de();Kt();de();Kt();var kM=tt(15591119),fu=tt(10318166),qd=tt(5256747),il=tt(2436401),rx=tt(3565400),ox=tt(14800060),Br=tt(9465945),nl=tt(10981492);function ax(s,t){let e=new oe,i=new oe,n=new oe;for(let{x:o,y:a,z:l,ry:c,seed:h,embed:u,near:d}of t){let f=Zt(h),p=32,v=12.36+f()*4.79,g=4.79+f()*.38,m=w=>g-.052*w,x=(w,E,C=0)=>V(o+Z(w)*(m(E)+C),a+E,l+ft(w)*(m(E)+C)),_=kt/p,b=f()>.5?kM:ox,T=w=>c+w*_,y=(w,E,C,R,P=n)=>{for(let D=0;D<p;D++){let U=T(D),O=U+_;P.q(x(U,w,C),x(O,w,C),x(O,E,C),x(U,E,C),R),P.q(x(U,E,C),x(O,E,C),x(O,E,-.16),x(U,E,-.16),R)}},M=Math.round(kt*(g-.35)/2.68)*2.68;for(let w=0;w<p;w++){let E=T(w),C=E+_,R=(z,H,B)=>{let q=x(z,H);return e.v(q.x,q.y,q.z,nl,B*M/p,H)},P=R(E,-u-.14,w);R(C,-u-.14,w+1),R(C,v,w+1),R(E,v,w),e.i.push(P,P+1,P+2,P,P+2,P+3);let D=(z,H,B=.054)=>x(E+z*_,H,B),U=b.clone().multiplyScalar(.66+.29*f()),O=v-1.36;if(n.q(D(.064,O),D(.937,O+.037),D(.731,O+.279),D(.5,O+.417),U),w%2===0){let z=x(E,v+.351,-.176);i.box(z.x,z.y,z.z,.62+f()*.16,.52+f()*.29,.482,U,E,!0)}}y(.48,.691,.072,Br),y(v-.78,v-.453,.098,b),y(v-.26,v+.18,.151,b),y(v-1.63,v-1.51,.089,b);for(let w=1;w<=3;w++){let E=w*(v-1.4)/4;y(E-.16,E+.038,.052,b.clone().multiplyScalar(.774));for(let C=0;C<p;C+=4){let R=T(C+(w===2?1:0)),P=x(R,E+1.31,.028);i.box(P.x,P.y,P.z,.61,.98,.144,il,R);let D=x(R,E+1.858,.093);i.box(D.x,D.y,D.z,.888,.117,.233,b,R);let U=x(R,E+.754,.092);i.box(U.x,U.y,U.z,.777,.105,.278,Br,R)}}let A=x(c,1.38,.02);i.box(A.x,A.y,A.z,1.39,2.66,.282,qd,c);let S=x(c,2.87,.114);i.box(S.x,S.y,S.z,1.981,.276,.472,b,c);for(let w=0;w<3;w++){let E=x(c,.5-w*.184,.205+.306*w);i.box(E.x,E.y-.23,E.z,1.92,.69,.421,nl,c)}i.rod(V(o,a+v-.565,l),V(o,a+v-.381,l),m(v),fu,m(v),32)}let r=e.finish(s,$t("stone",{side:Ut}));r&&(r.name="Round stone houses"),n.finish(s,$t("house",{side:Ut})),i.finish(s,$t("house"))}function lx(s,t,e,i,n,r,o,a,l){let{w:c,d:h,near:u,stories:d,mosque:f,seed:p,y:v}=s,g=Zt(p+1673),m=f?2.5:1.44+2.34*g(),x=c*(.55+.36*g()),_=(g()-.5)*(c-x),b=h*.5+m,T=rx.clone().lerp(fu,g()),y=(D,U)=>{let[O,z]=i(D,U);return e(O,z)-v},M=(D,U)=>{let[O,z]=i(D,U);return Ne(O,z).d>9.84&&!t.access.taken(O,z,.13)&&!t.occupied(O,z,-.21)};if(!M(_-x*.5,b)||!M(_+x*.5,b)||!M(_,b))return;let A=y(_-x*.5,b),S=y(_+x*.5,b),w=y(_,b),E=nt(A,S,w),C=pt(A,S,w);if(E>.42||C<-3.1||u>326)return;let R=.623-pt(C,y(_-x*.5,h*.5+m*.5),y(_+x*.5,h*.5+m*.5));n(_,.377-R*.5,h*.5+m*.5,x,R,m,Br,l),n(_,.442,h*.5+m*.5,x+.16,.115,m+.169,ox,a);let P=pt(2.01,x*.35);for(let D of[-1,1]){let U=_+D*(x*.5-.137);(C<-.69||g()>.4)&&(n(U,.894,h*.5+m*.5,.24,.811,m,r,a),n(U,1.338,h*.5+m*.5,.294,.112,m+.16,o,a));let O=(x-P)*.5;n(_+D*(O*.5+P*.5),.834,b-.095,O,.72,.215,r,a),u<137&&n(_+D*(O*.5+P*.5),1.221,b-.095,O+.072,.083,.301,o,a)}if(u<161&&w>-.387)for(let D=0;D<4;D++){let U=b+.14+D*.322,O=.416-D*.182,z=y(_,U);if(z>O||O-z>1.655||!M(_,U))break;let H=z;for(let B of[-1,1])for(let q of[-.174,.174])H=pt(H,y(_+B*P*.5,U+q),y(_+B*P*.25,U+q));if(H-=.194,n(_,(O+H)*.5-.026,U,P,O-H-.05,.324,Br,l),n(_,O-.021,U+.012,P+.063,.064,.351,nl,a),O-H>1.11)for(let B of[-1,1]){let q=_+B*(P*.5+.099),st=pt(H,y(q,U+.164)-.29);n(q,(st+O+.194)*.5,U,.21,O+.194-st,.326,Br,l),n(q,O+.196,U,.243,.066,.338,o,a)}}if(p%4===1||f){let D=3.53+pt(d-1,1)*.277;for(let U of[-1,1])n(_+U*(x*.5-.24),D*.5,b-.315,.271,D,.281,r,a);if(n(_,D,h*.5+m*.5,x+.41,.251,m+.328,o,a),u<156)for(let U=-1;U<=1;U++){let O=x/3;n(_+U*O,D-.224,b+.129,O-.029,.241,.09,U===0?T:fu,a)}}}function cx(s,t,e,i,n,r,o,a){let{seed:l,y:c,w:h,d:u,near:d}=s,f=Zt(l+237195);if(d>299||f()>.864)return;let p=tt(9484388),v=tt(13494147),g=tt(6442292);for(let m of[-1,1]){if(f()<.376)continue;let x=1.35+f()*1.11,_=u*(.235+.165*f()),b=(f()>.52?.275:-.275)*u,T=m*(h*.5+.52+x*.5),y=0,M=!0;for(let E of[-1,0,1])for(let C of[-1,0,1]){let[R,P]=i(T+m*x*E*.5,b+_*C*.5),D=e(R,P)-c;(D>.359||D<-1.75||Ne(R,P).d<9.56||t.access.taken(R,P,.28))&&(M=!1),E===1&&t.occupied(R,P,-.48)&&(M=!1),y=pt(y,D)}if(!M)continue;let A=y-.247;n(T,(A+.471)*.5,b,x,.471-A,_,Br,r),n(T,.486,b,x+.071,.08,_+.085,nl,o),n(T,.531,b,x-.307,.03,_-.326,g,o);let S=3+wt(2.17*f()),w=p.clone().lerp(v,f()*.89);for(let E=0;E<S;E++){let[C,R]=i(T+(f()-.5)*x*.435,b+((E+.5)/S-.5)*_*.942),P=pt(x*1.22,1.12+f()*.84),D=P*(.5+.538*f());a.place(C,c+.512-.164*D,R,P,D,P*.893,kt*f(),w.clone().multiplyScalar(.784+.637*f()))}}}function hx(s,t,e,i,n,r,o){let{w:a,d:l,stories:c,near:h,seed:u,mosque:d}=s,f=Zt(u+18813);if(d||h>242)return;let p=u%13;if(p===3||p===5||p===9){let v=a*.17,g=l*.247,m=i+2.772,x=p===5?rx:p===3?fu:Br;e(v,m,g,a*.5,.154,l*.332,x,o);for(let _ of[-1,1])for(let b of[-1,1])e(v+_*a*.21,i+1.59,g+b*l*.127,.123,2.25,.119,il,o);if(h<135){for(let _=-4;_<=4;_++)e(v+_*a*.056,m+.104,g,.065,.068,l*.366,nl,o);e(v,m-.12,g+l*.159,a*.5,.253,.113,qd,o)}}else if((p===1||p===6||p===8)&&c>=2){let v=-a*.29,g=-l*.25;e(v,i+1.93,g,a*.312,3.16,l*.433,n,o),e(v,i+3.54,g,a*.312+.232,.204,l*.433+.261,r,o);for(let m of[-1,1])e(v+m*a*.074,i+2.411,g+l*.219,.429,.72,.131,il,o)}if(h<180&&f()<.46){let v=a*.239;e(v,i+2.812,-l*.391,.051,5.12,.057,il,o),e(v,i+5.38,-l*.391,1.81,.06,.051,il,o);for(let g=-2;g<=2;g++)e(v+g*.361,i+5.325,-l*.391,.038,.04,.487+.06*g,qd,o)}}de();Kt();function ux(s,t,e){let i=[],n=new oe,r=new oe,o=new oe,a=new oe,l=$t("lane",{side:Ut}),c=$t("stone",{side:Ut}),h=$t("concrete",{side:Ut}),u=$t("steel",{side:Ut}),d=tt(11905427),f=tt(15130571),p=tt(10323057),v=tt(3883075),g=tt(7693138),m=tt(9210233),x=tt(4867907),_=Zt(6128);function b(){let y=n.finish(s,l);r.finish(s,c),o.finish(s,h),a.finish(s,u),y&&(y.name="Village road")}let T=0;for(let{route:y,radius:M,foot:A,length:S}of t.paths){let w=A?p.clone().lerp(d,_()):v.clone().lerp(x,_()*.5),E=[-1,1],C=(P,D,U=0)=>V(P.x+D*P.u,P.y+U,P.z+D*P.v),R=P=>e(P.x,P.z);for(let P=1;P<y.length;P++){let D=y[P-1],U=y[P],O=U.y-D.y,z=U.run-D.run,H=C(D,-M),B=C(D,M),q=C(U,-M),st=C(U,M);if(!A)n.q(H,B,st,q,w);else if(W(O)<.171*z)o.q(H,B,st,q,w);else{let et=Math.ceil(W(O)/.211);for(let Q=1;Q<=et;Q++){let j=(Q-1)/et,F=Q/et,X=H.clone().lerp(q,j),ht=B.clone().lerp(st,j),yt=H.clone().lerp(q,F),mt=B.clone().lerp(st,F),gt=nt(X.y,yt.y);O>0?o.q(X,ht,V(ht.x,gt,ht.z),V(X.x,gt,X.z),g):o.q(yt,mt,V(mt.x,gt,mt.z),V(yt.x,gt,yt.z),g),yt.y=mt.y=X.y=ht.y=gt,o.q(X,ht,mt,yt,p.clone().lerp(d,.516+_()*.372))}}for(let et=0;et<2;et++){let Q=E[et],j=Q*M,F=C(D,j,.051),X=C(U,j,.051),ht=C(D,j-.161*Q,.051),yt=C(U,j-.161*Q,.051),mt=R(F),gt=R(X),Vt=C(D,j,mt-D.y-.76),k=C(U,j,gt-U.y-.76);if(r.q(Vt,k,X,F,g,z,1.07,p),o.q(F,X,yt,ht,d),o.q(ht,yt,C(U,j-.161*Q,-.08),C(D,j-.161*Q,-.08),g),!A){let vt=(M-.34)*Q;n.q(C(D,vt,.018),C(U,vt,.018),C(U,vt-.067*Q,.018),C(D,vt-.067*Q,.018),f)}let Tt=C(D,j+3.14*Q);if(Tt.y-R(Tt)>.78&&D.run>1.6&&U.run<S-1.5){let vt=A?.496:.701,ct=C(D,j,vt),ne=C(U,j,vt);r.q(F,X,ne,ct,p,z,vt),o.q(ct,ne,C(U,j-Q*.184,vt),C(D,j-Q*.184,vt),d),P%7===2&&!A&&(a.rod(C(D,j-.11*Q,vt),C(D,j-.11*Q,vt+.432),.048,m,.051,5),a.box(ct.x-Q*D.u*.11,ct.y+.383,ct.z-Q*D.v*.11,.115,.231,.109,f))}}}for(let P of[-1,1]){let D=P>0?y.at(-1):y[0],U=V(-P*D.v,0,P*D.u),O=(Q,j=0)=>Ud(D,Q,M-j,A,P),z=A?9:16,H=C(D,0),B=A?o:n,q,st,et;for(let Q=0;Q<=z;Q++){let j=Q/z,F=O(j),X=O(j,.173),ht=F.clone();ht.y=pt(F.y-.53,R(F)-.585);let yt=F.clone();if(yt.y+=.075,X.y+=.075,Q){let mt=A?d:w,gt=B.v(H.x,H.y,H.z,mt);B.v(q.x,D.y,q.z,mt),B.v(F.x,D.y,F.z,mt),B.i.push(gt,gt+1,gt+2),r.q(et,ht,yt,q,p,q.distanceTo(yt),1.18),o.q(q,yt,X,st,d),o.q(st,X,V(X.x,X.y-.134,X.z),V(st.x,st.y-.134,st.z),g)}!A&&(Q===3||Q===13)&&(a.rod(X,X.clone().add(V(0,.64,0)),.101,m,.078,7),a.rod(X.clone().add(V(0,.64,0)),X.clone().add(V(0,.75,0)),.078,f,.081,7)),q=yt,st=X,et=ht}i.push({x:D.x,z:D.z,y:D.y-.434,outward:U,radius:M})}T+=S,T>721&&(b(),T=0)}return b(),i}var fx=["#f2e4c7","#f4cac0","#e6c597","#fff1da","#f4e3cd","#e4e3d9","#ffecb9","#c59165","#edb493","#dbd5c5","#f7f0db","#ffe0a7","#d4e3d9"],Hi=tt(15655623),Xd=tt(2110784),Cs=tt(9601905),dx=tt(7359538),sl=tt(1472360),Fn=tt(4805211);function px(s){let t=Zt(2937),e=t,i=new oe,n=new oe,r=$t("house"),o=$t(""),a=$t("window",{vertexColors:!1}),l=new Ze(Ms,a),c=En(3,!0),h=B=>wt(B.x/401)*20+wt(B.z/428),u=Ki.homes.slice().sort((B,q)=>h(B)-h(q)),d=yi(512,96,(B,q,st)=>{B.fillStyle="#40382d",B.fillRect(0,0,q,st);for(let et=0;et<2;et++)B.fillStyle="#d8a552",B.fillRect(0,et?88:0,q,8),B.fillStyle="#f9eed6",B.fillRect(0,et?79:12,q,5);for(let et=0;et<8;et++){let Q=et*64;B.fillStyle=et%2?"#eabb57":"#dd6740",B.beginPath(),B.moveTo(Q+2,74),B.lineTo(Q+32,24),B.lineTo(Q+62,74),B.fill(),B.fillStyle="#154b4c",B.beginPath(),B.moveTo(Q+16,68),B.lineTo(Q+32,40),B.lineTo(Q+48,68),B.fill(),B.fillStyle="#ebf3dd",B.beginPath(),B.moveTo(Q+3,25),B.lineTo(Q+24,25),B.lineTo(Q+3,58),B.fill(),B.beginPath(),B.moveTo(Q+61,25),B.lineTo(Q+40,25),B.lineTo(Q+61,58),B.fill()}});d.wrapS=Ui;let f=$t("house",{map:d,side:Ut}),p=new oe,v=new oe,g=$t("stone",{side:Ut}),m=$t("house",{vertexColors:!1}),x=new Ze(Ms,m),_=new oe,b=Zt(93059),T=tt(10331038),y=tt(2567217),M=tt(12956311),A=tt(10244152),S=tt(8219477),w=new Ze(new Aa(1,1),$t("herb",{vertexColors:!1}));function E(B,q,st,et,Q,j,F,X,ht,yt){let mt=(k,Tt,xt)=>{let[vt,ct]=B(k,xt);return V(vt,F+Tt,ct)},gt=(k,Tt,xt,vt,ct,ne,It,Wt=T)=>_.rod(mt(k,Tt,xt),mt(vt,ct,ne),It,Wt,It,6);if(ht<153){for(let k of[-1,1])q(0,Q+1.041,k*(et/2-.14),st+.155,.146,.411,M,n),q(k*(st/2-.14),Q+1.041,0,.404,.144,et+.089,M,n),q(k*(st/2-.421),Q*.51,k*(et/2+.062),.091,Q+.27,.14,S,n),q(k*(st/2+.069),Q*.5,-k*(et/2-.437),.137,Q,.083,Hi,n);if(!X&&b()<.59){let k=st*.21,Tt=et*.176;gt(k,Q+.41,Tt,k,Q+2.12,Tt,.049),_.rod(mt(k,Q+1.78,Tt),mt(k+.29,Q+2.12,Tt+.21),.114,Hi,.66,14),_.rod(mt(k+.29,Q+2.12,Tt+.21),mt(k+.33,Q+2.16,Tt+.25),.646,Cs,.657,14),gt(k,Q+1.87,Tt,k+.68,Q+2.53,Tt+.53,.029,y),q(k+.68,Q+2.53,Tt+.53,.115,.111,.13,T,_)}}if(X||ht>77)return;let Vt=[sl,A,tt(8871992),tt(2379869),tt(11705731)][Math.floor(b()*5)];for(let k of[-1,1]){let Tt=wt(st/3);for(let xt=0;xt<Tt;xt++){let vt=(xt+.5-Tt/2)*(st/Tt);for(let ct=0;ct<j;ct++){let ne=2.13+3.36*ct;if(!(xt===1&&k===1&&ct===0)){if(b()<.29){let It=k*(et/2+.45);q(vt,ne+1.01,It,1.87,.115,1.03,Vt,n),q(vt,ne+.91,It+k*.476,1.87,.153,.083,Vt,n);for(let Wt of[-1,1])gt(vt+Wt*.78,ne+.44,It-k*.44,vt+Wt*.78,ne+.96,It+k*.21,.016,y)}else if(b()<.61){let It=k*(et/2+.09);for(let Wt of[-1,1])q(vt+Wt*.728,ne,It,.095,1.734,.21,M,n),ct%2===0&&q(vt+Wt*.948,ne,It,.321,1.571,.096,Vt,n);q(vt,ne+.862,It,1.58,.118,.226,M,n)}if(ct>0&&b()<.3){let It=k*(et*.5+.192);q(vt,ne-.826,It,1.041,.312,.35,A,n);for(let Wt=-1;Wt<=1;Wt++){let[qt,Dt]=B(vt+.367*Wt,It);w.place(qt,F+ne-.63,Dt,.27,.17+b()*.23,.241,b(),tt(6456632).multiplyScalar(.68+b()*.56))}}}}}}for(let k=0;k<j;k++){let Tt=k%2===0?-1:1,xt=Tt*(st*.5+.31),vt=et*.331;q(xt,1.33+3.36*k,vt,.582,.612,.91,Hi,n);for(let ct=0;ct<6;ct++)q(xt+Tt*.312,1.134+3.36*k+ct*.068,vt,.033,.03,.736,Fn,n);gt(xt,1.4+3.36*k,vt+.42,xt,1.4+3.36*k,vt+.68,.03),gt(xt,1.4+3.36*k,vt+.68,xt,.15+3.36*k,vt+.68,.03)}}function C(B,q,st,et,Q,j,F,X,ht,yt,mt,gt,Vt){let k=W(wt(B+q))%4===0||Vt;if(!(yt.d>137)){for(let Tt of[-1,1]){if(k){let xt=(Wt,qt,Dt)=>{let[N,I]=X(Wt,qt);return V(N,Dt,I)},vt=Tt*(Q*.5+.023),ct=Tt*(et*.5+.023),ne=st+j-.99,It=ne+.49;p.q(xt(-et*.5,vt,ne),xt(et*.5,vt,ne),xt(et*.5,vt,It),xt(-et*.5,vt,It),tt(16777215),se(et/4)),p.q(xt(ct,-Q*.5,ne),xt(ct,Q*.5,ne),xt(ct,Q*.5,It),xt(ct,-Q*.5,It),tt(16777215),se(Q/4))}for(let xt of[-1,1])ht(Tt*(et/2-.05),j*.5,xt*(Q/2-.05),.341,j,.34,gt,n)}if(mt>1&&wt(W(B*3))%3!==0){let Tt=Q*.5+1.29,xt=et*.65;ht(0,3.75,Q*.5+.54,xt+.25,.27,1.71,gt,n),ht(0,4.69,Tt,xt,.08,.066,Fn,n),ht(0,4.29,Tt,xt,.048,.052,Fn,n);for(let vt=0;vt<=14;vt++){let[ct,ne]=X((vt/14-.5)*xt,Tt);x.place(ct,st+4.29,ne,.054,.83,.05,F,Fn)}for(let vt of[-1,1])ht(vt*xt/2,4.69,Tt-.65,.067,.077,1.31,Fn,n)}for(let Tt=1;Tt<mt;Tt++)ht(0,Tt*3.36+.4,0,et+.16,.13,Q+.16,gt,n)}}let R=(B,q,st,et)=>{let Q=V(B,st,q);function j(F,X,ht,yt,mt,gt=12){n.rod(V(B,st+F,q),V(B,st+F+yt,q),X,mt,ht,gt)}i.box(B,st,q,4.8,17,4.8,Hi,et);for(let F of[4,7.9])i.box(B,st+F,q,5.05,.34,5.05,Cs,et);j(8,2.39,1.65,10,Hi,8);for(let F=0;F<3;F++)j(15+F*.93,2,1.85,.24,sl,8);j(17.7,2.35,2.75,.82,Hi),j(18.5,1.6,1.1,5.4,Hi,8),j(18.7,2.6,2.55,.83,sl),j(23.5,1.73,1.73,.55,Hi),j(24,1.3,1.12,.84,sl),j(24.84,1.22,.115,1.91,sl),j(26.6,.1,.065,1.56,Hi);for(let F=0;F<8;F++){let X=F*Rt*.25;l.place(B+Z(X)*1.32,st+21.36,q+ft(X)*1.32,.58,2.46,.25,X,tt(8998163))}};function P(B){let{x:q,z:st,ry:et,y:Q,w:j,d:F,stories:X,mosque:ht,embed:yt}=B,mt={d:B.near},gt=X*3.36+.4,Vt=mt.d>144,k=Zt(B.seed),Tt=ht?Hi:tt(fx[wt(k()*fx.length)]),xt=k()>.7?Cs:Hi,vt=(qt,Dt)=>[q+qt*ft(et)+Dt*Z(et),st-qt*Z(et)+Dt*ft(et)];function ct(qt,Dt,N,I,$,dt,bt,ut=i){let[Xt,At]=vt(qt,N);ut.box(Xt,Q+Dt,At,I,$,dt,bt,et)}let ne=tt(6839628).lerp(Cs,k()*.6);if(ct(0,(.4-yt)*.5,0,j+1.23,.43+yt,F+1.23,ne,v),ct(0,.389,0,j+1.43,.11,F+1.43,xt,n),!ht&&B.seed%9===3){let qt=X>1?3.771:gt;ct(0,qt*.5,0,j,qt,F,Cs,v),gt>qt&&ct(0,(qt+gt)*.5,0,j,gt-qt,F,Tt),ct(0,qt-.052,0,j+.33,.172,F+.33,Hi,n)}else ct(0,gt/2,0,j,gt,F,Tt);lx(B,Ki,je,vt,ct,Tt,xt,n,v),cx(B,Ki,je,vt,ct,v,n,c),hx(B,vt,ct,gt,Tt,xt,n),ct(0,gt-.18,0,j+.46,.46,F+.46,xt),ct(0,gt+.22,0,j+.08,.52,F+.08,Tt);let It=k();It>.41&&ct(j*.18,gt+1.48,-F*.18,j*.5,2.3,F*.4,Tt);let Wt=mt.d>220;if(mt.d<220){let qt=Zt(wt(75129+q*1949+st*89453));if(Vt){for(let Dt of[-1,1])ct(Dt*(j/2-.143),gt+.718,0,.33,.71,F,xt,n),ct(0,gt+.718,Dt*(F/2-.141),j,.71,.33,xt,n);if(qt()>.296){let[Dt,N]=vt(-j*.274,F*.25);n.rod(V(Dt,Q+gt+.42,N),V(Dt,Q+gt+2.07,N),.845,qt()>.2?Hi:Fn,.81,9),n.rod(V(Dt,Q+gt+2.05,N),V(Dt,Q+gt+2.29,N),.811,Cs,.618,9)}}if(It>.41&&(ct(j*.18,gt+2.689,-F*.18,j*.5+.29,.144,F*.4+.29,xt,n),ct(j*.179,gt+1.539,F*.028,.957,1.991,.079,dx,n),ct(j*.18,gt+2.626,F*.064,1.48,.12,.73,Cs,n)),!ht&&![3,5,9].includes(B.seed%13)&&qt()<.438){let Dt=j*.196,N=F*.297,I=qt()<.56?Fn:tt(3426651);ct(Dt,gt+.74,N,j*.333,.53,F*.179,Cs,n);for(let $=-1;$<=1;$++)ct(Dt+$*j*.116,gt+1.07,N,j*.108,.146,F*.181,I,n)}}if(Wt){if(mt.d<675)for(let qt of[-1,1])for(let Dt=0;Dt<X;Dt++)for(let N=-1;N<=1;N++){let[I,$]=vt(N*j*.302,qt*(F*.5+.05));l.place(I,Q+2.13+Dt*3.36,$,1.36,1.46,.12,et,Xd);let[dt,bt]=vt(qt*(j*.5+.05),N*F*.302);l.place(dt,Q+2.13+Dt*3.36,bt,.12,1.46,1.36,et,Xd)}return}for(let qt=0;qt<4;qt++){let Dt=qt%2===0,N=Dt?j:F,I=Dt?F:j,$=qt<2?1:-1;Vt||ct(Dt?0:$*(j/2-.14),gt+.72,Dt?$*(F/2-.14):0,Dt?j:.28,.65,Dt?.28:F,xt,n);let dt=wt(N/3);for(let bt=0;bt<dt;bt++)for(let ut=0;ut<X;ut++){let Xt=(bt+.5-dt/2)*(N/dt),At=(I*.5+.041)*$,[Qt,ee]=vt(Dt?Xt:At,Dt?At:Xt),Mt=ut===0&&bt===1&&qt===0,zt=Mt?dx:k()<.18?tt(11498816).multiplyScalar(.51):Xd.clone().multiplyScalar(.38+k()*.85);l.place(Qt,Q+ut*3.36+(Mt?1.78:2.13),ee,Dt?1.33:.119,Mt?2.61:1.56,Dt?.119:1.33,et,zt),!Vt&&!Mt&&(ct(Dt?Xt:At,ut*3.36+1.26,Dt?At:Xt,Dt?1.62:.37,.16,Dt?.37:1.62,xt,n),k()<.2&&ct(Dt?Xt:At,ut*3.36+.89,Dt?At:Xt,Dt?.89:.62,.5,Dt?.62:.89,Hi,n))}}if(!Vt){if(C(q,st,Q,j,F,gt,et,vt,ct,mt,X,xt,ht),E(vt,ct,j,F,gt,X,Q,ht,mt.d,b),k()>.29){let[qt,Dt]=vt(-j*.28,F*.24);n.rod(V(qt,Q+gt+.41,Dt),V(qt,Q+gt+2.04,Dt),.82,k()<.38?Fn:Hi,.82,10),n.rod(V(qt,Q+gt+1.92,Dt),V(qt,Q+gt+2.21,Dt),.83,xt,.51,10)}if(k()>.62){let[qt,Dt]=vt(j*.33,F*.32);n.rod(V(qt,Q+gt+.42,Dt),V(qt,Q+gt+4.9,Dt),.046,Fn)}}if(ht){let[qt,Dt]=vt(-j*.41,-F*.45);R(qt,Dt,Q,et)}}let D=$t("steel",{side:Ut});function U(){i.finish(s,r),n.finish(s,o),l.finish(s,!1,!0),_.finish(s,D),w.finish(s,!0,!0),c.finish(s,!1,!0),p.finish(s,f,!1),x.finish(s,!1,!0),v.finish(s,g,!0)}for(let B=0;B<u.length;B++)P(u[B]),(B===u.length-1||h(u[B])!==h(u[B+1]))&&U();let O=ux(s,Ki.access,je);Iv(s,Ki.homes,je,Ki.access.taken,O),ax(s,Ki.rounds);let z=new oe,H=[];for(let[B,q,st]of[[42,8,-1],[1839,8,1],[3120,7,-1],[4695,10,1],[6560,9,-1]]){let et;for(let Q=0;Q<q;Q++){let j=Ht(B+Q*36,st*8.6),F=nt(j.y,je(j.x,j.z));z.rod(V(j.x,j.y-3,j.z),V(j.x,F+9,j.z),.137,Cs,.089),z.box(j.x,F+8.58,j.z,3.4,.14,.15,Fn,-j.yaw);for(let X=-1;X<=1;X++){let ht=V(j.x+X*1.4*j.rx,F+8.87,j.z+X*1.4*j.rz);if(z.rod(ht.clone().add(V(0,-.3,0)),ht,.084,Fn),et){let yt=V(et.x+X*1.4*et.rx,et.y+8.87,et.z+X*1.4*et.rz),mt=yt;for(let gt=1;gt<=8;gt++){let Vt=gt/8,k=yt.clone().lerp(ht,Vt);k.y-=Vt*(1-Vt)*5.2,H.push(mt,k),mt=k}}}et={...j,y:F}}}return z.finish(s,o),s.add(new ma(new qe().setFromPoints(H),hi(new yo({color:2631718,opacity:.6,transparent:!0})))),u.length}de();de();function gx(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new qe,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=mx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let p=mx(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function mx(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Fe(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}de();var rl=new G;function Cn(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;rl.copy(t),rl[i]=0,rl.normalize();let c=.5*o/(o+a),h=1-rl.angleTo(s)/l;return Math.sign(rl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var du=class s extends _n{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,h=new G(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,v=new G,g=.5/o;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),f[x+0]=Cn(v,c,"z","y",r,i),f[x+1]=1-Cn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[x+0]=1-Cn(v,c,"z","y",r,i),f[x+1]=1-Cn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[x+0]=1-Cn(v,c,"x","z",r,t),f[x+1]=Cn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),f[x+0]=1-Cn(v,c,"x","z",r,t),f[x+1]=1-Cn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),f[x+0]=1-Cn(v,c,"x","y",r,t),f[x+1]=1-Cn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[x+0]=Cn(v,c,"x","y",r,t),f[x+1]=1-Cn(v,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};Kt();de();Kt();function vx(){return yi(2048,128,(t,e,i)=>{t.fillStyle="#000",t.fillRect(0,0,e,i);for(let n=0;n<=1;n++){let r=n*1024;t.fillStyle="#cfcfcf",t.font="italic 800 46px Barlow",t.fillText("S I R A J",r+24,80),t.font="bold 20px Arial",t.fillStyle="#777",t.fillText("305 / 35  R 21    108 Y",r+212,72),t.font="italic 800 42px Barlow",t.fillStyle="#bdbdbd",t.fillText("F A Y F A    G T",r+469,79),t.font="bold 19px Arial",t.fillStyle="#777",t.fillText("TUBELESS   •   RADIAL",r+734,70);for(let o=0;o<6;o++)t.beginPath(),t.moveTo(r+960+8*o,84),t.lineTo(r+973+8*o,42),t.lineWidth=o<3?5:3,t.strokeStyle="#c8c8c8",t.stroke()}},!1)}function xx(){let s={omega:{value:0},design:{value:0},...St};return new Pe({uniforms:s,transparent:!0,depthWrite:!1,side:Li,vertexShader:`
 varying vec2 v;
 varying vec3 eye;
 varying vec3 facing;
 void main(){
   v=position.yz;
   eye=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
   facing=(modelMatrix*vec4(normal,0.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
 `,fragmentShader:`
 varying vec2 v;
 varying vec3 eye;
 varying vec3 facing;
 uniform float omega; uniform vec3 uSun; uniform vec3 uSunlight; uniform float uDusk;
 uniform highp samplerCube uStreetCube;
 uniform float uCapture;
 uniform float design;
 float p;
 float integral(float a,float halfWidth){
   // Integral of a periodic rectangular pulse over angle.
   a+=halfWidth;
   float n=floor(a/p);
   return n*2.*halfWidth+min(a-n*p,2.*halfWidth);
 }
 float swept(float a,float h,float travel){
   return (integral(a+travel,h)-integral(a-travel,h))/(2.*travel);
 }
 void main(){
  float r=length(v);
  p=design<.5?1.25663706:design<1.5?1.04719755:.62831853;
  float q=clamp((r-.057)/.215,0.,1.);
  float theta=atan(v.x,v.y)-q*(design<.5?.094:design<1.5?.399:.022);
  float travel=max(.013,abs(omega)*.00315);
  float w=(design<.5?mix(.021,.011,q):design<1.5?mix(.026,.015,q):mix(.012,.0068,q))/r;
  float w2=abs(design-1.)<.5?mix(.016,.006,q)/r:w;
  float arc=design<.5?.241*smoothstep(.08,.95,q):design<1.5?.191*smoothstep(.36,1.,q):.078*q;
  float core=min(1.,swept(theta-arc,w,travel)+swept(theta+arc,w2,travel));
  float trim=min(core,swept(theta-arc-w*.438,w*.366,travel)+swept(theta+arc+w2*.438,w2*.366,travel));
  vec3 N=normalize(facing);
  vec3 I=normalize(eye);
  vec3 glint=vec3(.22);
  if(uCapture<.5)glint=min(vec3(1.48),textureLod(uStreetCube,reflect(I,N),3.4).rgb);
  float rim=pow(1.-abs(dot(N,I)),4.);
  vec3 shade=vec3(.026,.028,.032)+glint*(.059+.24*rim);
  vec3 silver=vec3(.19,.205,.23)+glint*.65+uSunlight*pow(max(0.,dot(N,uSun)),4.)*.75;
  vec3 col=mix(shade,silver,trim/max(core,.001))*(1.-uDusk*.4);
  if(abs(design-1.)<.5)col*=vec3(1.28,.75,.38);
  gl_FragColor=vec4(col,clamp(core,0.,1.));
 }`})}de();Kt();var re=(s,t)=>Array.from({length:s+1},(e,i)=>t(i/s,i)),$i=(s,t,e)=>s.map((i,n)=>it(i,t[n],e));function ui(s,t){let e=lt(t)*(s.length-1),i=pt(wt(e),s.length-2),n=s[nt(0,i-1)],r=s[i],o=s[i+1],a=s[pt(i+2,s.length-1)];return NM(n,r,o,a,e-i)}function NM(s,t,e,i,n){return t.map((r,o)=>r+.5*n*(e[o]-s[o]+n*(2*s[o]-5*r+4*e[o]-i[o]+n*(3*(r-e[o])+i[o]-s[o]))))}function ol(s,t){let e=0;for(;e<s.length-2&&t>s[e+1][0];)e++;let i=s[nt(0,e-1)],n=s[e],r=s[e+1],o=s[pt(e+2,s.length-1)],a=r[0]-n[0],l=lt((t-n[0])/a);return n.map((c,h)=>{if(h===0)return t;let u=(r[h]-c)/a,d=(v,g)=>v*g>0?2*v*g/(v+g):0,f=e?d((c-i[h])/(n[0]-i[0]),u):u,p=e+2<s.length?d(u,(o[h]-r[h])/(o[0]-r[0])):u;return it(c,r[h],l*l*(3-2*l))+l*(1-l)*a*((1-l)*f-l*p)})}function Rs(s,t,e,i,n,r=(a,l)=>[a,l,0],o=4){let a=[];n=pt(e/2,i/2,n);for(let l=0;l<4;l++){let c=s+(l===0||l===3?1:-1)*(e*.5-n),h=t+(l<2?1:-1)*(i*.5-n);for(let u=0;u<=o;u++){let d=(l+u/o)*Rt*.5;a.push(r(c+n*ft(d),h+n*Z(d)))}}return a}var un=class{constructor(){this.parts=new Map}piece(t){return this.parts.has(t)||this.parts.set(t,{p:[],uv:[],tri:[]}),this.parts.get(t)}patch(t,e,i=!1){let{p:n,uv:r,tri:o}=this.piece(t),a=e[0].length;for(let l=0;l<e.length;l++)for(let c=0;c<a;c++){let h=n.length/3,u=e[l][c];if(n.push(u[0],u[1],u[2]),r.push(u[3]??c/(a-1),u[4]??l/(e.length-1)),l&&c){let d=h-a-1,f=h-a,p=h-1;i?o.push(d,p,h,d,h,f):o.push(d,f,h,d,h,p)}}}grid(t,e,i,n,r=!1){this.patch(t,re(i,o=>re(e,a=>n(a,o))),r)}join(t,e){this.patch(t,e.map(i=>[...i,i[0]]))}face(t,e,i=!1){let{p:n,tri:r,uv:o}=this.piece(t),a=n.length/3;for(let l=0;l<e.length;l++){let c=e[l];if(n.push(...c.slice(0,3)),o.push(c[3]??0,c[4]??0),l>1){let h=a+l;i?r.push(a,h,h-1):r.push(a,h-1,h)}}}flat(t,e,i=2){let n=i===2?[0,1]:i===0?[2,1]:[0,2],r=e.map(u=>new Ot(u[n[0]],u[n[1]])),o=Ta.triangulateShape(r,[]),{p:a,tri:l,uv:c}=this.piece(t),h=a.length/3;for(let u of e)a.push(...u.slice(0,3)),c.push(u[3]??0,u[4]??0);for(let u of o)l.push(h+u[0],h+u[1],h+u[2])}plate(t,e,i,n=2){let r=e.map(o=>o.map((a,l)=>a+i[l]));this.flat(t,e,n),this.join(t,[e,r]),this.flat(t,r,n)}rod(t,e,i,n=.01,r=n,o=8,a=!0){let l=V(...e),c=V(...i),h=c.clone().sub(l).normalize(),u=V().crossVectors(h,W(h.y)<.91?V(0,1,0):V(1,0,0)).normalize(),d=V().crossVectors(h,u),f=(g,m)=>re(o,x=>g.clone().addScaledVector(u,ft(kt*x)*m).addScaledVector(d,Z(kt*x)*m).toArray()),p=f(l,n),v=f(c,r);this.patch(t,[p,v]),a&&(this.face(t,p.slice(0,o),!0),this.face(t,v.slice(0,o)))}line(t,e,i=.004,n=5,r=1,o=!1){let a=e.map(u=>V(...u)),l=r===1?a:new Sn(a,o).getPoints((a.length-1)*r);o&&r===1&&l.push(l[0]);let c=V(0,1,0),h=l.map((u,d)=>{let f=V().subVectors(l[pt(d+1,l.length-1)],l[nt(d-1,0)]).normalize();W(c.dot(f))>.992&&(c=W(f.x)>.55?V(0,1,0):V(1,0,0));let p=V().crossVectors(f,c).normalize();c=V().crossVectors(p,f).normalize();let v=typeof i=="function"?i(d/(l.length-1)):i;return re(n,g=>u.clone().addScaledVector(p,ft(g*kt)*v).addScaledVector(c,Z(g*kt)*v).toArray())});this.patch(t,h)}cuboid(t,e,i,n=0,r=null){let o=n?[[.001,0],[.708,.293],[1,1],[1,2],[.708,2.707],[.001,3]]:[[1,0],[1,3]],[a,l,c]=i,h=pt(n,a,l,c),u=o.map(([d,f])=>{let p=f<=1?-c+f*h:c-(3-f)*h;return Rs(0,0,2*(a-h*(1-d)),2*(l-h*(1-d)),h*d,(v,g)=>{let m=V(v,g,p);return r&&m.applyEuler(new Ei(...r)),m.add(V(...e)).toArray()},n?2:.9)});n||(u=[-c,c].map(d=>[[a,l,d],[-a,l,d],[-a,-l,d],[a,-l,d]].map(f=>{let p=V(...f);return r&&p.applyEuler(new Ei(...r)),p.add(V(...e)).toArray()}))),this.join(t,u),this.face(t,u[0],!0),this.face(t,u.at(-1))}build(){let t=new Map;for(let[e,{p:i,tri:n,uv:r}]of this.parts){if(i.some(a=>!Number.isFinite(a)))throw Error("Invalid surface on "+e);let o=an(i,n,null,r);o.computeBoundingSphere(),t.set(e,o)}return t}};function Is(s,t,e,i,n){let r=[];for(let[o,a]of t){if(n&&!n(o))continue;let l=e[o];if(!l)throw Error("Missing car material "+o);let c=Ee(s,a,l,0,0,0,!1);c.name=o,c.castShadow=!!i?.has(o),c.receiveShadow=!0,r.push(c)}return r}Kt();Kt();var mu=["Saqr GT","Barq R","Nimr"],Rn=[-1.428,1.38],Be=[-1,1],Wi=.158,pu=[[[-2.402,.964,.586,.643,.584],[-2.338,.979,.632,.67,.633],[-2.08,1.004,.674,.755,.709],[-1.76,1.018,.708,.854,.773],[-1.47,1.031,.74,.899,.827],[-1.26,1.027,.766,.887,.812],[-1.01,1.001,.798,.845,.765],[-.75,.964,.822,.822,.737],[-.13,.948,.847,.817,.742],[.24,.961,.831,.842,.755],[.67,1.01,.833,.897,.81],[.98,1.062,.841,.96,.857],[1.36,1.092,.88,1.001,.883],[1.65,1.084,.922,.991,.892],[1.95,1.051,.958,.979,.885],[2.18,1.012,.963,.974,.884],[2.303,.995,.985,.969,.867],[2.343,.985,.951,.927,.845]],[[-2.415,.958,.452,.588,.523],[-2.317,.989,.492,.631,.575],[-2.09,1.015,.583,.711,.65],[-1.73,1.039,.665,.834,.782],[-1.461,1.045,.701,.874,.81],[-1.27,1.036,.739,.852,.802],[-1.01,.994,.759,.809,.745],[-.63,.949,.762,.78,.718],[-.05,.93,.757,.766,.71],[.36,.958,.746,.79,.718],[.67,1.013,.746,.879,.779],[1.032,1.089,.759,.974,.844],[1.27,1.108,.796,.994,.856],[1.55,1.107,.843,.973,.865],[1.87,1.083,.89,.944,.859],[2.166,1.04,.938,.932,.83],[2.246,1.018,.922,.906,.811]],[[-2.457,.958,.735,.756,.667],[-2.363,.981,.78,.808,.705],[-2.08,1.005,.823,.835,.759],[-1.69,1.025,.859,.897,.816],[-1.419,1.029,.865,.913,.838],[-1.065,1.003,.852,.872,.812],[-.709,.977,.837,.852,.784],[-.12,.96,.83,.84,.778],[.54,.984,.851,.881,.789],[.936,1.06,.896,.958,.848],[1.336,1.097,.935,1.012,.903],[1.663,1.079,.958,1.007,.901],[1.961,1.047,.939,.973,.886],[2.225,1.006,.95,.955,.877],[2.361,.973,1.005,1.012,.896],[2.404,.96,.968,.974,.882]]],yx=(s,t=0)=>ol(pu[t],s),fn=(s,t,e)=>Jn(-((s-t)*(s-t))/(e*e)),No=class{constructor(t){this.t=t,this.a=pu[t][0][0],this.b=pu[t].at(-1)[0],this.fascia=t===1?.214:t===0?.194:.155,this.tail=t===1?.224:.157,this.rows=re(86,e=>it(this.a,this.b,e));for(let e of Rn)this.rows=this.rows.filter(i=>W(e-i)>.459),this.rows.push(e-.452,e-.44,e-.425,...re(32,i=>e-.415*ft(i*Rt)),e+.425,e+.44,e+.452);for(let[e]of pu[t])this.rows.every(i=>W(i-e)>.006)&&this.rows.push(e);this.rows.sort((e,i)=>e-i)}d(t){return yx(t,this.t)}warp(t,e,i){let n=W(e),r=.23*n*n+.77*n**5;return t+(this.fascia*r+.064*rt(.46,.155,i))*rt(this.a+.478,this.a,t)-(this.tail*r+.055*rt(.615,.202,i))*rt(this.b-.44,this.b,t)}deck(t,e,i=this.d(e)){let[,n,r,o,a]=i,l=W(t),c=rt(.1,.82,l),h=rt(.835,1,l),u=it(it(r,o,c),a,h),d=rt(-.47,-1.06,e)*rt(this.a,this.a+.26,e),f=rt(.24,1.12,e)*rt(this.b,this.b-.38,e);if(this.t===0){let p=.581+.054*(e+1.5);u+=d*(.016*fn(l,p,.056)-.029*fn(l,p-.102,.117)-.02*fn(l,.678,.069)),u-=.024*f*fn(l,.52,.11)}else if(this.t===1){let p=.46+.196*(e+1.62);u+=d*(-.066*fn(l,p,.18)+.014*fn(l,p+.161,.044)),u-=.035*f*fn(l,.58,.185)}else u+=d*(.06*(1-rt(.26,.39,l))+.012*fn(l,.465,.059)-.024*fn(l,.558,.14)),u-=.02*f*fn(l,.48,.12);return[n*t,u,this.warp(e,t,u)]}over(t,e,i=0){let n=this.d(e),r=this.deck(t/n[1],e,n);return r[1]+=i,r}arch(t){let e=pt(W(t-Rn[0]),W(t-Rn[1]));return e>.415?it(.37,Wi,rt(.415,.452,e)):.37+$n(nt(0,.415**2-e*e))}side(t,e,i,n=0,r=this.d(e)){let[,o,,,a]=r,l=lt((a-i)/(a-Wi)),c=pt(W(e-Rn[0]),W(e-Rn[1])),h=$n(c*c+nt(0,i-.37)**2)-.415,u=1-rt(.001,.139,h),d=rt(-1.17,-.738,e)*rt(1.169,.62,e),f=this.t===1?.061+.095*rt(.002,.406,e):this.t===0?.076:.048,p=[.63,.5,.59][this.t]+.113*e,v=o-.032*l-.048*l*l+.009*fn(l,.137,.09)*rt(0,.06,l)-d*(f*fn(l,p,.26)+.027*rt(.22,.86,l))+.009*fn(l,.93,.055);return v=it(v,o+.018*(1-rt(.005,.041,h))-.022*l,u),[t*(v+n),i,this.warp(e,1,i)]}end(t,e,i,n=0){let r=t<0?this.a:this.b,o=this.d(r);return[it(o[1],W(this.side(1,r,i,0,o)[0]),rt(.63,1,W(e)))*e,i,this.warp(r,e,i)+t*n]}};function _x(s,t){let{a:e,b:i,t:n,rows:r}=t;s.patch("paint",r.map(o=>{let a=t.d(o);return re(48,l=>t.deck(Z((l-.5)*Rt),o,a))}),!0);for(let o of Be){s.patch("paint",r.map(a=>{let l=t.d(a),c=t.arch(a);return[0,.047,.089,.139,.196,.25,.298,.348,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.884,.926,.971,1].map(h=>t.side(o,a,it(c,l[4],h),0,l))}),o<0),s.patch("black",r.map(a=>{let l=t.arch(a),c=t.side(o,a,l);return[c,[c[0]-o*.036,l-.012,c[2]],[o*.581,l-.007,c[2]],[o*.581,Wi,c[2]]]}));for(let a of Rn){let l=r.filter(h=>W(h-a)<.454);s.patch(n===1?"carbon":"paint",l.map(h=>{let u=t.arch(h),d=(h-a)/.415,f=nt(0,u-.37)/.415;return[[0,-.002],[.005,.004],[.017,.003],[.024,-.001]].map(([p,v])=>t.side(o,h+p*d,u+p*f,v))}));let c=l.map(h=>t.side(o,h,t.arch(h)-.006,-.004));s.line("black",c,.009,5)}FM(s,t,o),BM(s,t,o),zM(s,t,o)}s.cuboid("black",[0,.156,0],[.608,.036,2.13]);for(let o of[e,i]){let a=o<0?1:-1;s.grid("carbon",22,3,(l,c)=>{let h=o+a*c*.366;return[t.side(1,h,Wi)[0]*(2*l-1),Wi-.004,t.warp(h,2*l-1,Wi)]})}}function zM(s,t,e){let{t:i}=t,n=(r,o)=>{let a=it(-.974,.919,r),l=rt(i===1?.433:.646,1,r),c=rt(.246,0,r),h=i===1?.111:i===0?.057:.023,u=.971+r*.017+c*.025+l*.091,d=[[.735,.158],[u-.076,.149],[u,.139],[u+.029,.118],[u+.027,.101],[u-.022,.093],[.687,.099]],f=[[.724,.171+l*h],[u-.12,.181+l*h],[u-.028,.155+l*h*.76],[u-.01,.139],[.79,.135]];return(o?f:d).map(([p,v])=>[e*p,v,a])};for(let r of[0,1]){let o=r===0?"carbon":i===1?"satin":"paint",a=re(23,l=>n(l,r));s.patch(o,a);for(let l of[a[0],a.at(-1)])s.flat(o,l)}if(i===1){let r=[[-.068,.144],[.293,.198],[.691,.289],[.866,.354],[.901,.214],[.878,.155],[.642,.126]];s.plate("carbon",r.map(([o,a])=>[e*(1.014+.034*o),a,o]),[-e*.052,0,0],0),s.line("satin",r.slice(0,4).map(([o,a])=>[e*(1.014+.034*o),a,o]),.006,5,4)}}function FM(s,t,e){let{t:i}=t,n=[-.907,-.926,-.786][i],r=[.687,.51,.77][i],o=[[n+.045,t.d(n)[4]],[n,.646],[n+.043,.39],[n+.126,.246],[-.381,.226],[.13,.233],[r-.112,.284],[r-.052,.433],[r,.682],[r-.015,t.d(r)[4]]];s.line("black",re(53,u=>{let[d,f]=ui(o,u);return t.side(e,d,f,.001)}),.00355,4);for(let u of[n+.045,r-.015])s.line("black",re(7,d=>t.deck(e*(1-d*.189),u+.008*d)),.00345,4);let a=r-.23,l=t.d(a)[4]-.057,c=(u,d,f)=>t.side(e,u,d,f);for(let[u,d,f,p]of[["black",.184,.037,.003],["satin",.149,.022,.008],["silver",.122,.004,.011]]){let v=Rs(a,l+(u==="silver"?.008:0),d,f,f*.489,(g,m)=>c(g,m,p),4);s.face(u,v)}let h=(u,d)=>{s.grid("black",12,12,(f,p)=>{let[v,g]=$i(ui(u[0],f),ui(u[1],f),p);return t.side(e,v,g,d+.006)})};if(i===2){let u=[[[-.901,.714],[-.632,.678],[-.415,.635]],[[-.848,.517],[-.602,.539],[-.398,.62]]];h(u,.004);for(let d=0;d<3;d++)s.grid("silver",2,7,(f,p)=>{let[v,g]=$i(ui(u[0],.08+d*.238+.04*f),ui(u[1],.158+d*.238+.04*f),p);return t.side(e,v,g,.014+Z(Rt*f)*.013)})}else{let u=i===1?[[[.239,.548],[.515,.67],[.832,.79],[.992,.829]],[[.258,.495],[.485,.326],[.724,.248],[.868,.334]]]:[[[.52,.355],[.66,.537],[.823,.604],[.927,.617]],[[.613,.291],[.744,.239],[.839,.237],[.896,.252]]];if(h(u,.005),s.grid("carbon",10,5,(d,f)=>{let p=Math.round(f*5),v=ui(u[0],d),[g,m]=$i(v,ui(u[1],d),[.062,.025,0,-.027,-.071,-.116][p]);return t.side(e,g,m,[.004,.025,.039,.037,.015,-.012][p]*Z(Rt*d)+.005)}),s.grid("paint",10,10,(d,f)=>{let[p,v]=$i(ui(u[0],.77+.23*f),ui(u[1],.71+.29*f),d),g=t.side(e,p,v,.016),m=t.side(e,p-.014,v);return[it(W(m[0])+.02+.051*Z(Rt*d),W(g[0])-.026*f*f,f)*e,v,m[2]+.017*f]}),i===0){for(let f=0;f<3;f++)s.grid("carbon",7,2,(p,v)=>{let[g,m]=$i(ui(u[0],.361+.436*p),ui(u[1],.333+.436*p),.35+.198*f+.047*v);return t.side(e,g,m,.027+Z(Rt*v)*.004)});let d=[[[-.992,.684],[-.823,.674],[-.666,.694]],[[-.944,.476],[-.806,.499],[-.663,.683]]];h(d,.005);for(let f=0;f<3;f++)s.grid("satin",9,2,(p,v)=>{let[g,m]=$i(ui(d[0],.046+.818*p),ui(d[1],.041+.818*p),.164+.274*f+.048*v);return t.side(e,g,m,.025-.009*v)})}}}function BM(s,t,e){let i=t.t,n=[-.648,-.768,-.482][i],r=[.918,.856,.955][i],o=[[e*.826,r-.112,n+.098],[e*.896,r-.069,n+.043],[e*.984,r-.035,n+.018],[e*1.025,r,n]];s.line("satin",o,c=>it(.038,.021,Z(Rt*c)),7,3);let a=(c,h,u)=>[e*(1.026+.132*h*ft(c)),r+.065*h*Z(c)+.016*h*ft(c),n+u+.064*h*ft(c)],l=(c,h)=>re(18,u=>a(u*2*Rt,c,h));s.patch(i===0?"carbon":"paint",[[.015,-.107],[.465,-.099],[.843,-.06],[1,-.014],[.988,.023],[.924,.041]].map(([c,h])=>l(c,h))),s.patch("black",[l(.924,.04),l(.866,.046),l(.793,.036),l(.004,.035)]),s.patch("mirror",[l(.821,.041),l(.52,.044),l(.004,.047)]),s.grid("silver",9,1,(c,h)=>a(it(-1.14,-.06,c),1.006,.009*h-.016))}Kt();var OM=[[[-1.018,.788,.8,.824,.224],[-.865,.887,.76,.84,.192],[-.377,1.191,.682,.855,.129],[-.149,1.282,.649,.858,.085],[.078,1.319,.635,.858,.018],[.345,1.321,.632,.857,-.013],[.637,1.276,.657,.85,-.059],[.936,1.185,.696,.85,-.101],[1.316,1.043,.753,.847,-.148],[1.756,.891,.792,.835,-.174]],[[-1.273,.674,.784,.821,.255],[-1.116,.781,.759,.834,.231],[-.712,1.023,.702,.846,.176],[-.408,1.162,.65,.851,.104],[-.13,1.219,.62,.853,.033],[.165,1.228,.626,.862,-.008],[.437,1.209,.65,.86,-.064],[.676,1.133,.672,.854,-.084],[1.137,1.038,.725,.873,-.073],[1.396,.969,.751,.884,-.061],[1.683,.829,.811,.886,-.127]],[[-.81,.817,.799,.834,.168],[-.639,.947,.78,.849,.149],[-.271,1.225,.721,.857,.105],[-.064,1.311,.691,.864,.074],[.198,1.36,.68,.867,.024],[.53,1.353,.686,.862,-.023],[.773,1.312,.703,.86,-.081],[1.12,1.202,.726,.854,-.119],[1.43,1.063,.757,.848,-.149],[1.82,.894,.796,.849,-.2]]];function Yd(s){let t=s.t,e=OM[t],i=e[0][0],n=e.at(-1)[0],r=[-.207,-.413,-.073][t],o=[.675,.497,.837][t],a=(c,h,u=0)=>{let[,d,f,,p]=ol(e,c),v=W(h),g=f*h,m=v*v,x=nt(0,d-s.over(g,c+p*m)[1]);return[g,d-x*(.096*m+.033*m*m*m)-.017*m+u,c+p*m]};return{start:i,end:n,nose:r,back:o,top:a,side:(c,h,u,d=0)=>{let[,,f,p,v]=ol(e,c),g=a(c,u),m=s.over(p*u,c+v,-.016),x=$i(g,m,h);return x[0]+=u*(.024*Z(h*Rt)+d),x}}}function bx(s,t){let{start:e,end:i,nose:n,back:r,top:o,side:a}=Yd(t),l=t.t,c=l===1?.934:.948,h=l===1?.745:l===2?.853:.899,u=(f,p,v,g,m,x=16,_=15,b=0)=>{s.grid(f,x,_,(T,y)=>o(it(p,v,y),it(g,m,T),b),!0)};u("glass",e,n,-c,c,26),u(l===1?"bayglass":"glass",r,i,-h,h,26);let d=l===1?.863:.812;u(l===2?"paint":"carbon",n,r,-d,d,24,14);for(let f of Be){u("paint",n,r,f*d,f,4,14);for(let[y,M,A]of[[e,n,c],[r,i,h]])u(l===1?"satin":"paint",y,M,f*A,f,5,16),s.line("black",re(16,S=>o(it(y,M,S),f*A)),.009,5);s.line("black",re(22,y=>o(it(n,r,y),f*d)),.0037,4),s.line("paint",re(32,y=>o(it(e,i,y),f,-.009)),.014,6);let p=e+.177,v=[.439,.241,.59][l],g=[1.08,.814,1.244][l],m=y=>.066+.038*rt(n,p,y)+.12*rt(v,g,y),x=y=>.939-.72*rt(v+.038,g+.152,y)-.077*rt(n,p,y),_=(y,M,A=0)=>a(y,it(m(y),x(y),M),f,A);s.grid("paint",6,6,(y,M)=>a(it(e,p,y),M,f)),s.grid("paint",15,9,(y,M)=>a(it(g,i,y),M,f)),s.grid("paint",34,2,(y,M)=>{let A=it(p,g,y);return a(A,M*m(A),f)}),s.grid("satin",34,2,(y,M)=>{let A=it(p,g,y);return a(A,it(x(A),1,M),f)});for(let[y,M,A,S]of[["glass",p,v,20],["black",v,v+.048,2],["glass",v+.048,g,9]])s.grid(y,S,8,(w,E)=>_(it(M,A,w),E));for(let y of[p,v,v+.048,g])s.line("black",re(8,M=>_(y,M)),.009,5);for(let y of[0,1])s.line(l===2&&y?"silver":"black",re(30,M=>_(it(p,g,M),y)),y?.007:.011,5);if(l===1){let y=(M,A)=>{let S=it(.471,1.702,M),w=o(S,f*.931),E=t.over(f*(.76+.061*M),S),C=$i(w,E,A);return C[0]-=f*.053*Z(M*Rt)*Z(A*Rt),C[1]+=(.051+.056*Z(A*Rt))*Z(M*Rt),C};s.grid("paint",15,6,y),s.line("satin",re(16,M=>y(M,0)),.012),s.grid("satin",16,3,(M,A)=>$i(y(M,0),o(it(.471,1.702,M),f*.763),A))}let b=f*.359,T=re(8,y=>o(e+.127+.037*y,b-.382+.744*y,.011));s.line("black",T,.008,5),s.line("black",[o(e+.074,b-.255),T[5]],.009,5)}for(let[f,p]of[[n,c],[r,h]])s.line("black",re(20,v=>o(f,(2*v-1)*p)),.011,5);if(u("black",n-.048,n,-c,c,26,2,-.004),u("black",e,e+.101,-c,c,26,2,-.005),u("black",r,r+.025,-h,h,26,1,-.002),u("black",i-.14,i,-h,h,26,2,-.003),l===1)VM(s,t,o);else{for(let f=0;f<9;f++){let p=r+.071+f*.083;s.line("wire",re(12,v=>o(p,h*(2*v-1),-.0055)),.00192,4)}u("black",r+.047,r+.114,-.296,.296,10,1,-.007),u("stop",r+.065,r+.09,-.267,.267,10,1,.003)}if(l===0){let f=o(.462,0);s.grid("satin",9,10,(p,v)=>{let g=p*kt,m=1-.86*v;return[ft(g)*.032*m,f[1]-.017+.088*v,f[2]+.081*Z(g)*m+.056*v]})}GM(s,t,o)}function VM(s,t,e){s.grid("black",14,9,(i,n)=>t.over((i*2-1)*.565,.601+n*.994,.009));for(let i of Be){let n=(r,o,a=0)=>[i*r,.954-.113*(o-.752)+a,o];s.cuboid("black",n(.273,1.056,-.063),[.169,.047,.345],.021,[.117,0,0]),s.cuboid("red",n(.241,1.048,-.023),[.096,.043,.316],.021,[.113,0,0]);for(let r=0;r<6;r++){let o=.8+r*.094;s.line("alloy",[n(.013,o,-.021),n(.111,o,.031),n(.154,o,.016),n(.2,o,-.024)],.027,7,3),s.rod("silver",n(.289,o,.019),n(.289,o,.024),.008,.008,6),s.line("satin",[n(.336,o,-.028),n(.401,o,-.009),n(.43,o,-.054)],.019,6,3)}for(let r=0;r<3;r++)s.line("silver",[n(.199+r*.019,.791,.021),n(.199+r*.019,1.316,.021)],.0035);s.rod("alloy",[.426*i,1.061,.731],[-.415*i,.932,1.36],.013,.013,8),s.rod("satin",[.42*i,.897,1.36],[.42*i,.944,1.36],.035,.035,9);for(let r=0;r<3;r++)s.grid("carbon",8,4,(o,a)=>e(.716+.13*r+a*.067,i*(.737-.163*o),.009+.023*a))}s.cuboid("black",[0,.937,1.071],[.041,.029,.302],.018,[.123,0,0]),s.rod("silver",[0,.996,1.049],[0,1.011,1.049],.037,.031,12)}function GM(s,t,e){let i=t.t,n=[0,-.137,.137][i],r=[.802,.748,.839][i],o=r-.802;s.grid("black",18,23,(a,l)=>{let c=it([-.94,-1.16,-.726][i],[1.554,.652,1.63][i],l);return t.over((2*a-1)*.813,c,.008)},!0),s.cuboid("black",[0,.847+o,-.52+n],[.737,.043,.183],.041),s.cuboid("satin",[-.35,.893+o,-.438+n],[.176,.047,.107],.041),s.rod("black",[-.354,.807+o,-.554+n],[-.354,.817+o,-.226+n],.047),s.line("black",re(28,a=>[-.354+.169*Z(kt*a),.816+o+.162*ft(kt*a),-.241+n-.044*ft(kt*a)]),.019,6),s.cuboid("black",[0,e(-.197+n,0)[1]-.086,-.22+n],[.132,.036,.026],.013);for(let a of Be){let l=a*.349,c=.332+n;s.cuboid("black",[l,.903+o,c],[.219,.105,.063],.057,[-.148,0,0]),s.cuboid("black",[l,1.115+o,c+.024],[.135,.067,.051],.041,[-.124,0,0]);for(let h of Be)s.line("black",[[l+h*.196,.862+o,c-.062],[l+h*.207,.969+o,c-.056],[l+h*.124,1.051+o,c+.021],[l+h*.101,1.139+o,c+.015]],.036,6,3),s.line("red",[[l+h*.093,.821+o,c-.086],[l+h*.086,.986+o,c-.073],[l+h*.082,1.027+o,c],[l+h*.075,1.002+o,c+.181],[l+h*.066,.869+o,c+.383]],.017,5,2);s.cuboid("black",[l,1.026+o,c+.026],[.019,.071,.038],.013),i!==1?(s.rod("alloy",[.611*a,.838+o,c+.292],[-.578*a,1.16+o,c+.251],.021,.021,8),s.line("satin",[[.752*a,.843+o,c+.257],[.617*a,1.149+o,c+.224],[.517*a,1.191+o,c+.235],[0,1.211+o,c+.238]],.023,7,3)):s.cuboid("black",[.282*a,.92,c+.4],[.301,.203,.042],.018)}}Kt();Kt();function al(s,t,e,i,n=.003,r=3,o=!1){s.line(t,re((i.length-1)*r,a=>e(...ui(i,a))),n,5,1,o)}function Or(s,t,e,i,n,r=12,o=2){s.grid(t,r,o,(a,l)=>e(...$i(ui(i,a),ui(n,a),l)))}function Zd(s,t,e,i,n){let r=t.t,o=e<0?t.a:t.b,a=x=>t.deck(x*i,o)[1],l=e>0,c=x=>l?[.596+.063*rt(.44,.94,x),.643+.041*rt(.28,.932,x),.634+.046*rt(.58,.99,x)][r]:[.448+.029*rt(.49,1,x),.335+.111*rt(.374,.98,x),.477+.02*rt(.42,1,x)][r],h=x=>a(x)-(l?[.057,.075,.059]:[.059,.042,.072])[r],u=(x,_)=>_*rt(1,.923,x),d=(x,_,b=0)=>t.end(e,x*i,it(h(x),c(x),_),u(x,b-.039)),f=(x,_,b)=>t.end(e,x*i,_,u(x,b)),p=re(24,x=>x);s.patch("paint",p.map(x=>[t.deck(x*i,o),f(x,it(a(x),h(x),.408),.012),f(x,it(a(x),h(x),.809),.012),f(x,h(x),.003),d(x,0)])),s.patch("paint",p.map(x=>[d(x,1),f(x,c(x)-.008,.006),f(x,c(x)-.029,.019),f(x,c(x)-.052,.007),f(x,c(x)-.058,-.076)]));for(let[x,_,b]of n){let T=b==="paint",y=nt(3,Math.ceil((_-x)*27));if(s.grid(b,y,4,(M,A)=>d(it(x,_,M),A,T?.046+.005*Z(A*Rt):0)),T)for(let M of[x,_])s.grid(b,1,4,(A,S)=>d(M,S,.046*A))}s.grid("grille",28,6,(x,_)=>{let b=f(x,it(Wi,c(x)-.043,_),-.088);return[...b,b[0]*6,b[1]*6]});let v=(x,_,b)=>f(x,it(c(x)-.05,Wi,_),b);s.patch("carbon",p.map(x=>[v(x,.921,-.092),v(x,.966,.007),v(x,1,.021),f(x,.127,.013),f(x,.138,-.084)]));let g=p.map(x=>{let _=(b,T)=>{let y=t.end(e,i*x,b,T+.012*rt(.47,.84,x));return y[0]+=i*(.019+.049*rt(.68,1,x))*x,y};return[_(.152,-.118),_(.146,.06),_(.137,.075),_(.114,.072),_(.109,-.051),_(.125,-.187)]});for(let x=1;x<=9;x++){let _=x/9,b=t.side(i,o-e*.414*_,Wi),T=b[0]*i+(1-_)*.068;g.push([[T-.139,.178],[T,.154],[T+.01,.141],[T+.006,.109],[T-.09,.104],[T-.151,.14]].map(([y,M])=>[y*i,M,b[2]]))}s.patch("carbon",g),s.flat("carbon",g.at(-1));let m=l?r===1?.923:.895:.906;return s.patch("paint",re(7,x=>{let _=it(m,1,x);return[v(_,0,-.035),v(_,.034,.012),v(_,.151,.016),v(_,.425,.018),v(_,.736,.011),v(_,.932,.01),v(_,1,0)]})),s.grid("black",1,7,(x,_)=>v(m,_,it(-.09,.009,x))),{F:d,G:v,edge:f,upper:a,lower:c,y0:h}}function wx(s,t,e,i,n,r){let a=[[.985,.005],[1,.014],[.847,.02],[.733,.016],[.663,.024],[.06,.035]].map(([l,c])=>Rs(e,i,n*l,r*l,r*.112*l,(h,u)=>t(h,u,c),3));for(let[l,c]of["alloy","silver","satin","ice","head"].entries())s.join(c,[a[l],a[l+1]]);s.face("head",a.at(-1))}function HM(s,t,e,i){let n=t.t;if(n===0){let r=[[.504,.204],[.632,.191],[.801,.212],[.916,.251],[.965,.201]];Or(s,"ice",(o,a)=>i(o,a,.021),r,r.map(([o,a])=>[o,a+.293])),Or(s,"head",(o,a)=>i(o,a,.027),r,r.map(([o,a])=>[o,a+.126]));for(let o=0;o<4;o++)wx(s,i,.58+.09*o,.659,.069,.316);s.line("amber",[i(.948,.463,.023),i(.977,.361,.023)],.0065),s.line("silver",re(14,o=>i(.531+.389*o,.883-.09*o,.011)),.0037,4)}else if(n===1){let r=[[.55,.774],[.695,.609],[.853,.336],[.971,.134]];Or(s,"head",(o,a)=>i(o,a,.03),r,r.map(([o,a])=>[o,a+.126])),Or(s,"head",(o,a)=>i(o,a,.028),[[.73,.55],[.878,.727],[.922,.822]],[[.73,.657],[.865,.83],[.91,.923]],9);for(let o=0;o<3;o++)wx(s,i,.65+.064*o,.302-.034*o,.043,.185);s.line("amber",[i(.927,.546,.02),i(.956,.361,.02)],.006)}else{for(let r=0;r<2;r++){let o=.587+r*.209,a=.485,l=(h,u)=>re(24,d=>i(o+.096*h*ft(d*kt),a+.418*h*Z(d*kt),u)),c=[[1,.004],[.991,.02],[.904,.034],[.787,.034],[.713,.02],[.476,.02],[.356,.026],[.049,.033]].map(h=>l(...h));for(let[h,u]of["satin","silver","head","ice","black","alloy","head"].entries())s.patch(u,[c[h],c[h+1]])}s.line("amber",[i(.932,.257,.012),i(.932,.843,.014)],.007)}}function WM(s,t,e,i){let n=t.t,r=(o,a,l,c,h,u=.021,d=-.084)=>{s.patch(o,re(9,f=>{let p=it(a,l,f),v=it(c,h,f)*(1+.39*Wa(W(f*2-1),7));return[[-1,d],[-1,u-.017],[-.812,u],[.808,u],[1,u-.021],[1,d]].map(([g,m])=>i(p+g*v,f,m))}))};if(n===0){r("paint",.541,.678,.052,.048),r("carbon",.46,.61,.014,.018,-.006),r("paint",.917,.918,.037,.034);for(let o=0;o<6;o++)r("satin",.034+o*.073,.048+.094*o,.009,.009,-.036);for(let o=0;o<3;o++){let a=(l,c)=>i(it(.614+.114*c,.936,l),c,.015*Z(Rt*l)-.015);s.grid("satin",8,2,(l,c)=>a(l,.207+.247*o+.074*c)),s.grid("alloy",8,1,(l,c)=>a(l,.207+.247*o+.013*c))}}else if(n===1)r("paint",.081,.317,.073,.067,.031),r("paint",.892,.858,.061,.06),r("carbon",.671,.409,.044,.053,-.002),r("carbon",.748,.609,.016,.017,.017),s.grid("paint",13,4,(o,a)=>i(.133*o,a*.47,.026-.031*a)),s.grid("ice",8,1,(o,a)=>i(.86-.068*o,.152+.551*o+.024*a,.021));else{r("paint",.709,.616,.123,.075,.023),r("paint",.902,.892,.058,.087);for(let o=0;o<3;o++)s.grid("alloy",11,2,(a,l)=>i(.586*a,.232+.265*o+.039*l,-.018+Z(Rt*l)*.008));s.grid("head",8,1,(o,a)=>i(.746+o*.119,.644+.064*a,.008))}}function qM(s,t,e){let i=t.t;for(let n=0;n<(i===2?1:2);n++){let r=t.a,o=.187+.106*n,a=[[.727,.037,.021],[.896,.008,.072],[.986,.027,.173],[1.027,.077,.323],[1.012,.112,.498]],l=re(15,c=>{let[h,u,d]=ui(a,c),f=Z(Rt*c);return[[-.163,.006],[-.014,.007],[.011,.001],[.008,-.007],[-.131,-.007]].map(([p,v])=>[e*(h+p-.02*n),o+u+v,r+d+.033*n])});s.patch("carbon",l),s.flat("carbon",l[0]),s.flat("carbon",l.at(-1))}}function Sx(s,t){let e=t.t;for(let i of Be){let n=e===2?[[0,.466,"grille"],[.466,.972,"black"],[.972,1,"paint"]]:[[0,e===0?.476:.509,"paint"],[e===0?.476:.509,.986,"black"],[.986,1,"paint"]],{F:r,G:o}=Zd(s,t,-1,i,n);if(HM(s,t,i,r),WM(s,t,i,o),qM(s,t,i),e===2){for(let a=0;a<3;a++)s.grid("alloy",12,1,(l,c)=>r(.491*l,.177+.29*a+.057*c,.01));s.line("silver",re(14,a=>r(.486*a,.912,.021)),.004)}}jd(s,t)}function jd(s,t){let e=t.t;for(let i of Be){let n=(c,h,u=.004)=>t.over(i*c,h,u);al(s,"black",(c,h)=>n(c,h,.001),e===0?[[.468,-2.379],[.594,-2.108],[.621,-1.654],[.632,-1.132],[.754,-.824]]:e===1?[[.458,-2.402],[.513,-2.114],[.658,-1.693],[.719,-1.371],[.8,-1.049]]:[[.571,-2.426],[.653,-2.218],[.643,-1.571],[.672,-1.053],[.788,-.631]],.0029,7);let o=e===0?[[.264,-1.991],[.344,-1.824],[.433,-1.637],[.499,-1.411]]:e===1?[[.181,-1.966],[.222,-1.818],[.308,-1.624],[.406,-1.435]]:[[.312,-1.451],[.313,-1.341],[.328,-1.142],[.338,-1.031]],a=e===0?[[.244,-1.946],[.267,-1.757],[.296,-1.556],[.315,-1.327]]:e===1?[[.17,-1.934],[.167,-1.744],[.186,-1.568],[.21,-1.381]]:[[.471,-1.51],[.48,-1.331],[.491,-1.202],[.502,-1.049]];Or(s,"black",n,o,a,18,8),al(s,"satin",n,o,.005,4),al(s,"satin",n,a,.005,4);let l=e===0?6:e===1?3:5;for(let c=0;c<l;c++)s.grid("carbon",7,3,(h,u)=>{let d=(c+1+.587*u)/(l+1.16),[f,p]=$i(ui(o,d),ui(a,d),h);return n(f,p,.007+.019*u*Z(Rt*h))});if(e!==2)for(let c=0;c<(e===0?3:2);c++){let h=-1.375+.083*c;s.grid("black",12,3,(u,d)=>n(.723+.204*u,h+.08*u+.053*d*Z(u*Rt),.006)),s.grid("carbon",12,3,(u,d)=>n(.731+.201*u,h+.08*u+.032*d*Z(u*Rt),.008+.021*d*Z(Rt*u)))}}gu(s,t.t,(i,n,r)=>t.over(i,t.a+.144+n,.007+r),.05)}function gu(s,t,e,i){let n=[[[-1,.71],[0,.89],[1,.71],[.81,.14],[0,-1],[-.81,.14]],[[-1,.568],[0,1],[1,.568],[0,-1]],[[-.86,.76],[.86,.76],[.86,-.325],[0,-1],[-.86,-.325]]][t],r=(o,a)=>n.map(([l,c])=>e(i*l*o,i*c*o,a));s.join("silver",[r(1,0),r(.842,.0021)]),s.face("black",r(.842,.0017));for(let o of Be){let a=[[[0,-.67],[0,.294],[.756,.491],[.537,.161],[.251,.107]],[[0,-.706],[.17,.134],[.516,.291],[0,.65]],[[0,-.558],[0,.522],[.546,.522],[.546,-.243],[.319,.304],[.211,.236]]][t];s.face(t===1?"amber":"silver",a.map(([l,c])=>e(o*i*l,i*c,.0033)))}}function Mx(s,t){return[[t*.726,.789,2.318],[t*.757,.747,2.177],[t*.694,.785,2.376]][s]}function tr(s,t){return[[t*.664,.283,2.339],[t*.11,.497,2.278],[t*.683,.282,2.408]][s]}function XM(s,t,e){let i=(n,r,o,a=.024,l=16)=>Or(s,n,(c,h)=>e(c,h,a),r,o,l);if(t===0){let n=[[0,.165],[.28,.157],[.573,.156],[.812,.146],[.959,.119]],r=[[.359,.746],[.579,.752],[.818,.661],[.919,.414],[.969,.17]];i("red",n,n.map(([o,a])=>[o,a+.233]),.015,24),i("tail",n,n.map(([o,a])=>[o,a+.091]),.031,24),i("red",r.map(([o,a])=>[o-.013,a-.133]),r.map(([o,a])=>[o+.02,a+.104]),.015),i("tail",r,r.map(([o,a])=>[o+.013,a+.075]),.026);for(let o=0;o<8;o++){let a=.459+o*.053,c=.634-rt(.639,.86,a)*.103;i("ruby",[[a-.047,.321],[a-.013,c]],[[a-.018,.321],[a+.027,c]],.024,2),i("tail",[[a-.047,.331],[a-.014,c]],[[a-.04,.331],[a-.004,c]],.029,2)}s.grid("silver",11,1,(o,a)=>e(.366+.287*o,.917-.054*o+.034*a,.018))}else if(t===1){let n=[[.154,.346],[.281,.267],[.479,.246],[.714,.277],[.977,.181]];i("red",n,n.map(([r,o])=>[r,o+.237]),.016,21),i("tail",n,n.map(([r,o])=>[r,o+.092]),.031,21);for(let r=0;r<3;r++){let o=.376+r*.18,a=[[o,.343],[o+.098,.666],[o+.142,.79]],l=[[o+.061,.338],[o+.093,.464],[o+.178,.768]];i("ruby",a,l,.022,9),i("tail",a,a.map(([c,h])=>[c+.021,h]),.033,9)}i("tail",[[.519,.799],[.766,.731],[.885,.412],[.969,.229]],[[.534,.879],[.794,.805],[.912,.47],[.979,.25]],.028),s.grid("silver",8,1,(r,o)=>e(.192+.141*r,.508+.053*o-.085*r,.026))}else for(let n=0;n<2;n++){let r=.527+n*.263,o=.464,a=n?.118:.115,l=n?.456:.433,c=(u,d)=>re(36,f=>e(r+a*u*ft(kt*f),o+l*u*Z(kt*f),d)),h=[[1,0],[.996,.019],[.946,.033],[.875,.038],[.746,.043],[.676,.033],[.601,.02],[.508,.018],[.462,.017],[.274,.017],[.221,.022],[.03,.022]].map(u=>c(...u));for(let[u,d]of["satin","silver","red","tail","ruby","red","black","ruby","satin","silver","ruby"].entries())s.patch(d,[h[u],h[u+1]]);s.face("ruby",h.at(-1));for(let u=0;u<15;u++)s.grid("tail",2,1,(d,f)=>{let p=(u+.65*d)*kt/15;return e(r+a*(.435-.102*f)*ft(p),o+l*(.435-.102*f)*Z(p),.027)})}}function YM(s,t,e,{G:i,lower:n,edge:r}){let o=t.t,a=(p,v,g,m,x,_=.013)=>{s.patch(p,re(8,b=>{let T=it(v,g,b),y=it(m,x,b)*(1+.26*Wa(W(b*2-1),5));return[[-1,-.091],[-1,_-.019],[-.889,_],[.834,_],[1,_-.015],[1,-.089]].map(([M,A])=>i(T+y*M,b,A))}))},l=p=>n(p)-.038,c=p=>[.401+.018*rt(.231,.5,p)+.017*rt(.663,.933,p),.508-.137*rt(.078,.41,p)+.089*rt(.543,.951,p),.423+.033*rt(.206,.791,p)][o],h=p=>[.498+.053*rt(.212,.361,p)-.094*rt(.78,.972,p),.486-.082*rt(.138,.514,p)+.059*rt(.489,.955,p),.597-.034*rt(.41,.825,p)][o];if(o!==1)if(s.patch("paint",re(25,p=>{let v=c(p),g=h(p);return[[g,-.084],[g,.007],[g-.014,.027],[it(g,v,.724),.034],[v,.014],[v-.014,-.067]].map(([m,x])=>r(p,m,x))})),a("paint",.915,.895,.028,.043),o===2)a("paint",.805,.817,.046,.034),s.grid("satin",10,2,(p,v)=>i(.519+.236*p,.13+.038*v,.003));else{a("carbon",.845,.805,.016,.012,-.018);for(let p=0;p<3;p++)s.grid("satin",8,2,(v,g)=>i(.444+.396*v,.045+.091*p+.031*g,-.044+.012*g))}else{a("paint",.908,.76,.076,.065),a("carbon",.374,.517,.034,.052,-.018);for(let p=0;p<4;p++)s.grid("satin",7,2,(v,g)=>i(.571+.29*v,.143+.137*p+.052*g,-.037+.018*g));s.patch("paint",re(24,p=>{let v=.229+.714*p,g=c(v),m=Z(Rt*p);return[[g+.066*m,-.091],[g+.066*m,-.009],[g+.061*m,.026],[g+.025*m,.009],[g,-.064]].map(([x,_])=>r(v,x,_))}))}let u=(p,v)=>r(p*.91,it(.132,c(p*.91)+.005,v),-.041+.077*Z(Rt*v));if(s.grid("carbon",21,9,u),o!==1){let[,p,v]=tr(o,e),g=o===0?.664:.683,m=(_,b,T,y)=>Rs(g,p,_,b,T,(M,A)=>[e*M,A,v+y-(M-g)*.272],6),x=[m(.461,.297,.086,-.081),m(.447,.257,.112,-.008),m(.425,.239,.11,.007),m(.411,.225,.101,.009),m(.403,.22,.097,-.025)];for(let[_,b]of["carbon","carbon","satin","black"].entries())s.join(b,[x[_],x[_+1]]);s.face("black",x.at(-1))}s.grid("ruby",9,2,(p,v)=>r(.782+.124*p,o===1?.23+.04*p+.019*v:.424+.019*p+.015*v,.042)),s.grid("red",9,1,(p,v)=>r(.778+.131*p,o===1?.252+.04*p+.009*v:.444+.019*p+.009*v,.042));let d=o===1?.684:o===2?.438:.452,f=(p,v,g)=>[e*p,v,t.b+g*.717-.079*p*p];s.patch("carbon",re(19,p=>{let v=d*p,g=o===1?.337:.319,m=g-.077*rt(.812,1,p);return[f(v,m,-.029),f(v,m,.041),f(v,m-.03,.076),f(v,.132,.104),f(v,.102,.078),f(v,.117,-.525)]}));for(let p=0;p<(o===1?4:3);p++){let v=d*(p+1)/(o===1?4:3),g=p*.012,m=[[.093,-.328],[.077,.109-g],[.092,.159-g],[.204,.15-g],[.301,.102-g],[.343,.006],[.261,-.12]];s.plate("carbon",m.map(([x,_])=>f(v,x,_)),[-e*.021,0,0],0),s.line("satin",m.slice(1,5).map(([x,_])=>f(v-.011,x,_)),.005)}if(o===1||o===0){s.cuboid("black",[0,.185,t.b+.077],[.085,.04,.017],.009);for(let p=0;p<3;p++)for(let v=0;v<4;v++)s.face("stop",Rs(.011*e+.019*v*e,.161+.023*p,.013,.013,.003,(g,m)=>[g,m,t.b+.097],2))}}function ZM(s,t,e){let i=t.t,[n,r,o]=tr(i,e);for(let a=0;a<(i===0?2:1);a++){let l=n+e*(i===0?(a-.5)*.177:0),c=i===0?.084:i===1?.103:.173,h=i===2?.081:c,u=(f,p)=>{let v=(g,m)=>[l+c*g*f,r+h*m*f,o-(i===1?.069:.271)*(W(l+c*f*g)-W(n))+.015*m+p];return i===2?Rs(0,0,2,2,.489,(g,m)=>v(g+.172*e*m,m),5):re(25,g=>v(ft(kt*g),Z(kt*g))).slice(0,-1)},d=[[1.069,-.117],[1.055,-.01],[1.038,-.008],[1.003,-.007],[.995,.037],[.986,.049],[.936,.053],[.846,.053],[.789,.047],[.759,-.004],[.678,-.113]].map(f=>u(...f));for(let[f,p]of["black","carbon","black","alloy",i===2?"silver":"titanium","silver","silver","alloy","soot","void"].entries())s.join(p,[d[f],d[f+1]]);s.face("void",d.at(-1)),i!==2&&s.join("satin",[u(.78,.039),u(.77,.033)])}}function jM(s,t){let e=(n,r,o)=>{let a=.082*n*n,l=rt(.696,1,W(n)),c=1.839+.351*r+a;return[n*1.063,1.211+.053*(r-.5)+.049*l-.014*Z(Rt*r)+.038*(o-.5)*(.28+.72*$n(Z(Rt*r))),c]};s.grid("carbon",24,10,(n,r)=>e(2*n-1,r,1)),s.grid("carbon",24,10,(n,r)=>e(2*n-1,r,0));for(let n of[0,1])s.grid("satin",24,1,(r,o)=>e(2*r-1,n,o));s.grid("carbon",24,1,(n,r)=>{let o=e(2*n-1,1,1);return o[1]+=.021*r,o});for(let n of Be){let r=[[1.197,1.871],[1.283,1.897],[1.371,2.258],[1.352,2.343],[1.213,2.334],[1.143,2.236],[1.137,2.029]];s.plate("carbon",r.map(([l,c])=>[n*1.053,l,c]),[n*.021,0,0],0),s.plate("paint",[[1.233,1.878],[1.278,1.903],[1.368,2.262],[1.354,2.342],[1.322,2.331]].map(([l,c])=>[n*1.076,l,c]),[n*.003,0,0],0);for(let l=0;l<3;l++){let c=2.104+.063*l;s.face("silver",[[1.176,c],[1.271,c+.061],[1.275,c+.098],[1.18,c+.034]].map(([h,u])=>[n*1.078,h,u]))}let o=.481*n,a=[[.924,1.736],[1.027,1.736],[1.218,1.953],[1.226,2.082],[1.102,2.012],[.931,1.979]];s.plate("carbon",a.map(([l,c])=>[o-.022,l,c]),[.044,0,0],0),s.cuboid("satin",[o,.952,1.85],[.065,.029,.157],.018),s.cuboid("satin",[o,1.189,2.009],[.049,.012,.116],.006,[-.18,0,0]);for(let[l,c]of[[1.18,1.968],[1.18,2.023],[1.007,1.809],[1.007,1.923]])s.rod("silver",[o-.024,l,c],[o+.024,l,c],.009,.009,6)}}function KM(s,t){let{t:e,b:i}=t,n=(o,a,l)=>{let c=t.deck(o*.919,i+l);return c[1]+=a*(1-.561*Wa(W(o),6)),c},r=e===1?[[-.011,-.277],[.032,-.202],[.039,-.105],[.073,-.025],[.067,.02],[.039,.02],[.024,-.111],[-.011,-.208]]:[[-.008,-.141],[.034,-.058],[.067,-.021],[.071,.007],[.045,.021],[-.012,.015]];s.patch("carbon",re(32,o=>r.map(([a,l])=>n(o*2-1,a,l))));for(let o of Be)s.face("carbon",r.map(([a,l])=>n(o,a,l)));if(e===1)for(let o of Be)s.grid("paint",4,6,(a,l)=>n(o*(.854+.14*a),(.008+.094*Z(l*Rt))*(1-a),it(-.29,-.01,l)))}function $M(s,t){let{t:e,b:i}=t,n=e===1?.314:e===2?.512:.5,r=i+(e===1?.111:.062),o=e===1?.365:.434,a=.261*o;s.cuboid("black",[0,n,r-.052],[o*.541,a*.626,.056],.015),s.cuboid("alloy",[0,n,r+.002],[o*.513,a*.548,.004],.003),s.grid("plate",1,1,(h,u)=>[(h-.5)*o,n+(u-.5)*a,r+.007,h,u]);for(let h of Be)s.rod("alloy",[o*.466*h,n,r+.007],[o*.466*h,n,r+.011],.004,.004,7);let l=[.689,.804,.741][e],c=[.351,.215,.327][e];s.grid("brand",12,1,(h,u)=>{let d=(h-.5)*c;return[...t.end(1,d,l+(u-.5)*c*.178,-.017),h,u]}),e===2&&gu(s,e,(h,u,d)=>t.end(1,h,.836+u,-.015+d),.042),e===1&&gu(s,e,(h,u,d)=>t.end(1,h,.723+u,-.021+d),.038);for(let h of Be){let u=[[.706,1.463],[.748,1.731],[.778,i-.265],[.847,i-.098],[.857,i-.012]];if(al(s,"black",(d,f)=>t.over(h*d,f,8e-4),u,.0032,5),e===1)for(let d=0;d<6;d++){let f=1.575+.081*d;s.grid("black",12,3,(p,v)=>t.over(h*(.094+p*.557),f+.068*v+.09*p,.004)),s.grid("satin",12,2,(p,v)=>t.over(h*(.107+p*.525),f+.053*v+.09*p,.007+.016*v))}}}function Tx(s,t){for(let e of Be){let i=Zd(s,t,1,e,[[0,.987,"black"],[.987,1,"paint"]]);XM(s,t.t,i.F),YM(s,t,e,i),ZM(s,t,e)}$M(s,t),t.t===0?jM(s,t):KM(s,t)}function JM(s){for(let t of Be)for(let e=0;e<2;e++){let i=e?.928:.877,n=(r,o)=>re(15,a=>[t*(i+r),.365+Z(a*kt)*o,Rn[e]+ft(a*kt)*o]);s.patch("black",[[.15,.258],[.151,.326],[.116,.371],[-.121,.371],[-.142,.28]].map(r=>n(...r))),s.patch("alloy",[[.15,.279],[.156,.266],[.149,.264],[.131,.058]].map(r=>n(...r))),s.face("black",n(.133,.065).slice(0,-1));for(let r=0;r<6;r++)s.grid("black",1,1,(o,a)=>{let l=(r+o*.65+.313*a)*kt/6,c=.069+.181*a;return[t*(i+.152),.365+c*Z(l),Rn[e]+c*ft(l)]})}}function QM(s,t){let{top:e,side:i,nose:n,back:r,start:o,end:a}=Yd(t);for(let[l,c,h]of[[o,n,"satin"],[n,r,t.t===2?"paint":"black"],[r,a,"satin"]]){s.grid(h,8,5,(u,d)=>e(it(l,c,d),2*u-1));for(let u of Be)s.grid(c===a?"paint":"satin",5,2,(d,f)=>i(it(l,c,d),f,u))}for(let l of Be)s.line("paint",re(10,c=>e(it(o,a,c),l)),.022,4),s.rod("satin",e(n,l),i(o+.195,.98,l),.021,.018,5),s.rod("black",i(n,.86,l),[l*1.08,.867,n-.254],.026,.039,5),s.cuboid("paint",[l*1.044,.888,n-.258],[.086,.04,.058])}function t4(s,t,e,i){let n=t.t,r=i===1?t.b:t.a,o=i===1,a=c=>o?[.611,.633,.615][n]+.054*rt(.47,.94,c):[.438,.335,.472][n]+[.03,.107,.019][n]*rt(.44,.973,c),l=(c,h,u)=>t.end(i,e*c,it(t.deck(e*c,r)[1]-.047,a(c),h),u);if(s.patch("paint",re(13,c=>[t.deck(e*c,r),l(c,0,0),l(c,0,-.023)])),s.patch("paint",re(13,c=>[l(c,1,-.024),l(c,1,.011),l(c,1.258,.015)])),s.grid("black",14,3,(c,h)=>l(c,h,-.024)),s.grid("black",14,3,(c,h)=>t.end(i,e*c,it(a(c)-.041,.096,h),-.024)),s.grid("paint",2,3,(c,h)=>t.end(i,e*(.886+c*.114),it(a(c),Wi,h),.006*(1-c))),s.grid("black",12,1,(c,h)=>t.end(i,e*c,.104+.042*h,.048)),o){n!==1?s.grid("paint",13,2,(d,f)=>t.end(i,e*d,.422+d*.025+f*(n===0?.101:.159),.013)):s.grid("paint",6,2,(d,f)=>t.end(i,e*(.895-.131*f-.102*d),it(a(.866),Wi,f),.011));let[c,h,u]=tr(n,e);for(let d=0;d<(n===0?2:1);d++){let f=c+(n===0?(d-.5)*.177:0),p=n===1?.103:.084,v=(g,m)=>[f+(n===2?.167:p)*ft(kt*g)*m,h+p*Z(kt*g)*m,u+.053*m-.271*(W(f)-W(c))];s.patch("alloy",[re(10,g=>v(g,1.09)),re(10,g=>v(g,.786))]),s.face("black",re(10,g=>v(g,.786)).slice(0,-1))}if(n===0){s.grid("tail",14,1,(d,f)=>l(.958*d,.172+.139*f,.003)),s.grid("tail",10,1,(d,f)=>l(.354+.605*d,.846-.47*d*d*d-.123*f,.001));for(let d=0;d<5;d++)s.grid("tail",1,1,(f,p)=>l(.439+.081*d+.042*f+.049*p,.362+.273*p,.004))}else if(n===1){s.grid("tail",11,1,(d,f)=>l(.19+.748*d,.218+.144*f,.004));for(let d=0;d<3;d++)s.grid("tail",1,1,(f,p)=>l(.344+.176*d+.042*f+.146*p,.346+.413*p,.004))}}else n!==2&&s.grid("paint",8,2,(c,h)=>l((n===0?.479:.485)*c,h,.001)),n===0&&s.grid("head",9,1,(c,h)=>l(.498+.453*c,.203+.245*h,.008)),n===1&&s.grid("head",9,1,(c,h)=>l(.557+.389*c,.755-.601*c+.16*h,.007)),s.grid("paint",1,2,(c,h)=>t.end(i,e*(n===1?.041+.296*h+.111*c:.484+.119*h+.091*c),it(a(.58)-.04,Wi,h),.014));if(n===2)for(let c=0;c<2;c++)s.grid(o?"tail":"head",16,1,(h,u)=>{let d=.719+.281*u,f=h*kt,p=o?.532+.256*c:.585+.209*c;return l(p+(o?.111:.095)*ft(f)*d,.48+.414*Z(f)*d,.006)})}function Ax(s){let t=new un,e=s.t,i=s.rows.filter((r,o)=>!o||o===s.rows.length-1||o%3===0||Rn.some(a=>{let l=W(r-a);return l>.408&&l<.453||l<.42&&o%2===0}));t.patch("paint",i.map(r=>re(16,o=>s.deck(Z((o-.5)*Rt),r))));for(let r of Be){t.patch("paint",i.map(o=>[0,.258,.498,.746,1].map(a=>s.side(r,o,it(s.arch(o),s.d(o)[4],a))))),t.patch("black",i.map(o=>[s.side(r,o,s.arch(o)),[r*.637,.121,s.warp(o,1,Wi)]])),t.cuboid("black",[r*.841,.144,0],[.14,.046,.948]);for(let o of Be)t4(t,s,r,o);e===1&&t.face("black",[[r*.905,.552,.249],[r*1.049,.812,.918],[r*1.036,.249,.834]])}if(t.cuboid("black",[0,.177,0],[.749,.061,2.191]),e===0){for(let r of Be)t.cuboid("black",[r*.491,1.073,1.94],[.019,.151,.103],0,[.54,0,0]),t.cuboid("black",[r*1.058,1.245,2.152],[.009,.083,.193]);t.grid("black",10,1,(r,o)=>{let a=W(2*r-1);return[(2*r-1)*1.065,1.18+.074*o+.038*a**5,1.865+.333*o+.083*a*a]})}else t.cuboid("black",[0,e===2?1.013:.985,s.b-.081],[.886,.031,.079]);let n=e===1?.311:.505;return t.grid("plate",1,1,(r,o)=>[(r-.5)*.408,n+(o-.5)*.109,s.b+.072,r,o]),QM(t,s),JM(t),t.build()}Kt();de();Kt();Kt();function Ex(){return yi(768,768,(s,t,e)=>{let i=Zt(33712),n=t/.489;s.translate(t/2,e/2),s.fillStyle="#757373",s.fillRect(-t/2,-e/2,t,e);for(let r=0;r<460;r++){let o=Math.round(142+i()*42);s.strokeStyle="rgb("+o+","+o+","+(o-1)+")",s.lineWidth=.8+i()*.81,s.beginPath(),s.arc(0,0,(.104+r*26e-5)*n,0,kt),s.stroke()}for(let r of[.134,.135,.216,.2175,.222])s.strokeStyle="#686262",s.beginPath(),s.arc(0,0,r*n,0,kt),s.stroke();for(let r=0;r<28;r++)for(let o=0;o<4;o++){let a=(.147+.018*o+.003*(r%2))*n,l=r*kt/28+o*.057,c=a*ft(l),h=a*Z(l);s.fillStyle="#eeeeed",s.beginPath(),s.arc(c,h+1.75,6.8,0,kt),s.fill(),s.fillStyle="#211e1f",s.beginPath(),s.arc(c,h,6.75,0,kt),s.fill()}})}function Vr(s,t,e){return[s,t*Z(e),t*ft(e)]}function Bn(s,t,e,i=48,n=!1){s.patch(t,e.map(([r,o])=>re(i,a=>{let l=Vr(o,r,kt*a);return n?[...l,.5+l[2]/.489,.5+l[1]/.489]:l})))}function Cx(s,t,e){let i=.057+.215*t,n=[.094*t,.399*t,.022*t][s],r=[.241*rt(.08,.95,t),.191*rt(.36,1,t),.078*t][s],o=[it(.021,.011,t),e===1?it(.026,.015,t):it(.016,.006,t),it(.012,.0068,t)][s],a=.13+.035*Z(t*Rt*.869)+.012*t-(s===2?.013*t:0);return{r:i,mid:n+e*r,w:o/i,d:a}}function e4(s,t){let e=[5,6,10][t];for(let i=0;i<e;i++)for(let n of Be){let r=(l,c,h)=>{let{r:u,mid:d,w:f,d:p}=Cx(t,l,n);return Vr(p+h-.003*c*n,u,kt*i/e+d+c*f)},o=[[-1,-.032],[-1,-.006],[-.791,0],[.784,0],[1,-.004],[1,-.029],[-1,-.032]],a=t===0?"satin":t===1?"copper":"alloy";s.patch(a,re(8,l=>o.map(([c,h])=>r(l,c,h)))),s.face(a,o.map(([l,c])=>r(0,l,c))),s.face(a,o.map(([l,c])=>r(1,l,c))),s.grid(t===1?"gold":"silver",9,1,(l,c)=>r(.116+.884*l,n*it(t===0?.024:.28,.793,c),.001))}}function i4(s){let t=new un,e=(n,r,o)=>Vr(r,o,n),i=[[.162,.054],[.176,.094],[.19,.104],[.226,.103],[.244,.09],[.244,-.02],[.168,-.017]];t.patch("caliper",re(14,n=>i.map(([r,o])=>e(it(-.62,.62,n),o,r-.019*rt(.351,.5,W(n-.5))))));for(let n of Be){t.face("caliper",i.map(([r,o])=>e(n*.62,o,r-.019)));for(let r=0;r<2;r++)t.rod("black",e(n*(.446-.139*r),.103,.208),e(n*(.446-.139*r),.111,.208),.007,.006,6)}return t.grid("brakeMark",5,1,(n,r)=>[...e((n-.5)*.569,.107,.188+r*.033),n,r]),t.build()}function Rx(s){let t=new un,e=new un,i=new un;Bn(t,"rubber",[[.267,-.147],[.31,-.153],[.339,-.148],[.365,-.117],[.371,-.087],[.371,.097],[.367,.119],[.358,.137],[.343,.147],[.32,.155],[.294,.154],[.287,.158],[.281,.158],[.279,.141],[.267,.141]],56),Bn(t,"rubber",[[.332,.15],[.334,.154],[.337,.151]],56),Bn(t,"black",[[.279,-.148],[.255,-.133],[.255,.122],[.286,.156]],48),Bn(t,"alloy",[[.273,.092],[.256,.129],[.257,.158],[.267,.164],[.274,.162],[.28,.158],[.286,.143]],56),Bn(t,s===1?"copper":"silver",[[.267,.16],[.267,.165],[.273,.165],[.278,.161]],56),Bn(t,"satin",[[.248,.121],[.255,.14],[.256,.16],[.261,.161]],48),Bn(t,"rotor",[[.218,-.014],[.222,.003],[.222,.016],[.217,.023],[.104,.023],[.097,.021]],48,!0),Bn(t,"black",[[.126,.021],[.117,.037],[.085,.037],[.077,.105],[.064,.116]],32),Bn(t,s===1?"copper":"satin",[[.069,.086],[.082,.119],[.071,.142],[.042,.151],[.031,.153],[.001,.151]],32),Bn(t,"silver",[[.046,.144],[.041,.156],[.039,.155]],32);for(let n=0;n<5;n++){let r=n*kt/5;t.rod("black",Vr(.141,.056,r),Vr(.149,.056,r),.011,.012,8),t.rod("silver",Vr(.148,.056,r),Vr(.156,.056,r),.008,.007,6)}return t.rod(s===1?"black":s===2?"alloy":"red",[.146,0,0],[.168,0,0],.035,.029,s===0?6:16),t.rod(s===2?"silver":"black",[.168,0,0],[.172,0,0],.022,.022,14),t.rod("alloy",[.172,0,0],[.174,0,0],.013,.011,10),e4(e,s),Bn(i,"swept",re(6,n=>{let{r,d:o}=Cx(s,n,1);return[r,o]}),42),{wheel:t.build(),spokes:e.build(),caliper:i4(s),blur:i.build()}}var ll=s=>hi(new li({color:s,side:Ut}));function Mi(s,t=.6,e=.27,i=.85,n=""){return hi(new Hs({color:s,metalness:t,roughness:e,envMapIntensity:i,side:Ut}),n)}function vu(s,t,e){let i=ll(16777215);return i.color.setRGB(s,t,e),i}function Kd(s,t,e){return hi(new li({map:yi(s,t,e),alphaTest:.43,side:Ut}))}function n4(){let s=Mi(16777215,.44,.42,.256);return s.map=yi(512,512,(t,e,i)=>{t.fillStyle="#030509",t.fillRect(0,0,e,i);for(let n=-1;n<=13;n++)for(let r=-1;r<=9;r++){let o=e*(r+n%2*.5)/8,a=i*n/10,l=(c,h,u)=>{t.fillStyle=u,t.beginPath();for(let d=0;d<6;d++){let f=kt*d/6;t.lineTo(o+Z(f)*h,a+ft(f)*h+c)}t.closePath(),t.fill()};l(0,34.5,"#656871"),l(-2,31.1,"#22252c"),l(-4,28,"#08090d")}}),s.map.wrapS=s.map.wrapT=Ui,s}var $d,Ix,Jd=["07","38","24","63","91","12"];function Px(s){return Kd(512,136,(t,e,i)=>{let n="0"+Jd[s],r=n.split("").map(o=>"٠١٢٣٤٥٦٧٨٩"[+o]);t.fillStyle="#e7e7dc",t.fillRect(0,0,e,i),t.strokeStyle="#181d24",t.lineWidth=5,t.strokeRect(4,4,504,128),t.fillStyle="#171c24",t.textAlign="center",t.font="bold 48px Cairo",t.fillText("ف ي ف",331,51),t.font="bold 44px Arial",t.fillText(r.join(" "),115,47),t.fillRect(8,63,430,4),t.fillRect(223,6,4,125),t.fillRect(440,6,4,125),t.font="bold 51px Arial",t.fillText(n.split("").join(" "),116,117),t.fillText("F Y F",332,117),t.font="bold 24px Arial",t.fillText("KSA",475,114),t.fillStyle="#007453",t.fillRect(453,14,42,68),t.strokeStyle="white",t.lineWidth=3;for(let o=-2;o<=2;o++)t.beginPath(),t.moveTo(474,57),t.quadraticCurveTo(474,21,474+8*o,26+Math.abs(o)*7),t.stroke();for(let o of[-1,1])t.beginPath(),t.moveTo(474-o*13,69),t.lineTo(474+o*13,55),t.stroke()})}function s4(){St.uSidewall={value:vx()};let s=Mi(1318958,.37,.09,.26,"windscreen");s.transparent=!0,s.depthWrite=!1,s.opacity=.62,s.forceSinglePass=!0;let t=Mi(1187885,.27,.124,.17,"windscreen");t.transparent=!0,t.depthWrite=!1,t.opacity=.42,t.forceSinglePass=!0;let e=Mi(14343393,.74,.44,.68);e.map=Ex();let i=yi(128,128,(n,r,o)=>{let a=n.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.16,"rgba(255,255,255,.64)"),a.addColorStop(.4,"rgba(255,255,255,.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,r,o)});$d={rubber:Mi(1776413,.045,.54,.29,"tread"),carbon:Mi(1974828,.51,.296,.37,"carbon"),black:Mi(527120,.18,.41,.235),silver:Mi(14606822,.861,.183,.928),alloy:Mi(6383734,.81,.256,.817),satin:Mi(2566453,.744,.242,.455,"satin"),glass:s,bayglass:t,mirror:Mi(14542577,.956,.068,1.04,"windscreen"),red:Mi(13048343,.36,.21,.46),titanium:Mi(3491474,.775,.202,.977),copper:Mi(9851689,.817,.259,.84),gold:Mi(16760434,.773,.166,.824),wire:Mi(3087121,.54,.351,.37),soot:Mi(1381920,.298,.386,.27),void:ll(197380),head:vu(2.56,2.799,3.14),ice:vu(.41,.584,.81),amber:vu(1.14,.206,.018),ruby:vu(.757,.019,.011),grille:n4(),rotor:e,glow:i},Ix=["SAQR","BARQ","NIMR"].map((n,r)=>({...$d,brand:Kd(512,92,(o,a,l)=>{o.fillStyle="#f6f7ff",o.textAlign="center",o.font="italic bold 75px Arial",o.fillText(n.split("").join("   "),256,73)}),brakeMark:Kd(256,64,(o,a,l)=>{o.fillStyle="white",o.textAlign="center",o.font="italic bold 56px Arial",o.fillText(n,128,56)}),caliper:Mi([16455457,16757771,15876374][r],.31,.228,.709)}))}function xu(s){return $d||s4(),Ix[s]}var Qd=new Map,dn="#f5f6e9",On="#0b111b",t0="#edbb67",e0="#dfff36";function Dx(s,t,e,i,n){s.save(),s.translate(1024,512),s.scale(t,1),s.translate(-1024,-512);let r=(f,p)=>{s.fillStyle=f,s.beginPath();for(let[v,g]of p)s.lineTo(v,g);s.closePath(),s.fill()},o=(f,p,v)=>{s.lineWidth=v,s.strokeStyle=f,s.beginPath();for(let[g,m]of p)s.lineTo(g,m);s.stroke()},a=(f,p,v,g,m,x=1)=>{s.save(),s.translate(v,g),s.scale(t*x,1),s.fillStyle=m,s.textAlign="center",s.font=p,s.fillText(f,0,0),s.restore()},l=(f,p,v,g)=>{s.save(),s.translate(f,p),s.scale(v,v),r(g,[[-58,19],[-27,-22],[-12,-22],[-39,19]]),r(g,[[-30,19],[2,-24],[42,19],[6,19],[-5,6],[14,6],[2,-6],[-14,19]]),s.restore()},c=Jd[e],h=["S A Q R","B A R Q","N I M R"][i],u=i===1?959:i===2?1006:993,d=i===1?2:i===2?-17:0;if(n===1){r(On,[[28,365],[264,315],[505,412],[773,403],[1304,358],[1524,271],[1837,259],[2048,145],[2048,508],[30,508]]),r("#192331",[[439,462],[1204,393],[1820,203],[1546,435]]),r(dn,[[312,381],[778,407],[1061,391],[1307,361],[1334,362],[1059,402],[792,417]]),r(e0,[[333,369],[772,401],[1071,386],[937,398],[693,403]]);let f=i===1?-28:0;r(On,[[1069,399],[1253,320],[1556,126+f],[1724,113+f],[1394,274],[1178,404]]),r(On,[[1209,389],[1728,133+f],[1831,129+f],[1542,286],[1341,361]]),r(On,[[1453,333],[1830,158+f],[1991,167+f],[1741,224],[1518,367]]),r(dn,[[1189,332],[1555,115+f],[1672,108+f],[1554,121+f]]),r(e0,[[1444,264],[1756,138+f],[1858,138+f],[1745,146+f]]),r("#ffffff75",[[1533,326],[1851,183+f],[1961,175+f],[1796,215+f]]),r(On,[[2048,329],[1936,246],[1791,244],[1598,373],[1618,466],[2048,461]]);for(let v=0;v<10;v++){let g=1144+12*v;o("#dfff3699",[[g,379-v*2],[g+16,361-v*2]],3)}s.save(),s.translate(u,d),r(On,[[-159,391],[-102,212],[133,212],[89,368],[-93,391]]),o(dn,[[-151,393],[-97,219],[131,219]],3.5),r(e0,[[-96,211],[140,211],[131,237],[-105,237]]);for(let v=0;v<3;v++)r(On,[[101+v*11,216],[108+v*11,216],[99+v*11,233],[92+v*11,233]]);a("F A Y F A   /   G T","italic 800 22px Barlow",-4,232,On),a(c,"italic 800 177px Barlow",-13,367,dn,1.13),s.restore();for(let v=0;v<3;v++){let g=186+v*22;r(On,[[g-54,313],[g+15,249],[g+32,249],[g-25,313]])}a(h,"italic 800 29px Barlow",1007,441,dn,1.09),a("M O T O R S P O R T","700 13px Barlow",1154,438,dn),l(1887,315,.715,dn),o(On,[[604,211],[671,220],[891,226]],4.5),r(On,[[138,268],[172,206],[332,178],[381,178],[193,213]]),r(dn,[[181,203],[298,175],[473,169],[302,181]])}else{let f="#081e21";r(f,[[0,387],[351,312],[781,366],[1002,387],[1210,340],[1541,229],[2048,281],[2048,512],[0,512]]);let p=[[36,305],[201,281],[272,295],[414,211],[646,359],[777,332],[917,392],[1047,371],[1286,209],[1343,248],[1576,134],[1800,266],[1869,233],[2048,265]];r(dn,[...p,[2050,411],[0,397]]);let v=p.map(([x,_],b)=>[x-11,_+27+13*ft(b*2)]);r(f,[...v,[2050,428],[0,428]]),o(t0,p.map(([x,_])=>[x-6,_-7]),4.5);for(let x=0;x<17;x++){let _=Array.from({length:131},(b,T)=>{let y=T*16,M=82*Z(y*.0043-2.43)+46*Z(.008*y+1)+23*ft(.005*y-2)+9*ft(.034*y+1.83)+6*Z(.073*y+x*.203);return[y,341+x*8.4+M*(1-.034*x)+x*3*Z(y*.009)]});o(x%5===0?"#f4b858":"#f9d58d8e",_,x%5===0?3.21:1.12)}let g=u+4,m=301+d;for(let[x,_]of[[102,f],[97,t0],[92,f],[84,dn]])s.beginPath(),s.arc(g,m,x,0,2*Rt),s.fillStyle=_,s.fill();a(c,"italic 800 126px Barlow",g-3,m+44,f),a("فيفاء","700 47px Cairo",1843,352,dn),a("F A Y F A","700 19px Barlow",1843,378,t0),a(h,"italic 800 29px Barlow",981,446,dn,1.22),l(204,376,.633,dn)}s.restore()}function Lx(s,t,e){let i=s+10*t+100*e;if(!Qd.has(i)){let n=s===0?1:.5,r=yi(2048*n,1024*n,o=>{o.scale(n,n),Dx(o,1,s,t,e),o.translate(0,512),Dx(o,-1,s,t,e)});r.name="Livery "+i,Qd.set(i,r)}return Qd.get(i)}de();function r4(s){let t=[];for(let e of Be){let[i,n,r]=tr(s,e);for(let o=0;o<(s===0?2:1);o++){let a=s===0?(o-.5)*.177:0;t.push([i+a*e,n,r+.032-.271*a,s===2?.127:s===1?.078:.063,s===1?.078:.065])}}return t}var o4=new _n,a4=`
varying vec3 at,eye;
varying float phase;
void main(){
 mat4 local=modelViewMatrix*instanceMatrix;
 eye=inverse(local)[3].xyz;
 phase=instanceMatrix[3].x*49.7;
 at=position;
 gl_Position=projectionMatrix*local*vec4(position,1.);
}
`,l4=`
uniform float seconds;
varying vec3 at,eye;
varying float phase;
void main(){
 vec3 rd=normalize(at-eye)+vec3(.000001);
 vec3 farSide=(sign(rd)*.5-at)/rd;
 float run=max(0.,min(farSide.x,min(farSide.y,farSide.z)));
 float beat=seconds*34.+phase;
 float pulse=.52+.236*sin(beat)+.147*sin(beat*1.873)+.094*sin(beat*2.954);
 float amber=smoothstep(.693,.89,pulse);
 float scale=.43+.573*pulse;
 vec3 rgb=vec3(0.);
 for(int i=0;i<9;i++){
   vec3 p=at+rd*(run*((float(i)+.5)/9.));
   float z=(p.z+.5)/scale;
   vec2 q=p.xy*3.95;
   q+=z*vec2(sin(z*9.-beat),sin(z*11.+beat*1.341)-.32)*.153;
   float rip=sin(z*27.-beat*1.427+q.x*4.8-q.y*2.7);
   float diam=max(.01,(.81-.667*z+.091*rip));
   float edge=dot(q,q)/(diam*diam);
   float glow=exp2(-2.37*edge)*max(0.,1.-z);
   float core=exp2(-6.1*edge-4.45*z);
   rgb+=mix(vec3(.177,.311,1.49),vec3(1.65,.352,.046),amber)*glow*(1.31+.41*rip);
   rgb+=vec3(.537,1.31,1.74)*core*2.;
 }
 gl_FragColor=vec4(rgb*(run*.34)*(.61+pulse),1.);
}
`;function Ux(s){let t=r4(s),e=new Pe({uniforms:{seconds:{value:0}},vertexShader:a4,fragmentShader:l4,transparent:!0,depthWrite:!1,blending:kn,toneMapped:!1}),i=new xs(o4,e,t.length),n=s===1?.676:.546;return t.forEach(([r,o,a,l,c],h)=>{i.setMatrixAt(h,new ue().makeScale(l*4,c*4,n).setPosition(r,o,a+n*.5))}),i.name="Exhaust gas",i.visible=!1,i}var er=[["Solar flare","#ff520e"],["Pearl","#e8f2fa"],["Jade","#00b592"],["Velocity","#beeb14"],["Cobalt","#3361fc"],["Crimson","#d31438"],["Violet","#ad4eff"],["Carbon","#212635"]];function He(s,t,e,i,n,r,o,a,l=.02){return Ee(s,new du(r,o,a,2,l),t,e,i,n)}function ir(s,t,e,i,n,r=n,o=12){let a=i.clone().sub(e),l=e.clone().lerp(i,.5),c=Ee(s,new ya(r,n,a.length(),o),t,l.x,l.y,l.z);return c.quaternion.setFromUnitVectors(V(0,1,0),a.normalize()),c}function si(s,t,e,i=.01,n=5){let r=e.map(a=>V(...a)),o=new Sn(r);return Ee(s,new Ca(o,(e.length-1)*n,i,6,!1),t)}function Nx(s,t,e,i=!1){let n=[],r=[],o=[],a=e[0].length;for(let l=0;l<e.length;l++)for(let c=0;c<a;c++){let h=n.length/3;n.push(...e[l][c]),o.push(c/(a-1),l/(e.length-1)),c&&l&&(i?r.push(h-a-1,h-1,h,h-a-1,h,h-a):r.push(h-a-1,h-a,h,h-a-1,h,h-1))}return Ee(s,an(n,r,null,o),t)}function Ps(s){s.updateMatrixWorld(!0);let t=new Map,e=s.matrixWorld.clone().invert();for(let i of[...s.children]){if(!i.isMesh)continue;let n=i.geometry.clone();n.applyMatrix4(e.clone().multiply(i.matrixWorld)),n.attributes.uv||n.setAttribute("uv",new Fe(new Float32Array(n.attributes.position.count*2),2)),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(n.index?n.toNonIndexed():n),s.remove(i)}for(let[i,n]of t)Ee(s,gx(n),i)}var i0=new Map,n0=new Set(["paint","carbon","glass","black","rubber","satin"]);function kx(s){if(!i0.has(s)){let t=new un,e=new No(s);_x(t,e),bx(t,e),Sx(t,e),Tx(t,e),i0.set(s,{skin:t.build(),distance:Ax(e),...Rx(s)})}return i0.get(s)}var cl=class{constructor(t,e=0,i=!1,n=!1,r=0,o=[0,1,2,1,0,2][r]){this.g=Te(t),this.g.rotation.order="YXZ",this.id=r,this.hero=i,this.phantom=n,this.paint=hi(new Ra({color:er[e][1],metalness:.344,roughness:.208,clearcoat:1,clearcoatRoughness:.083,envMapIntensity:.412,side:Ut}),"paint");let a={value:r===2||r===5?1:0};this.paint.userData.finish={uVinyl:{value:null},uTeam:{value:0},uStriped:a},this.stripes={get visible(){return!!a.value},set visible(l){a.value=l?1:0}},this.kit=[1,2,0,1,2,1][r],this.light=ll(16717572),this.stop=ll(16717572),this.rim=xx(),this.parts=new Map,n?this.ghostMat=hi(new li({color:5570530,transparent:!0,opacity:.26,depthWrite:!1,side:Ut,forceSinglePass:!0})):this.plate=Px(r),this.choose(o)}build(t,e){let{skin:i,distance:n}=kx(t),{wheel:r,spokes:o,caliper:a,blur:l}=kx(e),c=xu(t),h={...c,paint:this.paint,tail:this.light,stop:this.stop,plate:this.plate,swept:this.rim};if(this.phantom)for(let x of Object.keys(h))h[x]=this.ghostMat;let u=Te(),d=Te(u),f=[],p=[],v=[];Is(d,i,h,this.phantom?null:n0,this.phantom?x=>x==="paint"||x==="glass"||x==="carbon":null);for(let x of Be)for(let _=0;_<2;_++){let b=Te(u,x*(_?.928:.877),.365,Rn[_]);b.rotation.y=x>0?0:Rt;let T=Te(b),y=Te(T);if(!this.phantom){let A=Te(b);A.rotation.x=(x===1?0:Rt)+(_===0?0:Rt),Is(A,a,h),Is(y,o,h)}Is(T,r,h,this.phantom?null:n0,this.phantom?A=>A==="rubber"||A==="alloy":null);let M=Is(T,l,h)[0];M.visible=!1,f.push({side:x,i:_,hub:b,wh:T,swept:M,spokes:y})}if(!this.phantom)for(let x of Be)for(let _=0;_<2;_++){let b=new br(new Vs({map:c.glow,color:_?16747581:16717059,transparent:!0,blending:kn,opacity:.4,depthWrite:!1}));b.position.set(..._?tr(t,x):Mx(t,x)),b.position.z+=_?.139:.084,b.scale.set(_?.61:.934,_?.524:.316,1),d.add(b),_?(v.push(b),b.visible=!1):p.push(b)}let g=this.phantom?null:Ux(t);g&&d.add(g);let m=Te();return this.phantom||Is(m,n,h,n0),m.visible=!1,{root:u,body:d,wheels:f,halos:p,burn:v,proxy:m,jets:g}}choose(t,e=t){let i=t*3+e;this.model===t&&this.wheelDesign===e||(this.parts.has(i)||this.parts.set(i,this.build(t,e)),this.root&&this.g.remove(this.root,this.proxy),this.model=t,this.wheelDesign=e,Object.assign(this,this.parts.get(i)),this.g.add(this.root,this.proxy),this.root.visible=!0,this.proxy.visible=!1,this.rim.uniforms.design.value=e,this.livery(this.kit),this.signals(!1,!1,0,0))}detail(t,e,i,n=!1){if(this.phantom||!this.g.visible)return;let r=this.g.position.distanceToSquared(t),o=n?this.hero?86:218:this.hero?49:i?76:61,a=n?this.hero?8:5.8:this.hero?12:i?12.6:14.5,c=Math.max(a,e/o)*(n||this.far?1:1.13),h=r>c*c;n||(this.far=h),this.root.visible=!h,this.proxy.visible=h,h&&(this.proxy.quaternion.copy(this.body.quaternion),this.proxy.position.copy(this.body.position))}livery(t){if(this.phantom)return;this.kit=t;let e=this.paint.userData.finish;e.uVinyl.value=t?Lx(this.id,this.model,t):null,e.uTeam.value=t?1:0}signals(t,e,i,n){if(!this.phantom){this.light.color.setRGB(t?6.9:2.57,t?.086:.021,.008),this.stop.color.setRGB(t?6.37:.186,t?.063:.004,.003);for(let r of this.halos)r.material.opacity=t?.741:.268;this.jets.visible=!!e,this.jets.material.uniforms.seconds.value=i+this.id*3.712;for(let r of this.burn)r.visible=!!e,r.material.color.setRGB(.181,.36,1.06),r.material.opacity=.441+.213*Z(i*52.5)+.116*Z(i*19.1)}this.rim.uniforms.omega.value=n/.371;for(let{swept:r,spokes:o}of this.wheels)r.visible=!this.phantom&&n>8.7,o.visible=!r.visible}pose(t,e=0,i=0,n=0,r=0,o=0,a=!1,l=!1,c=0,h=null,u=0){this.g.position.set(t.x,t.y,t.z);let d=V(-t.rx*t.bank-t.rz*t.grade,1,-t.rz*t.bank+t.rx*t.grade).normalize(),f=h?.map(g=>{let m=Ht(g.s,g.x);return V(m.x,m.y,m.z)});if(f){let g=f[2].clone().sub(f[0]).add(f[3]).sub(f[1]),m=f[0].clone().sub(f[1]).add(f[2]).sub(f[3]);d.crossVectors(g,m).normalize()}let p=V(-Z(t.yaw+e),0,ft(t.yaw+e));p.y=-(d.z*p.z+d.x*p.x)/d.y,p.normalize();let v=V().crossVectors(d,p).normalize();this.g.quaternion.setFromRotationMatrix(new ue().makeBasis(v,d,p)),this.body.position.y=(Z(c*27.2)*.003+Z(c*15.9)*.006)*rt(3,44,u),this.body.rotation.z=i,this.body.rotation.x=n,this.signals(a,l,c,u);for(let[g,{i:m,hub:x,side:_,wh:b}]of this.wheels.entries()){let T=f?d.dot(f[g].sub(this.g.position)):0;x.position.y=.365+lt(T,-.047,.047),m||(x.rotation.y=(_===1?0:Rt)-r*.32),b.rotation.x=-o*_}}},yu=class{constructor(t,e){this.r=t,this.scene=e,this.rt=new _r(256,{type:t.extensions.has("EXT_color_buffer_float")?Ni:ci,generateMipmaps:!0,minFilter:gi}),this.cam=new yr(.2,6100,this.rt),this.local=new _r(256,{type:this.rt.texture.type,generateMipmaps:!0,minFilter:gi}),this.local.texture.name="Clear coat local radiance",this.probe=new yr(.22,6220,this.local),this.prev=V(0,-1e6,0),this.face=0,this.frame=0}update(t){let e=this.scene,i=this.r,n=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,e.environment=null,this.cam.position.copy(t),this.cam.update(i,e),e.environment=this.rt.texture,i.shadowMap.autoUpdate=n,this.prev.y=-1e6}capture(t,e,i){let n=t.g.position.clone();n.y+=1.19;let r=this.prev.distanceTo(n),o=r>9;if(r<.06||!o&&i===1&&++this.frame%3!==0)return;let a=this.scene,l=this.r,c=l.shadowMap.autoUpdate,h=t.g.visible,u=e.position.clone(),d=l.getRenderTarget(),f=St.uMirrorActive.value;l.shadowMap.autoUpdate=!1,t.g.visible=!1,e.position.copy(n),St.uMirrorActive.value=0,St.uCapture.value=1,St.uStreetCube.value=null,this.probe.position.copy(n);let p=this.local.texture,v=p.generateMipmaps;try{if(o)this.probe.update(l,a);else{this.probe.updateMatrixWorld();let g=i===3?2:1;for(let m=0;m<g;m++){let x=this.face;this.face=(this.face+1)%6,p.generateMipmaps=v&&m===g-1,l.setRenderTarget(this.local,x),l.render(a,this.probe.children[x])}}this.prev.copy(n)}finally{p.generateMipmaps=v,l.setRenderTarget(d),e.position.copy(u),t.g.visible=h,l.shadowMap.autoUpdate=c,St.uMirrorActive.value=f,St.uCapture.value=0,St.uStreetCube.value=this.local.texture}}};Kt();var nr=32,c4=["YOU","Reem","Faris","Noura","Zaid","Saad"],zx=["Tour","Sport","Expert"],_u=()=>({gas:0,brake:0,turn:0,boost:!1,drift:!1}),zo=Oi+nr,ul=s=>Math.max(0,Math.round(s*3.6)),Vn=(s,t=!1)=>{if(!Number.isFinite(s)||s<0)return t?"–:––.––":"–:––.–––";let e=wt(s*(t?100:1e3)),i=t?100:1e3;return wt(e/(60*i))+":"+(wt(e/i)%60+"").padStart(2,"0")+"."+(e%i+"").padStart(t?2:3,"0")},h4=[24.8,23.6,22.7],Gr=[13.4,22.4,32,41.8,52,69];function Fo(s){return Gr.findIndex(t=>s<t)+1||6}function u4(s,t){let e=s.gear;s.shift=nt(0,s.shift-t),!(s.shift>0&&s.v>2)&&(s.gear<6&&s.v>=Gr[s.gear-1]?s.gear++:s.gear>1&&s.v<Gr[s.gear-2]*.917&&(s.gear=nt(1,pt(s.gear-1,Fo(s.v)))),s.gear!==e&&(s.shift=s.gear>e?.124:.09))}function bu(s,t=Fo(s)){let e=t===1?0:Gr[t-2]-.25;return lt(it(t===1?.13:.63,1,(s-e)/(Gr[t-1]-e)),.12,1)}var s0=class{constructor(t,e){this.id=t,this.dir=e,this.name=c4[t],this.d=-nr+wt(t/2)*11.75+t%2*3.85,this.x=t%2===0?-2.08:2.08,this.v=this.vx=this.slip=this.steer=this.angle=this.turn=this.lean=this.nod=this.spin=0,this.gear=1,this.throttle=0,this.charge=.56,this.boost=this.brake=this.drift=!1,this.wall=0,this.stun=0,this.kick=0,this.draft=0,this.done=0,this.pass=0,this.side=0,this.float=0,this.shift=0,this.p=Ri(this.d,this.x,e)}},hl=class{constructor(t=null){this.data=t||[]}push(t,e){t*12+1>this.data.length/3&&this.data.push(se(e.d*25),se(e.x*120),se(e.angle*1024))}at(t){let e=nt(0,wt(t*12)),i=t*12-e,n=e*3,r=this.data;return n+5>=r.length?null:{d:it(r[n],r[n+3],i)/25,x:it(r[n+1],r[n+4],i)/120,angle:it(r[n+2],r[n+5],i)/1024}}};function f4(s,t){let e=zo+1,i=new Float32Array(e),n=new Float32Array(e);for(let r=e-1;r>=0;r--){let o=ln(r-nr,s),a=0,l=0;for(let h=-8;h<=8;h+=2){let u=Tn[o+h].k*s;a+=W(u),l+=u}n[r]=l/9;let c=pt(55,$n((t?15.55:17.36)/nt(1e-5,a/9)));i[r]=r===e-1?c:pt(c,$n(i[r+1]**2+25))}return{p:i,curv:n}}var Hr=class{constructor(t=1,e=!1,i=1,n=!1){this.dir=t,this.trial=e,this.level=i,this.rain=n,this.clock=0,this.wet=n?1.28:1;let{p:r,curv:o}=f4(t,n);this.profile=r,this.k=o,this.cars=Array.from({length:e?1:6},(a,l)=>new s0(l,t)),this.you=this.cars[0],e&&(this.you.x=0,this.you.p=Ri(this.you.d,0,t));for(let a of this.cars)Ya(a,this.wet);this.order=[...this.cars].reverse(),this.trace=new hl,this.maxSpeed=0,this.drifted=0,this.hits=0,this.rank=this.cars.length,this.splits=[],this.check=Ih.map(a=>t>0?a-ts:es-a).sort((a,l)=>a-l),this.turns=js.map(({s:a,k:l})=>({d:t>0?a-ts:es-a,k:l*t})).sort((a,l)=>a.d-l.d).filter((a,l,c)=>W(a.k)>.009||!c.slice(l+1,l+3).some(h=>h.d-a.d<93&&W(h.k)>W(a.k)*1.47)),this.turnIndex=0,this.combo=0,this.events=[],this.clean=0,this.boosted=0,this.bestDrift=0}ref(t){return this.profile[lt(se(t+nr),0,zo)]}curve(t){return this.k[lt(se(t+nr),0,zo)]}event(t,e){this.events.push({name:t,arg:e})}reset(){let t=this.you;t.x=0,t.vx=0,t.v=pt(11,t.v*.55),t.gear=Fo(t.v),t.shift=0,t.steer=0,t.angle=0,t.wall=.25,t.kick=0,t.stun=.65,t.slip=0,t.p=Ri(t.d,0,this.dir),this.event("reset",0)}drive(t,e,i){let{gas:n,turn:r,brake:o,boost:a,drift:l}=e,c=t.v,h=t.p.k;t.steer=oi(t.steer,r,W(r)<W(t.steer)||r*t.steer<0?13.8:7.7,i);let u=l&&c>11&&(W(t.steer)>.21||W(h)>.007);t.drift=u,t.slip=oi(t.slip,u?1:0,u?4.4:3.3,i);let d=t.slip;t.boost=a&&t.charge>(t.boost?0:.085)&&c>2&&t.stun<=0&&o<.25;let f=this.cars.some(A=>A!==t&&A.d-t.d>4.4&&A.d-t.d<35&&W(A.x-t.x)<1.84);t.draft=oi(t.draft,f&&c>17?1:0,4,i);let p=this.ref(t.d+2);this.level===0&&!t.boost&&c>p*1.1&&n>.05&&(o=nt(o,lt((c-p*1.1)*.72))),t.brake=o>.08||u,t.throttle=n;let v=(10.85-.105*c)*n*(1-.38*rt(52,60,c))-(.47+.00142*c*c);c<.25&&n<.02?v=-.1:v-=t.p.grade*7.4,t.boost?(v+=12.1,t.charge=nt(0,t.charge-i*.225),this.boosted+=i):t.charge=pt(1,t.charge+i*(c>12?.012+.112*t.draft+.123*d:0)),v+=1.65*t.draft,v-=o*(n>0?24.6:17.7)+d*8.45+W(t.steer)*.74,t.stun>0&&(v=pt(v,-1.2)),!t.boost&&c>55.7&&(v-=(c-55.7)*.92),v-=t.water*c*c*33e-5,t.v=lt(c+v*i,0,69.25);let g=c*c*h/(1-h*t.x),m=(h4[this.level]+d*7.7)*(this.rain?.928:1)*(1-.068*t.water*rt(14,48,c)),x=[.48,.27,.105][this.level],_=t.steer*(17.4+pt(c*.31,13.8)),b=lt(g*x+_,-m,m),T=lt(b-g,-47,47)-.34*t.x+t.waterSide*c*c*32e-5,y=2.84-.65*d;t.vx+=(T-t.vx*y)*i,t.vx=lt(t.vx,-pt(c*.47,12.5),pt(c*.47,12.5)),t.turn=b;let M=lt(Math.atan2(t.vx,nt(c,10))*.74+t.steer*.053+(t.steer*.24+lt(h*5,-.12,.12))*d,-.53,.53);t.angle=oi(t.angle,M,7.4,i),t.nod=oi(t.nod,lt(v*.002,-.047,.033),6.2,i),d>.46&&W(t.steer)>.25&&c>13&&t.wall===0?(this.drifted+=c*i,this.combo+=c*i):this.combo>0&&d<.32&&(this.combo>=14&&(this.event("drift",se(this.combo)),this.bestDrift=nt(this.bestDrift,this.combo)),this.combo=0),this.maxSpeed=nt(this.maxSpeed,t.v)}ai(t,e){let{id:i,v:n,d:r,x:o}=t,a=this.you,l=r-a.d,h=[.902,1.027,1.136][this.level]-(5-i)*.026+lt(-l*44e-5,-.061,.068)+.013*Z(r*.006+i),u=this.ref(r+3)*h,d=this.curve(r+pt(33,7+n*.68)),f=lt(d*111,-1,1),p=(i%2?1:-1)*(1.27+.68*Z(.0113*r+i*.244)),v=it(p,2.12*f,.47)+.46*Z(r*.016+i*1.7);r<32&&(v=it(t.id%2?2.08:-2.08,v,rt(1,32,r)));let g=null,m=1e5;for(let _ of this.cars){if(t===_||_.stun>.28)continue;let b=o-_.x,T=_.d-r;if(T>0&&T<m&&W(b)<2.5&&(m=T,g=_),W(T)<6.7&&W(b)<2.95){let y=b===0?i%2?1:-1:Math.sign(b);v=_.x+y*2.97,W(b)<2.18&&(t.vx+=y*e*8)}}t.pass=nt(0,t.pass-e),g&&m<22&&u>g.v+.52&&t.pass<=0&&r>4&&(t.side=g.x>.25?-1:g.x<-.25||i%2?1:-1,t.pass=1.6),t.pass>0&&(v=t.side*3.63),g&&m<9.5&&W(o-g.x)<2.11&&(u=pt(u,nt(0,g.v+(m-6.07)*2.65))),v=lt(v,-4.08,4.08);let x=lt((u-n)*3.52,-15.94,(10.05-.112*n)*h*(1+.018*i));t.brake=x<-3,t.throttle=lt((x+3)/6),t.boost=l<-80&&x>3&&i>=3&&n>32,t.v=nt(0,n+(x-t.water*n*n*33e-5)*e),t.vx=oi(t.vx,lt((v-o)*2.35,-4.2,4.2),4.9,e)*pt(1,t.v*.15),t.turn=n*n*t.p.k,t.steer=lt(t.turn/27+t.vx*.13,-1,1),t.angle=oi(t.angle,Math.atan2(t.vx,nt(n,9))*.86+t.steer*.036,7.3,e),t.nod=oi(t.nod,lt(x*.0017,-.043,.021),6,e)}tick(t,e){this.clock+=t;for(let n of this.cars){if(n.wall=nt(0,n.wall-t),n.stun=nt(0,n.stun-t),n.kick=oi(n.kick,0,6,t),!n.done)n.id===0?this.drive(n,e,t):this.ai(n,t);else{let a=nt(0,n.park-n.d);n.v=a<.055?0:nt(0,n.v-pt(52,n.v*n.v/(2*a))*t);let l=rt(.27,.92,(n.d-Oi)/(n.park-Oi));n.vx=lt((it(n.exitX,3.24,l)-n.x)*4.25,-5,5),n.angle*=.91,n.brake=!0,n.boost=!1,n.throttle=0,n.drift=!1,n.slip*=.96}n.x+=(n.vx+n.kick)*t;let r=5.16-W(Z(n.angle))*1.26;if(W(n.x)>r){let a=Math.sign(n.x);n.x=a*r,n.id===0&&n.v>2&&(n.wall<=0&&n.vx*a>.68?(n.v*=nt(.36,.674-W(n.vx)*.032),n.kick=-a*6.75,n.stun=.244,this.event("wall",a),this.hits++,this.clean=0,this.combo=0):n.v=nt(0,n.v-t*(11.9+W(n.vx)*1.27))),n.wall=.43,n.vx=pt(n.vx*a,0)*a}let o=n.v*t*(1-lt(W(n.vx)*.006,0,.23))/(1-lt(n.p.k*n.x,-.15,.15));n.d+=o,n.spin+=t*n.v/.372,!n.done&&n.d>=Oi&&(n.park=Oi+76-7.36*this.cars.filter(a=>a.done).length,n.exitX=n.x,n.done=this.clock-t*lt((n.d-Oi)/nt(o,1e-5)),this.event("finish",n.id)),n.lean=oi(n.lean,lt(n.turn*.0022,-.063,.063),6.7,t)}for(let n=0;n<this.cars.length;n++)for(let r=n+1;r<this.cars.length;r++){let o=this.cars[n],a=this.cars[r],l=a.d-o.d,c=a.x-o.x;if(W(l)>=4.62||W(c)>=2.037||o.done||a.done||o.stun>.3||a.stun>.3)continue;let h=n===0;if(4.62-W(l)<(2.037-W(c))*2.16){let u=l>0?o:a,d=l>0?a:o,f=nt(0,u.v-d.v),p=4.62-W(l);u.d-=p*.6,d.d+=p*.4,u.v=nt(0,u.v-f*.714),d.v+=f*.35,u.vx+=Math.sign(u.x-d.x)*pt(2,f*.33),h&&f>2.7&&o.wall<=0&&(this.event("hit",Math.sign(c)),o.wall=.34)}else{let u=Math.sign(c)||1,d=(2.037-W(c))*.5*u;o.x=lt(o.x-d,-5.11,5.11),a.x=lt(a.x+d,-5.11,5.11);let f=lt((o.vx-a.vx)*u*.71,0,4.2);o.vx-=f*u,a.vx+=f*u,h&&f>1.3&&o.wall<=0&&(this.event("hit",u),o.wall=.33)}}for(let n of this.cars){n.p=Ri(n.d,n.x,this.dir),Ya(n,this.wet);let r=n.gear;u4(n,t),n.id===0&&n.gear>r&&this.event("shift",n.gear)}this.order.sort((n,r)=>n.done&&r.done?n.done-r.done:n.done?-1:r.done?1:r.d-n.d);let i=this.you;for(this.rank=this.order.indexOf(i)+1,this.trace.push(this.clock,i),this.splits.length<4&&i.d>=this.check[this.splits.length]&&(this.splits.push(this.clock),i.charge=pt(1,i.charge+.23),this.event("split",this.splits.length));this.turnIndex<this.turns.length&&i.d>this.turns[this.turnIndex].d+13;)this.turnIndex++;this.clean+=t}};Kt();var Fx="./assets/audio/load0.wav?b=101948";var Bx="./assets/audio/load1.wav?b=76204";var Ox="./assets/audio/load2.wav?b=70184";var Vx="./assets/audio/load3.wav?b=75980";var Gx="./assets/audio/load4.wav?b=124278";var Hx="./assets/audio/load5.wav?b=150568";var Wx="./assets/audio/load6.wav?b=107670";var qx="./assets/audio/load7.wav?b=126224";var Xx="./assets/audio/load8.wav?b=51430";var Yx="./assets/audio/load9.wav?b=52318";var Zx="./assets/audio/coast0.wav?b=142974";var jx="./assets/audio/coast1.wav?b=152686";var Kx="./assets/audio/coast2.wav?b=140802";var $x="./assets/audio/idle.wav?b=290222";var Jx="./assets/audio/key.wav?b=168506";var Qx="./assets/audio/intake.wav?b=88244";var t2="./assets/audio/freewheel.wav?b=177324";var e2="./assets/audio/roll.mp3?b=158346";var i2="./assets/audio/spray.wav?b=109410";var n2="./assets/audio/select.wav?b=15568";var s2="./assets/audio/clutch.wav?b=19272";var r2="./assets/audio/shift.wav?b=35236";var o2="./assets/audio/metal.wav?b=81188";var a2="./assets/audio/impact.wav?b=105002";var l2="./assets/audio/pool.wav?b=125288";var c2="./assets/audio/chirp.wav?b=37794";var h2="./assets/audio/skid.wav?b=93976";var u2="./assets/audio/air.mp3?b=293137";var f2="./assets/audio/canopy.mp3?b=246640";var d2="./assets/audio/wipe.wav?b=88398";var p2="./assets/audio/rainRoof.mp3?b=162420";var m2="./assets/audio/rainField.mp3?b=276942";var g2={rainRoof:[p2,0],rainField:[m2,0],wipe:[d2,0],load0:[Fx,77.896844],load1:[Bx,97.279412],load2:[Ox,113.173653],load3:[Vx,125.442478],load4:[Gx,153.349325],load5:[Hx,165.238766],load6:[Wx,191.764072],load7:[qx,209.700428],load8:[Xx,236.866072],load9:[Yx,253.08949],coast0:[Zx,74.050234],coast1:[jx,93.607264],coast2:[Kx,112.789326],idle:[$x,46],key:[Jx,0],intake:[Qx,174],freewheel:[t2,164],roll:[e2,0],spray:[i2,0],select:[n2,0],clutch:[s2,0],shift:[r2,0],metal:[o2,0],impact:[a2,0],pool:[l2,0],chirp:[c2,0],skid:[h2,0],air:[u2,0],canopy:[f2,0]};Bh();var fl={},d4;function v2(){return d4??=(async()=>{try{let s=new OfflineAudioContext(2,32,44100);await Promise.all(Object.entries(g2).map(async([t,[e,i]])=>{let n=await Lr(e);fl[t]={clip:await s.decodeAudioData(n.buffer),hz:i}}))}catch(s){console.warn("Audio decoding unavailable",s.message)}})()}var o0=[0,...Gr],r0=(s,t)=>lt(s*264/o0[t],42,271),wu=class{constructor(t){this.entry=t,this.muted=!1,this.volume=.8,this.ready=!1,this.random=Zt(7791),this.reset(),this.lastParam=-1,this.far=1}reset(){this.freq=46,this.gear=1,this.cut=0,this.engage=0,this.load=.1,this.lastSplash=-1,this.ignition=-20,this.wet=.2,this.lastBrake=!1,this.lastBoost=!1,this.lastSlide=0,this.lastCar=null,this.lastLoad=0,this.lastRelease=-1}start(){if(!(this.muted||!fl.idle)){if(this.entry){this.ready||(this.entry.onContext=t=>this.connect(t)),this.entry.wake();return}this.ready||this.connect(new AudioContext({latencyHint:"interactive"}))}}connect(t){if(!this.ready)try{this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:this.volume*.635;let e=t.createDynamicsCompressor();e.threshold.value=-9,e.knee.value=7,e.ratio.value=8,e.attack.value=.004,e.release.value=.157,this.monitor=t.createGain(),this.output=e,this.master.connect(e),e.connect(this.monitor),this.monitor.connect(t.destination),this.bus=this.gain(0),this.amb=this.gain(0),this.drive=this.filter("lowpass",14500,.56,this.bus),this.low=this.filter("lowshelf",212,.69,this.drive),this.low.gain.value=2.1,this.edge=this.filter("peaking",1320,.79,this.low),this.edge.gain.value=-1.35,this.motor=this.gain(.953,this.edge),this.air=this.loop("air",this.amb),this.field=this.loop("rainField",this.amb),this.roof=this.loop("rainRoof",this.amb),this.birds=this.loop("canopy",this.amb),this.rumble=this.loop("roll",this.drive),this.spray=[this.loop("spray",this.drive,-.74,.13),this.loop("spray",this.drive,.74,.44)],this.skid=this.loop("skid",this.drive),this.supercharger=this.loop("intake",this.drive,.16,.22),this.rpm=t.createConstantSource(),this.rpm.offset.value=46,this.layers=Array.from({length:10},(i,n)=>this.loop("load"+n,this.motor,0,0,!0)),this.decel=Array.from({length:3},(i,n)=>this.loop("coast"+n,this.motor,0,0,!0)),this.idle=this.loop("idle",this.motor),this.block=this.loop("intake",this.motor,-.14,.147),this.off=this.loop("freewheel",this.motor,.07,.36),this.rpm.start(),this.others=Array.from({length:5},(i,n)=>{let r=this.filter("lowpass",3900,.68,this.drive),o=t.createStereoPanner();return o.connect(r),{f:r,pan:o,main:this.loop("load"+[5,4,7,3,6][n],o,0,.11*n),bass:this.loop("idle",o,0,.19*n)}}),this.returns=[[-.67,.046,.14,2650],[.79,.073,.13,2110],[-.25,.16,.067,1830]].map(([i,n,r,o])=>{let a=t.createStereoPanner();a.pan.value=i,a.connect(this.drive);let l=this.gain(r,a),c=this.filter("lowpass",o,.64,l),h=t.createDelay(.4);return h.delayTime.value=n,h.connect(c),this.motor.connect(h),l.gain}),this.ready=!0,this.entry&&(this.entry.onContext=null)}catch(e){console.warn("Audio disabled",e.message)}}gain(t,e=this.master){let i=this.ctx.createGain();return i.gain.value=t,i.connect(e),i}filter(t,e,i,n){let r=this.ctx.createBiquadFilter();return r.type=t,r.frequency.value=e,r.Q.value=i,r.connect(n),r}loop(t,e,i=0,n=0,r=!1){let o=this.ctx,a=this.gain(0,e),l=o.createBufferSource(),{clip:c,hz:h}=fl[t];if(l.buffer=c,l.loop=!0,i){let u=o.createStereoPanner();u.pan.value=i,u.connect(a),l.connect(u)}else l.connect(a);if(r){l.playbackRate.value=0;let u=this.gain(1/h,l.playbackRate);this.rpm.connect(u)}return l.start(o.currentTime,n),{g:a.gain,f:l.playbackRate,hz:h}}set(t,e,i=.038){t.setTargetAtTime(e,this.ctx.currentTime,i)}mix(t,e,i=1,n=.038){this.set(t.g,e,n),this.set(t.f,i,n)}play(t,e,i=1,n=0,r=this.drive,o=0){if(!this.ready||this.muted||!fl[t])return;let a=this.ctx,l=this.gain(e,r),c=a.createBufferSource(),h;c.buffer=fl[t].clip,c.playbackRate.value=i,n?(h=a.createStereoPanner(),h.pan.value=lt(n,-1,1),h.connect(l),c.connect(h)):c.connect(l),c.start(a.currentTime+o),c.onended=()=>{c.disconnect(),l.disconnect(),h?.disconnect()}}tick(){this.play("select",.19,1.25+this.random()*.1,0,this.master)}event(t,e){if(!this.ready||this.muted)return;let i=this.random();t==="wall"||t==="hit"?(this.play("metal",.97,.74+.22*i,(e||0)*.59),this.play("impact",t==="wall"?.95:.54,1+i*.38,(e||0)*.4)):t==="wipe"?this.play("wipe",.345,1,.1):t==="begin"?(this.reset(),this.ignition=this.ctx.currentTime,this.play("key",.65,1.08,0,this.drive)):t==="go"?this.play("clutch",.49,.96):t==="count"&&this.play("select",.265,1.13)}bands(t,e,i){let n=0;for(;n+1<t.length&&e>t[n+1].hz;)n++;let r=n+1<t.length?rt(t[n].hz,t[n+1].hz,e):0;for(let o=0;o<t.length;o++){let a=o===n?ft(r*Rt*.5):o===n+1?Z(r*Rt*.5):0;this.set(t[o].g,a*i,.018)}}rivals(t,e){for(let i=0;i<5;i++){let n=this.others[i],r=t.cars[i+1];if(!r||W(r.d-e.d)>74){this.set(n.main.g,0),this.set(n.bass.g,0);continue}let o=(r.x||0)-(e.x||0),a=r.d-e.d,l=Math.hypot(o,a,2.8),c=lt(344/(344+(r.v-e.v)*a/l),.76,1.31),h=r0(r.v,r.gear||Fo(r.v))*c*(.941+i*.031),u=(1-rt(30,74,l))*.424/(1+l*.18);this.set(n.pan.pan,o/l*.94),this.set(n.f.frequency,1280+4800/(1+.087*l)*(a>0?1:.61)),this.mix(n.main,u*rt(0,7,r.v)*(r.brake?.46:.78+.22*(r.throttle??1)),lt(h/n.main.hz,.54,1.81)),this.mix(n.bass,u*.65*(1-rt(.5,10,r.v)),.81+i*.067+pt(.37,r.v*.04))}}update(t,e,i,n,r,o=0,a=7,l=1,c=0){if(!this.ready)return;let h=this.ctx.currentTime;if(h-this.lastParam<.005)return;r=lt(h-this.lastParam,.001,.1),this.lastParam=h,this.set(this.master.gain,this.muted?0:this.volume*.635,.014);let u=t&&i&&!n,d=1/(1+nt(0,a-7)*.064);this.set(this.bus.gain,u?d:0,.042),this.set(this.amb.gain,n?0:1,.25);let f=u?t.you.v:0,p=rt(1,69,f);this.mix(this.air,.059+.086*p,1+p*.41),this.mix(this.birds,.039*(1-rt(0,19,f))*(1-c),1);let v=u&&o===5;if(this.mix(this.field,c*(v?.079:.306+.071*p),1,.23),this.mix(this.roof,v?c*(.29+p*.21):0,1+.114*p,.12),!u||this.muted)return;let g=t.you,m=g.v,x=g.slip||0,_=lt(e.gas||0),b=+!!g.brake,T=t.clock===0,y=this.lastCar!==g||W(this.prevD-g.d)>8;y&&(this.gear=g.gear||Fo(m),this.freq=r0(m,this.gear),this.cut=0,this.lastCar=g,this.prevDist=a),this.prevD=g.d;let M=Z(h*12.71)*.53+Z(h*29.04)*.32+Z(h*53.45)*.15,A=lt((a-this.prevDist)/r,-66,66);this.prevDist=a,this.far=oi(this.far,344/(344+A),16,r);let S=o===5||o===2,w=o===4,E=this.gear;if(this.cut=nt(0,this.cut-r),g.gear?E=g.gear:(m>=o0[E]-.03&&E<6&&!this.cut&&E++,m<o0[E-1]*.917&&E>1&&!this.cut&&E--),E!==this.gear){let yt=E>this.gear;this.cut=yt?.129:.094,this.play("clutch",yt?.242:.196,.88+this.random()*.23),this.play("shift",yt?.194:.138,1.49+this.random()*.21,.12,this.drive,.043),this.gear=E}let C=rt(.43,1.38,h-this.ignition),R=45.7+M*.62+Z(h*4)*.57,P=T?R+C*_*(121+M*6):nt(R,r0(m,E)+x*13+_*lt(1-m/8)*42);_&&m<3&&this.freq>124&&(P=nt(P,125)),!y&&this.lastLoad>.58&&_<.32&&m>19&&h-this.lastRelease>.42&&(this.play("intake",.117+rt(19,49,m)*.079,1.24+this.random()*.12,-.09,this.motor),this.lastRelease=h),this.lastLoad=_;let D=(T?_:_*(1-.55*b))*(1-.97*rt(.018,.072,this.cut));this.load=oi(this.load,D,D>this.load?14:29,r),this.freq=oi(this.freq,pt(273,P),this.cut>0?29:_?15:9.2,r);let U=(this.freq+M*(.35+.74*this.load))*this.far,O=rt(44,83,this.freq),z=(.37+.63*this.load)*O;this.set(this.rpm.offset,U,.015),this.set(this.drive.frequency,it(o===5?3260:S?5210:w?13e3:15300,2150,1-d),.09),this.set(this.low.gain,o===5?3.41:S?2.77:1.96,.12),this.mix(this.idle,C*(1-rt(43,86,this.freq))*.65,lt(U/46,.8,1.64)),this.bands(this.layers,U,z*(.672+.064*O+.11*+!!g.boost)*(S?.75:w?.728:1)),this.bands(this.decel,U,(1-this.load)*O*.57*(1-.82*rt(111,202,U))),this.mix(this.off,(1-this.load)*O*(.25+.36*rt(90,184,U)),lt(U/164,.55,1.49)),this.mix(this.block,z*(S?.45:.301),lt(U/174,.64,1.71)),this.mix(this.supercharger,g.boost?.25:0,lt(U/156,1,1.78));let H=g.water||0,B=g.waterSide||0;this.wet=oi(this.wet,H,37,r);let q=rt(.7,24,m),st=(t.rain?.169:.096)+p*.105+x*.084;this.mix(this.rumble,Math.sqrt(lt(m/46))*(S?.44:w?.65:.43),.59+.014*m);for(let yt=0;yt<2;yt++){let mt=lt(H+(yt-.5)*B),gt=l<0?yt===0:yt===1;this.mix(this.spray[yt],q*(st+.25*mt)*(S?.62:w?gt?1.95:1.19:1),.72+.007*m+.065*yt,.029)}m>5&&H>.33&&H-this.wet>.074&&h-this.lastSplash>.24&&(this.play("pool",(.101+.18*H)*q*(w?1.72:1),1.09+this.random()*.33+m*.011,B*.82),this.lastSplash=h);let et=rt(.75,1.44,W(g.turn||0)/22)*.22+b*.084;this.mix(this.skid,(et+x*.45)*q*(1-.64*H),.77+.082*x+.108*p+.027*M),x>.34&&this.lastSlide<=.34&&m>13&&this.play("chirp",.26,.78+.14*this.random(),-(g.steer||0)*.63),this.lastSlide=x;let Q=(g.x||0)*.011,j=g.dir||1,F=Math.round(ln(g.d,j)),X=Ks[j>0?0:1][F]||0,ht=Ks[j>0?1:0][F]||0;this.set(this.returns[0],.098+X*.179-Q,.138),this.set(this.returns[1],.092+ht*.182+Q,.138),this.set(this.returns[2],.043+.051*(X+ht),.4),this.rivals(t,g)}};function x2(s=window){let t={ctx:null,muted:!1,wake:e};try{t.muted=JSON.parse(s.localStorage.getItem("mountain-rush-1:settings"))?.audio===0}catch{}function e(){if(!(t.muted||s.document.hidden))try{let i=t.ctx??=new s.AudioContext({latencyHint:"interactive"});(i.state==="suspended"||i.state==="interrupted")&&i.resume().catch(()=>{}),t.onContext&&t.onContext(i)}catch{}}for(let i of["pointerdown","pointerup","touchend","click","keydown"])s.addEventListener(i,()=>{(t.ctx?.state!=="running"||t.onContext)&&e()},{capture:!0,passive:!0});return t}Kt();var l0=24,Su=16,dl=512,pl=class{constructor(t){this.count=t.cars.length,this.dir=t.dir,this.rain=t.rain,this.pages=[],this.num=0,this.last=0,this.shots=[],this.write(t)}write(t){if(this.last=t.clock,this.num*5>se(t.clock*120))return;let e=wt(this.num/dl),i=this.num%dl*this.count*Su,n=this.pages[e]||(this.pages[e]=new Float32Array(dl*this.count*Su));for(let r of t.cars)n[i++]=r.d,n[i++]=r.x,n[i++]=r.v,n[i++]=r.angle,n[i++]=r.steer,n[i++]=r.lean,n[i++]=r.nod,n[i++]=r.spin,n[i++]=r.slip,n[i++]=r.boost?2:r.brake?1:0,n[i++]=r.charge,n[i++]=r.draft,n[i++]=r.gear,n[i++]=r.throttle,n[i++]=r.vx,n[i++]=r.turn;this.num++}get(t,e=0){let i=lt(t,0,this.num-1),n=wt(i/dl),r=(i%dl*this.count+e)*Su;return this.pages[n].subarray(r,r+Su)}timeAt(t){let e=0,i=this.num-1;for(;i>e;){let n=e+i>>1;this.get(n)[0]<t?e=n+1:i=n}return e/l0}populate(t,e){let i=e*l0,n=wt(i);i-=n;for(let r of t.cars){let o=this.get(n,r.id),a=this.get(n+1,r.id);r.d=it(o[0],a[0],i),r.x=it(o[1],a[1],i),r.v=it(o[2],a[2],i),r.angle=it(o[3],a[3],i),r.steer=it(o[4],a[4],i),r.lean=it(o[5],a[5],i),r.nod=it(o[6],a[6],i),r.spin=it(o[7],a[7],i),r.slip=it(o[8],a[8],i),r.boost=o[9]===2,r.brake=o[9]===1,r.charge=it(o[10],a[10],i),r.draft=it(o[11],a[11],i),r.gear=o[12],r.throttle=it(o[13],a[13],i),r.vx=it(o[14],a[14],i),r.turn=it(o[15],a[15],i),r.p=Ri(r.d,r.x,t.dir),Ya(r,t.wet)}t.clock=e}};function p4(s,t){let e=s.you,i=e.x,n=s.curve(e.d+.245*e.v),r=e.v,o=lt(n*75,-1,1)*2.5,a=(r*r*n*.73+(o-i)*5.6-e.vx*1.6)/26,l=s.cars.find(c=>c!==e&&c.d-e.d<pt(15,e.v*.46)&&c.d>e.d&&W(c.x-i)<2.6);l&&(a+=(l.x>0?-1:1)*.62),t.turn=lt(a,-1,1),t.drift=W(n)>.014&&W(a)>.29&&r>25,t.boost=e.charge>.14&&r>24&&s.ref(e.d+38)>46,t.brake=+(r>s.ref(e.d+5)*1.113),t.gas=1-t.brake}function y2(s=1,t=!1){let e=new Hr(s,!1,1,t),i=new pl(e),n=_u();for(;!e.you.done&&e.clock<240;){p4(e,n);for(let r=0;r<4&&!e.you.done;r++)e.tick(1/120,n),i.write(e);e.events.length=0}return i}var a0=[[1913,5.82,8],[196,4.27,15],[605,3.26,2],[724,3.31,14],[1013,4.28,4],[1627,4.57,5],[2715,5.49,9],[2563,3.95,6],[3178,5.03,0],[3860,5.24,1],[3166,4.51,3],[4716,3.67,14],[4828,3.8,2],[5890,5.33,4],[6810,4.55,7]],Mu=class{constructor(t,e=!1){if(this.film=t,this.preview=e,this.time=0,this.playing=!0,this.style=0,this.hide=!1,this.scene=new Hr(t.dir,t.count===1,1,t.rain),this.clips=[],e){let i=0,n=t.dir===1?a0:[a0[0],...a0.slice(1).reverse()];for(let[r,o,a]of n){let l=t.dir===1?r-ts:es-r,c=lt(t.timeAt(l)-o*.5,0,nt(0,t.last-o));this.clips.push({t:i,dt:o,from:c,cam:a}),i+=o}this.duration=i}else{let i=[1,15,4,14,0,6,2,7,5,15,0,3];this.duration=t.last;for(let n=0,r=0;n<t.last;r++){let o=pt([5.5,6.5,5.75,4.5][r%4],t.last-n);this.clips.push({t:n,dt:o,from:n,cam:i[r%i.length]}),n+=o}}this.seek(0)}seek(t){this.time=lt(t,0,this.duration);let e=this.clips.find(n=>this.time<n.t+n.dt)||this.clips.at(-1),i=this.time-e.t;this.clip=e,this.fraction=i/e.dt,this.film.populate(this.scene,e.from+i)}tick(t){this.playing&&(this.time+t>=this.duration?this.preview?this.seek(0):(this.seek(this.duration),this.playing=!1):this.seek(this.time+t))}view(){return this.style===0?this.clip.cam>=10?this.clip.cam-10:-1:this.style>=5?[4,5,2,0][this.style-5]:-1}camera(t){let{scene:e,clip:i,fraction:n,film:r}=this,o=e.you,a=o.p,l=V(a.x,a.y+.79,a.z),c=e.dir,h=this.style===0?i.cam:[0,1,4,6,7][this.style],u=c,d=(b,T=0,y=0)=>{let M=Ri(b,T,c);return V(M.x,M.y+y,M.z)},f=a.yaw,p=47,v=0,g=r.get(se((i.from+i.dt*.5)*l0))[0],m=d(g),x=V(),_=t.aspect<1.2;switch(h){case 0:{let b=f-.24*Z(this.time*.62);x.set(a.x-7.35*Z(b),a.y+2.12-7.35*a.grade,a.z+7.35*ft(b)),l.y+=.44,p=49;break}case 1:{let b=this.style?Z(this.time*.58):-.91;x=d(o.d-5.77,lt(o.x+b*3.78,-4.92,4.92),1.39+.207*ft(this.time)),l.y+=.14,p=41;break}case 2:{x=d(o.d+7.36,lt(o.x+u*(1.52+1.83*n),-4.8,4.8),1.035+.44*n),p=34.7+n*4.2;break}case 3:{let b=Ri(g,0,c),T=b.yaw+Rt*.54+n*.48,y=92+23*n;x.set(m.x+Z(T)*y,m.y+127-53*n,m.z-ft(T)*y),x.lerp(d(o.d),.27),x.y+=28,l.lerp(m,.63),l.y-=7,p=61;break}case 4:{x=d(o.d-52,0,39),l.copy(d(o.d+12,0,1)),p=57;break}case 5:{let b=Ri(g,0,c),T=b.k>0?-1:1,y=b.yaw+T*(Rt*.5+it(.76,-.76,n));x.set(b.x+Z(y)*54,b.y+25+21*n,b.z-ft(y)*54),l.lerp(m,.21),p=42;break}case 6:{x=d(o.d+12.5,-3.6,5.17),l.y+=.25,p=37;break}case 8:case 9:{let b=h===8,T=Ht(b?1913:2715),y=(b?it(155,178,n):it(118,96,n))*Ss,M=b?it(258,142,n):it(177,115,n),A=b?it(219,108,n):it(112,70,n);x.set(T.x-M*Z(y),T.y+A,T.z+M*ft(y)),l.lerp(V(T.x,T.y+(b?3:0),T.z),b?.931:.863),p=b?it(47,53,n):it(55,48,n);break}case 7:{x=d(g,5.76,3.17);let b=x.distanceTo(l);p=lt(498/(b+2),11.4,64),l.y+=pt(1,b*.011);break}}if(h===3||h===4||h===5||h===8||h===9){let b=je(x.x,x.z)+11-x.y;b>0&&(x.y+=b);for(let T=1;T<=5;T++){let y=T/6,M=x.clone().lerp(l,y),A=je(M.x,M.z)+2-M.y;A>0&&(x.y+=A/(1-y))}}if(h<3||h===6||h===7){for(let b of e.cars)if(b!==o&&W(b.d-o.d)<17){let T=x.distanceTo(V(b.p.x,b.p.y+1,b.p.z));T<5&&(x.y+=2.7*rt(5,1.6,T))}}return t.position.copy(x),t.lookAt(l),t.rotateZ(v),t.fov=_?pt(98,p*1.58):p,V(a.x,a.y,a.z)}};Kt();var Bo=s=>document.getElementById(s),m4={lens:[["Deep focus","Portrait","Close-up"],["عمق كامل","عزل الخلفية","مقرّب"]],mode:[["Orbit","At the wheel","Top down","Race camera"],["دوران","قرب العجلة","من الأعلى","كاميرا السباق"]],indirect:[["Bounce off","Bounce on"],["إضاءة مرتدة معطلة","إضاءة مرتدة مفعّلة"]]},Tu=class{constructor(t){this.g=t,this.prev=t.state,this.panel=t.panel,this.pointers=new Map,this.mode=0,this.lens=0,this.exposure=0,this.initialGI=St.uGI.value,this.indirect=+(this.initialGI>0),this.sky=t.s.weather,this.highRes=!1,this.allow4K=t.renderer.capabilities.maxTextureSize>=3840&&!t.touch;let e=t.cam;this.shot={position:e.position.clone(),orient:e.quaternion.clone(),fov:e.fov,visible:t.car.g.visible,seat:t.cabin.g.visible,eye:St.uSeatLook.value.clone()},this.reset()}reset(){let t=this.mode===0,e=this.mode===1;this.yaw=t?.63:e?1.13:0,this.pitch=t?.18:e?-.074:1.545,this.dist=t?6.76:e?3.59:14.2,this.focusHeight=e?.542:.787,this.refresh()}refresh(){for(let e of["mode","indirect","lens"]){let i=Bo("picture-"+e);i.textContent=m4[e][this.g.s.ar][this[e]],i.dataset.active=String(+!!this[e])}Bo("picture-sky").textContent=this.g.ui.choice("weather",this.sky),Bo("picture-sky").dataset.active=String(+(this.g.s.weather!==this.sky));let t=Bo("picture-resolution");t.hidden=!this.allow4K,t.textContent=this.highRes?"4K PNG":this.g.s.ar?"حجم الشاشة":"Screen PNG",t.dataset.active=String(+this.highRes),Bo("picture-indirect").hidden=!this.g.bounce.active,Bo("picture-exp").textContent=(this.exposure>=0?"+":"")+this.exposure.toFixed(2)+" EV"}action(t,e){t==="mode"?(this.mode=(this.mode+1)%(this.prev==="result"?3:4),this.reset()):t==="indirect"&&this.g.bounce.active?(this.indirect=1-this.indirect,St.uGI.value=this.initialGI*this.indirect,this.g.ref.prev.y=-1e5):t==="sky"?(this.sky=(this.sky+1)%ss.length,this.g.changeLight(this.sky),St.uGI.value=this.initialGI*this.indirect,this.g.cabin.lastDraw=-1e3):t==="resolution"&&this.allow4K?this.highRes=!this.highRes:t==="lens"?this.lens=(this.lens+1)%3:t==="exp"&&(this.exposure=lt(this.exposure+.25*e,-2,2)),this.refresh()}pointerDown(t){this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY})}pointerMove(t){let e=this.pointers.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,n=t.clientY-e.y;if(!(i===0&&n===0)){if(this.move(),this.pointers.size===1)this.yaw+=i*.008,this.pitch=lt(this.pitch+n*.008,-.113,1.555);else{let r=Array.from(this.pointers.values()).find(l=>l!==e),o=Math.hypot(e.x-r.x,e.y-r.y),a=Math.hypot(t.clientX-r.x,t.clientY-r.y);this.dist=lt(this.dist*nt(14,o)/nt(14,a),2.93,24)}this.pointerDown(t)}}move(){(this.mode===3||this.mode===2)&&(this.mode===3?(this.mode=0,this.reset()):(this.mode=0,this.refresh()))}place(t,e,i,n,r){let o=this.g,a=o.keys,l=+a.has("ArrowRight")-+a.has("ArrowLeft"),c=+a.has("ArrowUp")-+a.has("ArrowDown"),h=+a.has("KeyS")-+a.has("KeyW");(l||c||h)&&this.move(),this.yaw+=l*n*1.48,this.pitch=lt(this.pitch+c*n,-.113,1.555),this.dist=lt(this.dist+h*n*5,2.93,24);let u=V(e.x,e.y+this.focusHeight,e.z);if(o.car.g.visible=!0,this.mode===3){let v=this.shot;t.position.copy(v.position),t.quaternion.copy(v.orient),t.fov=v.fov,o.car.g.visible=v.visible,v.seat&&(o.cabin.g.visible=!0,St.uSeat.value=1,St.uSeatLook.value.copy(v.eye))}else{let v=this.dist*ft(this.pitch),g=e.yaw+this.yaw;t.position.set(u.x-Z(g)*v,u.y+this.dist*Z(this.pitch)-e.grade*v*ft(this.yaw)-e.bank*v*Z(this.yaw),u.z+ft(g)*v);let m=Ne(t.position.x,t.position.z),x=je(t.position.x,t.position.z)+.287;if(m.d<=6.08)x=nt(x,m.y+.208);else if(m.d<18){let b=je(t.position.x-Z(g)*3,t.position.z+ft(g)*3)>m.y+.89?4.1:1.44;x=nt(x,m.y+b)}t.position.y=nt(x,t.position.y),t.lookAt(u),t.fov=r?72:this.mode===1?44:45}o.followAt=u;let f=t.position.distanceTo(u)-(this.mode===2?.4:1.62),p=this.film?this.film.view():o.s.view;this.mode===3&&(f=p===5?.684:p===4?1.57:p>=2?16:f),St.uFocus.value.set(nt(.53,f),[0,.009,.022][this.lens],2**this.exposure)}restore(){this.sky!==this.g.s.weather&&(this.g.changeLight(this.g.s.weather),this.g.cabin.lastDraw=-1e3),St.uGI.value=this.initialGI,St.uFocus.value.set(0,0,1),this.g.ref.prev.y=-1e5,this.g.cabin.g.visible=!1,this.g.car.g.visible=!0}};de();Kt();Kt();var c0=[{x:.312,y:-.53,r0:.139,r1:.788,rest:.096,swing:1.646},{x:1.018,y:-.53,r0:.124,r1:.703,rest:.102,swing:1.564}],h0=1.31,_2=Math.hypot(1,h0),Oo=1.142,ml=.569,u0=(s,t)=>{if(t<0||t>=Oo)return s.rest;let e=lt(t<=ml?t/ml:(Oo-t)/(Oo-ml));return s.rest+s.swing*.5*(1-ft(Rt*e))};function b2(s,t,e,i,n=.009){for(let r of c0){let o=r.x-s,a=t-r.y,l=Math.hypot(o,a);if(l<r.r0-n||l>r.r1+n)continue;let c=u0(r,e),h=u0(r,i),u=Math.min(c,h),d=e<=ml&&i>=ml?r.rest+r.swing:Math.max(c,h),f=Math.atan2(a,o);if(f>=u-n/l&&f<=d+n/l)return!0}return!1}var Au=class{constructor(t,e,i){let n=i.black,r=i.metal,o=i.silver;this.blades=c0.map(a=>{let l=Te(t,e+a.x,1.174+a.y/_2,-.714+h0*a.y/_2);l.rotation.x=Math.atan(h0);let c=Te(l),h=(a.r0+a.r1)/2;ir(c,r,V(0,0,-.023),V(0,0,.003),.023,.021,14),ir(c,n,V(0,0,-.02),V(0,0,-.029),.015,.015,12),si(c,r,[[0,0,-.014],[-.105,-.013,-.026],[-h*.47,-.029,-.041],[-h*.89,-.021,-.047],[-h,.001,-.028]],.008),si(c,n,[[-a.r0,0,0],[-h,0,-.002],[-a.r1,.001,0]],.0066),si(c,r,[[-a.r0-.006,0,-.009],[-h,0,-.021],[-a.r1+.005,0,-.009]],.0055),He(c,r,-h,0,-.024,.077,.019,.028,.004);for(let u of[-1,1]){let d=u*(a.r1-a.r0);si(c,r,[[-h,0,-.027],[-h+d*.145,0,-.023],[-h+d*.296,0,-.006]],.0031),He(c,n,-h+d*.346,0,-.006,.03,.014,.009,.003)}return ir(c,o,V(-h,0,-.045),V(-h,0,-.049),.0053,.0047,8),Ps(c),c}),this.pose(-1)}pose(t){this.blades.forEach((e,i)=>e.rotation.z=-u0(c0[i],t))}};de();Kt();var w2=(s,t,e)=>V(s*.001,t*.001,e*.001);function f0(s,t,e,i=14){let n=[],r=[],o=[],a=e.map(([u,d,f])=>w2(u,d,f)),l=new Sn(a),c=(e.length-1)*4,h=l.computeFrenetFrames(c,!1);for(let u=0;u<=c;u++){let d=u/c,f=l.getPointAt(d),p=d*(e.length-1),v=Math.min(Math.floor(p),e.length-2),g=e[v][3]+(p-v)*(e[v+1][3]-e[v][3]);for(let m=0;m<i;m++){let x=m*kt/i,_=f.clone().addScaledVector(h.normals[u],.001*g*Z(x)).addScaledVector(h.binormals[u],.001*g*ft(x));n.push(_.x,_.y,_.z),o.push(m/i,d);let b=u*i+m,T=u*i+(m+1)%i;u&&r.push(b-i,T-i,b,T-i,T,b)}}return Ee(s,an(n,r,null,o),t)}function sr(s,t,e,i=!1){let n=[],r=[],o=[];for(let[l,[c,h,u,d,f,p=0]]of e.entries())for(let v=0;v<36;v++){let g=v*kt/36,m=Math.sign(Z(g))*Math.abs(Z(g))**.79,x=Math.sign(ft(g))*Math.abs(ft(g))**.79,_=d*m,b=f*x,T=(c+ft(p)*_+Z(p)*b)*.001,y=(h-Z(p)*_+ft(p)*b)*.001,M=u*.001;n.push(T,i?M:y,i?y:M),o.push(v/36,l/(e.length-1));let A=l*36+v,S=l*36+(v+1)%36;l&&r.push(A-36,S-36,A,S-36,S,A)}Ee(s,an(n,r,null,o),t)}function g4(s,t,e){let{fabric:i,knit:n,hide:r,grip:o,signal:a,piping:l}=e,c=Te(s);c.rotation.z=.336*t;let h=Te(c,t*.179,0,0);h.scale.x=t;function u(d,f,p){si(h,d,f.map(v=>v.map(g=>g*.001)),p*.001,4)}sr(h,i,[[24,1,-7,2,28],[25,1,2,7,41,.06],[20,2,13,14,44,.09],[17,3,23,20,45,.07],[15,2,31,25,46,.06],[16,1,39,27,45,.02],[18,-2,51,27,43,-.05],[20,-8,61,24,40,-.1],[21,-15,76,21,35,-.13],[20,-19,93,21,34,-.12],[17,-20,106,17,29,-.11]]);for(let d=0;d<4;d++){let f=[35,12,-10,-31][d],p=[11.8,12.1,11.25,10.6][d],v=[1.02,1,.95,.82][d],g=-(f*f)/360,m=[[24+g,f-3,29,p*.75],[30+g,f,14,p],[30+g,f,1,p],[24+g,f,-18*v,p*.94],[9+g,f-1,-28*v,p*.9],[-11+g,f+1,-28*v,p*.83],[-21+g,f+3,-18*v,p*.78],[-22+g,f+6,-14*v,.21]];f0(h,d===0?i:n,m);let x=[[34+g,f-4,30],[41+g,f-2,14],[41+g,f,1],[36+g,f,-14],[30+g,f,-22]];u(d===0||d===3?a:o,x,d===0?1.84:1.2),d<3&&u(r,[[31+g,f-10,24],[36+g,f-10,14],[36+g,f-11,1],[31+g,f-11,-12]],1.39)}f0(h,n,[[14,5,52,15],[1,18,39,18],[-13,27,31,16.7],[-24,37,22,15.4],[-31,53,11,13.6],[-30,65,6,11],[-29,71,8,3]]),f0(h,r,[[-28,44,22,4.5],[-32,54,19,7.8],[-32,64,14,6.3],[-30,68,12,.5]]),u(a,[[7,37,45],[-7,39,40],[-18,46,34],[-24,52,27],[-26,62,20]],1.4),u(l,[[1,39,32],[-13,46,27],[-18,56,25],[-20,62,16]],.89);for(let d=0;d<3;d++){let f=d*7.4;u(o,[[31,33-f,19],[37,28-f,28],[40,23-f,38],[42,14-f,51]],2.31)}return u(a,[[20,47,17],[24,47,30],[27,45,41],[25,40,52],[26,33,62],[28,22,73]],2.18),u(l,[[24,39,31],[29,39,41],[33,34,52],[36,25,62],[36,13,74]],.94),sr(h,r,[[21,-13,65,23.1,38.4,-.15],[21,-13,68,26.4,41.8,-.17],[22,-17,83,25,38,-.17],[21,-19,102,26,38,-.13]]),sr(h,a,[[21,-15,72,27,41,-.15],[21,-15,75.5,26.56,41,-.15]]),sr(h,n,[[21,-18,94,27,39,-.16],[21,-19,99,28,39,-.14],[18,-20,108,22,34,-.09]]),Ps(h),{g:h,side:t,grasp:w2(20,-17,86),local:V(),arm:null}}var Eu=class{constructor(t,e,i){this.hub=e,this.hands=[-1,1].map(n=>{let r=g4(e,n,i),o=Te(t);return sr(o,i.fabric,[[0,0,-31,18,23],[0,0,23,24,30],[0,0,48,30,34],[0,0,69,34,39],[0,0,87,36,42],[0,0,113,35,38],[0,0,156,42,44],[1,0,183,42,44],[1,0,201,46,51],[0,0,226,46,51],[0,0,361,49,55],[0,0,403,48,54],[0,0,442,53,55],[0,0,478,55,57],[0,0,550,57,58],[0,0,776,58,60],[0,0,1e3,59,62]],!0),sr(o,i.knit,[[0,0,89,38,43],[0,0,185,45,47]],!0),sr(o,i.signal,[[0,0,142,43,45.3],[0,0,151,44,46]],!0),sr(o,i.piping,[[0,0,158,44,46.2],[0,0,165,44,46.6]],!0),Ps(o),r.arm=o,r}),this.y=V(0,1,0),this.dir=V(),this.pose()}pose(){let t=this.hub;for(let{arm:e,side:i,g:n,grasp:r,local:o}of this.hands){o.copy(r),o.x*=i,o.add(n.position).applyQuaternion(n.parent.quaternion),o.applyQuaternion(t.quaternion).add(t.position);let a=this.dir.set(t.position.x+.264*i,.594,.091).sub(o);e.position.copy(o),e.scale.set(1,a.length(),1),e.quaternion.setFromUnitVectors(this.y,a.normalize())}}};de();Kt();var m0="#e6f2ff",gl="#98a8b8",Cu="#5dffe8",d0="#ffd246",p0="#ff4a27",Vo=(s,t,e,i,n,r,o=0)=>{s.fillStyle=t,s.beginPath(),s.roundRect(e,i,n,r,o),s.fill()};function Gn(s,t,e,i,n,r=m0,o="Barlow",a="center",l=!1){s.fillStyle=r,s.textAlign=a,s.font=(l?"italic 800 ":"700 ")+n+"px "+o,s.fillText(t,e,i)}var Ru=class{constructor(){this.tex=yi(1024,368,t=>this.g=t),this.tex.anisotropy=4,this.tex.minFilter=Ie,this.tex.generateMipmaps=!1,this.last=-1e3}tick(t,e,i,n){if(!n&&i>=this.last&&i-this.last<1/36)return;this.last=i;let r=this.g,o=ul(t.v);r.clearRect(0,0,1024,368),Vo(r,"#070c14",0,0,1024,368);let a=r.createRadialGradient(514,296,3,514,296,416);a.addColorStop(0,"#354b62"),a.addColorStop(.29,"#203039"),a.addColorStop(1,"#0a1117"),Vo(r,a,0,2,1024,363);let l=bu(t.v,t.gear),c=e.dir;for(let h=0;h<36;h++){let u=h/35,d=Rt*(1.16+.68*u),f=512+ft(d)*406,p=345+Z(d)*294,v=u<.64?Cu:u<.83?d0:p0;r.save(),r.translate(f,p),r.rotate(d+Rt*.5),Vo(r,l>u?v:"#334458",-9,-15,18,32,3),r.restore()}for(let h=0;h<9;h++){let u=Rt*(1.16+.68*h/8);Gn(r,h,512+ft(u)*356,357+Z(u)*271,25,h>6?p0:m0)}Gn(r,o,507,244,186,m0,"Barlow","center",!0),Gn(r,"KM / H",505,282,27,gl,"Outfit"),Gn(r,t.gear,709,217,98,d0,"Barlow","center",!0),Gn(r,"GEAR",709,249,22,gl,"Outfit"),Gn(r,t.boost?"BOOST":"CHARGE",297,171,23,t.boost?Cu:gl,"Outfit");for(let h=0;h<12;h++)Vo(r,t.charge*12>h?Cu:"#334655",234+h*11,188,8,19,2);Gn(r,Math.floor(t.charge*100)+"%",297,243,30),Gn(r,Vn(e.clock,!0),59,62,38),Gn(r,this.model,960,62,31,gl,"Outfit","right"),Gn(r,(c===1?"▲":"▼")+"   "+Math.round(t.p.y)+" M",41,349,21,gl,"Outfit","left"),Gn(r,t.brake?"BRAKE":t.slip>.3?"SLIP":"SPORT",965,349,28,t.brake?p0:t.slip>.3?d0:Cu,"Outfit","right"),Vo(r,"#243542",305,336,416,5,2),Vo(r,"#bddd49",305,336,416*lt((t.d+32)/6812),5,2),this.tex.needsUpdate=!0}};var Ds=-.344;function rr(s,t=.52,e=.12,i=.27){return new Hs({color:s,roughness:t,metalness:e,envMapIntensity:i,side:Ut})}function Go(s,t=3.4){let e=rr(s,.81,.09);return e.onBeforeCompile=i=>{Object.assign(i.uniforms,St),i.vertexShader=`varying vec3 localTex;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localTex=position;`),i.fragmentShader=`uniform sampler2D uNoise;varying vec3 localTex;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 uvL=vec2(localTex.x+localTex.z*.56,localTex.y+localTex.z);
   vec4 grain=texture2D(uNoise,uvL*${t.toFixed(2)});
   vec4 scuff=texture2D(uNoise,uvL*.39);
   diffuseColor.rgb*=(.54+grain.g*.45+grain.b*.31+scuff.r*.37);
  `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   normal=normalize(normal+vec3(grain.ba-.5,scuff.g-.5)*.16);
  `)},e.customProgramCacheKey=()=>String(t)+"suede",e}var or=(s,t,e,i,n,r,o)=>Ee(s,new bo(r,o,10,72),t,e,i,n),g0=(s,t,e,i,n,r,o=.012)=>ir(s,t,V(e,i,n),V(e,i,n+o),r,r,48);function v4(s,t,e,i,n,r){let{black:o,silver:a,metal:l,red:c}=t;g0(s,o,e,i,n,r),or(s,a,e,i,n+.015,r*.93,.0037),or(s,l,e,i,n+.013,r*.74,.007),or(s,c,e,i,n+.016,r*.84,.0011);for(let h=-3;h<4;h++){let u=h*r*.185,d=2*Math.sqrt(r*r*.52-u*u);He(s,l,e,i+u,n+.018,d,.005,.012,.0018).rotation.x=-.34}He(s,o,e,i,n+.02,.027,.013,.016,.003),He(s,a,e,i,n+.029,.025,.004,.003,.001)}function x4(s,t){let{leather:e,black:i,metal:n,silver:r,red:o,trim:a}=t,l=Te(s,Ds,.749,-.298);l.rotation.x=-.29;let c=.179;or(l,e,0,0,0,c,.02),or(l,i,0,0,.012,c-.014,.0024),or(l,a,0,0,.015,c-.012,9e-4);for(let d=0;d<84;d++){let f=d*kt/84,p=(v,g)=>V(Z(v)*(c-g),ft(v)*(c-g),.016);ir(l,a,p(f,.012),p(f+.036,.0092),81e-5,79e-5,3)}for(let d of[-1,1]){let f=d;He(l,i,f*.151,.009,0,.041,.114,.034,.017).rotation.z=-d*.08,si(l,e,[[f*.142,.029,.005],[f*.146,.069,.009],[f*.156,.087,.005]],.013),si(l,r,[[f*.044,.014,0],[f*.124,.005,.003],[f*.147,.011,0]],.004),He(l,n,f*.103,-.025,.006,.111,.059,.017,.015).rotation.z=-f*.168;for(let p=-1;p<=1;p++)He(l,i,f*.103,p*.012-.026,.016,.036,.009,.006,.002);He(l,o,f*.125,-.039,.017,.009,.02,.004,.002),si(l,n,[[f*.039,-.026,.001],[f*.028,-.105,.009],[f*.018,-.169,.006]],.019),si(l,r,[[f*.018,-.062,.018],[f*.009,-.09,.018],[f*.009,-.163,.015]],.002),He(l,n,f*.138,.011,-.067,.035,.159,.018,.005).rotation.z=-f*.12,He(l,r,f*.138,.077,-.059,.023,.003,.003,.001)}let h=Ee(l,new bo(c,.02055,14,14,.119),a);h.rotation.z=Rt*.5-.0595,He(l,e,0,-.009,.002,.16,.118,.047,.022),g0(l,i,0,-.009,.018,.049,.008),or(l,r,0,-.009,.027,.047,.0018);let u=t.badge=new li({transparent:!0,depthWrite:!1});return Ee(l,new Ge(.074,.02),u,0,-.01,.027),Ps(l),l}function y4(s,t,e){let{leather:i,black:n,metal:r,silver:o,red:a,trim:l}=t;He(s,i,0,.565,-.733,1.8,.496,.69,.103),He(s,n,0,.673,-.486,1.75,.094,.249,.047);let c=[],h=[],u=[];for(let f=0;f<=80;f++){let p=(f/40-1)*.879,v=Math.abs(p-Ds),g=1-rt(.185,.303,v),m=-.478+.049*g-.08*p*p+.049*p,x=.81+.12*g-.04*p*p;c.push([[p,.68,m-.01],[p,x-.029,m+.021],[p,x-.003,m],[p,x+.006,m-.063],[p,x-.007,m-.136],[p,.822,-.921],[p,.82,-1.12]]),h.push([p,x-.028,m+.023]),u.push([p,x-.012,m+.014])}Nx(s,i,c),si(s,r,h,.0048,1),si(s,l,u,.0014,1),He(s,n,Ds,.828,-.425,.411,.179,.082,.034),He(s,r,Ds,.825,-.381,.358,.142,.016,.009),He(s,n,Ds,.826,-.371,.353,.135,.015,.008),Ee(s,new Ge(.338,.122),new li({map:e.tex}),Ds,.826,-.362);for(let f=-8;f<9;f++)He(s,r,Ds+.018*f,.905,-.383,.013,.004,.012,.001);si(s,r,[[-.881,.693,-.342],[-.66,.695,-.332],[-.304,.693,-.326],[.31,.689,-.346],[.837,.709,-.412]],.029),si(s,o,[[-.881,.696,-.311],[-.66,.698,-.301],[-.304,.697,-.295],[.31,.693,-.315],[.837,.712,-.381]],.0031),si(s,a,[[-.87,.709,-.316],[-.66,.711,-.306],[-.304,.71,-.299],[.31,.706,-.319],[.837,.725,-.386]],.0019);for(let f of[-.7,-.021,.13,.672])v4(s,t,f,.755,-.38,.063);He(s,n,.055,.621,-.33,.275,.108,.113,.016);let d=yi(1024,228,(f,p,v)=>{f.fillStyle="#09191c",f.fillRect(0,0,p,v),f.textAlign="left",f.fillStyle="#fbffff",f.font="italic 800 116px Barlow",f.fillText("S A Q R",61,117),f.fillStyle="#d5ff31",f.fillText("G T",425,117),f.fillStyle="#93ffe1",f.font="600 36px Outfit",f.fillText("F A Y F A    /    S A U D I   A R A B I A",68,184),f.textAlign="center",f.font="700 89px Cairo",f.fillText("فيفاء",835,132)});Ee(s,new Ge(.246,.056),new li({map:d}),.055,.636,-.271);for(let f of[-.1,.21])g0(s,n,f,.603,-.302,.03,.05),or(s,o,f,.603,-.252,.028,.0028)}function _4(s,t,e,i){let{leather:n,black:r,metal:o,silver:a,red:l,trim:c}=t;for(let f of[-1,1]){let p=f,v=[[p*.825,.784,-1.08],[p*.797,.942,-.887],[p*.759,1.14,-.598],[p*.694,1.351,-.263],[p*.673,1.394,.124]];si(s,r,v,.041),si(s,n,v.map(([_,b,T])=>[_*.975,b+.004,T+.022]),.033),si(s,o,v.map(([_,b,T])=>[_*.952,b+.016,T+.004]),.021),si(s,r,[[p*.81,.8,-1.08],[p*.845,.835,-.109],[p*.86,.87,.37]],.053),He(s,n,p*.834,.543,-.262,.18,.562,1.42,.056),He(s,r,p*.83,.862,-.776,.129,.087,.235,.039).rotation.x=.52,ir(s,o,V(p*.813,.865,-.792),V(p*1.085,.942,-.722),.031,.022),He(s,e,p*1.087,.94,-.739,.295,.139,.195,.049).rotation.y=-p*.24,He(s,r,p*1.087,.94,-.669,.279,.12,.085,.038).rotation.y=-p*.24;let g=new Ge(.244,.091),m=g.getAttribute("uv");for(let _=0;_<4;_++){let b=m.getX(_),T=m.getY(_);m.setXY(_,(p<0?.993:.428)-b*.391,.23+T*.58)}let x=new Pe({uniforms:{rear:{value:i},drops:St.uDrops},vertexShader:"varying vec2 u;varying vec2 v;void main(){u=uv;v=vec2((uv.x-(uv.x<.5?.2325:.7975))*.624,(uv.y-.52)*.157);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 u;varying vec2 v;
    uniform sampler2D rear;uniform sampler2D drops;
    void main(){
      vec4 film=texture2D(drops,v*1.73);
      vec2 q=max(abs(v)-vec2(.109,.033),0.);
      if(length(q)>.012)discard;
      vec3 color=texture2D(rear,u+.05*(film.rg-.5)).rgb;
      gl_FragColor=vec4(color*vec3(.59,.68,.74)*(1.-.65*film.a)+vec3(.024,.027,.035),1.);
    }`});Ee(s,g,x,p*1.087,.94,-.612).rotation.y=-p*.24}si(s,r,[[-.81,.854,-1.033],[0,.842,-1.123],[.81,.854,-1.033]],.027),si(s,r,[[-.694,1.382,-.321],[0,1.435,-.391],[.694,1.382,-.321]],.059),He(s,n,0,1.482,.038,1.426,.216,.814,.074);let h=Te(s,.034,1.295,-.468);h.rotation.y=-.27,He(s,r,.03,1.399,-.505,.037,.185,.05,.011).rotation.x=-.205,He(h,r,0,0,0,.309,.094,.047,.01),He(h,o,0,0,.021,.296,.082,.014,.007),He(h,r,0,-.044,.011,.065,.024,.035,.006);let u=new Ge(.285,.071),d=u.getAttribute("uv");for(let f=0;f<4;f++)d.setXY(f,.869-.738*d.getX(f),.13+.738*d.getY(f));Ee(h,u,new li({map:i,color:12700631}),0,0,.03),Ps(h)}var Iu=class{constructor(t,e,i){this.scene=t,this.r=i,this.cluster=new Ru,this.rt=new pi(640,160,{type:i.extensions.has("EXT_color_buffer_float")?Ni:ci}),this.rt.texture.name="Interior rear view",this.mirrorCam=new di(27,4,.25,6360);let n=this.g=Te(t),r={leather:Go(2500910,2.4),metal:rr(3685186,.35,.71),black:rr(724242),silver:rr(10329764,.19,.72,.65),red:rr(10363668,.43,.2),trim:rr(14704947,.28,.26,.17),glass:hi(rr(7439764,.16,.72,.6),"windscreen")};this.materials=r,this.bonnets=new Map,this.wipers=new Au(n,Ds,r),this.steer=x4(n,r),y4(n,r,this.cluster),_4(n,r,e.paint,this.rt.texture),this.driver=new Eu(n,this.steer,{fabric:Go(3685443,8.86),knit:Go(2238512,12.7),hide:rr(1382685,.48,.14,.23),grip:Go(566e4,9.6),signal:Go(15552546,12.53),piping:Go(14738399,7.85)}),Ps(n),n.traverse(o=>{o.isMesh&&(o.layers.set(1),o.castShadow=!1,o.receiveShadow=!0)}),this.select(e),n.visible=!1,this.lastDraw=-1e3}select(t){if(this.model!==t.model){this.model=t.model;let e=t.model,i=xu(e);if(this.hood&&this.g.remove(this.hood),!this.bonnets.has(e)){let n=new un,r=new No(e),o=Te();n.patch("paint",r.rows.filter(a=>a<-.948).map(a=>{let l=r.d(a);return re(48,c=>r.deck(Z((c-.5)*Rt),a,l))}),!0),jd(n,r);for(let a of Is(o,n.build(),{...i,paint:t.paint}))a.layers.set(1);this.bonnets.set(e,o)}this.hood=this.bonnets.get(e),this.g.add(this.hood),this.materials.badge.map=i.brand.map,this.materials.badge.needsUpdate=!0,this.cluster.model=mu[e].toUpperCase(),this.cluster.last=-1e4}this.materials.trim.color.copy(t.paint.color).multiplyScalar(.62)}pose(t,e,i,n,r,o,a,l){let c=e.you,h=this.g;h.visible=!0,h.position.copy(i.g.position),h.quaternion.copy(i.g.quaternion),h.rotateX(c.nod*.58),h.rotateZ(c.lean*.69);let u=lt(.32*c.angle-l*.59,-.198,.198),d=V(Ds-c.lean*.41,1.174+r*.62,.176+.39*c.nod);t.position.copy(d.applyQuaternion(h.quaternion)).add(h.position),t.quaternion.copy(h.quaternion),t.rotateY(u),t.rotateX(-.092-c.nod*.56),t.rotateZ(-c.lean*.42),St.uSeat.value=1;let f=.092+c.nod*.56;St.uSeatLook.value.set(ft(f),Z(f),-u),St.uGlassOrigin.value.set(-c.lean*.41,r*.62,.39*c.nod),St.uGlassRay.value.setFromMatrix4(new ue().makeRotationFromQuaternion(h.quaternion.clone().invert().multiply(t.quaternion))),t.fov=(o?90:68.5)+rt(26,61,c.v)*2.7+a*3.8,this.steer.rotation.order="XYZ",this.steer.rotation.z=lt(-.755*c.steer+c.slip*c.angle*.82,-.768,.768),this.driver.pose(),this.cluster.tick(c,e,n,n!==this.lastDraw&&Math.abs(n-this.lastDraw)>.24)}renderBehind(t,e,i,n){if(!this.g.visible||n&&Math.abs(i-this.lastDraw)<.052)return;let r=this.r,o=this.mirrorCam,a=r.shadowMap.autoUpdate,l=r.getRenderTarget(),c=St.uMirrorActive.value,h=e.position.clone();this.lastDraw=i,o.position.set(0,1.235,1.26).applyQuaternion(t.g.quaternion).add(t.g.position),o.quaternion.copy(t.g.quaternion),o.rotateY(Rt),o.rotateX(-.049),r.shadowMap.autoUpdate=!1,St.uMirrorActive.value=0,e.position.copy(o.position);try{r.setRenderTarget(this.rt),r.render(this.scene,o)}finally{r.setRenderTarget(l),e.position.copy(h),r.shadowMap.autoUpdate=a,St.uMirrorActive.value=c}}};Kt();function v0(s,t,e=!1){let i=s.you,n=i.p.yaw+i.angle,r=1e3;for(let o of e?[-.98,-1.48,-1.91]:[2.65,1.9,.94]){let a=e?0:1.63*t,l=i.p.x+ft(n)*a-Z(n)*o,c=i.p.z+Z(n)*a+ft(n)*o,h=Ri(i.d-o,0,i.dir);r=pt(r,Dr-W((l-h.x)*h.rx+(c-h.z)*h.rz));for(let u of s.cars){if(u===i||W(u.d-i.d)>8)continue;let d=u.p.yaw+u.angle,f=l-u.p.x,p=c-u.p.z,v=W(ft(d)*f+Z(d)*p)-1.09,g=W(ft(d)*p-Z(d)*f)-2.46;r=pt(r,nt(v,g))}}return r}function b4(s,t=1,e=-1){let i=t||1,n=v0(s,i),r=v0(s,-i);n<.28&&r>n+.26&&(i=-i,n=r),n<.16&&(e=s.clock+.48),e-s.clock>.5&&(e=-1);let o=s.clock<e,a=o?v0(s,i,!0):n;return{side:i,hood:o,gap:a,holdUntil:e}}function S2(s,t,e,i,n,r,o){let a=t.you,l=s.userData,c=b4(t,i,l.mountRace===t?l.holdUntil:-1);l.mountRace=t,l.holdUntil=c.holdUntil;let{side:h,hood:u}=c,d=.434+.026*lt(a.v/57)+n*.16,f=u?V(0,1.224,-.98):V(h*1.63,d,2.64);s.position.copy(f.applyQuaternion(e)).add(V(a.p.x,a.p.y,a.p.z));let p=V(u?0:h*(r?.01:-.042),u?-.083:-.028,-1).applyQuaternion(e);return s.up.set(0,1,0).applyQuaternion(e),s.lookAt(p.add(s.position)),s.up.set(0,1,0),s.fov=r?94:67+3*lt(a.v/57)+o*5,h}de();Kt();de();Kt();function M2(s,t){let e=Zt(75613),i=new qe,n=new Float32Array(3900*3),r=new Float32Array(3900*4);for(let l=0;l<3900;l++)n.set([e()*34,e()*15,e()*34],l*3),r.set([e(),e(),e(),e()],l*4);i.setAttribute("position",new Fe(n,3)),i.setAttribute("traits",new Fe(r,4));let o=new Pe({uniforms:t,transparent:!0,depthTest:!0,depthWrite:!1,blending:kn,vertexShader:`
   uniform float uNight;
   uniform float uClock;
   uniform vec3 uSun;
   uniform vec3 uSunlight;
   uniform float uDusk;
   uniform float uRain;
   uniform float uScreenHeight;
   ${cn}
   attribute vec4 traits;
   varying vec4 vColor;
   void main(){
     vec3 space=vec3(34.,15.,34.);
     float t=uClock*(.64+traits.y*.67);
     vec3 wind=vec3(t*.86+.36*sin(t+traits.z*23.),-t*(.037+.15*traits.z)+.29*sin(t*.73+traits.x*27.),.21*t+.3*cos(t*1.42+traits.w*22.));
     vec3 delta=mod(position+wind-cameraPosition+space*.5,space)-space*.5;
     vec3 w=delta+cameraPosition;
     float d=length(delta);
     float falloff=(1.-smoothstep(7.,16.,d))*(1.-smoothstep(4.2,7.3,abs(delta.y)))*smoothstep(.45,1.65,d);
     float glint=pow(max(0.,dot(normalize(delta),uSun)),5.);
     float sparkle=.5+.5*sin(t*2.3+traits.y*64.);
     float alpha=(.085+.19*traits.z+.19*glint)*falloff*pow(traits.w,1.5)*(.52+.77*sparkle);
     vec3 radiance=vec3(.54,.68,.82)+uSunlight*(.32+glint*3.1)*(1.-.75*uRain);
     radiance*=1.-.748*uNight;
     radiance+=led*mainBeams(w)*beamsPower()*12.;
     vColor=vec4(radiance,alpha*(1.-.66*uDusk));
     vec4 eye=viewMatrix*vec4(w,1.);
     gl_Position=projectionMatrix*eye;
     float diameter=(.004+.017*traits.x)*uScreenHeight*projectionMatrix[1][1];
     gl_PointSize=clamp(.94+diameter/max(1.,d),1.05,17.);
   }`,fragmentShader:`
   varying vec4 vColor;
   void main(){
     vec2 off=gl_PointCoord-.5;
     float r=dot(off,off);
     gl_FragColor=vec4(vColor.rgb,vColor.a*(exp(-r*23.)+.07*exp(-r*6.)));
   }`}),a=new ga(i,o);a.frustumCulled=!1,a.renderOrder=9,a.layers.set(1),s.add(a)}de();Kt();var Pu=896,x0=448,y0=560,Du=class{constructor(t){this.U=t,this.r=Zt(26014),this.bytes=new Uint8Array(Pu*x0*4);let e=new bn(this.bytes,Pu,x0);e.minFilter=Ie,e.magFilter=Ie,e.needsUpdate=!0,this.texture=e,e.name="Fresh windscreen impacts",t.uSpatter.value=e,this.reset()}reset(){this.drops=[],this.latest=null,this.pending=0,this.shown=!1,this.sweep=-1,this.amount=0,this.cooldown=.36,this.triggered=!1,this.bytes.fill(0),this.texture.needsUpdate=!0}startSweep(){return this.sweep>=0?!1:(this.sweep=0,this.cooldown=3.3-1.66*this.U.uShower.value,this.amount=0,this.triggered=!0,!0)}sweepGlass(t){this.cooldown=nt(0,this.cooldown-t);let e=0;for(let r of this.drops)r.y>-.278&&r.x>-.36&&r.x<.84&&r.age<1.1&&(e+=.37+r.size*r.size*.19);if(this.amount=lt(this.amount+(e-17)*t,0,65),this.amount>=18&&this.sweep<0&&this.cooldown<=0&&e>16&&this.U.uSeat.value>.5&&this.startSweep(),this.sweep<0)return;let i=this.sweep,n=pt(Oo,i+t);this.sweep=n>=Oo?-1:n,this.drops=this.drops.filter(r=>!b2(r.x,r.y,i,n,.009+r.size/y0))}hit(t,e,i){let n=this.r;this.drops.push({x:t,y:e,size:i,age:0,life:.43+1.02*n(),offset:n()*7,dy:0,dx:(n()-.5)*.13})}paint(t){let e=(t.x+.5)*y0,i=(t.y+.4)*y0,n=t.size,r=t.age/t.life,o=1-rt(.39,1,r),a=1+W(t.dy)*.57,l=nt(0,wt(e-n)),c=pt(Pu-1,wt(e+n)),h=nt(0,wt(i-n*a)),u=pt(x0-1,wt(i+n*a));for(let d=h;d<=u;d++)for(let f=l;f<=c;f++){let p=(d-i)/(n*a),v=(f-e)/n,g=v*v+p*p;if(g>1)continue;let m=(d*Pu+f)*4,x=(1-rt(.58,1,g))*o;this.bytes[m+2]>x*255||(this.bytes[m]=127+v*118,this.bytes[m+1]=127+p*118,this.bytes[m+2]=255*x,this.bytes[m+3]=255*g*x)}}advance(t,e){let i=t.you,n=this.r;if(this.latest!==null&&W(i.d-this.latest)>9&&this.reset(),this.latest=i.d,this.sweepGlass(e),this.pending+=e,this.pending<1/48)return;e=pt(.1,this.pending),this.pending=0;let r=rt(11,51,i.v),o=this.drops.length,a=this.U.uShower.value;if(a>.001&&this.U.uSeat.value>.5){let l=wt(e*(129+r*151)*a+n());for(;l-- >0&&this.drops.length<430;){let c=n()*1.57-.48,h=n()*.72-.345,u=1.07+n()**3*3.32;this.hit(c,h,u),u>3.3&&this.hit(c+.011,h+.013,u*.43)}}for(let l of t.cars){let c=l.d-i.d,h=l.x-i.x;if(c<2.7||c>25||W(h)>3.74||l.v<11||i.v<10)continue;let d=(1-rt(.81,3.81,W(h)))*(1-rt(6,24,c))*r*(.21+1.66*l.water),f=wt(e*d*73+n());for(;f-- >0&&this.drops.length<410;){let p=.25+h*.137+(n()-.5)*1.25,v=(n()+n()-.95)*.37,g=1.02+n()**2*3.67;if(this.hit(p,v,g),g>2.7)for(let m=0;m<4;m++)this.hit(p+(n()-.5)*.067,v+(n()-.5)*.052,1.06+n()*1.23)}}if(!(!o&&!this.drops.length&&!this.shown)&&(this.drops=this.drops.filter(l=>{if(l.age+=e,l.age>l.life||l.y>.407||l.y<-.403)return!1;let c=rt(.09,.67,l.age)*rt(1.2,3.3,l.size);return l.dy+=e*((r*.54-.129)*c-l.dy)*4.7,l.y+=e*l.dy,l.x+=e*(l.dx+.065*Z(l.age*23+l.offset)-.021*i.turn)*c*.49,!0}),!(this.U.uSeat.value<.5))){this.shown=!!this.drops.length,this.bytes.fill(0);for(let l of this.drops)this.paint(l);this.texture.needsUpdate=!0}}};de();Kt();de();Kt();de();Kt();var w4=`
attribute vec4 footprint;
attribute vec4 rightEdge;
attribute vec4 behind;
attribute vec4 roadUp;
attribute vec4 initial;
attribute vec3 scatter;
uniform float uClock;
uniform float uRain;
uniform float uDusk;
uniform float uNight;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform float uScreenHeight;
varying vec2 vUv;
varying vec4 vTint;
`+cn+`
void main(){
 float wet=footprint.w;
 float v=behind.w;
 float side=rightEdge.w;
 float id=roadUp.w;
 vec3 root=footprint.xyz;
 vec3 away=root-cameraPosition;
 if(dot(away,away)>1156.||scatter.z>.21+.79*wet){
   gl_Position=vec4(0.,0.,-4.,1.);return;
 }
 float rate=(8.1+7.3*v)/(.76+.53*scatter.y);
 float cycle=uClock*rate+scatter.x+id;
 float phase=fract(cycle);
 float pulse=fract(17.13*initial.w+.739*floor(cycle));
 float t=phase*(.29+.42*initial.x+.58*scatter.y);
 float span=(.065+.54*wet)*(.58+.49*v);
 float x=side*(.118+.11*initial.w+(.18+1.193*span)*(.24+.95*initial.y+.48*pulse)*t);
 float z=.033+.154*initial.x+t*(.385+.89*v)*(.39+.87*initial.z);
 float h=.008+.029*initial.w+t*span*side*(.159+initial.x*.64+pulse*.32)-t*t*(.031+.19*span);
 vec3 point=root+rightEdge.xyz*x+behind.xyz*z+roadUp.xyz*h;
 vec4 eye=viewMatrix*vec4(point,1.);
 vec3 axis=normalize(rightEdge.xyz*x+behind.xyz*z+roadUp.xyz*(h-.118*t*t));
 vec3 tilt=mat3(viewMatrix)*axis;
 vec2 unit=normalize(tilt.xy-tilt.z*eye.xy/eye.z+vec2(1.e-4));
 vec2 px=vec2(unit.y,-unit.x);
 float diameter=.00051+.00271*initial.z*initial.w+.00074*wet;
 float radius=max(min(.0047,(-eye.z)*.81/uScreenHeight),diameter);
 float lengthScale=1.+(1.3+2.65*initial.x)*abs(dot(tilt,vec3(unit,0.)));
 eye.xy+=radius*(px*position.x+unit*position.y*lengthScale);
 gl_Position=projectionMatrix*eye;
 float sun=pow(max(0.,dot(normalize(away),uSun)),9.);
 vec3 glow=vec3(.31,.41,.52)*(1.-uDusk*.83)+uSunlight*(.12+sun*1.87)*(1.-uRain*.71);
 if(uDusk>.09)glow+=mainBeams(point)*beamsPower()*led*.31;
 float sparkle=.29+1.74*pulse*pulse;
 float alpha=(1.-smoothstep(.43,1.,phase))*smoothstep(0.,.081,phase)*smoothstep(.002,.019,h);
 alpha*=v*(.26+.58*wet)*(.39+.74*initial.w)*smoothstep(.235,.77,-eye.z);
 alpha*=1.-smoothstep(17.,34.,-eye.z);
 vTint=vec4(glow*sparkle,alpha);
 vUv=position.xy;
}
`,S4=`
 varying vec2 vUv;
 varying vec4 vTint;
 void main(){
   float r2=dot(vUv,vUv);
   float alpha=1.-smoothstep(.05,.99,r2);
   gl_FragColor=vec4(vTint.rgb,vTint.a*alpha);
 }
`;function T2(s,t,e){let i=new rn,n=242,r=Zt(70991),o=new Float32Array(n*4*3),a=new Float32Array(n*4*4),l=new Float32Array(n*4*3),c=[];for(let d=0;d<n;d++){let f=4*d,p=[r(),r(),r(),r()],v=[r(),r(),r()];for(let g=0;g<4;g++)a.set(p,(f+g)*4),l.set(v,(f+g)*3),o.set([g%2?1:-1,g>1?1:-1,0],(f+g)*3);c.push(f,f+1,f+2,f+1,f+3,f+2)}i.setIndex(c),i.setAttribute("position",new Fe(o,3)),i.setAttribute("initial",new Fe(a,4)),i.setAttribute("scatter",new Fe(l,3));for(let d of["footprint","roadUp","rightEdge","behind"])i.setAttribute(d,e.getAttribute(d));let h=new Pe({vertexShader:w4,fragmentShader:S4,uniforms:t,transparent:!0,depthWrite:!1}),u=new Ye(i,h);return u.frustumCulled=!1,u.renderOrder=6,s.add(u),i}var M4=`
uniform float uClock;
uniform sampler2D uNoise;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform float uRain;
uniform float uDusk;
attribute vec4 footprint;
attribute vec4 rightEdge;
attribute vec4 behind;
attribute vec4 roadUp;
varying vec2 vUv;
varying vec2 vFlow;
varying vec4 vTint;
varying float cover;
void main(){
 float h=uv.x,l=uv.y;
 float wet=footprint.w;
 float id=roadUp.w;
 float speed=behind.w;
 float spread=rightEdge.w;
 vUv=uv;
 float tt=uClock*(.67+speed*.95);
 vec2 st=vec2(h*.184-tt,l*.243+id+sin(h*3.-tt)*.022);
 vFlow=st;
 vec3 jitter=texture2D(uNoise,st).rgb-.5;
 float width=spread*(.136+h*(.139+l*.59)*(.42+wet)+jitter.y*.17*h);
 float tail=.096+h*(.765+.73*speed)*(.71+.5*wet)*(1.11-.38*l);
 float lip=(.173+.38*l+.295*wet+.136*jitter.y+.19*jitter.x+.048*jitter.z);
 float lift=.016+lip*h*(1.-.71*h)*(.34+.43*speed)*spread;
 vec3 w=footprint.xyz+behind.xyz*tail+rightEdge.xyz*width+roadUp.xyz*lift;
 vec3 V=normalize(w-cameraPosition);
 float glint=pow(max(dot(uSun,V),0.),8.);
 vec3 tint=vec3(.48,.62,.75)*(1.-.64*uDusk)+uSunlight*(.15+glint*1.3)*(1.-.61*uRain);
 float fade=(.108+.371*wet)*speed*spread*spread;
 vTint=vec4(tint,fade);
 cover=1.-smoothstep(42.,66.,length(w-cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}
`,T4=`
uniform sampler2D uNoise;
varying vec2 vUv;
varying vec2 vFlow;
varying vec4 vTint;
varying float cover;
void main(){
 vec4 f=texture2D(uNoise,vFlow);
 vec4 k=texture2D(uNoise,vFlow*vec2(.6,3.5));
 float h=vUv.x,l=vUv.y;
 float strand=(.1+smoothstep(.26,.72,f.r*.44+k.g*.56))*(.32+.81*f.b);
 float splash=smoothstep(.57,.82,f.g*.53+k.b*.47);
 float breakup=mix(strand,splash,smoothstep(.05,.78,h));
 breakup*=smoothstep(.31,.59,f.a*.65+k.r*.35);
 float fan=smoothstep(0.,.094,h)*(1.-smoothstep(.075,.81,h));
 float mask=fan*smoothstep(0.,.27,l)*(1.-smoothstep(.56,1.,l));
 gl_FragColor=vec4(vTint.rgb*(.73+.69*splash),min(.93,vTint.a*mask*breakup*cover*1.27));
}
`,Lu=class{constructor(t){let e=this.geo=new rn,i=new Ge(1,1,28,13);e.setIndex(i.index),e.setAttribute("position",i.attributes.position),e.setAttribute("uv",i.attributes.uv),this.attr=["footprint","rightEdge","behind","roadUp"].map(o=>{let a=new Zi(new Float32Array(192),4).setUsage(jn);return e.setAttribute(o,a),a});let n=new Pe({vertexShader:M4,fragmentShader:T4,uniforms:St,side:Ut,transparent:!0,depthWrite:!1});n.forceSinglePass=!0;let r=new Ye(e,n);r.renderOrder=5,r.frustumCulled=!1,t.add(r),this.mist=T2(t,St,e),this.reset()}reset(){this.mist.instanceCount=this.geo.instanceCount=0}advance(t,e){let i=0,n=t.clock||0,[r,o,a,l]=this.attr;for(let c of t.cars){if(c.v<2||!c.patches||W(c.d-t.you.d)>(e?32:65))continue;let h=rt(1.6,28,c.v);for(let u of c.patches){let d=Ht(u.s,u.x),f=c.angle+(u.i?0:c.steer*.115),p=Z(f),v=ft(f),g=V(d.rx,d.bank,d.rz),m=V(d.rz,d.grade,-d.rx),x=V().crossVectors(g,m).normalize(),_=m.clone().multiplyScalar(-v*c.dir).addScaledVector(g,-p*c.dir),b=g.multiplyScalar(v*c.dir).addScaledVector(m,-p*c.dir);for(let T of e?[u.side]:[u.side,-u.side]){let y=T===u.side?1:.67;r.setXYZW(i,d.x,d.y,d.z,lt(u.water+.15*c.slip)),o.setXYZW(i,b.x*T,b.y*T,b.z*T,y),a.setXYZW(i,_.x,_.y,_.z,h),l.setXYZW(i,x.x,x.y,x.z,u.side*.127+u.i*.473+T*.123+c.id*.046),i++}}}this.geo.instanceCount=i,this.mist.instanceCount=e?0:i;for(let c of this.attr)c.needsUpdate=!0}};var _0=class{constructor(){this.width=160,this.height=1536,this.data=new Uint8Array(2*this.width*this.height),this.texture=Ed(this.data,this.width,this.height,!1),this.texture.format=za,St.uPrints={value:this.texture},St.uCentreS={value:0},this.reset()}reset(){this.data.fill(0),this.texture.needsUpdate=!0,this.visits=new Map,this.prev=null,this.fade=0,St.uCentreS.value=-500}advance(t,e){let i=ln(e.d,e.dir);if(this.prev!==null&&W(i-this.prev)>9&&this.reset(),St.uCentreS.value=this.prev=i,this.fade+=t,this.fade>.04){let n=.985**(this.fade*60),r=.922**(this.fade*60);for(let o=0;o<this.data.length;o+=2)this.data[o]*=n,this.data[o+1]*=r;this.fade=0}this.texture.needsUpdate=!0}stamp(t,e){let i=e.id*4+(t.side+1)+t.i,n=this.visits.get(i),r=(t.x+8)*10-.5,o=t.s*6-.5;if(this.visits.set(i,{x:r,s:o}),!n||e.v<1||W(o-n.s)>40)return;let a=Math.ceil(nt(W(r-n.x),W(o-n.s))*1.36),l=132+90*e.slip+22*t.water;for(let c=1;c<=a;c++){let h=it(n.x,r,c/a),u=Math.round(it(n.s,o,c/a)),d=u%1536*320;for(let f=wt(h)-3;f<=wt(h)+4;f++){let p=W(f-h),v=d+2*f;this.data[v]=nt(this.data[v],l*(1-rt(.85,1.78,p))),this.data[v+1]=nt(this.data[v+1],(53+t.water*201)*(1-rt(.07,1.12,W(p-2.1))))}}}},A4=`
 attribute vec4 origin;
 attribute vec4 motion;
 attribute vec4 seed;
 uniform vec3 uSun;
 uniform float uDusk;
 uniform float uRain;
 uniform float uNight;
 ${cn}
 varying vec2 vUv;
 varying vec4 vShade;
 varying vec3 vRand;
 void main(){
   vec4 eye=viewMatrix*vec4(origin.xyz,1.);
   vec3 dir=normalize(origin.xyz-cameraPosition);
   vec3 speed=(viewMatrix*vec4(motion.xyz,0.)).xyz;
   vec2 dV=speed.xy-speed.z*(eye.xy/eye.z);
   vec2 head=(length(dV)>.001)?normalize(dV):vec2(0.,1.);
   float edge=pow(max(0.,dot(dir,uSun)),7.);
   float fleck=step(.0,origin.w);
   float radius=abs(origin.w);
   vec2 corner=position.xy;
   vec2 sheet=head*corner.y*(radius+min(.068,length(dV)*(.00031+.000715*seed.y))*fleck);
   sheet+=vec2(head.y,-head.x)*corner.x*radius;
   eye.xy+=sheet;
   float backlight=(.1+.9*edge)*(1.-uRain*.74);
   float nearFade=smoothstep(.24,1.19,-eye.z);
   vec3 color=mix(vec3(.48,.6,.71),vec3(1.26,1.13,.94),backlight);
   color*=1.-uDusk*.66;
   if(uDusk>.09)color+=led*mainBeams(origin.xyz)*beamsPower()*.51;
   color*=.92+fleck*(.37+1.82*seed.x+edge);
   color+=vec3(1.,.082,.019)*seed.w;
   vShade=vec4(color,motion.w*nearFade);
   vUv=corner;vRand=vec3(seed.xy,fleck);
   gl_Position=projectionMatrix*eye;
 }
`,E4=`
 uniform sampler2D uNoise;
 varying vec2 vUv;varying vec4 vShade;varying vec3 vRand;
 void main(){
  float r=dot(vUv,vUv);
  if(r>=1.)discard;
  float alpha=vShade.a;
  if(vRand.z>.5){
    alpha*=(1.-smoothstep(.06,1.,r));
  }else{
    vec4 f=texture2D(uNoise,vUv*.187+vRand.xy);
    alpha*=max(0.,1.-r)*max(0.,1.-r)*(0.17+.92*f.r+.86*f.a-.193*f.b);
  }
  gl_FragColor=vec4(vShade.rgb,min(1.,alpha));
 }
`,Uu=class{constructor(t){this.jets=new Lu(t),this.capacity=7800,this.random=Zt(34744),this.prints=new _0;let e=new Ge(2,2),i=this.geo=new rn;i.setIndex(e.index),i.setAttribute("position",e.attributes.position);let n=a=>{let l=new Zi(new Float32Array(this.capacity*4),4);return l.setUsage(jn),i.setAttribute(a,l),l};this.origin=n("origin"),this.motion=n("motion"),this.seed=n("seed");let r=new Pe({uniforms:St,vertexShader:A4,fragmentShader:E4,depthWrite:!1,transparent:!0}),o=new Ye(i,r);o.frustumCulled=!1,o.renderOrder=6,t.add(o),this.pool=Array.from({length:this.capacity},()=>({p:V(),v:V(),normal:V()})),this.reset()}reset(){this.jets.reset(),this.prints.reset(),this.count=this.geo.instanceCount=0,this.previous=null}emit(t,e,i,n){if(!e||(this.prints.stamp(e,t),t.v<1.65))return;let r=this.random,o=e.water,a=t.v,l=t.slip||0,c=rt(1.6,28,a),h=(e.i?1:.47)*c*n,u=(226+a*6.4+o*1184+356*l)*h,d=(83+o*154+l*68)*h,f=Ht(e.s,e.x),p=V(f.rx,f.bank,f.rz),v=V(f.rz,f.grade,-f.rx),g=V().crossVectors(p,v).normalize(),m=ft(t.angle),x=Z(t.angle),_=v.clone().multiplyScalar(m).addScaledVector(p,x).multiplyScalar(t.dir),b=p.clone().multiplyScalar(m).addScaledVector(v,-x).multiplyScalar(t.dir),T=v.multiplyScalar(t.dir*a).addScaledVector(p,t.dir*(t.vx||0));for(let y=0;y<2;y++){let M=wt(i*(y?d:u)+r());for(let A=0;A<M&&this.count<this.capacity;A++){let S=this.pool[this.count++],w=r(),E=r(),C=r(),R=2*r()-1,P=e.side*(.5+E*2.2)*(1+o*1.72+l*.69),D=y?.36+r()*(.98+o*1.36):.55+C*(2.1+2.61*o+l*1.4),U=w*i;S.p.set(f.x,f.y,f.z).addScaledVector(T,-U).addScaledVector(_,-.08-r()*.22).addScaledVector(b,.316*(r()-.5)).addScaledVector(g,.03+E*.057),S.v.copy(T).addScaledVector(_,-a*(.2+.83*r())).addScaledVector(b,P*(r()>.17?1:-.48)+R*.72).addScaledVector(g,D*(.48+c*.52)),S.normal.copy(g),S.ground=g.dot(S.p)-.038-E*.059,S.drag=y?3.9+r()*2.9:.46+r()*1.6,S.t=-U,S.life=y?.29+r()*.31:.104+r()*.233,S.mist=y,S.scale=y?.064+r()*.139:.0014+r()**2*.0056+o*.0023,S.alpha=y?(.057+o*.104+l*.051)*(.58+c*.42):.18+r()*.56,S.a=r(),S.b=r(),S.tail=e.i*(t.brake?.35:.083)}}}advance(t,e,i){let n=t.you;if(e<=0)return;this.previous!==null&&W(this.previous-n.d)>9&&this.reset(),this.previous=n.d,this.prints.advance(e,n),this.jets.advance(t,i);for(let o of t.cars){if(W(o.d-n.d)>(i?47:93)||!o.patches)continue;let a=(i?.68:1)*(o===n?1:.78-.49*rt(8,65,W(o.d-n.d)));for(let l of o.patches)this.emit(o,l,e,a)}let r=0;for(let o=0;o<this.count;o++){let a=this.pool[o],l=a.t<0?-a.t:e;if(a.t=nt(0,a.t)+l,a.t>=a.life||(a.v.y-=(a.mist?.42:10.7)*l,a.v.multiplyScalar(Jn(-a.drag*l)),a.p.addScaledVector(a.v,l),!a.mist&&a.p.dot(a.normal)<a.ground))continue;let c=a.t/a.life,h=(1-rt(.09,1,c))*(a.mist?rt(0,.17,c):1),u=a.mist?-a.scale*(.81+3.4*c):a.scale;this.origin.setXYZW(r,a.p.x,a.p.y,a.p.z,u),this.motion.setXYZW(r,a.v.x,a.v.y,a.v.z,a.alpha*h),this.seed.setXYZW(r,a.a,a.b,c,a.tail*(1-c)**3),this.pool[o]=this.pool[r],this.pool[r]=a,r++}this.count=this.geo.instanceCount=r;for(let o of[this.origin,this.motion,this.seed])o.clearUpdateRanges(),r&&(o.addUpdateRange(0,r*4),o.needsUpdate=!0)}};var ku=class{constructor(t){let e=this.r=Zt(703);this.glass=new Du(St),this.spray=new Uu(t),M2(t,St);let i=new li({color:tt(16755764).multiplyScalar(4)});this.sparks=Array.from({length:46},()=>{let n=zm(t,i,0,0,0,.025,.025,.24,!1);return n.visible=!1,n.v=V(),n.age=0,n})}reset(){this.spray.reset(),this.glass.reset();for(let t of this.sparks)t.visible=!1}hit(t,e){for(let i of this.sparks){i.visible=!0,i.age=.14+this.r()*.38;let n=t.p;i.position.set(n.x+n.rx*e,n.y+.4,n.z+n.rz*e);let r=this.r()*9;i.v.set(-n.rz*12-r*n.rx*e,this.r()*5,-r*n.rz*e+n.rx*12),i.lookAt(i.position.clone().add(i.v))}}drive(t,e,i=!1){this.spray.advance(t,e,i),this.glass.advance(t,e);for(let n of this.sparks)n.visible&&(n.age-=e,n.v.y-=e*13,n.position.addScaledVector(n.v,e),n.visible=n.age>0)}};de();var Nu=class extends ai{seal(t,e){super.updateMatrixWorld(!0),this.fixed=!0;let i=this.entries=[],n=[],r=[],o=new Gs,a=new ue,l=this.children;this.traverse(c=>{if(!c.isMesh||!c.frustumCulled||c.children.length||c.material.isShaderMaterial)return;let h=c.geometry;if(!h?.attributes.position||(h.index?.count||h.attributes.position.count)*(c.isInstancedMesh?c.count:1)<720)return;let d=c.isInstancedMesh?c:h;d.boundingBox||d.computeBoundingBox();let f=d.boundingBox.clone().applyMatrix4(c.matrixWorld);f.isEmpty()||(f.expandByScalar(2.5),i.push({o:c,box:f}))}),t.onBeforeRender=(c,h,u)=>{o.setFromProjectionMatrix(a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));let d=c.shadowMap,f=d.enabled&&(d.autoUpdate||d.needsUpdate);f&&e.shadow.updateMatrices(e);let p=f&&e.shadow.getFrustum();this.view&&(this.children=this.view.children);let v=this.view?.entries||i;for(let g=0;g<v.length;g++){let{o:m,box:x}=v[g];if(!(!m.visible||!m.parent.visible||!m.layers.test(u.layers))){if(p&&m.castShadow){if(p.intersectsBox(x))continue;r.push(m),m.castShadow=!1}o.intersectsBox(x)||(n.push(m),m.visible=!1)}}},t.onAfterRender=()=>{this.children=l;for(let c=0;c<n.length;c++)n[c].visible=!0;for(let c=0;c<r.length;c++)r[c].castShadow=!0;n.length=r.length=0}}bindMobile(t){let e=new Map(t.map(o=>[o.o,o])),i=this.children.map(o=>({o,q:o.children.length?null:e.get(o)}));for(let o of this.entries)o.q=e.get(o.o);let n={entries:[],children:[]},r={entries:[],children:[]};return{update:()=>{n.children.length=r.children.length=0,n.entries.length=r.entries.length=0;for(let{o,q:a}of i)(!a||a.on)&&n.children.push(o),(!a||a.wet)&&r.children.push(o);for(let o of this.entries)(!o.q||o.q.on)&&n.entries.push(o),(!o.q||o.q.wet)&&r.entries.push(o);this.view=n},secondary:o=>{this.view=o?r:n},reset:()=>{this.view=null}}}updateMatrixWorld(t){this.fixed||super.updateMatrixWorld(t)}};Kt();var vl=[[37,1.37,7.68,0,.67,0,.288],[146,1.044,7.56,0,.641,0,.279],[90,1.135,8.63,0,.659,0,.248],[78,.568,2.497,-.89,.432,-1.354,.264],[19,.919,3.682,0,.646,1.864,.254],[128,5.74,5.867,0,.69,0,.382]],b0=([s,t,e,i,n,r,o])=>[s*Ss,t,e,i,n,r,o],zu=class{constructor(t){this.g=t,this.angle=0,this.spin=!1,this.zoom=1,this.pointers=new Map,this.pose=b0(vl[0]),this.to=this.pose.slice(),this.reveal=!0}cue(t){this.spin=!1,this.zoom=1,this.reveal=!1,this.angle=(this.angle+t+vl.length)%vl.length,this.to=b0(vl[this.angle]),this.g.ui.showroom()}free(){let t=this.angle;if(t>0){let e=this.to[0];this.angle=0,this.to=b0(vl[0]),this.to[0]=e,t<3&&(this.to[1]=this.pose[1])}(this.reveal||t)&&(this.reveal=!1,this.g.ui.showroom())}rotate(){this.free(),this.spin=!this.spin,this.g.ui.showroom()}down(t){this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY})}move(t){let e=this.pointers.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,n=t.clientY-e.y;if(!(i===0&&n===0)){if(this.spin&&(this.spin=!1,this.g.ui.showroom()),this.pointers.size>1){let r=[...this.pointers.values()].find(l=>l!==e),o=Math.hypot(e.x-r.x,e.y-r.y),a=Math.hypot(t.clientX-r.x,t.clientY-r.y);this.magnify(o/nt(10,a))}else{this.free();let r=this.g.display;this.to[0]+=i*6.2/nt(460,r.w),this.to[1]=lt(this.to[1]+n*7/r.h,.284,5.9)}e.x=t.clientX,e.y=t.clientY}}magnify(t){this.zoom=lt(this.zoom*t,.568,1.4),this.reveal=!1,this.g.ui.showroom()}place(t,e){let{car:i,keys:n,display:r}=this.g,o=this.to,a=+n.has("KeyD")-+n.has("KeyA"),l=+n.has("KeyW")-+n.has("KeyS");(a||l)&&(this.free(),this.to[0]+=a*1.71*e,this.to[1]=lt(this.to[1]+l*2.84*e,.284,5.9)),this.spin&&(this.to[0]+=e*.276);let c=this.pose;c[0]+=Xs(this.to[0]-c[0])*(1-Jn(-10*e));for(let A=1;A<c.length;A++)c[A]=oi(c[A],this.to[A]*(A===6?this.zoom:1),10,e);let[h,u,d,f,p,v,g]=c,m=i.g;m.updateMatrixWorld(!0);let x=m.localToWorld(V(f,p,v));t.position.copy(m.localToWorld(V(f-Z(h)*d,u,v+ft(h)*d))),t.lookAt(x);let{w:_,h:b}=r,T=_/b,y=T<1.115,M=nt(1,1.456/T);return t.fov=2*Math.atan(g*M)/Ss,t.setViewOffset(_,b,0,b*(y?.113:.062),_,b),m.position.clone()}};function A2(s,t,e=!1){let i=s[t];if(!i)throw Error("Incomplete WebM field");let n=1,r=128;for(;!(i&r);)n++,r>>=1;if(t+n>s.length)throw Error("Truncated WebM field");let o=e?i:i&r-1,a=o===r-1;for(let l=1;l<n;l++)o=o*256+s[t+l],a=a&&s[t+l]===255;return{value:o,n,open:a}}function Fu(s,t){let e=A2(s,t,!0),i=t+e.n,n=A2(s,i),r=i+n.n;return{id:e.value,start:r,pos:i,len:n,end:r+n.value}}async function E2(s,t){if(!(t>0&&Number.isFinite(t)))return s;try{let e=new Uint8Array(await s.slice(0,16384).arrayBuffer()),i=Fu(e,0);if(i.id!==440786851)return s;let n=Fu(e,i.end);if(n.id!==408125543||!n.len.open)return s;let r=Fu(e,n.start);if(r.id!==357149030||r.end>e.length)return s;let o=1e6;for(let u=r.start;u<r.end;){let d=Fu(e,u);if(d.end>r.end||d.len.open||d.id===17545||d.id===191)return s;if(d.id===2807729){o=0;for(let f=d.start;f<d.end;f++)o=o*256+e[f]}u=d.end}let a=new Uint8Array(11);if(a.set([68,137,136]),!o)return s;new DataView(a.buffer).setFloat64(3,t*1e6/o);let l=r.len.n,c=2**(l*7),h=r.len.value+a.length;if(l>4||h>=c-1)return s;h+=c;for(let u=l-1;u>=0;u--)e[r.pos+u]=h%256,h=Math.floor(h/256);return new Blob([e.subarray(0,r.end),a,s.slice(r.end)],{type:s.type})}catch{return s}}Kt();var Ji=s=>document.getElementById(s),C2=s=>String(wt(s/6e4)).padStart(2,"0")+":"+String(wt(s/1e3)%60).padStart(2,"0"),C4=(s,t,e)=>s+" "+new Date(t).toISOString().replace("T"," ").replace(/:/g,"-").slice(0,19)+"."+e;function R4(s,t,e){let i=pt(1,(e?1280:1920)/nt(s,t),(e?720:1080)/pt(s,t));return[nt(2,se(s*i/2)*2),nt(2,se(t*i/2)*2)]}function I4(s,t){let e=s.getAudioTracks().length>0,i=["video/mp4;codecs=avc1.42E028"+(e?",mp4a.40.2":""),"video/mp4","video/webm;codecs=vp8"+(e?",opus":""),"video/webm",""];for(let n of i)try{if(n&&MediaRecorder.isTypeSupported&&!MediaRecorder.isTypeSupported(n))continue;return new MediaRecorder(s,{...n?{mimeType:n}:{},videoBitsPerSecond:t?49e5:115e5,audioBitsPerSecond:16e4})}catch{}throw Error("No supported video encoder")}var Bu=class{constructor(t){this.g=t,this.active=null,this.clips=[],this.open=!1,this.surface=Ji("world"),this.video=Ji("playback"),this.enabled=!!(window.MediaRecorder&&this.surface.captureStream),this.refresh()}refresh(){let t=i=>this.g.ui.l(i),e=this.active;document.querySelectorAll('[data-a="record"]').forEach(i=>{let n=t(e?"stopRec":"startRec");i.setAttribute("aria-label",n),i.setAttribute("aria-pressed",String(!!e)),i.title=n+" [O]",i.classList.toggle("live",!!e),i.disabled=!!e?.ending,i.hidden=!this.enabled;let r=i.querySelector("time");r&&(r.textContent=e?C2(e.elapsed):t("rec"));let o=i.querySelector("span");o&&(o.textContent=n)}),document.querySelectorAll('[data-a="library"]').forEach(i=>{i.hidden=!!e||!this.clips.length,i.setAttribute("aria-label",t("clips")),i.title=t("clips")})}toggle(){this.active?this.stop():this.start()}start(){if(this.active||this.open)return;let t=this.g;if(!this.enabled){t.ui.notice(t.ui.l("noRecord"));return}let[e,i]=R4(this.surface.width,this.surface.height,t.touch),n=document.createElement("canvas");n.width=e,n.height=i;let r={canvas:n,w:e,h:i,elapsed:0,then:performance.now(),last:-1/0,parts:[],date:Date.now()};try{if(r.ctx=n.getContext("2d",{alpha:!1}),!r.ctx)throw Error("No drawing context");if(r.stream=n.captureStream(30),t.audio.ready&&t.audio.ctx.createMediaStreamDestination){r.mix=t.audio.ctx.createMediaStreamDestination(),t.audio.output.connect(r.mix);for(let a of r.mix.stream.getAudioTracks())r.stream.addTrack(a)}let o=r.rec=I4(r.stream,t.touch);o.ondataavailable=a=>{a.data.size&&r.parts.push(a.data)},o.onstop=()=>this.finish(r),o.onerror=()=>{r.failed=!0,this.stop()},this.active=r,o.start(1e3),this.refresh(),t.movie&&(t.movie.hide=!1,t.movieActive=performance.now())}catch{this.clean(r),this.active=null,this.refresh(),t.ui.notice(t.ui.l("noRecord"),4e3)}}clean(t){if(t.mix)try{this.g.audio.output.disconnect(t.mix)}catch{}t.stream?.getTracks().forEach(e=>e.stop()),t.canvas.width=t.canvas.height=1}sync(){let t=this.active;if(!t||t.ending)return;let e=this.g,i=performance.now(),n=!!(document.hidden||e.panel||e.state==="photo"||e.movie&&!e.movie.playing);try{n&&t.rec.state==="recording"&&t.rec.pause(),!n&&t.rec.state==="paused"&&(t.rec.resume(),t.then=i)}catch{this.stop()}if(!n){let r=wt(t.elapsed/1e3);t.elapsed+=i-t.then,wt(t.elapsed/1e3)!==r&&this.refresh()}t.then=i}frame(){let t=this.active;if(!t||t.ending||t.rec.state!=="recording")return;let e=performance.now();if(e-t.last<31.5)return;t.last=nt(e-5,t.last+1e3/30);let{w:i,h:n,ctx:r}=t,o=this.surface;if(!o.width||!o.height)return;let a=pt(i/o.width,n/o.height),l=se((i-o.width*a)*.5),c=se((n-o.height*a)*.5);(l||c)&&(r.fillStyle="#010507",r.fillRect(0,0,i,n)),r.drawImage(o,l,c,i-2*l,n-2*c)}stop(t=!0){let e=this.active;!e||e.ending||(e.ending=!0,e.show=t,this.refresh(),e.rec.state!=="inactive"&&e.rec.stop())}async finish(t){if(this.active===t){if(t.ending=!0,this.clean(t),t.parts.length){let e=(t.parts[0].type||t.rec.mimeType||"video/webm").split(";")[0],i=C4(this.g.ui.l("gameTitle"),t.date,e.includes("mp4")?"mp4":"webm"),n=e.includes("webm")?[await E2(new Blob(t.parts,{type:e}),t.elapsed)]:t.parts,r=new File(n,i,{type:e,lastModified:t.date});this.active=null;let o={file:r,url:URL.createObjectURL(r),w:t.w,h:t.h,elapsed:t.elapsed,failed:t.failed};this.clips.push(o),(this.g.panel==="pause"||this.g.panel==="result")&&this.g.ui.dialog(),t.show!==!1&&this.review()}else this.active=null,this.g.ui.notice(this.g.ui.l("noClip"),3800);this.refresh()}}review(t=this.clips.length-1){if(!this.clips.length||this.active)return;let e=this.g;this.open||(this.returnFocus=document.activeElement,e.pause(),e.movie&&(e.movie.playing=!1,e.movieActive=performance.now()),e.keys.clear(),e.clearTouch(),this.open=!0,Ji("shell").inert=!0,Ji("clips").hidden=!1,e.audio.monitor&&(e.audio.monitor.gain.value=0)),this.index=(t+this.clips.length)%this.clips.length;let i=this.clips[this.index];this.video.pause(),this.video.src=i.url,this.video.load();let n=this.index+1+" / "+this.clips.length;Ji("clipTitle").textContent=e.ui.l("clips")+"   "+(e.s.ar?"⁦"+n+"⁩":n),Ji("clipDetails").textContent=C2(i.elapsed)+"    ·    "+i.w+" × "+i.h+"    ·    "+(i.file.size/1048576).toFixed(1)+" "+e.ui.l("mb"),Ji("clipTip").textContent=e.ui.l(i.failed?"partialClip":"clipTip"),Ji("clipPrev").hidden=Ji("clipNext").hidden=this.clips.length<2;let r=!1;try{r=!!(navigator.share&&navigator.canShare?.({files:[i.file]}))}catch{}Ji("shareClip").hidden=!r,Ji("saveClip").focus({preventScroll:!0})}close(){this.open&&(this.video.pause(),this.video.removeAttribute("src"),this.video.load(),Ji("clips").hidden=!0,Ji("shell").inert=!1,this.open=!1,this.g.audio.monitor&&(this.g.audio.monitor.gain.value=1),this.g.last=performance.now(),this.g.keys.clear(),this.returnFocus?.focus?.({preventScroll:!0}))}action(t){let e=this.clips[this.index];if(e){if(t==="closeClip"&&this.close(),(t==="older"||t==="newer")&&this.review(this.index+(t==="older"?-1:1)),t==="saveClip"){let i=document.createElement("a");i.download=e.file.name,i.href=e.url,document.body.append(i),i.click(),i.remove()}t==="shareClip"&&(this.video.pause(),navigator.share({files:[e.file],title:this.g.ui.l("gameTitle")}).catch(i=>{i.name!=="AbortError"&&(Ji("clipTip").textContent=this.g.ui.l("useSave"))}))}}};function R2({ua:s="",platform:t="",touches:e=0}){return/iPad/i.test(s)||/^iPad/i.test(t)?!0:/iPhone|iPod|Windows NT|Android|CrOS/i.test(s)?!1:(t==="MacIntel"||/Macintosh/i.test(s))&&e>0}function P4({ua:s="",mobile:t=!1,coarse:e=!1,touches:i=0,shortSide:n=1/0,platform:r=""}){return R2({ua:s,platform:r,touches:i})?!0:/Tablet|Kindle|Silk\//i.test(s)?!1:/iPhone|iPod|Windows Phone|IEMobile|Android.+Mobile/i.test(s)?!0:/Windows NT|Macintosh|CrOS|X11|Android/i.test(s)?!1:t&&n<=620?!0:e&&i>0&&n<=540}function D4(s,t,e){let i=e&&s<t;return{rotated:i,w:i?t:s,h:i?s:t}}function L4(s,t,e){return s.rotated?{x:e,y:s.h-t}:{x:t,y:e}}var Ou=class{constructor(){let t=navigator,e={ua:t.userAgent,platform:t.platform,touches:t.maxTouchPoints,mobile:t.userAgentData?.mobile,coarse:matchMedia("(pointer:coarse)").matches,shortSide:Math.min(screen.width,screen.height)};this.phone=P4(e),this.stage=document.getElementById("stage"),this.stage.toggleAttribute("data-ipad",R2(e)),this.stage.classList.toggle("handset",this.phone),this.update()}update(){let{w:t,h:e,rotated:i}=D4(innerWidth,innerHeight,this.phone),n=this.w!==t||this.h!==e||this.rotated!==i;return n&&(this.w=t,this.h=e,this.rotated=i,this.stage.style.width=t+"px",this.stage.style.height=e+"px",this.stage.classList.toggle("turned",i)),n}event(t){if(!this.rotated)return t;let{x:e,y:i}=L4(this,t.clientX,t.clientY);return{pointerId:t.pointerId,clientX:e,clientY:i}}async fullscreen(){try{let t=document.documentElement;!document.fullscreenElement&&!document.webkitFullscreenElement&&(t.requestFullscreen?await t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen&&await t.webkitRequestFullscreen()),this.phone&&(document.fullscreenElement||document.webkitFullscreenElement)&&await screen.orientation?.lock?.("landscape")}catch{}}toggle(){try{document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.webkitFullscreenElement?document.webkitExitFullscreen?.():this.fullscreen()}catch{}}},Vu=class{constructor(t){this.game=t,this.keys=t.touches,this.pads=document.getElementById("touch"),this.pads.hidden=!t.touch,document.getElementById("hud").classList.toggle("touch",t.touch),this.banks=new Map,this.buttons=Array.from(this.pads.querySelectorAll("button[data-key]")),this.pads.addEventListener("contextmenu",e=>e.preventDefault()),this.pads.addEventListener("lostpointercapture",e=>this.release(e.pointerId)),this.auto(!1)}auto(t){this.autoGas=this.game.touch&&t,document.getElementById("autoGas").setAttribute("aria-pressed",String(this.autoGas))}assign(t,e){let i=this.keys.get(t);if(e?this.keys.set(t,e.dataset.key):this.keys.delete(t),i!==e?.dataset.key)for(let n of this.buttons)n.classList.toggle("active",[...this.keys.values()].includes(n.dataset.key))}down(t,e){if(!(!this.game.touch||this.game.panel||!["count","run"].includes(this.game.state))){t.preventDefault(),this.banks.set(t.pointerId,e.closest(".drivekeys")),this.assign(t.pointerId,e);try{e.setPointerCapture(t.pointerId)}catch{}}}move(t){if(!this.banks.has(t.pointerId))return;let e=this.banks.get(t.pointerId),i=document.elementFromPoint(t.clientX,t.clientY)?.closest("button[data-key]");if(i&&i.closest(".drivekeys")===e)this.assign(t.pointerId,i);else if(e){let n=e.getBoundingClientRect(),r=t.clientX,o=t.clientY;(r<n.left-20||r>n.right+20||o<n.top-20||o>n.bottom+20)&&this.assign(t.pointerId,null)}}release(t){this.banks.delete(t),this.assign(t,null)}clear(){this.banks.clear(),this.keys.clear(),this.buttons.forEach(t=>t.classList.remove("active"))}};var U4=[{id:754775,title:"Sports Car Accelerating/Speeding Up Fast - Exhaust",author:"EvanBoyerman",link:"https://freesound.org/people/EvanBoyerman/sounds/754775/",license:"https://creativecommons.org/licenses/by/4.0/",label:"Load and coast"},{id:640609,title:"VEHCar_loud car starting and driving away_TK_SASSMKH8020.wav",author:"tim.kahn",link:"https://freesound.org/people/tim.kahn/sounds/640609/",license:"https://creativecommons.org/licenses/by/4.0/",label:"Ignition and idle"}];function I2(s){let t=(o,a)=>'<a href="'+a+'" target="_blank" rel="noopener noreferrer">'+o+"</a>",e=t("CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"),i=t("Poly Haven","https://polyhaven.com/license"),n=t("Freesound","https://freesound.org/"),r=`<div class="credits">
  <p dir="auto">${s?"هذه اللعبة نسخة معدّلة من":"Mountain Rush is an adapted version of"} ${t("Fayfa Rush","https://github.com/n201n/fayfa-rush")} (MIT)${s?"، أعدّها":", prepared by"} Loudy Miguel. ${s?"صانع اللعبة الأصلية:":"Creator of the original game:"}</p>
  <a class="creatorLink" href="https://x.com/NawafAi_" target="_blank" rel="noopener noreferrer" dir="ltr" aria-label="${s?"حساب الصانع على منصة X":"Creator on X"} @NawafAi_">
   <svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M18.9 2H22l-7.6 8.7L23 22h-6.7l-5.2-6.8L5.2 22H2l7.6-8.7L1.3 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.1 3.9h-2L17.7 20Z"/></svg>
   <span>@NawafAi_</span>
   <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M6 5h13v13"/></svg>
  </a>
  <div class="creditModel"><span>${s?"النموذج المستخدم":"Model used"}</span><bdi dir="ltr">GPT 6.3 Astra . Codex</bdi></div>
  <h3>${s?"المصادر":"Sources"}</h3>
  <div dir="ltr">`;for(let{title:o,author:a,link:l}of U4)r+="<p>"+t(o,l)+"<br><strong>"+a+"</strong> &nbsp; · &nbsp; "+e+"</p>";return r+='<p dir="auto">'+(s?"تم تقطيع تسجيلات المحرك وتعديل الترددات والسرعة ومزجها وفق حركة السيارة.":"The recordings were trimmed, filtered, resampled, looped and mixed in response to your driving.")+"</p>",r+="<p>"+i+" &nbsp; · &nbsp; "+n+" &nbsp; · &nbsp; CC0</p>",r+='<p dir="auto">'+(s?"بيانات الارتفاعات من هيئة المسح الجيولوجي الأمريكية":"SRTM data courtesy of the U.S. Geological Survey")+" &nbsp; · &nbsp; "+t("Mapzen Terrain Tiles","https://registry.opendata.aws/terrain-tiles/")+"</p>",r+="<p>Three.js &nbsp; · &nbsp; Barlow Condensed &nbsp; · &nbsp; Cairo &nbsp; · &nbsp; Outfit</p>",r+"</div></div>"}Kt();var Gt=s=>document.getElementById(s),k4={auto:'<path d="M4 18H2v-6l2-3 2-5h12l2 5 2 3v6h-2v2h-3v-2H7v2H4zM4 10h16M2 8h2m16 0h2M5 13l3 1m8 0 3-1M9 17h6"/>',rotate:'<path d="M5 9C2 10 1 11 1 13c0 3 5 5 11 5s11-2 11-5c0-2-2-4-6-5M7 5l-3 4 4 2m11 10 3-4-4-2"/>',library:'<path d="M5 3h14v3H5zM2 9h20v12H2z"/><path d="m10 12 5 3-5 3z" fill="currentColor"/>',record:'<circle cx="12" cy="12" r="9"/><rect x="8" y="8" width="8" height="8" fill="#ff5347" stroke="none"/>',wipe:'<path d="M2 6Q12 1 22 6L18 16Q12 13 6 16Z"/><path d="M12 20 5 7m-.6.8L9 15"/>',rear:'<path d="M6 5h12q2 0 3 3l1 6q0 2-3 2H5q-3 0-3-2l1-6q1-3 3-3Zm6 11v3m-4 0h8M6 11l3-3m0 5 4-4"/>',skid:'<path d="m5 10 1-6h12l1 6m-15 4V9h16v5zm3-2h1m8 0h1M7 16q-5 2-1 3t-1 3m12-6q-5 2-1 3t-1 3"/>',stop:'<rect x="5" y="6" width="14" height="12" rx="2"/><path d="M2 4v16M22 4v16m-12-9v2m4-2v2"/>',film:'<path d="M3 5h18v14H3z" /><path fill="currentColor" stroke-width="1" d="m10 9 5 3-5 3z"/>',save:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',mark:'<path fill="currentColor" stroke="none" d="M0 22 15.8 2l3.5 4.5L7.1 22zm10.3 0L26 2l16 20H22.5l-3-4h13l-6.4-8.25L16.7 22z"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',double:'<path stroke-width="3" d="m4 5 6 7-6 7M14 5l6 7-6 7"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6"/>',pad:'<path d="M7 5h10q3 0 4 5l1 5q1 7-4 3l-3-3H9l-3 3q-5 4-4-3l1-5q1-5 4-5Z"/><path d="M6 10.5h4M8 8.5v4M15 11.5h.1M18 9.5h.1"/>',full:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',flag:'<path d="M4 21V4c6-4 9 4 16 0v11c-7 4-10-4-16 0"/><path fill="currentColor" stroke="none" d="M4 4h5v5H4zm5 5h5v6H9zm5-4h6v5h-6Z"/>',tune:'<path d="M3 7h6m4 0h8M3 17h9m4 0h5"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="14" cy="17" r="2.5"/>',moon:'<path d="M21 14.2A9.45 9.45 0 0 1 9.8 3 9.55 9.55 0 1 0 21 14.2Z"/><path d="M17.35 2.4v5.2m-2.6-2.6h5.2"/>',wet:'<path d="M6 15a4.3 4.3 0 0 1 0-8.6 6.46 6.46 0 0 1 12.2.8 4 4 0 0 1 0 7.8M10 13l-2 5m6-3-2 6m6-3-1 3"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>',zap:'<path fill="currentColor" stroke="none" d="m13 0-11 14h8l-2 10 14-16h-9l4-8z"/>',cam:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',restart:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 .9 6"/>',home:'<path d="m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9"/>',resume:'<path fill="currentColor" d="m6 4 14 8-14 8Z"/>'};function ar(s){return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(s==="mark"?"0 0 42 25":"0 0 24 24")+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+k4[s]+"</svg>"}document.querySelectorAll("[data-i]").forEach(s=>s.innerHTML=ar(s.dataset.i));var N4={gameTitle:["Mountain Rush","سباق الجبل"],ar:["Language","اللغة"],loading:["Building the mountain","جارٍ تجهيز الجبل"],location:["FAYFA MOUNTAINS","جبال فيفاء"],speedUnit:["KM/H","كم/س"],sec:["s","ث"],rec:["REC","تسجيل"],mb:["MB","م.ب"],close:["Close","إغلاق"],previous:["Previous","السابق"],next:["Next","التالي"],prevRace:["Previous race","السباق السابق"],nextRace:["Next race","السباق التالي"],seek:["Seek","تحديد موضع العرض"],playPause:["Play or pause replay","تشغيل العرض أو إيقافه مؤقتًا"],switchCam:["Switch camera","تغيير الكاميرا"],focus:["Depth of field","عمق المجال"],indirect:["Indirect light","الإضاءة غير المباشرة"],resolution:["Photo resolution","دقة الصورة"],darker:["Lower exposure","خفض التعريض"],brighter:["Raise exposure","زيادة التعريض"],restoring:["Graphics reset · Restoring…","جارٍ استعادة الرسومات…"],noGraphics:["The game could not start. Check your connection and reload, or open this page in a current Chrome, Safari, Edge or Firefox.","تعذّر تشغيل الرسومات ثلاثية الأبعاد. افتح الملف في كروم أو إيدج بعد تفعيل تسريع الرسومات."],garage:["Garage","المرآب"],kit:["Livery","التصميم"],rims:["Wheels","الجنوط"],bars:["Stripes","الخطوط"],raceNow:["Race","انطلق"],orbitTip:["Drag to orbit   ·   Scroll to zoom","اسحب للتدوير   ·   مرّر للتقريب"],phoneOrbit:["Drag to orbit   ·   Pinch to zoom","اسحب للتدوير   ·   قرّب بإصبعين"],rotate:["Auto rotate","دوران تلقائي"],nextCar:["Next car","السيارة التالية"],previousCar:["Previous car","السيارة السابقة"],garageKey:["Press V in the main menu to visit the garage.","اضغط V في القائمة الرئيسية لدخول المرآب."],startRec:["Record video","تسجيل فيديو"],stopRec:["Stop recording","إيقاف التسجيل"],clips:["Clips","المقاطع"],shareClip:["Share","مشاركة"],saveClip:["Save video","حفظ الفيديو"],clipTip:["Save to keep this clip after closing the game.","احفظ المقطع للاحتفاظ به بعد إغلاق اللعبة."],useSave:["Couldn’t share. Use Save video.","تعذرت المشاركة. استخدم حفظ الفيديو."],noRecord:["Video recording is unavailable in this browser.","تسجيل الفيديو غير متاح في هذا المتصفح."],noClip:["No frames captured. Try a longer clip.","لم تُسجّل أي لقطة. جرّب تسجيل مقطع أطول."],partialClip:["Recording stopped early. You can save the captured part.","توقف التسجيل مبكرًا. يمكنك حفظ الجزء المسجل."],recordTip:["Tap the red circle to record. Tap again to review and save the video.","اضغط على الدائرة الحمراء للتسجيل ثم اضغط عليها مجددًا لمشاهدة المقطع وحفظه."],filmKey:["Press O to start or stop video recording.","اضغط O لبدء تسجيل الفيديو أو إيقافه."],autoGas:["Auto gas","تسارع تلقائي"],gasLabel:["Gas","تسارع"],wipe:["Wipers","المسّاحات"],thumbMode:["Touch controls","التحكم باللمس"],drivingTip:["Hold Gas to accelerate. Slide up to Boost, or across to Brake. Hold Drift while steering.","اضغط مطولًا للتسارع. اسحب للأعلى للتعزيز أو لليسار للفرملة. اضغط على الانجراف أثناء التوجيه."],handsFree:["Tap Auto gas to keep accelerating. Brake takes priority. Hold the mirror to look back.","اضغط على تسارع تلقائي لمواصلة التسارع. الفرامل لها الأولوية. اضغط مطولًا على المرآة للنظر للخلف."],phoneView:["Tap the camera to change view. In the driver’s seat, tap the wiper to clear the glass.","اضغط على الكاميرا لتغيير المنظور. من مقعد السائق اضغط على المسّاحات لتنظيف الزجاج."],preview:["Flyover","جولة جوية"],exit:["Exit","خروج"],replay:["Watch replay","إعادة العرض"],replayTitle:["Race replay","إعادة السباق"],director:["Director","تلقائي"],trackside:["Trackside","جانب الطريق"],drone:["Aerial","جوي"],front:["Front","أمامي"],quarter:["Rear","خلفي"],start:["Start race","ابدأ السباق"],setup:["Race setup","إعدادات السباق"],drive:["Drive","قيادة"],drift:["Drift","انجراف"],boost:["Boost","تعزيز"],cam:["Camera","الكاميرا"],brake:["Brake","فرامل"],time:["Race time","الوقت"],pause:["Paused","توقف مؤقت"],guide:["Controls","طريقة اللعب"],credits:["Credits","الصانع والمصادر"],shortcut:["Use 1–6 for direct camera selection. X or RB sweeps the wipers in the driver’s seat. H hides the display, V opens photo mode, M mutes sound and F switches full screen.","الأرقام 1–6 لاختيار الكاميرا، وX أو RB لمسح الزجاج من مقعد السائق، وH لإخفاء واجهة السباق، وV للتصوير، وM لكتم الصوت، وF لملء الشاشة."],resume:["Resume","متابعة"],restart:["Restart race","إعادة السباق"],menu:["Main menu","القائمة الرئيسية"],playAgain:["Race again","سباق جديد"],photo:["Photo mode","وضع التصوير"],pinchTip:["Drag to orbit  ·  Pinch to zoom","اسحب للتدوير · باعد بين إصبعين للتقريب"],photoTip:["Drag to orbit  ·  Scroll to zoom  ·  H hides controls","اسحب للتدوير · مرّر للتقريب · H لإخفاء الأزرار"],back:["Back","رجوع"],capture:["Save photo","حفظ الصورة"],motion:["Motion blur","ضبابية الحركة"],stripe:["Racing stripes","خطوط السباق"],weather:["Conditions","الأجواء"],race:["Event","السباق"],level:["Difficulty","الصعوبة"],view:["Camera","الكاميرا"],quality:["Graphics","الرسومات"],volume:["Volume","مستوى الصوت"],audio:["Sound","الصوت"],on:["On","تشغيل"],off:["Off","إيقاف"],apply:["Done","تم"],rank:["Position","المركز"],progress:["Progress","التقدم"],best:["Best","الأفضل"],yourBest:["Personal best","أفضل وقت لك"],split:["Sector","القطاع"],turn:["Bend","منعطف"],hard:["Tight turn","منعطف حاد"],hairpin:["Hairpin","منعطف دبوسي"],left:["Left","يسار"],right:["Right","يمين"],finish:["Finish","النهاية"],go:["GO!","انطلق"],hold:["Hold W or ↑ to accelerate","اضغط مطولًا على W أو ↑ للانطلاق"],touchHold:["Hold the right pedal to accelerate","اضغط مطولًا على الدواسة اليمنى للانطلاق"],tapSound:["Click anywhere for engine sound","انقر في أي مكان لتشغيل صوت المحرك"],controllerHold:["Hold RT to accelerate","اضغط مطولًا على RT للانطلاق"],charged:["Boost ready","التعزيز جاهز"],high:["Top speed","أعلى سرعة"],sliding:["Drift distance","مسافة الانجراف"],clean:["Wall hits","اصطدامات بالحواجز"],podium:["Podium finish","على منصة التتويج"],victory:["Victory","الفوز"],complete:["Race complete","انتهى السباق"],newBest:["New record","رقم قياسي جديد"],run:["Time trial","سباق الزمن"],score:["Finish position","الترتيب"],keyboard:["Keyboard","لوحة المفاتيح"],gamepad:["Controller","وحدة التحكم"],steer:["Steer","توجيه"],gas:["Accelerate","تسارع"],reset:["Recover car","استعادة السيارة"],pauseAction:["Pause","توقف مؤقت"],rear:["Look back","انظر للخلف"],fullscreen:["Fullscreen","ملء الشاشة"],mute:["Toggle sound","كتم الصوت"],hint:["Brake before hairpins. Hold drift while steering to slide. Draft behind rivals or drift to refill boost.","خفّف السرعة قبل المنعطفات الحادة. اضغط زر الانجراف مع التوجيه. اشحن التعزيز بالانجراف أو القيادة خلف المنافسين."],ghostHint:["Your best time trial saves a ghost for these conditions and difficulty on this device.","يُحفظ أفضل أداء لك في سباق الزمن على هذا الجهاز لتتسابق مع شبحك في الأجواء ومستوى الصعوبة نفسيهما."],tourHint:["Tour helps you turn and brakes for tight corners.","يساعدك وضع الجولة في التوجيه والفرملة قبل المنعطفات."],sportHint:["Sport gives light steering assistance. You control the brakes.","مساعدة خفيفة في التوجيه، وأنت تتحكم في الفرامل."],expertHint:["Expert has the fastest rivals and minimal steering assistance.","منافسون أسرع مع أقل قدر من مساعدة التوجيه."],local:["Record saved on this device","تم حفظ الرقم على هذا الجهاز"],unsaved:["Local saving unavailable","الحفظ المحلي غير متاح"],recover:["Back on track","عدت إلى المسار"],m:["m","م"],km:["km","كم"],six:["6 cars","٦ سيارات"],solo:["Solo","فردي"]},z4=[["Summit sprint","سباق القمة"],["Valley descent","نزول الوادي"],["Uphill time trial","توقيت الصعود"],["Downhill time trial","توقيت النزول"]],F4={model:[mu,["صقر GT","برق R","نمر"]],kit:[["Street","Works","Peaks"],["أساسي","حلبة","القمم"]],rims:[["Blade","Turbine","Mesh"],["شفرة","توربين","شبكي"]],angles:[["Orbit","Front","Side","Wheel","Rear","High"],["دوران","أمام","جانب","عجلة","خلف","أعلى"]],volume:[["20%","40%","60%","80%","100%"],["٢٠٪","٤٠٪","٦٠٪","٨٠٪","١٠٠٪"]],level:[zx,["جولة","رياضي","خبير"]],weather:[ss.map(s=>s.name),["وهج الغروب","صباح الجبل","بعد المطر","الشفق","منتصف الليل","مطر وشمس"]],view:[["Chase","Far chase","Bonnet","Bumper","Wheel cam","Driver’s seat"],["مطاردة","مطاردة بعيدة","غطاء المحرك","مقدمة السيارة","كاميرا العجلة","مقعد السائق"]],quality:[["Auto","Performance","High","Ultra"],["تلقائي","أداء","عالي","فائق"]],colors:[er.map(s=>s[0]),["شمسي","لؤلؤي","يشمي","ليموني","كوبالت","قرمزي","بنفسجي","كربوني"]],sector:[Vm,["طريق الوادي","مدرجات البن","جسر السحاب","القرية العليا","طريق القمة"]]},D2="mountain-rush-1:";function w0(s,t=null){try{return JSON.parse(localStorage.getItem(D2+s))??t}catch{return t}}function S0(s,t){try{return localStorage.setItem(D2+s,JSON.stringify(t)),!0}catch{return!1}}var M0={model:3,kit:3,rims:3,mode:4,weather:ss.length,level:3,view:6,quality:4,paint:8,volume:5,audio:2,ar:2,stripe:2,motion:2};function L2(){let s={model:0,kit:1,rims:0,mode:0,level:1,weather:0,view:0,quality:0,paint:0,volume:3,audio:1,ar:0,stripe:0,motion:1},t=w0("settings",{});for(let e in s)Number.isInteger(t[e])&&t[e]>=0&&t[e]<M0[e]&&(s[e]=t[e]);return s.languageChosen=t.languageChosen===!0,s.languageChosen||(s.ar=0),s}var B4=s=>5*se(Math.sqrt(17.36/W(s))*.72),Ce=(s,t)=>{let e=Gt(s);e.textContent!==String(t)&&(e.textContent=t)},P2=(s,t,e,i=!1)=>'<button data-a="'+s+'" class="'+(i?"action":"menuButton")+'"><i>'+ar(t)+"</i><span>"+e+"</span></button>",Gu=class{constructor(t){this.game=t,this.s=t.s,this.ar=this.s.ar,this.lang(),this.select=-1,this.pulse=0,this.noticeTime=0}l(t){return N4[t]?.[this.ar]||t}choice(t,e=this.s[t]){return t==="ar"?e?"العربية":"English":t==="mode"?z4[e][this.ar]:t==="audio"||t==="stripe"||t==="motion"?this.l(e?"on":"off"):F4[t][this.ar][e]}lang(){this.ar=this.s.ar,document.documentElement.lang=this.ar?"ar":"en",document.documentElement.dir=this.ar?"rtl":"ltr";let t=this.l("gameTitle");document.title=t,document.body.classList.toggle("ar",!!this.ar),Ce("lang",this.ar?"English":"العربية"),Gt("lang").lang=this.ar?"en":"ar",this.game.state==="loading"&&Ce("loading",this.l("loading"));let e=t.toUpperCase().split(" "),i=document.querySelector("#home h1");i.setAttribute("aria-label",e.join(" ")),i.firstElementChild.textContent=e[0],i.lastElementChild.firstChild.data=e[1];for(let r of document.querySelectorAll("#cardtop strong,.loader strong"))r.firstChild.data=e[0]+" ",r.lastElementChild.textContent=e[1];document.querySelectorAll("[data-l]").forEach(r=>r.textContent=this.l(r.dataset.l));let n=(r,o,a="")=>{for(let l of document.querySelectorAll(r))l.title=this.l(o)+(a&&!this.game.touch?" ["+a+"]":""),l.setAttribute("aria-label",this.l(o))};for(let[r,o,a]of[["audio","mute","M"],["full","fullscreen","F"],["guide","guide","H"],["preview","preview"],["prev","prevRace"],["carBack","previousCar"],["carNext","nextCar"],["bars","stripe"],["rotate","rotate"],["lens","switchCam","C"],["wipe","wipe","X"],["pause","pauseAction","P"],["closeClip","close"],["older","previous"],["newer","next"],["save","capture"],["photo","photo","V"],["toggle","playPause"]])n('[data-a="'+r+'"]',o,a);n("#raceSel button:last-child","nextRace"),n("#scrub","seek"),n("#cardtop button","close"),n("#compensate button:first-child","darker"),n("#compensate button:last-child","brighter");for(let[r,o,a]of[["mode","cam","C"],["lens","focus","B"],["sky","weather","T"],["indirect","indirect","I"],["resolution","resolution","K"]])Gt("picture-"+r).title=this.l(o)+(this.game.touch?"":" ["+a+"]");Gt("weather").title=this.l("weather")+(this.game.touch?"":" [T]");for(let[r,o]of Object.entries({KeyQ:"rear",ShiftLeft:"boost",KeyW:"gasLabel"}))document.querySelector('#touch [data-key="'+r+'"]').setAttribute("aria-label",this.l(o));document.querySelector("#steerPad [data-key=KeyA]").setAttribute("aria-label",this.ar?"انعطف يسارًا":"Steer left"),document.querySelector("#steerPad [data-key=KeyD]").setAttribute("aria-label",this.ar?"انعطف يمينًا":"Steer right"),Gt("garageBtn").title=this.l("garage")+(this.game.touch?"":" [V]"),Gt("carTip").querySelector("span").textContent=this.l(this.game.touch?"phoneOrbit":"orbitTip"),this.home(),this.game.clips?.refresh()}home(){let t=this.s;Ce("event",this.choice("mode")),Ce("stats",this.ar?this.l(t.mode<2?"six":"solo")+"  •  "+this.choice("level")+"  •  ٦٫٧٨ كم":"6.78 KM  •  "+this.l(t.mode<2?"six":"solo")+"  •  "+this.choice("level")),Ce("conditions",this.choice("weather")),document.querySelector("#weather i").innerHTML=ar(t.weather===4?"moon":ss[t.weather].rain?"wet":"sun"),Ce("modelname",this.choice("model").toUpperCase()),Ce("colorname",this.choice("colors",t.paint)),Gt("swatches").innerHTML=er.map((e,i)=>'<button data-a="paint" data-n="'+i+'" title="'+this.choice("colors",i)+'" aria-label="'+this.choice("colors",i)+'" aria-pressed="'+(t.paint===i)+'" style="--paint:'+e[1]+'"></button>').join(""),document.querySelector("[data-a=audio] i").innerHTML=ar(t.audio?"sound":"mute"),this.game.garage&&this.showroom()}showroom(){let t=this.game.garage,e=this.s;if(!t)return;Ce("modelTitle",this.choice("model").toUpperCase());let i="0"+(e.model+1)+" / 03";Ce("carSeries",this.ar?"السيارة  ⁦"+i+"⁩":"CAR  "+i),Ce("garageColor",this.choice("colors",e.paint)),Ce("garageWeather",this.choice("weather")),Ce("angleName",this.choice("angles",t.angle)),Ce("kitCode",this.choice("kit")),Ce("rimType",this.choice("rims",(e.rims+e.model)%3)),Gt("garageSky").querySelector("i").innerHTML=Gt("weather").querySelector("i").innerHTML,Gt("turntable").setAttribute("aria-pressed",String(t.spin)),Gt("bars").setAttribute("aria-pressed",String(!!e.stripe)),Gt("carTip").classList.toggle("gone",!t.reveal),Gt("palette").dataset.color!==e.paint+"-"+e.ar&&(Gt("palette").innerHTML=Gt("swatches").innerHTML.replaceAll("data-n=","data-tone="),Gt("palette").dataset.color=e.paint+"-"+e.ar)}state(){let{state:t,panel:e}=this.game,i=t==="menu";Gt("home").hidden=!i||!!e,Gt("garage").hidden=t!=="garage",t==="garage"&&this.showroom(),Gt("shade").style.opacity=i||t==="result"?1:0,Gt("hud").hidden=!!e||!["run","count"].includes(t),Gt("dialog").hidden=!e,Gt("photoHud").hidden=t!=="photo",t==="photo"&&(document.querySelector('[data-l="photoTip"]').textContent=this.l(this.game.touch?"pinchTip":"photoTip")),Gt("cinema").hidden=t!=="cinema",e&&this.dialog(),this.game.clips?.refresh()}dialog(t=!1){let e=this.game,i=this.s,n=e.panel,r=d=>this.l(d),o=e.race,a="",l=r(n);Gt("card").className=n==="guide"?"guidance":n;let c=(d,f,p=d)=>P2(d,f,r(p)),h=(d,f,p=d)=>P2(d,f,r(p),!0),u="<p>"+r(["tourHint","sportHint","expertHint"][i.level])+"</p>";if(Gt("cardtop").querySelector("button").hidden=n==="result",n==="setup"){let d=["view","quality","motion","volume","audio","ar"];e.state==="menu"&&d.unshift("mode","weather","level","stripe"),a=d.map(f=>'<button class="opt" data-a="option" data-id="'+f+'"><span>'+r(f==="mode"?"race":f)+'</span><b><i class="backOpt">'+ar("right")+"</i>"+this.choice(f)+"<i>"+ar("right")+"</i></b></button>").join("")+(e.state==="menu"?u:"")+h("back","right","apply")}else if(n==="guide"){let d=[["gas","W  /  ↑","RT"],["brake","S  /  ↓","LT"],["steer","A D  /  ← →",this.ar?"العصا اليسرى":"Left stick"],["drift","SPACE","A"],["boost","SHIFT","X"],["view","C","Y"],["rear","Q","LB"],["reset","R","B"],["pauseAction","ESC  /  P","MENU"]];e.touch?a='<small class="caption">'+r("thumbMode")+"</small>"+["drivingTip","handsFree","phoneView","recordTip","hint","ghostHint"].map(f=>"<p>"+r(f)+"</p>").join("")+c("credits","right")+h("back","left","back"):a='<small class="caption">'+r("keyboard")+"  /  "+r("gamepad")+"</small>"+d.map(([f,p,v])=>'<div class="helpRow"><span>'+r(f)+"</span><b>"+p+" &nbsp; · &nbsp; "+v+"</b></div>").join("")+"<p>"+r("hint")+"</p><p>"+r("ghostHint")+"</p><p>"+r("shortcut")+" "+r("filmKey")+" "+r("garageKey")+"</p>"+c("credits","right")+h("back","left","back")}else if(n==="credits")l=this.ar?"الصانع":"Creator",a=I2(this.ar)+h("back","left","back");else if(n==="pause")a="<p>"+this.choice("mode")+" &nbsp; / &nbsp; "+Vn(o.clock)+"</p>"+h("resume","resume")+(e.touch&&e.state==="run"?c("recover","restart","reset"):"")+c("restart","restart")+(e.film?.last>=2?c("replay","film"):"")+c("photo","cam")+c("setup","tune")+c("guide","pad")+c("menu","home");else if(n==="result"){l=r(o.trial?e.pb?"newBest":"complete":o.rank===1?"victory":o.rank<4?"podium":"complete");let d=[[o.trial?"yourBest":"score",o.trial?Vn(e.record?.time??o.you.done):o.rank+" / 6"],["high",ul(o.maxSpeed)+" "+r("speedUnit")],["sliding",se(o.drifted)+" "+r("m")],["clean",o.hits]];a='<b class="resultTime">'+Vn(o.you.done)+'</b><small class="caption">'+(e.pb?e.saved?r("newBest")+" · "+r("local"):r("unsaved"):r("best")+" "+Vn(e.record?.time))+'</small><div class="table">'+d.map(([f,p])=>"<div>"+r(f)+"<b>"+p+"</b></div>").join("")+"</div>"+h("restart","restart","playAgain")+c("replay","film")+c("photo","cam")+c("menu","home")}if((n==="pause"||n==="result")&&e.clips){let d=e.clips.active?c("record","record","stopRec"):e.clips.clips.length?c("library","library","clips"):"";a=a.replace(c("menu","home"),d+c("menu","home"))}Ce("dialogtitle",l),Gt("content").innerHTML=a,t?this.focus(0):(Gt("card").scrollTop=0,this.select=-1)}list(){let t=this.game;return[...document.querySelectorAll(t.panel?"#content button":t.state==="menu"?"#play,#garageBtn,#setupBtn,#raceLabel,#weather,#home nav button":t.state==="garage"?"#garage button":"#photoHud button")].filter(e=>e.offsetWidth)}focus(t){let e=this.list();if(!e.length)return;if(!this.game.panel&&this.game.state==="menu"){let n=["play","garage","setup","next","conditions","record","library","preview","lang","audio","guide","full"];e.sort((r,o)=>n.indexOf(r.dataset.a)-n.indexOf(o.dataset.a))}this.select<0?this.select=0:this.select=(this.select+e.length+t)%e.length;let i=e[this.select];i.focus({preventScroll:!0}),this.game.panel&&i.scrollIntoView({block:"nearest"})}movie(){let t=this.game,e=t.movie,i=a=>this.l(a);Ce("movieTitle",i(e.preview?"preview":"replayTitle")),Ce("filmLens",e.style<5?i(["director","quarter","drone","front","trackside"][e.style]):this.choice("view",[4,5,2,0][e.style-5]));let n=a=>wt(a/60)+":"+String(wt(a)%60).padStart(2,"0");Ce("filmTime",n(e.time)+" / "+n(e.duration));let r=e.time/e.duration;Gt("scrub").value=1e3*r,Gt("scrub").style.setProperty("--progress",100*r+"%");let o=e.playing?"pause":"resume";Gt("filmPlay").dataset.i!==o&&(Gt("filmPlay").dataset.i=o,Gt("filmPlay").innerHTML=ar(o)),Gt("cinema").classList.toggle("dim",!!(e.hide||e.playing&&!t.clips?.active&&performance.now()-t.movieActive>3300))}notice(t,e=1700){Ce("notice",t),Gt("notice").hidden=!1,clearTimeout(this.noticeTime),this.noticeTime=setTimeout(()=>Gt("notice").hidden=!0,e)}ready(t){Gt("trackLine").innerHTML="<em></em>"+t.check.map(e=>'<span style="left:'+100*(e+nr)/zo+'%"></span>').join(""),this.meter=Gt("trackLine").querySelector("em"),this.key=null,this.pulse=0,this.select=-1,Gt("pop").hidden=!0,Gt("flash").style.opacity=0,Ce("rankTitle",this.l(t.trial?"progress":"rank")),Ce("total",t.trial?"%":"/ 6"),Ce("pb",this.game.record?.time?this.l("best")+"  "+Vn(this.game.record.time):""),Ce("ready",""),Ce("prompt",""),Ce("drift","")}message(t,e,i="var(--acid)"){let n=Gt("pop");n.hidden=!1,n.querySelector("b").textContent=t,n.querySelector("small").textContent=e,n.style.color=i,n.style.opacity=1,this.pulse=1.91}turn(t,e){let i=t.turns[t.turnIndex],n=i?i.d-e.d:Oi-e.d,r=!!i,o=i?W(i.k):0,a=i?.k>0?1:-1,l=o>.022?2:o>.012?1:0,c=Gt("navigator");if(c.hidden=n>228||!r&&n>400,c.hidden)return;if(this.key!==t.turnIndex){this.key=t.turnIndex,Ce("turnName",r?this.l(["turn","hard","hairpin"][l])+" · "+this.l(a>0?"right":"left"):this.l("finish"));let d=["M7 27 L7 20 Q7 8 24 8 M17 2 L24 8 17 14","M7 27 L7 12 Q7 7 12 7 H24 M17 1 L24 7 17 13","M6 27 V12 C6 -1 24 -1 24 12 V23 M18 17 L24 24 30 17"][l];Gt("arrow").innerHTML=r?'<svg viewBox="-1 -1 34 34"><path transform="'+(a<0?"translate(32 0) scale(-1 1)":"")+'" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none" d="'+d+'"/></svg>':ar("flag")}let h=r&&e.v>t.ref(e.d+6)*1.085;Ce("turnSpeed",n<7?h?this.l("brake"):r?se(B4(i.k))+" "+this.l("speedUnit").toLowerCase():this.l("finish"):se(n/5)*5+" "+this.l("m")+(h?"  ·  "+this.l("brake"):""));let u=h?"#ff7852":l===2?"#ffbd45":"var(--acid)";c.style.setProperty("--accent",u),Gt("turnSpeed").style.color=h?u:"white"}hud(t){let e=this.game,i=e.race,n=i.you;Gt("hud").classList.toggle("seat",e.s.view===5&&!e.input.look&&e.state==="run");let r=lt((n.d+nr)/zo),o=this.choice("sector",i.dir===1?i.splits.length:4-i.splits.length);Ce("place",i.trial?wt(r*100):i.rank),Ce("timer",Vn(i.clock)),Ce("speed",ul(n.v)),Ce("gear",n.gear),Ce("area",o),Ce("left",Oi-n.d>999?((Oi-nt(0,n.d))/1e3).toFixed(2)+" "+this.l("km"):nt(0,se(Oi-n.d))+" "+this.l("m")),this.meter.style.width=r*100+"%",Gt("rev").firstChild.style.clipPath="inset(0 "+(1-bu(n.v,n.gear))*100+"% 0 0)",Gt("bar").firstChild.style.width=n.charge*100+"%",Gt("nitro").classList.toggle("firing",n.boost);let a=e.state==="count"?Math.ceil(e.count):i.clock<.74?this.l("go"):"";Ce("ready",a),Ce("prompt",n.v<.4&&i.clock<14&&(!e.input.gas||i.clock===0)?this.l(e.gamepad?"controllerHold":e.touch?"touchHold":"hold"):""),Ce("drift",i.combo>5?this.l("drift")+(this.ar?"  ⁦+":"  +")+se(i.combo)+(this.ar?"⁩ ":" ")+this.l("m"):n.boost?this.l("boost"):""),Gt("flash").style.opacity=e.shake*1.59,this.pulse>0&&(this.pulse-=t,Gt("pop").style.opacity=lt(this.pulse*3.2),this.pulse<=0&&(Gt("pop").hidden=!0)),this.turn(i,n),this.map(i)}map(t){let e=Gt("navmap"),i=e.getContext("2d");i.clearRect(0,0,510,450);let n=t.you,r=n.p,o=1.16,a=r.rx,l=r.rz,c=p=>[255+o*((p.x-r.x)*a+(p.z-r.z)*l),298+o*((p.z-r.z)*a-(p.x-r.x)*l)];i.lineCap="round",i.lineJoin="round",i.beginPath();let h=pt(n.d+481,Oi),u={x:0,z:0};function d(p){Om(p,t.dir,u);let v=u.x-r.x,g=u.z-r.z;i.lineTo(255+o*(v*a+g*l),298+o*(g*a-v*l))}for(let p=n.d-150;p<=h;p+=4)d(p);d(h),i.strokeStyle="#03171cbd",i.lineWidth=22,i.stroke(),i.strokeStyle="#e8f8f8",i.lineWidth=9,i.stroke(),i.beginPath();for(let p=n.d;p<=h;p+=4)d(p);i.strokeStyle="#cbff1e",i.lineWidth=8,i.stroke();function f(p,v,g=10){let[m,x]=c(p);i.beginPath(),i.arc(m,x,g,0,kt),i.fillStyle=v,i.fill(),i.strokeStyle="#061a20",i.lineWidth=3.5,i.stroke()}Oi-n.d<460&&f(Ri(Oi,0,t.dir),"white",14);for(let p of t.cars)p!==n&&W(p.d-n.d)<412&&f(p.p,"#ff8849");if(i.save(),i.translate(255,298),i.rotate(n.angle),i.beginPath(),i.moveTo(0,-23),i.lineTo(17,18),i.lineTo(0,11),i.lineTo(-17,18),i.closePath(),i.fillStyle="#54ffea",i.fill(),i.strokeStyle="#061c20",i.lineWidth=4.5,i.stroke(),i.restore(),!this.mapFade){let p=this.mapFade=i.createRadialGradient(255,225,115,255,225,224);p.addColorStop(0,"#000"),p.addColorStop(1,"#0000")}i.fillStyle=this.mapFade,i.globalCompositeOperation="destination-in",i.fillRect(0,0,510,450),i.globalCompositeOperation="source-over"}};var O4=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,1))),xl=s=>V(Z(s),0,-ft(s)),Ho=6027,T0=1/120,A0=class{constructor(){this.s=L2(),this.state="loading",this.panel="",this.audio=new wu(x2()),this.syncAudio(),this.keys=new Set,this.touches=new Map,this.input=_u(),this.gamepad=!1,this.padKeys=[],this.time=0,this.shake=0,this.zoom=0,this.throttleFov=0,this.clock=0,this.buffer=0,this.display=new Ou,this.touch=this.display.phone,this.scale=1,this.perfAge=0,this.frames=0,this.lite=!1,this.ui=new Gu(this),this.busy=!1}async init(){let t=this.s;await Promise.all([v2(),fv(this.touch),document.fonts.load("italic 800 52px Barlow"),document.fonts.load("700 50px Barlow"),document.fonts.load("700 52px Cairo","فيفاء"),document.fonts.load("600 45px Outfit")]),await this.load(8);let e=this.renderer=new Ah({canvas:Gt("world"),powerPreference:"high-performance",alpha:!1,antialias:!1}),i=this.scene=new Xn;(this.cam=new di(60,this.display.w/this.display.h,.165,6450)).layers.enable(1),this.atm=new Kh(i,e),this.touch&&this.atm.sun.shadow.mapSize.set(1536,1536),this.pipe=new $h(e),this.size(),await this.load(17);let r=new Nu;i.add(r),Ov(r,void 0,this.touch),await this.load(35),this.track=nx(r),this.circuit=sx(r,this.ui),qv(r),await this.load(52),px(r),this.forest=Vv(r),r.seal(i,this.atm.sun),await this.load(72),this.compact=this.touch?new nu(i,!0,r):null,this.fx=new ku(i),this.shower=new Dh(i,St),this.cars=Array.from({length:6},(o,a)=>new cl(i,[t.paint,1,4,2,3,5][a],a===0,!1,a)),this.car=this.cars[0],this.car.stripes.visible=!!t.stripe,this.ghostCar=new cl(i,2,!1,!0),this.configure(),this.cabin=new Iu(i,this.car,e),this.ref=new yu(e,i),this.bounce=new zh(e,St,this.lite||this.touch),this.clips=new Bu(this),this.inputs(),await this.load(84),this.menu(),this.changeLight(),this.prepareMotion(),this.draw(0),await this.load(100),this.audio.start(),Gt("load").style.opacity=0,Gt("load").style.pointerEvents="none",setTimeout(()=>Gt("load").hidden=!0,540),this.last=performance.now(),this.frame(this.last)}prepareMotion(){let t=new Xn,e=this.renderer,i=e.getRenderTarget();for(let n of[this.car.wheels[0].swept,this.fx.sparks[0],this.car.jets]){let r=n.isInstancedMesh?new xs(n.geometry,n.material,1):new Ye(n.geometry,n.material);t.add(r)}try{e.setRenderTarget(this.pipe.targets[0]),e.compile(t,this.cam,this.scene)}finally{e.setRenderTarget(i)}}async load(t){document.querySelector(".loader em").style.width=60+t*.4+"%",t===52&&(Gt("loading").textContent=this.s.ar?"إنشاء طريق السباق":"Shaping the switchbacks"),t===84&&(Gt("loading").textContent=this.s.ar?"تجهيز السيارة":"Preparing your car"),await O4()}syncAudio(){let t=this.audio;t.volume=(this.s.volume+1)*.2,t.entry.muted=t.muted=!this.s.audio}size(){let t=this.display.w,e=this.display.h,i=t/e,n=this.s.quality;this.cam.aspect=i,this.cam.clearViewOffset();let r=this.touch||i<1.1;this.portable=this.touch&&n<=1;let o=[this.portable?96e4:r?135e4:378e4,this.portable?624e3:108e4,r?186e4:425e4,r?315e4:835e4][n],a=pt(devicePixelRatio,Math.sqrt(o/(t*e)))*(n===0?this.scale:1);this.lite=this.portable||n===1||n===0&&this.scale<.78,this.pipe.size(se(t*a),se(e*a),this.lite?0:n===3?4:2)}changeLight(t=this.s.weather){let e=this.state,i=e==="menu"?Le(Ho,0,1.38):this.car.g.position.clone().add(V(0,1.41,0)),n=[...this.cars,this.ghostCar],r=n.map(o=>o.g.visible);n.forEach(o=>o.g.visible=!1),this.atm.set(t),this.atm.follow({position:i},this.time,i),this.compact?.reset(),this.forest.reset(),this.bounce.capture(this.scene),this.bounce.bake(this.atm),this.track.update(i,this.lite),this.forest.update(i,this.lite,this.portable),this.compact?.update(i,this.portable),md(St,this.car.g),this.ref.update(i),n.forEach((o,a)=>o.g.visible=r[a])}configure(){let{model:t,kit:e,rims:i}=this.s;this.car.kit=e,this.car.choose(t,(t+i)%3),this.car.livery(e),this.ghostCar.choose(t),this.cabin?.select(this.car),this.cars[1].choose((t+1)%3),this.cars[2].choose((t+2)%3),(this.state==="garage"||this.state==="menu")&&this.car.pose(Ht(Ho))}menu(){this.garage=null,this.clips?.stop(),this.clearTouch(),this.pads.auto(!1),this.state="menu",this.panel="",this.race=null,this.ghost=null,this.film=null,this.cam.clearViewOffset(),this.car.g.visible=!0,this.car.pose(Ht(Ho)),this.cars.slice(1).forEach(t=>t.g.visible=!1),this.ghostCar.g.visible=!1,this.fx.reset(),this.shake=0,this.zoom=0,this.ui.select=-1,this.ui.home(),this.ui.state(),this.circuit(this.s.mode%2===1?-1:1)}start(){let t=this.s;this.garage=null,this.clearTouch(),this.panel="",this.count=3,this.state="count",Gt("hud").classList.remove("quiet"),this.keys.delete("Enter"),this.keys.delete("Space"),this.clock=0,this.buffer=0,this.mountSide=1,this.shake=0,this.zoom=0,this.throttleFov=0,this.smoothedYaw=null,this.cam.clearViewOffset(),this.fx.reset();let e=t.mode%2===1?-1:1,i=this.race=new Hr(e,t.mode>=2,t.level,!!ss[t.weather].rain);this.circuit(e),this.film=new pl(i),this.recordKey="best-"+[t.mode,t.weather,t.level].join("-"),this.record=w0(this.recordKey),this.ghost=i.trial&&this.record?.data?new hl(this.record.data):null,this.pb=!1,this.saved=!1;let n=[1,4,2,3,5,0,6,7].filter(r=>r!==t.paint);for(let r=0;r<this.cars.length;r++){let o=this.cars[r];o.g.visible=r<i.cars.length,r&&o.paint.color.set(er[n[r-1]][1])}this.ui.ready(i),this.ui.state(),this.pose(),this.position(0),this.audio.event("begin"),this.last=performance.now(),this.gamepad&&this.s.audio&&setTimeout(()=>{this.s.audio&&this.audio.ctx?.state==="suspended"&&this.state==="count"&&!document.hidden&&this.ui.notice(this.ui.l("tapSound"),4400)},470)}finish(){this.clips.stop();let t=this.race,e=t.you.done;this.pb=!this.record||this.record.time>e,this.pb&&(this.record={time:e,splits:t.splits,data:t.trial?t.trace.data:void 0},this.saved=S0(this.recordKey,this.record)),this.pose(),this.state="result",this.panel="result",this.ui.state(),this.audio.event("win")}pose(){let t=this.race;for(let i of t.cars){let n=this.cars[i.id];n.g.visible=W(i.d-t.you.d)<335,n.g.visible&&n.pose(i.p,i.angle,i.lean,i.nod,i.steer,i.spin,i.brake||this.state==="count",i.boost,this.time,i.patches,i.v)}let e=this.ghost?.at(t.clock);if(this.ghostCar.g.visible=!1,e&&W(t.you.d-e.d)<242){let i=Math.hypot(e.d-t.you.d,e.x-t.you.x);if(i>2.4){let n=Ri(e.d,e.x,t.dir);this.ghostCar.g.visible=!0,this.ghostCar.ghostMat.opacity=rt(2.4,6.2,i)*.24,this.ghostCar.pose(n,e.angle)}}}pause(){this.panel||!["run","count"].includes(this.state)||(this.panel="pause",this.keys.clear(),this.clearTouch(),this.ui.state())}openCinema(t){let e=this.s.mode%2===1?-1:1,i=t?y2(e,!!ss[this.s.weather].rain):this.film;if(!i||i.last<.1)return;let n=this.movie=new Mu(i,t);this.movieActive=performance.now(),n.restore={state:this.state,panel:this.panel,race:this.race,ghost:this.ghost,shake:this.shake,zoom:this.zoom,throttleFov:this.throttleFov},this.state="cinema",this.panel="",this.ghost=null,this.shake=0,this.zoom=0,this.throttleFov=0,this.race=n.scene,this.mountSide=1,this.smoothedYaw=null,this.fx.reset(),!t&&n.restore.panel==="pause"&&n.seek(nt(0,n.duration-16));let r=[1,4,2,3,5,6,7,0].filter(o=>o!==this.s.paint);t&&this.cars.slice(1).forEach((o,a)=>o.paint.color.set(er[r[a]][1])),this.pose(),this.ui.movie(),this.ui.state(),this.last=performance.now()}closeCinema(){this.clips.stop();let t=this.movie;this.movie=null,this.fx.reset(),Object.assign(this,t.restore),this.state==="menu"?this.menu():(this.pose(),this.ui.state()),this.movieActive=0,this.last=performance.now()}back(){if(this.state==="garage"){this.menu();return}if(this.state==="cinema"){this.closeCinema();return}if(this.state==="photo")this.photo.restore(),this.state=this.photo.prev,this.panel=this.photo.panel,this.photo.film&&(this.movie=this.photo.film,this.movieActive=performance.now(),this.last=performance.now()),this.photo=null,this.car.g.visible=!0;else if(this.panel==="result"){this.menu();return}else if(this.panel==="credits")this.panel="guide";else if(this.panel==="pause")this.panel="";else if(this.panel)this.panel=this.state==="menu"?"":"pause";else if(this.state!=="menu"){this.pause();return}this.ui.select=-1,this.ui.state()}photoMode(){this.photo=new Tu(this),this.movie&&(this.photo.film=this.movie,this.photo.mode=3,this.photo.refresh(),this.movie=null),this.state="photo",this.panel="",this.car.g.visible=!0,this.ui.state()}savePhoto(){let t=this.photo?.highRes,e=Gt("world");try{if(t){let n=this.display.w>=this.display.h,r=pt((n?3840:2160)/this.display.w,(n?2160:3840)/this.display.h);this.pipe.size(se(this.display.w*r),se(this.display.h*r),2)}this.draw(0);let i=this.ui.l("gameTitle")+" – "+Date.now()+".png";e.toBlob(n=>{if(!n)return;let r=document.createElement("a");r.download=i,r.href=URL.createObjectURL(n),r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),12500)},"image/png")}finally{t&&(this.size(),this.draw(0),this.last=performance.now())}}action(t,e=1,i=""){if(this.state==="loading")return;if(this.clips?.open){this.clips.action(t);return}let n=this.s;if(this.audio.start(),t==="record"){this.clips.toggle();return}if(t==="library"){this.clips.review();return}t!=="audio"&&this.audio.tick(),t==="next"||t==="prev"?this.change("mode",t==="prev"?-1:1):t==="garage"&&this.state==="menu"?(this.garage=new zu(this),this.state="garage",this.ui.select=-1,this.ui.state()):t==="rotate"&&this.garage?this.garage.rotate():t==="angle"&&this.garage?this.garage.cue(e):t==="bars"?this.change("stripe",1):t==="carBack"||t==="carNext"?this.change("model",t==="carBack"?-1:1):t==="conditions"?this.change("weather",1):t==="paint"?this.change("paint",e-n.paint):t==="lang"?this.change("ar",1):t==="audio"?this.change("audio",1):t==="option"?this.change(i,e):t==="full"?this.display.toggle():t==="play"||t==="restart"?(this.touch&&t==="play"&&this.display.fullscreen(),this.start()):t==="autoGas"?this.pads.auto(!this.pads.autoGas):t==="wipe"&&this.state==="run"&&this.s.view===5?this.fx.glass.startSweep():t==="recover"&&this.panel==="pause"&&this.state==="run"?(this.race.reset(),this.back()):t==="guide"||t==="setup"||t==="credits"?(this.panel=t,this.ui.state()):t==="back"||t==="resume"?this.back():t==="pause"?this.pause():t==="menu"?this.menu():t==="photo"?this.photoMode():t==="lens"?this.change("view",1):t==="save"?this.savePhoto():t==="picture"&&this.photo?this.photo.action(i,e):t==="preview"||t==="replay"?this.openCinema(t==="preview"):t==="toggle"&&this.movie?(this.movie.time>=this.movie.duration&&this.movie.seek(0),this.movie.playing=!this.movie.playing):t==="filmCam"&&this.movie&&(this.movie.style=(this.movie.style+1)%9)}change(t,e){let i=M0[t],n=this.s;if(n[t]=(n[t]+e+i)%i,t==="ar"&&(n.languageChosen=!0,this.ui.lang(),this.circuit(n.mode%2===1?-1:1),this.race)){let r=this.ui.select;this.ui.ready(this.race),this.ui.select=r}(t==="model"||t==="rims")&&this.configure(),t==="kit"&&this.car.livery(n.kit),t==="paint"&&(this.car.paint.color.set(er[n.paint][1]),this.cabin.select(this.car)),t==="stripe"&&(this.car.stripes.visible=!!n.stripe),t==="weather"&&this.changeLight(),t==="quality"&&(this.scale=1,this.size()),t==="mode"&&this.circuit(n.mode%2===1?-1:1),t==="view"&&!this.panel&&this.ui.notice(this.ui.choice("view")),this.syncAudio(),t==="audio"&&n.audio&&this.audio.start(),t!=="ar"&&this.ui.home(),S0("settings",n),this.panel==="setup"&&this.ui.dialog(!0)}dispatchMenu(t){let e=this.ui,i=document.activeElement,n=i?.dataset?.a;if(t==="Escape"){this.back();return}if(t==="ArrowUp"||t==="ArrowDown"){e.focus(t==="ArrowUp"?-1:1);return}if(t==="ArrowLeft"||t==="ArrowRight"){let r=t==="ArrowRight"?1:-1;if(this.panel==="setup"){if(!i?.dataset?.id){e.focus(0);return}this.action("option",r,i.dataset.id)}else!this.panel&&this.state==="menu"&&this.action(r===1?"next":"prev");return}(t==="Enter"||t==="Space")&&(n&&!i.closest("[hidden]")&&i.offsetWidth&&document.activeElement===i?i.click():!this.panel&&this.state==="menu"?this.action("play"):this.panel==="pause"||this.panel==="guide"||this.panel==="credits"||this.panel==="setup"?this.action("back"):this.panel==="result"&&this.action("restart"))}command(t){if(this.state!=="loading"){if(this.clips?.open){if(t==="Escape")this.clips.close();else if(t==="ArrowLeft"||t==="ArrowRight")this.clips.action(t==="ArrowLeft"?"older":"newer");else if(t==="Enter"||t==="Space"){let e=document.activeElement;e?.matches("#clips button")?e.click():this.clips.video.paused?this.clips.video.play().catch(()=>{}):this.clips.video.pause()}return}if(t==="KeyO"&&(!this.panel||this.clips?.active)&&this.state!=="photo"){this.action("record");return}if(t==="KeyM"){this.action("audio");return}if(t==="KeyF"){this.action("full");return}if(t==="KeyX"&&!this.panel&&this.state==="run"&&this.s.view===5&&!this.input.look){this.fx.glass.startSweep();return}if(this.state==="garage"){t==="Escape"||t==="Backspace"||t==="KeyV"?this.back():t==="ArrowLeft"||t==="ArrowRight"?this.change("model",t==="ArrowLeft"?-1:1):t==="KeyC"?this.action("angle"):t==="KeyT"?this.action("conditions"):t==="KeyP"?this.action("save"):t==="KeyL"?this.change("kit",1):t==="KeyR"?this.change("rims",1):t==="KeyX"?this.action("bars"):t==="KeyZ"?this.action("rotate"):t==="Enter"&&!document.activeElement?.closest("#garage")?this.action("play"):this.dispatchMenu(t);return}if(this.state==="cinema"){this.movieActive=performance.now();let e=this.movie;(t==="Escape"||t==="Backspace")&&this.back(),t==="KeyC"&&this.action("filmCam"),t==="KeyV"&&this.photoMode(),(t==="Digit5"||t==="Digit6")&&(e.style=Number(t.slice(-1))),t==="KeyH"&&(e.hide=!e.hide),(t==="Enter"||t==="Space"||t==="KeyP")&&this.action("toggle"),(t==="ArrowLeft"||t==="ArrowRight")&&e.seek(e.time+(t==="ArrowLeft"?-5:5));return}if(this.state==="photo"){(t==="Escape"||t==="KeyP")&&this.back(),t==="KeyH"&&(Gt("photoHud").hidden=!Gt("photoHud").hidden),t==="Enter"&&this.savePhoto(),t==="KeyT"&&this.photo.action("sky"),t==="KeyK"&&this.photo.action("resolution"),t==="KeyI"&&this.photo.action("indirect"),t==="KeyC"&&this.photo.action("mode"),t==="KeyB"&&this.photo.action("lens"),(t==="BracketLeft"||t==="BracketRight")&&this.photo.action("exp",t==="BracketRight"?1:-1);return}if(t==="KeyP"||t==="Escape"){this.back();return}if(this.panel||this.state==="menu"){t==="KeyV"&&!this.panel?this.action("garage"):t==="KeyH"&&!this.panel?this.action("guide"):t==="KeyG"&&!this.panel?this.action("setup"):t==="KeyT"&&!this.panel?this.action("conditions"):this.dispatchMenu(t);return}t==="KeyC"&&this.change("view",1),/^Digit[1-6]$/.test(t)&&this.change("view",Number(t.slice(-1))-1-this.s.view),t==="KeyH"&&this.state==="run"&&Gt("hud").classList.toggle("quiet"),t==="KeyV"&&this.state==="run"&&(this.pause(),this.photoMode()),t==="KeyR"&&this.state==="run"&&this.race.reset()}}clearTouch(){this.pads?.clear()}inputs(){this.pads=new Vu(this);let t=()=>{this.display.update()&&(this.clearTouch(),this.photo?.pointers.clear(),this.garage?.pointers.clear(),this.size())};addEventListener("resize",t),window.visualViewport?.addEventListener("resize",t),screen.orientation?.addEventListener?.("change",()=>requestAnimationFrame(t)),t(),document.addEventListener("visibilitychange",()=>{this.clips.sync(),document.hidden?(this.keys.clear(),this.pause(),this.audio.entry.ctx?.suspend().catch(()=>{})):(this.audio.start(),this.last=performance.now())}),addEventListener("blur",()=>{this.keys.clear(),this.clearTouch(),this.pause()}),addEventListener("keydown",i=>{if(i.ctrlKey||i.altKey||i.metaKey)return;let n=i.code;n==="Enter"&&i.target.closest?.("#card.credits a")||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter","Escape"].includes(n)&&i.preventDefault(),!i.repeat&&(this.keys.add(n),this.audio.start(),this.command(n)))}),addEventListener("keyup",i=>this.keys.delete(i.code)),document.addEventListener("click",i=>{let n=i.target.closest("button[data-a]");if(!n)return;let r=n.dataset.a,o=(r==="picture"||r==="paint")&&n.dataset.n?Number(n.dataset.n):i.target.closest(".backOpt")?-1:1;!i.detail&&n.dataset.id&&(o=1),n.matches(".opt")&&(this.ui.select=this.ui.list().indexOf(n)),n.dataset.tone!==void 0&&(o=Number(n.dataset.tone)),i.detail&&n.blur(),this.action(r,o,n.dataset.id)}),document.addEventListener("pointerdown",i=>{if(this.clips.open)return;this.movie&&(this.movieActive=performance.now(),this.movie.hide=!1);let n=i.target.closest("button[data-key]");n?this.pads.down(i,n):this.garage&&!i.target.closest("button,#carBar,.garageTop")?(this.garage.down(this.display.event(i)),this.display.stage.setPointerCapture?.(i.pointerId)):this.state==="photo"&&!i.target.closest("button")&&this.photo.pointerDown(this.display.event(i))});let e=i=>{this.pads.release(i.pointerId),this.photo?.pointers.delete(i.pointerId),this.garage?.pointers.delete(i.pointerId)};addEventListener("pointerup",e),addEventListener("pointercancel",e),Gt("scrub").addEventListener("input",()=>{this.movie&&(this.movie.seek(this.movie.duration*Gt("scrub").value/1e3),this.fx.reset())}),addEventListener("pointermove",i=>{this.movieActive=performance.now(),!this.clips.open&&(this.garage&&this.garage.move(this.display.event(i)),this.pads.move(i),this.photo&&this.photo.pointerMove(this.display.event(i)))}),addEventListener("wheel",i=>{this.clips.open||(this.garage&&this.garage.magnify(Jn(i.deltaY*.001)),this.state==="photo"&&(this.photo.move(),this.photo.dist=lt(this.photo.dist+i.deltaY*.009,2.93,24)))},{passive:!0}),Gt("world").addEventListener("webglcontextlost",i=>{i.preventDefault(),this.pause(),this.ui.notice(this.ui.l("restoring"))}),Gt("world").addEventListener("webglcontextrestored",()=>this.changeLight())}controls(){let t=this.keys,e=h=>t.has(h)||[...this.touches.values()].includes(h),i=+(e("ArrowRight")||e("KeyD"))-+(e("ArrowLeft")||e("KeyA")),n=+(e("ArrowUp")||e("KeyW")),r=+(e("ArrowDown")||e("KeyS")),o=e("ShiftLeft")||e("ShiftRight"),a=e("Space"),l=e("KeyQ"),c;try{c=Array.from(navigator.getGamepads?.()||[]).find(h=>h?.connected)}catch{}if(this.gamepad=!!c,c){let h=c.axes[0]||0,u=p=>!!c.buttons[p]?.pressed,d=this.panel||this.state==="menu"||this.state==="garage",f=this.state==="cinema"||this.state==="photo"?[[0,"Enter"],[1,"Escape"],[3,"KeyC"],[9,"KeyP"]]:d?[[0,"Enter"],[1,"Escape"],[3,"KeyV"],[9,"Enter"],[12,"ArrowUp"],[13,"ArrowDown"],[14,"ArrowLeft"],[15,"ArrowRight"]]:[[1,"KeyR"],[3,"KeyC"],[5,"KeyX"],[9,"KeyP"]];for(let[p,v]of f)u(p)&&!this.padKeys[p]&&this.command(v);this.padKeys=c.buttons.map(p=>p.pressed),W(h)>.12&&(i=Math.sign(h)*((W(h)-.12)/.88)**1.26),n=nt(n,c.buttons[7]?.value||0),r=nt(r,c.buttons[6]?.value||0),o||=u(2),a||=u(0),l||=u(4)}this.touch&&(r?n=0:(this.pads.autoGas||[...this.touches.values()].some(h=>h==="ShiftLeft"||h==="Space"))&&(n=1)),this.input={gas:n,brake:r,turn:i,drift:a,boost:o,look:l}}position(t){let e=this.cam,i=this.state,n=this.display.w/this.display.h,r=n<=1.1;if(e.clearViewOffset(),this.cabin.g.visible=!1,St.uSeat.value=0,i==="garage")this.followAt=this.garage.place(e,t);else if(i==="menu"||i==="result"){let o=i==="menu",a=o?Ht(Ho):this.race.you.p,l=this.time*.27,c=a.yaw+(o?.674+.064*Z(l):-.675+.082*Z(l)),h=o?8.02+.145*ft(l*.819):7.88,u=1.71+.115*ft(l*.65);r?h=6.4:o&&this.touch&&(h=8.48);let d=V(a.x,a.y,a.z);e.position.copy(d).addScaledVector(xl(c),-h),e.position.y+=u-h*a.grade*ft(c-a.yaw),e.fov=r?2*Math.atan(3.25/(h*n))/Ss:2*Math.atan(1.777/n*Math.tan(19.65*Ss))/Ss,e.lookAt(d.clone().add(V(0,.728,0)));let f=(this.s.ar?1:-1)*(r?0:o?.144:.173);e.setViewOffset(this.display.w,this.display.h,this.display.w*f,-this.display.h*(r?-.001:this.touch&&o?-.032:.028),this.display.w,this.display.h),this.followAt=d}else if(i==="cinema"&&this.movie.view()<0)this.car.g.visible=!0,this.followAt=this.movie.camera(e);else if(i==="photo"){let o=this.race.you;this.photo.place(e,o.p,o,t,r)}else{let o=this.race,a=o.you,l=a.p,c=i==="cinema"?this.movie.view():this.s.view,h=a.v,u=i==="count"?rt(.33,2.87,this.count):0,d=this.input.look&&this.state==="run",f=c>=2&&!d&&u===0;this.car.g.visible=!f||c===2||c===4;let p=c===1,v=c===2,g=d?6.32:f?v?-1.013:-2.32:p?9.19:7.19,m=f?v?1.28:.83:p?3.66:2.76,x=lt(h/57),_=f?v?71:76:p?56:54;_+=x*7.1+this.zoom*6.3,r&&(_=pt(94,_+19.2),f||(g+=1.6,m+=.51));let b=l.yaw+(d?Rt:0),T=Ri(a.d+(d?-1:1)*(9+h*.068),a.x,o.dir),y=lt(Xs(T.yaw-l.yaw)*.32,-.16,.16),M=b+a.angle*(f?.26:.13)+y;(this.smoothedYaw===null||W(Xs(this.smoothedYaw-M))>1.2)&&(this.smoothedYaw=M),this.smoothedYaw+=Xs(M-this.smoothedYaw)*(1-Jn(-16*t));let A=this.smoothedYaw,S=b+(d?0:a.angle*.22-y*.28),w=l.grade*(d?-1:1),E=it(w,T.grade*(d?-1:1),.4),C=f?v?-.078:-.025:p?-.146:-.144,R=(Z(this.time*159)+Z(this.time*193)*.5)*(.004*x+.022*this.zoom+.13*this.shake),P=ft(this.time*127)*this.shake*.22,D=V(l.x,l.y,l.z);e.position.copy(D).addScaledVector(xl(f&&v?b+a.angle:S),-g),e.position.y+=m-g*w+R,e.position.x+=l.rx*P,e.position.z+=l.rz*P;let U=e.position.clone().addScaledVector(xl(A),12);if(U.y+=(C+E)*12+a.nod*.27,u>0){let O=l.yaw-.76*u,z=D.clone().addScaledVector(xl(O),-6.54);z.y+=1.52-l.grade*5,e.position.lerp(z,u),U.lerp(V(l.x,l.y+.84,l.z),u),_=it(_,r?78:46,u)}if(e.fov=_,e.lookAt(U),e.rotateZ(l.bank*(f?.84:.34)*(d?-1:1)-a.lean*.26+this.shake*.016*Z(this.time*67)),f&&c===5&&this.cabin.pose(e,o,this.car,this.time,R,r,this.zoom,y),f&&c===4&&(this.mountSide=S2(e,o,this.car.g.quaternion,this.mountSide,R,r,this.zoom)),!this.panel&&(i==="run"||i==="cinema"&&this.movie.playing)){let z=(a.brake?0:lt(a.throttle))*rt(0,5,h)*(2.6+2.8*rt(6,47,h)),H=z>this.throttleFov?6.5:a.brake?6:3.8;this.throttleFov=oi(this.throttleFov,z,H,t)}if(!d&&i!=="count"){let O=r?.54:c===5?.68:f?.8:1;e.fov+=this.throttleFov*O*(1-.44*this.zoom)}this.followAt=D.clone().addScaledVector(xl(b),21)}e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}events(){let t=this.race,e=i=>this.ui.l(i);for(let i of t.events){if(i.name==="split"){let n=this.record?.splits?.[i.arg-1],r=n?t.splits[i.arg-1]-n:0,o=n?(r<0?"−":"+")+W(r).toFixed(2)+" "+e("sec").toUpperCase():Vn(t.clock,!0);this.ui.message(e("split")+" 0"+i.arg+"  /  "+o,"+23%  "+e("boost"),r>.01?"#ffb260":"var(--mint)")}else i.name==="wall"||i.name==="hit"?(this.shake=i.name==="wall"?.68:.365,this.fx.hit(t.you,i.arg)):i.name==="drift"?this.ui.message(e("drift")+"  "+i.arg+" "+e("m"),e("boost")+" +","var(--mint)"):i.name==="reset"&&this.ui.notice(e("recover"));this.audio.event(i.name,i.arg)}t.events.length=0}simulate(t){if(this.state==="count"){let e=Math.ceil(this.count);this.count-=t,this.count<=0?(this.state="run",this.audio.event("go")):Math.ceil(this.count)!==e&&e<4&&this.audio.event("count")}if(this.state==="run"){this.buffer+=t;let e=this.race,i=e.you,n=i.boost;for(;this.buffer>=T0&&!i.done;)e.tick(T0,this.input),this.film.write(e),this.buffer-=T0;if(i.boost&&!n&&this.audio.event("boost"),this.events(),this.shake=oi(this.shake,0,7,t),this.zoom=oi(this.zoom,i.boost?1:0,i.boost?6:3.6,t),this.fx.drive(this.race,t,this.lite),this.pose(),i.done){this.finish();return}}(this.state==="count"||this.state==="run")&&this.ui.hud(t)}draw(t){this.position(t),md(St,this.car.g,this.cars),wv(this.race?this.race.cars.map((h,u)=>({s:ln(h.d,h.dir),x:h.x*h.dir,angle:h.angle*h.dir,dir:h.dir,boost:h.boost,brake:h.brake,model:this.cars[u].model})):[{s:Ho,x:0,angle:0,dir:1}]);let e=this.cam,i=this.followAt;this.atm.follow(e,this.time,i),this.track.update(e.position,this.lite),this.forest.update(e.position,this.lite,this.portable),this.compact?.update(e.position,this.portable),this.compact?.secondary(!0);let n=.672*this.pipe.h*W(e.projectionMatrix.elements[5]);for(let h of this.cars)h.detail(e.position,n*(this.lite?.46:.698),this.lite,!0);let r=this.state==="run",o=this.race?.you;this.shower.move(o,r||this.state==="cinema"&&this.movie.view()>=0,this.lite),this.cabin.wipers.pose(this.fx.glass.sweep),this.cabin.renderBehind(this.car,this.atm.sky,this.time,this.lite),this.ref.capture(this.car,this.atm.sky,this.lite?1:this.s.quality),this.pipe.mirror.render(this.scene,e,o?ln(o.d,o.dir):Ho,o?o.x*o.dir:0,this.track.surf,this.atm.sky),this.compact?.secondary(!1);for(let h of this.cars)h.detail(e.position,n,this.lite);let a=this.state==="cinema"&&this.movie.playing,l=this.s.motion&&t>0&&!this.panel&&(r||a),c=a?this.movie.style*100+this.movie.clip.cam+1e3:r?this.s.view+(this.input.look?50:0):0;this.pipe.draw(this.scene,e,this.cars,l?this.race.clock:-1,c*2+(this.mountSide===1?1:0),r?this.zoom:0,this.atm.sun),this.clips?.frame()}frame(t){let e=(t-this.last)*.001;if(this.clips.open){this.last=t,requestAnimationFrame(o=>this.frame(o));return}let i=lt(e,0,.098);this.last=t,this.controls(),this.clips.sync();let n=this.state==="run"||this.state==="count";if(this.state!=="photo"&&(!this.panel||this.state==="result")&&(!this.movie||this.movie.playing)&&(this.time+=i),n&&!this.panel&&this.simulate(i),this.movie){let o=this.movie.clip;this.movie.tick(i),o!==this.movie.clip&&(this.smoothedYaw=null,this.mountSide=this.movie.preview&&this.race.dir===1&&this.race.you.d<1300?-1:1),this.movie.playing&&this.fx.drive(this.race,i,this.lite),this.pose(),this.ui.movie()}this.fx.glass.triggered&&(this.cabin.g.visible&&!this.panel&&this.state!=="photo"&&this.audio.event("wipe"),this.fx.glass.triggered=!1),this.audio.update(this.race,this.movie?{gas:this.race.you.throttle}:this.input,n||!!this.movie,!!this.panel||this.state==="photo"||!!(this.movie&&!this.movie.playing),i,this.movie?nt(0,this.movie.view()):this.s.view,this.movie?this.cam.position.distanceTo(this.car.g.position):7,this.mountSide,St.uShower.value),(!(this.panel||this.state==="menu"||this.state==="result")||!this.lastDraw||t-this.lastDraw>=31)&&(this.draw(i),this.lastDraw=t),this.s.quality===0&&n&&!this.panel&&e>0&&e<.25&&(this.perfAge+=e,this.frames++,this.perfAge>2.2&&(this.frames/this.perfAge<48&&this.scale>.65&&(this.scale=nt(.65,this.scale-.13),this.size()),this.frames=0,this.perfAge=0)),requestAnimationFrame(o=>this.frame(o))}},U2=new A0;U2.init().catch(s=>{console.error(s.stack||s),Gt("loading").textContent=U2.ui.l("noGraphics")});})();
