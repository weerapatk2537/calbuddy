/* CalBuddy avatar. Source: src/avatar.src.js. Includes three.js r170, MIT License, see src/THREE-LICENSE.txt */
var Zl=0,fc=1,$l=2;var yl=1,jo=2,Fn=3,ni=0,Ke=1,fn=2,ti=0,Xi=1,pc=2,mc=3,gc=4,Jl=5,mi=100,Kl=101,Ql=102,jl=103,th=104,eh=200,nh=201,ih=202,sh=203,Ia=204,Pa=205,rh=206,ah=207,oh=208,ch=209,lh=210,hh=211,uh=212,dh=213,fh=214,La=0,Da=1,Ua=2,$i=3,Na=4,Fa=5,Oa=6,Ba=7,Ml=0,ph=1,mh=2,ei=0,gh=1,_h=2,xh=3,tc=4,vh=5,yh=6,Mh=7;var Sl=300,Ji=301,Ki=302,za=303,ka=304,Wr=306,Va=1e3,xi=1001,Ha=1002,yn=1003,Sh=1004;var zs=1005;var En=1006,$r=1007;var vi=1008;var Vn=1009,bl=1010,wl=1011,Rs=1012,ec=1013,yi=1014,Bn=1015,Bs=1016,nc=1017,ic=1018,Qi=1020,El=35902,Tl=1021,Al=1022,vn=1023,Cl=1024,Rl=1025,qi=1026,ji=1027,Il=1028,sc=1029,Pl=1030,rc=1031;var ac=1033,hr=33776,ur=33777,dr=33778,fr=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,$a=37496,Ja=37808,Ka=37809,Qa=37810,ja=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,co=37820,lo=37821,pr=36492,ho=36494,uo=36495,Ll=36283,fo=36284,po=36285,mo=36286;var mr=2300,go=2301,Jr=2302,_c=2400,xc=2401,vc=2402;var bh=3200,wh=3201;var Dl=0,Eh=1,jn="",rn="srgb",os="srgb-linear",Xr="linear",Ae="srgb";var Ri=7680;var yc=519,Th=512,Ah=513,Ch=514,Ul=515,Rh=516,Ih=517,Ph=518,Lh=519,Mc=35044;var Sc="300 es",zn=2e3,gr=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kr=Math.PI/180,_o=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Dh(i,t){return(i%t+t)%t}function Qr(i,t,e){return(1-e)*i+e*t}function _s(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],p=n[2],u=n[5],g=n[8],v=s[0],_=s[3],f=s[6],P=s[1],C=s[4],w=s[7],W=s[2],U=s[5],F=s[8];return r[0]=a*v+o*P+l*W,r[3]=a*_+o*C+l*U,r[6]=a*f+o*w+l*F,r[1]=h*v+c*P+d*W,r[4]=h*_+c*C+d*U,r[7]=h*f+c*w+d*F,r[2]=p*v+u*P+g*W,r[5]=p*_+u*C+g*U,r[8]=p*f+u*w+g*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,p=o*l-c*r,u=h*r-a*l,g=e*d+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*h-c*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(jr.makeScale(t,e)),this}rotate(t){return this.premultiply(jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jr=new he;function Nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){let i=_r("canvas");return i.style.display="block",i}var bc={};function bs(i){i in bc||(bc[i]=!0,console.warn(i))}function Nh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Oh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var be={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ae&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ae&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?Xr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wc=[.64,.33,.3,.6,.15,.06],Ec=[.2126,.7152,.0722],Tc=[.3127,.329],Ac=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be.define({[os]:{primaries:wc,whitePoint:Tc,transfer:Xr,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:Ec,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:wc,whitePoint:Tc,transfer:Ae,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:Ec,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Ii,xo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ii===void 0&&(Ii=_r("canvas")),Ii.width=t.width,Ii.height=t.height;let n=Ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bh=0,xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ta(s[a].image)):r.push(ta(s[a]))}else r=ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zh=0,pn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=En,a=vi,o=vn,l=Vn,h=i.DEFAULT_ANISOTROPY,c=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=cs(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Sl;pn.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],p=l[1],u=l[5],g=l[9],v=l[2],_=l[6],f=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-_)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+_)<.1&&Math.abs(h+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(h+1)/2,w=(u+1)/2,W=(f+1)/2,U=(c+p)/4,F=(d+v)/4,z=(g+_)/4;return C>w&&C>W?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=U/n,r=F/n):w>W?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=U/s,r=z/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=F/r,s=z/r),this.set(n,s,r,e),this}let P=Math.sqrt((_-g)*(_-g)+(d-v)*(d-v)+(p-c)*(p-c));return Math.abs(P)<.001&&(P=1),this.x=(_-g)/P,this.y=(d-v)/P,this.z=(p-c)/P,this.w=Math.acos((h+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],p=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==p||h!==u||c!==g){let _=1-o,f=l*p+h*u+c*g+d*v,P=f>=0?1:-1,C=1-f*f;if(C>Number.EPSILON){let W=Math.sqrt(C),U=Math.atan2(W,f*P);_=Math.sin(_*U)/W,o=Math.sin(o*U)/W}let w=o*P;if(l=l*_+p*w,h=h*_+u*w,c=c*_+g*w,d=d*_+v*w,_===1-o){let W=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=W,h*=W,c*=W,d*=W}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+c*d+l*u-h*p,t[e+1]=l*g+c*p+h*d-o*u,t[e+2]=h*g+c*u+o*p-l*d,t[e+3]=c*g-o*d-l*p-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),p=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*c*d+h*u*g,this._y=h*u*d-p*c*g,this._z=h*c*g+p*u*d,this._w=h*c*d-p*u*g;break;case"YXZ":this._x=p*c*d+h*u*g,this._y=h*u*d-p*c*g,this._z=h*c*g-p*u*d,this._w=h*c*d+p*u*g;break;case"ZXY":this._x=p*c*d-h*u*g,this._y=h*u*d+p*c*g,this._z=h*c*g+p*u*d,this._w=h*c*d-p*u*g;break;case"ZYX":this._x=p*c*d-h*u*g,this._y=h*u*d+p*c*g,this._z=h*c*g-p*u*d,this._w=h*c*d+p*u*g;break;case"YZX":this._x=p*c*d+h*u*g,this._y=h*u*d+p*c*g,this._z=h*c*g-p*u*d,this._w=h*c*d-p*u*g;break;case"XZY":this._x=p*c*d-h*u*g,this._y=h*u*d-p*c*g,this._z=h*c*g+p*u*d,this._w=h*c*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],p=n+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new B,Rc=new si,Mi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Vs.subVectors(this.max,xs),Pi.subVectors(t.a,xs),Li.subVectors(t.b,xs),Di.subVectors(t.c,xs),Yn.subVectors(Li,Pi),Zn.subVectors(Di,Li),ci.subVectors(Pi,Di);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-ci.z,ci.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,ci.z,0,-ci.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-ci.y,ci.x,0];return!na(e,Pi,Li,Di,Vs)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Pi,Li,Di,Vs))?!1:(Hs.crossVectors(Yn,Zn),e=[Hs.x,Hs.y,Hs.z],na(e,Pi,Li,Di,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pn=[new B,new B,new B,new B,new B,new B,new B,new B],gn=new B,ks=new Mi,Pi=new B,Li=new B,Di=new B,Yn=new B,Zn=new B,ci=new B,xs=new B,Vs=new B,Hs=new B,li=new B;function na(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){li.fromArray(i,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),h=e.dot(li),c=n.dot(li);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var kh=new Mi,vs=new B,ia=new B,Is=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(ia)),this.expandByPoint(vs.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new B,sa=new B,Gs=new B,$n=new B,ra=new B,Ws=new B,aa=new B,Mo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sa.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(sa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gs),o=$n.dot(this.direction),l=-$n.dot(Gs),h=$n.lengthSq(),c=Math.abs(1-a*a),d,p,u,g;if(c>0)if(d=a*l-o,p=a*o-l,g=r*c,d>=0)if(p>=-g)if(p<=g){let v=1/c;d*=v,p*=v,u=d*(d+a*p+2*o)+p*(a*d+p+2*l)+h}else p=r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+h;else p=-r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+h;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+h):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+h):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+h);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sa).addScaledVector(Gs,p),u}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){ra.subVectors(e,t),Ws.subVectors(n,t),aa.crossVectors(ra,Ws);let a=this.direction.dot(aa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,t);let l=o*this.direction.dot(Ws.crossVectors($n,Ws));if(l<0)return null;let h=o*this.direction.dot(ra.cross($n));if(h<0||l+h>a)return null;let c=-o*$n.dot(aa);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(t,e,n,s,r,a,o,l,h,c,d,p,u,g,v,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,d,p,u,g,v,_)}set(t,e,n,s,r,a,o,l,h,c,d,p,u,g,v,_){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=v,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),a=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*c,u=a*d,g=o*c,v=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=u+g*h,e[5]=p-v*h,e[9]=-o*l,e[2]=v-p*h,e[6]=g+u*h,e[10]=a*l}else if(t.order==="YXZ"){let p=l*c,u=l*d,g=h*c,v=h*d;e[0]=p+v*o,e[4]=g*o-u,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=u*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*c,u=l*d,g=h*c,v=h*d;e[0]=p-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*c,e[9]=v-p*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*c,u=a*d,g=o*c,v=o*d;e[0]=l*c,e[4]=g*h-u,e[8]=p*h+v,e[1]=l*d,e[5]=v*h+p,e[9]=u*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=v-p*d,e[8]=g*d+u,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*d+g,e[10]=p-v*d}else if(t.order==="XZY"){let p=a*l,u=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=p*d+v,e[5]=a*c,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*c,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vh,t,Hh)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Jn.crossVectors(n,cn),Jn.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Jn.crossVectors(n,cn)),Jn.normalize(),Xs.crossVectors(cn,Jn),s[0]=Jn.x,s[4]=Xs.x,s[8]=cn.x,s[1]=Jn.y,s[5]=Xs.y,s[9]=cn.y,s[2]=Jn.z,s[6]=Xs.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],p=n[9],u=n[13],g=n[2],v=n[6],_=n[10],f=n[14],P=n[3],C=n[7],w=n[11],W=n[15],U=s[0],F=s[4],z=s[8],b=s[12],M=s[1],L=s[5],Y=s[9],X=s[13],K=s[2],st=s[6],J=s[10],it=s[14],Q=s[3],j=s[7],St=s[11],Bt=s[15];return r[0]=a*U+o*M+l*K+h*Q,r[4]=a*F+o*L+l*st+h*j,r[8]=a*z+o*Y+l*J+h*St,r[12]=a*b+o*X+l*it+h*Bt,r[1]=c*U+d*M+p*K+u*Q,r[5]=c*F+d*L+p*st+u*j,r[9]=c*z+d*Y+p*J+u*St,r[13]=c*b+d*X+p*it+u*Bt,r[2]=g*U+v*M+_*K+f*Q,r[6]=g*F+v*L+_*st+f*j,r[10]=g*z+v*Y+_*J+f*St,r[14]=g*b+v*X+_*it+f*Bt,r[3]=P*U+C*M+w*K+W*Q,r[7]=P*F+C*L+w*st+W*j,r[11]=P*z+C*Y+w*J+W*St,r[15]=P*b+C*X+w*it+W*Bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],p=t[10],u=t[14],g=t[3],v=t[7],_=t[11],f=t[15];return g*(+r*l*d-s*h*d-r*o*p+n*h*p+s*o*u-n*l*u)+v*(+e*l*u-e*h*p+r*a*p-s*a*u+s*h*c-r*l*c)+_*(+e*h*d-e*o*u-r*a*d+n*a*u+r*o*c-n*h*c)+f*(-s*o*c-e*l*d+e*o*p+s*a*d-n*a*p+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],p=t[10],u=t[11],g=t[12],v=t[13],_=t[14],f=t[15],P=d*_*h-v*p*h+v*l*u-o*_*u-d*l*f+o*p*f,C=g*p*h-c*_*h-g*l*u+a*_*u+c*l*f-a*p*f,w=c*v*h-g*d*h+g*o*u-a*v*u-c*o*f+a*d*f,W=g*d*l-c*v*l-g*o*p+a*v*p+c*o*_-a*d*_,U=e*P+n*C+s*w+r*W;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=P*F,t[1]=(v*p*r-d*_*r-v*s*u+n*_*u+d*s*f-n*p*f)*F,t[2]=(o*_*r-v*l*r+v*s*h-n*_*h-o*s*f+n*l*f)*F,t[3]=(d*l*r-o*p*r-d*s*h+n*p*h+o*s*u-n*l*u)*F,t[4]=C*F,t[5]=(c*_*r-g*p*r+g*s*u-e*_*u-c*s*f+e*p*f)*F,t[6]=(g*l*r-a*_*r-g*s*h+e*_*h+a*s*f-e*l*f)*F,t[7]=(a*p*r-c*l*r+c*s*h-e*p*h-a*s*u+e*l*u)*F,t[8]=w*F,t[9]=(g*d*r-c*v*r-g*n*u+e*v*u+c*n*f-e*d*f)*F,t[10]=(a*v*r-g*o*r+g*n*h-e*v*h-a*n*f+e*o*f)*F,t[11]=(c*o*r-a*d*r-c*n*h+e*d*h+a*n*u-e*o*u)*F,t[12]=W*F,t[13]=(c*v*s-g*d*s+g*n*p-e*v*p-c*n*_+e*d*_)*F,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*_-e*o*_)*F,t[15]=(a*d*s-c*o*s+c*n*l-e*d*l-a*n*p+e*o*p)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,p=r*h,u=r*c,g=r*d,v=a*c,_=a*d,f=o*d,P=l*h,C=l*c,w=l*d,W=n.x,U=n.y,F=n.z;return s[0]=(1-(v+f))*W,s[1]=(u+w)*W,s[2]=(g-C)*W,s[3]=0,s[4]=(u-w)*U,s[5]=(1-(p+f))*U,s[6]=(_+P)*U,s[7]=0,s[8]=(g+C)*F,s[9]=(_-P)*F,s[10]=(1-(p+v))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ui.set(s[0],s[1],s[2]).length(),a=Ui.set(s[4],s[5],s[6]).length(),o=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let h=1/r,c=1/a,d=1/o;return _n.elements[0]*=h,_n.elements[1]*=h,_n.elements[2]*=h,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),u,g;if(o===zn)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===gr)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn){let l=this.elements,h=1/(e-t),c=1/(n-s),d=1/(a-r),p=(e+t)*h,u=(n+s)*c,g,v;if(o===zn)g=(a+r)*d,v=-2*d;else if(o===gr)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ui=new B,_n=new Pe,Vh=new B(0,0,0),Hh=new B(1,1,1),Jn=new B,Xs=new B,cn=new B,Ic=new Pe,Pc=new si,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gh=0,Lc=new B,Ni=new si,Dn=new Pe,qs=new B,ys=new B,Wh=new B,Xh=new si,Dc=new B(1,0,0),Uc=new B(0,1,0),Nc=new B(0,0,1),Fc={type:"added"},qh={type:"removed"},Fi={type:"childadded",child:null},oa={type:"childremoved",child:null},en=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Tn,n=new si,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new he}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ys,qs,this.up):Dn.lookAt(qs,ys,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qh),oa.child=t,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Wh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Xh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new B(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new B,Un=new B,ca=new B,Nn=new B,Oi=new B,Bi=new B,Oc=new B,la=new B,ha=new B,ua=new B,da=new Ce,fa=new Ce,pa=new Ce,gi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Un.subVectors(n,e),ca.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Un),l=xn.dot(ca),h=Un.dot(Un),c=Un.dot(ca),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(h*l-o*c)*p,g=(a*c-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(da,r.x),a.addScaledVector(fa,r.y),a.addScaledVector(pa,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Un.subVectors(t,e),xn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),xn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),la.subVectors(t,n);let l=Oi.dot(la),h=Bi.dot(la);if(l<=0&&h<=0)return e.copy(n);ha.subVectors(t,s);let c=Oi.dot(ha),d=Bi.dot(ha);if(c>=0&&d<=c)return e.copy(s);let p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Oi,a);ua.subVectors(t,r);let u=Oi.dot(ua),g=Bi.dot(ua);if(g>=0&&u<=g)return e.copy(r);let v=u*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(Bi,o);let _=c*g-u*d;if(_<=0&&d-c>=0&&u-g>=0)return Oc.subVectors(r,s),o=(d-c)/(d-c+(u-g)),e.copy(s).addScaledVector(Oc,o);let f=1/(_+v+p);return a=v*f,o=p*f,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Dh(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ma(a,r,t+1/3),this.g=ma(a,r,t),this.b=ma(a,r,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Fl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return be.fromWorkingColorSpace($e.copy(this),t),Math.round(Xe($e.r*255,0,255))*65536+Math.round(Xe($e.g*255,0,255))*256+Math.round(Xe($e.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=rn){be.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Ys);let n=Qr(Kn.h,Ys.h,e),s=Qr(Kn.s,Ys.s,e),r=Qr(Kn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new fe;fe.NAMES=Fl;var Yh=0,Si=class extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=cs(),this.name="",this.blending=Xi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Pa,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends Si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new B,Zs=new yt,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mc&&(t.usage=this.usage),t}};var Mr=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zh=0,dn=new Pe,ga=new en,zi=new B,ln=new Mi,Ms=new Mi,We=new B,Qe=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nl(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(ln.min,Ms.min),ln.expandByPoint(We),We.addVectors(ln.max,Ms.max),ln.expandByPoint(We)):(ln.expandByPoint(Ms.min),ln.expandByPoint(Ms.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)We.fromBufferAttribute(o,h),l&&(zi.fromBufferAttribute(t,h),We.add(zi)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new B,l[z]=new B;let h=new B,c=new B,d=new B,p=new yt,u=new yt,g=new yt,v=new B,_=new B;function f(z,b,M){h.fromBufferAttribute(n,z),c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),p.fromBufferAttribute(r,z),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),c.sub(h),d.sub(h),u.sub(p),g.sub(p);let L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(L),_.copy(d).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(L),o[z].add(v),o[b].add(v),o[M].add(v),l[z].add(_),l[b].add(_),l[M].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let z=0,b=P.length;z<b;++z){let M=P[z],L=M.start,Y=M.count;for(let X=L,K=L+Y;X<K;X+=3)f(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let C=new B,w=new B,W=new B,U=new B;function F(z){W.fromBufferAttribute(s,z),U.copy(W);let b=o[z];C.copy(b),C.sub(W.multiplyScalar(W.dot(b))).normalize(),w.crossVectors(U,b);let L=w.dot(l[z])<0?-1:1;a.setXYZW(z,C.x,C.y,C.z,L)}for(let z=0,b=P.length;z<b;++z){let M=P[z],L=M.start,Y=M.count;for(let X=L,K=L+Y;X<K;X+=3)F(t.getX(X+0)),F(t.getX(X+1)),F(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,h=new B,c=new B,d=new B;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),v=t.getX(p+1),_=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,_),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,_),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,p=new h.constructor(l.length*c),u=0,g=0;for(let v=0,_=l.length;v<_;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*c;for(let f=0;f<c;f++)p[g++]=h[u++]}return new qe(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let p=h[c],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){let u=h[d];c.push(u.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let p=0,u=d.length;p<u;p++)c.push(d[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new Pe,hi=new Mo,$s=new Is,zc=new B,Js=new B,Ks=new B,Qs=new B,_a=new B,js=new B,kc=new B,tr=new B,Ht=class extends en{constructor(t=new Qe,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(_a.fromBufferAttribute(d,t),a?js.addScaledVector(_a,c):js.addScaledVector(_a.sub(e),c))}e.add(js)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!($s.containsPoint(hi.origin)===!1&&(hi.intersectSphere($s,zc)===null||hi.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let _=p[g],f=a[_.materialIndex],P=Math.max(_.start,u.start),C=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let w=P,W=C;w<W;w+=3){let U=o.getX(w),F=o.getX(w+1),z=o.getX(w+2);s=er(this,f,t,n,h,c,d,U,F,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=g,f=v;_<f;_+=3){let P=o.getX(_),C=o.getX(_+1),w=o.getX(_+2);s=er(this,a,t,n,h,c,d,P,C,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let _=p[g],f=a[_.materialIndex],P=Math.max(_.start,u.start),C=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let w=P,W=C;w<W;w+=3){let U=w,F=w+1,z=w+2;s=er(this,f,t,n,h,c,d,U,F,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let _=g,f=v;_<f;_+=3){let P=_,C=_+1,w=_+2;s=er(this,a,t,n,h,c,d,P,C,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function $h(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;tr.copy(o),tr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(tr);return h<e.near||h>e.far?null:{distance:h,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,Js),i.getVertexPosition(l,Ks),i.getVertexPosition(h,Qs);let c=$h(i,t,e,n,Js,Ks,Qs,kc);if(c){let d=new B;gi.getBarycoord(kc,Js,Ks,Qs,d),s&&(c.uv=gi.getInterpolatedAttribute(s,o,l,h,d,new yt)),r&&(c.uv1=gi.getInterpolatedAttribute(r,o,l,h,d,new yt)),a&&(c.normal=gi.getInterpolatedAttribute(a,o,l,h,d,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new B,materialIndex:0};gi.getNormal(Js,Ks,Qs,p.normal),c.face=p,c.barycoord=d}return c}var hn=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],p=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(d,2));function g(v,_,f,P,C,w,W,U,F,z,b){let M=w/F,L=W/z,Y=w/2,X=W/2,K=U/2,st=F+1,J=z+1,it=0,Q=0,j=new B;for(let St=0;St<J;St++){let Bt=St*L-X;for(let re=0;re<st;re++){let ce=re*M-Y;j[v]=ce*P,j[_]=Bt*C,j[f]=K,h.push(j.x,j.y,j.z),j[v]=0,j[_]=0,j[f]=U>0?1:-1,c.push(j.x,j.y,j.z),d.push(re/F),d.push(1-St/z),it+=1}}for(let St=0;St<z;St++)for(let Bt=0;Bt<F;Bt++){let re=p+Bt+st*St,ce=p+Bt+st*(St+1),at=p+(Bt+1)+st*(St+1),gt=p+(Bt+1)+st*St;l.push(re,ce,gt),l.push(ce,at,gt),Q+=6}o.addGroup(u,Q,b),u+=Q,p+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Jh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ol(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Kh={clone:ts,merge:tn},Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Jh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},br=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new B,Vc=new yt,Hc=new yt,Je=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Hc),e.subVectors(Hc,Vc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ki=-90,Vi=1,So=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(ki,Vi,t,e);s.layers=this.layers,this.add(s);let r=new Je(ki,Vi,t,e);r.layers=this.layers,this.add(r);let a=new Je(ki,Vi,t,e);a.layers=this.layers,this.add(a);let o=new Je(ki,Vi,t,e);o.layers=this.layers,this.add(o);let l=new Je(ki,Vi,t,e);l.layers=this.layers,this.add(l);let h=new Je(ki,Vi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wr=class extends pn{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bo=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ti});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=En),new So(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xa=new B,tu=new B,eu=new he,On=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xa.subVectors(n,e).cross(tu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eu.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new Is,nr=new B,Ps=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],p=s[7],u=s[8],g=s[9],v=s[10],_=s[11],f=s[12],P=s[13],C=s[14],w=s[15];if(n[0].setComponents(l-r,p-h,_-u,w-f).normalize(),n[1].setComponents(l+r,p+h,_+u,w+f).normalize(),n[2].setComponents(l+a,p+c,_+g,w+P).normalize(),n[3].setComponents(l-a,p-c,_-g,w-P).normalize(),n[4].setComponents(l-o,p-d,_-v,w-C).normalize(),e===zn)n[5].setComponents(l+o,p+d,_+v,w+C).normalize();else if(e===gr)n[5].setComponents(o,d,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nu(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),o.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){let g=d[p],v=d[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,d[p]=v)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){let v=d[u];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Er=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=t/o,p=e/l,u=[],g=[],v=[],_=[];for(let f=0;f<c;f++){let P=f*p-a;for(let C=0;C<h;C++){let w=C*d-r;g.push(w,-P,0),v.push(0,0,1),_.push(C/o),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let P=0;P<o;P++){let C=P+h*f,w=P+h*(f+1),W=P+1+h*(f+1),U=P+1+h*f;u.push(C,w,U),u.push(w,W,U)}this.setIndex(u),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},iu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,su=`#ifdef USE_ALPHAHASH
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
#endif`,ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lu=`#ifdef USE_AOMAP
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
#endif`,hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uu=`#ifdef USE_BATCHING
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
#endif`,du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gu=`#ifdef USE_IRIDESCENCE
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
#endif`,_u=`#ifdef USE_BUMPMAP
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
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tu=`#define PI 3.141592653589793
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
} // validated`,Au=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Du="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wu=`#ifdef USE_GRADIENTMAP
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
}`,Xu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zu=`uniform bool receiveShadow;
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
#endif`,$u=`#ifdef USE_ENVMAP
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
#endif`,Ju=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,td=`PhysicalMaterial material;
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
#endif`,ed=`struct PhysicalMaterial {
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
}`,nd=`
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
#endif`,id=`#if defined( RE_IndirectDiffuse )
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
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ad=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ld=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dd=`#if defined( USE_POINTS_UV )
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
#endif`,fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`#ifdef USE_MORPHTARGETS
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
#endif`,vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ed=`#ifdef USE_NORMALMAP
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
#endif`,Td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Id=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ld=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vd=`float getShadowMask() {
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
}`,Hd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$d=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jd=`#ifdef USE_TRANSMISSION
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
#endif`,Kd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sf=`uniform sampler2D t2D;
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`#ifdef ENVMAP_TYPE_CUBE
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`#include <common>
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
}`,hf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uf=`#define DISTANCE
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
}`,df=`#define DISTANCE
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
}`,ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mf=`uniform float scale;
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#include <common>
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
}`,xf=`uniform vec3 diffuse;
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
}`,vf=`#define LAMBERT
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
}`,yf=`#define LAMBERT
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
}`,Mf=`#define MATCAP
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
}`,Sf=`#define MATCAP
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
}`,bf=`#define NORMAL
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
}`,wf=`#define NORMAL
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
}`,Ef=`#define PHONG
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
}`,Tf=`#define PHONG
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
}`,Af=`#define STANDARD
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
}`,Cf=`#define STANDARD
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
}`,Rf=`#define TOON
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
}`,If=`#define TOON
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
}`,Pf=`uniform float size;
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,Uf=`uniform vec3 color;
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
}`,Nf=`uniform float rotation;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:iu,alphahash_pars_fragment:su,alphamap_fragment:ru,alphamap_pars_fragment:au,alphatest_fragment:ou,alphatest_pars_fragment:cu,aomap_fragment:lu,aomap_pars_fragment:hu,batching_pars_vertex:uu,batching_vertex:du,begin_vertex:fu,beginnormal_vertex:pu,bsdfs:mu,iridescence_fragment:gu,bumpmap_pars_fragment:_u,clipping_planes_fragment:xu,clipping_planes_pars_fragment:vu,clipping_planes_pars_vertex:yu,clipping_planes_vertex:Mu,color_fragment:Su,color_pars_fragment:bu,color_pars_vertex:wu,color_vertex:Eu,common:Tu,cube_uv_reflection_fragment:Au,defaultnormal_vertex:Cu,displacementmap_pars_vertex:Ru,displacementmap_vertex:Iu,emissivemap_fragment:Pu,emissivemap_pars_fragment:Lu,colorspace_fragment:Du,colorspace_pars_fragment:Uu,envmap_fragment:Nu,envmap_common_pars_fragment:Fu,envmap_pars_fragment:Ou,envmap_pars_vertex:Bu,envmap_physical_pars_fragment:$u,envmap_vertex:zu,fog_vertex:ku,fog_pars_vertex:Vu,fog_fragment:Hu,fog_pars_fragment:Gu,gradientmap_pars_fragment:Wu,lightmap_pars_fragment:Xu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Yu,lights_pars_begin:Zu,lights_toon_fragment:Ju,lights_toon_pars_fragment:Ku,lights_phong_fragment:Qu,lights_phong_pars_fragment:ju,lights_physical_fragment:td,lights_physical_pars_fragment:ed,lights_fragment_begin:nd,lights_fragment_maps:id,lights_fragment_end:sd,logdepthbuf_fragment:rd,logdepthbuf_pars_fragment:ad,logdepthbuf_pars_vertex:od,logdepthbuf_vertex:cd,map_fragment:ld,map_pars_fragment:hd,map_particle_fragment:ud,map_particle_pars_fragment:dd,metalnessmap_fragment:fd,metalnessmap_pars_fragment:pd,morphinstance_vertex:md,morphcolor_vertex:gd,morphnormal_vertex:_d,morphtarget_pars_vertex:xd,morphtarget_vertex:vd,normal_fragment_begin:yd,normal_fragment_maps:Md,normal_pars_fragment:Sd,normal_pars_vertex:bd,normal_vertex:wd,normalmap_pars_fragment:Ed,clearcoat_normal_fragment_begin:Td,clearcoat_normal_fragment_maps:Ad,clearcoat_pars_fragment:Cd,iridescence_pars_fragment:Rd,opaque_fragment:Id,packing:Pd,premultiplied_alpha_fragment:Ld,project_vertex:Dd,dithering_fragment:Ud,dithering_pars_fragment:Nd,roughnessmap_fragment:Fd,roughnessmap_pars_fragment:Od,shadowmap_pars_fragment:Bd,shadowmap_pars_vertex:zd,shadowmap_vertex:kd,shadowmask_pars_fragment:Vd,skinbase_vertex:Hd,skinning_pars_vertex:Gd,skinning_vertex:Wd,skinnormal_vertex:Xd,specularmap_fragment:qd,specularmap_pars_fragment:Yd,tonemapping_fragment:Zd,tonemapping_pars_fragment:$d,transmission_fragment:Jd,transmission_pars_fragment:Kd,uv_pars_fragment:Qd,uv_pars_vertex:jd,uv_vertex:tf,worldpos_vertex:ef,background_vert:nf,background_frag:sf,backgroundCube_vert:rf,backgroundCube_frag:af,cube_vert:of,cube_frag:cf,depth_vert:lf,depth_frag:hf,distanceRGBA_vert:uf,distanceRGBA_frag:df,equirect_vert:ff,equirect_frag:pf,linedashed_vert:mf,linedashed_frag:gf,meshbasic_vert:_f,meshbasic_frag:xf,meshlambert_vert:vf,meshlambert_frag:yf,meshmatcap_vert:Mf,meshmatcap_frag:Sf,meshnormal_vert:bf,meshnormal_frag:wf,meshphong_vert:Ef,meshphong_frag:Tf,meshphysical_vert:Af,meshphysical_frag:Cf,meshtoon_vert:Rf,meshtoon_frag:If,points_vert:Pf,points_frag:Lf,shadow_vert:Df,shadow_frag:Uf,sprite_vert:Nf,sprite_frag:Ff},It={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},wn={basic:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new fe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:tn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:tn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new fe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:tn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:tn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:tn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:tn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:tn([It.common,It.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:tn([It.lights,It.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};wn.physical={uniforms:tn([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ir={r:0,b:0,g:0},di=new Tn,Of=new Pe;function Bf(i,t,e,n,s,r,a){let o=new fe(0),l=r===!0?0:1,h,c,d=null,p=0,u=null;function g(P){let C=P.isScene===!0?P.background:null;return C&&C.isTexture&&(C=(P.backgroundBlurriness>0?e:t).get(C)),C}function v(P){let C=!1,w=g(P);w===null?f(o,l):w&&w.isColor&&(f(w,1),C=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(P,C){let w=g(C);w&&(w.isCubeTexture||w.mapping===Wr)?(c===void 0&&(c=new Ht(new hn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:ts(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(W,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),di.copy(C.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Of.makeRotationFromEuler(di)),c.material.toneMapped=be.getTransfer(w.colorSpace)!==Ae,(d!==w||p!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,u=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new Ht(new Er(2,2),new An({name:"BackgroundMaterial",uniforms:ts(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=be.getTransfer(w.colorSpace)!==Ae,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,p=w.version,u=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function f(P,C){P.getRGB(ir,Ol(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,C,a)}return{getClearColor:function(){return o},setClearColor:function(P,C=1){o.set(P),l=C,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,f(o,l)},render:v,addToRenderList:_}}function zf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(M,L,Y,X,K){let st=!1,J=d(X,Y,L);r!==J&&(r=J,h(r.object)),st=u(M,X,Y,K),st&&g(M,X,Y,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,w(M,L,Y,X),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function d(M,L,Y){let X=Y.wireframe===!0,K=n[M.id];K===void 0&&(K={},n[M.id]=K);let st=K[L.id];st===void 0&&(st={},K[L.id]=st);let J=st[X];return J===void 0&&(J=p(l()),st[X]=J),J}function p(M){let L=[],Y=[],X=[];for(let K=0;K<e;K++)L[K]=0,Y[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Y,attributeDivisors:X,object:M,attributes:{},index:null}}function u(M,L,Y,X){let K=r.attributes,st=L.attributes,J=0,it=Y.getAttributes();for(let Q in it)if(it[Q].location>=0){let St=K[Q],Bt=st[Q];if(Bt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(Bt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(Bt=M.instanceColor)),St===void 0||St.attribute!==Bt||Bt&&St.data!==Bt.data)return!0;J++}return r.attributesNum!==J||r.index!==X}function g(M,L,Y,X){let K={},st=L.attributes,J=0,it=Y.getAttributes();for(let Q in it)if(it[Q].location>=0){let St=st[Q];St===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(St=M.instanceColor));let Bt={};Bt.attribute=St,St&&St.data&&(Bt.data=St.data),K[Q]=Bt,J++}r.attributes=K,r.attributesNum=J,r.index=X}function v(){let M=r.newAttributes;for(let L=0,Y=M.length;L<Y;L++)M[L]=0}function _(M){f(M,0)}function f(M,L){let Y=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;Y[M]=1,X[M]===0&&(i.enableVertexAttribArray(M),X[M]=1),K[M]!==L&&(i.vertexAttribDivisor(M,L),K[M]=L)}function P(){let M=r.newAttributes,L=r.enabledAttributes;for(let Y=0,X=L.length;Y<X;Y++)L[Y]!==M[Y]&&(i.disableVertexAttribArray(Y),L[Y]=0)}function C(M,L,Y,X,K,st,J){J===!0?i.vertexAttribIPointer(M,L,Y,K,st):i.vertexAttribPointer(M,L,Y,X,K,st)}function w(M,L,Y,X){v();let K=X.attributes,st=Y.getAttributes(),J=L.defaultAttributeValues;for(let it in st){let Q=st[it];if(Q.location>=0){let j=K[it];if(j===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let St=j.normalized,Bt=j.itemSize,re=t.get(j);if(re===void 0)continue;let ce=re.buffer,at=re.type,gt=re.bytesPerElement,kt=at===i.INT||at===i.UNSIGNED_INT||j.gpuType===ec;if(j.isInterleavedBufferAttribute){let vt=j.data,Lt=vt.stride,se=j.offset;if(vt.isInstancedInterleavedBuffer){for(let te=0;te<Q.locationSize;te++)f(Q.location+te,vt.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let te=0;te<Q.locationSize;te++)_(Q.location+te);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let te=0;te<Q.locationSize;te++)C(Q.location+te,Bt/Q.locationSize,at,St,Lt*gt,(se+Bt/Q.locationSize*te)*gt,kt)}else{if(j.isInstancedBufferAttribute){for(let vt=0;vt<Q.locationSize;vt++)f(Q.location+vt,j.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<Q.locationSize;vt++)_(Q.location+vt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let vt=0;vt<Q.locationSize;vt++)C(Q.location+vt,Bt/Q.locationSize,at,St,Bt*gt,Bt/Q.locationSize*vt*gt,kt)}}else if(J!==void 0){let St=J[it];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(Q.location,St);break;case 3:i.vertexAttrib3fv(Q.location,St);break;case 4:i.vertexAttrib4fv(Q.location,St);break;default:i.vertexAttrib1fv(Q.location,St)}}}}P()}function W(){z();for(let M in n){let L=n[M];for(let Y in L){let X=L[Y];for(let K in X)c(X[K].object),delete X[K];delete L[Y]}delete n[M]}}function U(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let Y in L){let X=L[Y];for(let K in X)c(X[K].object),delete X[K];delete L[Y]}delete n[M.id]}function F(M){for(let L in n){let Y=n[L];if(Y[M.id]===void 0)continue;let X=Y[M.id];for(let K in X)c(X[K].object),delete X[K];delete Y[M.id]}}function z(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:b,dispose:W,releaseStatesOfGeometry:U,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:_,disableUnusedAttributes:P}}function kf(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let u=0;for(let g=0;g<d;g++)u+=c[g];e.update(u,n,1)}function l(h,c,d,p){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<h.length;g++)a(h[g],c[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,d);let g=0;for(let v=0;v<d;v++)g+=c[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==vn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let z=F===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Vn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Bn&&!z)}function l(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),W=g>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:P,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:W,maxSamples:U}}function Hf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new On,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=c(d,p,0)},this.setState=function(d,p,u){let g=d.clippingPlanes,v=d.clipIntersection,_=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!_)r?c(null):h();else{let P=r?0:n,C=P*4,w=f.clippingState||null;l.value=w,w=c(g,p,C,u);for(let W=0;W!==C;++W)w[W]=e[W];f.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=P}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,p,u,g){let v=d!==null?d.length:0,_=null;if(v!==0){if(_=l.value,g!==!0||_===null){let f=u+v*4,P=p.matrixWorldInverse;o.getNormalMatrix(P),(_===null||_.length<f)&&(_=new Float32Array(f));for(let C=0,w=u;C!==v;++C,w+=4)a.copy(d[C]).applyMatrix4(P,o),a.normal.toArray(_,w),_[w+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}function Gf(i){let t=new WeakMap;function e(a,o){return o===za?a.mapping=Ji:o===ka&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===za||o===ka)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new bo(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tr=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gi=4,Gc=[.125,.215,.35,.446,.526,.582],_i=20,va=new Tr,Wc=new fe,ya=null,Ma=0,Sa=0,ba=!1,pi=(1+Math.sqrt(5))/2,Hi=1/pi,Xc=[new B(-pi,Hi,0),new B(pi,Hi,0),new B(-Hi,0,pi),new B(Hi,0,pi),new B(0,pi,-Hi),new B(0,pi,Hi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,Ma,Sa),this._renderer.xr.enabled=ba,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Bs,format:vn,colorSpace:os,depthBuffer:!1},s=qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wf(r)),this._blurMaterial=Xf(r,t,e)}return s}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,n,s){let o=new Je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,p=c.toneMapping;c.getClearColor(Wc),c.toneMapping=ei,c.autoClear=!1;let u=new Mn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Ht(new hn,u),v=!1,_=t.background;_?_.isColor&&(u.color.copy(_),t.background=null,v=!0):(u.color.copy(Wc),v=!0);for(let f=0;f<6;f++){let P=f%3;P===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):P===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));let C=this._cubeSize;sr(s,P*C,f>2?C:0,C,C),c.setRenderTarget(s),v&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=p,c.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ji||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,va)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xc[(s-r-1)%Xc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new Ht(this._lodPlanes[s],h),p=h.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*_i-1),v=r/g,_=isFinite(r)?1+Math.floor(c*v):_i;_>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${_i}`);let f=[],P=0;for(let F=0;F<_i;++F){let z=F/v,b=Math.exp(-z*z/2);f.push(b),F===0?P+=b:F<_&&(P+=2*b)}for(let F=0;F<f.length;F++)f[F]=f[F]/P;p.envMap.value=t.texture,p.samples.value=_,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:C}=this;p.dTheta.value=g,p.mipInt.value=C-n;let w=this._sizeLods[s],W=3*w*(s>C-Gi?s-C+Gi:0),U=4*(this._cubeSize-w);sr(e,W,U,3*w,2*w),l.setRenderTarget(e),l.render(d,va)}};function Wf(i){let t=[],e=[],n=[],s=i,r=i-Gi+1+Gc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Gi?l=Gc[a-i+Gi-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,g=6,v=3,_=2,f=1,P=new Float32Array(v*g*u),C=new Float32Array(_*g*u),w=new Float32Array(f*g*u);for(let U=0;U<u;U++){let F=U%3*2/3-1,z=U>2?0:-1,b=[F,z,0,F+2/3,z,0,F+2/3,z+1,0,F,z,0,F+2/3,z+1,0,F,z+1,0];P.set(b,v*g*U),C.set(p,_*g*U);let M=[U,U,U,U,U,U];w.set(M,f*g*U)}let W=new Qe;W.setAttribute("position",new qe(P,v)),W.setAttribute("uv",new qe(C,_)),W.setAttribute("faceIndex",new qe(w,f)),t.push(W),s>Gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qc(i,t,e){let n=new Hn(i,t,e);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Xf(i,t,e){let n=new Float32Array(_i),s=new B(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Yc(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Zc(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function qf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===za||l===ka,c=l===Ji||l===Ki;if(h||c){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new es(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return h&&u&&u.height>0||c&&u&&s(u)?(e===null&&(e=new es(i)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Yf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zf(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let v=p.morphAttributes[g];for(let _=0,f=v.length;_<f;_++)t.remove(v[_])}p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let v=u[g];for(let _=0,f=v.length;_<f;_++)t.update(v[_],i.ARRAY_BUFFER)}}function h(d){let p=[],u=d.index,g=d.attributes.position,v=0;if(u!==null){let P=u.array;v=u.version;for(let C=0,w=P.length;C<w;C+=3){let W=P[C+0],U=P[C+1],F=P[C+2];p.push(W,U,U,F,F,W)}}else if(g!==void 0){let P=g.array;v=g.version;for(let C=0,w=P.length/3-1;C<w;C+=3){let W=C+0,U=C+1,F=C+2;p.push(W,U,U,F,F,W)}}else return;let _=new(Nl(p)?Sr:Mr)(p,1);_.version=v;let f=r.get(d);f&&t.remove(f),r.set(d,_)}function c(d){let p=r.get(d);if(p){let u=d.index;u!==null&&p.version<u.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function $f(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function h(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),e.update(u,n,g))}function c(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let _=0;for(let f=0;f<g;f++)_+=u[f];e.update(_,n,1)}function d(p,u,g,v){if(g===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<p.length;f++)h(p[f]/a,u[f],v[f]);else{_.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,v,0,g);let f=0;for(let P=0;P<g;P++)f+=u[P]*v[P];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Jf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kf(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,p=n.get(o);if(p===void 0||p.count!==d){let b=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],C=0;u===!0&&(C=1),g===!0&&(C=2),v===!0&&(C=3);let w=o.attributes.position.count*C,W=1;w>t.maxTextureSize&&(W=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let U=new Float32Array(w*W*4*d),F=new vr(U,w,W,d);F.type=Bn,F.needsUpdate=!0;let z=C*4;for(let M=0;M<d;M++){let L=_[M],Y=f[M],X=P[M],K=w*W*4*M;for(let st=0;st<L.count;st++){let J=st*z;u===!0&&(s.fromBufferAttribute(L,st),U[K+J+0]=s.x,U[K+J+1]=s.y,U[K+J+2]=s.z,U[K+J+3]=0),g===!0&&(s.fromBufferAttribute(Y,st),U[K+J+4]=s.x,U[K+J+5]=s.y,U[K+J+6]=s.z,U[K+J+7]=0),v===!0&&(s.fromBufferAttribute(X,st),U[K+J+8]=s.x,U[K+J+9]=s.y,U[K+J+10]=s.z,U[K+J+11]=X.itemSize===4?s.w:1)}}p={count:d,texture:F,size:new yt(w,W)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<h.length;v++)u+=h[v];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Qf(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Ar=class extends pn{constructor(t,e,n,s,r,a,o,l,h,c=qi){if(c!==qi&&c!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===qi&&(n=yi),n===void 0&&c===ji&&(n=Qi),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zl=new pn,$c=new Ar(1,1),kl=new vr,Vl=new yo,Hl=new wr,Jc=[],Kc=[],Qc=new Float32Array(16),jc=new Float32Array(9),tl=new Float32Array(4);function ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jc[s];if(r===void 0&&(r=new Float32Array(s),Jc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qr(i,t){let e=Kc[t];e===void 0&&(e=new Int32Array(t),Kc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function ip(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;tl.set(n),i.uniformMatrix2fv(this.addr,!1,tl),Ge(e,n)}}function sp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;jc.set(n),i.uniformMatrix3fv(this.addr,!1,jc),Ge(e,n)}}function rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Qc.set(n),i.uniformMatrix4fv(this.addr,!1,Qc),Ge(e,n)}}function ap(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function hp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($c.compareFunction=Ul,r=$c):r=zl,e.setTexture2D(t||r,s)}function mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vl,s)}function gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hl,s)}function _p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kl,s)}function xp(i){switch(i){case 5126:return jf;case 35664:return tp;case 35665:return ep;case 35666:return np;case 35674:return ip;case 35675:return sp;case 35676:return rp;case 5124:case 35670:return ap;case 35667:case 35671:return op;case 35668:case 35672:return cp;case 35669:case 35673:return lp;case 5125:return hp;case 36294:return up;case 36295:return dp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return _p}}function vp(i,t){i.uniform1fv(this.addr,t)}function yp(i,t){let e=ls(t,this.size,2);i.uniform2fv(this.addr,e)}function Mp(i,t){let e=ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Sp(i,t){let e=ls(t,this.size,4);i.uniform4fv(this.addr,e)}function bp(i,t){let e=ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wp(i,t){let e=ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ep(i,t){let e=ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tp(i,t){i.uniform1iv(this.addr,t)}function Ap(i,t){i.uniform2iv(this.addr,t)}function Cp(i,t){i.uniform3iv(this.addr,t)}function Rp(i,t){i.uniform4iv(this.addr,t)}function Ip(i,t){i.uniform1uiv(this.addr,t)}function Pp(i,t){i.uniform2uiv(this.addr,t)}function Lp(i,t){i.uniform3uiv(this.addr,t)}function Dp(i,t){i.uniform4uiv(this.addr,t)}function Up(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||zl,r[a])}function Np(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vl,r[a])}function Fp(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hl,r[a])}function Op(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kl,r[a])}function Bp(i){switch(i){case 5126:return vp;case 35664:return yp;case 35665:return Mp;case 35666:return Sp;case 35674:return bp;case 35675:return wp;case 35676:return Ep;case 5124:case 35670:return Tp;case 35667:case 35671:return Ap;case 35668:case 35672:return Cp;case 35669:case 35673:return Rp;case 5125:return Ip;case 36294:return Pp;case 36295:return Lp;case 36296:return Dp;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Op}}var wo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xp(e.type)}},Eo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bp(e.type)}},To=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wa=/(\w+)(\])?(\[|\.)?/g;function el(i,t){i.seq.push(t),i.map[t.id]=t}function zp(i,t,e){let n=i.name,s=n.length;for(wa.lastIndex=0;;){let r=wa.exec(n),a=wa.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){el(e,h===void 0?new wo(o,i,t):new Eo(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new To(o),el(e,d)),e=d}}}var Zi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);zp(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function nl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kp=37297,Vp=0;function Hp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var il=new he;function Gp(i){be._getMatrix(il,be.workingColorSpace,i);let t=`mat3( ${il.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hp(i.getShaderSource(t),a)}else return s}function Wp(i,t){let e=Gp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xp(i,t){let e;switch(t){case gh:e="Linear";break;case _h:e="Reinhard";break;case xh:e="Cineon";break;case tc:e="ACESFilmic";break;case yh:e="AgX";break;case Mh:e="Neutral";break;case vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rr=new B;function qp(){be.getLuminanceCoefficients(rr);let i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function Zp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $p(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ws(i){return i!==""}function rl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function al(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(i){return i.replace(Jp,Qp)}var Kp=new Map;function Qp(i,t){let e=de[t];if(e===void 0){let n=Kp.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ao(e)}var jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ol(i){return i.replace(jp,tm)}function tm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function em(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function nm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Ki:t="ENVMAP_TYPE_CUBE";break;case Wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function im(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ki&&(t="ENVMAP_MODE_REFRACTION"),t}function sm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case ph:t="ENVMAP_BLENDING_MIX";break;case mh:t="ENVMAP_BLENDING_ADD";break}return t}function rm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function am(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=em(e),h=nm(e),c=im(e),d=sm(e),p=rm(e),u=Yp(e),g=Zp(r),v=s.createProgram(),_,f,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),f.length>0&&(f+=`
`)):(_=[cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),f=[cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?de.tonemapping_pars_fragment:"",e.toneMapping!==ei?Xp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Wp("linearToOutputTexel",e.outputColorSpace),qp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),a=Ao(a),a=rl(a,e),a=al(a,e),o=Ao(o),o=rl(o,e),o=al(o,e),a=ol(a),o=ol(o),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let C=P+_+a,w=P+f+o,W=nl(s,s.VERTEX_SHADER,C),U=nl(s,s.FRAGMENT_SHADER,w);s.attachShader(v,W),s.attachShader(v,U),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(L){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(W).trim(),K=s.getShaderInfoLog(U).trim(),st=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,W,U);else{let it=sl(s,W,"vertex"),Q=sl(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+it+`
`+Q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||K==="")&&(J=!1);J&&(L.diagnostics={runnable:st,programLog:Y,vertexShader:{log:X,prefix:_},fragmentShader:{log:K,prefix:f}})}s.deleteShader(W),s.deleteShader(U),z=new Zi(s,v),b=$p(s,v)}let z;this.getUniforms=function(){return z===void 0&&F(this),z};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,kp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=W,this.fragmentShader=U,this}var om=0,Co=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ro(t),e.set(t,n)),n}},Ro=class{constructor(t){this.id=om++,this.code=t,this.usedTimes=0}};function cm(i,t,e,n,s,r,a){let o=new yr,l=new Co,h=new Set,c=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function _(b,M,L,Y,X){let K=Y.fog,st=X.geometry,J=b.isMeshStandardMaterial?Y.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||J),Q=it&&it.mapping===Wr?it.image.height:null,j=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let St=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Bt=St!==void 0?St.length:0,re=0;st.morphAttributes.position!==void 0&&(re=1),st.morphAttributes.normal!==void 0&&(re=2),st.morphAttributes.color!==void 0&&(re=3);let ce,at,gt,kt;if(j){let Me=wn[j];ce=Me.vertexShader,at=Me.fragmentShader}else ce=b.vertexShader,at=b.fragmentShader,l.update(b),gt=l.getVertexShaderID(b),kt=l.getFragmentShaderID(b);let vt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),se=X.isInstancedMesh===!0,te=X.isBatchedMesh===!0,ve=!!b.map,ct=!!b.matcap,mt=!!it,D=!!b.aoMap,Xt=!!b.lightMap,pt=!!b.bumpMap,Ot=!!b.normalMap,xt=!!b.displacementMap,jt=!!b.emissiveMap,Ut=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,q=b.clearcoat>0,tt=b.dispersion>0,ht=b.iridescence>0,rt=b.sheen>0,Wt=b.transmission>0,Rt=S&&!!b.anisotropyMap,Nt=q&&!!b.clearcoatMap,me=q&&!!b.clearcoatNormalMap,ft=q&&!!b.clearcoatRoughnessMap,Mt=ht&&!!b.iridescenceMap,zt=ht&&!!b.iridescenceThicknessMap,Zt=rt&&!!b.sheenColorMap,Dt=rt&&!!b.sheenRoughnessMap,Kt=!!b.specularMap,At=!!b.specularColorMap,we=!!b.specularIntensityMap,V=Wt&&!!b.transmissionMap,Tt=Wt&&!!b.thicknessMap,Z=!!b.gradientMap,ot=!!b.alphaMap,wt=b.alphaTest>0,bt=!!b.alphaHash,ne=!!b.extensions,Ie=ei;b.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let ke={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:at,defines:b.defines,customVertexShaderID:gt,customFragmentShaderID:kt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:te,batchingColor:te&&X._colorsTexture!==null,instancing:se,instancingColor:se&&X.instanceColor!==null,instancingMorph:se&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:os,alphaToCoverage:!!b.alphaToCoverage,map:ve,matcap:ct,envMap:mt,envMapMode:mt&&it.mapping,envMapCubeUVHeight:Q,aoMap:D,lightMap:Xt,bumpMap:pt,normalMap:Ot,displacementMap:p&&xt,emissiveMap:jt,normalMapObjectSpace:Ot&&b.normalMapType===Eh,normalMapTangentSpace:Ot&&b.normalMapType===Dl,metalnessMap:Ut,roughnessMap:R,anisotropy:S,anisotropyMap:Rt,clearcoat:q,clearcoatMap:Nt,clearcoatNormalMap:me,clearcoatRoughnessMap:ft,dispersion:tt,iridescence:ht,iridescenceMap:Mt,iridescenceThicknessMap:zt,sheen:rt,sheenColorMap:Zt,sheenRoughnessMap:Dt,specularMap:Kt,specularColorMap:At,specularIntensityMap:we,transmission:Wt,transmissionMap:V,thicknessMap:Tt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Xi&&b.alphaToCoverage===!1,alphaMap:ot,alphaTest:wt,alphaHash:bt,combine:b.combine,mapUv:ve&&v(b.map.channel),aoMapUv:D&&v(b.aoMap.channel),lightMapUv:Xt&&v(b.lightMap.channel),bumpMapUv:pt&&v(b.bumpMap.channel),normalMapUv:Ot&&v(b.normalMap.channel),displacementMapUv:xt&&v(b.displacementMap.channel),emissiveMapUv:jt&&v(b.emissiveMap.channel),metalnessMapUv:Ut&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:Rt&&v(b.anisotropyMap.channel),clearcoatMapUv:Nt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(b.sheenRoughnessMap.channel),specularMapUv:Kt&&v(b.specularMap.channel),specularColorMapUv:At&&v(b.specularColorMap.channel),specularIntensityMapUv:we&&v(b.specularIntensityMap.channel),transmissionMapUv:V&&v(b.transmissionMap.channel),thicknessMapUv:Tt&&v(b.thicknessMap.channel),alphaMapUv:ot&&v(b.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Ot||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!st.attributes.uv&&(ve||ot),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:X.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ve&&b.map.isVideoTexture===!0&&be.getTransfer(b.map.colorSpace)===Ae,decodeVideoTextureEmissive:jt&&b.emissiveMap.isVideoTexture===!0&&be.getTransfer(b.emissiveMap.colorSpace)===Ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=h.has(1),ke.vertexUv2s=h.has(2),ke.vertexUv3s=h.has(3),h.clear(),ke}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(P(M,b),C(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function P(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function C(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function w(b){let M=g[b.type],L;if(M){let Y=wn[M];L=Kh.clone(Y.uniforms)}else L=b.uniforms;return L}function W(b,M){let L;for(let Y=0,X=c.length;Y<X;Y++){let K=c[Y];if(K.cacheKey===M){L=K,++L.usedTimes;break}}return L===void 0&&(L=new am(i,M,b,r),c.push(L)),L}function U(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function F(b){l.remove(b)}function z(){l.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:w,acquireProgram:W,releaseProgram:U,releaseShaderCache:F,programs:c,dispose:z}}function lm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ll(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,u,g,v,_){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:v,group:_},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=_),t++,f}function o(d,p,u,g,v,_){let f=a(d,p,u,g,v,_);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function l(d,p,u,g,v,_){let f=a(d,p,u,g,v,_);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function h(d,p){e.length>1&&e.sort(d||hm),n.length>1&&n.sort(p||ll),s.length>1&&s.sort(p||ll)}function c(){for(let d=t,p=i.length;d<p;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function um(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hl,i.set(n,[a])):s>=r.length?(a=new hl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new fe};break;case"SpotLight":e={position:new B,direction:new B,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pm=0;function mm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gm(i){let t=new dm,e=fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new B);let s=new B,r=new Pe,a=new Pe;function o(h){let c=0,d=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,v=0,_=0,f=0,P=0,C=0,w=0,W=0,U=0,F=0;h.sort(mm);for(let b=0,M=h.length;b<M;b++){let L=h[b],Y=L.color,X=L.intensity,K=L.distance,st=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=Y.r*X,d+=Y.g*X,p+=Y.b*X;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],X);F++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,Q=e.get(L);Q.shadowIntensity=it.intensity,Q.shadowBias=it.bias,Q.shadowNormalBias=it.normalBias,Q.shadowRadius=it.radius,Q.shadowMapSize=it.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=st,n.directionalShadowMatrix[u]=L.shadow.matrix,P++}n.directional[u]=J,u++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(Y).multiplyScalar(X),J.distance=K,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[v]=J;let it=L.shadow;if(L.map&&(n.spotLightMap[W]=L.map,W++,it.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[v]=it.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=it.intensity,Q.shadowBias=it.bias,Q.shadowNormalBias=it.normalBias,Q.shadowRadius=it.radius,Q.shadowMapSize=it.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=st,w++}v++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(Y).multiplyScalar(X),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=J,_++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let it=L.shadow,Q=e.get(L);Q.shadowIntensity=it.intensity,Q.shadowBias=it.bias,Q.shadowNormalBias=it.normalBias,Q.shadowRadius=it.radius,Q.shadowMapSize=it.mapSize,Q.shadowCameraNear=it.camera.near,Q.shadowCameraFar=it.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=L.shadow.matrix,C++}n.point[g]=J,g++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(X),J.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[f]=J,f++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=p;let z=n.hash;(z.directionalLength!==u||z.pointLength!==g||z.spotLength!==v||z.rectAreaLength!==_||z.hemiLength!==f||z.numDirectionalShadows!==P||z.numPointShadows!==C||z.numSpotShadows!==w||z.numSpotMaps!==W||z.numLightProbes!==F)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=w+W-U,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=F,z.directionalLength=u,z.pointLength=g,z.spotLength=v,z.rectAreaLength=_,z.hemiLength=f,z.numDirectionalShadows=P,z.numPointShadows=C,z.numSpotShadows=w,z.numSpotMaps=W,z.numLightProbes=F,n.version=pm++)}function l(h,c){let d=0,p=0,u=0,g=0,v=0,_=c.matrixWorldInverse;for(let f=0,P=h.length;f<P;f++){let C=h[f];if(C.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),d++}else if(C.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),u++}else if(C.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(_),a.identity(),r.copy(C.matrixWorld),r.premultiply(_),a.extractRotation(r),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(C.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(_),p++}else if(C.isHemisphereLight){let w=n.hemi[v];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(_),v++}}}return{setup:o,setupView:l,state:n}}function ul(i){let t=new gm(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _m(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ul(i),t.set(s,[o])):r>=a.length?(o=new ul(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Io=class extends Si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends Si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vm=`uniform sampler2D shadow_pass;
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
}`;function ym(i,t,e){let n=new Ps,s=new yt,r=new yt,a=new Ce,o=new Io({depthPacking:wh}),l=new Po,h={},c=e.maxTextureSize,d={[ni]:Ke,[Ke]:ni,[fn]:fn},p=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:xm,fragmentShader:vm}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(g,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let f=this.type;this.render=function(U,F,z){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ti),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=f!==Fn&&this.type===Fn,K=f===Fn&&this.type!==Fn;for(let st=0,J=U.length;st<J;st++){let it=U[st],Q=it.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let j=Q.getFrameExtents();if(s.multiply(j),r.copy(Q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/j.x),s.x=r.x*j.x,Q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/j.y),s.y=r.y*j.y,Q.mapSize.y=r.y)),Q.map===null||X===!0||K===!0){let Bt=this.type!==Fn?{minFilter:yn,magFilter:yn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Hn(s.x,s.y,Bt),Q.map.texture.name=it.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let St=Q.getViewportCount();for(let Bt=0;Bt<St;Bt++){let re=Q.getViewport(Bt);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),Y.viewport(a),Q.updateMatrices(it,Bt),n=Q.getFrustum(),w(F,z,Q.camera,it,this.type)}Q.isPointLightShadow!==!0&&this.type===Fn&&P(Q,z),Q.needsUpdate=!1}f=this.type,_.needsUpdate=!1,i.setRenderTarget(b,M,L)};function P(U,F){let z=t.update(v);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,u.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Hn(s.x,s.y)),p.uniforms.shadow_pass.value=U.map.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(F,null,z,p,v,null),u.uniforms.shadow_pass.value=U.mapPass.texture,u.uniforms.resolution.value=U.mapSize,u.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(F,null,z,u,v,null)}function C(U,F,z,b){let M=null,L=z.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(L!==void 0)M=L;else if(M=z.isPointLight===!0?l:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let Y=M.uuid,X=F.uuid,K=h[Y];K===void 0&&(K={},h[Y]=K);let st=K[X];st===void 0&&(st=M.clone(),K[X]=st,F.addEventListener("dispose",W)),M=st}if(M.visible=F.visible,M.wireframe=F.wireframe,b===Fn?M.side=F.shadowSide!==null?F.shadowSide:F.side:M.side=F.shadowSide!==null?F.shadowSide:d[F.side],M.alphaMap=F.alphaMap,M.alphaTest=F.alphaTest,M.map=F.map,M.clipShadows=F.clipShadows,M.clippingPlanes=F.clippingPlanes,M.clipIntersection=F.clipIntersection,M.displacementMap=F.displacementMap,M.displacementScale=F.displacementScale,M.displacementBias=F.displacementBias,M.wireframeLinewidth=F.wireframeLinewidth,M.linewidth=F.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=i.properties.get(M);Y.light=z}return M}function w(U,F,z,b,M){if(U.visible===!1)return;if(U.layers.test(F.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&M===Fn)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,U.matrixWorld);let X=t.update(U),K=U.material;if(Array.isArray(K)){let st=X.groups;for(let J=0,it=st.length;J<it;J++){let Q=st[J],j=K[Q.materialIndex];if(j&&j.visible){let St=C(U,j,b,M);U.onBeforeShadow(i,U,F,z,X,St,Q),i.renderBufferDirect(z,null,X,St,U,Q),U.onAfterShadow(i,U,F,z,X,St,Q)}}}else if(K.visible){let st=C(U,K,b,M);U.onBeforeShadow(i,U,F,z,X,st,null),i.renderBufferDirect(z,null,X,st,U,null),U.onAfterShadow(i,U,F,z,X,st,null)}}let Y=U.children;for(let X=0,K=Y.length;X<K;X++)w(Y[X],F,z,b,M)}function W(U){U.target.removeEventListener("dispose",W);for(let z in h){let b=h[z],M=U.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Mm={[La]:Da,[Ua]:Oa,[Na]:Ba,[$i]:Fa,[Da]:La,[Oa]:Ua,[Ba]:Na,[Fa]:$i};function Sm(i,t){function e(){let V=!1,Tt=new Ce,Z=null,ot=new Ce(0,0,0,0);return{setMask:function(wt){Z!==wt&&!V&&(i.colorMask(wt,wt,wt,wt),Z=wt)},setLocked:function(wt){V=wt},setClear:function(wt,bt,ne,Ie,ke){ke===!0&&(wt*=Ie,bt*=Ie,ne*=Ie),Tt.set(wt,bt,ne,Ie),ot.equals(Tt)===!1&&(i.clearColor(wt,bt,ne,Ie),ot.copy(Tt))},reset:function(){V=!1,Z=null,ot.set(-1,0,0,0)}}}function n(){let V=!1,Tt=!1,Z=null,ot=null,wt=null;return{setReversed:function(bt){if(Tt!==bt){let ne=t.get("EXT_clip_control");Tt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let Ie=wt;wt=null,this.setClear(Ie)}Tt=bt},getReversed:function(){return Tt},setTest:function(bt){bt?vt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(bt){Z!==bt&&!V&&(i.depthMask(bt),Z=bt)},setFunc:function(bt){if(Tt&&(bt=Mm[bt]),ot!==bt){switch(bt){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=bt}},setLocked:function(bt){V=bt},setClear:function(bt){wt!==bt&&(Tt&&(bt=1-bt),i.clearDepth(bt),wt=bt)},reset:function(){V=!1,Z=null,ot=null,wt=null,Tt=!1}}}function s(){let V=!1,Tt=null,Z=null,ot=null,wt=null,bt=null,ne=null,Ie=null,ke=null;return{setTest:function(Me){V||(Me?vt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Me){Tt!==Me&&!V&&(i.stencilMask(Me),Tt=Me)},setFunc:function(Me,je,un){(Z!==Me||ot!==je||wt!==un)&&(i.stencilFunc(Me,je,un),Z=Me,ot=je,wt=un)},setOp:function(Me,je,un){(bt!==Me||ne!==je||Ie!==un)&&(i.stencilOp(Me,je,un),bt=Me,ne=je,Ie=un)},setLocked:function(Me){V=Me},setClear:function(Me){ke!==Me&&(i.clearStencil(Me),ke=Me)},reset:function(){V=!1,Tt=null,Z=null,ot=null,wt=null,bt=null,ne=null,Ie=null,ke=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},p=new WeakMap,u=[],g=null,v=!1,_=null,f=null,P=null,C=null,w=null,W=null,U=null,F=new fe(0,0,0),z=0,b=!1,M=null,L=null,Y=null,X=null,K=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,it=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Q)[1]),J=it>=1):Q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),J=it>=2);let j=null,St={},Bt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ce=new Ce().fromArray(Bt),at=new Ce().fromArray(re);function gt(V,Tt,Z,ot){let wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(V,bt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<Z;ne++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Tt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}let kt={};kt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc($i),pt(!1),Ot(fc),vt(i.CULL_FACE),D(ti);function vt(V){c[V]!==!0&&(i.enable(V),c[V]=!0)}function Lt(V){c[V]!==!1&&(i.disable(V),c[V]=!1)}function se(V,Tt){return d[V]!==Tt?(i.bindFramebuffer(V,Tt),d[V]=Tt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Tt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function te(V,Tt){let Z=u,ot=!1;if(V){Z=p.get(Tt),Z===void 0&&(Z=[],p.set(Tt,Z));let wt=V.textures;if(Z.length!==wt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,ne=wt.length;bt<ne;bt++)Z[bt]=i.COLOR_ATTACHMENT0+bt;Z.length=wt.length,ot=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ot=!0);ot&&i.drawBuffers(Z)}function ve(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let ct={[mi]:i.FUNC_ADD,[Kl]:i.FUNC_SUBTRACT,[Ql]:i.FUNC_REVERSE_SUBTRACT};ct[jl]=i.MIN,ct[th]=i.MAX;let mt={[eh]:i.ZERO,[nh]:i.ONE,[ih]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[rh]:i.DST_ALPHA,[sh]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[ah]:i.ONE_MINUS_DST_ALPHA,[hh]:i.CONSTANT_COLOR,[uh]:i.ONE_MINUS_CONSTANT_COLOR,[dh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(V,Tt,Z,ot,wt,bt,ne,Ie,ke,Me){if(V===ti){v===!0&&(Lt(i.BLEND),v=!1);return}if(v===!1&&(vt(i.BLEND),v=!0),V!==Jl){if(V!==_||Me!==b){if((f!==mi||w!==mi)&&(i.blendEquation(i.FUNC_ADD),f=mi,w=mi),Me)switch(V){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}P=null,C=null,W=null,U=null,F.set(0,0,0),z=0,_=V,b=Me}return}wt=wt||Tt,bt=bt||Z,ne=ne||ot,(Tt!==f||wt!==w)&&(i.blendEquationSeparate(ct[Tt],ct[wt]),f=Tt,w=wt),(Z!==P||ot!==C||bt!==W||ne!==U)&&(i.blendFuncSeparate(mt[Z],mt[ot],mt[bt],mt[ne]),P=Z,C=ot,W=bt,U=ne),(Ie.equals(F)===!1||ke!==z)&&(i.blendColor(Ie.r,Ie.g,Ie.b,ke),F.copy(Ie),z=ke),_=V,b=!1}function Xt(V,Tt){V.side===fn?Lt(i.CULL_FACE):vt(i.CULL_FACE);let Z=V.side===Ke;Tt&&(Z=!Z),pt(Z),V.blending===Xi&&V.transparent===!1?D(ti):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let ot=V.stencilWrite;o.setTest(ot),ot&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),jt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function Ot(V){V!==Zl?(vt(i.CULL_FACE),V!==L&&(V===fc?i.cullFace(i.BACK):V===$l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),L=V}function xt(V){V!==Y&&(J&&i.lineWidth(V),Y=V)}function jt(V,Tt,Z){V?(vt(i.POLYGON_OFFSET_FILL),(X!==Tt||K!==Z)&&(i.polygonOffset(Tt,Z),X=Tt,K=Z)):Lt(i.POLYGON_OFFSET_FILL)}function Ut(V){V?vt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function R(V){V===void 0&&(V=i.TEXTURE0+st-1),j!==V&&(i.activeTexture(V),j=V)}function S(V,Tt,Z){Z===void 0&&(j===null?Z=i.TEXTURE0+st-1:Z=j);let ot=St[Z];ot===void 0&&(ot={type:void 0,texture:void 0},St[Z]=ot),(ot.type!==V||ot.texture!==Tt)&&(j!==Z&&(i.activeTexture(Z),j=Z),i.bindTexture(V,Tt||kt[V]),ot.type=V,ot.texture=Tt)}function q(){let V=St[j];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Zt(V){ce.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ce.copy(V))}function Dt(V){at.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),at.copy(V))}function Kt(V,Tt){let Z=h.get(Tt);Z===void 0&&(Z=new WeakMap,h.set(Tt,Z));let ot=Z.get(V);ot===void 0&&(ot=i.getUniformBlockIndex(Tt,V.name),Z.set(V,ot))}function At(V,Tt){let ot=h.get(Tt).get(V);l.get(Tt)!==ot&&(i.uniformBlockBinding(Tt,ot,V.__bindingPointIndex),l.set(Tt,ot))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},j=null,St={},d={},p=new WeakMap,u=[],g=null,v=!1,_=null,f=null,P=null,C=null,w=null,W=null,U=null,F=new fe(0,0,0),z=0,b=!1,M=null,L=null,Y=null,X=null,K=null,ce.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Lt,bindFramebuffer:se,drawBuffers:te,useProgram:ve,setBlending:D,setMaterial:Xt,setFlipSided:pt,setCullFace:Ot,setLineWidth:xt,setPolygonOffset:jt,setScissorTest:Ut,activeTexture:R,bindTexture:S,unbindTexture:q,compressedTexImage2D:tt,compressedTexImage3D:ht,texImage2D:Mt,texImage3D:zt,updateUBOMapping:Kt,uniformBlockBinding:At,texStorage2D:me,texStorage3D:ft,texSubImage2D:rt,texSubImage3D:Wt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Nt,scissor:Zt,viewport:Dt,reset:we}}function dl(i,t,e,n){let s=bm(n);switch(e){case Tl:return i*t;case Cl:return i*t;case Rl:return i*t*2;case Il:return i*t/s.components*s.byteLength;case sc:return i*t/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case rc:return i*t*2/s.components*s.byteLength;case Al:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pr:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case Vn:case bl:return{byteLength:1,components:1};case Rs:case wl:case Bs:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case yi:case ec:case Bn:return{byteLength:4,components:1};case El:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new yt,c=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return u?new OffscreenCanvas(R,S):_r("canvas")}function v(R,S,q){let tt=1,ht=Ut(R);if((ht.width>q||ht.height>q)&&(tt=q/Math.max(ht.width,ht.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let rt=Math.floor(tt*ht.width),Wt=Math.floor(tt*ht.height);d===void 0&&(d=g(rt,Wt));let Rt=S?g(rt,Wt):d;return Rt.width=rt,Rt.height=Wt,Rt.getContext("2d").drawImage(R,0,0,rt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+rt+"x"+Wt+")."),Rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),R;return R}function _(R){return R.generateMipmaps}function f(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(R,S,q,tt,ht=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let rt=S;if(S===i.RED&&(q===i.FLOAT&&(rt=i.R32F),q===i.HALF_FLOAT&&(rt=i.R16F),q===i.UNSIGNED_BYTE&&(rt=i.R8)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.R8UI),q===i.UNSIGNED_SHORT&&(rt=i.R16UI),q===i.UNSIGNED_INT&&(rt=i.R32UI),q===i.BYTE&&(rt=i.R8I),q===i.SHORT&&(rt=i.R16I),q===i.INT&&(rt=i.R32I)),S===i.RG&&(q===i.FLOAT&&(rt=i.RG32F),q===i.HALF_FLOAT&&(rt=i.RG16F),q===i.UNSIGNED_BYTE&&(rt=i.RG8)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RG8UI),q===i.UNSIGNED_SHORT&&(rt=i.RG16UI),q===i.UNSIGNED_INT&&(rt=i.RG32UI),q===i.BYTE&&(rt=i.RG8I),q===i.SHORT&&(rt=i.RG16I),q===i.INT&&(rt=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),q===i.UNSIGNED_INT&&(rt=i.RGB32UI),q===i.BYTE&&(rt=i.RGB8I),q===i.SHORT&&(rt=i.RGB16I),q===i.INT&&(rt=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),q===i.UNSIGNED_INT&&(rt=i.RGBA32UI),q===i.BYTE&&(rt=i.RGBA8I),q===i.SHORT&&(rt=i.RGBA16I),q===i.INT&&(rt=i.RGBA32I)),S===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),S===i.RGBA){let Wt=ht?Xr:be.getTransfer(tt);q===i.FLOAT&&(rt=i.RGBA32F),q===i.HALF_FLOAT&&(rt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(rt=Wt===Ae?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function w(R,S){let q;return R?S===null||S===yi||S===Qi?q=i.DEPTH24_STENCIL8:S===Bn?q=i.DEPTH32F_STENCIL8:S===Rs&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yi||S===Qi?q=i.DEPTH_COMPONENT24:S===Bn?q=i.DEPTH_COMPONENT32F:S===Rs&&(q=i.DEPTH_COMPONENT16),q}function W(R,S){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==yn&&R.minFilter!==En?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function U(R){let S=R.target;S.removeEventListener("dispose",U),z(S),S.isVideoTexture&&c.delete(S)}function F(R){let S=R.target;S.removeEventListener("dispose",F),M(S)}function z(R){let S=n.get(R);if(S.__webglInit===void 0)return;let q=R.source,tt=p.get(q);if(tt){let ht=tt[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(R),Object.keys(tt).length===0&&p.delete(q)}n.remove(R)}function b(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let q=R.source,tt=p.get(q);delete tt[S.__cacheKey],a.memory.textures--}function M(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let ht=0;ht<S.__webglFramebuffer[tt].length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[tt][ht]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=R.textures;for(let tt=0,ht=q.length;tt<ht;tt++){let rt=n.get(q[tt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(q[tt])}n.remove(R)}let L=0;function Y(){L=0}function X(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function K(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function st(R,S){let q=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(q,R,S);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function J(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){at(q,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function it(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){at(q,R,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function Q(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){gt(q,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let j={[Va]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},St={[yn]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Bt={[Th]:i.NEVER,[Lh]:i.ALWAYS,[Ah]:i.LESS,[Ul]:i.LEQUAL,[Ch]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ih]:i.NOTEQUAL};function re(R,S){if(S.type===Bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===En||S.magFilter===$r||S.magFilter===zs||S.magFilter===vi||S.minFilter===En||S.minFilter===$r||S.minFilter===zs||S.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,j[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,St[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,St[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==zs&&S.minFilter!==vi||S.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ce(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U));let tt=S.source,ht=p.get(tt);ht===void 0&&(ht={},p.set(tt,ht));let rt=K(S);if(rt!==R.__cacheKey){ht[rt]===void 0&&(ht[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ht[rt].usedTimes++;let Wt=ht[R.__cacheKey];Wt!==void 0&&(ht[R.__cacheKey].usedTimes--,Wt.usedTimes===0&&b(S)),R.__cacheKey=rt,R.__webglTexture=ht[rt].texture}return q}function at(R,S,q){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);let ht=ce(R,S),rt=S.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+q);let Wt=n.get(rt);if(rt.version!==Wt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);let Rt=be.getPrimaries(be.workingColorSpace),Nt=S.colorSpace===jn?null:be.getPrimaries(S.colorSpace),me=S.colorSpace===jn||Rt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ft=v(S.image,!1,s.maxTextureSize);ft=jt(S,ft);let Mt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Zt=C(S.internalFormat,Mt,zt,S.colorSpace,S.isVideoTexture);re(tt,S);let Dt,Kt=S.mipmaps,At=S.isVideoTexture!==!0,we=Wt.__version===void 0||ht===!0,V=rt.dataReady,Tt=W(S,ft);if(S.isDepthTexture)Zt=w(S.format===ji,S.type),we&&(At?e.texStorage2D(i.TEXTURE_2D,1,Zt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Zt,ft.width,ft.height,0,Mt,zt,null));else if(S.isDataTexture)if(Kt.length>0){At&&we&&e.texStorage2D(i.TEXTURE_2D,Tt,Zt,Kt[0].width,Kt[0].height);for(let Z=0,ot=Kt.length;Z<ot;Z++)Dt=Kt[Z],At?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Dt.width,Dt.height,Mt,zt,Dt.data):e.texImage2D(i.TEXTURE_2D,Z,Zt,Dt.width,Dt.height,0,Mt,zt,Dt.data);S.generateMipmaps=!1}else At?(we&&e.texStorage2D(i.TEXTURE_2D,Tt,Zt,ft.width,ft.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Mt,zt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,ft.width,ft.height,0,Mt,zt,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){At&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Zt,Kt[0].width,Kt[0].height,ft.depth);for(let Z=0,ot=Kt.length;Z<ot;Z++)if(Dt=Kt[Z],S.format!==vn)if(Mt!==null)if(At){if(V)if(S.layerUpdates.size>0){let wt=dl(Dt.width,Dt.height,S.format,S.type);for(let bt of S.layerUpdates){let ne=Dt.data.subarray(bt*wt/Dt.data.BYTES_PER_ELEMENT,(bt+1)*wt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,bt,Dt.width,Dt.height,1,Mt,ne)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Dt.width,Dt.height,ft.depth,Mt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Zt,Dt.width,Dt.height,ft.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Dt.width,Dt.height,ft.depth,Mt,zt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Zt,Dt.width,Dt.height,ft.depth,0,Mt,zt,Dt.data)}else{At&&we&&e.texStorage2D(i.TEXTURE_2D,Tt,Zt,Kt[0].width,Kt[0].height);for(let Z=0,ot=Kt.length;Z<ot;Z++)Dt=Kt[Z],S.format!==vn?Mt!==null?At?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Dt.width,Dt.height,Mt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Zt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Dt.width,Dt.height,Mt,zt,Dt.data):e.texImage2D(i.TEXTURE_2D,Z,Zt,Dt.width,Dt.height,0,Mt,zt,Dt.data)}else if(S.isDataArrayTexture)if(At){if(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Zt,ft.width,ft.height,ft.depth),V)if(S.layerUpdates.size>0){let Z=dl(ft.width,ft.height,S.format,S.type);for(let ot of S.layerUpdates){let wt=ft.data.subarray(ot*Z/ft.data.BYTES_PER_ELEMENT,(ot+1)*Z/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ft.width,ft.height,1,Mt,zt,wt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Mt,zt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,ft.width,ft.height,ft.depth,0,Mt,zt,ft.data);else if(S.isData3DTexture)At?(we&&e.texStorage3D(i.TEXTURE_3D,Tt,Zt,ft.width,ft.height,ft.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Mt,zt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,ft.width,ft.height,ft.depth,0,Mt,zt,ft.data);else if(S.isFramebufferTexture){if(we)if(At)e.texStorage2D(i.TEXTURE_2D,Tt,Zt,ft.width,ft.height);else{let Z=ft.width,ot=ft.height;for(let wt=0;wt<Tt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Zt,Z,ot,0,Mt,zt,null),Z>>=1,ot>>=1}}else if(Kt.length>0){if(At&&we){let Z=Ut(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Zt,Z.width,Z.height)}for(let Z=0,ot=Kt.length;Z<ot;Z++)Dt=Kt[Z],At?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Mt,zt,Dt):e.texImage2D(i.TEXTURE_2D,Z,Zt,Mt,zt,Dt);S.generateMipmaps=!1}else if(At){if(we){let Z=Ut(ft);e.texStorage2D(i.TEXTURE_2D,Tt,Zt,Z.width,Z.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,zt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Mt,zt,ft);_(S)&&f(tt),Wt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function gt(R,S,q){if(S.image.length!==6)return;let tt=ce(R,S),ht=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let rt=n.get(ht);if(ht.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+q);let Wt=be.getPrimaries(be.workingColorSpace),Rt=S.colorSpace===jn?null:be.getPrimaries(S.colorSpace),Nt=S.colorSpace===jn||Wt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let me=S.isCompressedTexture||S.image[0].isCompressedTexture,ft=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!me&&!ft?Mt[ot]=v(S.image[ot],!0,s.maxCubemapSize):Mt[ot]=ft?S.image[ot].image:S.image[ot],Mt[ot]=jt(S,Mt[ot]);let zt=Mt[0],Zt=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),Kt=C(S.internalFormat,Zt,Dt,S.colorSpace),At=S.isVideoTexture!==!0,we=rt.__version===void 0||tt===!0,V=ht.dataReady,Tt=W(S,zt);re(i.TEXTURE_CUBE_MAP,S);let Z;if(me){At&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Kt,zt.width,zt.height);for(let ot=0;ot<6;ot++){Z=Mt[ot].mipmaps;for(let wt=0;wt<Z.length;wt++){let bt=Z[wt];S.format!==vn?Zt!==null?At?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,bt.width,bt.height,Zt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,Kt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,bt.width,bt.height,Zt,Dt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,Kt,bt.width,bt.height,0,Zt,Dt,bt.data)}}}else{if(Z=S.mipmaps,At&&we){Z.length>0&&Tt++;let ot=Ut(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Kt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ft){At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,Zt,Dt,Mt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,Mt[ot].width,Mt[ot].height,0,Zt,Dt,Mt[ot].data);for(let wt=0;wt<Z.length;wt++){let ne=Z[wt].image[ot].image;At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,ne.width,ne.height,Zt,Dt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,Kt,ne.width,ne.height,0,Zt,Dt,ne.data)}}else{At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Zt,Dt,Mt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,Zt,Dt,Mt[ot]);for(let wt=0;wt<Z.length;wt++){let bt=Z[wt];At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Zt,Dt,bt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,Kt,Zt,Dt,bt.image[ot])}}}_(S)&&f(i.TEXTURE_CUBE_MAP),rt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function kt(R,S,q,tt,ht,rt){let Wt=r.convert(q.format,q.colorSpace),Rt=r.convert(q.type),Nt=C(q.internalFormat,Wt,Rt,q.colorSpace),me=n.get(S),ft=n.get(q);if(ft.__renderTarget=S,!me.__hasExternalTextures){let Mt=Math.max(1,S.width>>rt),zt=Math.max(1,S.height>>rt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,rt,Nt,Mt,zt,S.depth,0,Wt,Rt,null):e.texImage2D(ht,rt,Nt,Mt,zt,0,Wt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ot(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ht,ft.__webglTexture,0,pt(S)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ht,ft.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(R,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let tt=S.depthTexture,ht=tt&&tt.isDepthTexture?tt.type:null,rt=w(S.stencilBuffer,ht),Wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=pt(S);Ot(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,rt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,R)}else{let tt=S.textures;for(let ht=0;ht<tt.length;ht++){let rt=tt[ht],Wt=r.convert(rt.format,rt.colorSpace),Rt=r.convert(rt.type),Nt=C(rt.internalFormat,Wt,Rt,rt.colorSpace),me=pt(S);q&&Ot(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Nt,S.width,S.height):Ot(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(S.depthTexture);tt.__renderTarget=S,(!tt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),st(S.depthTexture,0);let ht=tt.__webglTexture,rt=pt(S);if(S.depthTexture.format===qi)Ot(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(S.depthTexture.format===ji)Ot(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function se(R){let S=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){let ht=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",ht)};tt.addEventListener("dispose",ht),S.__depthDisposeCallback=ht}S.__boundDepthTexture=tt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Lt(S.__webglFramebuffer,R)}else if(q){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),vt(S.__webglDepthbuffer[tt],R,!1);else{let ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),vt(S.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,S,q){let tt=n.get(R);S!==void 0&&kt(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&se(R)}function ve(R){let S=R.texture,q=n.get(R),tt=n.get(S);R.addEventListener("dispose",F);let ht=R.textures,rt=R.isWebGLCubeRenderTarget===!0,Wt=ht.length>1;if(Wt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,a.memory.textures++),rt){q.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[Rt]=[];for(let Nt=0;Nt<S.mipmaps.length;Nt++)q.__webglFramebuffer[Rt][Nt]=i.createFramebuffer()}else q.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)q.__webglFramebuffer[Rt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let Rt=0,Nt=ht.length;Rt<Nt;Rt++){let me=n.get(ht[Rt]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ot(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ht.length;Rt++){let Nt=ht[Rt];q.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Rt]);let me=r.convert(Nt.format,Nt.colorSpace),ft=r.convert(Nt.type),Mt=C(Nt.internalFormat,me,ft,Nt.colorSpace,R.isXRRenderTarget===!0),zt=pt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,q.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),re(i.TEXTURE_CUBE_MAP,S);for(let Rt=0;Rt<6;Rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)kt(q.__webglFramebuffer[Rt][Nt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Nt);else kt(q.__webglFramebuffer[Rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);_(S)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Rt=0,Nt=ht.length;Rt<Nt;Rt++){let me=ht[Rt],ft=n.get(me);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),re(i.TEXTURE_2D,me),kt(q.__webglFramebuffer,R,me,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),_(me)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Rt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,tt.__webglTexture),re(Rt,S),S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)kt(q.__webglFramebuffer[Nt],R,S,i.COLOR_ATTACHMENT0,Rt,Nt);else kt(q.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Rt,0);_(S)&&f(Rt),e.unbindTexture()}R.depthBuffer&&se(R)}function ct(R){let S=R.textures;for(let q=0,tt=S.length;q<tt;q++){let ht=S[q];if(_(ht)){let rt=P(R),Wt=n.get(ht).__webglTexture;e.bindTexture(rt,Wt),f(rt),e.unbindTexture()}}}let mt=[],D=[];function Xt(R){if(R.samples>0){if(Ot(R)===!1){let S=R.textures,q=R.width,tt=R.height,ht=i.COLOR_BUFFER_BIT,rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(R),Rt=S.length>1;if(Rt)for(let Nt=0;Nt<S.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Nt=0;Nt<S.length;Nt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Nt]);let me=n.get(S[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,q,tt,0,0,q,tt,ht,i.NEAREST),l===!0&&(mt.length=0,D.length=0,mt.push(i.COLOR_ATTACHMENT0+Nt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(mt.push(rt),D.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Nt=0;Nt<S.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Nt]);let me=n.get(S[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pt(R){return Math.min(s.maxSamples,R.samples)}function Ot(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(R){let S=a.render.frame;c.get(R)!==S&&(c.set(R,S),R.update())}function jt(R,S){let q=R.colorSpace,tt=R.format,ht=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==os&&q!==jn&&(be.getTransfer(q)===Ae?(tt!==vn||ht!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=st,this.setTexture2DArray=J,this.setTexture3D=it,this.setTextureCube=Q,this.rebindTextures=te,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Ot}function Em(i,t){function e(n,s=jn){let r,a=be.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.BYTE;if(n===wl)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Bs)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===Al)return i.RGB;if(n===vn)return i.RGBA;if(n===Cl)return i.LUMINANCE;if(n===Rl)return i.LUMINANCE_ALPHA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===Pl)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Za)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Ka||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pr)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lo=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Gt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let _=e.getJointPose(v,n),f=this._getHandJoint(h,v);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),u=.02,g=.005;h.inputState.pinching&&p>u+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=u-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Am=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cm=`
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

}`,Do=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:Am,fragmentShader:Cm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uo=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,p=null,u=null,g=null,v=new Do,_=e.getContextAttributes(),f=null,P=null,C=[],w=[],W=new yt,U=null,F=new Je;F.viewport=new Ce;let z=new Je;z.viewport=new Ce;let b=[F,z],M=new Lo,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let gt=C[at];return gt===void 0&&(gt=new Es,C[at]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(at){let gt=C[at];return gt===void 0&&(gt=new Es,C[at]=gt),gt.getGripSpace()},this.getHand=function(at){let gt=C[at];return gt===void 0&&(gt=new Es,C[at]=gt),gt.getHandSpace()};function X(at){let gt=w.indexOf(at.inputSource);if(gt===-1)return;let kt=C[gt];kt!==void 0&&(kt.update(at.inputSource,at.frame,h||a),kt.dispatchEvent({type:at.type,data:at.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",st);for(let at=0;at<C.length;at++){let gt=w[at];gt!==null&&(w[at]=null,C[at].disconnect(gt))}L=null,Y=null,v.reset(),t.setRenderTarget(f),u=null,p=null,d=null,s=null,P=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(at){h=at},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(W),s.renderState.layers===void 0){let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),P=new Hn(u.framebufferWidth,u.framebufferHeight,{format:vn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let gt=null,kt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?ji:qi,kt=_.stencil?Qi:yi);let Lt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Lt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),P=new Hn(p.textureWidth,p.textureHeight,{format:vn,type:Vn,depthTexture:new Ar(p.textureWidth,p.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function st(at){for(let gt=0;gt<at.removed.length;gt++){let kt=at.removed[gt],vt=w.indexOf(kt);vt>=0&&(w[vt]=null,C[vt].disconnect(kt))}for(let gt=0;gt<at.added.length;gt++){let kt=at.added[gt],vt=w.indexOf(kt);if(vt===-1){for(let se=0;se<C.length;se++)if(se>=w.length){w.push(kt),vt=se;break}else if(w[se]===null){w[se]=kt,vt=se;break}if(vt===-1)break}let Lt=C[vt];Lt&&Lt.connect(kt)}}let J=new B,it=new B;function Q(at,gt,kt){J.setFromMatrixPosition(gt.matrixWorld),it.setFromMatrixPosition(kt.matrixWorld);let vt=J.distanceTo(it),Lt=gt.projectionMatrix.elements,se=kt.projectionMatrix.elements,te=Lt[14]/(Lt[10]-1),ve=Lt[14]/(Lt[10]+1),ct=(Lt[9]+1)/Lt[5],mt=(Lt[9]-1)/Lt[5],D=(Lt[8]-1)/Lt[0],Xt=(se[8]+1)/se[0],pt=te*D,Ot=te*Xt,xt=vt/(-D+Xt),jt=xt*-D;if(gt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(jt),at.translateZ(xt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Lt[10]===-1)at.projectionMatrix.copy(gt.projectionMatrix),at.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let Ut=te+xt,R=ve+xt,S=pt-jt,q=Ot+(vt-jt),tt=ct*ve/R*Ut,ht=mt*ve/R*Ut;at.projectionMatrix.makePerspective(S,q,tt,ht,Ut,R),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function j(at,gt){gt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(gt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let gt=at.near,kt=at.far;v.texture!==null&&(v.depthNear>0&&(gt=v.depthNear),v.depthFar>0&&(kt=v.depthFar)),M.near=z.near=F.near=gt,M.far=z.far=F.far=kt,(L!==M.near||Y!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,Y=M.far),F.layers.mask=at.layers.mask|2,z.layers.mask=at.layers.mask|4,M.layers.mask=F.layers.mask|z.layers.mask;let vt=at.parent,Lt=M.cameras;j(M,vt);for(let se=0;se<Lt.length;se++)j(Lt[se],vt);Lt.length===2?Q(M,F,z):M.projectionMatrix.copy(F.projectionMatrix),St(at,M,vt)};function St(at,gt,kt){kt===null?at.matrix.copy(gt.matrixWorld):(at.matrix.copy(kt.matrixWorld),at.matrix.invert(),at.matrix.multiply(gt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(gt.projectionMatrix),at.projectionMatrixInverse.copy(gt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=_o*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(at){l=at,p!==null&&(p.fixedFoveation=at),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=at)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Bt=null;function re(at,gt){if(c=gt.getViewerPose(h||a),g=gt,c!==null){let kt=c.views;u!==null&&(t.setRenderTargetFramebuffer(P,u.framebuffer),t.setRenderTarget(P));let vt=!1;kt.length!==M.cameras.length&&(M.cameras.length=0,vt=!0);for(let se=0;se<kt.length;se++){let te=kt[se],ve=null;if(u!==null)ve=u.getViewport(te);else{let mt=d.getViewSubImage(p,te);ve=mt.viewport,se===0&&(t.setRenderTargetTextures(P,mt.colorTexture,p.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(P))}let ct=b[se];ct===void 0&&(ct=new Je,ct.layers.enable(se),ct.viewport=new Ce,b[se]=ct),ct.matrix.fromArray(te.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(te.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ve.x,ve.y,ve.width,ve.height),se===0&&(M.matrix.copy(ct.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),vt===!0&&M.cameras.push(ct)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let se=d.getDepthInformation(kt[0]);se&&se.isValid&&se.texture&&v.init(t,se,s.renderState)}}for(let kt=0;kt<C.length;kt++){let vt=w[kt],Lt=C[kt];vt!==null&&Lt!==void 0&&Lt.update(vt,gt,h||a)}Bt&&Bt(at,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let ce=new Bl;ce.setAnimationLoop(re),this.setAnimationLoop=function(at){Bt=at},this.dispose=function(){}}},fi=new Tn,Rm=new Pe;function Im(i,t){function e(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function n(_,f){f.color.getRGB(_.fogColor.value,Ol(i)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,P,C,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(_,f):f.isMeshToonMaterial?(r(_,f),d(_,f)):f.isMeshPhongMaterial?(r(_,f),c(_,f)):f.isMeshStandardMaterial?(r(_,f),p(_,f),f.isMeshPhysicalMaterial&&u(_,f,w)):f.isMeshMatcapMaterial?(r(_,f),g(_,f)):f.isMeshDepthMaterial?r(_,f):f.isMeshDistanceMaterial?(r(_,f),v(_,f)):f.isMeshNormalMaterial?r(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?l(_,f,P,C):f.isSpriteMaterial?h(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,e(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Ke&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,e(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Ke&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,e(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,e(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let P=t.get(f),C=P.envMap,w=P.envMapRotation;C&&(_.envMap.value=C,fi.copy(w),fi.x*=-1,fi.y*=-1,fi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),_.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(fi)),_.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,P,C){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*P,_.scale.value=C*.5,f.map&&(_.map.value=f.map,e(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function d(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function p(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function u(_,f,P){_.ior.value=f.ior,f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ke&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=P.texture,_.transmissionSamplerSize.value.set(P.width,P.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,f){f.matcap&&(_.matcap.value=f.matcap)}function v(_,f){let P=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(P.matrixWorld),_.nearDistance.value=P.shadow.camera.near,_.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,C){let w=C.program;n.uniformBlockBinding(P,w)}function h(P,C){let w=s[P.id];w===void 0&&(g(P),w=c(P),s[P.id]=w,P.addEventListener("dispose",_));let W=C.program;n.updateUBOMapping(P,W);let U=t.render.frame;r[P.id]!==U&&(p(P),r[P.id]=U)}function c(P){let C=d();P.__bindingPointIndex=C;let w=i.createBuffer(),W=P.__size,U=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,W,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,w),w}function d(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(P){let C=s[P.id],w=P.uniforms,W=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let U=0,F=w.length;U<F;U++){let z=Array.isArray(w[U])?w[U]:[w[U]];for(let b=0,M=z.length;b<M;b++){let L=z[b];if(u(L,U,b,W)===!0){let Y=L.__offset,X=Array.isArray(L.value)?L.value:[L.value],K=0;for(let st=0;st<X.length;st++){let J=X[st],it=v(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,Y+K,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,K),K+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(P,C,w,W){let U=P.value,F=C+"_"+w;if(W[F]===void 0)return typeof U=="number"||typeof U=="boolean"?W[F]=U:W[F]=U.clone(),!0;{let z=W[F];if(typeof U=="number"||typeof U=="boolean"){if(z!==U)return W[F]=U,!0}else if(z.equals(U)===!1)return z.copy(U),!0}return!1}function g(P){let C=P.uniforms,w=0,W=16;for(let F=0,z=C.length;F<z;F++){let b=Array.isArray(C[F])?C[F]:[C[F]];for(let M=0,L=b.length;M<L;M++){let Y=b[M],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let K=0,st=X.length;K<st;K++){let J=X[K],it=v(J),Q=w%W,j=Q%it.boundary,St=Q+j;w+=j,St!==0&&W-St<it.storage&&(w+=W-St),Y.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=it.storage}}}let U=w%W;return U>0&&(w+=W-U),P.__size=w,P.__cache={},this}function v(P){let C={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(C.boundary=4,C.storage=4):P.isVector2?(C.boundary=8,C.storage=8):P.isVector3||P.isColor?(C.boundary=16,C.storage=12):P.isVector4?(C.boundary=16,C.storage=16):P.isMatrix3?(C.boundary=48,C.storage=48):P.isMatrix4?(C.boundary=64,C.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),C}function _(P){let C=P.target;C.removeEventListener("dispose",_);let w=a.indexOf(C.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let P in s)i.deleteBuffer(s[P]);a=[],s={},r={}}return{bind:l,update:h,dispose:f}}var Cr=class{constructor(t={}){let{canvas:e=Uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),v=new Int32Array(4),_=null,f=null,P=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=ei,this.toneMappingExposure=1;let w=this,W=!1,U=0,F=0,z=null,b=-1,M=null,L=new Ce,Y=new Ce,X=null,K=new fe(0),st=0,J=e.width,it=e.height,Q=1,j=null,St=null,Bt=new Ce(0,0,J,it),re=new Ce(0,0,J,it),ce=!1,at=new Ps,gt=!1,kt=!1,vt=new Pe,Lt=new Pe,se=new B,te=new Ce,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function mt(){return z===null?Q:1}let D=n;function Xt(m,x){return e.getContext(m,x)}try{let m={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){let x="webgl2";if(D=Xt(x,m),D===null)throw Xt(x)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(m){throw console.error("THREE.WebGLRenderer: "+m.message),m}let pt,Ot,xt,jt,Ut,R,S,q,tt,ht,rt,Wt,Rt,Nt,me,ft,Mt,zt,Zt,Dt,Kt,At,we,V;function Tt(){pt=new Yf(D),pt.init(),At=new Em(D,pt),Ot=new Vf(D,pt,t,At),xt=new Sm(D,pt),Ot.reverseDepthBuffer&&p&&xt.buffers.depth.setReversed(!0),jt=new Jf(D),Ut=new lm,R=new wm(D,pt,xt,Ut,Ot,At,jt),S=new Gf(w),q=new qf(w),tt=new nu(D),we=new zf(D,tt),ht=new Zf(D,tt,jt,we),rt=new Qf(D,ht,tt,jt),Zt=new Kf(D,Ot,R),ft=new Hf(Ut),Wt=new cm(w,S,q,pt,Ot,we,ft),Rt=new Im(w,Ut),Nt=new um,me=new _m(pt),zt=new Bf(w,S,q,xt,rt,u,l),Mt=new ym(w,rt,Ot),V=new Pm(D,jt,Ot,xt),Dt=new kf(D,pt,jt),Kt=new $f(D,pt,jt),jt.programs=Wt.programs,w.capabilities=Ot,w.extensions=pt,w.properties=Ut,w.renderLists=Nt,w.shadowMap=Mt,w.state=xt,w.info=jt}Tt();let Z=new Uo(w,D);this.xr=Z,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let m=pt.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=pt.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(m){m!==void 0&&(Q=m,this.setSize(J,it,!1))},this.getSize=function(m){return m.set(J,it)},this.setSize=function(m,x,A=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=m,it=x,e.width=Math.floor(m*Q),e.height=Math.floor(x*Q),A===!0&&(e.style.width=m+"px",e.style.height=x+"px"),this.setViewport(0,0,m,x)},this.getDrawingBufferSize=function(m){return m.set(J*Q,it*Q).floor()},this.setDrawingBufferSize=function(m,x,A){J=m,it=x,Q=A,e.width=Math.floor(m*A),e.height=Math.floor(x*A),this.setViewport(0,0,m,x)},this.getCurrentViewport=function(m){return m.copy(L)},this.getViewport=function(m){return m.copy(Bt)},this.setViewport=function(m,x,A,T){m.isVector4?Bt.set(m.x,m.y,m.z,m.w):Bt.set(m,x,A,T),xt.viewport(L.copy(Bt).multiplyScalar(Q).round())},this.getScissor=function(m){return m.copy(re)},this.setScissor=function(m,x,A,T){m.isVector4?re.set(m.x,m.y,m.z,m.w):re.set(m,x,A,T),xt.scissor(Y.copy(re).multiplyScalar(Q).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(m){xt.setScissorTest(ce=m)},this.setOpaqueSort=function(m){j=m},this.setTransparentSort=function(m){St=m},this.getClearColor=function(m){return m.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(m=!0,x=!0,A=!0){let T=0;if(m){let E=!1;if(z!==null){let N=z.texture.format;E=N===ac||N===rc||N===sc}if(E){let N=z.texture.type,G=N===Vn||N===yi||N===Rs||N===Qi||N===nc||N===ic,H=zt.getClearColor(),$=zt.getClearAlpha(),et=H.r,lt=H.g,nt=H.b;G?(g[0]=et,g[1]=lt,g[2]=nt,g[3]=$,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=et,v[1]=lt,v[2]=nt,v[3]=$,D.clearBufferiv(D.COLOR,0,v))}else T|=D.COLOR_BUFFER_BIT}x&&(T|=D.DEPTH_BUFFER_BIT),A&&(T|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(T)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Nt.dispose(),me.dispose(),Ut.dispose(),S.dispose(),q.dispose(),rt.dispose(),we.dispose(),V.dispose(),Wt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ai),Z.removeEventListener("sessionend",ds),In.stop()};function ot(m){m.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;let m=jt.autoReset,x=Mt.enabled,A=Mt.autoUpdate,T=Mt.needsUpdate,E=Mt.type;Tt(),jt.autoReset=m,Mt.enabled=x,Mt.autoUpdate=A,Mt.needsUpdate=T,Mt.type=E}function bt(m){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function ne(m){let x=m.target;x.removeEventListener("dispose",ne),Ie(x)}function Ie(m){ke(m),Ut.remove(m)}function ke(m){let x=Ut.get(m).programs;x!==void 0&&(x.forEach(function(A){Wt.releaseProgram(A)}),m.isShaderMaterial&&Wt.releaseShaderCache(m))}this.renderBufferDirect=function(m,x,A,T,E,N){x===null&&(x=ve);let G=E.isMesh&&E.matrixWorld.determinant()<0,H=y(m,x,A,T,E);xt.setMaterial(T,G);let $=A.index,et=1;if(T.wireframe===!0){if($=ht.getWireframeAttribute(A),$===void 0)return;et=2}let lt=A.drawRange,nt=A.attributes.position,Et=lt.start*et,Pt=(lt.start+lt.count)*et;N!==null&&(Et=Math.max(Et,N.start*et),Pt=Math.min(Pt,(N.start+N.count)*et)),$!==null?(Et=Math.max(Et,0),Pt=Math.min(Pt,$.count)):nt!=null&&(Et=Math.max(Et,0),Pt=Math.min(Pt,nt.count));let Ft=Pt-Et;if(Ft<0||Ft===1/0)return;we.setup(E,T,H,A,$);let _t,Ct=Dt;if($!==null&&(_t=tt.get($),Ct=Kt,Ct.setIndex(_t)),E.isMesh)T.wireframe===!0?(xt.setLineWidth(T.wireframeLinewidth*mt()),Ct.setMode(D.LINES)):Ct.setMode(D.TRIANGLES);else if(E.isLine){let O=T.linewidth;O===void 0&&(O=1),xt.setLineWidth(O*mt()),E.isLineSegments?Ct.setMode(D.LINES):E.isLineLoop?Ct.setMode(D.LINE_LOOP):Ct.setMode(D.LINE_STRIP)}else E.isPoints?Ct.setMode(D.POINTS):E.isSprite&&Ct.setMode(D.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Ct.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{let O=E._multiDrawStarts,ut=E._multiDrawCounts,dt=E._multiDrawCount,ae=$?tt.get($).bytesPerElement:1,qt=Ut.get(T).currentProgram.getUniforms();for(let pe=0;pe<dt;pe++)qt.setValue(D,"_gl_DrawID",pe),Ct.render(O[pe]/ae,ut[pe])}else if(E.isInstancedMesh)Ct.renderInstances(Et,Ft,E.count);else if(A.isInstancedBufferGeometry){let O=A._maxInstanceCount!==void 0?A._maxInstanceCount:1/0,ut=Math.min(A.instanceCount,O);Ct.renderInstances(Et,Ft,ut)}else Ct.render(Et,Ft)};function Me(m,x,A){m.transparent===!0&&m.side===fn&&m.forceSinglePass===!1?(m.side=Ke,m.needsUpdate=!0,on(m,x,A),m.side=ni,m.needsUpdate=!0,on(m,x,A),m.side=fn):on(m,x,A)}this.compile=function(m,x,A=null){A===null&&(A=m),f=me.get(A),f.init(x),C.push(f),A.traverseVisible(function(E){E.isLight&&E.layers.test(x.layers)&&(f.pushLight(E),E.castShadow&&f.pushShadow(E))}),m!==A&&m.traverseVisible(function(E){E.isLight&&E.layers.test(x.layers)&&(f.pushLight(E),E.castShadow&&f.pushShadow(E))}),f.setupLights();let T=new Set;return m.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;let N=E.material;if(N)if(Array.isArray(N))for(let G=0;G<N.length;G++){let H=N[G];Me(H,A,E),T.add(H)}else Me(N,A,E),T.add(N)}),C.pop(),f=null,T},this.compileAsync=function(m,x,A=null){let T=this.compile(m,x,A);return new Promise(E=>{function N(){if(T.forEach(function(G){Ut.get(G).currentProgram.isReady()&&T.delete(G)}),T.size===0){E(m);return}setTimeout(N,10)}pt.get("KHR_parallel_shader_compile")!==null?N():setTimeout(N,10)})};let je=null;function un(m){je&&je(m)}function Ai(){In.stop()}function ds(){In.start()}let In=new Bl;In.setAnimationLoop(un),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(m){je=m,Z.setAnimationLoop(m),m===null?In.stop():In.start()},Z.addEventListener("sessionstart",Ai),Z.addEventListener("sessionend",ds),this.render=function(m,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(x),x=Z.getCamera()),m.isScene===!0&&m.onBeforeRender(w,m,x,z),f=me.get(m,C.length),f.init(x),C.push(f),Lt.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),at.setFromProjectionMatrix(Lt),kt=this.localClippingEnabled,gt=ft.init(this.clippingPlanes,kt),_=Nt.get(m,P.length),_.init(),P.push(_),Z.enabled===!0&&Z.isPresenting===!0){let N=w.xr.getDepthSensingMesh();N!==null&&Wn(N,x,-1/0,w.sortObjects)}Wn(m,x,0,w.sortObjects),_.finish(),w.sortObjects===!0&&_.sort(j,St),ct=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ct&&zt.addToRenderList(_,m),this.info.render.frame++,gt===!0&&ft.beginShadows();let A=f.state.shadowsArray;Mt.render(A,m,x),gt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let T=_.opaque,E=_.transmissive;if(f.setupLights(),x.isArrayCamera){let N=x.cameras;if(E.length>0)for(let G=0,H=N.length;G<H;G++){let $=N[G];ps(T,E,m,$)}ct&&zt.render(m);for(let G=0,H=N.length;G<H;G++){let $=N[G];fs(_,m,$,$.viewport)}}else E.length>0&&ps(T,E,m,x),ct&&zt.render(m),fs(_,m,x);z!==null&&(R.updateMultisampleRenderTarget(z),R.updateRenderTargetMipmap(z)),m.isScene===!0&&m.onAfterRender(w,m,x),we.resetDefaultState(),b=-1,M=null,C.pop(),C.length>0?(f=C[C.length-1],gt===!0&&ft.setGlobalState(w.clippingPlanes,f.state.camera)):f=null,P.pop(),P.length>0?_=P[P.length-1]:_=null};function Wn(m,x,A,T){if(m.visible===!1)return;if(m.layers.test(x.layers)){if(m.isGroup)A=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(x);else if(m.isLight)f.pushLight(m),m.castShadow&&f.pushShadow(m);else if(m.isSprite){if(!m.frustumCulled||at.intersectsSprite(m)){T&&te.setFromMatrixPosition(m.matrixWorld).applyMatrix4(Lt);let G=rt.update(m),H=m.material;H.visible&&_.push(m,G,H,A,te.z,null)}}else if((m.isMesh||m.isLine||m.isPoints)&&(!m.frustumCulled||at.intersectsObject(m))){let G=rt.update(m),H=m.material;if(T&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),te.copy(m.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),te.copy(G.boundingSphere.center)),te.applyMatrix4(m.matrixWorld).applyMatrix4(Lt)),Array.isArray(H)){let $=G.groups;for(let et=0,lt=$.length;et<lt;et++){let nt=$[et],Et=H[nt.materialIndex];Et&&Et.visible&&_.push(m,G,Et,A,te.z,nt)}}else H.visible&&_.push(m,G,H,A,te.z,null)}}let N=m.children;for(let G=0,H=N.length;G<H;G++)Wn(N[G],x,A,T)}function fs(m,x,A,T){let E=m.opaque,N=m.transmissive,G=m.transparent;f.setupLightsView(A),gt===!0&&ft.setGlobalState(w.clippingPlanes,A),T&&xt.viewport(L.copy(T)),E.length>0&&oi(E,x,A),N.length>0&&oi(N,x,A),G.length>0&&oi(G,x,A),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ps(m,x,A,T){if((A.isScene===!0?A.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[T.id]===void 0&&(f.state.transmissionRenderTarget[T.id]=new Hn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Bs:Vn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let N=f.state.transmissionRenderTarget[T.id],G=T.viewport||L;N.setSize(G.z,G.w);let H=w.getRenderTarget();w.setRenderTarget(N),w.getClearColor(K),st=w.getClearAlpha(),st<1&&w.setClearColor(16777215,.5),w.clear(),ct&&zt.render(A);let $=w.toneMapping;w.toneMapping=ei;let et=T.viewport;if(T.viewport!==void 0&&(T.viewport=void 0),f.setupLightsView(T),gt===!0&&ft.setGlobalState(w.clippingPlanes,T),oi(m,A,T),R.updateMultisampleRenderTarget(N),R.updateRenderTargetMipmap(N),pt.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let nt=0,Et=x.length;nt<Et;nt++){let Pt=x[nt],Ft=Pt.object,_t=Pt.geometry,Ct=Pt.material,O=Pt.group;if(Ct.side===fn&&Ft.layers.test(T.layers)){let ut=Ct.side;Ct.side=Ke,Ct.needsUpdate=!0,Ci(Ft,A,T,_t,Ct,O),Ct.side=ut,Ct.needsUpdate=!0,lt=!0}}lt===!0&&(R.updateMultisampleRenderTarget(N),R.updateRenderTargetMipmap(N))}w.setRenderTarget(H),w.setClearColor(K,st),et!==void 0&&(T.viewport=et),w.toneMapping=$}function oi(m,x,A){let T=x.isScene===!0?x.overrideMaterial:null;for(let E=0,N=m.length;E<N;E++){let G=m[E],H=G.object,$=G.geometry,et=T===null?G.material:T,lt=G.group;H.layers.test(A.layers)&&Ci(H,x,A,$,et,lt)}}function Ci(m,x,A,T,E,N){m.onBeforeRender(w,x,A,T,E,N),m.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),E.onBeforeRender(w,x,A,T,m,N),E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=Ke,E.needsUpdate=!0,w.renderBufferDirect(A,x,T,E,m,N),E.side=ni,E.needsUpdate=!0,w.renderBufferDirect(A,x,T,E,m,N),E.side=fn):w.renderBufferDirect(A,x,T,E,m,N),m.onAfterRender(w,x,A,T,E,N)}function on(m,x,A){x.isScene!==!0&&(x=ve);let T=Ut.get(m),E=f.state.lights,N=f.state.shadowsArray,G=E.state.version,H=Wt.getParameters(m,E.state,N,x,A),$=Wt.getProgramCacheKey(H),et=T.programs;T.environment=m.isMeshStandardMaterial?x.environment:null,T.fog=x.fog,T.envMap=(m.isMeshStandardMaterial?q:S).get(m.envMap||T.environment),T.envMapRotation=T.environment!==null&&m.envMap===null?x.environmentRotation:m.envMapRotation,et===void 0&&(m.addEventListener("dispose",ne),et=new Map,T.programs=et);let lt=et.get($);if(lt!==void 0){if(T.currentProgram===lt&&T.lightsStateVersion===G)return gs(m,H),lt}else H.uniforms=Wt.getUniforms(m),m.onBeforeCompile(H,w),lt=Wt.acquireProgram(H,$),et.set($,lt),T.uniforms=H.uniforms;let nt=T.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(nt.clippingPlanes=ft.uniform),gs(m,H),T.needsLights=k(m),T.lightsStateVersion=G,T.needsLights&&(nt.ambientLightColor.value=E.state.ambient,nt.lightProbe.value=E.state.probe,nt.directionalLights.value=E.state.directional,nt.directionalLightShadows.value=E.state.directionalShadow,nt.spotLights.value=E.state.spot,nt.spotLightShadows.value=E.state.spotShadow,nt.rectAreaLights.value=E.state.rectArea,nt.ltc_1.value=E.state.rectAreaLTC1,nt.ltc_2.value=E.state.rectAreaLTC2,nt.pointLights.value=E.state.point,nt.pointLightShadows.value=E.state.pointShadow,nt.hemisphereLights.value=E.state.hemi,nt.directionalShadowMap.value=E.state.directionalShadowMap,nt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,nt.spotShadowMap.value=E.state.spotShadowMap,nt.spotLightMatrix.value=E.state.spotLightMatrix,nt.spotLightMap.value=E.state.spotLightMap,nt.pointShadowMap.value=E.state.pointShadowMap,nt.pointShadowMatrix.value=E.state.pointShadowMatrix),T.currentProgram=lt,T.uniformsList=null,lt}function ms(m){if(m.uniformsList===null){let x=m.currentProgram.getUniforms();m.uniformsList=Zi.seqWithValue(x.seq,m.uniforms)}return m.uniformsList}function gs(m,x){let A=Ut.get(m);A.outputColorSpace=x.outputColorSpace,A.batching=x.batching,A.batchingColor=x.batchingColor,A.instancing=x.instancing,A.instancingColor=x.instancingColor,A.instancingMorph=x.instancingMorph,A.skinning=x.skinning,A.morphTargets=x.morphTargets,A.morphNormals=x.morphNormals,A.morphColors=x.morphColors,A.morphTargetsCount=x.morphTargetsCount,A.numClippingPlanes=x.numClippingPlanes,A.numIntersection=x.numClipIntersection,A.vertexAlphas=x.vertexAlphas,A.vertexTangents=x.vertexTangents,A.toneMapping=x.toneMapping}function y(m,x,A,T,E){x.isScene!==!0&&(x=ve),R.resetTextureUnits();let N=x.fog,G=T.isMeshStandardMaterial?x.environment:null,H=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:os,$=(T.isMeshStandardMaterial?q:S).get(T.envMap||G),et=T.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,lt=!!A.attributes.tangent&&(!!T.normalMap||T.anisotropy>0),nt=!!A.morphAttributes.position,Et=!!A.morphAttributes.normal,Pt=!!A.morphAttributes.color,Ft=ei;T.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ft=w.toneMapping);let _t=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Ct=_t!==void 0?_t.length:0,O=Ut.get(T),ut=f.state.lights;if(gt===!0&&(kt===!0||m!==M)){let Re=m===M&&T.id===b;ft.setState(T,m,Re)}let dt=!1;T.version===O.__version?(O.needsLights&&O.lightsStateVersion!==ut.state.version||O.outputColorSpace!==H||E.isBatchedMesh&&O.batching===!1||!E.isBatchedMesh&&O.batching===!0||E.isBatchedMesh&&O.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&O.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&O.instancing===!1||!E.isInstancedMesh&&O.instancing===!0||E.isSkinnedMesh&&O.skinning===!1||!E.isSkinnedMesh&&O.skinning===!0||E.isInstancedMesh&&O.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&O.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&O.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&O.instancingMorph===!1&&E.morphTexture!==null||O.envMap!==$||T.fog===!0&&O.fog!==N||O.numClippingPlanes!==void 0&&(O.numClippingPlanes!==ft.numPlanes||O.numIntersection!==ft.numIntersection)||O.vertexAlphas!==et||O.vertexTangents!==lt||O.morphTargets!==nt||O.morphNormals!==Et||O.morphColors!==Pt||O.toneMapping!==Ft||O.morphTargetsCount!==Ct)&&(dt=!0):(dt=!0,O.__version=T.version);let ae=O.currentProgram;dt===!0&&(ae=on(T,x,E));let qt=!1,pe=!1,Ve=!1,Qt=ae.getUniforms(),ge=O.uniforms;if(xt.useProgram(ae.program)&&(qt=!0,pe=!0,Ve=!0),T.id!==b&&(b=T.id,pe=!0),qt||M!==m){xt.buffers.depth.getReversed()?(vt.copy(m.projectionMatrix),Fh(vt),Oh(vt),Qt.setValue(D,"projectionMatrix",vt)):Qt.setValue(D,"projectionMatrix",m.projectionMatrix),Qt.setValue(D,"viewMatrix",m.matrixWorldInverse);let Ue=Qt.map.cameraPosition;Ue!==void 0&&Ue.setValue(D,se.setFromMatrixPosition(m.matrixWorld)),Ot.logarithmicDepthBuffer&&Qt.setValue(D,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(T.isMeshPhongMaterial||T.isMeshToonMaterial||T.isMeshLambertMaterial||T.isMeshBasicMaterial||T.isMeshStandardMaterial||T.isShaderMaterial)&&Qt.setValue(D,"isOrthographic",m.isOrthographicCamera===!0),M!==m&&(M=m,pe=!0,Ve=!0)}if(E.isSkinnedMesh){Qt.setOptional(D,E,"bindMatrix"),Qt.setOptional(D,E,"bindMatrixInverse");let Re=E.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),Qt.setValue(D,"boneTexture",Re.boneTexture,R))}E.isBatchedMesh&&(Qt.setOptional(D,E,"batchingTexture"),Qt.setValue(D,"batchingTexture",E._matricesTexture,R),Qt.setOptional(D,E,"batchingIdTexture"),Qt.setValue(D,"batchingIdTexture",E._indirectTexture,R),Qt.setOptional(D,E,"batchingColorTexture"),E._colorsTexture!==null&&Qt.setValue(D,"batchingColorTexture",E._colorsTexture,R));let De=A.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0)&&Zt.update(E,A,ae),(pe||O.receiveShadow!==E.receiveShadow)&&(O.receiveShadow=E.receiveShadow,Qt.setValue(D,"receiveShadow",E.receiveShadow)),T.isMeshGouraudMaterial&&T.envMap!==null&&(ge.envMap.value=$,ge.flipEnvMap.value=$.isCubeTexture&&$.isRenderTargetTexture===!1?-1:1),T.isMeshStandardMaterial&&T.envMap===null&&x.environment!==null&&(ge.envMapIntensity.value=x.environmentIntensity),pe&&(Qt.setValue(D,"toneMappingExposure",w.toneMappingExposure),O.needsLights&&I(ge,Ve),N&&T.fog===!0&&Rt.refreshFogUniforms(ge,N),Rt.refreshMaterialUniforms(ge,T,Q,it,f.state.transmissionRenderTarget[m.id]),Zi.upload(D,ms(O),ge,R)),T.isShaderMaterial&&T.uniformsNeedUpdate===!0&&(Zi.upload(D,ms(O),ge,R),T.uniformsNeedUpdate=!1),T.isSpriteMaterial&&Qt.setValue(D,"center",E.center),Qt.setValue(D,"modelViewMatrix",E.modelViewMatrix),Qt.setValue(D,"normalMatrix",E.normalMatrix),Qt.setValue(D,"modelMatrix",E.matrixWorld),T.isShaderMaterial||T.isRawShaderMaterial){let Re=T.uniformsGroups;for(let Ue=0,Yt=Re.length;Ue<Yt;Ue++){let Vt=Re[Ue];V.update(Vt,ae),V.bind(Vt,ae)}}return ae}function I(m,x){m.ambientLightColor.needsUpdate=x,m.lightProbe.needsUpdate=x,m.directionalLights.needsUpdate=x,m.directionalLightShadows.needsUpdate=x,m.pointLights.needsUpdate=x,m.pointLightShadows.needsUpdate=x,m.spotLights.needsUpdate=x,m.spotLightShadows.needsUpdate=x,m.rectAreaLights.needsUpdate=x,m.hemisphereLights.needsUpdate=x}function k(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(m,x,A){Ut.get(m.texture).__webglTexture=x,Ut.get(m.depthTexture).__webglTexture=A;let T=Ut.get(m);T.__hasExternalTextures=!0,T.__autoAllocateDepthBuffer=A===void 0,T.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),T.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(m,x){let A=Ut.get(m);A.__webglFramebuffer=x,A.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(m,x=0,A=0){z=m,U=x,F=A;let T=!0,E=null,N=!1,G=!1;if(m){let $=Ut.get(m);if($.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(D.FRAMEBUFFER,null),T=!1;else if($.__webglFramebuffer===void 0)R.setupRenderTarget(m);else if($.__hasExternalTextures)R.rebindTextures(m,Ut.get(m.texture).__webglTexture,Ut.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let nt=m.depthTexture;if($.__boundDepthTexture!==nt){if(nt!==null&&Ut.has(nt)&&(m.width!==nt.image.width||m.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(m)}}let et=m.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(G=!0);let lt=Ut.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(lt[x])?E=lt[x][A]:E=lt[x],N=!0):m.samples>0&&R.useMultisampledRTT(m)===!1?E=Ut.get(m).__webglMultisampledFramebuffer:Array.isArray(lt)?E=lt[A]:E=lt,L.copy(m.viewport),Y.copy(m.scissor),X=m.scissorTest}else L.copy(Bt).multiplyScalar(Q).floor(),Y.copy(re).multiplyScalar(Q).floor(),X=ce;if(xt.bindFramebuffer(D.FRAMEBUFFER,E)&&T&&xt.drawBuffers(m,E),xt.viewport(L),xt.scissor(Y),xt.setScissorTest(X),N){let $=Ut.get(m.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+x,$.__webglTexture,A)}else if(G){let $=Ut.get(m.texture),et=x||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,$.__webglTexture,A||0,et)}b=-1},this.readRenderTargetPixels=function(m,x,A,T,E,N,G){if(!(m&&m.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=Ut.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&G!==void 0&&(H=H[G]),H){xt.bindFramebuffer(D.FRAMEBUFFER,H);try{let $=m.texture,et=$.format,lt=$.type;if(!Ot.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=m.width-T&&A>=0&&A<=m.height-E&&D.readPixels(x,A,T,E,At.convert(et),At.convert(lt),N)}finally{let $=z!==null?Ut.get(z).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,$)}}},this.readRenderTargetPixelsAsync=async function(m,x,A,T,E,N,G){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=Ut.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&G!==void 0&&(H=H[G]),H){let $=m.texture,et=$.format,lt=$.type;if(!Ot.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(x>=0&&x<=m.width-T&&A>=0&&A<=m.height-E){xt.bindFramebuffer(D.FRAMEBUFFER,H);let nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.bufferData(D.PIXEL_PACK_BUFFER,N.byteLength,D.STREAM_READ),D.readPixels(x,A,T,E,At.convert(et),At.convert(lt),0);let Et=z!==null?Ut.get(z).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,Et);let Pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Nh(D,Pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,N),D.deleteBuffer(nt),D.deleteSync(Pt),N}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(m,x=null,A=0){m.isTexture!==!0&&(bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),x=arguments[0]||null,m=arguments[1]);let T=Math.pow(2,-A),E=Math.floor(m.image.width*T),N=Math.floor(m.image.height*T),G=x!==null?x.x:0,H=x!==null?x.y:0;R.setTexture2D(m,0),D.copyTexSubImage2D(D.TEXTURE_2D,A,0,0,G,H,E,N),xt.unbindTexture()},this.copyTextureToTexture=function(m,x,A=null,T=null,E=0){m.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture function signature has changed."),T=arguments[0]||null,m=arguments[1],x=arguments[2],E=arguments[3]||0,A=null);let N,G,H,$,et,lt,nt,Et,Pt,Ft=m.isCompressedTexture?m.mipmaps[E]:m.image;A!==null?(N=A.max.x-A.min.x,G=A.max.y-A.min.y,H=A.isBox3?A.max.z-A.min.z:1,$=A.min.x,et=A.min.y,lt=A.isBox3?A.min.z:0):(N=Ft.width,G=Ft.height,H=Ft.depth||1,$=0,et=0,lt=0),T!==null?(nt=T.x,Et=T.y,Pt=T.z):(nt=0,Et=0,Pt=0);let _t=At.convert(x.format),Ct=At.convert(x.type),O;x.isData3DTexture?(R.setTexture3D(x,0),O=D.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(R.setTexture2DArray(x,0),O=D.TEXTURE_2D_ARRAY):(R.setTexture2D(x,0),O=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,x.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,x.unpackAlignment);let ut=D.getParameter(D.UNPACK_ROW_LENGTH),dt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ae=D.getParameter(D.UNPACK_SKIP_PIXELS),qt=D.getParameter(D.UNPACK_SKIP_ROWS),pe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$),D.pixelStorei(D.UNPACK_SKIP_ROWS,et),D.pixelStorei(D.UNPACK_SKIP_IMAGES,lt);let Ve=m.isDataArrayTexture||m.isData3DTexture,Qt=x.isDataArrayTexture||x.isData3DTexture;if(m.isRenderTargetTexture||m.isDepthTexture){let ge=Ut.get(m),De=Ut.get(x),Re=Ut.get(ge.__renderTarget),Ue=Ut.get(De.__renderTarget);xt.bindFramebuffer(D.READ_FRAMEBUFFER,Re.__webglFramebuffer),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Yt=0;Yt<H;Yt++)Ve&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(m).__webglTexture,E,lt+Yt),m.isDepthTexture?(Qt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(x).__webglTexture,E,Pt+Yt),D.blitFramebuffer($,et,N,G,nt,Et,N,G,D.DEPTH_BUFFER_BIT,D.NEAREST)):Qt?D.copyTexSubImage3D(O,E,nt,Et,Pt+Yt,$,et,N,G):D.copyTexSubImage2D(O,E,nt,Et,Pt+Yt,$,et,N,G);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qt?m.isDataTexture||m.isData3DTexture?D.texSubImage3D(O,E,nt,Et,Pt,N,G,H,_t,Ct,Ft.data):x.isCompressedArrayTexture?D.compressedTexSubImage3D(O,E,nt,Et,Pt,N,G,H,_t,Ft.data):D.texSubImage3D(O,E,nt,Et,Pt,N,G,H,_t,Ct,Ft):m.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,E,nt,Et,N,G,_t,Ct,Ft.data):m.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,E,nt,Et,Ft.width,Ft.height,_t,Ft.data):D.texSubImage2D(D.TEXTURE_2D,E,nt,Et,N,G,_t,Ct,Ft);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ae),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pe),E===0&&x.generateMipmaps&&D.generateMipmap(O),xt.unbindTexture()},this.copyTextureToTexture3D=function(m,x,A=null,T=null,E=0){return m.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),A=arguments[0]||null,T=arguments[1]||null,m=arguments[2],x=arguments[3],E=arguments[4]||0),bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(m,x,A,T,E)},this.initRenderTarget=function(m){Ut.get(m).__webglFramebuffer===void 0&&R.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?R.setTextureCube(m,0):m.isData3DTexture?R.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?R.setTexture2DArray(m,0):R.setTexture2D(m,0),xt.unbindTexture()},this.resetState=function(){U=0,F=0,z=null,xt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var ns=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Rr=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],p=n[s+1]-c,u=(a-c)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],a=[],o=new B,l=new Pe;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Xe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ls=class extends mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=h-this.aY;l=p*c-u*d+this.aX,h=p*d+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends Ls{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,d){let p=(a-r)/h-(o-r)/(h+c)+(o-a)/c,u=(o-a)/c-(l-a)/(c+d)+(l-o)/d;p*=c,u*=c,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ar=new B,Ea=new cc,Ta=new cc,Aa=new cc,is=class extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(ar.subVectors(s[0],s[1]).add(s[0]),h=ar);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ar),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(p),u),_=Math.pow(p.distanceToSquared(c),u);v<1e-4&&(v=1),g<1e-4&&(g=v),_<1e-4&&(_=v),Ea.initNonuniformCatmullRom(h.x,d.x,p.x,c.x,g,v,_),Ta.initNonuniformCatmullRom(h.y,d.y,p.y,c.y,g,v,_),Aa.initNonuniformCatmullRom(h.z,d.z,p.z,c.z,g,v,_)}else this.curveType==="catmullrom"&&(Ea.initCatmullRom(h.x,d.x,p.x,c.x,this.tension),Ta.initCatmullRom(h.y,d.y,p.y,c.y,this.tension),Aa.initCatmullRom(h.z,d.z,p.z,c.z,this.tension));return n.set(Ea.calc(l),Ta.calc(l),Aa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Lm(i,t){let e=1-i;return e*e*t}function Dm(i,t){return 2*(1-i)*i*t}function Um(i,t){return i*i*t}function Ts(i,t,e,n){return Lm(i,t)+Dm(i,e)+Um(i,n)}function Nm(i,t){let e=1-i;return e*e*e*t}function Fm(i,t){let e=1-i;return 3*e*e*i*t}function Om(i,t){return 3*(1-i)*i*i*t}function Bm(i,t){return i*i*i*t}function As(i,t,e,n,s){return Nm(i,t)+Fm(i,e)+Om(i,n)+Bm(i,s)}var Ir=class extends mn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(As(t,s.x,r.x,a.x,o.x),As(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends mn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(As(t,s.x,r.x,a.x,o.x),As(t,s.y,r.y,a.y,o.y),As(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pr=class extends mn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends mn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends mn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,s.x,r.x,a.x),Ts(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends mn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,s.x,r.x,a.x),Ts(t,s.y,r.y,a.y),Ts(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(fl(o,l.x,h.x,c.x,d.x),fl(o,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Nr=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:is,CubicBezierCurve:Ir,CubicBezierCurve3:Fo,EllipseCurve:Ls,LineCurve:Pr,LineCurve3:Oo,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Dr,SplineCurve:Ur}),Bo=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nr[s.type]().fromJSON(s))}return this}},Fr=class extends Bo{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Pr(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Lr(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ir(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ur(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new Ls(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Or=class i extends Qe{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,d=new B,p=new yt,u=new B,g=new B,v=new B,_=0,f=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:_=t[P+1].x-t[P].x,f=t[P+1].y-t[P].y,u.x=f*1,u.y=-_,u.z=f*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:_=t[P+1].x-t[P].x,f=t[P+1].y-t[P].y,u.x=f*1,u.y=-_,u.z=f*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let P=0;P<=e;P++){let C=n+P*c*s,w=Math.sin(C),W=Math.cos(C);for(let U=0;U<=t.length-1;U++){d.x=t[U].x*w,d.y=t[U].y,d.z=t[U].x*W,a.push(d.x,d.y,d.z),p.x=P/e,p.y=U/(t.length-1),o.push(p.x,p.y);let F=l[3*U+0]*w,z=l[3*U+1],b=l[3*U+0]*W;h.push(F,z,b)}}for(let P=0;P<e;P++)for(let C=0;C<t.length-1;C++){let w=C+P*t.length,W=w,U=w+t.length,F=w+t.length+1,z=w+1;r.push(W,U,z),r.push(F,z,U)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ri=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],p=[],u=[],g=0,v=[],_=n/2,f=0;P(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(c),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(u,2));function P(){let w=new B,W=new B,U=0,F=(e-t)/n;for(let z=0;z<=r;z++){let b=[],M=z/r,L=M*(e-t)+t;for(let Y=0;Y<=s;Y++){let X=Y/s,K=X*l+o,st=Math.sin(K),J=Math.cos(K);W.x=L*st,W.y=-M*n+_,W.z=L*J,d.push(W.x,W.y,W.z),w.set(st,F,J).normalize(),p.push(w.x,w.y,w.z),u.push(X,1-M),b.push(g++)}v.push(b)}for(let z=0;z<s;z++)for(let b=0;b<r;b++){let M=v[b][z],L=v[b+1][z],Y=v[b+1][z+1],X=v[b][z+1];(t>0||b!==0)&&(c.push(M,L,X),U+=3),(e>0||b!==r-1)&&(c.push(L,Y,X),U+=3)}h.addGroup(f,U,0),f+=U}function C(w){let W=g,U=new yt,F=new B,z=0,b=w===!0?t:e,M=w===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,_*M,0),p.push(0,M,0),u.push(.5,.5),g++;let L=g;for(let Y=0;Y<=s;Y++){let K=Y/s*l+o,st=Math.cos(K),J=Math.sin(K);F.x=b*J,F.y=_*M,F.z=b*st,d.push(F.x,F.y,F.z),p.push(0,M,0),U.x=st*.5+.5,U.y=J*.5*M+.5,u.push(U.x,U.y),g++}for(let Y=0;Y<s;Y++){let X=W+Y,K=L+Y;w===!0?c.push(K,K+1,X):c.push(K+1,K,X),z+=3}h.addGroup(f,z,w===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class i extends ri{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cn=class extends Fr{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fr().fromJSON(s))}return this}},zm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gl(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,d,p,u;if(n&&(r=Wm(i,t,r,e)),i.length>80*e){o=h=i[0],l=c=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>c&&(c=p);u=Math.max(h-o,c-l),u=u!==0?32767/u:0}return Ds(r,a,e,o,l,u,0),a}};function Gl(i,t,e,n,s){let r,a;if(s===e0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=pl(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=pl(r,i[r],i[r+1],a);return a&&Yr(a,a.next)&&(Ns(a),a=a.next),a}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$m(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?Vm(i,n,s,r):km(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Ns(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Hm(bi(i),t,e),Ds(i,t,e,n,s,r,2)):a===2&&Gm(i,t,e,n,s,r):Ds(bi(i),t,e,n,s,r,1);break}}}function km(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=s<r?s<a?s:a:r<a?r:a,d=o<l?o<h?o:h:l<h?l:h,p=s>r?s>a?s:a:r>a?r:a,u=o>l?o>h?o:h:l>h?l:h,g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=p&&g.y>=d&&g.y<=u&&Wi(s,o,r,l,a,h,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,d=r.y,p=a.y,u=o<l?o<h?o:h:l<h?l:h,g=c<d?c<p?c:p:d<p?d:p,v=o>l?o>h?o:h:l>h?l:h,_=c>d?c>p?c:p:d>p?d:p,f=zo(u,g,t,e,n),P=zo(v,_,t,e,n),C=i.prevZ,w=i.nextZ;for(;C&&C.z>=f&&w&&w.z<=P;){if(C.x>=u&&C.x<=v&&C.y>=g&&C.y<=_&&C!==s&&C!==a&&Wi(o,c,l,d,h,p,C.x,C.y)&&Oe(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=u&&w.x<=v&&w.y>=g&&w.y<=_&&w!==s&&w!==a&&Wi(o,c,l,d,h,p,w.x,w.y)&&Oe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=f;){if(C.x>=u&&C.x<=v&&C.y>=g&&C.y<=_&&C!==s&&C!==a&&Wi(o,c,l,d,h,p,C.x,C.y)&&Oe(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=P;){if(w.x>=u&&w.x<=v&&w.y>=g&&w.y<=_&&w!==s&&w!==a&&Wi(o,c,l,d,h,p,w.x,w.y)&&Oe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Hm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Yr(s,r)&&Wl(s,n,n.next,r)&&Us(s,r)&&Us(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ns(n),Ns(n.next),n=i=r),n=n.next}while(n!==i);return bi(n)}function Gm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qm(a,o)){let l=Xl(a,o);a=bi(a,a.next),l=bi(l,l.next),Ds(a,t,e,n,s,r,0),Ds(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Wm(i,t,e,n){let s=[],r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=Gl(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(Km(h));for(s.sort(Xm),r=0;r<s.length;r++)e=qm(s[r],e);return e}function Xm(i,t){return i.x-t.x}function qm(i,t){let e=Ym(i,t);if(!e)return t;let n=Xl(e,i);return bi(n,n.next),bi(e,e.next)}function Ym(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Wi(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Us(e,i)&&(d<c||d===c&&(e.x>s.x||e.x===s.x&&Zm(s,e)))&&(s=e,c=d)),e=e.next;while(e!==o);return s}function Zm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function $m(i,t,e,n){let s=i;do s.z===0&&(s.z=zo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jm(s)}function Jm(i){let t,e,n,s,r,a,o,l,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function zo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Qm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jm(i,t)&&(Us(i,t)&&Us(t,i)&&t0(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Yr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yr(i,t){return i.x===t.x&&i.y===t.y}function Wl(i,t,e,n){let s=cr(Oe(i,t,e)),r=cr(Oe(i,t,n)),a=cr(Oe(e,n,i)),o=cr(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&or(i,e,t)||r===0&&or(i,n,t)||a===0&&or(e,i,n)||o===0&&or(e,t,n))}function or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function cr(i){return i>0?1:i<0?-1:0}function jm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Us(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function t0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xl(i,t){let e=new ko(i.i,i.x,i.y),n=new ko(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pl(i,t,e,n){let s=new ko(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ko(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function e0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ml(t),gl(n,t);let a=t.length;e.forEach(ml);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,gl(n,e[l]);let o=zm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ml(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gn=class i extends Qe{constructor(t=new Cn([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:n0,C,w=!1,W,U,F,z;f&&(C=f.getSpacedPoints(c),w=!0,p=!1,W=f.computeFrenetFrames(c,!1),U=new B,F=new B,z=new B),p||(_=0,u=0,g=0,v=0);let b=o.extractPoints(h),M=b.shape,L=b.holes;if(!Cs.isClockWise(M)){M=M.reverse();for(let ct=0,mt=L.length;ct<mt;ct++){let D=L[ct];Cs.isClockWise(D)&&(L[ct]=D.reverse())}}let X=Cs.triangulateShape(M,L),K=M;for(let ct=0,mt=L.length;ct<mt;ct++){let D=L[ct];M=M.concat(D)}function st(ct,mt,D){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(mt,D)}let J=M.length,it=X.length;function Q(ct,mt,D){let Xt,pt,Ot,xt=ct.x-mt.x,jt=ct.y-mt.y,Ut=D.x-ct.x,R=D.y-ct.y,S=xt*xt+jt*jt,q=xt*R-jt*Ut;if(Math.abs(q)>Number.EPSILON){let tt=Math.sqrt(S),ht=Math.sqrt(Ut*Ut+R*R),rt=mt.x-jt/tt,Wt=mt.y+xt/tt,Rt=D.x-R/ht,Nt=D.y+Ut/ht,me=((Rt-rt)*R-(Nt-Wt)*Ut)/(xt*R-jt*Ut);Xt=rt+xt*me-ct.x,pt=Wt+jt*me-ct.y;let ft=Xt*Xt+pt*pt;if(ft<=2)return new yt(Xt,pt);Ot=Math.sqrt(ft/2)}else{let tt=!1;xt>Number.EPSILON?Ut>Number.EPSILON&&(tt=!0):xt<-Number.EPSILON?Ut<-Number.EPSILON&&(tt=!0):Math.sign(jt)===Math.sign(R)&&(tt=!0),tt?(Xt=-jt,pt=xt,Ot=Math.sqrt(S)):(Xt=xt,pt=jt,Ot=Math.sqrt(S/2))}return new yt(Xt/Ot,pt/Ot)}let j=[];for(let ct=0,mt=K.length,D=mt-1,Xt=ct+1;ct<mt;ct++,D++,Xt++)D===mt&&(D=0),Xt===mt&&(Xt=0),j[ct]=Q(K[ct],K[D],K[Xt]);let St=[],Bt,re=j.concat();for(let ct=0,mt=L.length;ct<mt;ct++){let D=L[ct];Bt=[];for(let Xt=0,pt=D.length,Ot=pt-1,xt=Xt+1;Xt<pt;Xt++,Ot++,xt++)Ot===pt&&(Ot=0),xt===pt&&(xt=0),Bt[Xt]=Q(D[Xt],D[Ot],D[xt]);St.push(Bt),re=re.concat(Bt)}for(let ct=0;ct<_;ct++){let mt=ct/_,D=u*Math.cos(mt*Math.PI/2),Xt=g*Math.sin(mt*Math.PI/2)+v;for(let pt=0,Ot=K.length;pt<Ot;pt++){let xt=st(K[pt],j[pt],Xt);vt(xt.x,xt.y,-D)}for(let pt=0,Ot=L.length;pt<Ot;pt++){let xt=L[pt];Bt=St[pt];for(let jt=0,Ut=xt.length;jt<Ut;jt++){let R=st(xt[jt],Bt[jt],Xt);vt(R.x,R.y,-D)}}}let ce=g+v;for(let ct=0;ct<J;ct++){let mt=p?st(M[ct],re[ct],ce):M[ct];w?(F.copy(W.normals[0]).multiplyScalar(mt.x),U.copy(W.binormals[0]).multiplyScalar(mt.y),z.copy(C[0]).add(F).add(U),vt(z.x,z.y,z.z)):vt(mt.x,mt.y,0)}for(let ct=1;ct<=c;ct++)for(let mt=0;mt<J;mt++){let D=p?st(M[mt],re[mt],ce):M[mt];w?(F.copy(W.normals[ct]).multiplyScalar(D.x),U.copy(W.binormals[ct]).multiplyScalar(D.y),z.copy(C[ct]).add(F).add(U),vt(z.x,z.y,z.z)):vt(D.x,D.y,d/c*ct)}for(let ct=_-1;ct>=0;ct--){let mt=ct/_,D=u*Math.cos(mt*Math.PI/2),Xt=g*Math.sin(mt*Math.PI/2)+v;for(let pt=0,Ot=K.length;pt<Ot;pt++){let xt=st(K[pt],j[pt],Xt);vt(xt.x,xt.y,d+D)}for(let pt=0,Ot=L.length;pt<Ot;pt++){let xt=L[pt];Bt=St[pt];for(let jt=0,Ut=xt.length;jt<Ut;jt++){let R=st(xt[jt],Bt[jt],Xt);w?vt(R.x,R.y+C[c-1].y,C[c-1].x+D):vt(R.x,R.y,d+D)}}}at(),gt();function at(){let ct=s.length/3;if(p){let mt=0,D=J*mt;for(let Xt=0;Xt<it;Xt++){let pt=X[Xt];Lt(pt[2]+D,pt[1]+D,pt[0]+D)}mt=c+_*2,D=J*mt;for(let Xt=0;Xt<it;Xt++){let pt=X[Xt];Lt(pt[0]+D,pt[1]+D,pt[2]+D)}}else{for(let mt=0;mt<it;mt++){let D=X[mt];Lt(D[2],D[1],D[0])}for(let mt=0;mt<it;mt++){let D=X[mt];Lt(D[0]+J*c,D[1]+J*c,D[2]+J*c)}}n.addGroup(ct,s.length/3-ct,0)}function gt(){let ct=s.length/3,mt=0;kt(K,mt),mt+=K.length;for(let D=0,Xt=L.length;D<Xt;D++){let pt=L[D];kt(pt,mt),mt+=pt.length}n.addGroup(ct,s.length/3-ct,1)}function kt(ct,mt){let D=ct.length;for(;--D>=0;){let Xt=D,pt=D-1;pt<0&&(pt=ct.length-1);for(let Ot=0,xt=c+_*2;Ot<xt;Ot++){let jt=J*Ot,Ut=J*(Ot+1),R=mt+Xt+jt,S=mt+pt+jt,q=mt+pt+Ut,tt=mt+Xt+Ut;se(R,S,q,tt)}}}function vt(ct,mt,D){l.push(ct),l.push(mt),l.push(D)}function Lt(ct,mt,D){te(ct),te(mt),te(D);let Xt=s.length/3,pt=P.generateTopUV(n,s,Xt-3,Xt-2,Xt-1);ve(pt[0]),ve(pt[1]),ve(pt[2])}function se(ct,mt,D,Xt){te(ct),te(mt),te(Xt),te(mt),te(D),te(Xt);let pt=s.length/3,Ot=P.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);ve(Ot[0]),ve(Ot[1]),ve(Ot[3]),ve(Ot[1]),ve(Ot[2]),ve(Ot[3])}function te(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function ve(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nr[s.type]().fromJSON(s)),new i(n,t.options)}},n0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],v=t[r*3],_=t[r*3+1],f=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new yt(a,1-l),new yt(h,1-d),new yt(p,1-g),new yt(v,1-f)]:[new yt(o,1-l),new yt(c,1-d),new yt(u,1-g),new yt(_,1-f)]}};function i0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new B,p=new B,u=[],g=[],v=[],_=[];for(let f=0;f<=n;f++){let P=[],C=f/n,w=0;f===0&&a===0?w=.5/e:f===n&&l===Math.PI&&(w=-.5/e);for(let W=0;W<=e;W++){let U=W/e;d.x=-t*Math.cos(s+U*r)*Math.sin(a+C*o),d.y=t*Math.cos(a+C*o),d.z=t*Math.sin(s+U*r)*Math.sin(a+C*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),_.push(U+w,1-C),P.push(h++)}c.push(P)}for(let f=0;f<n;f++)for(let P=0;P<e;P++){let C=c[f][P+1],w=c[f][P],W=c[f+1][P],U=c[f+1][P+1];(f!==0||a>0)&&u.push(C,w,U),(f!==n-1||l<Math.PI)&&u.push(w,W,U)}this.setIndex(u),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new B,d=new B,p=new B;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,_=u/n*Math.PI*2;d.x=(t+e*Math.cos(_))*Math.cos(v),d.y=(t+e*Math.cos(_))*Math.sin(v),d.z=e*Math.sin(_),o.push(d.x,d.y,d.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),p.subVectors(d,c).normalize(),l.push(p.x,p.y,p.z),h.push(g/s),h.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,_=(s+1)*(u-1)+g-1,f=(s+1)*(u-1)+g,P=(s+1)*u+g;a.push(v,_,P),a.push(_,f,P)}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Br=class i extends Qe{constructor(t=new Dr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,h=new yt,c=new B,d=[],p=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(u,2));function v(){for(let C=0;C<e;C++)_(C);_(r===!1?e:0),P(),f()}function _(C){c=t.getPointAt(C/e,c);let w=a.normals[C],W=a.binormals[C];for(let U=0;U<=s;U++){let F=U/s*Math.PI*2,z=Math.sin(F),b=-Math.cos(F);l.x=b*w.x+z*W.x,l.y=b*w.y+z*W.y,l.z=b*w.z+z*W.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let C=1;C<=e;C++)for(let w=1;w<=s;w++){let W=(s+1)*(C-1)+(w-1),U=(s+1)*C+(w-1),F=(s+1)*C+w,z=(s+1)*(C-1)+w;g.push(W,U,z),g.push(U,F,z)}}function P(){for(let C=0;C<=e;C++)for(let w=0;w<=s;w++)h.x=C/e,h.y=w/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Nr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ye=class extends Si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ss=class extends Ye{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function lr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function s0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vo=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xc:r=t,o=2*e-n;break;case vc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:a=t,l=2*n-e;break;case vc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,_=v*g,f=-p*_+2*p*v-p*g,P=(1+p)*_+(-1.5-2*p)*v+(-.5+p)*g+1,C=(-1-u)*_+(1.5+u)*v+.5*g,w=u*_-u*v;for(let W=0;W!==o;++W)r[W]=f*a[c+W]+P*a[h+W]+C*a[l+W]+w*a[d+W];return r}},Ho=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),d=1-c;for(let p=0;p!==o;++p)r[p]=a[h+p]*d+a[l+p]*c;return r}},Go=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case go:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&s0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*n,p=d-n,u=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[p+g]||v!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=go;var wi=class extends Sn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=mr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Sn{};Wo.prototype.ValueTypeName="color";var Xo=class extends Sn{};Xo.prototype.ValueTypeName="number";var qo=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)si.slerpFlat(r,0,a,h-o,a,h,l);return r}},zr=class extends Sn{InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=mr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Sn{};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=h.length;d<p;d+=2){let u=h[d],g=h[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return g}return null}}},r0=new Zo,$o=class{constructor(t){this.manager=t!==void 0?t:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},kr=class extends Os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ca=new Pe,_l=new B,xl=new B,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_l.setFromMatrixPosition(t.matrixWorld),e.position.copy(_l),xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xl),e.updateMatrixWorld(),Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vl=new Pe,Ss=new B,Ra=new B,Jo=class extends Vr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ss.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ss),Ra.copy(n.position),Ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ra),n.updateMatrixWorld(),s.makeTranslation(-Ss.x,-Ss.y,-Ss.z),vl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl)}},Hr=class extends Os{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ko=class extends Vr{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Ko}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gr=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lc="\\[\\]\\.:\\/",a0=new RegExp("["+lc+"]","g"),hc="[^"+lc+"]",o0="[^"+lc.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",hc),l0=/(WCOD+)?/.source.replace("WCOD",o0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),d0=new RegExp("^"+c0+l0+h0+u0+"$"),f0=["material","materials","bones","map"],Qo=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(t){let e=d0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Qo;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Zr=class extends ns{constructor(){super();let t=new hn;t.deleteAttribute("uv");let e=new Ye({side:Ke}),n=new Ye,s=new Hr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ht(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ht(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ht(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ht(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new Ht(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new Ht(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let d=new Ht(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let p=new Ht(t,hs(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let u=new Ht(t,hs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let g=new Ht(t,hs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Ht(t,hs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let _=new Ht(t,hs(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let f=new Ht(t,hs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function hs(i){let t=new Mn;return t.color.setScalar(i),t}var ue=(i,t,e)=>i+(t-i)*e,bn=(i,t,e)=>Math.min(e,Math.max(t,i)),ye=(i,t,e)=>{let n=bn((e-i)/(t-i),0,1);return n*n*(3-2*n)},nn=Math.hypot,ql=(i,t,e,n,s,r)=>{let a=nn(i/n,t/s,e/r),o=nn(i/n/n,t/s/s,e/r/r);return o<1e-6?-Math.min(n,s,r):a*(a-1)/o},Yl=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Ti=(i,t=.12)=>{let e=i.map(n=>n[0]==="e"?{e:1,p:n.slice(1,7),k:n[7]??t}:{p:n.slice(1,9),k:n[9]??t});return(n,s,r)=>{let a=9;for(let o of e){let l=o.p,h;if(o.e)h=ql(n-l[0],s-l[1],r-l[2],l[3],l[4],l[5]);else{let c=l[4]-l[0],d=l[5]-l[1],p=l[6]-l[2],u=bn(((n-l[0])*c+(s-l[1])*d+(r-l[2])*p)/(c*c+d*d+p*p),0,1);h=nn(n-l[0]-c*u,s-l[1]-d*u,r-l[2]-p*u)-ue(l[3],l[7],u)}a=a>8?h:Yl(a,h,o.k)}return a}};function us(i,t,e){let n=[0,1,2].map(a=>Math.ceil((t[a+3]-t[a])/e)+1),s=new Float32Array(n[0]*n[1]*n[2]),r=0;for(let a=0;a<n[2];a++)for(let o=0;o<n[1];o++)for(let l=0;l<n[0];l++)s[r++]=i(t[0]+l*e,t[1]+o*e,t[2]+a*e);return{f:i,b:t,h:e,n,v:s}}function Rn(i,t,e){let{f:n,b:s,h:r,n:a,v:o}=i,[l,h,c]=a,d=new Int32Array(o.length).fill(-1),p=[],u=[],g=(b,M,L)=>b+l*(M+h*L),v=[];for(let b=0;b<8;b++)v.push([b&1,b>>1&1,b>>2&1]);let _=[];for(let b=0;b<8;b++)for(let M of[1,2,4])b&M||_.push([b,b|M]);let f=new Float32Array(8);for(let b=0;b<c-1;b++)for(let M=0;M<h-1;M++)for(let L=0;L<l-1;L++){let Y=0;for(let it=0;it<8;it++)f[it]=o[g(L+v[it][0],M+v[it][1],b+v[it][2])]-t,f[it]<0&&(Y|=1<<it);if(!Y||Y===255)continue;let X=0,K=0,st=0,J=0;for(let[it,Q]of _)if(f[it]<0!=f[Q]<0){let j=f[it]/(f[it]-f[Q]);X+=ue(v[it][0],v[Q][0],j),K+=ue(v[it][1],v[Q][1],j),st+=ue(v[it][2],v[Q][2],j),J++}d[g(L,M,b)]=p.length/3,p.push(s[0]+(L+X/J)*r,s[1]+(M+K/J)*r,s[2]+(b+st/J)*r)}let P=(b,M,L,Y,X)=>{b<0||M<0||L<0||Y<0||(X?u.push(b,L,M,b,Y,L):u.push(b,M,L,b,L,Y))};for(let b=1;b<c-1;b++)for(let M=1;M<h-1;M++)for(let L=1;L<l-1;L++){let Y=o[g(L,M,b)]<t;Y!==o[g(L+1,M,b)]<t&&P(d[g(L,M-1,b-1)],d[g(L,M,b-1)],d[g(L,M,b)],d[g(L,M-1,b)],!Y),Y!==o[g(L,M+1,b)]<t&&P(d[g(L-1,M,b-1)],d[g(L-1,M,b)],d[g(L,M,b)],d[g(L,M,b-1)],!Y),Y!==o[g(L,M,b+1)]<t&&P(d[g(L-1,M-1,b)],d[g(L,M-1,b)],d[g(L,M,b)],d[g(L-1,M,b)],!Y)}let C=p.length/3,w=new Float32Array(C*3),W=new Float32Array(C),U=new Float32Array(C*3),F=r*.6;for(let b=0;b<C;b++){let M=p[b*3],L=p[b*3+1],Y=p[b*3+2],X=n(M+F,L,Y)-n(M-F,L,Y),K=n(M,L+F,Y)-n(M,L-F,Y),st=n(M,L,Y+F)-n(M,L,Y-F),J=nn(X,K,st)||1;X/=J,K/=J,st/=J,w.set([X,K,st],b*3);let it=e(M,L,Y,X,K,st);W[b]=it[0],U.set(it[1]||[1,1,1],b*3),it[2]&&(p[b*3]+=X*it[2],p[b*3+1]+=K*it[2],p[b*3+2]+=st*it[2])}let z=new Qe;return z.setAttribute("position",new qe(new Float32Array(p),3)),z.setAttribute("normal",new qe(w,3)),z.setAttribute("aLen",new qe(W,1)),z.setAttribute("color",new qe(U,3)),z.setIndex(u),z}var p0=[1,.56,.55],m0=[.2,.03,.04],g0="float paw(vec2 q){float d=length((q-vec2(0.,-.30))/vec2(.50,.40))-1.;d=min(d,length((q-vec2(-.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(-.23,.50))/vec2(.20,.29))-1.);d=min(d,length((q-vec2(.23,.50))/vec2(.20,.29))-1.);return d;}";function b0(i,t={}){let e=new Cr({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!!t.keep});e.outputColorSpace=rn,e.toneMapping=tc,e.toneMappingExposure=.92,e.shadowMap.enabled=!0,e.shadowMap.type=jo;let n=new ns,s=new es(e);n.environment=s.fromScene(new Zr,.05).texture,n.environmentIntensity=.5,s.dispose();let r=new Je(26,1,.1,40),a=new as(16773604,2.3);a.position.set(-2.2,5.2,5),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=7,a.shadow.bias=-.001,a.shadow.normalBias=.04,Object.assign(a.shadow.camera,{left:-2,right:2,top:3,bottom:-1.4,near:1,far:12});let o=new as(16730698,1.7);o.position.set(3.4,2.2,-3.4);let l=new as(16765136,.8);l.position.set(-3.5,2.4,-3),n.add(a,o,l,new kr(16777215,5913148,.55));let h=(y,I=.5,k={})=>new ss({color:y,roughness:I,...k}),c={red:h(11013138,.6),gloss:h(11799828,.3,{clearcoat:.6}),black:h(526346,.16,{clearcoat:1}),nose:h(854796,.34,{clearcoat:.6}),eye:h(787716,.3),iris:h(4858898,.25),tongue:h(14831708,.42,{clearcoat:.4}),pad:h(15765394,.6),white:h(16250354,.35,{clearcoat:.4}),glint:new Mn({color:16777215}),line:new Ye({color:2757906,roughness:.6}),gold:new Ye({color:15906354,metalness:.85,roughness:.25}),steel:new Ye({color:10133674,metalness:.8,roughness:.3}),mat:h(2895155,.85),leaf:h(4168228,.55),leaf2:h(6797619,.55),carrot:h(15624732,.5),fry:h(16037164,.5),bun:h(14255407,.42,{clearcoat:.3}),crisp:h(12148763,.5,{clearcoat:.35}),meat:h(5909014,.7),cheese:h(16762414,.4),tom:h(13181464,.4),wood:h(11035182,.6),box:h(14863270,.75),cream:h(16773350,.45),cake:h(10820898,.6),tea:h(13208149,.25,{clearcoat:.6}),pearl:h(2298380,.25),clear:h(16777215,.1,{transparent:!0,opacity:.25,depthWrite:!1}),spark:new Mn({color:16766474}),heart:new Ye({color:12584976,emissive:10487308,emissiveIntensity:.35,roughness:.35}),dash:new Mn({color:16756768}),speed:new Mn({color:15263982})},d=new Fs(1,28,20),p=new Set([d]),u=(y,I,k,m,x,A,T,E,N)=>{let G=new Ht(d,y);return G.position.set(I,k,m),G.scale.set(x,A,T),N&&G.rotation.set(...N),G.castShadow=!0,G.receiveShadow=!y.isMeshBasicMaterial,E.add(G),G},g=(y,I,k,m,x,A,T,E,N,G=32)=>{let H=new Ht(new ri(x,A,T,G),y);return H.position.set(I,k,m),N&&H.rotation.set(...N),H.castShadow=H.receiveShadow=!0,E.add(H),H},v=(y,I,k,m,x,A,T,E,N)=>{let G=new Ht(new hn(x,A,T),y);return G.position.set(I,k,m),N&&G.rotation.set(...N),G.castShadow=G.receiveShadow=!0,E.add(G),G},_=(y,I,k,m)=>{let x=new Ht(new Br(new is(I.map(A=>new B(...A))),20,k,10),y);return x.castShadow=!0,m.add(x),x},f=(y,I,k,m,x,A,T)=>{let E=new Gt;for(let[N,G,H,$]of[[0,-.3,.5,.4],[-.6,.1,.19,.27],[.6,.1,.19,.27],[-.23,.5,.2,.29],[.23,.5,.2,.29]])u(y,N*x,G*x,0,H*x,$*x,.05*x,E);return E.position.set(I,k,m),T&&E.rotation.set(...T),A.add(E),E},P="attribute float aLen;attribute float aShell;varying float vH;varying vec3 vB;varying float vL;uniform vec3 uComb;uniform float uT;",C="float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}",w={value:0},W=(y,I,k)=>{let m=new Ye({color:16775925,roughness:.86,vertexColors:!0}),x={value:new B(...I)};return m.onBeforeCompile=A=>{A.uniforms.uComb=x,A.uniforms.uT=w,A.vertexShader=(y?P:P.replace("attribute float aShell;",""))+C+`
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vB=position;vL=aLen;${y?"vH=aShell;float cl=.62+.55*ns(position*9.);vec3 cb=uComb+.35*(vec3(ns(position*6.+3.),ns(position*6.+9.),ns(position*6.+15.))-.5)*2.;transformed+=(normal*vH+cb*vH*vH+vec3(.05,0.,.02)*sin(uT*1.6+position.y*4.)*vH*vH)*aLen*cl;":"vH=0.;transformed-=normal*.004;"}`),A.fragmentShader="varying float vH;varying vec3 vB;varying float vL;"+C+`
`+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float fl=smoothstep(.0,.07,vL);${y?`vec3 q=vB*${k.toFixed(1)};vec3 c=floor(q);float r=hs(c),r2=hs(c+7.3);vec3 o=vec3(.32)+.36*vec3(r,r2,hs(c+3.1));float d=length(fract(q)-o),tip=.45+.55*r2;float rad=.74*(1.-pow(vH/tip,2.2));if(vH>tip||d>rad)discard;`:""}
        vec3 root=mix(vec3(1.),vec3(.97,.87,.84),fl);diffuseColor.rgb*=mix(root,vec3(1.04),pow(vH,.5));`)},m.customProgramCacheKey=()=>"fur"+(y?1:0)+k,m},U={n:16},F=[];function z(y,I,k,m,x=30){let A=new Gt,T=new Ht(y,W(0,k,x));if(T.castShadow=T.receiveShadow=!0,A.add(T),I){let E=new Gr,N=y.attributes.aLen.array,G=y.index.array,H=[];for(let nt of["position","normal","aLen","color"])E.setAttribute(nt,y.attributes[nt]);for(let nt=0;nt<G.length;nt+=3)N[G[nt]]+N[G[nt+1]]+N[G[nt+2]]>.02&&H.push(G[nt],G[nt+1],G[nt+2]);E.setIndex(H);let $=new Rr(new Float32Array(I),1);E.setAttribute("aShell",$);let et=new Ht(E,W(1,k,x));et.receiveShadow=!0,et.frustumCulled=!1,A.add(et);let lt={n:I,lod(nt){let Et=Math.max(4,Math.round(I*nt));for(let Pt=0;Pt<Et;Pt++)$.array[Pt]=(Pt+1)/Et;$.needsUpdate=!0,E.instanceCount=Et}};lt.lod(U.k||1),F.push(lt)}return m.add(A),A}let b=(y,I,k,m,x,A)=>{let T=new ss({color:16777215,roughness:.7,sheen:.2,sheenRoughness:.5,sheenColor:new fe(5592412),side:fn});T.onBeforeCompile=N=>{N.vertexShader=`attribute float aLen;varying float vE;varying vec3 vB;varying vec3 vO;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aLen;vB=position;vO=normal;`);let G=H=>{let $=new fe(H);return`vec3(${$.r.toFixed(4)},${$.g.toFixed(4)},${$.b.toFixed(4)})`};N.fragmentShader=`varying float vE;varying vec3 vB;varying vec3 vO;${g0}
`+N.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vE<0.)discard;vec3 bc=${G(I)};${x.map(({c:H,r:$,u:et,s:lt})=>`{vec3 w=vB-vec3(${H.map(nt=>nt.toFixed(3))});vec3 R=vec3(${$.map(nt=>nt.toFixed(3))}),U=vec3(${et.map(nt=>nt.toFixed(3))});float d=paw(vec2(dot(w,R),dot(w,U))/${lt.toFixed(3)});if(dot(vO,cross(R,U))>.1)bc=mix(vec3(.9),bc,smoothstep(-.06,.06,d));}`).join("")}diffuseColor.rgb=mix(${G(k)},bc,smoothstep(${(m-.006).toFixed(4)},${(m+.006).toFixed(4)},vE));`)},T.customProgramCacheKey=()=>"cl"+I+k+m+JSON.stringify(x);let E=new Ht(y,T);return E.castShadow=E.receiveShadow=!0,A.add(E),E},M=(y,I)=>.268+.1*I-.06*Math.abs(y);function L(y,I,k,m,x){let A=1+.16*I,T=Ti([["e",0,.05,-.02,.46,.43,.43],["e",.17,-.13,.03,.34*A,.31,.33,.2],["e",-.17,-.13,.03,.34*A,.31,.33,.2],["e",0,-.4,-.02,.36*x,.32*x,.34*x,.25],["e",0,-.055,.37,.175,.125,.19,.12],["e",.075,-.095,.505,.1,.08,.09,.05],["e",-.075,-.095,.505,.1,.08,.09,.05],["e",0,-.285,.39,.125,.055,.15,.07]],.15),E=Ti([["c",.275,.34,-.06,.17,.34,.545,-.07,.07],["c",-.275,.34,-.06,.17,-.34,.545,-.07,.07]],.01),N=(Ft,_t,Ct)=>E(Ft,_t,Ct<-.07?Ct:-.07+(Ct+.07)*1.5),G=(Ft,_t,Ct)=>{let O=_t-Math.abs(Ft)*.42+.005;return ql(Ft,O+.205,Ct-.5,.165,.082,.19)},$=us((Ft,_t,Ct)=>{let O=Yl(T(Ft,_t,Ct),N(Ft,_t,Ct),.07),ut=-G(Ft,_t,Ct),dt=Math.max(.03-Math.abs(O-ut),0)/.03;return Math.max(O,ut)+dt*dt*.0075},[-.84,-.84,-.62,.84,.8,.72],.034),et=Rn($,0,(Ft,_t,Ct,O,ut,dt)=>{let ae=Math.abs(Ft),qt=G(Ft,_t,Ct),pe=N(Ft,_t,Ct)<.02&&_t>.36;if(qt<.016&&Ct>.28&&qt>-.05)return[0,m0];if(pe){let Ue=ae-ue(.275,.355,(_t-.34)/.27),Yt=dt>.45&&Math.abs(Ue)<.1*(1-(_t-.34)/.32)&&_t>.36;return[Yt?.012:.06,Yt?p0:null]}let Ve=ye(.2,.44,Ct)*ye(.42,.22,ae)*ye(-.36,-.18,_t),Qt=ye(.36,.48,Ct)*ye(-.42,-.3,_t),ge=ue(.165,.05,Ve);ge=ue(ge,.016,Qt),ge*=ue(1,.45,ye(.12,.32,_t)),_t<-.28&&(ge=ue(.165,.2,ye(-.28,-.6,_t))*(Qt>.5?.1:1)),Math.abs(_t-M(Ft,Ct))<.1&&(ge=0);let Re=ye(.3,.05,nn(ae-.175,(_t-.06)*1.1,Ct>.1?0:1));return[ge*ue(1,.55,Re)]}),lt=z(et,20,[0,-.62,-.1],y,28),nt=Rn($,.012,(Ft,_t,Ct)=>{let ut=Math.abs(_t-M(Ft,Ct)),dt=.084-ut;return[N(Ft,_t,Ct)<0&&_t>.33?-.1:dt,null,.012+.04*Math.sqrt(Math.max(0,1-(ut/.084)**2))]});b(nt,10225164,9045258,.006,[],y),u(c.nose,0,.012,.6,.078,.055,.052,y,[-.2,0,0]),u(c.glint,-.022,.045,.64,.016,.007,.005,y),_(c.line,[[0,-.03,.598],[0,-.075,.6],[0,-.1,.59]],.006,y);let Et=new Gt;Et.position.set(0,-.225,.38),y.add(Et),u(c.tongue,0,.006,.08,.082,.026,.13,Et,[.12,0,0]),u(c.tongue,0,-.035,.18,.07,.07,.022,Et,[-.25,0,0]);for(let Ft of[1,-1]){let _t=new Ht(new ai(.009,.024,8),c.white);_t.position.set(Ft*.088,-.138,.565),_t.rotation.x=Math.PI,y.add(_t)}let Pt=[];for(let Ft of[1,-1]){let _t=new Gt;if(_t.position.set(Ft*.182,.078,.385),_t.rotation.set(-.12,Ft*.38,0),k||_t.scale.setScalar(.84),y.add(_t),k){let Ct=[];for(let O=0;O<=8;O++){let ut=O/8*2-1;Ct.push([ut*.085,(k==="sleep"?-.03:.038)*(1-ut*ut),.045-.02*ut*ut])}_(c.line,Ct,.0135,_t)}else m||(u(c.line,0,.004,0,.092,.104,.034,_t),u(c.eye,0,0,.008,.082,.094,.04,_t),u(c.iris,0,-.044,.014,.046,.034,.032,_t),u(c.glint,.022,.036,.042,.019,.021,.007,_t),u(c.glint,-.026,-.032,.043,.008,.009,.005,_t),Pt.push(_t));_(c.line,[[-.03,0,0],[0,.012,.006],[.03,.004,0]],.0055,y).position.set(Ft*.17,.182+(k?-.01:0),.425)}return{eyes:Pt,jaw:Et,hair:lt,S:$}}let Y=(y,I,k)=>{let m=new Gt;y.add(m);for(let x of[1,-1]){let A=new Cn,T=.125,E=.082;A.moveTo(-T,E*.8),A.quadraticCurveTo(-T,E,-T+.03,E),A.lineTo(T-.03,E),A.quadraticCurveTo(T,E,T,E*.7),A.quadraticCurveTo(T*.95,-E,T*.25,-E),A.lineTo(-T*.35,-E),A.quadraticCurveTo(-T*.95,-E*.9,-T,E*.8);let N=new Ht(new Gn(A,{depth:.02,bevelSize:.01,bevelThickness:.01,bevelSegments:3,curveSegments:14}),I);N.position.set(x*.165,.085,.475),N.scale.x=x,x<0&&(N.material=I),N.rotation.set(-.05,x*.3,0),N.castShadow=!0,m.add(N),_(k,[[x*.275,.135,.46],[x*.42,.15,.25],[x*.5,.14,0]],.013,m),v(c.glint,x*.165-.035,.118,.516,.055,.01,.002,m,[0,x*.3,.5])}return _(k,[[-.06,.13,.512],[0,.145,.535],[.06,.13,.512]],.012,m),m},X=(y,I,k,m,x={})=>{let A=new Gt;A.position.set(...I),y.add(A);let T=[];for(let _t=0;_t<k.length-1;_t++)T.push(["c",...k[_t],...k[_t+1],.08]);let[E,N,G,H,$,et]=m;T.push(["e",...m,.09]);let lt=x.toe||[0,0,1],nt=x.side||[1,0,0];for(let _t of[-1,0,1])T.push(["e",E+lt[0]*et*.62+nt[0]*_t*H*.52,N+lt[1]*et*.62-$*(x.sit?-.1:.18)+nt[1]*_t*H*.52,G+lt[2]*et*.62+nt[2]*_t*H*.52,H*.36,H*.38,H*.42,.025]);x.more&&T.push(...x.more);let Et=Ti(T,.08),Pt=[9,9,9,-9,-9,-9];for(let _t of T){let Ct=(O,ut)=>{for(let dt=0;dt<3;dt++)Pt[dt]=Math.min(Pt[dt],O[dt]-ut-.08),Pt[dt+3]=Math.max(Pt[dt+3],O[dt]+ut+.08)};_t[0]==="e"?Ct(_t.slice(1,4),Math.max(_t[4],_t[5],_t[6])):(Ct(_t.slice(1,4),_t[4]),Ct(_t.slice(5,8),_t[8]))}let Ft=us(Et,Pt,x.h||.03);return z(Rn(Ft,0,(_t,Ct,O)=>{let ut=nn(_t-E,Ct-N,O-G);return[ue(.022,x.len||.06,ye(H,H+.35,ut))]}),8,[0,-.5,0],A,34),A},K=(y,I,k,m,x,A)=>{let T=new Gt;T.position.set(I,k,m),T.rotation.set(...A),y.add(T),u(c.pad,0,-.05*x,0,.095*x,.075*x,.03*x,T);for(let[E,N]of[[-.1,.055],[-.036,.105],[.036,.105],[.1,.055]])u(c.pad,E*x,N*x,0,.03*x,.037*x,.022*x,T);return T},st=(y,I,k,m)=>{let x=new Gt;x.position.set(...I),y.add(x);let A=Ti([["c",0,0,0,.1,0,k*.8,-k*.55,k*.6],["e",0,k*1.05,-k*.35,k*.62,k*.66,k*.62]],.15),T=us(A,[-k,-.2,-k*1.5,k,k*1.95,k*.6],.05);return z(Rn(T,0,(E,N)=>[m*ye(-.05,k*.6,N)+.03]),18,[0,.05,-.15],x,24),x},J=new Gt,it=new Gt,Q=new Gt;n.add(J,Q),J.add(it);let j=null,St={bow:0,medal:0,glasses:0,phones:0,cape:0,crown:0},Bt=[],re={hi:[[.34,.46,.22],[.3,-.02,.14],[.1,-.52,.5],[-.12,-.3,.2]],flag:[[.3,.26,.34],[.26,-.14,.22],[.1,-.52,.5],[-.12,-.3,.2]],sit:[[-.16,-.6,.74],[.12,-.4,.34],[.16,-.6,.74],[-.12,-.4,.34]],lift:[[.1,-.02,.56],[.2,-.26,.26],[-.1,-.02,.56],[-.2,-.26,.26]],work:[[.26,-.1,.44],[.24,-.28,.22],[.1,-.52,.5],[-.12,-.3,.2]]},ce=re[t.pose],at={none:.2,sleep:.22,doze:.25,ready:.2,gym:.22,hiit:.15,yoga:.25,bike:.95,row:1,ellip:.85,swim:.95,pilates:1,run:.75,walk:.6,hike:.6,stairs:1,golf:.2,dance:.1,muay:.55,other:.1},gt=[.62,.68,.42,.72,.3,.22];function kt(y){y.traverse(I=>{I.geometry&&!p.has(I.geometry)&&I.geometry.dispose(),I.material?.customProgramCacheKey&&/fur|cl/.test(I.material.customProgramCacheKey())&&I.material.dispose()}),y.clear()}function vt(y,I,k,m,x){kt(it),kt(Q);for(let O of[...J.children])O!==it&&(kt(O),J.remove(O));if(F.length=0,Bt=[],m){se(y,I,m,x),me(m);return}let A=new Gt,T=new Gt,E=new Gt;it.add(A),J.add(T);let N={form:y,body:A,props:T,headG:E,limbs:[],fat:I};j=N,A.add(E);let G=y>=4,H=[],$,et,lt=[],nt,Et;if(G){let O=y===5,ut=O?1.2+.22*I:ce?.76:.9+.14*I,dt=.66*ut,ae=O?.74+.03*I:.66,qt=.6*ut;H.push(["e",0,ae-.02,0,dt,ae,qt],["e",0,1.22,0,.46*(O?1.34+.1*I:ce?.92:1.05),.42,.42*(O?1.2:1),.25]);let pe=[0,O?2.04:1.94,.1];E.position.set(...pe),N.head=L(E,O?1.5+.5*I:ce?.35:.8+.4*I,!ce,!1,O?1.16:1.05),E.scale.setScalar(O?1.08:1.02),E.rotation.set(-.08,.05,.05),$=[-dt-.12,-.06,-qt-.1,dt+.12,1.72,qt+.14];let Ve=(O?.56:.42)+.04*I,Qt=1.28;nt=O?.86:.4,et=(Yt,Vt,oe)=>{let le=Math.abs(Yt),$t=nn(Vt-Qt+.02,oe-.06)-.2,ie=nn(Yt*.9,Vt-1.84,oe-.16)-.44;return Math.min(Vt-nt-.1*(Yt/dt)**2+(O?.06*oe:0),le>.25?$t:1,ie)},Et=()=>.06,lt=[{c:[O?0:.22,O?1.13:.72,qt],r:[1,0,0],u:[0,.97,O?-.24:.1],s:O?.125:.1},{c:[0,1.02,-qt],r:[-1,0,0],u:[0,1,0],s:.12}];let ge=O?.165:.135,De=qt*(O?.86:.8);for(let Yt of[1,-1]){let Vt=O?[Yt*.02,.1,De+.1]:Yt>0?[.04,.06,De+.02]:[.2,-.36,De+.08],oe=ce?ce[Yt>0?1:3]:[Yt*.2,O?-.22:-.28,De*.45];ce&&Vt.splice(0,3,...ce[Yt>0?0:2]);let le=X(A,[Yt*Ve,Qt,.04],[[0,0,0,ge*1.25],[...oe,ge*1.05],[Vt[0],Vt[1]-.03,Vt[2]-.06,ge*.86]],[...Vt,ge*.98,ge*.92,ge*.95],{len:.06,toe:[Yt*-.25,.25,.9],sit:1});le.userData={k:Yt,arm:1},N.limbs.push(le);let $t=new Gt;$t.position.set(...Vt),le.add($t),le.userData.hand=$t}for(let Yt of[1,-1]){let Vt=dt*.58,oe=Yt*(O?.22:.2),le=qt*.62+(O?.3:.34),$t=X(A,[Yt*Vt,.26,qt*.35],[[0,.02,0,O?.25:.215],[oe*.7,0,le*.55,O?.2:.175],[oe,0,le,.13]],[oe,.05,le+.02,.175,.205,.115],{len:.05,toe:[0,.86,.3],sit:1});$t.userData={k:Yt,foot:1},N.limbs.push($t),K($t,oe,.045,le+.125,1.25,[-.1,Yt*.12,0])}N.tail=st(A,[0,.32,-qt*.82],.42,.25),N.tail.rotation.x=-.5;let Re=N.limbs[0].userData.hand,Ue=N.limbs[1].userData.hand;if(ce){let Yt=t.pose;if(Yt==="hi"&&(Re.rotation.set(-.2,.1,-.25),K(Re,0,0,.125,.85,[0,0,0])),Yt==="flag"){let Vt=new Gt;Vt.position.set(0,0,.09),Vt.rotation.z=-.1,Re.add(Vt),g(c.steel,0,.38,0,.022,.022,1.5,Vt),u(c.gold,0,1.15,0,.05,.05,.05,Vt);let oe=new Cn;oe.moveTo(0,0),oe.quadraticCurveTo(.3,.1,.62,0),oe.lineTo(.52,-.22),oe.lineTo(.62,-.44),oe.quadraticCurveTo(.3,-.34,0,-.44);let le=new Ht(new Gn(oe,{depth:.02,bevelEnabled:!1}),c.gloss);le.position.set(.02,1.1,-.01),le.castShadow=!0,Vt.add(le),f(c.white,.29,.9,.016,.12,Vt)}if(Yt==="sit"){let Vt=new Gt;Vt.position.set(0,.5,.92),T.add(Vt),v(c.steel,0,0,0,.8,.035,.46,Vt),v(c.steel,0,.25,.26,.8,.5,.03,Vt,[.22,0,0]),f(c.white,0,.25,.28,.1,Vt,[.22,0,0])}if(Yt==="lift"){let Vt=new Gt;Vt.position.set(0,1.28,.68),A.add(Vt),g(c.steel,0,0,0,.028,.028,2.5,Vt,[0,0,Math.PI/2]);for(let oe of[1,-1])g(c.gloss,oe*.92,0,0,.32,.32,.09,Vt,[0,0,Math.PI/2]),g(c.black,oe*1.02,0,0,.25,.25,.08,Vt,[0,0,Math.PI/2]),g(c.steel,oe*1.1,0,0,.06,.06,.06,Vt,[0,0,Math.PI/2])}if(Yt==="work"){let Vt=new Gt;Vt.position.set(.02,0,.09),Re.add(Vt),g(c.wood,0,-.05,0,.03,.03,1.55,Vt),g(c.wood,0,.74,0,.032,.032,.26,Vt,[0,0,Math.PI/2]);let oe=new Cn;oe.moveTo(-.17,.16),oe.lineTo(.17,.16),oe.lineTo(.17,-.06),oe.quadraticCurveTo(.12,-.24,0,-.3),oe.quadraticCurveTo(-.12,-.24,-.17,-.06);let le=new Ht(new Gn(oe,{depth:.03,bevelSize:.01,bevelThickness:.01}),c.steel);le.position.set(0,-.86,-.015),le.castShadow=!0,Vt.add(le);let $t=new Gt;$t.position.set(0,.27,-.03),$t.rotation.x=-.04,E.add($t);let ie=new Ht(new Fs(.53,40,20,0,Math.PI*2,0,Math.PI/2),c.cheese);ie.scale.set(1,.78,.98),ie.castShadow=!0,$t.add(ie),g(c.cheese,0,.01,.05,.6,.6,.035,$t);let _e=new Ht(new an(.5,.045,12,40,Math.PI),c.fry);_e.rotation.y=Math.PI/2,_e.scale.y=.8,$t.add(_e)}}else if(O){let Yt=new Gt;Yt.position.set(-.02,.06,.1),Yt.rotation.set(.1,0,.3),Ue.add(Yt),g(c.cream,0,-.05,0,.03,.03,.26,Yt);for(let ee of[1,-1])u(c.cream,ee*.025,-.18,0,.036,.036,.036,Yt);u(c.crisp,0,.22,0,.15,.185,.135,Yt),u(c.crisp,.01,.08,0,.085,.12,.08,Yt);for(let ee=0;ee<16;ee++){let Ee=ee*2.4,Se=-.8+1.6*ee/15,Xn=Math.sqrt(1-Se*Se);u(ee%3?c.crisp:c.bun,Math.cos(Ee)*Xn*.137,.22+Se*.165,Math.sin(Ee)*Xn*.123,.038,.034,.034,Yt)}let Vt=new Gt;Vt.position.set(0,.1,.13),Vt.rotation.set(.25,0,-.06),Vt.scale.setScalar(1.1),Re.add(Vt),u(c.bun,0,.075,0,.165,.1,.165,Vt),g(c.leaf2,0,.05,0,.178,.172,.024,Vt,null,9),g(c.cheese,0,.025,0,.168,.168,.018,Vt,null,4),g(c.tom,0,.004,0,.158,.158,.02,Vt),g(c.meat,0,-.03,0,.165,.165,.045,Vt),g(c.bun,0,-.08,0,.16,.14,.055,Vt);for(let ee=0;ee<14;ee++){let Ee=ee*2.4,Se=.115*Math.sqrt(ee/14);u(c.cream,Math.cos(Ee)*Se,.075+.1*Math.sqrt(1-(Se/.165)**2),Math.sin(Ee)*Se,.01,.005,.007,Vt)}let oe=new Gt;oe.position.set(-1.02,0,.78),oe.rotation.y=-.25,T.add(oe);let le=g(c.gloss,0,.2,0,.215,.165,.4,oe);f(c.white,0,.2,.205,.095,oe,[.12,0,0]);let $t=new Ht(new an(.213,.012,8,40),c.white);$t.rotation.x=Math.PI/2,$t.position.y=.4,oe.add($t);for(let ee=0;ee<19;ee++){let Ee=ee*2.4,Se=.165*Math.sqrt(ee/19);v(c.fry,Math.cos(Ee)*Se,.45+.07*(ee*7%5/5),Math.sin(Ee)*Se,.046,.32,.046,oe,[Math.sin(Ee)*Se*.9,Ee,-Math.cos(Ee)*Se*.9])}let ie=new Gt;ie.position.set(-.4,0,1.28),ie.rotation.y=.08,T.add(ie),v(c.box,0,.035,0,.6,.07,.36,ie);let _e=new Ht(new ri(.25,.25,.035,40),c.bun);_e.scale.z=.6,_e.position.y=.088,ie.add(_e);let Be=new Ht(new ri(.215,.215,.02,40),c.cheese);Be.scale.z=.58,Be.position.y=.108,ie.add(Be);for(let[ee,Ee]of[[0,0],[.12,.03],[-.12,.02],[.05,-.07],[-.06,.075],[-.05,-.065]])u(c.tom,ee,.118,Ee,.034,.008,.026,ie);let Jt=new Gt;Jt.position.set(.42,0,1.24),T.add(Jt),g(c.wood,0,.025,0,.24,.24,.045,Jt),g(c.cake,0,.125,0,.165,.165,.15,Jt),g(c.cream,0,.125,0,.169,.169,.028,Jt);for(let ee=0;ee<9;ee++){let Ee=ee/9*Math.PI*2;u(c.cream,Math.cos(Ee)*.13,.205,Math.sin(Ee)*.13,.042,.034,.042,Jt)}u(c.cream,0,.215,0,.09,.05,.09,Jt);let xe=new Ht(new ai(.052,.1,16),c.gloss);xe.position.y=.28,xe.rotation.x=Math.PI,Jt.add(xe),u(c.leaf,0,.335,0,.035,.01,.035,Jt);let Te=new Gt;Te.position.set(1.04,0,.8),T.add(Te),g(c.tea,0,.22,0,.165,.125,.4,Te),g(c.clear,0,.26,0,.185,.132,.5,Te).castShadow=!1;for(let ee=0;ee<16;ee++){let Ee=ee*2.4;u(c.pearl,Math.cos(Ee)*(.128+.0015*ee),.05+.012*ee,Math.sin(Ee)*(.128+.0015*ee),.028,.028,.028,Te)}let Ne=new Ht(new an(.185,.014,8,40),c.white);Ne.rotation.x=Math.PI/2,Ne.position.y=.51,Te.add(Ne),g(c.cream,0,.44,0,.172,.166,.06,Te),g(c.gloss,.05,.52,0,.02,.02,.46,Te,[0,0,-.16])}else{let Yt=new Gt;Yt.rotation.set(.1,0,.38),Yt.position.set(0,.02,.1),Re.add(Yt),g(c.steel,0,.1,0,.013,.016,.44,Yt),v(c.steel,0,.34,0,.085,.035,.014,Yt);for(let le=0;le<4;le++)v(c.steel,-.033+le*.022,.395,0,.01,.09,.012,Yt);g(c.leaf2,0,.44,0,.028,.035,.12,Yt);for(let[le,$t,ie,_e]of[[0,.54,0,.075],[.07,.5,.01,.06],[-.07,.5,0,.06],[0,.5,.06,.06],[.03,.56,-.03,.05]])u(c.leaf,le,$t,ie,_e,_e*.85,_e,Yt);let Vt=new Gt;Vt.position.set(.18,.07,.2),Ue.add(Vt),N.bowl=Vt;let oe=new Ht(new Or([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(le=>new yt(...le)),48),c.white.clone());oe.material.side=fn,oe.castShadow=oe.receiveShadow=!0,Vt.add(oe);for(let le=0;le<22;le++){let $t=le*2.4,ie=.235*Math.sqrt(le/22);u([c.leaf,c.leaf2,c.carrot,c.leaf,c.tom,c.leaf2,c.carrot][le%7],Math.cos($t)*ie,.115+.05*(1-le/22),Math.sin($t)*ie,.06,.038,.05,Vt,[$t,$t*2,0])}}N.neck=[0,1.44,.46+(O?.12:0)],N.back=1}else{let O=y===2,ut=y===3,dt=[.86,.98,1.14,1.06][y]+[.08,.07,.05,.1][y]*I,ae=[.92,.94,.96,.56][y],qt=[.082,.102,.145,.125][y],pe=[.2,.225,.37,.29][y],Ve=[.05,.07,.2,.06][y],Qt=ae+Ve,ge=ae-Ve*.4,De=.36,Re=ut?-.62:-.5;if(H.push(["e",0,Qt,De-.05,.32*dt*(O?1.22:1),.36*dt*(O?1.1:1),.36],["e",0,(Qt+ge)/2-.02*I,-.1,.285*dt,(.28+.05*I)*dt,.48,.2],["e",0,ge,Re+.02,.28*dt,.29*dt,.32,.2]),O)for(let $t of[1,-1]){H.push(["e",$t*.145,Qt+.02,De+.27,.155,.125,.09,.05]);for(let[ie,_e,Be]of[[-.175,.245,.07],[-.285,.185,.066],[-.385,.11,.06]])H.push(["e",$t*.072,Qt+ie,De+_e,Be,.052,.055,.022])}let Ue=[0,[1.78,1.82,1.98,1.34][y],[.6,.64,.5,.66][y]];H.push(["c",0,Qt+.12,De+.02,.27*dt,0,Ue[1]-.42,Ue[2]-.12,.27*dt,.2]),E.position.set(...Ue),N.head=L(E,y===3?.35+.3*I:y*.18+.1*I,!1,O,y===0?.92:O?.86:1),E.scale.setScalar([1,1.05,1.08,1.05][y]),O&&(N.shades=Y(E,c.black,c.black)),$=[-.7,ae-.56,-1.08,.7,Ue[1]-.22,.92],nt=ut?-.46:-.4;let Yt=Qt-.1;et=($t,ie,_e)=>{let Be=Math.abs($t),Jt=nn(ie-Yt+.02,(_e-De)*1.08)-(O?.17:.165+.03*dt),xe=nn($t,(ie-(Qt+.42))*.92,(_e-(De+.22))*.95)-(O?.36:.4),Te=_e>De&&!O?nn(Be,(ie-Qt-.1)*.72)-.15:1,Ne=Math.min(_e-nt+.12*(ie-ae),Be>.1?Jt:1,xe,Te);return O&&_e>.05&&(Ne=Math.min(Ne,Be-.215-.12*ye(Qt-.1,Qt+.3,ie))),Math.min(Ne,Ue[1]-.42-ie+(_e<.2?.1:0))};let Vt=($t,ie,_e)=>{if(!O||_e<.15)return null;let Be=Math.abs($t);if(Be>.3||ie>Qt+.16)return null;let Jt=Math.exp(-((Be/.02)**2))*ye(Qt+.14,Qt+.02,ie);for(let xe of[-.115,-.232,-.337,-.44])Jt=Math.max(Jt,Math.exp(-(((ie-Qt-xe-.25*Be*(xe>-.2?1:.2))/.02)**2))*ye(.19,.12,Be));return Jt*=.42,[1-Jt*.7,1-Jt,1-Jt]};N.ab=Vt,Et=($t,ie,_e)=>O&&_e>De+.02&&Math.abs($t)<.28&&ie<Qt+.08?.012:_e<nt?.075:.06,lt=O?[]:[{c:[.1,Qt-.26,De+.3],r:[1,0,0],u:[0,.88,.47],s:.066}],lt.push({c:[0,ae+.3,-.2],r:[-1,0,0],u:[0,0,1],s:.085});let oe=[0,0,0,qt*1.55],le=ut?Yt:Yt-.02;for(let $t of[1,-1]){let ie=$t*pe,_e=y===1,Be=ut?$t*.1:O?$t*.05:0,Jt=[[0,0,0,qt*1.5],[Be*.5,-le*.48,ut?-.03:-.04,qt*(O?1.28:1.06)],[Be,-le+.15,0,qt*.98]],xe=X(A,[ie,le,De-.02],Jt,[Be,-le+.092,.045,qt*1.32,.088,qt*1.55],{len:O?.03:.035,more:O?[["e",$t*.05,-.16,-.01,.17,.17,.16,.1]]:null});xe.userData={k:$t,front:1,ph:_e?$t>0?0:Math.PI:0},N.limbs.push(xe)}for(let $t of[1,-1]){let ie=$t*pe*.98,_e=ut?[[0,0,0,qt*1.65],[$t*.04,-.14,-.28,qt*1.2],[$t*.05,-ge+.17,-.56,qt*.9]]:[[0,0,.02,qt*1.9],[0,-ge*.44,.06,qt*1.35],[0,-ge*.62,-.13,qt*.92],[0,-ge+.15,-.1,qt*.88]],Be=ut?-.55:-.06,Jt=X(A,[ie,ge-.04,Re],_e,[ut?$t*.05:0,-ge+.13,Be,qt*1.25,.085,qt*1.5],{len:.045});Jt.userData={k:$t,ph:y===1&&$t>0?Math.PI:0},N.limbs.push(Jt)}if(N.tail=st(A,[0,ge+.22*dt,Re-.22],ut?.4:.44+.03*y,ut?.24:.27),ut){let $t=v(c.mat,0,.022,-.12,1.28,.045,2.25,T);$t.castShadow=!1,A.position.y=.045;let ie=new Gt;ie.position.set(.6,.245,.78),ie.rotation.set(0,-.35,0),T.add(ie);for(let _e of[1,-1])g(c.gloss,0,0,_e*.15,.2,.2,.11,ie,[Math.PI/2,0,0],8),g(c.gloss,0,0,_e*.21,.15,.18,.03,ie,[_e*Math.PI/2,0,0],8),f(c.white,0,-.005,_e*.228,.095,ie,[0,_e<0?Math.PI:0,0]);g(c.steel,0,0,0,.05,.05,.24,ie,[Math.PI/2,0,0])}N.neck=[0,Qt+.16,De+.4],N.back=ae}let Pt=us(Ti(H,.16),$,.04);N.S=Pt,N.box=$,z(Rn(Pt,0,(O,ut,dt)=>[et(O,ut,dt)>-.03?0:Et(O,ut,dt),N.ab?.(O,ut,dt)]),9,[0,-.45,-.25],A,32),b(Rn(Pt,.016,(O,ut,dt)=>{let ae=et(O,ut,dt);return[ae,null,.014*ye(.055,.03,ae)]}),789519,11012110,.04,lt,A),N.vest=et;let Ft=(O,ut,dt)=>{let ae=new Cn;for(let pe=0;pe<8;pe++){let Ve=pe*Math.PI/4,Qt=pe%2?.3:1;ae[pe?"quadraticCurveTo":"moveTo"](...pe?[Math.sin(Ve-Math.PI/8)*.3,Math.cos(Ve-Math.PI/8)*.3,Math.sin(Ve)*Qt,Math.cos(Ve)*Qt]:[0,1])}ae.quadraticCurveTo(-.115,.277,0,1);let qt=new Ht(new Gn(ae,{depth:.1,bevelEnabled:!1}),c.spark);qt.position.set(O,ut,.2),qt.scale.setScalar(dt),qt.userData.s=dt,Q.add(qt)},_t=(O,ut,dt)=>{let ae=new Cn;ae.moveTo(0,-.9),ae.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45),ae.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);let qt=new Ht(new Gn(ae,{depth:.25,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:16}),c.heart);qt.position.set(O,ut,.2),qt.scale.setScalar(dt),qt.rotation.z=-.2,qt.userData.s=dt,Q.add(qt)},Ct=(O,ut,dt,ae,qt)=>{let pe=new Ht(new hn(qt,.035,.02),O);pe.position.set(ut,dt,.2),pe.rotation.z=ae,pe.userData.s=1,Q.add(pe)};if(ce||y===2&&(Ft(1.22,1.84,.18),Ft(1.44,1.56,.11)),!ce&&y===5&&(_t(1.3,1.9,.125),_t(1.5,1.64,.08)),y===0&&(Ct(c.dash,1.14,1.96,1.2,.16),Ct(c.dash,1.29,1.82,.62,.17),Ct(c.dash,1.32,1.64,.05,.14)),!ce&&y===4&&(Ct(c.dash,1.12,1.98,1.2,.16),Ct(c.dash,1.27,1.84,.62,.17),Ct(c.dash,1.3,1.66,.05,.14)),y===1)for(let[O,ut,dt]of[[-1.22,.95,.26],[-1.34,.8,.32],[-1.2,.64,.22]])Ct(c.speed,O,ut,-.08,dt);q()}let Lt=(y=0,I=0,k=0)=>new B(y,I,k);function se(y,I,k,m){let x=new Gt,A=new Gt,T=new Gt,E=new Gt;E.rotation.order="YXZ",it.add(E),E.add(x),J.add(A),x.add(T);let N=k==="sleep"||k==="doze",G=y===2,H=y===5,$=I-.5,et=[.295,.325,.43,.37,.44,.56][y]+.03*$,lt=[.265,.3,.345,.365,.55,.78][y]+[.03,.03,.02,.05,.1,.14][y]*$+.05*m,nt=[.235,.265,.3,.33,.5,.7][y]+[.03,.03,.02,.05,.1,.14][y]*$+.07*m,Et=[.072,.084,.125,.098,.12,.15][y],Pt=[.092,.108,.145,.125,.155,.195][y],Ft=.33,_t=.31,Ct=.3+.04*(y>=4),O=.28+.04*(y>=4),ut={form:y,fat:I,act:k,full:m,body:x,props:A,headG:T,rig:E,limbs:[],sw:et+.02,hw:Math.max(.15,lt*.48),bw:lt,bd:nt,A:Ft,B:_t,la:Ct,lb:O,up:1,sy:.8,cape:[-.16,.98]};j=ut;let dt=[["e",0,.03,0,Math.max(.24,lt*.86),.24,Math.max(.22,nt*.84)],["e",0,.3,nt*.1,lt,.36,nt,.2],["e",0,.68,0,et,.3,Math.max(.26,et*.78),.22]];if(G)for(let Jt of[1,-1]){dt.push(["e",Jt*.15,.72,.235,.16,.12,.1,.05]);for(let[xe,Te]of[[.5,.262],[.385,.262],[.27,.252]])dt.push(["e",Jt*.075,xe,Te,.07,.054,.06,.022])}dt.push(["c",0,.76,0,.24,0,1.02,.02,.25,.2]),T.position.set(0,1.26,.07);let ae=G&&!N&&k!=="swim";ut.head=L(T,[0,.15,.2,.35,.9,1.6][y]+.3*$,N?"sleep":y>=4||k==="yoga",ae,G?.86:y===0?.92:1),T.scale.setScalar(H?1.06:1),ae&&(ut.shades=Y(T,c.black,c.black));let qt=[-Math.max(et,lt)-.14,-.3,-Math.max(nt,.36)-.12,Math.max(et,lt)+.14,1.08,nt+.24],pe=us(Ti(dt,.16),qt,.038);ut.S=pe;let Ve=H?.3:.02,Qt=.78,ge=ut.vest=(Jt,xe,Te)=>{let Ne=Math.abs(Jt),ee=nn(xe-Qt+.03,Te)-(.15+Et*.35),Ee=nn(Jt*.95,xe-1.22,Te-.12)-.36,Se=Math.min(xe-Ve-.05*(Jt/lt)**2,Ne>et*.55?ee:1,Ee);return G&&Te>.05&&(Se=Math.min(Se,Ne-.2-.1*ye(.55,.9,xe))),Se},De=(Jt,xe,Te)=>{if(!G||Te<.12)return null;let Ne=Math.abs(Jt);if(Ne>.28||xe>.88||xe<.2)return null;let ee=Math.exp(-((Ne/.02)**2))*ye(.86,.74,xe);for(let Ee of[.585,.445,.33])ee=Math.max(ee,Math.exp(-(((xe-Ee-.25*Ne*(Ee>.5?1:.2))/.02)**2))*ye(.2,.12,Ne));return ee*=.42,[1-ee*.7,1-ee,1-ee]};z(Rn(pe,0,(Jt,xe,Te)=>[ge(Jt,xe,Te)>-.03?0:G&&Te>.1&&Math.abs(Jt)<.28&&xe>.2?.012:.055,De(Jt,xe,Te)]),9,[0,-.45,-.15],x,32);let Re=Jt=>({c:[H?0:lt*.42,H?.62:.24,Jt],r:[1,0,0],u:[0,1,0],s:H?.12:.085});b(Rn(pe,.016,(Jt,xe,Te)=>{let Ne=ge(Jt,xe,Te);return[Ne,null,.014*ye(.055,.03,Ne)]}),789519,11012110,.036,[...G?[]:[Re(nt)],{c:[0,.62,-et],r:[-1,0,0],u:[0,1,0],s:.115}],x);let Ue=(Jt,xe,Te=8)=>{let Ne=Ti(Jt,.08),ee=[9,9,9,-9,-9,-9];for(let Se of Jt){let Xn=(uc,dc)=>{for(let qn=0;qn<3;qn++)ee[qn]=Math.min(ee[qn],uc[qn]-dc-.07),ee[qn+3]=Math.max(ee[qn+3],uc[qn]+dc+.07)};Se[0]==="e"?Xn(Se.slice(1,4),Math.max(Se[4],Se[5],Se[6])):(Xn(Se.slice(1,4),Se[4]),Xn(Se.slice(5,8),Se[8]))}let Ee=Rn(us(Ne,ee,.03),0,xe);return()=>{let Se=new Gt;return E.add(Se),z(Ee,Te,[0,-.4,0],Se,34),Se}},Yt=(Jt,xe,Te,Ne,ee,Ee,Se)=>[-1,0,1].map(Xn=>["e",Jt+Xn*Ne*.52,xe+Se[1]*Ee*.62-ee*.1,Te+Se[2]*Ee*.62,Ne*.36,Ne*.38,Ne*.42,.025]),Vt=G?[["e",0,-Ct*.5,.035,Et*1.18,.12,Et*1.12,.06]]:[],oe=G?[["e",0,-Ft*.45,.03,Pt*1.12,.15,Pt*1.1,.07]]:[],le=Ue([["c",0,.02,0,Et*1.22,0,-Ct,0,Et],...Vt],()=>[.04]),$t=Ue([["c",0,0,0,Et,0,-O+.02,0,Et*.88],["e",0,-O-.03,.01,Et*1.12,Et*1.12,Et*1.05],...Yt(0,-O-.05,.01,Et*1.12,Et,Et*1.1,[0,-.75,.55])],(Jt,xe)=>[ue(.018,.042,ye(-O+.02,-O+.16,xe))]),ie=Ue([["c",0,.03,0,Pt*1.35,0,-Ft,0,Pt*.98],...oe],()=>[.045]),_e=Ue([["c",0,0,0,Pt*.98,0,-_t+.03,0,Pt*.74]],()=>[.038]),Be=Ue([["e",0,-.015,.065,Pt*1,.072,Pt*1.45],["c",0,.05,0,Pt*.74,0,0,.02,Pt*.7],...Yt(0,-.02,.065,Pt,.05,Pt*1.45,[0,0,1])],()=>[.018]);for(let Jt of[1,-1])ut.limbs.push({s:Jt,arm:1,u:le(),w:$t(),a:Ct,b:O,hand:new Gt},{s:Jt,leg:1,u:ie(),w:_e(),f:Be(),a:Ft,b:_t});for(let Jt of ut.limbs)if(Jt.hand)Jt.hand.position.set(0,-O-.05,.02),Jt.w.add(Jt.hand);else{let xe=K(Jt.f,0,-.082,.07,.9,[Math.PI/2,0,0]);xe.scale.z=.5}ut.tail=st(x,[0,.06,-nt*.84-.02],y>=4?.4:.36,.23),ut.tail.rotation.x=-.35,ut.neck=[0,.92,.34+(H?.06:0)],ut.back=.5,ut.pose=S[k](ut),q()}let te=new Pe,ve=Lt(),ct=Lt(),mt=Lt(),D=(y,I,k,m)=>{ct.copy(I).sub(k).normalize(),mt.copy(m).addScaledVector(ct,-m.dot(ct)),mt.lengthSq()<1e-5&&mt.set(1,0,0),mt.normalize(),ve.crossVectors(ct,mt),te.makeBasis(ve,ct,mt),y.quaternion.setFromRotationMatrix(te),y.position.copy(I)};function Xt(y,I,k,m,x){let A=Lt().copy(k).sub(I),T=bn(A.length(),.12,(y.a+y.b)*.995);A.normalize();let E=(y.a*y.a+T*T-y.b*y.b)/(2*T),N=Math.sqrt(Math.max(0,y.a*y.a-E*E)),G=Lt().copy(m).addScaledVector(A,-m.dot(A));G.lengthSq()<1e-5&&G.set(0,0,1),G.normalize();let H=Lt().copy(I).addScaledVector(A,E).addScaledVector(G,N),$=Lt().copy(I).addScaledVector(A,T);return D(y.u,I,H,x),D(y.w,H,$,x),$}function pt(y,I,k){let m=j,x=m.pose(y,k),A=m.rig,[T=0,E=.7,N=0]=x.at||[];A.position.set(T,E,N),A.rotation.set(...x.R||[0,0,0]),m.body.rotation.set(...x.b||[0,0,0]),m.body.updateMatrix(),A.updateMatrix();let G=new Pe().copy(A.matrix).invert();for(let H of m.limbs){let $=H.s,et=$>0?0:1;if(H.arm){let lt=Lt($*m.sw*.88,m.sy,0).applyMatrix4(m.body.matrix),nt=x.ha?.[et],Et=nt?Lt(...nt).applyMatrix4(G):Lt(...x.h[et]).add(lt);Xt(H,lt,Et,Lt(...x.ep?.[et]||[$*.6,-.5,-.7]),Lt(...x.hf||[0,0,1]))}else{let lt=Lt($*m.hw,0,0),nt=x.fa?.[et],Et=nt?Lt(...nt).applyMatrix4(G):Lt(...x.f[et]),Pt=Xt(H,lt,Et,Lt(...x.kp?.[et]||[$*.15,.1,1]),Lt(0,0,1));H.f.position.copy(Pt),H.f.rotation.set(x.fp?.[et]||0,$*(x.fy??.16),0)}}return x}let Ot=(y,I,k,m)=>{let x=new Gt;if(k.add(x),u(y,0,0,0,I,I,I,x),m)for(let A of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){let T=new Ht(new an(I*1.002,I*.035,8,40),m);T.rotation.set(...A),x.add(T)}return x},xt=(y,I=.95,k=2.3)=>{let m=v(c.mat,0,.018,0,I,.036,k,y.props);return m.castShadow=!1,m},jt=(y,I,k)=>{let m=new Gt;y.limbs[0].hand.add(m),m.rotation.x=Math.PI/2+.75,g(c.black,0,0,0,.024,.024,.24,m),g(c.gloss,0,.24,0,.014,.014,.28,m);let x=new Ht(new an(.17,.016,10,40),c.gloss);x.scale.y=I,x.position.y=.37+.17*I,x.castShadow=!0,m.add(x);for(let A=-3;A<=3;A++){let T=Math.sqrt(1-(A/4)**2);v(c.white,A*.042,.37+.17*I,0,.004,.33*I*T,.004,m),v(c.white,0,.37+.17*I+A*.042*I,0,.33*T,.004,.004,m)}return m},Ut=(y,I,k,m,x)=>[0,Math.PI].map((A,T)=>{let E=I+A;return[(T?-1:1)*y.hw*.9,-x+.09+m*Math.max(0,Math.cos(E)),k*Math.sin(E)-m*.35*Math.max(0,Math.cos(E))]}),R=(y,I,k,m=-.34)=>[Math.PI,0].map((x,A)=>{let T=A?-1:1,E=Math.sin(I+x);return[T*(Math.max(.03,y.bw-y.sw+.1)+.02),m+.22*Math.max(0,E)*k*2.2,.1+k*E]}),S={run:y=>(I,k)=>{let m=I*9.5*k+.6,x=Ut(y,m,.34,.3,.7);return{at:[0,.7+.07*Math.abs(Math.sin(m))*1,0],f:x,fp:[0,Math.PI].map(A=>.7*Math.max(0,-Math.sin(m+A))-.2),h:R(y,m,.3,-.26),b:[.15,.1*Math.sin(m),0],hr:[-.08,-.1,0],mo:.1,lines:1}},walk:y=>{let I=new Gt;return y.limbs[2].hand.add(I),g(c.gloss,0,-.02,.03,.055,.055,.22,I),g(c.white,0,.11,.03,.035,.045,.05,I),(k,m)=>{let x=k*4.6*m+.6;return{at:[0,.7+.025*Math.abs(Math.sin(x)),0],f:Ut(y,x,.22,.13,.7),h:R(y,x,.16,-.42),b:[.03,.07*Math.sin(x),.02*Math.sin(x)],hr:[0,-.1,.04*Math.sin(x)]}}},hike:y=>{let I=new Gt;I.position.set(0,.52,-Math.max(y.bd,.32)*.9-.1),y.body.add(I),u(c.gloss,0,0,0,.3,.36,.18,I),u(c.red,0,-.1,-.13,.2,.16,.09,I);let k=g(c.fry,0,.38,0,.09,.09,.58,I,[0,0,Math.PI/2]);for(let A of[1,-1])_(c.red,[[A*.2,.22,.02],[A*.24,.36,.3],[A*.25,.18,.52+(y.form===5?.1:0)]],.022,I);let m=new Gt;y.props.add(m),g(c.wood,0,0,0,.02,.024,1.35,m),u(c.wood,0,.68,0,.035,.035,.035,m);let x=u(c.steel,-.95,.07,.55,.2,.13,.16,y.props);return u(c.leaf,.95,.1,-.55,.16,.16,.16,y.props),u(c.leaf2,1.1,.07,-.45,.11,.11,.11,y.props),(A,T)=>{let E=A*4.2*T+.6,N=y.sw+.3,G=.28+.12*Math.sin(E+Math.PI);return m.position.set(N,.66,G),m.rotation.x=-.14*Math.sin(E),{at:[0,.7+.03*Math.abs(Math.sin(E)),0],f:Ut(y,E,.22,.22,.7),h:[[0,0,0],R(y,E,.16,-.4)[1]],ha:[[N,1.08,G+.02],null],b:[.1,.06*Math.sin(E),0],hr:[-.06,-.1,0]}}},stairs:y=>{for(let I=0;I<3;I++){let k=v(I%2?c.mat:c.gloss,0,.07+.14*I,.3+.34*I,1.1,.14*(I*2+1)*0+.14,.34,y.props);I&&v(c.mat,0,.07*I,.3+.34*I,1.1,.14*I,.34,y.props),k.castShadow=!0}return(I,k)=>{let m=I*5*k+.9,x=[0,Math.PI].map((A,T)=>{let E=.5+.5*Math.sin(m+A);return[(T?-1:1)*y.hw*.9,.09+.3*ye(.25,.7,E),-.14+.48*E]});return{at:[0,.78+.05*Math.sin(m*2),.04],f:[],fa:x,h:R(y,m,.24,-.28),b:[.14,.07*Math.sin(m),0],hr:[-.05,-.1,0],mo:.08}}},ellip:y=>{let I=y.props,k=y.bd;v(c.mat,0,.05,.05,.9,.08,1.9,I),g(c.gloss,0,.34,.78,.3,.3,.14,I,[0,0,Math.PI/2]),g(c.black,0,.34,.78,.18,.18,.17,I,[0,0,Math.PI/2]),g(c.steel,0,.9,.82,.035,.035,1.05,I),v(c.black,0,1.45,.8,.32,.2,.04,I,[-.4,0,0]);let m=[1,-1].map(A=>{let T=new Gt;return T.position.set(A*(y.sw+.16),.35,.74),I.add(T),g(c.steel,0,.55,0,.024,.024,1.1,T),g(c.black,0,1.06,0,.034,.034,.22,T),T}),x=[1,-1].map(()=>v(c.black,0,0,0,.22,.05,.42,I));return(A,T)=>{let E=A*5*T+.6,N=[0,Math.PI].map((H,$)=>{let et=E+H;return[($?-1:1)*y.hw*.95,.3+.1*Math.sin(et),.02+.26*Math.cos(et)]});N.forEach((H,$)=>x[$].position.set(H[0],H[1]-.11,H[2]+.05));let G=m.map((H,$)=>{let et=.2*Math.cos(E+($?0:Math.PI))-.22-.1*k;return H.rotation.x=et,[H.position.x,.35+1.05*Math.cos(et),.74+1.05*Math.sin(et)]});return{at:[0,.9+.02*Math.sin(E*2),0],f:[],fa:N,h:[],ha:G,b:[.06,.08*Math.cos(E),0],hr:[0,-.1,0]}}},bike:y=>{let I=y.props,k=.46+.4*y.bd,m=.2+.36*y.bw;for(let N of[-.72,.8]){let G=new Gt;G.position.set(0,.34,N),I.add(G);let H=new Ht(new an(.31,.03,12,48),c.black);H.rotation.y=Math.PI/2,H.castShadow=!0,G.add(H);for(let $=0;$<6;$++)g(c.steel,0,0,0,.006,.006,.6,G,[$*Math.PI/6,0,0],6);y.w=[...y.w||[],G]}let x=(N,G,H=.028,$=c.gloss)=>_($,[N,[(N[0]+G[0])/2,(N[1]+G[1])/2,(N[2]+G[2])/2],G],H,I);x([0,.34,.1],[0,.84,-.14]),x([0,.34,.1],[0,.34,-.72]),x([0,.34,-.72],[0,.74,-.1],.02),x([0,.34,.1],[0,.9,.58]),x([0,.78,-.11],[0,.94,.56]),x([0,.34,.8],[0,1.12,.55],.024),x([-m,1.16,k],[m,1.16,k],.022,c.black),x([0,1.12,.55],[0,1.16,k],.022,c.black),u(c.black,0,.86,-.12,.17,.05,.22,I);let A=new Gt;A.position.set(0,.34,.1),I.add(A);let T=new Ht(new an(.1,.018,8,28),c.steel);T.rotation.y=Math.PI/2,A.add(T);let E=[1,-1].map(N=>v(c.black,N*(y.hw+.02),0,0,.18,.035,.14,I));return(N,G)=>{let H=N*6*G+.4;for(let et of y.w)et.rotation.x=H*1.6;A.rotation.x=H;let $=[0,Math.PI].map((et,lt)=>{let nt=H+et,Et=.34+.13*Math.cos(nt),Pt=.1+.13*Math.sin(nt);return E[lt].position.y=Et,E[lt].position.z=Pt,[E[lt].position.x,Et+.1,Pt-.05]});return{at:[0,.95,-.13],f:[],fa:$,fy:0,fp:[.1,.1],h:[],ha:[[m-.04,1.22,k-.03],[-m+.04,1.22,k-.03]],b:[.26,0,.03*Math.sin(H)],hr:[-.2,-.14,0],mo:.09}}},gym:y=>{let I=new Gt;y.props.add(I),g(c.steel,0,0,0,.024,.024,2.2,I,[0,0,Math.PI/2]);for(let k of[1,-1])g(c.gloss,k*.9,0,0,.28,.28,.08,I,[0,0,Math.PI/2]),g(c.black,k*.98,0,0,.21,.21,.07,I,[0,0,Math.PI/2]);return(k,m)=>{let x=m?ye(-.45,.45,Math.sin(k*2.1)):.6,A=m*(1-x)*.04,T=ue(.98,1.34,x),E=ue(.5,.5,x)+.06*Math.sin(x*Math.PI)+.75*Math.max(0,y.bd-.36);I.position.set(0,T,E);let N=y.sw+.18;return{at:[0,.7-A,0],f:[[y.hw+.08,-.61+A,0],[-y.hw-.08,-.61+A,0]],h:[],ha:[[N,T-.02,E-.02],[-N,T-.02,E-.02]],ep:[[.5,-.9,-.2],[-.5,-.9,-.2]],b:[-.04,0,0],hr:[-.04,-.08,0],mo:.05+.06*x,pump:x}}},hiit:y=>(I,k)=>{let m=k?.5-.5*Math.cos(I*7.5):.8,x=ue(-1.25,1.05,m),A=y.la+y.lb;return{at:[0,.68+.16*Math.abs(Math.sin(I*7.5*k)),0],f:[1,-1].map(T=>[T*(y.hw+.24*m),-.6,0]),h:[1,-1].map(T=>[T*(Math.cos(x)*A*.95+.06),Math.sin(x)*A*.95,.04]),ep:[[0,0,-1],[0,0,-1]],hr:[-.05,-.08,0],mo:.14,fp:[.1,.1]}},swim:y=>{let I=new ss({color:2068420,roughness:.12,transparent:!0,opacity:.62,clearcoat:1,depthWrite:!1}),k=g(I,0,.3,0,1.46,1.46,.5,y.props,null,72);k.castShadow=!1;let m=[0,1,2].map(()=>{let T=new Ht(new an(1,.012,8,60),c.white);return T.rotation.x=Math.PI/2,T.position.y=.56,y.props.add(T),T}),x=[...Array(12)].map(()=>u(c.white,0,0,0,.03,.03,.03,y.props)),A=new Gt;y.headG.add(A);for(let T of[1,-1])u(c.black,T*.17,.08,.43,.115,.085,.055,A,[-.08,T*.34,0]),u(c.glint,T*.17-.035,.115,.487,.022,.01,.004,A,[0,T*.3,.4]);return _(c.gloss,[[-.06,.09,.48],[0,.1,.5],[.06,.09,.48]],.016,A),_(c.gloss,[[.28,.09,.4],[.46,.1,.1],[.4,.1,-.25],[0,.1,-.47],[-.4,.1,-.25],[-.46,.1,.1],[-.28,.09,.4]],.022,A),(T,E)=>{let N=T*4.2*E+1;m.forEach((H,$)=>{let et=(T*.45*E+$/3)%1;H.scale.set(.55+.88*et,.55+.88*et,1),H.visible=et<.97}),x.forEach((H,$)=>{let et=(T*1.5*E+$/12)%1,lt=$*2.4;H.position.set(Math.cos(lt)*(.12+.3*et),.56+1.1*et*(1-et),-1.05-Math.sin(lt)*.16*et),H.scale.setScalar(.032*(1-et))});let G=y.la+y.lb;return{at:[0,.6+.02*Math.sin(N*2),-.46],R:[1.28,0,0],f:[1,-1].map((H,$)=>[H*y.hw*.8,-.58,.1*Math.sin(T*13*E+$*Math.PI)]),fp:[1.1,1.1],h:[0,Math.PI].map((H,$)=>{let et=N+H;return[($?-1:1)*(.1+.1*Math.max(0,-Math.sin(et))),Math.cos(et)*G*.95,-Math.sin(et)*G*.85]}),ep:[[1,0,-.4],[-1,0,-.4]],b:[0,.22*Math.sin(N),0],hr:[-1.18,-.06,.1*Math.sin(N)],mo:.1,tail:1}}},yoga:y=>(xt(y),(I,k)=>{let m=.025*Math.sin(I*1.2)*k,x=y.la+y.lb;return{at:[.03+m,.715,0],R:[0,0,0],f:[[y.hw*.55,-.625,0],[-y.hw*.15+.02,-.34,.11]],kp:[[.1,0,1],[-1,.1,.35]],fp:[0,.5],h:[1,-1].map(A=>[-A*(y.sw*.88-.05),x*.86,.24+.3*0]),ep:[[1,0,-.1],[-1,0,-.1]],b:[0,0,-m],hr:[0,-.05,m],mo:-.02}}),pilates:y=>(xt(y,1,2.5),(I,k)=>{let m=.06*Math.sin(I*1.6)*k;return{at:[0,.24+.06*y.bd,-.4],R:[-.55+m,0,0],f:[1,-1].map(x=>[x*y.hw*.7,.06+0*m-0,.62]),kp:[[.2,1,0],[-.2,1,0]],fp:[.9,.9],h:[1,-1].map(x=>[x*(.06+Math.max(0,y.bw-y.sw)*.8),-.3,.5]),ep:[[1,-.3,0],[-1,-.3,0]],hr:[.3,-.05,0]}}),row:y=>{let I=y.props;v(c.steel,0,.2,-.1,.1,.06,2.1,I),v(c.mat,0,.1,-1.05,.5,.2,.1,I),g(c.gloss,0,.4,.98,.3,.3,.16,I,[0,0,Math.PI/2]),g(c.black,0,.4,.98,.2,.2,.19,I,[0,0,Math.PI/2]);let k=v(c.black,0,.27,0,.42,.07,.3,I),m=g(c.black,0,0,0,.02,.02,.62,I,[0,0,Math.PI/2]),x=g(c.steel,0,0,0,.008,.008,1,I);for(let A of[1,-1])v(c.black,A*(y.hw+.02),.3,.62,.2,.3,.05,I,[-.6,0,0]);return(A,T)=>{let E=T?.5-.5*Math.cos(A*3.4):.5,N=ue(.16,-.14,E)-.25*Math.max(0,y.bd-.35),G=ue(.28,-.24,ye(.3,1,E));k.position.z=N;let H=ue(.78,.36,E)+.7*Math.max(0,y.bd-.36),$=.86;return m.position.set(0,$,H),x.position.set(0,($+.55)/2,(H+.95)/2),x.rotation.x=Math.atan2(.95-H,.55-$),x.scale.y=nn(.95-H,.55-$),{at:[0,.44,N],f:[],fa:[1,-1].map(et=>[et*(y.hw+.02),.38,.56]),kp:[[.35,1,.1],[-.35,1,.1]],fp:[-.7,-.7],fy:0,h:[],ha:[1,-1].map(et=>[et*.24,$+.02,H-.02]),ep:[[1,-.4,-.4],[-1,-.4,-.4]],b:[G,0,0],hr:[-G*.6,-.1,0],mo:.08}}},dance:y=>(I,k)=>{let m=I*5.2*k+.6,x=Math.sin(m);return{at:[.1*x,.68+.05*Math.abs(Math.cos(m)),0],R:[0,.25*Math.sin(m/2),0],f:[1,-1].map((A,T)=>[A*(y.hw+.07)-.1*x,-.6+.12*Math.max(0,A*x),.03]),h:[[.3,.42+.14*x,.1],[-.36-.04*x,-.02+.3*Math.max(0,-x)-.12,.24]],b:[0,.14*x,-.13*x],hr:[-.05,-.05,.14*x],mo:.13,notes:1}},badm:y=>{let I=jt(y,1.25),k=new Gt;y.props.add(k),u(c.gloss,0,0,0,.035,.035,.035,k);let m=new Ht(new ai(.075,.14,14,1,!0),c.white);return m.rotation.x=Math.PI,m.position.y=.09,k.add(m),(x,A)=>{let T=(x*.8*A+.35)%1,E=ye(.3,.52,T)*ye(1,.7,T),N=ue(.75,.42,T);return k.position.set(.62+.35*Math.sin(T*Math.PI*2),2.05+.55*Math.abs(Math.sin(T*Math.PI)),.55+.25*Math.cos(T*Math.PI*2)),k.rotation.z=Math.sin(T*6.28)*.8,{at:[0,.68+.08*E,0],f:[[y.hw+.1,-.6,.18],[-y.hw-.1,-.6+.05*E,-.16]],h:[[ue(.3,.16,E),ue(.18,.5,E),ue(-.06,.3,E)],[-.34,.12,.3]],ep:[[.8,-.2,-.6],[-.8,-.5,-.2]],hf:[0,.2,1],b:[.1*E,ue(-.28,.22,E),0],hr:[-.16,.05,0],mo:.08}}},tennis:y=>{jt(y,1.15);let I=Ot(h(13229086,.7),.065,y.props,c.white);return(k,m)=>{let x=(k*.7*m+.3)%1,A=ye(.15,.45,x)*ye(1,.75,x);return I.position.set(ue(1.25,.75,Math.abs(1-2*x)),.3+.75*Math.abs(Math.sin(x*Math.PI*2)),ue(.25,.95,x)),{at:[0,.64,0],f:[[y.hw+.14,-.55,.1],[-y.hw-.14,-.55,0]],h:[[ue(.48,.2,A),ue(-.16,.1,A),ue(-.1,.46,A)],[-.3,-.06,.34]],ep:[[.5,-.8,-.5],[-.8,-.5,-.2]],b:[.1,ue(-.42,.42,A),0],hr:[-.05,ue(.15,-.25,A),0],mo:.06}}},football:y=>{let I=new Gt;y.props.add(I),u(c.white,0,0,0,.17,.17,.17,I);for(let k=0;k<12;k++){let m=1-2*(k+.5)/12,x=k*2.4,A=Math.sqrt(1-m*m);u(c.black,Math.cos(x)*A*.145,m*.145,Math.sin(x)*A*.145,.05,.05,.05,I)}return(k,m)=>{let x=(k*1.15*m+.2)%1,A=Math.exp(-(((x<.5?x:x-1)/.16)**2));return I.position.set(y.hw+.05,.42+2.3*x*(1-x),.62),I.rotation.set(k*4*m,0,k*2*m),{at:[-.04,.7,0],f:[[y.hw+.03,ue(-.6,-.38,A),ue(-.05,.44,A)],[-y.hw,-.61,0]],fp:[ue(.1,-.5,A),0],h:[[.34,-.12,-.1-.1*A],[-.36,-.02,.18+.12*A]],b:[-.08*A,.1*A,.05],hr:[.12,-.05,0],mo:.08}}},basket:y=>{let I=Ot(h(14180378,.7),.2,y.props,c.line);return(k,m)=>{let x=(k*1.7*m+.1)%1,A=1-(2*x-1)**2,T=y.sw+.3,E=.22+.62*(1-A);return I.position.set(T,E,.36),I.rotation.x=k*5*m,{at:[0,.62+.02*A,0],f:[[y.hw+.14,-.53,.12],[-y.hw-.14,-.53,-.06]],h:[[0,0,0],[-.34,-.06,.34]],ha:[[T,Math.max(.98,Math.min(1.16,E+.27)),.34],null],b:[.2,.12,-.06],hr:[-.14,.06,0],mo:.09}}},muay:y=>{for(let I of[0,2]){let k=y.limbs[I].hand;u(c.gloss,0,-.03,.02,.155,.165,.165,k),u(c.gloss,y.limbs[I].s*-.1,0,.1,.06,.09,.06,k),g(c.white,0,.12,0,.105,.115,.08,k)}return(I,k)=>{let m=I*1.3*k+.12,x=m%1,A=Math.floor(m)%2,T=Math.exp(-(((x-.35)/.13)**2)),E=.3+.35*Math.max(0,y.bd-.35);return{at:[0,.67+.03*Math.abs(Math.sin(I*7*k)),0],f:[[y.hw+.07,-.58,.16],[-y.hw-.07,-.58,-.16]],h:[0,1].map(N=>{let G=N?-1:1,H=N===A?T:0;return[ue(-G*.05,-G*.2,H),ue(.02,.12,H),ue(E,.62,H)]}),ep:[[.9,-.7,-.3],[-.9,-.7,-.3]],b:[.1,(A?.42:-.42)*T,0],hr:[0,(A?-.3:.3)*T,0],mo:.03+.1*T}}},golf:y=>{let I=new Gt;y.props.add(I),g(c.steel,0,-.42,0,.012,.012,.9,I),g(c.black,0,0,0,.022,.022,.22,I),v(c.steel,.05,-.87,0,.15,.07,.04,I);let k=u(c.white,0,.05,0,.05,.05,.05,y.props);return g(h(1920278,.9),0,.005,0,1.38,1.38,.012,y.props,null,60),(m,x)=>{let A=(m*.42*x+.05)%1,T=ye(0,.38,A),E=ye(.42,.56,A),N=ye(.85,1,A),G=(-1.9*T+3.7*E)*(1-N),H=y.bd+.22;I.position.set(Math.sin(G)*.42,.98-.1+.3*(1-Math.cos(G)),H),I.rotation.set(-.28,0,G);let $=bn((A-.49)/.3,0,1);return k.position.set(.05+2.4*$,.05+1.6*$*(1-.3*$),H+.28),k.visible=$<.6,{at:[0,.67,0],f:[[y.hw+.13,-.58,0],[-y.hw-.13,-.58,0]],h:[],ha:[[I.position.x+.03,I.position.y+.05,H],[I.position.x-.03,I.position.y-.03,H+.01]],ep:[[.9,-.3,-.3],[-.9,-.3,-.3]],b:[.2,G*.22,0],hr:[.14,-G*.14,0],mo:.02}}},other:y=>(xt(y,1.5,1.5),(I,k)=>{let m=Math.sin(I*1.5)*k+(k?0:.7),x=y.la+y.lb;return{at:[-.06*m,.69,0],f:[1,-1].map(A=>[A*(y.hw+.1)+.06*m,-.6,0]),h:[1,-1].map(A=>{let T=bn(.5-.5*A*m*1.3,0,1);return[ue(A*(.16+Math.max(0,y.bw-y.sw)),-A*.05,T),ue(-.38,x*.93,T),.08]}),ep:[[1,0,-.2],[-1,0,-.2]],b:[0,0,-.26*m],hr:[0,-.05,-.06*m]}}),ready:y=>(I,k)=>{let m=Math.sin(I*8)*k;return{at:[0,.69+.012*Math.sin(I*2.2)*k,0],f:[1,-1].map(x=>[x*(y.hw+.04),-.6,0]),h:[[.3+.07*m,.36,.14],[-Math.max(.04,y.bw-y.sw+.06),-.4,.16]],ep:[[.8,-.8,0],[-.8,-.4,-.5]],b:[0,.03,.02],hr:[-.04,-.08,.06],mo:.08}},none:y=>(xt(y,1.5,1.5),(I,k)=>({at:[0,.24,-.16],f:[1,-1].map(m=>[m*(y.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[[-.02,-.06,.4+.3*Math.max(0,y.bd-.36)],[-Math.max(0,y.bw-y.sw-.06),-.44,.3+.3*Math.max(0,y.bd-.36)]],ep:[[.9,-.8,-.2],[-1,-.2,-.4]],b:[0,.05*Math.sin(I*.8)*k,0],hr:[-.1,.22*Math.sin(I*.8)*k,.16],slow:1})),doze:y=>(xt(y,1.5,1.5),(I,k)=>{let m=ye(-.2,1,Math.sin(I*.9))*k;return{at:[0,.24,-.16],f:[1,-1].map(x=>[x*(y.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[1,-1].map(x=>[x*Math.max(0,y.bw-y.sw-.06),-.44,.3+.3*Math.max(0,y.bd-.36)]),ep:[[1,-.2,-.4],[-1,-.2,-.4]],b:[.05+.05*m,0,.05*Math.sin(I*.45)*k],hr:[.1+.22*m,0,.1*Math.sin(I*.45)*k],mo:-.05,slow:1,zz:1}}),sleep:y=>{let I=y.props,k=Math.max(y.bd*.84,.32),m=.12+k,x=new Gt;I.add(x),u(c.mat,0,.075,0,1.46,.11,.78,x);let A=u(c.white,-.86+.34,.2,0,.4,.16,.5,x);A.position.x=-.8;let T=new Gt;T.position.set(.02,.3,-.05),T.rotation.set(-.1,0,-.12),y.headG.add(T);let E=[[0,0,0],[.02,.22,-.02],[.14,.4,-.05],[.34,.44,-.04],[.48,.3,0]];_(c.red,E.slice(0,3),.001,T);let N=new is(E.map(H=>Lt(...H)));for(let H=0;H<=34;H++){let $=H/34,et=N.getPoint($),lt=ue(.47,.05,$**.7);u(c.red,et.x,et.y,et.z,lt,lt*.3+.03,lt*.97,T)}u(c.white,.5,.25,.01,.085,.085,.085,T);let G=new Ht(new an(.45,.075,14,48),c.white);if(G.rotation.x=Math.PI/2,G.scale.y=.96,G.position.y=-.02,T.add(G),y.full>.3){let H=new Gt;H.position.set(1.02,0,.92),I.add(H),g(c.tea,0,.2,0,.135,.105,.34,H),g(c.clear,0,.23,0,.15,.11,.42,H).castShadow=!1,g(c.gloss,.04,.44,0,.016,.016,.36,H,[0,0,-.16])}if(y.full>.6){let H=new Gt;H.position.set(.42,.1,1.12),H.rotation.set(0,.3,Math.PI/2-.05),I.add(H),g(c.gloss,0,0,0,.17,.13,.34,H);for(let $=0;$<6;$++)v(c.fry,($%3-1)*.07,.24+.05*($%2),($%2-.5)*.1,.04,.22,.04,H,[0,$,.1*($-3)])}return(H,$)=>{let et=Math.sin(H*1.5)*$;return{at:[.42,m,0],R:[-Math.PI/2,Math.PI/2,0],f:[[y.hw+.22,-.5,-k*.35],[-y.hw-.18,-.42,.06]],kp:[[.7,.2,1],[-.8,.2,.9]],fp:[.5,.5],fy:.5,h:[[.34,-.2,-k*.3],[.06-y.sw*.1,-.34,y.bd+.05+.02*et]],ep:[[.6,0,-.8],[-1,.1,.1]],b:[0,0,0],hr:[.06,-.98,-.1+.06*Math.sin(H*.5)*$],mo:-.02+.05*Math.max(0,et),slow:1,breathe:.035*et,zz:1+Math.round(y.full*2),tail:.2}}}};function q(){for(let T of Bt)kt(T),T.removeFromParent();if(Bt=[],!j)return;let y=j.headG,I=j.body,k=T=>{let E=new Gt;return T.add(E),Bt.push(E),E},[m,x,A]=j.neck;if(j.shades&&(j.shades.visible=!St.glasses),St.bow){let T=k(y);T.position.set(0,-.5,.47),T.rotation.x=.25;for(let E of[1,-1]){let N=new Ht(new ai(.115,.2,20),c.gloss);N.scale.z=.5,N.position.x=E*.1,N.rotation.z=E*Math.PI/2,N.castShadow=!0,T.add(N)}u(c.gloss,0,0,.02,.045,.05,.045,T)}if(St.medal){let T=k(I);T.position.set(m,x-.17,A+(j.up?0:j.form===2?.04:j.form>=4?.1:-.02)),g(c.gold,0,0,0,.105,.105,.03,T,[Math.PI/2,0,0]),f(c.gloss,0,0,.018,.06,T);for(let E of[1,-1])v(c.gloss,E*.07,.17,-.03,.045,.26,.012,T,[-.2,0,-E*.42])}if(St.glasses){let T=k(y);for(let E of[1,-1]){let N=new Ht(new an(.115,.014,12,40),c.gold);N.position.set(E*.175,.075,.475),N.rotation.y=E*.3,T.add(N),_(c.gold,[[E*.29,.09,.44],[E*.43,.12,.24],[E*.5,.12,0]],.012,T)}_(c.gold,[[-.065,.095,.505],[0,.115,.53],[.065,.095,.505]],.012,T)}if(St.phones){let T=k(y),E=[];for(let N=0;N<=12;N++){let G=N/12*Math.PI;E.push([Math.cos(G)*.6,.06+Math.sin(G)*.56,.02])}_(c.black,E,.03,T);for(let N of[1,-1])g(c.gloss,N*.62,.02,.02,.17,.17,.11,T,[0,0,Math.PI/2]),g(c.black,N*.55,.02,.02,.18,.18,.07,T,[0,0,Math.PI/2]),f(c.white,N*.68,.02,.02,.085,T,[0,N*Math.PI/2,0])}if(St.cape){let T=k(I),E=j.up,N=E||j.form>=4,G=j.vest,H=N?.07:.06,$=Rn(j.S,H,(et,lt,nt)=>[E?Math.min(-.02-nt,j.cape[1]-lt,lt-j.cape[0]):N?Math.min(-.02-nt,1.44-lt,lt-.12):Math.min(lt-j.back+.1+.1*Math.sin(nt*9)*.3,.3-nt,nt+.92),null,N?.1*(E?ye(.9,-.1,lt):ye(1.3,.2,lt)):.05*ye(.2,-.8,nt)]);b($,9373453,14719520,.035,N?[]:[{c:[0,j.back+.4,-.25],r:[-1,0,0],u:[0,0,1],s:.15}],T)}if(St.crown){let T=k(y);T.position.set(0,.5,-.03),T.scale.setScalar(.92);let E=g(c.gold,0,0,0,.19,.165,.1,T);E.material=c.gold;for(let N=0;N<6;N++){let G=N/6*Math.PI*2,H=new Ht(new ai(.058,.15,16),c.gold);H.position.set(Math.sin(G)*.165,.11,Math.cos(G)*.165),H.castShadow=!0,T.add(H),u(N%2?c.gloss:c.white,Math.sin(G)*.17,.2,Math.cos(G)*.17,.024,.024,.024,T)}}}let tt=new Gt;n.add(tt);let ht=new Ht(new ri(1.5,1.56,.1,96),new Ye({color:1776158,roughness:.5,metalness:.3}));ht.position.y=-.055,ht.receiveShadow=!0,tt.add(ht);let rt=new Ht(new an(1.5,.02,12,140),new Ye({color:9437190,emissive:16713744,emissiveIntensity:1}));rt.rotation.x=Math.PI/2,rt.position.y=-.004,tt.add(rt);let Wt=new Ye({color:4868174,roughness:.5}),Rt=new Ye({color:9437190,emissive:16713744,emissiveIntensity:.9,roughness:.4}),Nt=[];for(let y=0;y<60;y++){let I=y/60*Math.PI*2,k=y%5?.06:.11,m=new Ht(new hn(y%5?.014:.028,.01,k),Wt);m.position.set(Math.sin(I)*(1.43-k/2),.001,Math.cos(I)*(1.43-k/2)),m.rotation.y=I,tt.add(m),Nt.push(m)}t.bare&&(tt.visible=!1);function me(y){let I=(m,x)=>{let A=new Cn;return m.forEach(([T,E],N)=>A[N?"lineTo":"moveTo"](T,E)),new Ht(new Gn(A,{depth:.12,bevelEnabled:!1}),x)},k=y==="sleep"?1+Math.round(j.full*2)+1:y==="doze"?1:0;for(let m=0;m<k;m++){let x=I([[-.5,.5],[.5,.5],[.5,.28],[-.16,-.26],[.5,-.26],[.5,-.5],[-.5,-.5],[-.5,-.28],[.16,.26],[-.5,.26]],c.speed);x.userData={z:m/k,s:.2},Q.add(x)}if(y==="none"){let m=new Gt;_(c.speed,[[-.5,.45,0],[-.3,.85,0],[.15,.92,0],[.48,.58,0],[.28,.15,0],[0,-.1,0],[0,-.38,0]],.11,m),u(c.speed,0,-.78,0,.14,.14,.14,m),m.position.set(.78,1.95,.2),m.scale.setScalar(.19),m.userData={s:.19},Q.add(m)}if(y==="dance")for(let m=0;m<4;m++){let x=new Gt;u(c.heart,0,0,0,.075,.055,.03,x,[0,0,.4]),v(c.heart,.06,.15,0,.022,.3,.022,x),v(c.heart,.11,.28,0,.12,.05,.022,x,[0,0,-.35]),x.userData={note:m/4,s:1},Q.add(x)}if(y==="run")for(let[m,x]of[[1.25,.26],[1.02,.34],[.8,.22]]){let A=new Ht(new hn(x,.035,.02),c.speed);A.position.set(-1.2,m,.2),A.userData={line:m},Q.add(A)}}let ft=[];for(let y=0;y<46;y++){let I=new Ht(new hn(.05,.008,.03),new Ye({color:[14426920,16119286,15778666,9276820][y%4],roughness:.5}));I.visible=!1,n.add(I),ft.push({c:I,v:new B,r:new B,t:0})}let Mt={form:3,fat:.5,m:.4,act:null,full:0},zt=null,Zt=t.yaw??null,Dt=0,Kt=null,At=0,we=0,V=0,Tt=!1,Z=null,ot=2,wt=!1,bt=0,ne=0,Ie=t.dpr||2,ke=!0,Me=!1,je=()=>{let y=i.clientWidth,I=i.clientHeight;if(!y||!I)return;let k=Math.min(Ie,devicePixelRatio||1);e.setPixelRatio(k),e.setSize(y,I,!1),r.aspect=y/I,r.updateProjectionMatrix(),bt=0},un=y=>y<.5?2*y*y:1-(-2*y+2)**2/2,Ai={jump:.95,flex:1.9,dance:2.6,spin:1.2,wave:1.9,grow:1.5,morph:1.3,eat:2.6};function ds(y=ft.length){for(let I of ft.slice(0,y))I.c.visible=!0,I.t=1.6+Math.random()*.9,I.c.position.set((Math.random()-.5)*.5,2.3,(Math.random()-.5)*.5),I.v.set((Math.random()-.5)*3,2+Math.random()*2.2,(Math.random()-.5)*3),I.r.set(Math.random()*9,Math.random()*9,Math.random()*9)}function In(y){wt||Z?.k==="morph"||(j?.act==="sleep"||j?.act==="doze"?y="grow":j?.act?y=y==="morph"?y:"jump":y==="flex"&&j?.form>=4&&(y="eat"),Z={k:y,t:0,d:Ai[y]||1},on())}let Wn=()=>{let y=zt?.form!==Mt.form,I=zt&&zt.act!==Mt.act;zt={form:Mt.form,fat:Mt.fat,act:Mt.act,full:Mt.full},vt(zt.form,zt.fat,Mt.m,zt.act,zt.full),(y||I)&&!Me&&(Zt=t.yaw??(zt.act?at[zt.act]??.42:gt[zt.form])),(!wt||y)&&(bt=bt||0)},fs=()=>!zt||zt.form!==Mt.form||Math.abs(zt.fat-Mt.fat)>.02||zt.act!==Mt.act||Math.abs(zt.full-Mt.full)>.1;function ps(y){At+=y,w.value=wt?0:At;let I=wt?0:1;zt||Wn(),fs()&&!Z&&(wt?Wn():Z={k:"morph",t:0,d:Ai.morph});let k=0,m=0,x=0,A=0,T=0,E=0,N=.03+.03*Math.sin(At*(j.form===1?9:3.4))*I,G=1,H=j.form>=4&&!j.act?Math.max(0,Math.sin(At*.55))**6*I:0,$=1,et=0;if(Z){Z.t+=y;let O=bn(Z.t/Z.d,0,1),ut=Math.sin(O*Math.PI);if(Z.k==="jump"){let dt=bn((O-.2)/.55,0,1);k=.42*4*dt*(1-dt),m=O<.2?-.1*Math.sin(O/.2*Math.PI):O>.75?-.12*Math.sin((O-.75)/.25*Math.PI):.04,A=-.12*Math.sin(dt*Math.PI*2),N=.2,G=3}if(Z.k==="flex"&&(et=ut,m=.03*Math.sin(Z.t*11)*ut),Z.k==="dance"){let dt=Z.t*8.5;x=.09*Math.sin(dt)*ut,k=.09*Math.abs(Math.sin(dt))*ut,T=.4*Math.sin(dt/2)*ut,N=.15,G=3}Z.k==="spin"&&(T=un(O)*Math.PI*2,k=.12*ut),Z.k==="wave"&&(E=ut,N=.14,G=2.5),Z.k==="eat"&&(H=Math.max(H,ye(0,.2,O)*ye(1,.8,O))),Z.k==="grow"&&(m=.05*Math.sin(Z.t*16)*(1-O)),Z.k==="morph"&&(T=un(O)*Math.PI*4,$=1-.3*Math.exp(-(((O-.5)/.16)**2)),k=.25*ut,O>=.5&&!Z.l&&(Z.l=1,Wn(),ds(22))),O>=1&&(Z=null)}let lt=j.act?9:j.form,nt=Math.sin(At*(j.act==="sleep"?1.5:2.1))*I,Et=j.body;it.position.y=k,it.rotation.set(A,T,x),it.scale.setScalar($),j.props.scale.setScalar($<.99?Math.max(.01,2*$-1):1),Et.scale.set(1+.006*nt-m*.4,1+.008*nt+m,1+.008*nt-m*.4);let Pt=[0,0,0],Ft=null;if(j.act&&(Ft=pt(At,y,I),Pt=Ft.hr||Pt,N=(Ft.mo??.04)+(I&&!Ft.slow?.02*Math.sin(At*5):0),Ft.breathe&&Et.scale.set(1+Ft.breathe*.6,1,1+Ft.breathe*1.6),(Ft.slow||Ft.tail)&&(G=.25),E)){let O=j.limbs[0];O.w.rotation.z+=.3*Math.sin(At*10)*E}if(lt===1){let O=At*8.5*I+.9;Et.position.y=.07+.05*Math.abs(Math.sin(O)),Et.rotation.x=.025*Math.sin(O*2);for(let ut of j.limbs)ut.rotation.x=.62*Math.sin(O+ut.userData.ph)*(ut.userData.front?1:-1)*(ut.userData.front?1:.85);Pt=[.03*Math.sin(O*2),0,0]}if(lt===3){let O=I*.5*(1-Math.cos(At*1.9));Et.position.y=.045-.15*O,Et.rotation.x=-.02*O;for(let ut of j.limbs)ut.position.y0??=ut.position.y,ut.scale.y=1-.15*O/(ut.userData.front?.68:.63);Pt=[-.07*O,0,0]}if(lt===0&&(Pt=[.02*nt,.16*Math.sin(At*.7)*I,.05*Math.sin(At*1.1)*I]),lt===2&&(Et.scale.x+=.035*et+.01*nt,Et.scale.z+=.03*et,Pt=[-.05*et,.06*Math.sin(At*.8)*I,0]),lt===4||lt===5){Pt=[-.05+.05*H,.03*Math.sin(At)*I,.05*Math.sin(At*1.7)*I];let[O,ut]=j.limbs;O.rotation.set(-.55*H-.25*E,-.35*H*(lt===5?1:.9),.25*E*Math.sin(At*9)),lt===5&&(ut.rotation.x=-.06*Math.sin(At*1.7)*I),H>.5&&(N=.1*Math.abs(Math.sin(At*12))),j.limbs[2].rotation.x=.05*Math.sin(At*2.3)*I,j.limbs[3].rotation.x=.05*Math.sin(At*2.3+1.5)*I}else if(lt!==9)if(E&&lt!==3){let O=j.limbs[0];O.rotation.x=-1.25*E+0,O.rotation.z=.25*Math.sin(At*10)*E}else lt!==1&&(j.limbs[0].rotation.x=0,j.limbs[0].rotation.z=0);Ft?j.headG.rotation.set(...Pt):j.headG.rotation.set(Pt[0]+(lt>=4?-.06:0),Pt[1]+[-.28,-.24,-.16,-.34,-.04,-.02][lt],Pt[2]+(lt<4?.05:.02)),j.head.jaw.rotation.x=N,j.tail.rotation.z=.16*Math.sin(At*5*(G>1?2:1))*I*Math.min(2,G),j.tail.rotation.y=.12*Math.sin(At*3.1)*I,ot-=y,ot<-.13&&(ot=2+Math.random()*3.5);for(let O of j.head.eyes)O.scale.y=ot<0&&I?.1:.84;Q.children.forEach((O,ut)=>{let dt=O.userData,ae=dt.s;if(dt.z!=null){let qt=(At*.28*I+dt.z+.15)%1,pe=j.act==="sleep";O.position.set((pe?-.55:.42)+.42*qt+.05*Math.sin(At*2+ut),(pe?1.25:1.75)+.85*qt,.3),O.scale.setScalar(.09+.15*qt),O.rotation.z=.25*Math.sin(At*1.4+ut*2),O.visible=qt>.05&&qt<.96;return}if(dt.note!=null){let qt=(At*.4*I+dt.note+.1)%1;O.position.set((ut%2?1:-1)*(.95+.25*qt)+.06*Math.sin(At*4+ut),.9+1*qt,.3),O.scale.setScalar(Math.sin(qt*Math.PI)*.95+.05),O.rotation.z=.2*Math.sin(At*5+ut);return}if(dt.line){O.visible=Math.abs(Math.sin(Zt))>.25,O.position.x=-Math.sign(Math.sin(Zt)||1)*(1.15+.18*((At*2.4+ut*.33)%1));return}O.scale.setScalar(ae*(1+.14*Math.sin(At*3.2+ut*1.7)*I)),lt===1&&(O.visible=Math.abs(Math.sin(Zt))>.25,O.position.x=-Math.sign(Math.sin(Zt)||1)*(1.26+.1*((At*2.2+ut*.33)%1)))}),Q.visible=$>.97,Kt||(Dt*=Math.exp(-y*2.3),Zt+=Dt*y),J.rotation.y=Zt,tt.rotation.y=Zt;for(let O of ft)O.c.visible&&(O.t-=y,O.v.y-=5.5*y,O.v.multiplyScalar(1-y*.9),O.c.position.addScaledVector(O.v,y),O.c.rotation.set(O.r.x*At,O.r.y*At,O.r.z),(O.t<0||O.c.position.y<0)&&(O.c.visible=!1));let _t=Math.tan(r.fov*Math.PI/360),Ct=Math.max(1.72/_t,1.6/(_t*r.aspect))*(t.zoom||1);bt=bt?ue(bt,Ct,1-Math.exp(-y*4)):Ct,r.position.set(0,1.2+bt*.13,bt),r.lookAt(0,1.2,0),e.render(n,r),ke&&(ke=!1,t.onReady?.())}let oi=()=>Z||Kt||Math.abs(Dt)>.02||fs()||ft.some(y=>y.c.visible);function Ci(y){if(V=0,!Tt)return;let I=y-we;if(I<(oi()?14:31)){V=requestAnimationFrame(Ci);return}if(we=y,ne=I>42&&I<400?ne+1:Math.max(0,ne-2),ne>20)if(ne=0,U.k)Ie>1.25&&(Ie=1.25,a.shadow.mapSize.set(512,512),a.shadow.map?.dispose(),a.shadow.map=null,je());else{U.k=.6;for(let k of F)k.lod(.6)}ps(Math.min(Z?.14:.05,I/1e3)),(!wt||oi())&&(V=requestAnimationFrame(Ci))}function on(){Tt&&!V&&(V=requestAnimationFrame(Ci))}i.style.touchAction="pan-y",i.addEventListener("pointerdown",y=>{Kt={x:y.clientX,y:y.clientY,yaw:Zt,t:performance.now(),m:0,px:y.clientX,pt:performance.now()},Dt=0,i.setPointerCapture(y.pointerId),on()}),i.addEventListener("pointermove",y=>{if(!Kt)return;let I=y.clientX-Kt.x,k=performance.now();Kt.m=Math.max(Kt.m,nn(I,y.clientY-Kt.y)),Kt.m>8&&(Me=!0),Zt=Kt.yaw+I*.011;let m=(y.clientX-Kt.px)*.011/Math.max(.008,(k-Kt.pt)/1e3);Dt=ue(Dt,bn(m,-14,14),.5),Kt.px=y.clientX,Kt.pt=k,on()});let ms=y=>{if(!Kt)return;let I=y.type==="pointerup"&&Kt.m<8&&performance.now()-Kt.t<450;(performance.now()-Kt.pt>90||wt)&&(Dt=0),Kt=null,I&&t.onTap?.(),on()};i.addEventListener("pointerup",ms),i.addEventListener("pointercancel",ms),i.addEventListener("keydown",y=>{(y.key==="ArrowLeft"||y.key==="ArrowRight")&&(y.preventDefault(),Me=!0,Zt+=y.key==="ArrowLeft"?-.3:.3,on()),(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),t.onTap?.())});let gs=new ResizeObserver(()=>{je(),on()});return gs.observe(i),je(),{play:In,party:ds,show(y){Tt=y,we=performance.now(),y?on():V&&(cancelAnimationFrame(V),V=0)},set(y){if(y.form!=null&&(Mt.form=bn(Math.round(y.form),0,5)),y.fat!=null&&(Mt.fat=bn(y.fat,0,1)),y.m!=null&&(Mt.m=y.m),y.act!==void 0&&(Mt.act=S[y.act]?y.act:null),y.full!=null&&(Mt.full=bn(y.full,0,1)),y.still!=null&&(wt=y.still),y.now&&(Z=null,Wn()),y.acc){let I=!1;for(let k in St){let m=y.acc.includes(k)?1:0;St[k]!==m&&(St[k]=m,I=!0)}I&&q()}y.part!=null&&Nt.forEach((I,k)=>{I.material=k<Math.round(y.part*60)?Rt:Wt}),on()},info:()=>({...e.info.render}),frame(y={}){return y.yaw!=null&&(Zt=y.yaw),y.t!=null&&(At=y.t),y.move&&(Z={k:y.move,t:y.at,d:Ai[y.move]}),ps(1e-4),zt.form},dispose(){Tt=!1,gs.disconnect(),e.dispose()}}}export{b0 as createAvatar};
