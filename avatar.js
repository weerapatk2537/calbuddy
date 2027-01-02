/* CalBuddy avatar. Source: src/avatar.src.js. Includes three.js r170, MIT License, see src/THREE-LICENSE.txt */
var _h=0,Oc=1,vh=2;var Wl=1,Ec=2,vi=3,Ni=0,An=1,Sn=2,Di=0,Ts=1,Bc=2,zc=3,kc=4,yh=5,Xi=100,Mh=101,Sh=102,bh=103,wh=104,Eh=200,Th=201,Ah=202,Ch=203,ia=204,sa=205,Rh=206,Ih=207,Ph=208,Lh=209,Dh=210,Uh=211,Nh=212,Fh=213,Oh=214,ra=0,oa=1,aa=2,Is=3,ca=4,la=5,ha=6,ua=7,Xl=0,Bh=1,zh=2,Ui=0,kh=1,Vh=2,Hh=3,Tc=4,Gh=5,Wh=6,Xh=7;var ql=300,Ps=301,Ls=302,da=303,fa=304,xo=306,pa=1e3,Zi=1001,ma=1002,Kn=1003,qh=1004;var pr=1005;var ai=1006,So=1007;var $i=1008;var Qn=1009,Yl=1010,Zl=1011,sr=1012,Ac=1013,Ji=1014,Mi=1015,as=1016,Cc=1017,Rc=1018,Ds=1020,$l=35902,Jl=1021,Kl=1022,Jn=1023,Ql=1024,jl=1025,As=1026,Us=1027,th=1028,Ic=1029,eh=1030,Pc=1031;var Lc=1033,zr=33776,kr=33777,Vr=33778,Hr=33779,ga=35840,xa=35841,_a=35842,va=35843,ya=36196,Ma=37492,Sa=37496,ba=37808,wa=37809,Ea=37810,Ta=37811,Aa=37812,Ca=37813,Ra=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Ua=37819,Na=37820,Fa=37821,Gr=36492,Oa=36494,Ba=36495,nh=36283,za=36284,ka=36285,Va=36286;var Wr=2300,Ha=2301,bo=2302,Vc=2400,Hc=2401,Gc=2402;var Yh=3200,Zh=3201;var ih=0,$h=1,Li="",Nn="srgb",Bs="srgb-linear",_o="linear",Ke="srgb";var hs=7680;var Wc=519,Jh=512,Kh=513,Qh=514,sh=515,jh=516,tu=517,eu=518,nu=519,Xc=35044;var qc="300 es",Si=2e3,Xr=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,Ga=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function iu(i,t){return(i%t+t)%t}function Eo(i,t,e){return(1-e)*i+e*t}function qs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],f=n[7],g=n[2],u=n[5],m=n[8],x=s[0],_=s[3],p=s[6],R=s[1],A=s[4],w=s[7],Y=s[2],O=s[5],B=s[8];return r[0]=o*x+a*R+l*Y,r[3]=o*_+a*A+l*O,r[6]=o*p+a*w+l*B,r[1]=h*x+c*R+f*Y,r[4]=h*_+c*A+f*O,r[7]=h*p+c*w+f*B,r[2]=g*x+u*R+m*Y,r[5]=g*_+u*A+m*O,r[8]=g*p+u*w+m*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=c*o-a*h,g=a*l-c*r,u=h*r-o*l,m=e*f+n*g+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*h-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=g*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},To=new Pe;function rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){let i=qr("canvas");return i.style.display="block",i}var Yc={};function Qs(i){i in Yc||(Yc[i]=!0,console.warn(i))}function ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ou(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function au(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xe={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ke&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ke&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?_o:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zc=[.64,.33,.3,.6,.15,.06],$c=[.2126,.7152,.0722],Jc=[.3127,.329],Kc=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe.define({[Bs]:{primaries:Zc,whitePoint:Jc,transfer:_o,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:$c,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:Zc,whitePoint:Jc,transfer:Ke,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:$c,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});var us,Wa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=qr("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cu=0,Yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ao(s[o].image)):r.push(Ao(s[o]))}else r=Ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,Wn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=ai,o=$i,a=Jn,l=Qn,h=i.DEFAULT_ANISOTROPY,c=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=zs(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ql;Wn.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],g=l[1],u=l[5],m=l[9],x=l[2],_=l[6],p=l[10];if(Math.abs(c-g)<.01&&Math.abs(f-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+g)<.1&&Math.abs(f+x)<.1&&Math.abs(m+_)<.1&&Math.abs(h+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(h+1)/2,w=(u+1)/2,Y=(p+1)/2,O=(c+g)/4,B=(f+x)/4,H=(m+_)/4;return A>w&&A>Y?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=O/n,r=B/n):w>Y?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=O/s,r=H/s):Y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Y),n=B/r,s=H/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-m)*(_-m)+(f-x)*(f-x)+(g-c)*(g-c));return Math.abs(R)<.001&&(R=1),this.x=(_-m)/R,this.y=(f-x)/R,this.z=(g-c)/R,this.w=Math.acos((h+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3],g=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(a===1){t[e+0]=g,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==g||h!==u||c!==m){let _=1-a,p=l*g+h*u+c*m+f*x,R=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let Y=Math.sqrt(A),O=Math.atan2(Y,p*R);_=Math.sin(_*O)/Y,a=Math.sin(a*O)/Y}let w=a*R;if(l=l*_+g*w,h=h*_+u*w,c=c*_+m*w,f=f*_+x*w,_===1-a){let Y=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=Y,h*=Y,c*=Y,f*=Y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[o],g=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+c*f+l*u-h*g,t[e+1]=l*m+c*g+h*f-a*u,t[e+2]=h*m+c*u+a*g-l*f,t[e+3]=c*m-a*f-l*g-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),f=a(r/2),g=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=g*c*f+h*u*m,this._y=h*u*f-g*c*m,this._z=h*c*m+g*u*f,this._w=h*c*f-g*u*m;break;case"YXZ":this._x=g*c*f+h*u*m,this._y=h*u*f-g*c*m,this._z=h*c*m-g*u*f,this._w=h*c*f+g*u*m;break;case"ZXY":this._x=g*c*f-h*u*m,this._y=h*u*f+g*c*m,this._z=h*c*m+g*u*f,this._w=h*c*f-g*u*m;break;case"ZYX":this._x=g*c*f-h*u*m,this._y=h*u*f+g*c*m,this._z=h*c*m-g*u*f,this._w=h*c*f+g*u*m;break;case"YZX":this._x=g*c*f+h*u*m,this._y=h*u*f+g*c*m,this._z=h*c*m-g*u*f,this._w=h*c*f-g*u*m;break;case"XZY":this._x=g*c*f-h*u*m,this._y=h*u*f-g*c*m,this._z=h*c*m+g*u*f,this._w=h*c*f+g*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],f=e[10],g=n+a+f;if(g>0){let u=.5/Math.sqrt(g+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(c-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+h)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-h)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),f=Math.sin((1-e)*c)/h,g=Math.sin(e*c)/h;return this._w=o*f+this._w*g,this._x=n*f+this._x*g,this._y=s*f+this._y*g,this._z=r*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*h+o*f-a*c,this.y=n+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new V,jc=new Oi,Ki=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),gr.subVectors(this.max,Ys),ds.subVectors(t.a,Ys),fs.subVectors(t.b,Ys),ps.subVectors(t.c,Ys),Ti.subVectors(fs,ds),Ai.subVectors(ps,fs),Bi.subVectors(ds,ps);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Bi.z,Bi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Bi.z,0,-Bi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Bi.y,Bi.x,0];return!Ro(e,ds,fs,ps,gr)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,ds,fs,ps,gr))?!1:(xr.crossVectors(Ti,Ai),e=[xr.x,xr.y,xr.z],Ro(e,ds,fs,ps,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pi=[new V,new V,new V,new V,new V,new V,new V,new V],Yn=new V,mr=new Ki,ds=new V,fs=new V,ps=new V,Ti=new V,Ai=new V,Bi=new V,Ys=new V,gr=new V,xr=new V,zi=new V;function Ro(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),h=e.dot(zi),c=n.dot(zi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var hu=new Ki,Zs=new V,Io=new V,rr=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(Io)),this.expandByPoint(Zs.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new V,Po=new V,_r=new V,Ci=new V,Lo=new V,vr=new V,Do=new V,Ya=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Po.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Po);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=Ci.dot(this.direction),l=-Ci.dot(_r),h=Ci.lengthSq(),c=Math.abs(1-o*o),f,g,u,m;if(c>0)if(f=o*l-a,g=o*a-l,m=r*c,f>=0)if(g>=-m)if(g<=m){let x=1/c;f*=x,g*=x,u=f*(f+o*g+2*a)+g*(o*f+g+2*l)+h}else g=r,f=Math.max(0,-(o*g+a)),u=-f*f+g*(g+2*l)+h;else g=-r,f=Math.max(0,-(o*g+a)),u=-f*f+g*(g+2*l)+h;else g<=-m?(f=Math.max(0,-(-o*r+a)),g=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+g*(g+2*l)+h):g<=m?(f=0,g=Math.min(Math.max(-r,-l),r),u=g*(g+2*l)+h):(f=Math.max(0,-(o*r+a)),g=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+g*(g+2*l)+h);else g=o>0?-r:r,f=Math.max(0,-(o*g+a)),u=-f*f+g*(g+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Po).addScaledVector(_r,g),u}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,g=this.origin;return h>=0?(n=(t.min.x-g.x)*h,s=(t.max.x-g.x)*h):(n=(t.max.x-g.x)*h,s=(t.min.x-g.x)*h),c>=0?(r=(t.min.y-g.y)*c,o=(t.max.y-g.y)*c):(r=(t.max.y-g.y)*c,o=(t.min.y-g.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-g.z)*f,l=(t.max.z-g.z)*f):(a=(t.max.z-g.z)*f,l=(t.min.z-g.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){Lo.subVectors(e,t),vr.subVectors(n,t),Do.crossVectors(Lo,vr);let o=this.direction.dot(Do),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let l=a*this.direction.dot(vr.crossVectors(Ci,vr));if(l<0)return null;let h=a*this.direction.dot(Lo.cross(Ci));if(h<0||l+h>o)return null;let c=-a*Ci.dot(Do);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(t,e,n,s,r,o,a,l,h,c,f,g,u,m,x,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,f,g,u,m,x,_)}set(t,e,n,s,r,o,a,l,h,c,f,g,u,m,x,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=f,p[14]=g,p[3]=u,p[7]=m,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*c,u=o*f,m=a*c,x=a*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=u+m*h,e[5]=g-x*h,e[9]=-a*l,e[2]=x-g*h,e[6]=m+u*h,e[10]=o*l}else if(t.order==="YXZ"){let g=l*c,u=l*f,m=h*c,x=h*f;e[0]=g+x*a,e[4]=m*a-u,e[8]=o*h,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=u*a-m,e[6]=x+g*a,e[10]=o*l}else if(t.order==="ZXY"){let g=l*c,u=l*f,m=h*c,x=h*f;e[0]=g-x*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*c,e[9]=x-g*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let g=o*c,u=o*f,m=a*c,x=a*f;e[0]=l*c,e[4]=m*h-u,e[8]=g*h+x,e[1]=l*f,e[5]=x*h+g,e[9]=u*h-m,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let g=o*l,u=o*h,m=a*l,x=a*h;e[0]=l*c,e[4]=x-g*f,e[8]=m*f+u,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=u*f+m,e[10]=g-x*f}else if(t.order==="XZY"){let g=o*l,u=o*h,m=a*l,x=a*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=g*f+x,e[5]=o*c,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*c,e[10]=x*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uu,t,du)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Ri.crossVectors(n,On),Ri.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ri.crossVectors(n,On)),Ri.normalize(),yr.crossVectors(On,Ri),s[0]=Ri.x,s[4]=yr.x,s[8]=On.x,s[1]=Ri.y,s[5]=yr.y,s[9]=On.y,s[2]=Ri.z,s[6]=yr.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],f=n[5],g=n[9],u=n[13],m=n[2],x=n[6],_=n[10],p=n[14],R=n[3],A=n[7],w=n[11],Y=n[15],O=s[0],B=s[4],H=s[8],S=s[12],v=s[1],D=s[5],K=s[9],Z=s[13],nt=s[2],ut=s[6],tt=s[10],ht=s[14],et=s[3],ot=s[7],Ot=s[11],Jt=s[15];return r[0]=o*O+a*v+l*nt+h*et,r[4]=o*B+a*D+l*ut+h*ot,r[8]=o*H+a*K+l*tt+h*Ot,r[12]=o*S+a*Z+l*ht+h*Jt,r[1]=c*O+f*v+g*nt+u*et,r[5]=c*B+f*D+g*ut+u*ot,r[9]=c*H+f*K+g*tt+u*Ot,r[13]=c*S+f*Z+g*ht+u*Jt,r[2]=m*O+x*v+_*nt+p*et,r[6]=m*B+x*D+_*ut+p*ot,r[10]=m*H+x*K+_*tt+p*Ot,r[14]=m*S+x*Z+_*ht+p*Jt,r[3]=R*O+A*v+w*nt+Y*et,r[7]=R*B+A*D+w*ut+Y*ot,r[11]=R*H+A*K+w*tt+Y*Ot,r[15]=R*S+A*Z+w*ht+Y*Jt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],f=t[6],g=t[10],u=t[14],m=t[3],x=t[7],_=t[11],p=t[15];return m*(+r*l*f-s*h*f-r*a*g+n*h*g+s*a*u-n*l*u)+x*(+e*l*u-e*h*g+r*o*g-s*o*u+s*h*c-r*l*c)+_*(+e*h*f-e*a*u-r*o*f+n*o*u+r*a*c-n*h*c)+p*(-s*a*c-e*l*f+e*a*g+s*o*f-n*o*g+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=t[9],g=t[10],u=t[11],m=t[12],x=t[13],_=t[14],p=t[15],R=f*_*h-x*g*h+x*l*u-a*_*u-f*l*p+a*g*p,A=m*g*h-c*_*h-m*l*u+o*_*u+c*l*p-o*g*p,w=c*x*h-m*f*h+m*a*u-o*x*u-c*a*p+o*f*p,Y=m*f*l-c*x*l-m*a*g+o*x*g+c*a*_-o*f*_,O=e*R+n*A+s*w+r*Y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=R*B,t[1]=(x*g*r-f*_*r-x*s*u+n*_*u+f*s*p-n*g*p)*B,t[2]=(a*_*r-x*l*r+x*s*h-n*_*h-a*s*p+n*l*p)*B,t[3]=(f*l*r-a*g*r-f*s*h+n*g*h+a*s*u-n*l*u)*B,t[4]=A*B,t[5]=(c*_*r-m*g*r+m*s*u-e*_*u-c*s*p+e*g*p)*B,t[6]=(m*l*r-o*_*r-m*s*h+e*_*h+o*s*p-e*l*p)*B,t[7]=(o*g*r-c*l*r+c*s*h-e*g*h-o*s*u+e*l*u)*B,t[8]=w*B,t[9]=(m*f*r-c*x*r-m*n*u+e*x*u+c*n*p-e*f*p)*B,t[10]=(o*x*r-m*a*r+m*n*h-e*x*h-o*n*p+e*a*p)*B,t[11]=(c*a*r-o*f*r-c*n*h+e*f*h+o*n*u-e*a*u)*B,t[12]=Y*B,t[13]=(c*x*s-m*f*s+m*n*g-e*x*g-c*n*_+e*f*_)*B,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*_-e*a*_)*B,t[15]=(o*f*s-c*a*s+c*n*l-e*f*l-o*n*g+e*a*g)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,f=a+a,g=r*h,u=r*c,m=r*f,x=o*c,_=o*f,p=a*f,R=l*h,A=l*c,w=l*f,Y=n.x,O=n.y,B=n.z;return s[0]=(1-(x+p))*Y,s[1]=(u+w)*Y,s[2]=(m-A)*Y,s[3]=0,s[4]=(u-w)*O,s[5]=(1-(g+p))*O,s[6]=(_+R)*O,s[7]=0,s[8]=(m+A)*B,s[9]=(_-R)*B,s[10]=(1-(g+x))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let h=1/r,c=1/o,f=1/a;return Zn.elements[0]*=h,Zn.elements[1]*=h,Zn.elements[2]*=h,Zn.elements[4]*=c,Zn.elements[5]*=c,Zn.elements[6]*=c,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Si){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),u,m;if(a===Si)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Xr)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Si){let l=this.elements,h=1/(e-t),c=1/(n-s),f=1/(o-r),g=(e+t)*h,u=(n+s)*c,m,x;if(a===Si)m=(o+r)*f,x=-2*f;else if(a===Xr)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-g,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new V,Zn=new je,uu=new V(0,0,0),du=new V(1,1,1),Ri=new V,yr=new V,On=new V,tl=new je,el=new Oi,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],g=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_n(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return el.setFromEuler(this),this.setFromQuaternion(el,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fu=0,nl=new V,gs=new Oi,gi=new je,Mr=new V,$s=new V,pu=new V,mu=new Oi,il=new V(1,0,0),sl=new V(0,1,0),rl=new V(0,0,1),ol={type:"added"},gu={type:"removed"},xs={type:"childadded",child:null},Uo={type:"childremoved",child:null},In=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ci,n=new Oi,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Pe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(sl,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return nl.copy(t).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(sl,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt($s,Mr,this.up):gi.lookAt(Mr,$s,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(gi),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ol),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ol),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),f=o(t.shapes),g=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),g.length>0&&(n.skeletons=g),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};In.DEFAULT_UP=new V(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new V,xi=new V,No=new V,_i=new V,_s=new V,vs=new V,al=new V,Fo=new V,Oo=new V,Bo=new V,zo=new Qe,ko=new Qe,Vo=new Qe,qi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),xi.subVectors(n,e),No.subVectors(t,e);let o=$n.dot($n),a=$n.dot(xi),l=$n.dot(No),h=xi.dot(xi),c=xi.dot(No),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let g=1/f,u=(h*l-a*c)*g,m=(o*c-a*l)*g;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return zo.setScalar(0),ko.setScalar(0),Vo.setScalar(0),zo.fromBufferAttribute(t,e),ko.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zo,r.x),o.addScaledVector(ko,r.y),o.addScaledVector(Vo,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),xi.subVectors(t,e),$n.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,n),vs.subVectors(r,n),Fo.subVectors(t,n);let l=_s.dot(Fo),h=vs.dot(Fo);if(l<=0&&h<=0)return e.copy(n);Oo.subVectors(t,s);let c=_s.dot(Oo),f=vs.dot(Oo);if(c>=0&&f<=c)return e.copy(s);let g=l*f-c*h;if(g<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(_s,o);Bo.subVectors(t,r);let u=_s.dot(Bo),m=vs.dot(Bo);if(m>=0&&u<=m)return e.copy(r);let x=u*h-l*m;if(x<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(n).addScaledVector(vs,a);let _=c*m-u*f;if(_<=0&&f-c>=0&&u-m>=0)return al.subVectors(r,s),a=(f-c)/(f-c+(u-m)),e.copy(s).addScaledVector(al,a);let p=1/(_+x+g);return o=x*p,a=g*p,e.copy(n).addScaledVector(_s,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Xe.workingColorSpace){if(t=iu(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ho(o,r,t+1/3),this.g=Ho(o,r,t),this.b=Ho(o,r,t-1/3)}return Xe.toWorkingColorSpace(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Xe.fromWorkingColorSpace(En.copy(this),t),Math.round(_n(En.r*255,0,255))*65536+Math.round(_n(En.g*255,0,255))*256+Math.round(_n(En.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.fromWorkingColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Nn){Xe.fromWorkingColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Sr);let n=Eo(Ii.h,Sr.h,e),s=Eo(Ii.s,Sr.s,e),r=Eo(Ii.l,Sr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Le;Le.NAMES=oh;var xu=0,Qi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=zs(),this.name="",this.blending=Ts,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fn=class extends Qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=new V,br=new Nt,dn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}};var Jr=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tn=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},_u=0,Gn=new je,Go=new In,ys=new V,Bn=new Ki,Js=new Ki,xn=new V,bn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?Kr:Jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Bn.min,Js.min),Bn.expandByPoint(xn),xn.addVectors(Bn.max,Js.max),Bn.expandByPoint(xn)):(Bn.expandByPoint(Js.min),Bn.expandByPoint(Js.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)xn.fromBufferAttribute(a,h),l&&(ys.fromBufferAttribute(t,h),xn.add(ys)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let H=0;H<n.count;H++)a[H]=new V,l[H]=new V;let h=new V,c=new V,f=new V,g=new Nt,u=new Nt,m=new Nt,x=new V,_=new V;function p(H,S,v){h.fromBufferAttribute(n,H),c.fromBufferAttribute(n,S),f.fromBufferAttribute(n,v),g.fromBufferAttribute(r,H),u.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),c.sub(h),f.sub(h),u.sub(g),m.sub(g);let D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(D),_.copy(f).multiplyScalar(u.x).addScaledVector(c,-m.x).multiplyScalar(D),a[H].add(x),a[S].add(x),a[v].add(x),l[H].add(_),l[S].add(_),l[v].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let H=0,S=R.length;H<S;++H){let v=R[H],D=v.start,K=v.count;for(let Z=D,nt=D+K;Z<nt;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let A=new V,w=new V,Y=new V,O=new V;function B(H){Y.fromBufferAttribute(s,H),O.copy(Y);let S=a[H];A.copy(S),A.sub(Y.multiplyScalar(Y.dot(S))).normalize(),w.crossVectors(O,S);let D=w.dot(l[H])<0?-1:1;o.setXYZW(H,A.x,A.y,A.z,D)}for(let H=0,S=R.length;H<S;++H){let v=R[H],D=v.start,K=v.count;for(let Z=D,nt=D+K;Z<nt;Z+=3)B(t.getX(Z+0)),B(t.getX(Z+1)),B(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,u=n.count;g<u;g++)n.setXYZ(g,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,h=new V,c=new V,f=new V;if(t)for(let g=0,u=t.count;g<u;g+=3){let m=t.getX(g+0),x=t.getX(g+1),_=t.getX(g+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,_),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),a.add(c),l.add(c),h.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let g=0,u=e.count;g<u;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),n.setXYZ(g+0,c.x,c.y,c.z),n.setXYZ(g+1,c.x,c.y,c.z),n.setXYZ(g+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,f=a.normalized,g=new h.constructor(l.length*c),u=0,m=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*c;for(let p=0;p<c;p++)g[m++]=h[u++]}return new dn(g,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let g=h[c],u=t(g,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,g=h.length;f<g;f++){let u=h[f];c.push(u.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let g=0,u=f.length;g<u;g++)c.push(f[g].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cl=new je,ki=new Ya,wr=new rr,ll=new V,Er=new V,Tr=new V,Ar=new V,Wo=new V,Cr=new V,hl=new V,Rr=new V,Pt=class extends In{constructor(t=new bn,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Cr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],f=r[l];c!==0&&(Wo.fromBufferAttribute(f,t),o?Cr.addScaledVector(Wo,c):Cr.addScaledVector(Wo.sub(e),c))}e.add(Cr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(wr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(wr,ll)===null||ki.origin.distanceToSquared(ll)>(t.far-t.near)**2))&&(cl.copy(r).invert(),ki.copy(t.ray).applyMatrix4(cl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,g=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=g.length;m<x;m++){let _=g[m],p=o[_.materialIndex],R=Math.max(_.start,u.start),A=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let w=R,Y=A;w<Y;w+=3){let O=a.getX(w),B=a.getX(w+1),H=a.getX(w+2);s=Ir(this,p,t,n,h,c,f,O,B,H),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let _=m,p=x;_<p;_+=3){let R=a.getX(_),A=a.getX(_+1),w=a.getX(_+2);s=Ir(this,o,t,n,h,c,f,R,A,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=g.length;m<x;m++){let _=g[m],p=o[_.materialIndex],R=Math.max(_.start,u.start),A=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let w=R,Y=A;w<Y;w+=3){let O=w,B=w+1,H=w+2;s=Ir(this,p,t,n,h,c,f,O,B,H),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let _=m,p=x;_<p;_+=3){let R=_,A=_+1,w=_+2;s=Ir(this,o,t,n,h,c,f,R,A,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function vu(i,t,e,n,s,r,o,a){let l;if(t.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;Rr.copy(a),Rr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Rr);return h<e.near||h>e.far?null:{distance:h,point:Rr.clone(),object:i}}function Ir(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Er),i.getVertexPosition(l,Tr),i.getVertexPosition(h,Ar);let c=vu(i,t,e,n,Er,Tr,Ar,hl);if(c){let f=new V;qi.getBarycoord(hl,Er,Tr,Ar,f),s&&(c.uv=qi.getInterpolatedAttribute(s,a,l,h,f,new Nt)),r&&(c.uv1=qi.getInterpolatedAttribute(r,a,l,h,f,new Nt)),o&&(c.normal=qi.getInterpolatedAttribute(o,a,l,h,f,new V),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let g={a,b:l,c:h,normal:new V,materialIndex:0};qi.getNormal(Er,Tr,Ar,g.normal),c.face=g,c.barycoord=f}return c}var zn=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],g=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(c,3)),this.setAttribute("uv",new tn(f,2));function m(x,_,p,R,A,w,Y,O,B,H,S){let v=w/B,D=Y/H,K=w/2,Z=Y/2,nt=O/2,ut=B+1,tt=H+1,ht=0,et=0,ot=new V;for(let Ot=0;Ot<tt;Ot++){let Jt=Ot*D-Z;for(let Ae=0;Ae<ut;Ae++){let Re=Ae*v-K;ot[x]=Re*R,ot[_]=Jt*A,ot[p]=nt,h.push(ot.x,ot.y,ot.z),ot[x]=0,ot[_]=0,ot[p]=O>0?1:-1,c.push(ot.x,ot.y,ot.z),f.push(Ae/B),f.push(1-Ot/H),ht+=1}}for(let Ot=0;Ot<H;Ot++)for(let Jt=0;Jt<B;Jt++){let Ae=g+Jt+ut*Ot,Re=g+Jt+ut*(Ot+1),mt=g+(Jt+1)+ut*(Ot+1),Rt=g+(Jt+1)+ut*Ot;l.push(Ae,Re,Rt),l.push(Re,mt,Rt),et+=6}a.addGroup(u,et,S),u+=et,g+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function yu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var Mu={clone:Ns,merge:Rn},Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qr=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new V,ul=new Nt,dl=new Nt,Tn=class extends Qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,ul,dl),e.subVectors(dl,ul)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,Ss=1,Za=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let l=new Tn(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let h=new Tn(Ms,Ss,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(f,g,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},jr=class extends Wn{constructor(t,e,n,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Di});r.uniforms.tEquirect.value=e;let o=new Pt(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=ai),new Za(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Xo=new V,wu=new V,Eu=new Pe,yi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xo.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new rr,Pr=new V,or=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],f=s[6],g=s[7],u=s[8],m=s[9],x=s[10],_=s[11],p=s[12],R=s[13],A=s[14],w=s[15];if(n[0].setComponents(l-r,g-h,_-u,w-p).normalize(),n[1].setComponents(l+r,g+h,_+u,w+p).normalize(),n[2].setComponents(l+o,g+c,_+m,w+R).normalize(),n[3].setComponents(l-o,g-c,_-m,w-R).normalize(),n[4].setComponents(l-a,g-f,_-x,w-A).normalize(),e===Si)n[5].setComponents(l+a,g+f,_+x,w+A).normalize();else if(e===Xr)n[5].setComponents(a,f,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ch(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tu(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,c),a.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,h){let c=l.array,f=l.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,c);else{f.sort((u,m)=>u.start-m.start);let g=0;for(let u=1;u<f.length;u++){let m=f[g],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++g,f[g]=x)}f.length=g+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var to=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,f=t/a,g=e/l,u=[],m=[],x=[],_=[];for(let p=0;p<c;p++){let R=p*g-o;for(let A=0;A<h;A++){let w=A*f-r;m.push(w,-R,0),x.push(0,0,1),_.push(A/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let R=0;R<a;R++){let A=R+h*p,w=R+h*(p+1),Y=R+1+h*(p+1),O=R+1+h*p;u.push(A,w,O),u.push(w,Y,O)}this.setIndex(u),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Vu=`#ifdef USE_BUMPMAP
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ju=`#define PI 3.141592653589793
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
} // validated`,Ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qu=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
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
}`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_d=`uniform bool receiveShadow;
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
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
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
#endif`,Ed=`struct PhysicalMaterial {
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
}`,Td=`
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,Od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`#ifdef USE_MORPHTARGETS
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
#endif`,Gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,of=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,df=`float getShadowMask() {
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_f=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
#endif`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cf=`uniform sampler2D t2D;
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,Nf=`#define DISTANCE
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
}`,Ff=`#define DISTANCE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Vf=`#include <common>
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Gf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define MATCAP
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
}`,Yf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,$f=`#define PHONG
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
}`,Jf=`#define PHONG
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
}`,Kf=`#define STANDARD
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
}`,Qf=`#define STANDARD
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
}`,jf=`#define TOON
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
}`,tp=`#define TOON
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,op=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Au,alphahash_pars_fragment:Cu,alphamap_fragment:Ru,alphamap_pars_fragment:Iu,alphatest_fragment:Pu,alphatest_pars_fragment:Lu,aomap_fragment:Du,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:Fu,begin_vertex:Ou,beginnormal_vertex:Bu,bsdfs:zu,iridescence_fragment:ku,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:qu,color_pars_fragment:Yu,color_pars_vertex:Zu,color_vertex:$u,common:Ju,cube_uv_reflection_fragment:Ku,defaultnormal_vertex:Qu,displacementmap_pars_vertex:ju,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:od,envmap_pars_fragment:ad,envmap_pars_vertex:cd,envmap_physical_pars_fragment:vd,envmap_vertex:ld,fog_vertex:hd,fog_pars_vertex:ud,fog_fragment:dd,fog_pars_fragment:fd,gradientmap_pars_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:xd,lights_pars_begin:_d,lights_toon_fragment:yd,lights_toon_pars_fragment:Md,lights_phong_fragment:Sd,lights_phong_pars_fragment:bd,lights_physical_fragment:wd,lights_physical_pars_fragment:Ed,lights_fragment_begin:Td,lights_fragment_maps:Ad,lights_fragment_end:Cd,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Pd,logdepthbuf_vertex:Ld,map_fragment:Dd,map_pars_fragment:Ud,map_particle_fragment:Nd,map_particle_pars_fragment:Fd,metalnessmap_fragment:Od,metalnessmap_pars_fragment:Bd,morphinstance_vertex:zd,morphcolor_vertex:kd,morphnormal_vertex:Vd,morphtarget_pars_vertex:Hd,morphtarget_vertex:Gd,normal_fragment_begin:Wd,normal_fragment_maps:Xd,normal_pars_fragment:qd,normal_pars_vertex:Yd,normal_vertex:Zd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Jd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:jd,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:rf,dithering_pars_fragment:of,roughnessmap_fragment:af,roughnessmap_pars_fragment:cf,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:hf,shadowmap_vertex:uf,shadowmask_pars_fragment:df,skinbase_vertex:ff,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:xf,specularmap_pars_fragment:_f,tonemapping_fragment:vf,tonemapping_pars_fragment:yf,transmission_fragment:Mf,transmission_pars_fragment:Sf,uv_pars_fragment:bf,uv_pars_vertex:wf,uv_vertex:Ef,worldpos_vertex:Tf,background_vert:Af,background_frag:Cf,backgroundCube_vert:Rf,backgroundCube_frag:If,cube_vert:Pf,cube_frag:Lf,depth_vert:Df,depth_frag:Uf,distanceRGBA_vert:Nf,distanceRGBA_frag:Ff,equirect_vert:Of,equirect_frag:Bf,linedashed_vert:zf,linedashed_frag:kf,meshbasic_vert:Vf,meshbasic_frag:Hf,meshlambert_vert:Gf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:qf,meshnormal_vert:Yf,meshnormal_frag:Zf,meshphong_vert:$f,meshphong_frag:Jf,meshphysical_vert:Kf,meshphysical_frag:Qf,meshtoon_vert:jf,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:op},kt={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},oi={basic:{uniforms:Rn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Rn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Rn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Rn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Rn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Rn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Rn([kt.points,kt.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Rn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Rn([kt.common,kt.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Rn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Rn([kt.sprite,kt.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Rn([kt.common,kt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Rn([kt.lights,kt.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};oi.physical={uniforms:Rn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Lr={r:0,b:0,g:0},Hi=new ci,ap=new je;function cp(i,t,e,n,s,r,o){let a=new Le(0),l=r===!0?0:1,h,c,f=null,g=0,u=null;function m(R){let A=R.isScene===!0?R.background:null;return A&&A.isTexture&&(A=(R.backgroundBlurriness>0?e:t).get(A)),A}function x(R){let A=!1,w=m(R);w===null?p(a,l):w&&w.isColor&&(p(w,1),A=!0);let Y=i.xr.getEnvironmentBlendMode();Y==="additive"?n.buffers.color.setClear(0,0,0,1,o):Y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,A){let w=m(A);w&&(w.isCubeTexture||w.mapping===xo)?(c===void 0&&(c=new Pt(new zn(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Ns(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(Y,O,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Hi.copy(A.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(Hi)),c.material.toneMapped=Xe.getTransfer(w.colorSpace)!==Ke,(f!==w||g!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,g=w.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new Pt(new to(2,2),new li({name:"BackgroundMaterial",uniforms:Ns(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=Xe.getTransfer(w.colorSpace)!==Ke,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||g!==w.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,g=w.version,u=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function p(R,A){R.getRGB(Lr,ah(i)),n.buffers.color.setClear(Lr.r,Lr.g,Lr.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),l=A,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,p(a,l)},render:x,addToRenderList:_}}function lp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function a(v,D,K,Z,nt){let ut=!1,tt=f(Z,K,D);r!==tt&&(r=tt,h(r.object)),ut=u(v,Z,K,nt),ut&&m(v,Z,K,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,w(v,D,K,Z),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function h(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function f(v,D,K){let Z=K.wireframe===!0,nt=n[v.id];nt===void 0&&(nt={},n[v.id]=nt);let ut=nt[D.id];ut===void 0&&(ut={},nt[D.id]=ut);let tt=ut[Z];return tt===void 0&&(tt=g(l()),ut[Z]=tt),tt}function g(v){let D=[],K=[],Z=[];for(let nt=0;nt<e;nt++)D[nt]=0,K[nt]=0,Z[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:K,attributeDivisors:Z,object:v,attributes:{},index:null}}function u(v,D,K,Z){let nt=r.attributes,ut=D.attributes,tt=0,ht=K.getAttributes();for(let et in ht)if(ht[et].location>=0){let Ot=nt[et],Jt=ut[et];if(Jt===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(Jt=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(Jt=v.instanceColor)),Ot===void 0||Ot.attribute!==Jt||Jt&&Ot.data!==Jt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==Z}function m(v,D,K,Z){let nt={},ut=D.attributes,tt=0,ht=K.getAttributes();for(let et in ht)if(ht[et].location>=0){let Ot=ut[et];Ot===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(Ot=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(Ot=v.instanceColor));let Jt={};Jt.attribute=Ot,Ot&&Ot.data&&(Jt.data=Ot.data),nt[et]=Jt,tt++}r.attributes=nt,r.attributesNum=tt,r.index=Z}function x(){let v=r.newAttributes;for(let D=0,K=v.length;D<K;D++)v[D]=0}function _(v){p(v,0)}function p(v,D){let K=r.newAttributes,Z=r.enabledAttributes,nt=r.attributeDivisors;K[v]=1,Z[v]===0&&(i.enableVertexAttribArray(v),Z[v]=1),nt[v]!==D&&(i.vertexAttribDivisor(v,D),nt[v]=D)}function R(){let v=r.newAttributes,D=r.enabledAttributes;for(let K=0,Z=D.length;K<Z;K++)D[K]!==v[K]&&(i.disableVertexAttribArray(K),D[K]=0)}function A(v,D,K,Z,nt,ut,tt){tt===!0?i.vertexAttribIPointer(v,D,K,nt,ut):i.vertexAttribPointer(v,D,K,Z,nt,ut)}function w(v,D,K,Z){x();let nt=Z.attributes,ut=K.getAttributes(),tt=D.defaultAttributeValues;for(let ht in ut){let et=ut[ht];if(et.location>=0){let ot=nt[ht];if(ot===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),ot!==void 0){let Ot=ot.normalized,Jt=ot.itemSize,Ae=t.get(ot);if(Ae===void 0)continue;let Re=Ae.buffer,mt=Ae.type,Rt=Ae.bytesPerElement,Qt=mt===i.INT||mt===i.UNSIGNED_INT||ot.gpuType===Ac;if(ot.isInterleavedBufferAttribute){let Dt=ot.data,Xt=Dt.stride,ye=ot.offset;if(Dt.isInstancedInterleavedBuffer){for(let pe=0;pe<et.locationSize;pe++)p(et.location+pe,Dt.meshPerAttribute);v.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let pe=0;pe<et.locationSize;pe++)_(et.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let pe=0;pe<et.locationSize;pe++)A(et.location+pe,Jt/et.locationSize,mt,Ot,Xt*Rt,(ye+Jt/et.locationSize*pe)*Rt,Qt)}else{if(ot.isInstancedBufferAttribute){for(let Dt=0;Dt<et.locationSize;Dt++)p(et.location+Dt,ot.meshPerAttribute);v.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Dt=0;Dt<et.locationSize;Dt++)_(et.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let Dt=0;Dt<et.locationSize;Dt++)A(et.location+Dt,Jt/et.locationSize,mt,Ot,Jt*Rt,Jt/et.locationSize*Dt*Rt,Qt)}}else if(tt!==void 0){let Ot=tt[ht];if(Ot!==void 0)switch(Ot.length){case 2:i.vertexAttrib2fv(et.location,Ot);break;case 3:i.vertexAttrib3fv(et.location,Ot);break;case 4:i.vertexAttrib4fv(et.location,Ot);break;default:i.vertexAttrib1fv(et.location,Ot)}}}}R()}function Y(){H();for(let v in n){let D=n[v];for(let K in D){let Z=D[K];for(let nt in Z)c(Z[nt].object),delete Z[nt];delete D[K]}delete n[v]}}function O(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let K in D){let Z=D[K];for(let nt in Z)c(Z[nt].object),delete Z[nt];delete D[K]}delete n[v.id]}function B(v){for(let D in n){let K=n[D];if(K[v.id]===void 0)continue;let Z=K[v.id];for(let nt in Z)c(Z[nt].object),delete Z[nt];delete K[v.id]}}function H(){S(),o=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:S,dispose:Y,releaseStatesOfGeometry:O,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:_,disableUnusedAttributes:R}}function hp(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),e.update(c,n,f))}function a(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let u=0;for(let m=0;m<f;m++)u+=c[m];e.update(u,n,1)}function l(h,c,f,g){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<h.length;m++)o(h[m],c[m],g[m]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,c,0,g,0,f);let m=0;for(let x=0;x<f;x++)m+=c[x]*g[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==Jn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){let H=B===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Qn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Mi&&!H)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Y=m>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:Y,maxSamples:O}}function dp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yi,a=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let u=f.length!==0||g||n!==0||s;return s=g,n=f.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=c(f,g,0)},this.setState=function(f,g,u){let m=f.clippingPlanes,x=f.clipIntersection,_=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!_)r?c(null):h();else{let R=r?0:n,A=R*4,w=p.clippingState||null;l.value=w,w=c(m,g,A,u);for(let Y=0;Y!==A;++Y)w[Y]=e[Y];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=R}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,g,u,m){let x=f!==null?f.length:0,_=null;if(x!==0){if(_=l.value,m!==!0||_===null){let p=u+x*4,R=g.matrixWorldInverse;a.getNormalMatrix(R),(_===null||_.length<p)&&(_=new Float32Array(p));for(let A=0,w=u;A!==x;++A,w+=4)o.copy(f[A]).applyMatrix4(R,a),o.normal.toArray(_,w),_[w+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}function fp(i){let t=new WeakMap;function e(o,a){return a===da?o.mapping=Ps:a===fa&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===da||a===fa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new $a(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var eo=class extends Qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ws=4,fl=[.125,.215,.35,.446,.526,.582],Yi=20,qo=new eo,pl=new Le,Yo=null,Zo=0,$o=0,Jo=!1,Wi=(1+Math.sqrt(5))/2,bs=1/Wi,ml=[new V(-Wi,bs,0),new V(Wi,bs,0),new V(-bs,0,Wi),new V(bs,0,Wi),new V(0,Wi,-bs),new V(0,Wi,bs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Fs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yo,Zo,$o),this._renderer.xr.enabled=Jo,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:as,format:Jn,colorSpace:Bs,depthBuffer:!1},s=gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pp(r)),this._blurMaterial=mp(r,t,e)}return s}_compileMaterial(t){let e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,qo)}_sceneToCubeUV(t,e,n,s){let a=new Tn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,g=c.toneMapping;c.getClearColor(pl),c.toneMapping=Ui,c.autoClear=!1;let u=new Fn({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),m=new Pt(new zn,u),x=!1,_=t.background;_?_.isColor&&(u.color.copy(_),t.background=null,x=!0):(u.color.copy(pl),x=!0);for(let p=0;p<6;p++){let R=p%3;R===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):R===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let A=this._cubeSize;Dr(s,R*A,p>2?A:0,A,A),c.setRenderTarget(s),x&&c.render(m,a),c.render(t,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=g,c.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,qo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ml[(s-r-1)%ml.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Pt(this._lodPlanes[s],h),g=h.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Yi-1),x=r/m,_=isFinite(r)?1+Math.floor(c*x):Yi;_>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Yi}`);let p=[],R=0;for(let B=0;B<Yi;++B){let H=B/x,S=Math.exp(-H*H/2);p.push(S),B===0?R+=S:B<_&&(R+=2*S)}for(let B=0;B<p.length;B++)p[B]=p[B]/R;g.envMap.value=t.texture,g.samples.value=_,g.weights.value=p,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:A}=this;g.dTheta.value=m,g.mipInt.value=A-n;let w=this._sizeLods[s],Y=3*w*(s>A-ws?s-A+ws:0),O=4*(this._cubeSize-w);Dr(e,Y,O,3*w,2*w),l.setRenderTarget(e),l.render(f,qo)}};function pp(i){let t=[],e=[],n=[],s=i,r=i-ws+1+fl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ws?l=fl[o-i+ws-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,f=1+h,g=[c,c,f,c,f,f,c,c,f,f,c,f],u=6,m=6,x=3,_=2,p=1,R=new Float32Array(x*m*u),A=new Float32Array(_*m*u),w=new Float32Array(p*m*u);for(let O=0;O<u;O++){let B=O%3*2/3-1,H=O>2?0:-1,S=[B,H,0,B+2/3,H,0,B+2/3,H+1,0,B,H,0,B+2/3,H+1,0,B,H+1,0];R.set(S,x*m*O),A.set(g,_*m*O);let v=[O,O,O,O,O,O];w.set(v,p*m*O)}let Y=new bn;Y.setAttribute("position",new dn(R,x)),Y.setAttribute("uv",new dn(A,_)),Y.setAttribute("faceIndex",new dn(w,p)),t.push(Y),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gl(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mp(i,t,e){let n=new Float32Array(Yi),s=new V(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function xl(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function _l(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function gp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===da||l===fa,c=l===Ps||l===Ls;if(h||c){let f=t.get(a),g=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new Fs(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return h&&u&&u.height>0||c&&u&&s(u)?(e===null&&(e=new Fs(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _p(i,t,e,n){let s={},r=new WeakMap;function o(f){let g=f.target;g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);for(let m in g.morphAttributes){let x=g.morphAttributes[m];for(let _=0,p=x.length;_<p;_++)t.remove(x[_])}g.removeEventListener("dispose",o),delete s[g.id];let u=r.get(g);u&&(t.remove(u),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(f,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function l(f){let g=f.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let x=u[m];for(let _=0,p=x.length;_<p;_++)t.update(x[_],i.ARRAY_BUFFER)}}function h(f){let g=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let R=u.array;x=u.version;for(let A=0,w=R.length;A<w;A+=3){let Y=R[A+0],O=R[A+1],B=R[A+2];g.push(Y,O,O,B,B,Y)}}else if(m!==void 0){let R=m.array;x=m.version;for(let A=0,w=R.length/3-1;A<w;A+=3){let Y=A+0,O=A+1,B=A+2;g.push(Y,O,O,B,B,Y)}}else return;let _=new(rh(g)?Kr:Jr)(g,1);_.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,_)}function c(f){let g=r.get(f);if(g){let u=f.index;u!==null&&g.version<u.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function vp(i,t,e){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function l(g,u){i.drawElements(n,u,r,g*o),e.update(u,n,1)}function h(g,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,g*o,m),e.update(u,n,m))}function c(g,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,m);let _=0;for(let p=0;p<m;p++)_+=u[p];e.update(_,n,1)}function f(g,u,m,x){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<g.length;p++)h(g[p]/o,u[p],x[p]);else{_.multiDrawElementsInstancedWEBGL(n,u,0,r,g,0,x,0,m);let p=0;for(let R=0;R<m;R++)p+=u[R]*x[R];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function yp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mp(i,t,e){let n=new WeakMap,s=new Qe;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,g=n.get(a);if(g===void 0||g.count!==f){let S=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",S)};g!==void 0&&g.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],A=0;u===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let w=a.attributes.position.count*A,Y=1;w>t.maxTextureSize&&(Y=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let O=new Float32Array(w*Y*4*f),B=new Zr(O,w,Y,f);B.type=Mi,B.needsUpdate=!0;let H=A*4;for(let v=0;v<f;v++){let D=_[v],K=p[v],Z=R[v],nt=w*Y*4*v;for(let ut=0;ut<D.count;ut++){let tt=ut*H;u===!0&&(s.fromBufferAttribute(D,ut),O[nt+tt+0]=s.x,O[nt+tt+1]=s.y,O[nt+tt+2]=s.z,O[nt+tt+3]=0),m===!0&&(s.fromBufferAttribute(K,ut),O[nt+tt+4]=s.x,O[nt+tt+5]=s.y,O[nt+tt+6]=s.z,O[nt+tt+7]=0),x===!0&&(s.fromBufferAttribute(Z,ut),O[nt+tt+8]=s.x,O[nt+tt+9]=s.y,O[nt+tt+10]=s.z,O[nt+tt+11]=Z.itemSize===4?s.w:1)}}g={count:f,texture:B,size:new Nt(w,Y)},n.set(a,g),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<h.length;x++)u+=h[x];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function Sp(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,f=t.get(l,c);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var no=class extends Wn{constructor(t,e,n,s,r,o,a,l,h,c=As){if(c!==As&&c!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===As&&(n=Ji),n===void 0&&c===Us&&(n=Ds),super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Kn,this.minFilter=l!==void 0?l:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lh=new Wn,vl=new no(1,1),hh=new Zr,uh=new qa,dh=new jr,yl=[],Ml=[],Sl=new Float32Array(16),bl=new Float32Array(9),wl=new Float32Array(4);function ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yl[s];if(r===void 0&&(r=new Float32Array(s),yl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Ml[t];e===void 0&&(e=new Int32Array(t),Ml[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;wl.set(n),i.uniformMatrix2fv(this.addr,!1,wl),mn(e,n)}}function Cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;bl.set(n),i.uniformMatrix3fv(this.addr,!1,bl),mn(e,n)}}function Rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Sl.set(n),i.uniformMatrix4fv(this.addr,!1,Sl),mn(e,n)}}function Ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function Up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vl.compareFunction=sh,r=vl):r=lh,e.setTexture2D(t||r,s)}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uh,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dh,s)}function Vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hh,s)}function Hp(i){switch(i){case 5126:return bp;case 35664:return wp;case 35665:return Ep;case 35666:return Tp;case 35674:return Ap;case 35675:return Cp;case 35676:return Rp;case 5124:case 35670:return Ip;case 35667:case 35671:return Pp;case 35668:case 35672:return Lp;case 35669:case 35673:return Dp;case 5125:return Up;case 36294:return Np;case 36295:return Fp;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Gp(i,t){i.uniform1fv(this.addr,t)}function Wp(i,t){let e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Xp(i,t){let e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function qp(i,t){let e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Yp(i,t){let e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zp(i,t){let e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $p(i,t){let e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jp(i,t){i.uniform1iv(this.addr,t)}function Kp(i,t){i.uniform2iv(this.addr,t)}function Qp(i,t){i.uniform3iv(this.addr,t)}function jp(i,t){i.uniform4iv(this.addr,t)}function t0(i,t){i.uniform1uiv(this.addr,t)}function e0(i,t){i.uniform2uiv(this.addr,t)}function n0(i,t){i.uniform3uiv(this.addr,t)}function i0(i,t){i.uniform4uiv(this.addr,t)}function s0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lh,r[o])}function r0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uh,r[o])}function o0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dh,r[o])}function a0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hh,r[o])}function c0(i){switch(i){case 5126:return Gp;case 35664:return Wp;case 35665:return Xp;case 35666:return qp;case 35674:return Yp;case 35675:return Zp;case 35676:return $p;case 5124:case 35670:return Jp;case 35667:case 35671:return Kp;case 35668:case 35672:return Qp;case 35669:case 35673:return jp;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}var Ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hp(e.type)}},Ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c0(e.type)}},Qa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ko=/(\w+)(\])?(\[|\.)?/g;function El(i,t){i.seq.push(t),i.map[t.id]=t}function l0(i,t,e){let n=i.name,s=n.length;for(Ko.lastIndex=0;;){let r=Ko.exec(n),o=Ko.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){El(e,h===void 0?new Ja(a,i,t):new Ka(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Qa(a),El(e,f)),e=f}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);l0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var h0=37297,u0=0;function d0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Al=new Pe;function f0(i){Xe._getMatrix(Al,Xe.workingColorSpace,i);let t=`mat3( ${Al.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+d0(i.getShaderSource(t),o)}else return s}function p0(i,t){let e=f0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m0(i,t){let e;switch(t){case kh:e="Linear";break;case Vh:e="Reinhard";break;case Hh:e="Cineon";break;case Tc:e="ACESFilmic";break;case Wh:e="AgX";break;case Xh:e="Neutral";break;case Gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ur=new V;function g0(){Xe.getLuminanceCoefficients(Ur);let i=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function _0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function Rl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Il(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(i){return i.replace(y0,S0)}var M0=new Map;function S0(i,t){let e=Fe[t];if(e===void 0){let n=M0.get(t);if(n!==void 0)e=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ja(e)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pl(i){return i.replace(b0,w0)}function w0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ll(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function E0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function T0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ls:t="ENVMAP_TYPE_CUBE";break;case xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ls&&(t="ENVMAP_MODE_REFRACTION"),t}function C0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xl:t="ENVMAP_BLENDING_MULTIPLY";break;case Bh:t="ENVMAP_BLENDING_MIX";break;case zh:t="ENVMAP_BLENDING_ADD";break}return t}function R0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=E0(e),h=T0(e),c=A0(e),f=C0(e),g=R0(e),u=x0(e),m=_0(r),x=s.createProgram(),_,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),p.length>0&&(p+=`
`)):(_=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Fe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?m0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,p0("linearToOutputTexel",e.outputColorSpace),g0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=ja(o),o=Rl(o,e),o=Il(o,e),a=ja(a),a=Rl(a,e),a=Il(a,e),o=Pl(o),a=Pl(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=R+_+o,w=R+p+a,Y=Tl(s,s.VERTEX_SHADER,A),O=Tl(s,s.FRAGMENT_SHADER,w);s.attachShader(x,Y),s.attachShader(x,O),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function B(D){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(x).trim(),Z=s.getShaderInfoLog(Y).trim(),nt=s.getShaderInfoLog(O).trim(),ut=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ut=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,Y,O);else{let ht=Cl(s,Y,"vertex"),et=Cl(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+ht+`
`+et)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||nt==="")&&(tt=!1);tt&&(D.diagnostics={runnable:ut,programLog:K,vertexShader:{log:Z,prefix:_},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(Y),s.deleteShader(O),H=new Rs(s,x),S=v0(s,x)}let H;this.getUniforms=function(){return H===void 0&&B(this),H};let S;this.getAttributes=function(){return S===void 0&&B(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,h0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=Y,this.fragmentShader=O,this}var P0=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ec(t),e.set(t,n)),n}},ec=class{constructor(t){this.id=P0++,this.code=t,this.usedTimes=0}};function L0(i,t,e,n,s,r,o){let a=new $r,l=new tc,h=new Set,c=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function _(S,v,D,K,Z){let nt=K.fog,ut=Z.geometry,tt=S.isMeshStandardMaterial?K.environment:null,ht=(S.isMeshStandardMaterial?e:t).get(S.envMap||tt),et=ht&&ht.mapping===xo?ht.image.height:null,ot=m[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let Ot=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Jt=Ot!==void 0?Ot.length:0,Ae=0;ut.morphAttributes.position!==void 0&&(Ae=1),ut.morphAttributes.normal!==void 0&&(Ae=2),ut.morphAttributes.color!==void 0&&(Ae=3);let Re,mt,Rt,Qt;if(ot){let De=oi[ot];Re=De.vertexShader,mt=De.fragmentShader}else Re=S.vertexShader,mt=S.fragmentShader,l.update(S),Rt=l.getVertexShaderID(S),Qt=l.getFragmentShaderID(S);let Dt=i.getRenderTarget(),Xt=i.state.buffers.depth.getReversed(),ye=Z.isInstancedMesh===!0,pe=Z.isBatchedMesh===!0,ze=!!S.map,xt=!!S.matcap,wt=!!ht,N=!!S.aoMap,ce=!!S.lightMap,bt=!!S.bumpMap,Zt=!!S.normalMap,At=!!S.displacementMap,fe=!!S.emissiveMap,qt=!!S.metalnessMap,C=!!S.roughnessMap,y=S.anisotropy>0,J=S.clearcoat>0,dt=S.dispersion>0,yt=S.iridescence>0,lt=S.sheen>0,ie=S.transmission>0,Bt=y&&!!S.anisotropyMap,$t=J&&!!S.clearcoatMap,Oe=J&&!!S.clearcoatNormalMap,Et=J&&!!S.clearcoatRoughnessMap,jt=yt&&!!S.iridescenceMap,me=yt&&!!S.iridescenceThicknessMap,Wt=lt&&!!S.sheenColorMap,ft=lt&&!!S.sheenRoughnessMap,Ut=!!S.specularMap,Ie=!!S.specularColorMap,te=!!S.specularIntensityMap,G=ie&&!!S.transmissionMap,zt=ie&&!!S.thicknessMap,at=!!S.gradientMap,_t=!!S.alphaMap,Vt=S.alphaTest>0,Ht=!!S.alphaHash,Ce=!!S.extensions,$e=Ui;S.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&($e=i.toneMapping);let ln={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:Re,fragmentShader:mt,defines:S.defines,customVertexShaderID:Rt,customFragmentShaderID:Qt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:pe,batchingColor:pe&&Z._colorsTexture!==null,instancing:ye,instancingColor:ye&&Z.instanceColor!==null,instancingMorph:ye&&Z.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Bs,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:xt,envMap:wt,envMapMode:wt&&ht.mapping,envMapCubeUVHeight:et,aoMap:N,lightMap:ce,bumpMap:bt,normalMap:Zt,displacementMap:g&&At,emissiveMap:fe,normalMapObjectSpace:Zt&&S.normalMapType===$h,normalMapTangentSpace:Zt&&S.normalMapType===ih,metalnessMap:qt,roughnessMap:C,anisotropy:y,anisotropyMap:Bt,clearcoat:J,clearcoatMap:$t,clearcoatNormalMap:Oe,clearcoatRoughnessMap:Et,dispersion:dt,iridescence:yt,iridescenceMap:jt,iridescenceThicknessMap:me,sheen:lt,sheenColorMap:Wt,sheenRoughnessMap:ft,specularMap:Ut,specularColorMap:Ie,specularIntensityMap:te,transmission:ie,transmissionMap:G,thicknessMap:zt,gradientMap:at,opaque:S.transparent===!1&&S.blending===Ts&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:Vt,alphaHash:Ht,combine:S.combine,mapUv:ze&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:ce&&x(S.lightMap.channel),bumpMapUv:bt&&x(S.bumpMap.channel),normalMapUv:Zt&&x(S.normalMap.channel),displacementMapUv:At&&x(S.displacementMap.channel),emissiveMapUv:fe&&x(S.emissiveMap.channel),metalnessMapUv:qt&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:Bt&&x(S.anisotropyMap.channel),clearcoatMapUv:$t&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(S.sheenRoughnessMap.channel),specularMapUv:Ut&&x(S.specularMap.channel),specularColorMapUv:Ie&&x(S.specularColorMap.channel),specularIntensityMapUv:te&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:zt&&x(S.thicknessMap.channel),alphaMapUv:_t&&x(S.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Zt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!ut.attributes.uv&&(ze||_t),fog:!!nt,useFog:S.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Xt,skinning:Z.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:Ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===Ke,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===Ke,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Sn,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ln.vertexUv1s=h.has(1),ln.vertexUv2s=h.has(2),ln.vertexUv3s=h.has(3),h.clear(),ln}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)v.push(D),v.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(R(v,S),A(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function R(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function A(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function w(S){let v=m[S.type],D;if(v){let K=oi[v];D=Mu.clone(K.uniforms)}else D=S.uniforms;return D}function Y(S,v){let D;for(let K=0,Z=c.length;K<Z;K++){let nt=c[K];if(nt.cacheKey===v){D=nt,++D.usedTimes;break}}return D===void 0&&(D=new I0(i,v,S,r),c.push(D)),D}function O(S){if(--S.usedTimes===0){let v=c.indexOf(S);c[v]=c[c.length-1],c.pop(),S.destroy()}}function B(S){l.remove(S)}function H(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:w,acquireProgram:Y,releaseProgram:O,releaseShaderCache:B,programs:c,dispose:H}}function D0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ul(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,g,u,m,x,_){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:g,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:_},i[t]=p):(p.id=f.id,p.object=f,p.geometry=g,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=_),t++,p}function a(f,g,u,m,x,_){let p=o(f,g,u,m,x,_);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,g,u,m,x,_){let p=o(f,g,u,m,x,_);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function h(f,g){e.length>1&&e.sort(f||U0),n.length>1&&n.sort(g||Dl),s.length>1&&s.sort(g||Dl)}function c(){for(let f=t,g=i.length;f<g;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function N0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ul,i.set(n,[o])):s>=r.length?(o=new Ul,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function F0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Le};break;case"SpotLight":e={position:new V,direction:new V,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":e={color:new Le,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function O0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var B0=0;function z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k0(i){let t=new F0,e=O0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new V);let s=new V,r=new je,o=new je;function a(h){let c=0,f=0,g=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,x=0,_=0,p=0,R=0,A=0,w=0,Y=0,O=0,B=0;h.sort(z0);for(let S=0,v=h.length;S<v;S++){let D=h[S],K=D.color,Z=D.intensity,nt=D.distance,ut=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=K.r*Z,f+=K.g*Z,g+=K.b*Z;else if(D.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(D.sh.coefficients[tt],Z);B++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ht=D.shadow,et=e.get(D);et.shadowIntensity=ht.intensity,et.shadowBias=ht.bias,et.shadowNormalBias=ht.normalBias,et.shadowRadius=ht.radius,et.shadowMapSize=ht.mapSize,n.directionalShadow[u]=et,n.directionalShadowMap[u]=ut,n.directionalShadowMatrix[u]=D.shadow.matrix,R++}n.directional[u]=tt,u++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(K).multiplyScalar(Z),tt.distance=nt,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,n.spot[x]=tt;let ht=D.shadow;if(D.map&&(n.spotLightMap[Y]=D.map,Y++,ht.updateMatrices(D),D.castShadow&&O++),n.spotLightMatrix[x]=ht.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=ht.intensity,et.shadowBias=ht.bias,et.shadowNormalBias=ht.normalBias,et.shadowRadius=ht.radius,et.shadowMapSize=ht.mapSize,n.spotShadow[x]=et,n.spotShadowMap[x]=ut,w++}x++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(K).multiplyScalar(Z),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=tt,_++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let ht=D.shadow,et=e.get(D);et.shadowIntensity=ht.intensity,et.shadowBias=ht.bias,et.shadowNormalBias=ht.normalBias,et.shadowRadius=ht.radius,et.shadowMapSize=ht.mapSize,et.shadowCameraNear=ht.camera.near,et.shadowCameraFar=ht.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=ut,n.pointShadowMatrix[m]=D.shadow.matrix,A++}n.point[m]=tt,m++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(Z),tt.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[p]=tt,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=g;let H=n.hash;(H.directionalLength!==u||H.pointLength!==m||H.spotLength!==x||H.rectAreaLength!==_||H.hemiLength!==p||H.numDirectionalShadows!==R||H.numPointShadows!==A||H.numSpotShadows!==w||H.numSpotMaps!==Y||H.numLightProbes!==B)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=_,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=w+Y-O,n.spotLightMap.length=Y,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=B,H.directionalLength=u,H.pointLength=m,H.spotLength=x,H.rectAreaLength=_,H.hemiLength=p,H.numDirectionalShadows=R,H.numPointShadows=A,H.numSpotShadows=w,H.numSpotMaps=Y,H.numLightProbes=B,n.version=B0++)}function l(h,c){let f=0,g=0,u=0,m=0,x=0,_=c.matrixWorldInverse;for(let p=0,R=h.length;p<R;p++){let A=h[p];if(A.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),f++}else if(A.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),u++}else if(A.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(A.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(A.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(_),g++}else if(A.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:n}}function Nl(i){let t=new k0(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nl(i),t.set(s,[a])):r>=o.length?(a=new Nl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var nc=class extends Qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G0=`uniform sampler2D shadow_pass;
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
}`;function W0(i,t,e){let n=new or,s=new Nt,r=new Nt,o=new Qe,a=new nc({depthPacking:Zh}),l=new ic,h={},c=e.maxTextureSize,f={[Ni]:An,[An]:Ni,[Sn]:Sn},g=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:H0,fragmentShader:G0}),u=g.clone();u.defines.HORIZONTAL_PASS=1;let m=new bn;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(m,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let p=this.type;this.render=function(O,B,H){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||O.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Di),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let Z=p!==vi&&this.type===vi,nt=p===vi&&this.type!==vi;for(let ut=0,tt=O.length;ut<tt;ut++){let ht=O[ut],et=ht.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let ot=et.getFrameExtents();if(s.multiply(ot),r.copy(et.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ot.x),s.x=r.x*ot.x,et.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ot.y),s.y=r.y*ot.y,et.mapSize.y=r.y)),et.map===null||Z===!0||nt===!0){let Jt=this.type!==vi?{minFilter:Kn,magFilter:Kn}:{};et.map!==null&&et.map.dispose(),et.map=new jn(s.x,s.y,Jt),et.map.texture.name=ht.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();let Ot=et.getViewportCount();for(let Jt=0;Jt<Ot;Jt++){let Ae=et.getViewport(Jt);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),K.viewport(o),et.updateMatrices(ht,Jt),n=et.getFrustum(),w(B,H,et.camera,ht,this.type)}et.isPointLightShadow!==!0&&this.type===vi&&R(et,H),et.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(S,v,D)};function R(O,B){let H=t.update(x);g.defines.VSM_SAMPLES!==O.blurSamples&&(g.defines.VSM_SAMPLES=O.blurSamples,u.defines.VSM_SAMPLES=O.blurSamples,g.needsUpdate=!0,u.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new jn(s.x,s.y)),g.uniforms.shadow_pass.value=O.map.texture,g.uniforms.resolution.value=O.mapSize,g.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(B,null,H,g,x,null),u.uniforms.shadow_pass.value=O.mapPass.texture,u.uniforms.resolution.value=O.mapSize,u.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(B,null,H,u,x,null)}function A(O,B,H,S){let v=null,D=H.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(D!==void 0)v=D;else if(v=H.isPointLight===!0?l:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let K=v.uuid,Z=B.uuid,nt=h[K];nt===void 0&&(nt={},h[K]=nt);let ut=nt[Z];ut===void 0&&(ut=v.clone(),nt[Z]=ut,B.addEventListener("dispose",Y)),v=ut}if(v.visible=B.visible,v.wireframe=B.wireframe,S===vi?v.side=B.shadowSide!==null?B.shadowSide:B.side:v.side=B.shadowSide!==null?B.shadowSide:f[B.side],v.alphaMap=B.alphaMap,v.alphaTest=B.alphaTest,v.map=B.map,v.clipShadows=B.clipShadows,v.clippingPlanes=B.clippingPlanes,v.clipIntersection=B.clipIntersection,v.displacementMap=B.displacementMap,v.displacementScale=B.displacementScale,v.displacementBias=B.displacementBias,v.wireframeLinewidth=B.wireframeLinewidth,v.linewidth=B.linewidth,H.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let K=i.properties.get(v);K.light=H}return v}function w(O,B,H,S,v){if(O.visible===!1)return;if(O.layers.test(B.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&v===vi)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,O.matrixWorld);let Z=t.update(O),nt=O.material;if(Array.isArray(nt)){let ut=Z.groups;for(let tt=0,ht=ut.length;tt<ht;tt++){let et=ut[tt],ot=nt[et.materialIndex];if(ot&&ot.visible){let Ot=A(O,ot,S,v);O.onBeforeShadow(i,O,B,H,Z,Ot,et),i.renderBufferDirect(H,null,Z,Ot,O,et),O.onAfterShadow(i,O,B,H,Z,Ot,et)}}}else if(nt.visible){let ut=A(O,nt,S,v);O.onBeforeShadow(i,O,B,H,Z,ut,null),i.renderBufferDirect(H,null,Z,ut,O,null),O.onAfterShadow(i,O,B,H,Z,ut,null)}}let K=O.children;for(let Z=0,nt=K.length;Z<nt;Z++)w(K[Z],B,H,S,v)}function Y(O){O.target.removeEventListener("dispose",Y);for(let H in h){let S=h[H],v=O.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var X0={[ra]:oa,[aa]:ha,[ca]:ua,[Is]:la,[oa]:ra,[ha]:aa,[ua]:ca,[la]:Is};function q0(i,t){function e(){let G=!1,zt=new Qe,at=null,_t=new Qe(0,0,0,0);return{setMask:function(Vt){at!==Vt&&!G&&(i.colorMask(Vt,Vt,Vt,Vt),at=Vt)},setLocked:function(Vt){G=Vt},setClear:function(Vt,Ht,Ce,$e,ln){ln===!0&&(Vt*=$e,Ht*=$e,Ce*=$e),zt.set(Vt,Ht,Ce,$e),_t.equals(zt)===!1&&(i.clearColor(Vt,Ht,Ce,$e),_t.copy(zt))},reset:function(){G=!1,at=null,_t.set(-1,0,0,0)}}}function n(){let G=!1,zt=!1,at=null,_t=null,Vt=null;return{setReversed:function(Ht){if(zt!==Ht){let Ce=t.get("EXT_clip_control");zt?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);let $e=Vt;Vt=null,this.setClear($e)}zt=Ht},getReversed:function(){return zt},setTest:function(Ht){Ht?Dt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Ht){at!==Ht&&!G&&(i.depthMask(Ht),at=Ht)},setFunc:function(Ht){if(zt&&(Ht=X0[Ht]),_t!==Ht){switch(Ht){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ht}},setLocked:function(Ht){G=Ht},setClear:function(Ht){Vt!==Ht&&(zt&&(Ht=1-Ht),i.clearDepth(Ht),Vt=Ht)},reset:function(){G=!1,at=null,_t=null,Vt=null,zt=!1}}}function s(){let G=!1,zt=null,at=null,_t=null,Vt=null,Ht=null,Ce=null,$e=null,ln=null;return{setTest:function(De){G||(De?Dt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(De){zt!==De&&!G&&(i.stencilMask(De),zt=De)},setFunc:function(De,vn,Ln){(at!==De||_t!==vn||Vt!==Ln)&&(i.stencilFunc(De,vn,Ln),at=De,_t=vn,Vt=Ln)},setOp:function(De,vn,Ln){(Ht!==De||Ce!==vn||$e!==Ln)&&(i.stencilOp(De,vn,Ln),Ht=De,Ce=vn,$e=Ln)},setLocked:function(De){G=De},setClear:function(De){ln!==De&&(i.clearStencil(De),ln=De)},reset:function(){G=!1,zt=null,at=null,_t=null,Vt=null,Ht=null,Ce=null,$e=null,ln=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,c={},f={},g=new WeakMap,u=[],m=null,x=!1,_=null,p=null,R=null,A=null,w=null,Y=null,O=null,B=new Le(0,0,0),H=0,S=!1,v=null,D=null,K=null,Z=null,nt=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,ht=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(et)[1]),tt=ht>=1):et.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),tt=ht>=2);let ot=null,Ot={},Jt=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Re=new Qe().fromArray(Jt),mt=new Qe().fromArray(Ae);function Rt(G,zt,at,_t){let Vt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(G,Ht),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<at;Ce++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(zt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(zt+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return Ht}let Qt={};Qt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Qt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Qt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(Is),bt(!1),Zt(Oc),Dt(i.CULL_FACE),N(Di);function Dt(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function Xt(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function ye(G,zt){return f[G]!==zt?(i.bindFramebuffer(G,zt),f[G]=zt,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=zt),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=zt),!0):!1}function pe(G,zt){let at=u,_t=!1;if(G){at=g.get(zt),at===void 0&&(at=[],g.set(zt,at));let Vt=G.textures;if(at.length!==Vt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,Ce=Vt.length;Ht<Ce;Ht++)at[Ht]=i.COLOR_ATTACHMENT0+Ht;at.length=Vt.length,_t=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,_t=!0);_t&&i.drawBuffers(at)}function ze(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let xt={[Xi]:i.FUNC_ADD,[Mh]:i.FUNC_SUBTRACT,[Sh]:i.FUNC_REVERSE_SUBTRACT};xt[bh]=i.MIN,xt[wh]=i.MAX;let wt={[Eh]:i.ZERO,[Th]:i.ONE,[Ah]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Ph]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[Uh]:i.CONSTANT_COLOR,[Nh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Oh]:i.ONE_MINUS_CONSTANT_ALPHA};function N(G,zt,at,_t,Vt,Ht,Ce,$e,ln,De){if(G===Di){x===!0&&(Xt(i.BLEND),x=!1);return}if(x===!1&&(Dt(i.BLEND),x=!0),G!==yh){if(G!==_||De!==S){if((p!==Xi||w!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,w=Xi),De)switch(G){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}R=null,A=null,Y=null,O=null,B.set(0,0,0),H=0,_=G,S=De}return}Vt=Vt||zt,Ht=Ht||at,Ce=Ce||_t,(zt!==p||Vt!==w)&&(i.blendEquationSeparate(xt[zt],xt[Vt]),p=zt,w=Vt),(at!==R||_t!==A||Ht!==Y||Ce!==O)&&(i.blendFuncSeparate(wt[at],wt[_t],wt[Ht],wt[Ce]),R=at,A=_t,Y=Ht,O=Ce),($e.equals(B)===!1||ln!==H)&&(i.blendColor($e.r,$e.g,$e.b,ln),B.copy($e),H=ln),_=G,S=!1}function ce(G,zt){G.side===Sn?Xt(i.CULL_FACE):Dt(i.CULL_FACE);let at=G.side===An;zt&&(at=!at),bt(at),G.blending===Ts&&G.transparent===!1?N(Di):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let _t=G.stencilWrite;a.setTest(_t),_t&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(G){v!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),v=G)}function Zt(G){G!==_h?(Dt(i.CULL_FACE),G!==D&&(G===Oc?i.cullFace(i.BACK):G===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),D=G}function At(G){G!==K&&(tt&&i.lineWidth(G),K=G)}function fe(G,zt,at){G?(Dt(i.POLYGON_OFFSET_FILL),(Z!==zt||nt!==at)&&(i.polygonOffset(zt,at),Z=zt,nt=at)):Xt(i.POLYGON_OFFSET_FILL)}function qt(G){G?Dt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+ut-1),ot!==G&&(i.activeTexture(G),ot=G)}function y(G,zt,at){at===void 0&&(ot===null?at=i.TEXTURE0+ut-1:at=ot);let _t=Ot[at];_t===void 0&&(_t={type:void 0,texture:void 0},Ot[at]=_t),(_t.type!==G||_t.texture!==zt)&&(ot!==at&&(i.activeTexture(at),ot=at),i.bindTexture(G,zt||Qt[G]),_t.type=G,_t.texture=zt)}function J(){let G=Ot[ot];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function dt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function jt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(G){Re.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Re.copy(G))}function ft(G){mt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),mt.copy(G))}function Ut(G,zt){let at=h.get(zt);at===void 0&&(at=new WeakMap,h.set(zt,at));let _t=at.get(G);_t===void 0&&(_t=i.getUniformBlockIndex(zt,G.name),at.set(G,_t))}function Ie(G,zt){let _t=h.get(zt).get(G);l.get(zt)!==_t&&(i.uniformBlockBinding(zt,_t,G.__bindingPointIndex),l.set(zt,_t))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ot=null,Ot={},f={},g=new WeakMap,u=[],m=null,x=!1,_=null,p=null,R=null,A=null,w=null,Y=null,O=null,B=new Le(0,0,0),H=0,S=!1,v=null,D=null,K=null,Z=null,nt=null,Re.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Dt,disable:Xt,bindFramebuffer:ye,drawBuffers:pe,useProgram:ze,setBlending:N,setMaterial:ce,setFlipSided:bt,setCullFace:Zt,setLineWidth:At,setPolygonOffset:fe,setScissorTest:qt,activeTexture:C,bindTexture:y,unbindTexture:J,compressedTexImage2D:dt,compressedTexImage3D:yt,texImage2D:jt,texImage3D:me,updateUBOMapping:Ut,uniformBlockBinding:Ie,texStorage2D:Oe,texStorage3D:Et,texSubImage2D:lt,texSubImage3D:ie,compressedTexSubImage2D:Bt,compressedTexSubImage3D:$t,scissor:Wt,viewport:ft,reset:te}}function Fl(i,t,e,n){let s=Y0(n);switch(e){case Jl:return i*t;case Ql:return i*t;case jl:return i*t*2;case th:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case Pc:return i*t*2/s.components*s.byteLength;case Kl:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case Lc:return i*t*4/s.components*s.byteLength;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(t,8)/2;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gr:case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y0(i){switch(i){case Qn:case Yl:return{byteLength:1,components:1};case sr:case Zl:case as:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case Ji:case Ac:case Mi:return{byteLength:4,components:1};case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Z0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Nt,c=new WeakMap,f,g=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return u?new OffscreenCanvas(C,y):qr("canvas")}function x(C,y,J){let dt=1,yt=qt(C);if((yt.width>J||yt.height>J)&&(dt=J/Math.max(yt.width,yt.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(dt*yt.width),ie=Math.floor(dt*yt.height);f===void 0&&(f=m(lt,ie));let Bt=y?m(lt,ie):f;return Bt.width=lt,Bt.height=ie,Bt.getContext("2d").drawImage(C,0,0,lt,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+lt+"x"+ie+")."),Bt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),C;return C}function _(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,y,J,dt,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt=y;if(y===i.RED&&(J===i.FLOAT&&(lt=i.R32F),J===i.HALF_FLOAT&&(lt=i.R16F),J===i.UNSIGNED_BYTE&&(lt=i.R8)),y===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.R8UI),J===i.UNSIGNED_SHORT&&(lt=i.R16UI),J===i.UNSIGNED_INT&&(lt=i.R32UI),J===i.BYTE&&(lt=i.R8I),J===i.SHORT&&(lt=i.R16I),J===i.INT&&(lt=i.R32I)),y===i.RG&&(J===i.FLOAT&&(lt=i.RG32F),J===i.HALF_FLOAT&&(lt=i.RG16F),J===i.UNSIGNED_BYTE&&(lt=i.RG8)),y===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RG8UI),J===i.UNSIGNED_SHORT&&(lt=i.RG16UI),J===i.UNSIGNED_INT&&(lt=i.RG32UI),J===i.BYTE&&(lt=i.RG8I),J===i.SHORT&&(lt=i.RG16I),J===i.INT&&(lt=i.RG32I)),y===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),J===i.UNSIGNED_INT&&(lt=i.RGB32UI),J===i.BYTE&&(lt=i.RGB8I),J===i.SHORT&&(lt=i.RGB16I),J===i.INT&&(lt=i.RGB32I)),y===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),J===i.UNSIGNED_INT&&(lt=i.RGBA32UI),J===i.BYTE&&(lt=i.RGBA8I),J===i.SHORT&&(lt=i.RGBA16I),J===i.INT&&(lt=i.RGBA32I)),y===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),y===i.RGBA){let ie=yt?_o:Xe.getTransfer(dt);J===i.FLOAT&&(lt=i.RGBA32F),J===i.HALF_FLOAT&&(lt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(lt=ie===Ke?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function w(C,y){let J;return C?y===null||y===Ji||y===Ds?J=i.DEPTH24_STENCIL8:y===Mi?J=i.DEPTH32F_STENCIL8:y===sr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ji||y===Ds?J=i.DEPTH_COMPONENT24:y===Mi?J=i.DEPTH_COMPONENT32F:y===sr&&(J=i.DEPTH_COMPONENT16),J}function Y(C,y){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Kn&&C.minFilter!==ai?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function O(C){let y=C.target;y.removeEventListener("dispose",O),H(y),y.isVideoTexture&&c.delete(y)}function B(C){let y=C.target;y.removeEventListener("dispose",B),v(y)}function H(C){let y=n.get(C);if(y.__webglInit===void 0)return;let J=C.source,dt=g.get(J);if(dt){let yt=dt[y.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&S(C),Object.keys(dt).length===0&&g.delete(J)}n.remove(C)}function S(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let J=C.source,dt=g.get(J);delete dt[y.__cacheKey],o.memory.textures--}function v(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(y.__webglFramebuffer[dt]))for(let yt=0;yt<y.__webglFramebuffer[dt].length;yt++)i.deleteFramebuffer(y.__webglFramebuffer[dt][yt]);else i.deleteFramebuffer(y.__webglFramebuffer[dt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[dt])}else{if(Array.isArray(y.__webglFramebuffer))for(let dt=0;dt<y.__webglFramebuffer.length;dt++)i.deleteFramebuffer(y.__webglFramebuffer[dt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let dt=0;dt<y.__webglColorRenderbuffer.length;dt++)y.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[dt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let J=C.textures;for(let dt=0,yt=J.length;dt<yt;dt++){let lt=n.get(J[dt]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(J[dt])}n.remove(C)}let D=0;function K(){D=0}function Z(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function nt(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function ut(C,y){let J=n.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){let dt=C.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(J,C,y);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+y)}function tt(C,y){let J=n.get(C);if(C.version>0&&J.__version!==C.version){mt(J,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+y)}function ht(C,y){let J=n.get(C);if(C.version>0&&J.__version!==C.version){mt(J,C,y);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+y)}function et(C,y){let J=n.get(C);if(C.version>0&&J.__version!==C.version){Rt(J,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+y)}let ot={[pa]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},Ot={[Kn]:i.NEAREST,[qh]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Jt={[Jh]:i.NEVER,[nu]:i.ALWAYS,[Kh]:i.LESS,[sh]:i.LEQUAL,[Qh]:i.EQUAL,[eu]:i.GEQUAL,[jh]:i.GREATER,[tu]:i.NOTEQUAL};function Ae(C,y){if(y.type===Mi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ai||y.magFilter===So||y.magFilter===pr||y.magFilter===$i||y.minFilter===ai||y.minFilter===So||y.minFilter===pr||y.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ot[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ot[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Jt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Kn||y.minFilter!==pr&&y.minFilter!==$i||y.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Re(C,y){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",O));let dt=y.source,yt=g.get(dt);yt===void 0&&(yt={},g.set(dt,yt));let lt=nt(y);if(lt!==C.__cacheKey){yt[lt]===void 0&&(yt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),yt[lt].usedTimes++;let ie=yt[C.__cacheKey];ie!==void 0&&(yt[C.__cacheKey].usedTimes--,ie.usedTimes===0&&S(y)),C.__cacheKey=lt,C.__webglTexture=yt[lt].texture}return J}function mt(C,y,J){let dt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(dt=i.TEXTURE_3D);let yt=Re(C,y),lt=y.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+J);let ie=n.get(lt);if(lt.version!==ie.__version||yt===!0){e.activeTexture(i.TEXTURE0+J);let Bt=Xe.getPrimaries(Xe.workingColorSpace),$t=y.colorSpace===Li?null:Xe.getPrimaries(y.colorSpace),Oe=y.colorSpace===Li||Bt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Et=x(y.image,!1,s.maxTextureSize);Et=fe(y,Et);let jt=r.convert(y.format,y.colorSpace),me=r.convert(y.type),Wt=A(y.internalFormat,jt,me,y.colorSpace,y.isVideoTexture);Ae(dt,y);let ft,Ut=y.mipmaps,Ie=y.isVideoTexture!==!0,te=ie.__version===void 0||yt===!0,G=lt.dataReady,zt=Y(y,Et);if(y.isDepthTexture)Wt=w(y.format===Us,y.type),te&&(Ie?e.texStorage2D(i.TEXTURE_2D,1,Wt,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,Wt,Et.width,Et.height,0,jt,me,null));else if(y.isDataTexture)if(Ut.length>0){Ie&&te&&e.texStorage2D(i.TEXTURE_2D,zt,Wt,Ut[0].width,Ut[0].height);for(let at=0,_t=Ut.length;at<_t;at++)ft=Ut[at],Ie?G&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ft.width,ft.height,jt,me,ft.data):e.texImage2D(i.TEXTURE_2D,at,Wt,ft.width,ft.height,0,jt,me,ft.data);y.generateMipmaps=!1}else Ie?(te&&e.texStorage2D(i.TEXTURE_2D,zt,Wt,Et.width,Et.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,jt,me,Et.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,Et.width,Et.height,0,jt,me,Et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ie&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Wt,Ut[0].width,Ut[0].height,Et.depth);for(let at=0,_t=Ut.length;at<_t;at++)if(ft=Ut[at],y.format!==Jn)if(jt!==null)if(Ie){if(G)if(y.layerUpdates.size>0){let Vt=Fl(ft.width,ft.height,y.format,y.type);for(let Ht of y.layerUpdates){let Ce=ft.data.subarray(Ht*Vt/ft.data.BYTES_PER_ELEMENT,(Ht+1)*Vt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Ht,ft.width,ft.height,1,jt,Ce)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,ft.width,ft.height,Et.depth,jt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Wt,ft.width,ft.height,Et.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,ft.width,ft.height,Et.depth,jt,me,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Wt,ft.width,ft.height,Et.depth,0,jt,me,ft.data)}else{Ie&&te&&e.texStorage2D(i.TEXTURE_2D,zt,Wt,Ut[0].width,Ut[0].height);for(let at=0,_t=Ut.length;at<_t;at++)ft=Ut[at],y.format!==Jn?jt!==null?Ie?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,ft.width,ft.height,jt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?G&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ft.width,ft.height,jt,me,ft.data):e.texImage2D(i.TEXTURE_2D,at,Wt,ft.width,ft.height,0,jt,me,ft.data)}else if(y.isDataArrayTexture)if(Ie){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Wt,Et.width,Et.height,Et.depth),G)if(y.layerUpdates.size>0){let at=Fl(Et.width,Et.height,y.format,y.type);for(let _t of y.layerUpdates){let Vt=Et.data.subarray(_t*at/Et.data.BYTES_PER_ELEMENT,(_t+1)*at/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,Et.width,Et.height,1,jt,me,Vt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,jt,me,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,Et.width,Et.height,Et.depth,0,jt,me,Et.data);else if(y.isData3DTexture)Ie?(te&&e.texStorage3D(i.TEXTURE_3D,zt,Wt,Et.width,Et.height,Et.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,jt,me,Et.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,Et.width,Et.height,Et.depth,0,jt,me,Et.data);else if(y.isFramebufferTexture){if(te)if(Ie)e.texStorage2D(i.TEXTURE_2D,zt,Wt,Et.width,Et.height);else{let at=Et.width,_t=Et.height;for(let Vt=0;Vt<zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,Wt,at,_t,0,jt,me,null),at>>=1,_t>>=1}}else if(Ut.length>0){if(Ie&&te){let at=qt(Ut[0]);e.texStorage2D(i.TEXTURE_2D,zt,Wt,at.width,at.height)}for(let at=0,_t=Ut.length;at<_t;at++)ft=Ut[at],Ie?G&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,jt,me,ft):e.texImage2D(i.TEXTURE_2D,at,Wt,jt,me,ft);y.generateMipmaps=!1}else if(Ie){if(te){let at=qt(Et);e.texStorage2D(i.TEXTURE_2D,zt,Wt,at.width,at.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,jt,me,Et)}else e.texImage2D(i.TEXTURE_2D,0,Wt,jt,me,Et);_(y)&&p(dt),ie.__version=lt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Rt(C,y,J){if(y.image.length!==6)return;let dt=Re(C,y),yt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let lt=n.get(yt);if(yt.version!==lt.__version||dt===!0){e.activeTexture(i.TEXTURE0+J);let ie=Xe.getPrimaries(Xe.workingColorSpace),Bt=y.colorSpace===Li?null:Xe.getPrimaries(y.colorSpace),$t=y.colorSpace===Li||ie===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Oe=y.isCompressedTexture||y.image[0].isCompressedTexture,Et=y.image[0]&&y.image[0].isDataTexture,jt=[];for(let _t=0;_t<6;_t++)!Oe&&!Et?jt[_t]=x(y.image[_t],!0,s.maxCubemapSize):jt[_t]=Et?y.image[_t].image:y.image[_t],jt[_t]=fe(y,jt[_t]);let me=jt[0],Wt=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),Ut=A(y.internalFormat,Wt,ft,y.colorSpace),Ie=y.isVideoTexture!==!0,te=lt.__version===void 0||dt===!0,G=yt.dataReady,zt=Y(y,me);Ae(i.TEXTURE_CUBE_MAP,y);let at;if(Oe){Ie&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ut,me.width,me.height);for(let _t=0;_t<6;_t++){at=jt[_t].mipmaps;for(let Vt=0;Vt<at.length;Vt++){let Ht=at[Vt];y.format!==Jn?Wt!==null?Ie?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,Ht.width,Ht.height,Wt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,Ut,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,Ht.width,Ht.height,Wt,ft,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,Ut,Ht.width,Ht.height,0,Wt,ft,Ht.data)}}}else{if(at=y.mipmaps,Ie&&te){at.length>0&&zt++;let _t=qt(jt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ut,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Et){Ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,jt[_t].width,jt[_t].height,Wt,ft,jt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ut,jt[_t].width,jt[_t].height,0,Wt,ft,jt[_t].data);for(let Vt=0;Vt<at.length;Vt++){let Ce=at[Vt].image[_t].image;Ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,Ce.width,Ce.height,Wt,ft,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,Ut,Ce.width,Ce.height,0,Wt,ft,Ce.data)}}else{Ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Wt,ft,jt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ut,Wt,ft,jt[_t]);for(let Vt=0;Vt<at.length;Vt++){let Ht=at[Vt];Ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,Wt,ft,Ht.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,Ut,Wt,ft,Ht.image[_t])}}}_(y)&&p(i.TEXTURE_CUBE_MAP),lt.__version=yt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Qt(C,y,J,dt,yt,lt){let ie=r.convert(J.format,J.colorSpace),Bt=r.convert(J.type),$t=A(J.internalFormat,ie,Bt,J.colorSpace),Oe=n.get(y),Et=n.get(J);if(Et.__renderTarget=y,!Oe.__hasExternalTextures){let jt=Math.max(1,y.width>>lt),me=Math.max(1,y.height>>lt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,lt,$t,jt,me,y.depth,0,ie,Bt,null):e.texImage2D(yt,lt,$t,jt,me,0,ie,Bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Zt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,yt,Et.__webglTexture,0,bt(y)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,yt,Et.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(C,y,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let dt=y.depthTexture,yt=dt&&dt.isDepthTexture?dt.type:null,lt=w(y.stencilBuffer,yt),ie=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=bt(y);Zt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,lt,y.width,y.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,lt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,C)}else{let dt=y.textures;for(let yt=0;yt<dt.length;yt++){let lt=dt[yt],ie=r.convert(lt.format,lt.colorSpace),Bt=r.convert(lt.type),$t=A(lt.internalFormat,ie,Bt,lt.colorSpace),Oe=bt(y);J&&Zt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,$t,y.width,y.height):Zt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,$t,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$t,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=n.get(y.depthTexture);dt.__renderTarget=y,(!dt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ut(y.depthTexture,0);let yt=dt.__webglTexture,lt=bt(y);if(y.depthTexture.format===As)Zt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(y.depthTexture.format===Us)Zt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function ye(C){let y=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),dt){let yt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,dt.removeEventListener("dispose",yt)};dt.addEventListener("dispose",yt),y.__depthDisposeCallback=yt}y.__boundDepthTexture=dt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Xt(y.__webglFramebuffer,C)}else if(J){y.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[dt]),y.__webglDepthbuffer[dt]===void 0)y.__webglDepthbuffer[dt]=i.createRenderbuffer(),Dt(y.__webglDepthbuffer[dt],C,!1);else{let yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Dt(y.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,y,J){let dt=n.get(C);y!==void 0&&Qt(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ye(C)}function ze(C){let y=C.texture,J=n.get(C),dt=n.get(y);C.addEventListener("dispose",B);let yt=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ie=yt.length>1;if(ie||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=y.version,o.memory.textures++),lt){J.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(y.mipmaps&&y.mipmaps.length>0){J.__webglFramebuffer[Bt]=[];for(let $t=0;$t<y.mipmaps.length;$t++)J.__webglFramebuffer[Bt][$t]=i.createFramebuffer()}else J.__webglFramebuffer[Bt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){J.__webglFramebuffer=[];for(let Bt=0;Bt<y.mipmaps.length;Bt++)J.__webglFramebuffer[Bt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(ie)for(let Bt=0,$t=yt.length;Bt<$t;Bt++){let Oe=n.get(yt[Bt]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Zt(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Bt=0;Bt<yt.length;Bt++){let $t=yt[Bt];J.__webglColorRenderbuffer[Bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Bt]);let Oe=r.convert($t.format,$t.colorSpace),Et=r.convert($t.type),jt=A($t.internalFormat,Oe,Et,$t.colorSpace,C.isXRRenderTarget===!0),me=bt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,jt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,J.__webglColorRenderbuffer[Bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(J.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,y);for(let Bt=0;Bt<6;Bt++)if(y.mipmaps&&y.mipmaps.length>0)for(let $t=0;$t<y.mipmaps.length;$t++)Qt(J.__webglFramebuffer[Bt][$t],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,$t);else Qt(J.__webglFramebuffer[Bt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);_(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ie){for(let Bt=0,$t=yt.length;Bt<$t;Bt++){let Oe=yt[Bt],Et=n.get(Oe);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),Ae(i.TEXTURE_2D,Oe),Qt(J.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,0),_(Oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Bt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Bt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Bt,dt.__webglTexture),Ae(Bt,y),y.mipmaps&&y.mipmaps.length>0)for(let $t=0;$t<y.mipmaps.length;$t++)Qt(J.__webglFramebuffer[$t],C,y,i.COLOR_ATTACHMENT0,Bt,$t);else Qt(J.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,Bt,0);_(y)&&p(Bt),e.unbindTexture()}C.depthBuffer&&ye(C)}function xt(C){let y=C.textures;for(let J=0,dt=y.length;J<dt;J++){let yt=y[J];if(_(yt)){let lt=R(C),ie=n.get(yt).__webglTexture;e.bindTexture(lt,ie),p(lt),e.unbindTexture()}}}let wt=[],N=[];function ce(C){if(C.samples>0){if(Zt(C)===!1){let y=C.textures,J=C.width,dt=C.height,yt=i.COLOR_BUFFER_BIT,lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(C),Bt=y.length>1;if(Bt)for(let $t=0;$t<y.length;$t++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let $t=0;$t<y.length;$t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[$t]);let Oe=n.get(y[$t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,J,dt,0,0,J,dt,yt,i.NEAREST),l===!0&&(wt.length=0,N.length=0,wt.push(i.COLOR_ATTACHMENT0+$t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(wt.push(lt),N.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Bt)for(let $t=0;$t<y.length;$t++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,ie.__webglColorRenderbuffer[$t]);let Oe=n.get(y[$t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,Oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function bt(C){return Math.min(s.maxSamples,C.samples)}function Zt(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function At(C){let y=o.render.frame;c.get(C)!==y&&(c.set(C,y),C.update())}function fe(C,y){let J=C.colorSpace,dt=C.format,yt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Bs&&J!==Li&&(Xe.getTransfer(J)===Ke?(dt!==Jn||yt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),y}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.setTexture2D=ut,this.setTexture2DArray=tt,this.setTexture3D=ht,this.setTextureCube=et,this.rebindTextures=pe,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=Zt}function $0(i,t){function e(n,s=Li){let r,o=Xe.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===Jn)return i.RGBA;if(n===Ql)return i.LUMINANCE;if(n===jl)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===th)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===eh)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===zr||n===kr||n===Vr||n===Hr)if(o===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===xa||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ya||n===Ma)return o===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===wa||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gr||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gr)return o===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===za||n===ka||n===Va)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sc=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mt=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,n),p=this._getHandJoint(h,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],g=c.position.distanceTo(f.position),u=.02,m=.005;h.inputState.pinching&&g>u+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&g<=u-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},K0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new li({vertexShader:K0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new to(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,g=null,u=null,m=null,x=new rc,_=e.getContextAttributes(),p=null,R=null,A=[],w=[],Y=new Nt,O=null,B=new Tn;B.viewport=new Qe;let H=new Tn;H.viewport=new Qe;let S=[B,H],v=new sc,D=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let Rt=A[mt];return Rt===void 0&&(Rt=new tr,A[mt]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(mt){let Rt=A[mt];return Rt===void 0&&(Rt=new tr,A[mt]=Rt),Rt.getGripSpace()},this.getHand=function(mt){let Rt=A[mt];return Rt===void 0&&(Rt=new tr,A[mt]=Rt),Rt.getHandSpace()};function Z(mt){let Rt=w.indexOf(mt.inputSource);if(Rt===-1)return;let Qt=A[Rt];Qt!==void 0&&(Qt.update(mt.inputSource,mt.frame,h||o),Qt.dispatchEvent({type:mt.type,data:mt.inputSource}))}function nt(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",ut);for(let mt=0;mt<A.length;mt++){let Rt=w[mt];Rt!==null&&(w[mt]=null,A[mt].disconnect(Rt))}D=null,K=null,x.reset(),t.setRenderTarget(p),u=null,g=null,f=null,s=null,R=null,Re.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(Y.width,Y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){a=mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(mt){h=mt},this.getBaseLayer=function(){return g!==null?g:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(mt){if(s=mt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",ut),_.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(Y),s.renderState.layers===void 0){let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),R=new jn(u.framebufferWidth,u.framebufferHeight,{format:Jn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Rt=null,Qt=null,Dt=null;_.depth&&(Dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?Us:As,Qt=_.stencil?Ds:Ji);let Xt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(Xt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),R=new jn(g.textureWidth,g.textureHeight,{format:Jn,type:Qn,depthTexture:new no(g.textureWidth,g.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ut(mt){for(let Rt=0;Rt<mt.removed.length;Rt++){let Qt=mt.removed[Rt],Dt=w.indexOf(Qt);Dt>=0&&(w[Dt]=null,A[Dt].disconnect(Qt))}for(let Rt=0;Rt<mt.added.length;Rt++){let Qt=mt.added[Rt],Dt=w.indexOf(Qt);if(Dt===-1){for(let ye=0;ye<A.length;ye++)if(ye>=w.length){w.push(Qt),Dt=ye;break}else if(w[ye]===null){w[ye]=Qt,Dt=ye;break}if(Dt===-1)break}let Xt=A[Dt];Xt&&Xt.connect(Qt)}}let tt=new V,ht=new V;function et(mt,Rt,Qt){tt.setFromMatrixPosition(Rt.matrixWorld),ht.setFromMatrixPosition(Qt.matrixWorld);let Dt=tt.distanceTo(ht),Xt=Rt.projectionMatrix.elements,ye=Qt.projectionMatrix.elements,pe=Xt[14]/(Xt[10]-1),ze=Xt[14]/(Xt[10]+1),xt=(Xt[9]+1)/Xt[5],wt=(Xt[9]-1)/Xt[5],N=(Xt[8]-1)/Xt[0],ce=(ye[8]+1)/ye[0],bt=pe*N,Zt=pe*ce,At=Dt/(-N+ce),fe=At*-N;if(Rt.matrixWorld.decompose(mt.position,mt.quaternion,mt.scale),mt.translateX(fe),mt.translateZ(At),mt.matrixWorld.compose(mt.position,mt.quaternion,mt.scale),mt.matrixWorldInverse.copy(mt.matrixWorld).invert(),Xt[10]===-1)mt.projectionMatrix.copy(Rt.projectionMatrix),mt.projectionMatrixInverse.copy(Rt.projectionMatrixInverse);else{let qt=pe+At,C=ze+At,y=bt-fe,J=Zt+(Dt-fe),dt=xt*ze/C*qt,yt=wt*ze/C*qt;mt.projectionMatrix.makePerspective(y,J,dt,yt,qt,C),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert()}}function ot(mt,Rt){Rt===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(Rt.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(s===null)return;let Rt=mt.near,Qt=mt.far;x.texture!==null&&(x.depthNear>0&&(Rt=x.depthNear),x.depthFar>0&&(Qt=x.depthFar)),v.near=H.near=B.near=Rt,v.far=H.far=B.far=Qt,(D!==v.near||K!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,K=v.far),B.layers.mask=mt.layers.mask|2,H.layers.mask=mt.layers.mask|4,v.layers.mask=B.layers.mask|H.layers.mask;let Dt=mt.parent,Xt=v.cameras;ot(v,Dt);for(let ye=0;ye<Xt.length;ye++)ot(Xt[ye],Dt);Xt.length===2?et(v,B,H):v.projectionMatrix.copy(B.projectionMatrix),Ot(mt,v,Dt)};function Ot(mt,Rt,Qt){Qt===null?mt.matrix.copy(Rt.matrixWorld):(mt.matrix.copy(Qt.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(Rt.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(Rt.projectionMatrix),mt.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=Ga*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(g===null&&u===null))return l},this.setFoveation=function(mt){l=mt,g!==null&&(g.fixedFoveation=mt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=mt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Jt=null;function Ae(mt,Rt){if(c=Rt.getViewerPose(h||o),m=Rt,c!==null){let Qt=c.views;u!==null&&(t.setRenderTargetFramebuffer(R,u.framebuffer),t.setRenderTarget(R));let Dt=!1;Qt.length!==v.cameras.length&&(v.cameras.length=0,Dt=!0);for(let ye=0;ye<Qt.length;ye++){let pe=Qt[ye],ze=null;if(u!==null)ze=u.getViewport(pe);else{let wt=f.getViewSubImage(g,pe);ze=wt.viewport,ye===0&&(t.setRenderTargetTextures(R,wt.colorTexture,g.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(R))}let xt=S[ye];xt===void 0&&(xt=new Tn,xt.layers.enable(ye),xt.viewport=new Qe,S[ye]=xt),xt.matrix.fromArray(pe.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(pe.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(ze.x,ze.y,ze.width,ze.height),ye===0&&(v.matrix.copy(xt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Dt===!0&&v.cameras.push(xt)}let Xt=s.enabledFeatures;if(Xt&&Xt.includes("depth-sensing")){let ye=f.getDepthInformation(Qt[0]);ye&&ye.isValid&&ye.texture&&x.init(t,ye,s.renderState)}}for(let Qt=0;Qt<A.length;Qt++){let Dt=w[Qt],Xt=A[Qt];Dt!==null&&Xt!==void 0&&Xt.update(Dt,Rt,h||o)}Jt&&Jt(mt,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),m=null}let Re=new ch;Re.setAnimationLoop(Ae),this.setAnimationLoop=function(mt){Jt=mt},this.dispose=function(){}}},Gi=new ci,j0=new je;function tm(i,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,ah(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,R,A,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),f(_,p)):p.isMeshPhongMaterial?(r(_,p),c(_,p)):p.isMeshStandardMaterial?(r(_,p),g(_,p),p.isMeshPhysicalMaterial&&u(_,p,w)):p.isMeshMatcapMaterial?(r(_,p),m(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),x(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,R,A):p.isSpriteMaterial?h(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===An&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===An&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let R=t.get(p),A=R.envMap,w=R.envMapRotation;A&&(_.envMap.value=A,Gi.copy(w),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),_.envMapRotation.value.setFromMatrix4(j0.makeRotationFromEuler(Gi)),_.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,R,A){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*R,_.scale.value=A*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function f(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function g(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function u(_,p,R){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){let R=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function em(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,A){let w=A.program;n.uniformBlockBinding(R,w)}function h(R,A){let w=s[R.id];w===void 0&&(m(R),w=c(R),s[R.id]=w,R.addEventListener("dispose",_));let Y=A.program;n.updateUBOMapping(R,Y);let O=t.render.frame;r[R.id]!==O&&(g(R),r[R.id]=O)}function c(R){let A=f();R.__bindingPointIndex=A;let w=i.createBuffer(),Y=R.__size,O=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,Y,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,w),w}function f(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(R){let A=s[R.id],w=R.uniforms,Y=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let O=0,B=w.length;O<B;O++){let H=Array.isArray(w[O])?w[O]:[w[O]];for(let S=0,v=H.length;S<v;S++){let D=H[S];if(u(D,O,S,Y)===!0){let K=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value],nt=0;for(let ut=0;ut<Z.length;ut++){let tt=Z[ut],ht=x(tt);typeof tt=="number"||typeof tt=="boolean"?(D.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,K+nt,D.__data)):tt.isMatrix3?(D.__data[0]=tt.elements[0],D.__data[1]=tt.elements[1],D.__data[2]=tt.elements[2],D.__data[3]=0,D.__data[4]=tt.elements[3],D.__data[5]=tt.elements[4],D.__data[6]=tt.elements[5],D.__data[7]=0,D.__data[8]=tt.elements[6],D.__data[9]=tt.elements[7],D.__data[10]=tt.elements[8],D.__data[11]=0):(tt.toArray(D.__data,nt),nt+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(R,A,w,Y){let O=R.value,B=A+"_"+w;if(Y[B]===void 0)return typeof O=="number"||typeof O=="boolean"?Y[B]=O:Y[B]=O.clone(),!0;{let H=Y[B];if(typeof O=="number"||typeof O=="boolean"){if(H!==O)return Y[B]=O,!0}else if(H.equals(O)===!1)return H.copy(O),!0}return!1}function m(R){let A=R.uniforms,w=0,Y=16;for(let B=0,H=A.length;B<H;B++){let S=Array.isArray(A[B])?A[B]:[A[B]];for(let v=0,D=S.length;v<D;v++){let K=S[v],Z=Array.isArray(K.value)?K.value:[K.value];for(let nt=0,ut=Z.length;nt<ut;nt++){let tt=Z[nt],ht=x(tt),et=w%Y,ot=et%ht.boundary,Ot=et+ot;w+=ot,Ot!==0&&Y-Ot<ht.storage&&(w+=Y-Ot),K.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=w,w+=ht.storage}}}let O=w%Y;return O>0&&(w+=Y-O),R.__size=w,R.__cache={},this}function x(R){let A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=48,A.storage=48):R.isMatrix4?(A.boundary=64,A.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),A}function _(R){let A=R.target;A.removeEventListener("dispose",_);let w=o.indexOf(A.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var io=class{constructor(t={}){let{canvas:e=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),x=new Int32Array(4),_=null,p=null,R=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=Ui,this.toneMappingExposure=1;let w=this,Y=!1,O=0,B=0,H=null,S=-1,v=null,D=new Qe,K=new Qe,Z=null,nt=new Le(0),ut=0,tt=e.width,ht=e.height,et=1,ot=null,Ot=null,Jt=new Qe(0,0,tt,ht),Ae=new Qe(0,0,tt,ht),Re=!1,mt=new or,Rt=!1,Qt=!1,Dt=new je,Xt=new je,ye=new V,pe=new Qe,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function wt(){return H===null?et:1}let N=n;function ce(b,W){return e.getContext(b,W)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),N===null){let W="webgl2";if(N=ce(W,b),N===null)throw ce(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let bt,Zt,At,fe,qt,C,y,J,dt,yt,lt,ie,Bt,$t,Oe,Et,jt,me,Wt,ft,Ut,Ie,te,G;function zt(){bt=new xp(N),bt.init(),Ie=new $0(N,bt),Zt=new up(N,bt,t,Ie),At=new q0(N,bt),Zt.reverseDepthBuffer&&g&&At.buffers.depth.setReversed(!0),fe=new yp(N),qt=new D0,C=new Z0(N,bt,At,qt,Zt,Ie,fe),y=new fp(w),J=new gp(w),dt=new Tu(N),te=new lp(N,dt),yt=new _p(N,dt,fe,te),lt=new Sp(N,yt,dt,fe),Wt=new Mp(N,Zt,C),Et=new dp(qt),ie=new L0(w,y,J,bt,Zt,te,Et),Bt=new tm(w,qt),$t=new N0,Oe=new V0(bt),me=new cp(w,y,J,At,lt,u,l),jt=new W0(w,lt,Zt),G=new em(N,fe,Zt,At),ft=new hp(N,bt,fe),Ut=new vp(N,bt,fe),fe.programs=ie.programs,w.capabilities=Zt,w.extensions=bt,w.properties=qt,w.renderLists=$t,w.shadowMap=jt,w.state=At,w.info=fe}zt();let at=new oc(w,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(b){b!==void 0&&(et=b,this.setSize(tt,ht,!1))},this.getSize=function(b){return b.set(tt,ht)},this.setSize=function(b,W,Q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=b,ht=W,e.width=Math.floor(b*et),e.height=Math.floor(W*et),Q===!0&&(e.style.width=b+"px",e.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(tt*et,ht*et).floor()},this.setDrawingBufferSize=function(b,W,Q){tt=b,ht=W,et=Q,e.width=Math.floor(b*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(Jt)},this.setViewport=function(b,W,Q,j){b.isVector4?Jt.set(b.x,b.y,b.z,b.w):Jt.set(b,W,Q,j),At.viewport(D.copy(Jt).multiplyScalar(et).round())},this.getScissor=function(b){return b.copy(Ae)},this.setScissor=function(b,W,Q,j){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,W,Q,j),At.scissor(K.copy(Ae).multiplyScalar(et).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(b){At.setScissorTest(Re=b)},this.setOpaqueSort=function(b){ot=b},this.setTransparentSort=function(b){Ot=b},this.getClearColor=function(b){return b.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(b=!0,W=!0,Q=!0){let j=0;if(b){let X=!1;if(H!==null){let Tt=H.texture.format;X=Tt===Lc||Tt===Pc||Tt===Ic}if(X){let Tt=H.texture.type,Gt=Tt===Qn||Tt===Ji||Tt===sr||Tt===Ds||Tt===Cc||Tt===Rc,se=me.getClearColor(),re=me.getClearAlpha(),_e=se.r,Te=se.g,ae=se.b;Gt?(m[0]=_e,m[1]=Te,m[2]=ae,m[3]=re,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=_e,x[1]=Te,x[2]=ae,x[3]=re,N.clearBufferiv(N.COLOR,0,x))}else j|=N.COLOR_BUFFER_BIT}W&&(j|=N.DEPTH_BUFFER_BIT),Q&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),$t.dispose(),Oe.dispose(),qt.dispose(),y.dispose(),J.dispose(),lt.dispose(),te.dispose(),G.dispose(),ie.dispose(),at.dispose(),at.removeEventListener("sessionstart",ii),at.removeEventListener("sessionend",Gs),fi.stop()};function _t(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;let b=fe.autoReset,W=jt.enabled,Q=jt.autoUpdate,j=jt.needsUpdate,X=jt.type;zt(),fe.autoReset=b,jt.enabled=W,jt.autoUpdate=Q,jt.needsUpdate=j,jt.type=X}function Ht(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ce(b){let W=b.target;W.removeEventListener("dispose",Ce),$e(W)}function $e(b){ln(b),qt.remove(b)}function ln(b){let W=qt.get(b).programs;W!==void 0&&(W.forEach(function(Q){ie.releaseProgram(Q)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,Q,j,X,Tt){W===null&&(W=ze);let Gt=X.isMesh&&X.matrixWorld.determinant()<0,se=Xs(b,W,Q,j,X);At.setMaterial(j,Gt);let re=Q.index,_e=1;if(j.wireframe===!0){if(re=yt.getWireframeAttribute(Q),re===void 0)return;_e=2}let Te=Q.drawRange,ae=Q.attributes.position,Ve=Te.start*_e,qe=(Te.start+Te.count)*_e;Tt!==null&&(Ve=Math.max(Ve,Tt.start*_e),qe=Math.min(qe,(Tt.start+Tt.count)*_e)),re!==null?(Ve=Math.max(Ve,0),qe=Math.min(qe,re.count)):ae!=null&&(Ve=Math.max(Ve,0),qe=Math.min(qe,ae.count));let Je=qe-Ve;if(Je<0||Je===1/0)return;te.setup(X,j,se,Q,re);let yn,Ge=ft;if(re!==null&&(yn=dt.get(re),Ge=Ut,Ge.setIndex(yn)),X.isMesh)j.wireframe===!0?(At.setLineWidth(j.wireframeLinewidth*wt()),Ge.setMode(N.LINES)):Ge.setMode(N.TRIANGLES);else if(X.isLine){let le=j.linewidth;le===void 0&&(le=1),At.setLineWidth(le*wt()),X.isLineSegments?Ge.setMode(N.LINES):X.isLineLoop?Ge.setMode(N.LINE_LOOP):Ge.setMode(N.LINE_STRIP)}else X.isPoints?Ge.setMode(N.POINTS):X.isSprite&&Ge.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ge.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))Ge.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let le=X._multiDrawStarts,gn=X._multiDrawCounts,We=X._multiDrawCount,Dn=re?dt.get(re).bytesPerElement:1,d=qt.get(j).currentProgram.getUniforms();for(let M=0;M<We;M++)d.setValue(N,"_gl_DrawID",M),Ge.render(le[M]/Dn,gn[M])}else if(X.isInstancedMesh)Ge.renderInstances(Ve,Je,X.count);else if(Q.isInstancedBufferGeometry){let le=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,gn=Math.min(Q.instanceCount,le);Ge.renderInstances(Ve,Je,gn)}else Ge.render(Ve,Je)};function De(b,W,Q){b.transparent===!0&&b.side===Sn&&b.forceSinglePass===!1?(b.side=An,b.needsUpdate=!0,Vn(b,W,Q),b.side=Ni,b.needsUpdate=!0,Vn(b,W,Q),b.side=Sn):Vn(b,W,Q)}this.compile=function(b,W,Q=null){Q===null&&(Q=b),p=Oe.get(Q),p.init(W),A.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),b!==Q&&b.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Gt=0;Gt<Tt.length;Gt++){let se=Tt[Gt];De(se,Q,X),j.add(se)}else De(Tt,Q,X),j.add(Tt)}),A.pop(),p=null,j},this.compileAsync=function(b,W,Q=null){let j=this.compile(b,W,Q);return new Promise(X=>{function Tt(){if(j.forEach(function(Gt){qt.get(Gt).currentProgram.isReady()&&j.delete(Gt)}),j.size===0){X(b);return}setTimeout(Tt,10)}bt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let vn=null;function Ln(b){vn&&vn(b)}function ii(){fi.stop()}function Gs(){fi.start()}let fi=new ch;fi.setAnimationLoop(Ln),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(b){vn=b,at.setAnimationLoop(b),b===null?fi.stop():fi.start()},at.addEventListener("sessionstart",ii),at.addEventListener("sessionend",Gs),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(W),W=at.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,W,H),p=Oe.get(b,A.length),p.init(W),A.push(p),Xt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),mt.setFromProjectionMatrix(Xt),Qt=this.localClippingEnabled,Rt=Et.init(this.clippingPlanes,Qt),_=$t.get(b,R.length),_.init(),R.push(_),at.enabled===!0&&at.isPresenting===!0){let Tt=w.xr.getDepthSensingMesh();Tt!==null&&Ws(Tt,W,-1/0,w.sortObjects)}Ws(b,W,0,w.sortObjects),_.finish(),w.sortObjects===!0&&_.sort(ot,Ot),xt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,xt&&me.addToRenderList(_,b),this.info.render.frame++,Rt===!0&&Et.beginShadows();let Q=p.state.shadowsArray;jt.render(Q,b,W),Rt===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=_.opaque,X=_.transmissive;if(p.setupLights(),W.isArrayCamera){let Tt=W.cameras;if(X.length>0)for(let Gt=0,se=Tt.length;Gt<se;Gt++){let re=Tt[Gt];fn(j,X,b,re)}xt&&me.render(b);for(let Gt=0,se=Tt.length;Gt<se;Gt++){let re=Tt[Gt];wi(_,b,re,re.viewport)}}else X.length>0&&fn(j,X,b,W),xt&&me.render(b),wi(_,b,W);H!==null&&(C.updateMultisampleRenderTarget(H),C.updateRenderTargetMipmap(H)),b.isScene===!0&&b.onAfterRender(w,b,W),te.resetDefaultState(),S=-1,v=null,A.pop(),A.length>0?(p=A[A.length-1],Rt===!0&&Et.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?_=R[R.length-1]:_=null};function Ws(b,W,Q,j){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||mt.intersectsSprite(b)){j&&pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Xt);let Gt=lt.update(b),se=b.material;se.visible&&_.push(b,Gt,se,Q,pe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||mt.intersectsObject(b))){let Gt=lt.update(b),se=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),pe.copy(b.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),pe.copy(Gt.boundingSphere.center)),pe.applyMatrix4(b.matrixWorld).applyMatrix4(Xt)),Array.isArray(se)){let re=Gt.groups;for(let _e=0,Te=re.length;_e<Te;_e++){let ae=re[_e],Ve=se[ae.materialIndex];Ve&&Ve.visible&&_.push(b,Gt,Ve,Q,pe.z,ae)}}else se.visible&&_.push(b,Gt,se,Q,pe.z,null)}}let Tt=b.children;for(let Gt=0,se=Tt.length;Gt<se;Gt++)Ws(Tt[Gt],W,Q,j)}function wi(b,W,Q,j){let X=b.opaque,Tt=b.transmissive,Gt=b.transparent;p.setupLightsView(Q),Rt===!0&&Et.setGlobalState(w.clippingPlanes,Q),j&&At.viewport(D.copy(j)),X.length>0&&rn(X,W,Q),Tt.length>0&&rn(Tt,W,Q),Gt.length>0&&rn(Gt,W,Q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function fn(b,W,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new jn(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?as:Qn,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[j.id],Gt=j.viewport||D;Tt.setSize(Gt.z,Gt.w);let se=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(nt),ut=w.getClearAlpha(),ut<1&&w.setClearColor(16777215,.5),w.clear(),xt&&me.render(Q);let re=w.toneMapping;w.toneMapping=Ui;let _e=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Rt===!0&&Et.setGlobalState(w.clippingPlanes,j),rn(b,Q,j),C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let ae=0,Ve=W.length;ae<Ve;ae++){let qe=W[ae],Je=qe.object,yn=qe.geometry,Ge=qe.material,le=qe.group;if(Ge.side===Sn&&Je.layers.test(j.layers)){let gn=Ge.side;Ge.side=An,Ge.needsUpdate=!0,Cn(Je,Q,j,yn,Ge,le),Ge.side=gn,Ge.needsUpdate=!0,Te=!0}}Te===!0&&(C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt))}w.setRenderTarget(se),w.setClearColor(nt,ut),_e!==void 0&&(j.viewport=_e),w.toneMapping=re}function rn(b,W,Q){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Tt=b.length;X<Tt;X++){let Gt=b[X],se=Gt.object,re=Gt.geometry,_e=j===null?Gt.material:j,Te=Gt.group;se.layers.test(Q.layers)&&Cn(se,W,Q,re,_e,Te)}}function Cn(b,W,Q,j,X,Tt){b.onBeforeRender(w,W,Q,j,X,Tt),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(w,W,Q,j,b,Tt),X.transparent===!0&&X.side===Sn&&X.forceSinglePass===!1?(X.side=An,X.needsUpdate=!0,w.renderBufferDirect(Q,W,j,X,b,Tt),X.side=Ni,X.needsUpdate=!0,w.renderBufferDirect(Q,W,j,X,b,Tt),X.side=Sn):w.renderBufferDirect(Q,W,j,X,b,Tt),b.onAfterRender(w,W,Q,j,X,Tt)}function Vn(b,W,Q){W.isScene!==!0&&(W=ze);let j=qt.get(b),X=p.state.lights,Tt=p.state.shadowsArray,Gt=X.state.version,se=ie.getParameters(b,X.state,Tt,W,Q),re=ie.getProgramCacheKey(se),_e=j.programs;j.environment=b.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(b.isMeshStandardMaterial?J:y).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,_e===void 0&&(b.addEventListener("dispose",Ce),_e=new Map,j.programs=_e);let Te=_e.get(re);if(Te!==void 0){if(j.currentProgram===Te&&j.lightsStateVersion===Gt)return Be(b,se),Te}else se.uniforms=ie.getUniforms(b),b.onBeforeCompile(se,w),Te=ie.acquireProgram(se,re),_e.set(re,Te),j.uniforms=se.uniforms;let ae=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ae.clippingPlanes=Et.uniform),Be(b,se),j.needsLights=ls(b),j.lightsStateVersion=Gt,j.needsLights&&(ae.ambientLightColor.value=X.state.ambient,ae.lightProbe.value=X.state.probe,ae.directionalLights.value=X.state.directional,ae.directionalLightShadows.value=X.state.directionalShadow,ae.spotLights.value=X.state.spot,ae.spotLightShadows.value=X.state.spotShadow,ae.rectAreaLights.value=X.state.rectArea,ae.ltc_1.value=X.state.rectAreaLTC1,ae.ltc_2.value=X.state.rectAreaLTC2,ae.pointLights.value=X.state.point,ae.pointLightShadows.value=X.state.pointShadow,ae.hemisphereLights.value=X.state.hemi,ae.directionalShadowMap.value=X.state.directionalShadowMap,ae.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ae.spotShadowMap.value=X.state.spotShadowMap,ae.spotLightMatrix.value=X.state.spotLightMatrix,ae.spotLightMap.value=X.state.spotLightMap,ae.pointShadowMap.value=X.state.pointShadowMap,ae.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Te,j.uniformsList=null,Te}function cn(b){if(b.uniformsList===null){let W=b.currentProgram.getUniforms();b.uniformsList=Rs.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Be(b,W){let Q=qt.get(b);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Xs(b,W,Q,j,X){W.isScene!==!0&&(W=ze),C.resetTextureUnits();let Tt=W.fog,Gt=j.isMeshStandardMaterial?W.environment:null,se=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Bs,re=(j.isMeshStandardMaterial?J:y).get(j.envMap||Gt),_e=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Te=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ae=!!Q.morphAttributes.position,Ve=!!Q.morphAttributes.normal,qe=!!Q.morphAttributes.color,Je=Ui;j.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Je=w.toneMapping);let yn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ge=yn!==void 0?yn.length:0,le=qt.get(j),gn=p.state.lights;if(Rt===!0&&(Qt===!0||b!==v)){let P=b===v&&j.id===S;Et.setState(j,b,P)}let We=!1;j.version===le.__version?(le.needsLights&&le.lightsStateVersion!==gn.state.version||le.outputColorSpace!==se||X.isBatchedMesh&&le.batching===!1||!X.isBatchedMesh&&le.batching===!0||X.isBatchedMesh&&le.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&le.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&le.instancing===!1||!X.isInstancedMesh&&le.instancing===!0||X.isSkinnedMesh&&le.skinning===!1||!X.isSkinnedMesh&&le.skinning===!0||X.isInstancedMesh&&le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&le.instancingMorph===!1&&X.morphTexture!==null||le.envMap!==re||j.fog===!0&&le.fog!==Tt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==Et.numPlanes||le.numIntersection!==Et.numIntersection)||le.vertexAlphas!==_e||le.vertexTangents!==Te||le.morphTargets!==ae||le.morphNormals!==Ve||le.morphColors!==qe||le.toneMapping!==Je||le.morphTargetsCount!==Ge)&&(We=!0):(We=!0,le.__version=j.version);let Dn=le.currentProgram;We===!0&&(Dn=Vn(j,W,X));let d=!1,M=!1,L=!1,E=Dn.getUniforms(),T=le.uniforms;if(At.useProgram(Dn.program)&&(d=!0,M=!0,L=!0),j.id!==S&&(S=j.id,M=!0),d||v!==b){At.buffers.depth.getReversed()?(Dt.copy(b.projectionMatrix),ou(Dt),au(Dt),E.setValue(N,"projectionMatrix",Dt)):E.setValue(N,"projectionMatrix",b.projectionMatrix),E.setValue(N,"viewMatrix",b.matrixWorldInverse);let F=E.map.cameraPosition;F!==void 0&&F.setValue(N,ye.setFromMatrixPosition(b.matrixWorld)),Zt.logarithmicDepthBuffer&&E.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&E.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,M=!0,L=!0)}if(X.isSkinnedMesh){E.setOptional(N,X,"bindMatrix"),E.setOptional(N,X,"bindMatrixInverse");let P=X.skeleton;P&&(P.boneTexture===null&&P.computeBoneTexture(),E.setValue(N,"boneTexture",P.boneTexture,C))}X.isBatchedMesh&&(E.setOptional(N,X,"batchingTexture"),E.setValue(N,"batchingTexture",X._matricesTexture,C),E.setOptional(N,X,"batchingIdTexture"),E.setValue(N,"batchingIdTexture",X._indirectTexture,C),E.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&E.setValue(N,"batchingColorTexture",X._colorsTexture,C));let I=Q.morphAttributes;if((I.position!==void 0||I.normal!==void 0||I.color!==void 0)&&Wt.update(X,Q,Dn),(M||le.receiveShadow!==X.receiveShadow)&&(le.receiveShadow=X.receiveShadow,E.setValue(N,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(T.envMap.value=re,T.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(T.envMapIntensity.value=W.environmentIntensity),M&&(E.setValue(N,"toneMappingExposure",w.toneMappingExposure),le.needsLights&&si(T,L),Tt&&j.fog===!0&&Bt.refreshFogUniforms(T,Tt),Bt.refreshMaterialUniforms(T,j,et,ht,p.state.transmissionRenderTarget[b.id]),Rs.upload(N,cn(le),T,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Rs.upload(N,cn(le),T,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&E.setValue(N,"center",X.center),E.setValue(N,"modelViewMatrix",X.modelViewMatrix),E.setValue(N,"normalMatrix",X.normalMatrix),E.setValue(N,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let P=j.uniformsGroups;for(let F=0,z=P.length;F<z;F++){let st=P[F];G.update(st,Dn),G.bind(st,Dn)}}return Dn}function si(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function ls(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,W,Q){qt.get(b.texture).__webglTexture=W,qt.get(b.depthTexture).__webglTexture=Q;let j=qt.get(b);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,W){let Q=qt.get(b);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,Q=0){H=b,O=W,B=Q;let j=!0,X=null,Tt=!1,Gt=!1;if(b){let re=qt.get(b);if(re.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(re.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(re.__hasExternalTextures)C.rebindTextures(b,qt.get(b.texture).__webglTexture,qt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ae=b.depthTexture;if(re.__boundDepthTexture!==ae){if(ae!==null&&qt.has(ae)&&(b.width!==ae.image.width||b.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let _e=b.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(Gt=!0);let Te=qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Te[W])?X=Te[W][Q]:X=Te[W],Tt=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?X=qt.get(b).__webglMultisampledFramebuffer:Array.isArray(Te)?X=Te[Q]:X=Te,D.copy(b.viewport),K.copy(b.scissor),Z=b.scissorTest}else D.copy(Jt).multiplyScalar(et).floor(),K.copy(Ae).multiplyScalar(et).floor(),Z=Re;if(At.bindFramebuffer(N.FRAMEBUFFER,X)&&j&&At.drawBuffers(b,X),At.viewport(D),At.scissor(K),At.setScissorTest(Z),Tt){let re=qt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,re.__webglTexture,Q)}else if(Gt){let re=qt.get(b.texture),_e=W||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,re.__webglTexture,Q||0,_e)}S=-1},this.readRenderTargetPixels=function(b,W,Q,j,X,Tt,Gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Gt!==void 0&&(se=se[Gt]),se){At.bindFramebuffer(N.FRAMEBUFFER,se);try{let re=b.texture,_e=re.format,Te=re.type;if(!Zt.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-j&&Q>=0&&Q<=b.height-X&&N.readPixels(W,Q,j,X,Ie.convert(_e),Ie.convert(Te),Tt)}finally{let re=H!==null?qt.get(H).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(b,W,Q,j,X,Tt,Gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Gt!==void 0&&(se=se[Gt]),se){let re=b.texture,_e=re.format,Te=re.type;if(!Zt.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=b.width-j&&Q>=0&&Q<=b.height-X){At.bindFramebuffer(N.FRAMEBUFFER,se);let ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.bufferData(N.PIXEL_PACK_BUFFER,Tt.byteLength,N.STREAM_READ),N.readPixels(W,Q,j,X,Ie.convert(_e),Ie.convert(Te),0);let Ve=H!==null?qt.get(H).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,Ve);let qe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ru(N,qe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Tt),N.deleteBuffer(ae),N.deleteSync(qe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,W=null,Q=0){b.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1]);let j=Math.pow(2,-Q),X=Math.floor(b.image.width*j),Tt=Math.floor(b.image.height*j),Gt=W!==null?W.x:0,se=W!==null?W.y:0;C.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Gt,se,X,Tt),At.unbindTexture()},this.copyTextureToTexture=function(b,W,Q=null,j=null,X=0){b.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,b=arguments[1],W=arguments[2],X=arguments[3]||0,Q=null);let Tt,Gt,se,re,_e,Te,ae,Ve,qe,Je=b.isCompressedTexture?b.mipmaps[X]:b.image;Q!==null?(Tt=Q.max.x-Q.min.x,Gt=Q.max.y-Q.min.y,se=Q.isBox3?Q.max.z-Q.min.z:1,re=Q.min.x,_e=Q.min.y,Te=Q.isBox3?Q.min.z:0):(Tt=Je.width,Gt=Je.height,se=Je.depth||1,re=0,_e=0,Te=0),j!==null?(ae=j.x,Ve=j.y,qe=j.z):(ae=0,Ve=0,qe=0);let yn=Ie.convert(W.format),Ge=Ie.convert(W.type),le;W.isData3DTexture?(C.setTexture3D(W,0),le=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),le=N.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),le=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let gn=N.getParameter(N.UNPACK_ROW_LENGTH),We=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Dn=N.getParameter(N.UNPACK_SKIP_PIXELS),d=N.getParameter(N.UNPACK_SKIP_ROWS),M=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Je.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,re),N.pixelStorei(N.UNPACK_SKIP_ROWS,_e),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Te);let L=b.isDataArrayTexture||b.isData3DTexture,E=W.isDataArrayTexture||W.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let T=qt.get(b),I=qt.get(W),P=qt.get(T.__renderTarget),F=qt.get(I.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,P.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let z=0;z<se;z++)L&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.get(b).__webglTexture,X,Te+z),b.isDepthTexture?(E&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.get(W).__webglTexture,X,qe+z),N.blitFramebuffer(re,_e,Tt,Gt,ae,Ve,Tt,Gt,N.DEPTH_BUFFER_BIT,N.NEAREST)):E?N.copyTexSubImage3D(le,X,ae,Ve,qe+z,re,_e,Tt,Gt):N.copyTexSubImage2D(le,X,ae,Ve,qe+z,re,_e,Tt,Gt);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else E?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(le,X,ae,Ve,qe,Tt,Gt,se,yn,Ge,Je.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(le,X,ae,Ve,qe,Tt,Gt,se,yn,Je.data):N.texSubImage3D(le,X,ae,Ve,qe,Tt,Gt,se,yn,Ge,Je):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,X,ae,Ve,Tt,Gt,yn,Ge,Je.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,X,ae,Ve,Je.width,Je.height,yn,Je.data):N.texSubImage2D(N.TEXTURE_2D,X,ae,Ve,Tt,Gt,yn,Ge,Je);N.pixelStorei(N.UNPACK_ROW_LENGTH,gn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,We),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Dn),N.pixelStorei(N.UNPACK_SKIP_ROWS,d),N.pixelStorei(N.UNPACK_SKIP_IMAGES,M),X===0&&W.generateMipmaps&&N.generateMipmap(le),At.unbindTexture()},this.copyTextureToTexture3D=function(b,W,Q=null,j=null,X=0){return b.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,j=arguments[1]||null,b=arguments[2],W=arguments[3],X=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,W,Q,j,X)},this.initRenderTarget=function(b){qt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),At.unbindTexture()},this.resetState=function(){O=0,B=0,H=null,At.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};var ji=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var so=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],g=n[s+1]-c,u=(o-c)/g;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Nt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],o=[],a=new V,l=new je;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new V)}r[0]=new V,o[0]=new V;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),g<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(_n(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(_n(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),g=l-this.aX,u=h-this.aY;l=g*c-u*f+this.aX,h=g*f+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends ar{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,f){let g=(o-r)/h-(a-r)/(h+c)+(a-o)/c,u=(a-o)/c-(l-o)/(c+f)+(l-a)/f;g*=c,u*=c,s(o,a,g,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Nr=new V,Qo=new Uc,jo=new Uc,ta=new Uc,ts=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Nr.subVectors(s[0],s[1]).add(s[0]),h=Nr);let f=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(g),u),_=Math.pow(g.distanceToSquared(c),u);x<1e-4&&(x=1),m<1e-4&&(m=x),_<1e-4&&(_=x),Qo.initNonuniformCatmullRom(h.x,f.x,g.x,c.x,m,x,_),jo.initNonuniformCatmullRom(h.y,f.y,g.y,c.y,m,x,_),ta.initNonuniformCatmullRom(h.z,f.z,g.z,c.z,m,x,_)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(h.x,f.x,g.x,c.x,this.tension),jo.initCatmullRom(h.y,f.y,g.y,c.y,this.tension),ta.initCatmullRom(h.z,f.z,g.z,c.z,this.tension));return n.set(Qo.calc(l),jo.calc(l),ta.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ol(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function nm(i,t){let e=1-i;return e*e*t}function im(i,t){return 2*(1-i)*i*t}function sm(i,t){return i*i*t}function er(i,t,e,n){return nm(i,t)+im(i,e)+sm(i,n)}function rm(i,t){let e=1-i;return e*e*e*t}function om(i,t){let e=1-i;return 3*e*e*i*t}function am(i,t){return 3*(1-i)*i*i*t}function cm(i,t){return i*i*i*t}function nr(i,t,e,n,s){return rm(i,t)+om(i,e)+am(i,n)+cm(i,s)}var ro=class extends Xn{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cc=class extends Xn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y),nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Xn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends Xn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Xn{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Xn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y),er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ol(a,l.x,h.x,c.x,f.x),Ol(a,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},ho=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:ts,CubicBezierCurve:ro,CubicBezierCurve3:cc,EllipseCurve:ar,LineCurve:oo,LineCurve3:lc,QuadraticBezierCurve:ao,QuadraticBezierCurve3:co,SplineCurve:lo}),hc=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ho[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ho[s.type]().fromJSON(s))}return this}},uo=class extends hc{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oo(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ao(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ro(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new ar(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cr=class i extends bn{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_n(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,f=new V,g=new Nt,u=new V,m=new V,x=new V,_=0,p=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:_=t[R+1].x-t[R].x,p=t[R+1].y-t[R].y,u.x=p*1,u.y=-_,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:_=t[R+1].x-t[R].x,p=t[R+1].y-t[R].y,u.x=p*1,u.y=-_,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let R=0;R<=e;R++){let A=n+R*c*s,w=Math.sin(A),Y=Math.cos(A);for(let O=0;O<=t.length-1;O++){f.x=t[O].x*w,f.y=t[O].y,f.z=t[O].x*Y,o.push(f.x,f.y,f.z),g.x=R/e,g.y=O/(t.length-1),a.push(g.x,g.y);let B=l[3*O+0]*w,H=l[3*O+1],S=l[3*O+0]*Y;h.push(B,H,S)}}for(let R=0;R<e;R++)for(let A=0;A<t.length-1;A++){let w=A+R*t.length,Y=w,O=w+t.length,B=w+t.length+1,H=w+1;r.push(Y,O,H),r.push(B,H,O)}this.setIndex(r),this.setAttribute("position",new tn(o,3)),this.setAttribute("uv",new tn(a,2)),this.setAttribute("normal",new tn(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hi=class i extends bn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],g=[],u=[],m=0,x=[],_=n/2,p=0;R(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new tn(f,3)),this.setAttribute("normal",new tn(g,3)),this.setAttribute("uv",new tn(u,2));function R(){let w=new V,Y=new V,O=0,B=(e-t)/n;for(let H=0;H<=r;H++){let S=[],v=H/r,D=v*(e-t)+t;for(let K=0;K<=s;K++){let Z=K/s,nt=Z*l+a,ut=Math.sin(nt),tt=Math.cos(nt);Y.x=D*ut,Y.y=-v*n+_,Y.z=D*tt,f.push(Y.x,Y.y,Y.z),w.set(ut,B,tt).normalize(),g.push(w.x,w.y,w.z),u.push(Z,1-v),S.push(m++)}x.push(S)}for(let H=0;H<s;H++)for(let S=0;S<r;S++){let v=x[S][H],D=x[S+1][H],K=x[S+1][H+1],Z=x[S][H+1];(t>0||S!==0)&&(c.push(v,D,Z),O+=3),(e>0||S!==r-1)&&(c.push(D,K,Z),O+=3)}h.addGroup(p,O,0),p+=O}function A(w){let Y=m,O=new Nt,B=new V,H=0,S=w===!0?t:e,v=w===!0?1:-1;for(let K=1;K<=s;K++)f.push(0,_*v,0),g.push(0,v,0),u.push(.5,.5),m++;let D=m;for(let K=0;K<=s;K++){let nt=K/s*l+a,ut=Math.cos(nt),tt=Math.sin(nt);B.x=S*tt,B.y=_*v,B.z=S*ut,f.push(B.x,B.y,B.z),g.push(0,v,0),O.x=ut*.5+.5,O.y=tt*.5*v+.5,u.push(O.x,O.y),m++}for(let K=0;K<s;K++){let Z=Y+K,nt=D+K;w===!0?c.push(nt,nt+1,Z):c.push(nt+1,nt,Z),H+=3}h.addGroup(p,H,w===!0?1:2),p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kn=class i extends hi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qn=class extends uo{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new uo().fromJSON(s))}return this}},lm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,f,g,u;if(n&&(r=pm(i,t,r,e)),i.length>80*e){a=h=i[0],l=c=i[1];for(let m=e;m<s;m+=e)f=i[m],g=i[m+1],f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>c&&(c=g);u=Math.max(h-a,c-l),u=u!==0?32767/u:0}return lr(r,o,e,a,l,u,0),o}};function fh(i,t,e,n,s){let r,o;if(s===Em(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Bl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Bl(r,i[r],i[r+1],o);return o&&yo(o,o.next)&&(ur(o),o=o.next),o}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(yo(e,e.next)||on(e.prev,e,e.next)===0)){if(ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vm(i,n,s,r);let a=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?um(i,n,s,r):hm(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),ur(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=dm(es(i),t,e),lr(i,t,e,n,s,r,2)):o===2&&fm(i,t,e,n,s,r):lr(es(i),t,e,n,s,r,1);break}}}function hm(i){let t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=s<r?s<o?s:o:r<o?r:o,f=a<l?a<h?a:h:l<h?l:h,g=s>r?s>o?s:o:r>o?r:o,u=a>l?a>h?a:h:l>h?l:h,m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=g&&m.y>=f&&m.y<=u&&Es(s,a,r,l,o,h,m.x,m.y)&&on(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function um(i,t,e,n){let s=i.prev,r=i,o=i.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,g=o.y,u=a<l?a<h?a:h:l<h?l:h,m=c<f?c<g?c:g:f<g?f:g,x=a>l?a>h?a:h:l>h?l:h,_=c>f?c>g?c:g:f>g?f:g,p=uc(u,m,t,e,n),R=uc(x,_,t,e,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=p&&w&&w.z<=R;){if(A.x>=u&&A.x<=x&&A.y>=m&&A.y<=_&&A!==s&&A!==o&&Es(a,c,l,f,h,g,A.x,A.y)&&on(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=u&&w.x<=x&&w.y>=m&&w.y<=_&&w!==s&&w!==o&&Es(a,c,l,f,h,g,w.x,w.y)&&on(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=p;){if(A.x>=u&&A.x<=x&&A.y>=m&&A.y<=_&&A!==s&&A!==o&&Es(a,c,l,f,h,g,A.x,A.y)&&on(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=R;){if(w.x>=u&&w.x<=x&&w.y>=m&&w.y<=_&&w!==s&&w!==o&&Es(a,c,l,f,h,g,w.x,w.y)&&on(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function dm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!yo(s,r)&&ph(s,n,n.next,r)&&hr(s,r)&&hr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ur(n),ur(n.next),n=i=r),n=n.next}while(n!==i);return es(n)}function fm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sm(o,a)){let l=mh(o,a);o=es(o,o.next),l=es(l,l.next),lr(o,t,e,n,s,r,0),lr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pm(i,t,e,n){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=fh(i,a,l,n,!1),h===h.next&&(h.steiner=!0),s.push(Mm(h));for(s.sort(mm),r=0;r<s.length;r++)e=gm(s[r],e);return e}function mm(i,t){return i.x-t.x}function gm(i,t){let e=xm(i,t);if(!e)return t;let n=mh(e,i);return es(n,n.next),es(e,e.next)}function xm(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let g=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=r&&g>n&&(n=g,s=e.x<e.next.x?e:e.next,g===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Es(o<h?r:n,o,l,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),hr(e,i)&&(f<c||f===c&&(e.x>s.x||e.x===s.x&&_m(s,e)))&&(s=e,c=f)),e=e.next;while(e!==a);return s}function _m(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function vm(i,t,e,n){let s=i;do s.z===0&&(s.z=uc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ym(s)}function ym(i){let t,e,n,s,r,o,a,l,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function uc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Es(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bm(i,t)&&(hr(i,t)&&hr(t,i)&&wm(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||yo(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function yo(i,t){return i.x===t.x&&i.y===t.y}function ph(i,t,e,n){let s=Or(on(i,t,e)),r=Or(on(i,t,n)),o=Or(on(e,n,i)),a=Or(on(e,n,t));return!!(s!==r&&o!==a||s===0&&Fr(i,e,t)||r===0&&Fr(i,n,t)||o===0&&Fr(e,i,n)||a===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Or(i){return i>0?1:i<0?-1:0}function bm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ph(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hr(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function wm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mh(i,t){let e=new dc(i.i,i.x,i.y),n=new dc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bl(i,t,e,n){let s=new dc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Em(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zl(t),kl(n,t);let o=t.length;e.forEach(zl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kl(n,e[l]);let a=lm.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ti=class i extends bn{constructor(t=new qn([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new tn(s,3)),this.setAttribute("uv",new tn(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:Tm,A,w=!1,Y,O,B,H;p&&(A=p.getSpacedPoints(c),w=!0,g=!1,Y=p.computeFrenetFrames(c,!1),O=new V,B=new V,H=new V),g||(_=0,u=0,m=0,x=0);let S=a.extractPoints(h),v=S.shape,D=S.holes;if(!ir.isClockWise(v)){v=v.reverse();for(let xt=0,wt=D.length;xt<wt;xt++){let N=D[xt];ir.isClockWise(N)&&(D[xt]=N.reverse())}}let Z=ir.triangulateShape(v,D),nt=v;for(let xt=0,wt=D.length;xt<wt;xt++){let N=D[xt];v=v.concat(N)}function ut(xt,wt,N){return wt||console.error("THREE.ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(wt,N)}let tt=v.length,ht=Z.length;function et(xt,wt,N){let ce,bt,Zt,At=xt.x-wt.x,fe=xt.y-wt.y,qt=N.x-xt.x,C=N.y-xt.y,y=At*At+fe*fe,J=At*C-fe*qt;if(Math.abs(J)>Number.EPSILON){let dt=Math.sqrt(y),yt=Math.sqrt(qt*qt+C*C),lt=wt.x-fe/dt,ie=wt.y+At/dt,Bt=N.x-C/yt,$t=N.y+qt/yt,Oe=((Bt-lt)*C-($t-ie)*qt)/(At*C-fe*qt);ce=lt+At*Oe-xt.x,bt=ie+fe*Oe-xt.y;let Et=ce*ce+bt*bt;if(Et<=2)return new Nt(ce,bt);Zt=Math.sqrt(Et/2)}else{let dt=!1;At>Number.EPSILON?qt>Number.EPSILON&&(dt=!0):At<-Number.EPSILON?qt<-Number.EPSILON&&(dt=!0):Math.sign(fe)===Math.sign(C)&&(dt=!0),dt?(ce=-fe,bt=At,Zt=Math.sqrt(y)):(ce=At,bt=fe,Zt=Math.sqrt(y/2))}return new Nt(ce/Zt,bt/Zt)}let ot=[];for(let xt=0,wt=nt.length,N=wt-1,ce=xt+1;xt<wt;xt++,N++,ce++)N===wt&&(N=0),ce===wt&&(ce=0),ot[xt]=et(nt[xt],nt[N],nt[ce]);let Ot=[],Jt,Ae=ot.concat();for(let xt=0,wt=D.length;xt<wt;xt++){let N=D[xt];Jt=[];for(let ce=0,bt=N.length,Zt=bt-1,At=ce+1;ce<bt;ce++,Zt++,At++)Zt===bt&&(Zt=0),At===bt&&(At=0),Jt[ce]=et(N[ce],N[Zt],N[At]);Ot.push(Jt),Ae=Ae.concat(Jt)}for(let xt=0;xt<_;xt++){let wt=xt/_,N=u*Math.cos(wt*Math.PI/2),ce=m*Math.sin(wt*Math.PI/2)+x;for(let bt=0,Zt=nt.length;bt<Zt;bt++){let At=ut(nt[bt],ot[bt],ce);Dt(At.x,At.y,-N)}for(let bt=0,Zt=D.length;bt<Zt;bt++){let At=D[bt];Jt=Ot[bt];for(let fe=0,qt=At.length;fe<qt;fe++){let C=ut(At[fe],Jt[fe],ce);Dt(C.x,C.y,-N)}}}let Re=m+x;for(let xt=0;xt<tt;xt++){let wt=g?ut(v[xt],Ae[xt],Re):v[xt];w?(B.copy(Y.normals[0]).multiplyScalar(wt.x),O.copy(Y.binormals[0]).multiplyScalar(wt.y),H.copy(A[0]).add(B).add(O),Dt(H.x,H.y,H.z)):Dt(wt.x,wt.y,0)}for(let xt=1;xt<=c;xt++)for(let wt=0;wt<tt;wt++){let N=g?ut(v[wt],Ae[wt],Re):v[wt];w?(B.copy(Y.normals[xt]).multiplyScalar(N.x),O.copy(Y.binormals[xt]).multiplyScalar(N.y),H.copy(A[xt]).add(B).add(O),Dt(H.x,H.y,H.z)):Dt(N.x,N.y,f/c*xt)}for(let xt=_-1;xt>=0;xt--){let wt=xt/_,N=u*Math.cos(wt*Math.PI/2),ce=m*Math.sin(wt*Math.PI/2)+x;for(let bt=0,Zt=nt.length;bt<Zt;bt++){let At=ut(nt[bt],ot[bt],ce);Dt(At.x,At.y,f+N)}for(let bt=0,Zt=D.length;bt<Zt;bt++){let At=D[bt];Jt=Ot[bt];for(let fe=0,qt=At.length;fe<qt;fe++){let C=ut(At[fe],Jt[fe],ce);w?Dt(C.x,C.y+A[c-1].y,A[c-1].x+N):Dt(C.x,C.y,f+N)}}}mt(),Rt();function mt(){let xt=s.length/3;if(g){let wt=0,N=tt*wt;for(let ce=0;ce<ht;ce++){let bt=Z[ce];Xt(bt[2]+N,bt[1]+N,bt[0]+N)}wt=c+_*2,N=tt*wt;for(let ce=0;ce<ht;ce++){let bt=Z[ce];Xt(bt[0]+N,bt[1]+N,bt[2]+N)}}else{for(let wt=0;wt<ht;wt++){let N=Z[wt];Xt(N[2],N[1],N[0])}for(let wt=0;wt<ht;wt++){let N=Z[wt];Xt(N[0]+tt*c,N[1]+tt*c,N[2]+tt*c)}}n.addGroup(xt,s.length/3-xt,0)}function Rt(){let xt=s.length/3,wt=0;Qt(nt,wt),wt+=nt.length;for(let N=0,ce=D.length;N<ce;N++){let bt=D[N];Qt(bt,wt),wt+=bt.length}n.addGroup(xt,s.length/3-xt,1)}function Qt(xt,wt){let N=xt.length;for(;--N>=0;){let ce=N,bt=N-1;bt<0&&(bt=xt.length-1);for(let Zt=0,At=c+_*2;Zt<At;Zt++){let fe=tt*Zt,qt=tt*(Zt+1),C=wt+ce+fe,y=wt+bt+fe,J=wt+bt+qt,dt=wt+ce+qt;ye(C,y,J,dt)}}}function Dt(xt,wt,N){l.push(xt),l.push(wt),l.push(N)}function Xt(xt,wt,N){pe(xt),pe(wt),pe(N);let ce=s.length/3,bt=R.generateTopUV(n,s,ce-3,ce-2,ce-1);ze(bt[0]),ze(bt[1]),ze(bt[2])}function ye(xt,wt,N,ce){pe(xt),pe(wt),pe(ce),pe(wt),pe(N),pe(ce);let bt=s.length/3,Zt=R.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);ze(Zt[0]),ze(Zt[1]),ze(Zt[3]),ze(Zt[1]),ze(Zt[2]),ze(Zt[3])}function pe(xt){s.push(l[xt*3+0]),s.push(l[xt*3+1]),s.push(l[xt*3+2])}function ze(xt){r.push(xt.x),r.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Am(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ho[s.type]().fromJSON(s)),new i(n,t.options)}},Tm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new Nt(r,o),new Nt(a,l),new Nt(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],g=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],_=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new Nt(o,1-l),new Nt(h,1-f),new Nt(g,1-m),new Nt(x,1-p)]:[new Nt(a,1-l),new Nt(c,1-f),new Nt(u,1-m),new Nt(_,1-p)]}};function Am(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ns=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],f=new V,g=new V,u=[],m=[],x=[],_=[];for(let p=0;p<=n;p++){let R=[],A=p/n,w=0;p===0&&o===0?w=.5/e:p===n&&l===Math.PI&&(w=-.5/e);for(let Y=0;Y<=e;Y++){let O=Y/e;f.x=-t*Math.cos(s+O*r)*Math.sin(o+A*a),f.y=t*Math.cos(o+A*a),f.z=t*Math.sin(s+O*r)*Math.sin(o+A*a),m.push(f.x,f.y,f.z),g.copy(f).normalize(),x.push(g.x,g.y,g.z),_.push(O+w,1-A),R.push(h++)}c.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){let A=c[p][R+1],w=c[p][R],Y=c[p+1][R],O=c[p+1][R+1];(p!==0||o>0)&&u.push(A,w,O),(p!==n-1||l<Math.PI)&&u.push(w,Y,O)}this.setIndex(u),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends bn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new V,f=new V,g=new V;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let x=m/s*r,_=u/n*Math.PI*2;f.x=(t+e*Math.cos(_))*Math.cos(x),f.y=(t+e*Math.cos(_))*Math.sin(x),f.z=e*Math.sin(_),a.push(f.x,f.y,f.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),g.subVectors(f,c).normalize(),l.push(g.x,g.y,g.z),h.push(m/s),h.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,_=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,R=(s+1)*u+m;o.push(x,_,R),o.push(_,p,R)}this.setIndex(o),this.setAttribute("position",new tn(a,3)),this.setAttribute("normal",new tn(l,3)),this.setAttribute("uv",new tn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fo=class i extends bn{constructor(t=new co(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,h=new Nt,c=new V,f=[],g=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new tn(f,3)),this.setAttribute("normal",new tn(g,3)),this.setAttribute("uv",new tn(u,2));function x(){for(let A=0;A<e;A++)_(A);_(r===!1?e:0),R(),p()}function _(A){c=t.getPointAt(A/e,c);let w=o.normals[A],Y=o.binormals[A];for(let O=0;O<=s;O++){let B=O/s*Math.PI*2,H=Math.sin(B),S=-Math.cos(B);l.x=S*w.x+H*Y.x,l.y=S*w.y+H*Y.y,l.z=S*w.z+H*Y.z,l.normalize(),g.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let A=1;A<=e;A++)for(let w=1;w<=s;w++){let Y=(s+1)*(A-1)+(w-1),O=(s+1)*A+(w-1),B=(s+1)*A+w,H=(s+1)*(A-1)+w;m.push(Y,O,H),m.push(O,B,H)}}function R(){for(let A=0;A<=e;A++)for(let w=0;w<=s;w++)h.x=A/e,h.y=w/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sn=class extends Qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},is=class extends sn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Br(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,a=2*e-n;break;case Gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*n-e;break;case Gc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,_=x*m,p=-g*_+2*g*x-g*m,R=(1+g)*_+(-1.5-2*g)*x+(-.5+g)*m+1,A=(-1-u)*_+(1.5+u)*x+.5*m,w=u*_-u*x;for(let Y=0;Y!==a;++Y)r[Y]=p*o[c+Y]+R*o[h+Y]+A*o[l+Y]+w*o[f+Y];return r}},pc=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),f=1-c;for(let g=0;g!==a;++g)r[g]=o[h+g]*f+o[l+g]*c;return r}},mc=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cm(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*n,g=f-n,u=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[g+m]||x!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,g=o*n;for(let u=0;u!==n;++u)e[g+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ha;var ss=class extends ei{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Wr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends ei{};gc.prototype.ValueTypeName="color";var xc=class extends ei{};xc.prototype.ValueTypeName="number";var _c=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Oi.slerpFlat(r,0,o,h-a,o,h,l);return r}},po=class extends ei{InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends ei{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Wr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends ei{};vc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,g=h.length;f<g;f+=2){let u=h[f],m=h[f+1];if(u.global&&(u.lastIndex=0),u.test(c))return m}return null}}},Rm=new yc,Mc=class{constructor(t){this.manager=t!==void 0?t:Rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends In{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fr=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ea=new je,Vl=new V,Hl=new V,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vl),Hl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hl),e.updateMatrixWorld(),ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Gl=new je,Ks=new V,na=new V,Sc=class extends mo{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ks),na.copy(n.position),na.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(na),n.updateMatrixWorld(),s.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Gl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl)}},ui=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bc=class extends mo{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var go=class extends bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Nc="\\[\\]\\.:\\/",Im=new RegExp("["+Nc+"]","g"),Fc="[^"+Nc+"]",Pm="[^"+Nc.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Dm=/(WCOD+)?/.source.replace("WCOD",Pm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Fm=new RegExp("^"+Lm+Dm+Um+Nm+"$"),Om=["material","materials","bones","map"],wc=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Fm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=wc;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vm=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Mo=class extends ji{constructor(){super();let t=new zn;t.deleteAttribute("uv");let e=new sn({side:An}),n=new sn,s=new ui(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Pt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Pt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Pt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new Pt(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new Pt(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let f=new Pt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Pt(t,Vs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let u=new Pt(t,Vs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let m=new Pt(t,Vs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new Pt(t,Vs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let _=new Pt(t,Vs(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let p=new Pt(t,Vs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Vs(i){let t=new Fn;return t.color.setScalar(i),t}var Ee=(i,t,e)=>i+(t-i)*e,ni=(i,t,e)=>Math.min(e,Math.max(t,i)),ke=(i,t,e)=>{let n=ni((e-i)/(t-i),0,1);return n*n*(3-2*n)},Pn=Math.hypot,gh=(i,t,e,n,s,r)=>{let o=Pn(i/n,t/s,e/r),a=Pn(i/n/n,t/s/s,e/r/r);return a<1e-6?-Math.min(n,s,r):o*(o-1)/a},xh=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},cs=(i,t=.12)=>{let e=i.map(n=>n[0]==="e"?{e:1,p:n.slice(1,7),k:n[7]??t}:{p:n.slice(1,9),k:n[9]??t});return(n,s,r)=>{let o=9;for(let a of e){let l=a.p,h;if(a.e)h=gh(n-l[0],s-l[1],r-l[2],l[3],l[4],l[5]);else{let c=l[4]-l[0],f=l[5]-l[1],g=l[6]-l[2],u=ni(((n-l[0])*c+(s-l[1])*f+(r-l[2])*g)/(c*c+f*f+g*g),0,1);h=Pn(n-l[0]-c*u,s-l[1]-f*u,r-l[2]-g*u)-Ee(l[3],l[7],u)}o=o>8?h:xh(o,h,a.k)}return o}};function Hs(i,t,e){let n=[0,1,2].map(o=>Math.ceil((t[o+3]-t[o])/e)+1),s=new Float32Array(n[0]*n[1]*n[2]),r=0;for(let o=0;o<n[2];o++)for(let a=0;a<n[1];a++)for(let l=0;l<n[0];l++)s[r++]=i(t[0]+l*e,t[1]+a*e,t[2]+o*e);return{f:i,b:t,h:e,n,v:s}}function di(i,t,e){let{f:n,b:s,h:r,n:o,v:a}=i,[l,h,c]=o,f=new Int32Array(a.length).fill(-1),g=[],u=[],m=(S,v,D)=>S+l*(v+h*D),x=[];for(let S=0;S<8;S++)x.push([S&1,S>>1&1,S>>2&1]);let _=[];for(let S=0;S<8;S++)for(let v of[1,2,4])S&v||_.push([S,S|v]);let p=new Float32Array(8);for(let S=0;S<c-1;S++)for(let v=0;v<h-1;v++)for(let D=0;D<l-1;D++){let K=0;for(let ht=0;ht<8;ht++)p[ht]=a[m(D+x[ht][0],v+x[ht][1],S+x[ht][2])]-t,p[ht]<0&&(K|=1<<ht);if(!K||K===255)continue;let Z=0,nt=0,ut=0,tt=0;for(let[ht,et]of _)if(p[ht]<0!=p[et]<0){let ot=p[ht]/(p[ht]-p[et]);Z+=Ee(x[ht][0],x[et][0],ot),nt+=Ee(x[ht][1],x[et][1],ot),ut+=Ee(x[ht][2],x[et][2],ot),tt++}f[m(D,v,S)]=g.length/3,g.push(s[0]+(D+Z/tt)*r,s[1]+(v+nt/tt)*r,s[2]+(S+ut/tt)*r)}let R=(S,v,D,K,Z)=>{S<0||v<0||D<0||K<0||(Z?u.push(S,D,v,S,K,D):u.push(S,v,D,S,D,K))};for(let S=1;S<c-1;S++)for(let v=1;v<h-1;v++)for(let D=1;D<l-1;D++){let K=a[m(D,v,S)]<t;K!==a[m(D+1,v,S)]<t&&R(f[m(D,v-1,S-1)],f[m(D,v,S-1)],f[m(D,v,S)],f[m(D,v-1,S)],!K),K!==a[m(D,v+1,S)]<t&&R(f[m(D-1,v,S-1)],f[m(D-1,v,S)],f[m(D,v,S)],f[m(D,v,S-1)],!K),K!==a[m(D,v,S+1)]<t&&R(f[m(D-1,v-1,S)],f[m(D,v-1,S)],f[m(D,v,S)],f[m(D-1,v,S)],!K)}let A=g.length/3,w=new Float32Array(A*3),Y=new Float32Array(A),O=new Float32Array(A*3),B=r*.6;for(let S=0;S<A;S++){let v=g[S*3],D=g[S*3+1],K=g[S*3+2],Z=n(v+B,D,K)-n(v-B,D,K),nt=n(v,D+B,K)-n(v,D-B,K),ut=n(v,D,K+B)-n(v,D,K-B),tt=Pn(Z,nt,ut)||1;Z/=tt,nt/=tt,ut/=tt,w.set([Z,nt,ut],S*3);let ht=e(v,D,K,Z,nt,ut);Y[S]=ht[0],O.set(ht[1]||[1,1,1],S*3),ht[2]&&(g[S*3]+=Z*ht[2],g[S*3+1]+=nt*ht[2],g[S*3+2]+=ut*ht[2])}let H=new bn;return H.setAttribute("position",new dn(new Float32Array(g),3)),H.setAttribute("normal",new dn(w,3)),H.setAttribute("aLen",new dn(Y,1)),H.setAttribute("color",new dn(O,3)),H.setIndex(u),H}var Bm=[1,.56,.55],zm=[.2,.03,.04],km="float paw(vec2 q){float d=length((q-vec2(0.,-.30))/vec2(.50,.40))-1.;d=min(d,length((q-vec2(-.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(-.23,.50))/vec2(.20,.29))-1.);d=min(d,length((q-vec2(.23,.50))/vec2(.20,.29))-1.);return d;}";function Ym(i,t={}){let e=new io({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!!t.keep});e.outputColorSpace=Nn,e.toneMapping=Tc,e.toneMappingExposure=.92,e.shadowMap.enabled=!0,e.shadowMap.type=Ec;let n=new ji,s=new Fs(e);n.environment=s.fromScene(new Mo,.05).texture,n.environmentIntensity=.5,s.dispose();let r=new Tn(26,1,.1,40),o=new os(16773604,2.3);o.position.set(-2.2,5.2,5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=7,o.shadow.bias=-.001,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-2,right:2,top:3,bottom:-1.4,near:1,far:12});let a=new os(16730698,1.7);a.position.set(3.4,2.2,-3.4);let l=new os(16765136,.8);l.position.set(-3.5,2.4,-3),n.add(o,a,l,new fr(16777215,5913148,.55));let h=(d,M=.5,L={})=>new is({color:d,roughness:M,...L}),c={red:h(11013138,.6),gloss:h(11799828,.3,{clearcoat:.6}),black:h(526346,.16,{clearcoat:1}),nose:h(854796,.34,{clearcoat:.6}),eye:h(787716,.3),iris:h(4858898,.25),tongue:h(14831708,.42,{clearcoat:.4}),pad:h(15765394,.6),white:h(16250354,.35,{clearcoat:.4}),glint:new Fn({color:16777215}),line:new sn({color:2757906,roughness:.6}),gold:new sn({color:15906354,metalness:.85,roughness:.25}),steel:new sn({color:10133674,metalness:.8,roughness:.3}),mat:h(2895155,.85),leaf:h(4168228,.55),leaf2:h(6797619,.55),carrot:h(15624732,.5),fry:h(16037164,.5),bun:h(14255407,.42,{clearcoat:.3}),crisp:h(12148763,.5,{clearcoat:.35}),meat:h(5909014,.7),cheese:h(16762414,.4),tom:h(13181464,.4),wood:h(11035182,.6),box:h(14863270,.75),cream:h(16773350,.45),cake:h(10820898,.6),tea:h(13208149,.25,{clearcoat:.6}),pearl:h(2298380,.25),clear:h(16777215,.1,{transparent:!0,opacity:.25,depthWrite:!1}),spark:new Fn({color:16766474}),heart:new sn({color:12584976,emissive:10487308,emissiveIntensity:.35,roughness:.35}),dash:new Fn({color:16756768}),speed:new Fn({color:15263982})},f=new ns(1,28,20),g=new Set([f]),u=(d,M,L,E,T,I,P,F,z)=>{let st=new Pt(f,d);return st.position.set(M,L,E),st.scale.set(T,I,P),z&&st.rotation.set(...z),st.castShadow=!0,st.receiveShadow=!d.isMeshBasicMaterial,F.add(st),st},m=(d,M,L,E,T,I,P,F,z,st=32)=>{let q=new Pt(new hi(T,I,P,st),d);return q.position.set(M,L,E),z&&q.rotation.set(...z),q.castShadow=q.receiveShadow=!0,F.add(q),q},x=(d,M,L,E,T,I,P,F,z)=>{let st=new Pt(new zn(T,I,P),d);return st.position.set(M,L,E),z&&st.rotation.set(...z),st.castShadow=st.receiveShadow=!0,F.add(st),st},_=(d,M,L,E)=>{let T=new Pt(new fo(new ts(M.map(I=>new V(...I))),Math.max(20,M.length*4),L,M.length>30?6:10),d);return T.castShadow=!0,E.add(T),T},p=(d,M,L,E,T,I,P)=>{let F=new Mt;for(let[z,st,q,pt]of[[0,-.3,.5,.4],[-.6,.1,.19,.27],[.6,.1,.19,.27],[-.23,.5,.2,.29],[.23,.5,.2,.29]])u(d,z*T,st*T,0,q*T,pt*T,.05*T,F);return F.position.set(M,L,E),P&&F.rotation.set(...P),I.add(F),F},R="attribute float aLen;attribute float aShell;varying float vH;varying vec3 vB;varying float vL;uniform vec3 uComb;uniform float uT;",A="float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}",w={value:0},Y=(d,M,L)=>{let E=new sn({color:16775925,roughness:.86,vertexColors:!0}),T={value:new V(...M)};return E.onBeforeCompile=I=>{I.uniforms.uComb=T,I.uniforms.uT=w,I.vertexShader=(d?R:R.replace("attribute float aShell;",""))+A+`
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vB=position;vL=aLen;${d?"vH=aShell;float cl=.62+.55*ns(position*9.);vec3 cb=uComb+.35*(vec3(ns(position*6.+3.),ns(position*6.+9.),ns(position*6.+15.))-.5)*2.;transformed+=(normal*vH+cb*vH*vH+vec3(.05,0.,.02)*sin(uT*1.6+position.y*4.)*vH*vH)*aLen*cl;":"vH=0.;transformed-=normal*.004;"}`),I.fragmentShader="varying float vH;varying vec3 vB;varying float vL;"+A+`
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float fl=smoothstep(.0,.07,vL);${d?`vec3 q=vB*${L.toFixed(1)};vec3 c=floor(q);float r=hs(c),r2=hs(c+7.3);vec3 o=vec3(.32)+.36*vec3(r,r2,hs(c+3.1));float d=length(fract(q)-o),tip=.45+.55*r2;float rad=.74*(1.-pow(vH/tip,2.2));if(vH>tip||d>rad)discard;`:""}
        vec3 root=mix(vec3(1.),vec3(.97,.87,.84),fl);diffuseColor.rgb*=mix(root,vec3(1.04),pow(vH,.5));`)},E.customProgramCacheKey=()=>"fur"+(d?1:0)+L,E},O={n:16},B=[];function H(d,M,L,E,T=30){let I=new Mt,P=new Pt(d,Y(0,L,T));if(P.castShadow=P.receiveShadow=!0,I.add(P),M){let F=new go,z=d.attributes.aLen.array,st=d.index.array,q=[];for(let It of["position","normal","aLen","color"])F.setAttribute(It,d.attributes[It]);for(let It=0;It<st.length;It+=3)z[st[It]]+z[st[It+1]]+z[st[It+2]]>.02&&q.push(st[It],st[It+1],st[It+2]);F.setIndex(q);let pt=new so(new Float32Array(M),1);F.setAttribute("aShell",pt);let vt=new Pt(F,Y(1,L,T));vt.receiveShadow=!0,vt.frustumCulled=!1,I.add(vt);let Ct={n:M,lod(It){let Yt=Math.max(4,Math.round(M*It));for(let ee=0;ee<Yt;ee++)pt.array[ee]=(ee+1)/Yt;pt.needsUpdate=!0,F.instanceCount=Yt}};Ct.lod(O.k||1),B.push(Ct)}return E.add(I),I}let S=(d,M,L,E,T,I)=>{let P=new is({color:16777215,roughness:.7,sheen:.2,sheenRoughness:.5,sheenColor:new Le(5592412),side:Sn});P.onBeforeCompile=z=>{z.vertexShader=`attribute float aLen;varying float vE;varying vec3 vB;varying vec3 vO;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aLen;vB=position;vO=normal;`);let st=q=>{let pt=new Le(q);return`vec3(${pt.r.toFixed(4)},${pt.g.toFixed(4)},${pt.b.toFixed(4)})`};z.fragmentShader=`varying float vE;varying vec3 vB;varying vec3 vO;${km}
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vE<0.)discard;vec3 bc=${st(M)};${T.map(({c:q,r:pt,u:vt,s:Ct})=>`{vec3 w=vB-vec3(${q.map(It=>It.toFixed(3))});vec3 R=vec3(${pt.map(It=>It.toFixed(3))}),U=vec3(${vt.map(It=>It.toFixed(3))});float d=paw(vec2(dot(w,R),dot(w,U))/${Ct.toFixed(3)});if(dot(vO,cross(R,U))>.1)bc=mix(vec3(.9),bc,smoothstep(-.06,.06,d));}`).join("")}diffuseColor.rgb=mix(${st(L)},bc,smoothstep(${(E-.006).toFixed(4)},${(E+.006).toFixed(4)},vE));`)},P.customProgramCacheKey=()=>"cl"+M+L+E+JSON.stringify(T);let F=new Pt(d,P);return F.castShadow=F.receiveShadow=!0,I.add(F),F},v=(d,M)=>.268+.1*M-.06*Math.abs(d);function D(d,M,L,E,T){let I=1+.16*M,P=cs([["e",0,.05,-.02,.46,.43,.43],["e",.17,-.13,.03,.34*I,.31,.33,.2],["e",-.17,-.13,.03,.34*I,.31,.33,.2],["e",0,-.4,-.02,.36*T,.32*T,.34*T,.25],["e",0,-.055,.37,.175,.125,.19,.12],["e",.075,-.095,.505,.1,.08,.09,.05],["e",-.075,-.095,.505,.1,.08,.09,.05],["e",0,-.285,.39,.125,.055,.15,.07]],.15),F=cs([["c",.275,.34,-.06,.17,.34,.545,-.07,.07],["c",-.275,.34,-.06,.17,-.34,.545,-.07,.07]],.01),z=($,rt,St)=>F($,rt,St<-.07?St:-.07+(St+.07)*1.5),st=($,rt,St)=>{let U=rt-Math.abs($)*.42+.005;return gh($,U+.205,St-.5,.165,.082,.19)},pt=Hs(($,rt,St)=>{let U=xh(P($,rt,St),z($,rt,St),.07),k=-st($,rt,St),it=Math.max(.03-Math.abs(U-k),0)/.03;return Math.max(U,k)+it*it*.0075},[-.84,-.84,-.62,.84,.8,.72],.034),vt=di(pt,0,($,rt,St,U,k,it)=>{let Ft=Math.abs($),gt=st($,rt,St),ue=z($,rt,St)<.02&&rt>.36;if(gt<.016&&St>.28&&gt>-.05)return[0,zm];if(ue){let He=Ft-Ee(.275,.355,(rt-.34)/.27),he=it>.45&&Math.abs(He)<.1*(1-(rt-.34)/.32)&&rt>.36;return[he?.012:.06,he?Bm:null]}let Me=ke(.2,.44,St)*ke(.42,.22,Ft)*ke(-.36,-.18,rt),Ue=ke(.36,.48,St)*ke(-.42,-.3,rt),Se=Ee(.165,.05,Me);Se=Ee(Se,.016,Ue),Se*=Ee(1,.45,ke(.12,.32,rt)),rt<-.28&&(Se=Ee(.165,.2,ke(-.28,-.6,rt))*(Ue>.5?.1:1)),Math.abs(rt-v($,St))<.1&&(Se=0);let hn=ke(.3,.05,Pn(Ft-.175,(rt-.06)*1.1,St>.1?0:1));return[Se*Ee(1,.55,hn)]}),Ct=H(vt,20,[0,-.62,-.1],d,28),It=di(pt,.012,($,rt,St)=>{let k=Math.abs(rt-v($,St)),it=.084-k;return[z($,rt,St)<0&&rt>.33?-.1:it,null,.012+.04*Math.sqrt(Math.max(0,1-(k/.084)**2))]});S(It,10225164,9045258,.006,[],d),u(c.nose,0,.012,.6,.078,.055,.052,d,[-.2,0,0]),u(c.glint,-.022,.045,.64,.016,.007,.005,d),_(c.line,[[0,-.03,.598],[0,-.075,.6],[0,-.1,.59]],.006,d);let Yt=new Mt;Yt.position.set(0,-.225,.38),d.add(Yt),u(c.tongue,0,.006,.08,.082,.026,.13,Yt,[.12,0,0]),u(c.tongue,0,-.035,.18,.07,.07,.022,Yt,[-.25,0,0]);for(let $ of[1,-1]){let rt=new Pt(new kn(.009,.024,8),c.white);rt.position.set($*.088,-.138,.565),rt.rotation.x=Math.PI,d.add(rt)}let ee=[];for(let $ of[1,-1]){let rt=new Mt;if(rt.position.set($*.182,.078,.385),rt.rotation.set(-.12,$*.38,0),L||rt.scale.setScalar(.84),d.add(rt),L){let St=[];for(let U=0;U<=8;U++){let k=U/8*2-1;St.push([k*.085,(L==="sleep"?-.03:.038)*(1-k*k),.045-.02*k*k])}_(c.line,St,.0135,rt)}else E||(u(c.line,0,.004,0,.092,.104,.034,rt),u(c.eye,0,0,.008,.082,.094,.04,rt),u(c.iris,0,-.044,.014,.046,.034,.032,rt),u(c.glint,.022,.036,.042,.019,.021,.007,rt),u(c.glint,-.026,-.032,.043,.008,.009,.005,rt),ee.push(rt));_(c.line,[[-.03,0,0],[0,.012,.006],[.03,.004,0]],.0055,d).position.set($*.17,.182+(L?-.01:0),.425)}return{eyes:ee,jaw:Yt,hair:Ct,S:pt}}let K=(d,M,L)=>{let E=new Mt;d.add(E);for(let T of[1,-1]){let I=new qn,P=.125,F=.082;I.moveTo(-P,F*.8),I.quadraticCurveTo(-P,F,-P+.03,F),I.lineTo(P-.03,F),I.quadraticCurveTo(P,F,P,F*.7),I.quadraticCurveTo(P*.95,-F,P*.25,-F),I.lineTo(-P*.35,-F),I.quadraticCurveTo(-P*.95,-F*.9,-P,F*.8);let z=new Pt(new ti(I,{depth:.02,bevelSize:.01,bevelThickness:.01,bevelSegments:3,curveSegments:14}),M);z.position.set(T*.165,.085,.475),z.scale.x=T,T<0&&(z.material=M),z.rotation.set(-.05,T*.3,0),z.castShadow=!0,E.add(z),_(L,[[T*.275,.135,.46],[T*.42,.15,.25],[T*.5,.14,0]],.013,E),x(c.glint,T*.165-.035,.118,.516,.055,.01,.002,E,[0,T*.3,.5])}return _(L,[[-.06,.13,.512],[0,.145,.535],[.06,.13,.512]],.012,E),E},Z=(d,M,L,E,T={})=>{let I=new Mt;I.position.set(...M),d.add(I);let P=[];for(let rt=0;rt<L.length-1;rt++)P.push(["c",...L[rt],...L[rt+1],.08]);let[F,z,st,q,pt,vt]=E;P.push(["e",...E,.09]);let Ct=T.toe||[0,0,1],It=T.side||[1,0,0];for(let rt of[-1,0,1])P.push(["e",F+Ct[0]*vt*.62+It[0]*rt*q*.52,z+Ct[1]*vt*.62-pt*(T.sit?-.1:.18)+It[1]*rt*q*.52,st+Ct[2]*vt*.62+It[2]*rt*q*.52,q*.36,q*.38,q*.42,.025]);T.more&&P.push(...T.more);let Yt=cs(P,.08),ee=[9,9,9,-9,-9,-9];for(let rt of P){let St=(U,k)=>{for(let it=0;it<3;it++)ee[it]=Math.min(ee[it],U[it]-k-.08),ee[it+3]=Math.max(ee[it+3],U[it]+k+.08)};rt[0]==="e"?St(rt.slice(1,4),Math.max(rt[4],rt[5],rt[6])):(St(rt.slice(1,4),rt[4]),St(rt.slice(5,8),rt[8]))}let $=Hs(Yt,ee,T.h||.03);return H(di($,0,(rt,St,U)=>{let k=Pn(rt-F,St-z,U-st);return[Ee(.022,T.len||.06,ke(q,q+.35,k))]}),8,[0,-.5,0],I,34),I},nt=(d,M,L,E,T,I)=>{let P=new Mt;P.position.set(M,L,E),P.rotation.set(...I),d.add(P),u(c.pad,0,-.05*T,0,.095*T,.075*T,.03*T,P);for(let[F,z]of[[-.1,.055],[-.036,.105],[.036,.105],[.1,.055]])u(c.pad,F*T,z*T,0,.03*T,.037*T,.022*T,P);return P},ut=(d,M,L,E)=>{let T=new Mt;T.position.set(...M),d.add(T);let I=cs([["c",0,0,0,.1,0,L*.8,-L*.55,L*.6],["e",0,L*1.05,-L*.35,L*.62,L*.66,L*.62]],.15),P=Hs(I,[-L,-.2,-L*1.5,L,L*1.95,L*.6],.05);return H(di(P,0,(F,z)=>[E*ke(-.05,L*.6,z)+.03]),18,[0,.05,-.15],T,24),T},tt=new Mt,ht=new Mt,et=new Mt;n.add(tt,et),tt.add(ht);let ot=null,Ot={bow:0,medal:0,glasses:0,phones:0,cape:0,crown:0},Jt=[],Ae={hi:[[.34,.46,.22],[.3,-.02,.14],[.1,-.52,.5],[-.12,-.3,.2]],flag:[[.3,.26,.34],[.26,-.14,.22],[.1,-.52,.5],[-.12,-.3,.2]],sit:[[-.16,-.6,.74],[.12,-.4,.34],[.16,-.6,.74],[-.12,-.4,.34]],lift:[[.1,-.02,.56],[.2,-.26,.26],[-.1,-.02,.56],[-.2,-.26,.26]],work:[[.26,-.1,.44],[.24,-.28,.22],[.1,-.52,.5],[-.12,-.3,.2]]},Re=Ae[t.pose],mt={none:.2,cheer:.15,hungry:.22,full:.25,eat:.25,sleep:.22,doze:.25,ready:.2,gym:.22,hiit:.15,yoga:.25,bike:.95,row:1,ellip:.85,swim:.95,pilates:1,run:.75,walk:.6,hike:.6,stairs:1,golf:.2,dance:.1,muay:.55,other:.1},Rt=[.62,.68,.42,.72,.3,.22];function Qt(d){d.traverse(M=>{M.geometry&&!g.has(M.geometry)&&M.geometry.dispose(),M.material?.customProgramCacheKey&&/fur|cl/.test(M.material.customProgramCacheKey())&&M.material.dispose()}),d.clear()}function Dt(d,M,L,E,T){Qt(ht),Qt(et);for(let U of[...tt.children])U!==ht&&(Qt(U),tt.remove(U));if(B.length=0,Jt=[],E){ye(d,M,E,T),jt(E);return}let I=new Mt,P=new Mt,F=new Mt;ht.add(I),tt.add(P);let z={form:d,body:I,props:P,headG:F,limbs:[],fat:M};ot=z,I.add(F);let st=d>=4,q=[],pt,vt,Ct=[],It,Yt;if(st){let U=d===5,k=U?1.2+.22*M:Re?.76:.9+.14*M,it=.66*k,Ft=U?.74+.03*M:.66,gt=.6*k;q.push(["e",0,Ft-.02,0,it,Ft,gt],["e",0,1.22,0,.46*(U?1.34+.1*M:Re?.92:1.05),.42,.42*(U?1.2:1),.25]);let ue=[0,U?2.04:1.94,.1];F.position.set(...ue),z.head=D(F,U?1.5+.5*M:Re?.35:.8+.4*M,!Re,!1,U?1.16:1.05),F.scale.setScalar(U?1.08:1.02),F.rotation.set(-.08,.05,.05),pt=[-it-.12,-.06,-gt-.1,it+.12,1.72,gt+.14];let Me=(U?.56:.42)+.04*M,Ue=1.28;It=U?.86:.4,vt=(he,Kt,be)=>{let we=Math.abs(he),ne=Pn(Kt-Ue+.02,be-.06)-.2,ge=Pn(he*.9,Kt-1.84,be-.16)-.44;return Math.min(Kt-It-.1*(he/it)**2+(U?.06*be:0),we>.25?ne:1,ge)},Yt=()=>.06,Ct=[{c:[U?0:.22,U?1.13:.72,gt],r:[1,0,0],u:[0,.97,U?-.24:.1],s:U?.125:.1},{c:[0,1.02,-gt],r:[-1,0,0],u:[0,1,0],s:.12}];let Se=U?.165:.135,Ye=gt*(U?.86:.8);for(let he of[1,-1]){let Kt=U?[he*.02,.1,Ye+.1]:he>0?[.04,.06,Ye+.02]:[.2,-.36,Ye+.08],be=Re?Re[he>0?1:3]:[he*.2,U?-.22:-.28,Ye*.45];Re&&Kt.splice(0,3,...Re[he>0?0:2]);let we=Z(I,[he*Me,Ue,.04],[[0,0,0,Se*1.25],[...be,Se*1.05],[Kt[0],Kt[1]-.03,Kt[2]-.06,Se*.86]],[...Kt,Se*.98,Se*.92,Se*.95],{len:.06,toe:[he*-.25,.25,.9],sit:1});we.userData={k:he,arm:1},z.limbs.push(we);let ne=new Mt;ne.position.set(...Kt),we.add(ne),we.userData.hand=ne}for(let he of[1,-1]){let Kt=it*.58,be=he*(U?.22:.2),we=gt*.62+(U?.3:.34),ne=Z(I,[he*Kt,.26,gt*.35],[[0,.02,0,U?.25:.215],[be*.7,0,we*.55,U?.2:.175],[be,0,we,.13]],[be,.05,we+.02,.175,.205,.115],{len:.05,toe:[0,.86,.3],sit:1});ne.userData={k:he,foot:1},z.limbs.push(ne),nt(ne,be,.045,we+.125,1.25,[-.1,he*.12,0])}z.tail=ut(I,[0,.32,-gt*.82],.42,.25),z.tail.rotation.x=-.5;let hn=z.limbs[0].userData.hand,He=z.limbs[1].userData.hand;if(Re){let he=t.pose;if(he==="hi"&&(hn.rotation.set(-.2,.1,-.25),nt(hn,0,0,.125,.85,[0,0,0])),he==="flag"){let Kt=new Mt;Kt.position.set(0,0,.09),Kt.rotation.z=-.1,hn.add(Kt),m(c.steel,0,.38,0,.022,.022,1.5,Kt),u(c.gold,0,1.15,0,.05,.05,.05,Kt);let be=new qn;be.moveTo(0,0),be.quadraticCurveTo(.3,.1,.62,0),be.lineTo(.52,-.22),be.lineTo(.62,-.44),be.quadraticCurveTo(.3,-.34,0,-.44);let we=new Pt(new ti(be,{depth:.02,bevelEnabled:!1}),c.gloss);we.position.set(.02,1.1,-.01),we.castShadow=!0,Kt.add(we),p(c.white,.29,.9,.016,.12,Kt)}if(he==="sit"){let Kt=new Mt;Kt.position.set(0,.5,.92),P.add(Kt),x(c.steel,0,0,0,.8,.035,.46,Kt),x(c.steel,0,.25,.26,.8,.5,.03,Kt,[.22,0,0]),p(c.white,0,.25,.28,.1,Kt,[.22,0,0])}if(he==="lift"){let Kt=new Mt;Kt.position.set(0,1.28,.68),I.add(Kt),m(c.steel,0,0,0,.028,.028,2.5,Kt,[0,0,Math.PI/2]);for(let be of[1,-1])m(c.gloss,be*.92,0,0,.32,.32,.09,Kt,[0,0,Math.PI/2]),m(c.black,be*1.02,0,0,.25,.25,.08,Kt,[0,0,Math.PI/2]),m(c.steel,be*1.1,0,0,.06,.06,.06,Kt,[0,0,Math.PI/2])}if(he==="work"){let Kt=new Mt;Kt.position.set(.02,0,.09),hn.add(Kt),m(c.wood,0,-.05,0,.03,.03,1.55,Kt),m(c.wood,0,.74,0,.032,.032,.26,Kt,[0,0,Math.PI/2]);let be=new qn;be.moveTo(-.17,.16),be.lineTo(.17,.16),be.lineTo(.17,-.06),be.quadraticCurveTo(.12,-.24,0,-.3),be.quadraticCurveTo(-.12,-.24,-.17,-.06);let we=new Pt(new ti(be,{depth:.03,bevelSize:.01,bevelThickness:.01}),c.steel);we.position.set(0,-.86,-.015),we.castShadow=!0,Kt.add(we);let ne=new Mt;ne.position.set(0,.27,-.03),ne.rotation.x=-.04,F.add(ne);let ge=new Pt(new ns(.53,40,20,0,Math.PI*2,0,Math.PI/2),c.cheese);ge.scale.set(1,.78,.98),ge.castShadow=!0,ne.add(ge),m(c.cheese,0,.01,.05,.6,.6,.035,ne);let xe=new Pt(new an(.5,.045,12,40,Math.PI),c.fry);xe.rotation.y=Math.PI/2,xe.scale.y=.8,ne.add(xe)}}else if(U){let he=new Mt;he.position.set(-.02,.06,.1),he.rotation.set(.1,0,.3),He.add(he),m(c.cream,0,-.05,0,.03,.03,.26,he);for(let Lt of[1,-1])u(c.cream,Lt*.025,-.18,0,.036,.036,.036,he);u(c.crisp,0,.22,0,.15,.185,.135,he),u(c.crisp,.01,.08,0,.085,.12,.08,he);for(let Lt=0;Lt<16;Lt++){let de=Lt*2.4,ve=-.8+1.6*Lt/15,Mn=Math.sqrt(1-ve*ve);u(Lt%3?c.crisp:c.bun,Math.cos(de)*Mn*.137,.22+ve*.165,Math.sin(de)*Mn*.123,.038,.034,.034,he)}let Kt=new Mt;Kt.position.set(0,.1,.13),Kt.rotation.set(.25,0,-.06),Kt.scale.setScalar(1.1),hn.add(Kt),u(c.bun,0,.075,0,.165,.1,.165,Kt),m(c.leaf2,0,.05,0,.178,.172,.024,Kt,null,9),m(c.cheese,0,.025,0,.168,.168,.018,Kt,null,4),m(c.tom,0,.004,0,.158,.158,.02,Kt),m(c.meat,0,-.03,0,.165,.165,.045,Kt),m(c.bun,0,-.08,0,.16,.14,.055,Kt);for(let Lt=0;Lt<14;Lt++){let de=Lt*2.4,ve=.115*Math.sqrt(Lt/14);u(c.cream,Math.cos(de)*ve,.075+.1*Math.sqrt(1-(ve/.165)**2),Math.sin(de)*ve,.01,.005,.007,Kt)}let be=new Mt;be.position.set(-1.02,0,.78),be.rotation.y=-.25,P.add(be);let we=m(c.gloss,0,.2,0,.215,.165,.4,be);p(c.white,0,.2,.205,.095,be,[.12,0,0]);let ne=new Pt(new an(.213,.012,8,40),c.white);ne.rotation.x=Math.PI/2,ne.position.y=.4,be.add(ne);for(let Lt=0;Lt<19;Lt++){let de=Lt*2.4,ve=.165*Math.sqrt(Lt/19);x(c.fry,Math.cos(de)*ve,.45+.07*(Lt*7%5/5),Math.sin(de)*ve,.046,.32,.046,be,[Math.sin(de)*ve*.9,de,-Math.cos(de)*ve*.9])}let ge=new Mt;ge.position.set(-.4,0,1.28),ge.rotation.y=.08,P.add(ge),x(c.box,0,.035,0,.6,.07,.36,ge);let xe=new Pt(new hi(.25,.25,.035,40),c.bun);xe.scale.z=.6,xe.position.y=.088,ge.add(xe);let en=new Pt(new hi(.215,.215,.02,40),c.cheese);en.scale.z=.58,en.position.y=.108,ge.add(en);for(let[Lt,de]of[[0,0],[.12,.03],[-.12,.02],[.05,-.07],[-.06,.075],[-.05,-.065]])u(c.tom,Lt,.118,de,.034,.008,.026,ge);let oe=new Mt;oe.position.set(.42,0,1.24),P.add(oe),m(c.wood,0,.025,0,.24,.24,.045,oe),m(c.cake,0,.125,0,.165,.165,.15,oe),m(c.cream,0,.125,0,.169,.169,.028,oe);for(let Lt=0;Lt<9;Lt++){let de=Lt/9*Math.PI*2;u(c.cream,Math.cos(de)*.13,.205,Math.sin(de)*.13,.042,.034,.042,oe)}u(c.cream,0,.215,0,.09,.05,.09,oe);let Ne=new Pt(new kn(.052,.1,16),c.gloss);Ne.position.y=.28,Ne.rotation.x=Math.PI,oe.add(Ne),u(c.leaf,0,.335,0,.035,.01,.035,oe);let Ze=new Mt;Ze.position.set(1.04,0,.8),P.add(Ze),m(c.tea,0,.22,0,.165,.125,.4,Ze),m(c.clear,0,.26,0,.185,.132,.5,Ze).castShadow=!1;for(let Lt=0;Lt<16;Lt++){let de=Lt*2.4;u(c.pearl,Math.cos(de)*(.128+.0015*Lt),.05+.012*Lt,Math.sin(de)*(.128+.0015*Lt),.028,.028,.028,Ze)}let ct=new Pt(new an(.185,.014,8,40),c.white);ct.rotation.x=Math.PI/2,ct.position.y=.51,Ze.add(ct),m(c.cream,0,.44,0,.172,.166,.06,Ze),m(c.gloss,.05,.52,0,.02,.02,.46,Ze,[0,0,-.16])}else{let he=new Mt;he.rotation.set(.1,0,.38),he.position.set(0,.02,.1),hn.add(he),m(c.steel,0,.1,0,.013,.016,.44,he),x(c.steel,0,.34,0,.085,.035,.014,he);for(let we=0;we<4;we++)x(c.steel,-.033+we*.022,.395,0,.01,.09,.012,he);m(c.leaf2,0,.44,0,.028,.035,.12,he);for(let[we,ne,ge,xe]of[[0,.54,0,.075],[.07,.5,.01,.06],[-.07,.5,0,.06],[0,.5,.06,.06],[.03,.56,-.03,.05]])u(c.leaf,we,ne,ge,xe,xe*.85,xe,he);let Kt=new Mt;Kt.position.set(.18,.07,.2),He.add(Kt),z.bowl=Kt;let be=new Pt(new cr([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(we=>new Nt(...we)),48),c.white.clone());be.material.side=Sn,be.castShadow=be.receiveShadow=!0,Kt.add(be);for(let we=0;we<22;we++){let ne=we*2.4,ge=.235*Math.sqrt(we/22);u([c.leaf,c.leaf2,c.carrot,c.leaf,c.tom,c.leaf2,c.carrot][we%7],Math.cos(ne)*ge,.115+.05*(1-we/22),Math.sin(ne)*ge,.06,.038,.05,Kt,[ne,ne*2,0])}}z.neck=[0,1.44,.46+(U?.12:0)],z.back=1}else{let U=d===2,k=d===3,it=[.86,.98,1.14,1.06][d]+[.08,.07,.05,.1][d]*M,Ft=[.92,.94,.96,.56][d],gt=[.082,.102,.145,.125][d],ue=[.2,.225,.37,.29][d],Me=[.05,.07,.2,.06][d],Ue=Ft+Me,Se=Ft-Me*.4,Ye=.36,hn=k?-.62:-.5;if(q.push(["e",0,Ue,Ye-.05,.32*it*(U?1.22:1),.36*it*(U?1.1:1),.36],["e",0,(Ue+Se)/2-.02*M,-.1,.285*it,(.28+.05*M)*it,.48,.2],["e",0,Se,hn+.02,.28*it,.29*it,.32,.2]),U)for(let ne of[1,-1]){q.push(["e",ne*.145,Ue+.02,Ye+.27,.155,.125,.09,.05]);for(let[ge,xe,en]of[[-.175,.245,.07],[-.285,.185,.066],[-.385,.11,.06]])q.push(["e",ne*.072,Ue+ge,Ye+xe,en,.052,.055,.022])}let He=[0,[1.78,1.82,1.98,1.34][d],[.6,.64,.5,.66][d]];q.push(["c",0,Ue+.12,Ye+.02,.27*it,0,He[1]-.42,He[2]-.12,.27*it,.2]),F.position.set(...He),z.head=D(F,d===3?.35+.3*M:d*.18+.1*M,!1,U,d===0?.92:U?.86:1),F.scale.setScalar([1,1.05,1.08,1.05][d]),U&&(z.shades=K(F,c.black,c.black)),pt=[-.7,Ft-.56,-1.08,.7,He[1]-.22,.92],It=k?-.46:-.4;let he=Ue-.1;vt=(ne,ge,xe)=>{let en=Math.abs(ne),oe=Pn(ge-he+.02,(xe-Ye)*1.08)-(U?.17:.165+.03*it),Ne=Pn(ne,(ge-(Ue+.42))*.92,(xe-(Ye+.22))*.95)-(U?.36:.4),Ze=xe>Ye&&!U?Pn(en,(ge-Ue-.1)*.72)-.15:1,ct=Math.min(xe-It+.12*(ge-Ft),en>.1?oe:1,Ne,Ze);return U&&xe>.05&&(ct=Math.min(ct,en-.215-.12*ke(Ue-.1,Ue+.3,ge))),Math.min(ct,He[1]-.42-ge+(xe<.2?.1:0))};let Kt=(ne,ge,xe)=>{if(!U||xe<.15)return null;let en=Math.abs(ne);if(en>.3||ge>Ue+.16)return null;let oe=Math.exp(-((en/.02)**2))*ke(Ue+.14,Ue+.02,ge);for(let Ne of[-.115,-.232,-.337,-.44])oe=Math.max(oe,Math.exp(-(((ge-Ue-Ne-.25*en*(Ne>-.2?1:.2))/.02)**2))*ke(.19,.12,en));return oe*=.42,[1-oe*.7,1-oe,1-oe]};z.ab=Kt,Yt=(ne,ge,xe)=>U&&xe>Ye+.02&&Math.abs(ne)<.28&&ge<Ue+.08?.012:xe<It?.075:.06,Ct=U?[]:[{c:[.1,Ue-.26,Ye+.3],r:[1,0,0],u:[0,.88,.47],s:.066}],Ct.push({c:[0,Ft+.3,-.2],r:[-1,0,0],u:[0,0,1],s:.085});let be=[0,0,0,gt*1.55],we=k?he:he-.02;for(let ne of[1,-1]){let ge=ne*ue,xe=d===1,en=k?ne*.1:U?ne*.05:0,oe=[[0,0,0,gt*1.5],[en*.5,-we*.48,k?-.03:-.04,gt*(U?1.28:1.06)],[en,-we+.15,0,gt*.98]],Ne=Z(I,[ge,we,Ye-.02],oe,[en,-we+.092,.045,gt*1.32,.088,gt*1.55],{len:U?.03:.035,more:U?[["e",ne*.05,-.16,-.01,.17,.17,.16,.1]]:null});Ne.userData={k:ne,front:1,ph:xe?ne>0?0:Math.PI:0},z.limbs.push(Ne)}for(let ne of[1,-1]){let ge=ne*ue*.98,xe=k?[[0,0,0,gt*1.65],[ne*.04,-.14,-.28,gt*1.2],[ne*.05,-Se+.17,-.56,gt*.9]]:[[0,0,.02,gt*1.9],[0,-Se*.44,.06,gt*1.35],[0,-Se*.62,-.13,gt*.92],[0,-Se+.15,-.1,gt*.88]],en=k?-.55:-.06,oe=Z(I,[ge,Se-.04,hn],xe,[k?ne*.05:0,-Se+.13,en,gt*1.25,.085,gt*1.5],{len:.045});oe.userData={k:ne,ph:d===1&&ne>0?Math.PI:0},z.limbs.push(oe)}if(z.tail=ut(I,[0,Se+.22*it,hn-.22],k?.4:.44+.03*d,k?.24:.27),k){let ne=x(c.mat,0,.022,-.12,1.28,.045,2.25,P);ne.castShadow=!1,I.position.y=.045;let ge=new Mt;ge.position.set(.6,.245,.78),ge.rotation.set(0,-.35,0),P.add(ge);for(let xe of[1,-1])m(c.gloss,0,0,xe*.15,.2,.2,.11,ge,[Math.PI/2,0,0],8),m(c.gloss,0,0,xe*.21,.15,.18,.03,ge,[xe*Math.PI/2,0,0],8),p(c.white,0,-.005,xe*.228,.095,ge,[0,xe<0?Math.PI:0,0]);m(c.steel,0,0,0,.05,.05,.24,ge,[Math.PI/2,0,0])}z.neck=[0,Ue+.16,Ye+.4],z.back=Ft}let ee=Hs(cs(q,.16),pt,.04);z.S=ee,z.box=pt,H(di(ee,0,(U,k,it)=>[vt(U,k,it)>-.03?0:Yt(U,k,it),z.ab?.(U,k,it)]),9,[0,-.45,-.25],I,32),S(di(ee,.016,(U,k,it)=>{let Ft=vt(U,k,it);return[Ft,null,.014*ke(.055,.03,Ft)]}),789519,11012110,.04,Ct,I),z.vest=vt;let $=(U,k,it)=>{let Ft=new qn;for(let ue=0;ue<8;ue++){let Me=ue*Math.PI/4,Ue=ue%2?.3:1;Ft[ue?"quadraticCurveTo":"moveTo"](...ue?[Math.sin(Me-Math.PI/8)*.3,Math.cos(Me-Math.PI/8)*.3,Math.sin(Me)*Ue,Math.cos(Me)*Ue]:[0,1])}Ft.quadraticCurveTo(-.115,.277,0,1);let gt=new Pt(new ti(Ft,{depth:.1,bevelEnabled:!1}),c.spark);gt.position.set(U,k,.2),gt.scale.setScalar(it),gt.userData.s=it,et.add(gt)},rt=(U,k,it)=>{let Ft=new qn;Ft.moveTo(0,-.9),Ft.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45),Ft.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);let gt=new Pt(new ti(Ft,{depth:.25,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:16}),c.heart);gt.position.set(U,k,.2),gt.scale.setScalar(it),gt.rotation.z=-.2,gt.userData.s=it,et.add(gt)},St=(U,k,it,Ft,gt)=>{let ue=new Pt(new zn(gt,.035,.02),U);ue.position.set(k,it,.2),ue.rotation.z=Ft,ue.userData.s=1,et.add(ue)};if(Re||d===2&&($(1.22,1.84,.18),$(1.44,1.56,.11)),!Re&&d===5&&(rt(1.3,1.9,.125),rt(1.5,1.64,.08)),d===0&&(St(c.dash,1.14,1.96,1.2,.16),St(c.dash,1.29,1.82,.62,.17),St(c.dash,1.32,1.64,.05,.14)),!Re&&d===4&&(St(c.dash,1.12,1.98,1.2,.16),St(c.dash,1.27,1.84,.62,.17),St(c.dash,1.3,1.66,.05,.14)),d===1)for(let[U,k,it]of[[-1.22,.95,.26],[-1.34,.8,.32],[-1.2,.64,.22]])St(c.speed,U,k,-.08,it);yt()}let Xt=(d=0,M=0,L=0)=>new V(d,M,L);function ye(d,M,L,E){L==="full"&&(E*=2.2);let T=new Mt,I=new Mt,P=new Mt,F=new Mt;F.rotation.order="YXZ",ht.add(F),F.add(T),tt.add(I),T.add(P);let z=L==="sleep"||L==="doze"||L==="full",st=d===2,q=d===5,pt=M-.5,vt=[.295,.325,.43,.37,.44,.56][d]+.03*pt,Ct=[.265,.3,.345,.365,.55,.78][d]+[.03,.03,.02,.05,.1,.14][d]*pt+.05*E,It=[.235,.265,.3,.33,.5,.7][d]+[.03,.03,.02,.05,.1,.14][d]*pt+.07*E,Yt=[.072,.084,.125,.098,.12,.15][d],ee=[.092,.108,.145,.125,.155,.195][d],$=.33,rt=.31,St=.3+.04*(d>=4),U=.28+.04*(d>=4),k={form:d,fat:M,act:L,full:E,body:T,props:I,headG:P,rig:F,limbs:[],sw:vt+.02,hw:Math.max(.15,Ct*.48),bw:Ct,bd:It,A:$,B:rt,la:St,lb:U,up:1,sy:.8,cape:[-.16,.98]};ot=k;let it=[["e",0,.03,0,Math.max(.24,Ct*.86),.24,Math.max(.22,It*.84)],["e",0,.3,It*.1,Ct,.36,It,.2],["e",0,.68,0,vt,.3,Math.max(.26,vt*.78),.22]];if(st)for(let oe of[1,-1]){it.push(["e",oe*.15,.72,.235,.16,.12,.1,.05]);for(let[Ne,Ze]of[[.5,.262],[.385,.262],[.27,.252]])it.push(["e",oe*.075,Ne,Ze,.07,.054,.06,.022])}it.push(["c",0,.76,0,.24,0,1.02,.02,.25,.2]),P.position.set(0,1.26,.07);let Ft=st&&!z&&L!=="swim";k.head=D(P,[0,.15,.2,.35,.9,1.6][d]+.3*pt,z?"sleep":d>=4||L==="yoga",Ft,st?.86:d===0?.92:1),P.scale.setScalar(q?1.06:1),Ft&&(k.shades=K(P,c.black,c.black));let gt=[-Math.max(vt,Ct)-.14,-.3,-Math.max(It,.36)-.12,Math.max(vt,Ct)+.14,1.08,It+.24],ue=Hs(cs(it,.16),gt,.038);k.S=ue;let Me=q?.3:.02,Ue=.78,Se=k.vest=(oe,Ne,Ze)=>{let ct=Math.abs(oe),Lt=Pn(Ne-Ue+.03,Ze)-(.15+Yt*.35),de=Pn(oe*.95,Ne-1.22,Ze-.12)-.36,ve=Math.min(Ne-Me-.05*(oe/Ct)**2,ct>vt*.55?Lt:1,de);return st&&Ze>.05&&(ve=Math.min(ve,ct-.2-.1*ke(.55,.9,Ne))),ve},Ye=(oe,Ne,Ze)=>{if(!st||Ze<.12)return null;let ct=Math.abs(oe);if(ct>.28||Ne>.88||Ne<.2)return null;let Lt=Math.exp(-((ct/.02)**2))*ke(.86,.74,Ne);for(let de of[.585,.445,.33])Lt=Math.max(Lt,Math.exp(-(((Ne-de-.25*ct*(de>.5?1:.2))/.02)**2))*ke(.2,.12,ct));return Lt*=.42,[1-Lt*.7,1-Lt,1-Lt]};H(di(ue,0,(oe,Ne,Ze)=>[Se(oe,Ne,Ze)>-.03?0:st&&Ze>.1&&Math.abs(oe)<.28&&Ne>.2?.012:.055,Ye(oe,Ne,Ze)]),9,[0,-.45,-.15],T,32);let hn=oe=>({c:[q?0:Ct*.42,q?.62:.24,oe],r:[1,0,0],u:[0,1,0],s:q?.12:.085});S(di(ue,.016,(oe,Ne,Ze)=>{let ct=Se(oe,Ne,Ze);return[ct,null,.014*ke(.055,.03,ct)]}),789519,11012110,.036,[...st?[]:[hn(It)],{c:[0,.62,-vt],r:[-1,0,0],u:[0,1,0],s:.115}],T);let He=(oe,Ne,Ze=8)=>{let ct=cs(oe,.08),Lt=[9,9,9,-9,-9,-9];for(let ve of oe){let Mn=(ri,Hn)=>{for(let Ei=0;Ei<3;Ei++)Lt[Ei]=Math.min(Lt[Ei],ri[Ei]-Hn-.07),Lt[Ei+3]=Math.max(Lt[Ei+3],ri[Ei]+Hn+.07)};ve[0]==="e"?Mn(ve.slice(1,4),Math.max(ve[4],ve[5],ve[6])):(Mn(ve.slice(1,4),ve[4]),Mn(ve.slice(5,8),ve[8]))}let de=di(Hs(ct,Lt,.03),0,Ne);return()=>{let ve=new Mt;return F.add(ve),H(de,Ze,[0,-.4,0],ve,34),ve}},he=(oe,Ne,Ze,ct,Lt,de,ve)=>[-1,0,1].map(Mn=>["e",oe+Mn*ct*.52,Ne+ve[1]*de*.62-Lt*.1,Ze+ve[2]*de*.62,ct*.36,ct*.38,ct*.42,.025]),Kt=st?[["e",0,-St*.5,.035,Yt*1.18,.12,Yt*1.12,.06]]:[],be=st?[["e",0,-$*.45,.03,ee*1.12,.15,ee*1.1,.07]]:[],we=He([["c",0,.02,0,Yt*1.22,0,-St,0,Yt],...Kt],()=>[.04]),ne=He([["c",0,0,0,Yt,0,-U+.02,0,Yt*.88],["e",0,-U-.03,.01,Yt*1.12,Yt*1.12,Yt*1.05],...he(0,-U-.05,.01,Yt*1.12,Yt,Yt*1.1,[0,-.75,.55])],(oe,Ne)=>[Ee(.018,.042,ke(-U+.02,-U+.16,Ne))]),ge=He([["c",0,.03,0,ee*1.35,0,-$,0,ee*.98],...be],()=>[.045]),xe=He([["c",0,0,0,ee*.98,0,-rt+.03,0,ee*.74]],()=>[.038]),en=He([["e",0,-.015,.065,ee*1,.072,ee*1.45],["c",0,.05,0,ee*.74,0,0,.02,ee*.7],...he(0,-.02,.065,ee,.05,ee*1.45,[0,0,1])],()=>[.018]);for(let oe of[1,-1])k.limbs.push({s:oe,arm:1,u:we(),w:ne(),a:St,b:U,hand:new Mt},{s:oe,leg:1,u:ge(),w:xe(),f:en(),a:$,b:rt});for(let oe of k.limbs)if(oe.hand)oe.hand.position.set(0,-U-.05,.02),oe.w.add(oe.hand);else{let Ne=nt(oe.f,0,-.082,.07,.9,[Math.PI/2,0,0]);Ne.scale.z=.5}k.tail=ut(T,[0,.06,-It*.84-.02],d>=4?.4:.36,.23),k.tail.rotation.x=-.35,k.neck=[0,.92,.34+(q?.06:0)],k.back=.5,k.pose=dt[L](k),yt()}let pe=new je,ze=Xt(),xt=Xt(),wt=Xt(),N=(d,M,L,E)=>{xt.copy(M).sub(L).normalize(),wt.copy(E).addScaledVector(xt,-E.dot(xt)),wt.lengthSq()<1e-5&&wt.set(1,0,0),wt.normalize(),ze.crossVectors(xt,wt),pe.makeBasis(ze,xt,wt),d.quaternion.setFromRotationMatrix(pe),d.position.copy(M)};function ce(d,M,L,E,T){let I=Xt().copy(L).sub(M),P=ni(I.length(),.12,(d.a+d.b)*.995);I.normalize();let F=(d.a*d.a+P*P-d.b*d.b)/(2*P),z=Math.sqrt(Math.max(0,d.a*d.a-F*F)),st=Xt().copy(E).addScaledVector(I,-E.dot(I));st.lengthSq()<1e-5&&st.set(0,0,1),st.normalize();let q=Xt().copy(M).addScaledVector(I,F).addScaledVector(st,z),pt=Xt().copy(M).addScaledVector(I,P);return N(d.u,M,q,T),N(d.w,q,pt,T),pt}function bt(d,M,L){let E=ot,T=E.pose(d,L),I=E.rig,[P=0,F=.7,z=0]=T.at||[];I.position.set(P,F,z),I.rotation.set(...T.R||[0,0,0]),E.body.rotation.set(...T.b||[0,0,0]),E.body.updateMatrix(),I.updateMatrix();let st=new je().copy(I.matrix).invert();for(let q of E.limbs){let pt=q.s,vt=pt>0?0:1;if(q.arm){let Ct=Xt(pt*E.sw*.88,E.sy,0).applyMatrix4(E.body.matrix),It=T.ha?.[vt],Yt=It?Xt(...It).applyMatrix4(st):Xt(...T.h[vt]).add(Ct);ce(q,Ct,Yt,Xt(...T.ep?.[vt]||[pt*.6,-.5,-.7]),Xt(...T.hf||[0,0,1]))}else{let Ct=Xt(pt*E.hw,0,0),It=T.fa?.[vt],Yt=It?Xt(...It).applyMatrix4(st):Xt(...T.f[vt]),ee=ce(q,Ct,Yt,Xt(...T.kp?.[vt]||[pt*.15,.1,1]),Xt(0,0,1));q.f.position.copy(ee),q.f.rotation.set(T.fp?.[vt]||0,pt*(T.fy??.16),0)}}return T}let Zt=(d,M,L,E)=>{let T=new Mt;if(L.add(T),u(d,0,0,0,M,M,M,T),E)for(let I of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){let P=new Pt(new an(M*1.002,M*.035,8,40),E);P.rotation.set(...I),T.add(P)}return T},At=(d,M=.95,L=2.3)=>{let E=x(c.mat,0,.018,0,M,.036,L,d.props);return E.castShadow=!1,E},fe=(d,M,L)=>{let E=new Mt;d.limbs[0].hand.add(E),E.rotation.x=Math.PI/2+.75,m(c.black,0,0,0,.024,.024,.24,E),m(c.gloss,0,.24,0,.014,.014,.28,E);let T=new Pt(new an(.17,.016,10,40),c.gloss);T.scale.y=M,T.position.y=.37+.17*M,T.castShadow=!0,E.add(T);for(let I=-3;I<=3;I++){let P=Math.sqrt(1-(I/4)**2);x(c.white,I*.042,.37+.17*M,0,.004,.33*M*P,.004,E),x(c.white,0,.37+.17*M+I*.042*M,0,.33*P,.004,.004,E)}return E},qt=(d,M,L,E,T)=>[0,Math.PI].map((I,P)=>{let F=M+I;return[(P?-1:1)*d.hw*.9,-T+.09+E*Math.max(0,Math.cos(F)),L*Math.sin(F)-E*.35*Math.max(0,Math.cos(F))]}),C=(d,M,L,E=-.34)=>[Math.PI,0].map((T,I)=>{let P=I?-1:1,F=Math.sin(M+T);return[P*(Math.max(.03,d.bw-d.sw+.1)+.02),E+.22*Math.max(0,F)*L*2.2,.1+L*F]}),y=(d,M)=>{let L=new Mt;d.add(L);let E=new Pt(new cr([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(T=>new Nt(...T)),48),M?c.white.clone():c.gloss.clone());if(E.material.side=Sn,E.castShadow=E.receiveShadow=!0,L.add(E),p(M?c.gloss:c.white,0,.02,.262,.055,L,[-.55,0,0]),M)for(let T=0;T<20;T++){let I=T*2.4,P=.22*Math.sqrt(T/20);u([c.leaf,c.leaf2,c.carrot,c.cream,c.tom,c.leaf2][T%6],Math.cos(I)*P,.105+.05*(1-T/20),Math.sin(I)*P,.058,.038,.05,L,[I,I*2,0])}return L},J=(d,M=.2)=>({f:[1,-1].map(L=>[L*(d.hw+M),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35}),dt={cheer:d=>(M,L)=>{let E=M*5.4,T=Math.abs(Math.sin(E))*L,I=d.la+d.lb,P=.1*Math.sin(E*2)*L;return{at:[0,.69+.15*T,0],f:[1,-1].map(F=>[F*(d.hw+.06+.06*T),-.6+.05*T,-.06*T]),fp:[.5*T,.5*T],h:[1,-1].map(F=>[F*(.36+P*F),I*.74,.1]),ep:[[1,-.3,-.2],[-1,-.3,-.2]],b:[-.05,.08*Math.sin(E/2)*L,0],hr:[-.1,-.04,.08*Math.sin(E/2)*L],mo:.14}},hungry:d=>{At(d,1.5,1.5);let M=y(d.props),L=.5+.78*d.bd,E=.74;return(T,I)=>{let P=Math.sin(T*1.3)*I,F=Math.max(0,Math.sin(T*.7))**4*I;return M.position.set(0,E+.05*F,L),M.rotation.set(.34,0,.05*P),{at:[0,.24,-.16],...J(d),h:[],ha:[1,-1].map(z=>[z*.25,E+.01+.05*F,L-.06]),ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,0,.03*P],hr:[-.06-.08*F,0,.17],slow:1,mo:-.02}}},full:d=>{At(d,1.5,1.5);let M=d.props,L=new Mt;L.position.set(-.98,0,.74),L.rotation.y=.3,M.add(L),m(c.gloss,0,.17,0,.18,.14,.34,L),p(c.white,0,.17,.172,.08,L,[.12,0,0]);for(let I=0;I<6;I++)x(c.fry,Math.cos(I*2.4)*.09,.36,Math.sin(I*2.4)*.09,.042,.26,.042,L,[.15*Math.sin(I),I,.15*Math.cos(I)]);let E=m(c.white,.96,.025,.76,.25,.19,.04,M);u(c.cream,.92,.06,.76,.13,.02,.03,M,[0,.5,0]),u(c.crisp,1.02,.07,.72,.06,.045,.05,M);let T=new Mt;return T.position.set(.62,0,1.12),M.add(T),m(c.tea,0,.1,0,.12,.105,.16,T),m(c.clear,0,.22,0,.145,.105,.42,T).castShadow=!1,m(c.gloss,.04,.42,0,.016,.016,.38,T,[0,0,-.2]),(I,P)=>{let F=Math.sin(I*1.5)*P;return{at:[0,.25,-.1],R:[-.2,0,0],...J(d,.24),h:[1,-1].map((z,st)=>[-z*(d.sw*.88-.2),-.42+.02*(st?F:-F),d.bd+.1+.03*F]),ep:[[1,.1,-.1],[-1,.1,-.1]],hr:[.06,.05,-.07+.03*F],slow:1,mo:.02+.05*Math.max(0,F),breathe:.03*F,tail:.2}}},eat:d=>{At(d,1.5,1.5);let M=y(d.props,1),L=.46+.8*d.bd,E=.66,T=new Mt;d.props.add(T),m(c.steel,0,.1,0,.012,.015,.36,T),x(c.steel,0,.3,0,.075,.035,.013,T);for(let I=0;I<3;I++)x(c.steel,-.026+I*.026,.35,0,.011,.08,.011,T);return u(c.leaf,0,.41,0,.06,.05,.055,T),u(c.leaf2,.03,.44,.01,.04,.035,.04,T),(I,P)=>{let F=P?ke(-.2,.7,Math.sin(I*1.9)):.6;M.position.set(-.12,E,L),M.rotation.set(.26,0,0);let z=[Ee(.3,.24,F),Ee(E+.12,1.02,F),Ee(L+.02,.62+.3*d.bd,F)];return T.position.set(z[0]-.03,z[1],z[2]+.06),T.rotation.set(Ee(.5,-.1,F),0,Ee(.9,.42,F)),{at:[0,.24,-.16],...J(d),h:[],ha:[z,[-.34,E-.02,L-.04]],ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,.04*F,0],hr:[-.02+.05*F,-.04,.05*Math.sin(I*1.9)*P],mo:F>.8?.1*Math.abs(Math.sin(I*11)):.03}}},run:d=>(M,L)=>{let E=M*9.5*L+.6,T=qt(d,E,.34,.3,.7);return{at:[0,.7+.07*Math.abs(Math.sin(E))*1,0],f:T,fp:[0,Math.PI].map(I=>.7*Math.max(0,-Math.sin(E+I))-.2),h:C(d,E,.3,-.26),b:[.15,.1*Math.sin(E),0],hr:[-.08,-.1,0],mo:.1,lines:1}},walk:d=>{let M=new Mt;return d.limbs[2].hand.add(M),m(c.gloss,0,-.02,.03,.055,.055,.22,M),m(c.white,0,.11,.03,.035,.045,.05,M),(L,E)=>{let T=L*4.6*E+.6;return{at:[0,.7+.025*Math.abs(Math.sin(T)),0],f:qt(d,T,.22,.13,.7),h:C(d,T,.16,-.42),b:[.03,.07*Math.sin(T),.02*Math.sin(T)],hr:[0,-.1,.04*Math.sin(T)]}}},hike:d=>{let M=new Mt;M.position.set(0,.52,-Math.max(d.bd,.32)*.9-.1),d.body.add(M),u(c.gloss,0,0,0,.3,.36,.18,M),u(c.red,0,-.1,-.13,.2,.16,.09,M);let L=m(c.fry,0,.38,0,.09,.09,.58,M,[0,0,Math.PI/2]);for(let I of[1,-1])_(c.red,[[I*.2,.22,.02],[I*.24,.36,.3],[I*.25,.18,.52+(d.form===5?.1:0)]],.022,M);let E=new Mt;d.props.add(E),m(c.wood,0,0,0,.02,.024,1.35,E),u(c.wood,0,.68,0,.035,.035,.035,E);let T=u(c.steel,-.95,.07,.55,.2,.13,.16,d.props);return u(c.leaf,.95,.1,-.55,.16,.16,.16,d.props),u(c.leaf2,1.1,.07,-.45,.11,.11,.11,d.props),(I,P)=>{let F=I*4.2*P+.6,z=d.sw+.3,st=.28+.12*Math.sin(F+Math.PI);return E.position.set(z,.66,st),E.rotation.x=-.14*Math.sin(F),{at:[0,.7+.03*Math.abs(Math.sin(F)),0],f:qt(d,F,.22,.22,.7),h:[[0,0,0],C(d,F,.16,-.4)[1]],ha:[[z,1.08,st+.02],null],b:[.1,.06*Math.sin(F),0],hr:[-.06,-.1,0]}}},stairs:d=>{for(let M=0;M<3;M++){let L=x(M%2?c.mat:c.gloss,0,.07+.14*M,.3+.34*M,1.1,.14*(M*2+1)*0+.14,.34,d.props);M&&x(c.mat,0,.07*M,.3+.34*M,1.1,.14*M,.34,d.props),L.castShadow=!0}return(M,L)=>{let E=M*5*L+.9,T=[0,Math.PI].map((I,P)=>{let F=.5+.5*Math.sin(E+I);return[(P?-1:1)*d.hw*.9,.09+.3*ke(.25,.7,F),-.14+.48*F]});return{at:[0,.78+.05*Math.sin(E*2),.04],f:[],fa:T,h:C(d,E,.24,-.28),b:[.14,.07*Math.sin(E),0],hr:[-.05,-.1,0],mo:.08}}},ellip:d=>{let M=d.props,L=d.bd;x(c.mat,0,.05,.05,.9,.08,1.9,M),m(c.gloss,0,.34,.78,.3,.3,.14,M,[0,0,Math.PI/2]),m(c.black,0,.34,.78,.18,.18,.17,M,[0,0,Math.PI/2]),m(c.steel,0,.9,.82,.035,.035,1.05,M),x(c.black,0,1.45,.8,.32,.2,.04,M,[-.4,0,0]);let E=[1,-1].map(I=>{let P=new Mt;return P.position.set(I*(d.sw+.16),.35,.74),M.add(P),m(c.steel,0,.55,0,.024,.024,1.1,P),m(c.black,0,1.06,0,.034,.034,.22,P),P}),T=[1,-1].map(()=>x(c.black,0,0,0,.22,.05,.42,M));return(I,P)=>{let F=I*5*P+.6,z=[0,Math.PI].map((q,pt)=>{let vt=F+q;return[(pt?-1:1)*d.hw*.95,.3+.1*Math.sin(vt),.02+.26*Math.cos(vt)]});z.forEach((q,pt)=>T[pt].position.set(q[0],q[1]-.11,q[2]+.05));let st=E.map((q,pt)=>{let vt=.2*Math.cos(F+(pt?0:Math.PI))-.22-.1*L;return q.rotation.x=vt,[q.position.x,.35+1.05*Math.cos(vt),.74+1.05*Math.sin(vt)]});return{at:[0,.9+.02*Math.sin(F*2),0],f:[],fa:z,h:[],ha:st,b:[.06,.08*Math.cos(F),0],hr:[0,-.1,0]}}},bike:d=>{let M=d.props,L=.46+.4*d.bd,E=.2+.36*d.bw;for(let z of[-.72,.8]){let st=new Mt;st.position.set(0,.34,z),M.add(st);let q=new Pt(new an(.31,.03,12,48),c.black);q.rotation.y=Math.PI/2,q.castShadow=!0,st.add(q);for(let pt=0;pt<6;pt++)m(c.steel,0,0,0,.006,.006,.6,st,[pt*Math.PI/6,0,0],6);d.w=[...d.w||[],st]}let T=(z,st,q=.028,pt=c.gloss)=>_(pt,[z,[(z[0]+st[0])/2,(z[1]+st[1])/2,(z[2]+st[2])/2],st],q,M);T([0,.34,.1],[0,.84,-.14]),T([0,.34,.1],[0,.34,-.72]),T([0,.34,-.72],[0,.74,-.1],.02),T([0,.34,.1],[0,.9,.58]),T([0,.78,-.11],[0,.94,.56]),T([0,.34,.8],[0,1.12,.55],.024),T([-E,1.16,L],[E,1.16,L],.022,c.black),T([0,1.12,.55],[0,1.16,L],.022,c.black),u(c.black,0,.86,-.12,.17,.05,.22,M);let I=new Mt;I.position.set(0,.34,.1),M.add(I);let P=new Pt(new an(.1,.018,8,28),c.steel);P.rotation.y=Math.PI/2,I.add(P);let F=[1,-1].map(z=>x(c.black,z*(d.hw+.02),0,0,.18,.035,.14,M));return(z,st)=>{let q=z*6*st+.4;for(let vt of d.w)vt.rotation.x=q*1.6;I.rotation.x=q;let pt=[0,Math.PI].map((vt,Ct)=>{let It=q+vt,Yt=.34+.13*Math.cos(It),ee=.1+.13*Math.sin(It);return F[Ct].position.y=Yt,F[Ct].position.z=ee,[F[Ct].position.x,Yt+.1,ee-.05]});return{at:[0,.95,-.13],f:[],fa:pt,fy:0,fp:[.1,.1],h:[],ha:[[E-.04,1.22,L-.03],[-E+.04,1.22,L-.03]],b:[.26,0,.03*Math.sin(q)],hr:[-.2,-.14,0],mo:.09}}},gym:d=>{let M=new Mt;d.props.add(M),m(c.steel,0,0,0,.024,.024,2.2,M,[0,0,Math.PI/2]);for(let L of[1,-1])m(c.gloss,L*.9,0,0,.28,.28,.08,M,[0,0,Math.PI/2]),m(c.black,L*.98,0,0,.21,.21,.07,M,[0,0,Math.PI/2]);return(L,E)=>{let T=E?ke(-.45,.45,Math.sin(L*2.1)):.6,I=E*(1-T)*.04,P=Ee(.98,1.34,T),F=Ee(.5,.5,T)+.06*Math.sin(T*Math.PI)+.75*Math.max(0,d.bd-.36);M.position.set(0,P,F);let z=d.sw+.18;return{at:[0,.7-I,0],f:[[d.hw+.08,-.61+I,0],[-d.hw-.08,-.61+I,0]],h:[],ha:[[z,P-.02,F-.02],[-z,P-.02,F-.02]],ep:[[.5,-.9,-.2],[-.5,-.9,-.2]],b:[-.04,0,0],hr:[-.04,-.08,0],mo:.05+.06*T,pump:T}}},hiit:d=>(M,L)=>{let E=L?.5-.5*Math.cos(M*7.5):.8,T=Ee(-1.25,1.05,E),I=d.la+d.lb;return{at:[0,.68+.16*Math.abs(Math.sin(M*7.5*L)),0],f:[1,-1].map(P=>[P*(d.hw+.24*E),-.6,0]),h:[1,-1].map(P=>[P*(Math.cos(T)*I*.95+.06),Math.sin(T)*I*.95,.04]),ep:[[0,0,-1],[0,0,-1]],hr:[-.05,-.08,0],mo:.14,fp:[.1,.1]}},swim:d=>{let M=new is({color:2068420,roughness:.12,transparent:!0,opacity:.62,clearcoat:1,depthWrite:!1}),L=m(M,0,.3,0,1.46,1.46,.5,d.props,null,72);L.castShadow=!1;let E=[0,1,2].map(()=>{let P=new Pt(new an(1,.012,8,60),c.white);return P.rotation.x=Math.PI/2,P.position.y=.56,d.props.add(P),P}),T=[...Array(12)].map(()=>u(c.white,0,0,0,.03,.03,.03,d.props)),I=new Mt;d.headG.add(I);for(let P of[1,-1])u(c.black,P*.17,.08,.43,.115,.085,.055,I,[-.08,P*.34,0]),u(c.glint,P*.17-.035,.115,.487,.022,.01,.004,I,[0,P*.3,.4]);return _(c.gloss,[[-.06,.09,.48],[0,.1,.5],[.06,.09,.48]],.016,I),_(c.gloss,[[.28,.09,.4],[.46,.1,.1],[.4,.1,-.25],[0,.1,-.47],[-.4,.1,-.25],[-.46,.1,.1],[-.28,.09,.4]],.022,I),(P,F)=>{let z=P*4.2*F+1;E.forEach((q,pt)=>{let vt=(P*.45*F+pt/3)%1;q.scale.set(.55+.88*vt,.55+.88*vt,1),q.visible=vt<.97}),T.forEach((q,pt)=>{let vt=(P*1.5*F+pt/12)%1,Ct=pt*2.4;q.position.set(Math.cos(Ct)*(.12+.3*vt),.56+1.1*vt*(1-vt),-1.05-Math.sin(Ct)*.16*vt),q.scale.setScalar(.032*(1-vt))});let st=d.la+d.lb;return{at:[0,.6+.02*Math.sin(z*2),-.46],R:[1.28,0,0],f:[1,-1].map((q,pt)=>[q*d.hw*.8,-.58,.1*Math.sin(P*13*F+pt*Math.PI)]),fp:[1.1,1.1],h:[0,Math.PI].map((q,pt)=>{let vt=z+q;return[(pt?-1:1)*(.1+.1*Math.max(0,-Math.sin(vt))),Math.cos(vt)*st*.95,-Math.sin(vt)*st*.85]}),ep:[[1,0,-.4],[-1,0,-.4]],b:[0,.22*Math.sin(z),0],hr:[-1.18,-.06,.1*Math.sin(z)],mo:.1,tail:1}}},yoga:d=>(At(d),(M,L)=>{let E=.025*Math.sin(M*1.2)*L,T=d.la+d.lb;return{at:[.03+E,.715,0],R:[0,0,0],f:[[d.hw*.55,-.625,0],[-d.hw*.15+.02,-.34,.11]],kp:[[.1,0,1],[-1,.1,.35]],fp:[0,.5],h:[1,-1].map(I=>[-I*(d.sw*.88-.05),T*.86,.24+.3*0]),ep:[[1,0,-.1],[-1,0,-.1]],b:[0,0,-E],hr:[0,-.05,E],mo:-.02}}),pilates:d=>(At(d,1,2.5),(M,L)=>{let E=.06*Math.sin(M*1.6)*L;return{at:[0,.24+.06*d.bd,-.4],R:[-.55+E,0,0],f:[1,-1].map(T=>[T*d.hw*.7,.06+0*E-0,.62]),kp:[[.2,1,0],[-.2,1,0]],fp:[.9,.9],h:[1,-1].map(T=>[T*(.06+Math.max(0,d.bw-d.sw)*.8),-.3,.5]),ep:[[1,-.3,0],[-1,-.3,0]],hr:[.3,-.05,0]}}),row:d=>{let M=d.props;x(c.steel,0,.2,-.1,.1,.06,2.1,M),x(c.mat,0,.1,-1.05,.5,.2,.1,M),m(c.gloss,0,.4,.98,.3,.3,.16,M,[0,0,Math.PI/2]),m(c.black,0,.4,.98,.2,.2,.19,M,[0,0,Math.PI/2]);let L=x(c.black,0,.27,0,.42,.07,.3,M),E=m(c.black,0,0,0,.02,.02,.62,M,[0,0,Math.PI/2]),T=m(c.steel,0,0,0,.008,.008,1,M);for(let I of[1,-1])x(c.black,I*(d.hw+.02),.3,.62,.2,.3,.05,M,[-.6,0,0]);return(I,P)=>{let F=P?.5-.5*Math.cos(I*3.4):.5,z=Ee(.16,-.14,F)-.25*Math.max(0,d.bd-.35),st=Ee(.28,-.24,ke(.3,1,F));L.position.z=z;let q=Ee(.78,.36,F)+.7*Math.max(0,d.bd-.36),pt=.86;return E.position.set(0,pt,q),T.position.set(0,(pt+.55)/2,(q+.95)/2),T.rotation.x=Math.atan2(.95-q,.55-pt),T.scale.y=Pn(.95-q,.55-pt),{at:[0,.44,z],f:[],fa:[1,-1].map(vt=>[vt*(d.hw+.02),.38,.56]),kp:[[.35,1,.1],[-.35,1,.1]],fp:[-.7,-.7],fy:0,h:[],ha:[1,-1].map(vt=>[vt*.24,pt+.02,q-.02]),ep:[[1,-.4,-.4],[-1,-.4,-.4]],b:[st,0,0],hr:[-st*.6,-.1,0],mo:.08}}},dance:d=>(M,L)=>{let E=M*5.2*L+.6,T=Math.sin(E);return{at:[.1*T,.68+.05*Math.abs(Math.cos(E)),0],R:[0,.25*Math.sin(E/2),0],f:[1,-1].map((I,P)=>[I*(d.hw+.07)-.1*T,-.6+.12*Math.max(0,I*T),.03]),h:[[.3,.42+.14*T,.1],[-.36-.04*T,-.02+.3*Math.max(0,-T)-.12,.24]],b:[0,.14*T,-.13*T],hr:[-.05,-.05,.14*T],mo:.13,notes:1}},badm:d=>{let M=fe(d,1.25),L=new Mt;d.props.add(L),u(c.gloss,0,0,0,.035,.035,.035,L);let E=new Pt(new kn(.075,.14,14,1,!0),c.white);return E.rotation.x=Math.PI,E.position.y=.09,L.add(E),(T,I)=>{let P=(T*.8*I+.35)%1,F=ke(.3,.52,P)*ke(1,.7,P),z=Ee(.75,.42,P);return L.position.set(.62+.35*Math.sin(P*Math.PI*2),2.05+.55*Math.abs(Math.sin(P*Math.PI)),.55+.25*Math.cos(P*Math.PI*2)),L.rotation.z=Math.sin(P*6.28)*.8,{at:[0,.68+.08*F,0],f:[[d.hw+.1,-.6,.18],[-d.hw-.1,-.6+.05*F,-.16]],h:[[Ee(.3,.16,F),Ee(.18,.5,F),Ee(-.06,.3,F)],[-.34,.12,.3]],ep:[[.8,-.2,-.6],[-.8,-.5,-.2]],hf:[0,.2,1],b:[.1*F,Ee(-.28,.22,F),0],hr:[-.16,.05,0],mo:.08}}},tennis:d=>{fe(d,1.15);let M=Zt(h(13229086,.7),.065,d.props,c.white);return(L,E)=>{let T=(L*.7*E+.3)%1,I=ke(.15,.45,T)*ke(1,.75,T);return M.position.set(Ee(1.25,.75,Math.abs(1-2*T)),.3+.75*Math.abs(Math.sin(T*Math.PI*2)),Ee(.25,.95,T)),{at:[0,.64,0],f:[[d.hw+.14,-.55,.1],[-d.hw-.14,-.55,0]],h:[[Ee(.48,.2,I),Ee(-.16,.1,I),Ee(-.1,.46,I)],[-.3,-.06,.34]],ep:[[.5,-.8,-.5],[-.8,-.5,-.2]],b:[.1,Ee(-.42,.42,I),0],hr:[-.05,Ee(.15,-.25,I),0],mo:.06}}},football:d=>{let M=new Mt;d.props.add(M),u(c.white,0,0,0,.17,.17,.17,M);for(let L=0;L<12;L++){let E=1-2*(L+.5)/12,T=L*2.4,I=Math.sqrt(1-E*E);u(c.black,Math.cos(T)*I*.145,E*.145,Math.sin(T)*I*.145,.05,.05,.05,M)}return(L,E)=>{let T=(L*1.15*E+.2)%1,I=Math.exp(-(((T<.5?T:T-1)/.16)**2));return M.position.set(d.hw+.05,.42+2.3*T*(1-T),.62),M.rotation.set(L*4*E,0,L*2*E),{at:[-.04,.7,0],f:[[d.hw+.03,Ee(-.6,-.38,I),Ee(-.05,.44,I)],[-d.hw,-.61,0]],fp:[Ee(.1,-.5,I),0],h:[[.34,-.12,-.1-.1*I],[-.36,-.02,.18+.12*I]],b:[-.08*I,.1*I,.05],hr:[.12,-.05,0],mo:.08}}},basket:d=>{let M=Zt(h(14180378,.7),.2,d.props,c.line);return(L,E)=>{let T=(L*1.7*E+.1)%1,I=1-(2*T-1)**2,P=d.sw+.3,F=.22+.62*(1-I);return M.position.set(P,F,.36),M.rotation.x=L*5*E,{at:[0,.62+.02*I,0],f:[[d.hw+.14,-.53,.12],[-d.hw-.14,-.53,-.06]],h:[[0,0,0],[-.34,-.06,.34]],ha:[[P,Math.max(.98,Math.min(1.16,F+.27)),.34],null],b:[.2,.12,-.06],hr:[-.14,.06,0],mo:.09}}},muay:d=>{for(let M of[0,2]){let L=d.limbs[M].hand;u(c.gloss,0,-.03,.02,.155,.165,.165,L),u(c.gloss,d.limbs[M].s*-.1,0,.1,.06,.09,.06,L),m(c.white,0,.12,0,.105,.115,.08,L)}return(M,L)=>{let E=M*1.3*L+.12,T=E%1,I=Math.floor(E)%2,P=Math.exp(-(((T-.35)/.13)**2)),F=.3+.35*Math.max(0,d.bd-.35);return{at:[0,.67+.03*Math.abs(Math.sin(M*7*L)),0],f:[[d.hw+.07,-.58,.16],[-d.hw-.07,-.58,-.16]],h:[0,1].map(z=>{let st=z?-1:1,q=z===I?P:0;return[Ee(-st*.05,-st*.2,q),Ee(.02,.12,q),Ee(F,.62,q)]}),ep:[[.9,-.7,-.3],[-.9,-.7,-.3]],b:[.1,(I?.42:-.42)*P,0],hr:[0,(I?-.3:.3)*P,0],mo:.03+.1*P}}},golf:d=>{let M=new Mt;d.props.add(M),m(c.steel,0,-.42,0,.012,.012,.9,M),m(c.black,0,0,0,.022,.022,.22,M),x(c.steel,.05,-.87,0,.15,.07,.04,M);let L=u(c.white,0,.05,0,.05,.05,.05,d.props);return m(h(1920278,.9),0,.005,0,1.38,1.38,.012,d.props,null,60),(E,T)=>{let I=(E*.42*T+.05)%1,P=ke(0,.38,I),F=ke(.42,.56,I),z=ke(.85,1,I),st=(-1.9*P+3.7*F)*(1-z),q=d.bd+.22;M.position.set(Math.sin(st)*.42,.98-.1+.3*(1-Math.cos(st)),q),M.rotation.set(-.28,0,st);let pt=ni((I-.49)/.3,0,1);return L.position.set(.05+2.4*pt,.05+1.6*pt*(1-.3*pt),q+.28),L.visible=pt<.6,{at:[0,.67,0],f:[[d.hw+.13,-.58,0],[-d.hw-.13,-.58,0]],h:[],ha:[[M.position.x+.03,M.position.y+.05,q],[M.position.x-.03,M.position.y-.03,q+.01]],ep:[[.9,-.3,-.3],[-.9,-.3,-.3]],b:[.2,st*.22,0],hr:[.14,-st*.14,0],mo:.02}}},other:d=>(At(d,1.5,1.5),(M,L)=>{let E=Math.sin(M*1.5)*L+(L?0:.7),T=d.la+d.lb;return{at:[-.06*E,.69,0],f:[1,-1].map(I=>[I*(d.hw+.1)+.06*E,-.6,0]),h:[1,-1].map(I=>{let P=ni(.5-.5*I*E*1.3,0,1);return[Ee(I*(.16+Math.max(0,d.bw-d.sw)),-I*.05,P),Ee(-.38,T*.93,P),.08]}),ep:[[1,0,-.2],[-1,0,-.2]],b:[0,0,-.26*E],hr:[0,-.05,-.06*E]}}),ready:d=>(M,L)=>{let E=Math.sin(M*8)*L;return{at:[0,.69+.012*Math.sin(M*2.2)*L,0],f:[1,-1].map(T=>[T*(d.hw+.04),-.6,0]),h:[[.3+.07*E,.36,.14],[-Math.max(.04,d.bw-d.sw+.06),-.4,.16]],ep:[[.8,-.8,0],[-.8,-.4,-.5]],b:[0,.03,.02],hr:[-.04,-.08,.06],mo:.08}},none:d=>(At(d,1.5,1.5),(M,L)=>({at:[0,.24,-.16],f:[1,-1].map(E=>[E*(d.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[[-.02,-.06,.4+.3*Math.max(0,d.bd-.36)],[-Math.max(0,d.bw-d.sw-.06),-.44,.3+.3*Math.max(0,d.bd-.36)]],ep:[[.9,-.8,-.2],[-1,-.2,-.4]],b:[0,.05*Math.sin(M*.8)*L,0],hr:[-.1,.22*Math.sin(M*.8)*L,.16],slow:1})),doze:d=>(At(d,1.5,1.5),(M,L)=>{let E=ke(-.2,1,Math.sin(M*.9))*L;return{at:[0,.24,-.16],f:[1,-1].map(T=>[T*(d.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[1,-1].map(T=>[T*Math.max(0,d.bw-d.sw-.06),-.44,.3+.3*Math.max(0,d.bd-.36)]),ep:[[1,-.2,-.4],[-1,-.2,-.4]],b:[.05+.05*E,0,.05*Math.sin(M*.45)*L],hr:[.1+.22*E,0,.1*Math.sin(M*.45)*L],mo:-.05,slow:1,zz:1}}),sleep:d=>{let M=d.props,L=Math.max(d.bd*.84,.32),E=.12+L,T=new Mt;M.add(T),u(c.mat,0,.075,0,1.46,.11,.78,T);let I=u(c.white,-.86+.34,.2,0,.4,.16,.5,T);I.position.x=-.8;let P=new Mt;P.position.set(.02,.3,-.05),P.rotation.set(-.1,0,-.12),d.headG.add(P);let F=[[0,0,0],[.02,.22,-.02],[.14,.4,-.05],[.34,.44,-.04],[.48,.3,0]];_(c.red,F.slice(0,3),.001,P);let z=new ts(F.map(q=>Xt(...q)));for(let q=0;q<=34;q++){let pt=q/34,vt=z.getPoint(pt),Ct=Ee(.47,.05,pt**.7);u(c.red,vt.x,vt.y,vt.z,Ct,Ct*.3+.03,Ct*.97,P)}u(c.white,.5,.25,.01,.085,.085,.085,P);let st=new Pt(new an(.45,.075,14,48),c.white);if(st.rotation.x=Math.PI/2,st.scale.y=.96,st.position.y=-.02,P.add(st),d.full>.3){let q=new Mt;q.position.set(1.02,0,.92),M.add(q),m(c.tea,0,.2,0,.135,.105,.34,q),m(c.clear,0,.23,0,.15,.11,.42,q).castShadow=!1,m(c.gloss,.04,.44,0,.016,.016,.36,q,[0,0,-.16])}if(d.full>.6){let q=new Mt;q.position.set(.42,.1,1.12),q.rotation.set(0,.3,Math.PI/2-.05),M.add(q),m(c.gloss,0,0,0,.17,.13,.34,q);for(let pt=0;pt<6;pt++)x(c.fry,(pt%3-1)*.07,.24+.05*(pt%2),(pt%2-.5)*.1,.04,.22,.04,q,[0,pt,.1*(pt-3)])}return(q,pt)=>{let vt=Math.sin(q*1.5)*pt;return{at:[.42,E,0],R:[-Math.PI/2,Math.PI/2,0],f:[[d.hw+.22,-.5,-L*.35],[-d.hw-.18,-.42,.06]],kp:[[.7,.2,1],[-.8,.2,.9]],fp:[.5,.5],fy:.5,h:[[.34,-.2,-L*.3],[.06-d.sw*.1,-.34,d.bd+.05+.02*vt]],ep:[[.6,0,-.8],[-1,.1,.1]],b:[0,0,0],hr:[.06,-.98,-.1+.06*Math.sin(q*.5)*pt],mo:-.02+.05*Math.max(0,vt),slow:1,breathe:.035*vt,zz:1+Math.round(d.full*2),tail:.2}}}};function yt(){for(let P of Jt)Qt(P),P.removeFromParent();if(Jt=[],!ot)return;let d=ot.headG,M=ot.body,L=P=>{let F=new Mt;return P.add(F),Jt.push(F),F},[E,T,I]=ot.neck;if(ot.shades&&(ot.shades.visible=!Ot.glasses),Ot.bow){let P=L(d);P.position.set(0,-.5,.47),P.rotation.x=.25;for(let F of[1,-1]){let z=new Pt(new kn(.115,.2,20),c.gloss);z.scale.z=.5,z.position.x=F*.1,z.rotation.z=F*Math.PI/2,z.castShadow=!0,P.add(z)}u(c.gloss,0,0,.02,.045,.05,.045,P)}if(Ot.medal){let P=L(M);P.position.set(E,T-.17,I+(ot.up?0:ot.form===2?.04:ot.form>=4?.1:-.02)),m(c.gold,0,0,0,.105,.105,.03,P,[Math.PI/2,0,0]),p(c.gloss,0,0,.018,.06,P);for(let F of[1,-1])x(c.gloss,F*.07,.17,-.03,.045,.26,.012,P,[-.2,0,-F*.42])}if(Ot.glasses){let P=L(d);for(let F of[1,-1]){let z=new Pt(new an(.115,.014,12,40),c.gold);z.position.set(F*.175,.075,.475),z.rotation.y=F*.3,P.add(z),_(c.gold,[[F*.29,.09,.44],[F*.43,.12,.24],[F*.5,.12,0]],.012,P)}_(c.gold,[[-.065,.095,.505],[0,.115,.53],[.065,.095,.505]],.012,P)}if(Ot.phones){let P=L(d),F=[];for(let z=0;z<=12;z++){let st=z/12*Math.PI;F.push([Math.cos(st)*.6,.06+Math.sin(st)*.56,.02])}_(c.black,F,.03,P);for(let z of[1,-1])m(c.gloss,z*.62,.02,.02,.17,.17,.11,P,[0,0,Math.PI/2]),m(c.black,z*.55,.02,.02,.18,.18,.07,P,[0,0,Math.PI/2]),p(c.white,z*.68,.02,.02,.085,P,[0,z*Math.PI/2,0])}if(Ot.cape){let P=L(M),F=ot.up,z=F||ot.form>=4,st=ot.vest,q=z?.07:.06,pt=di(ot.S,q,(vt,Ct,It)=>[F?Math.min(-.02-It,ot.cape[1]-Ct,Ct-ot.cape[0]):z?Math.min(-.02-It,1.44-Ct,Ct-.12):Math.min(Ct-ot.back+.1+.1*Math.sin(It*9)*.3,.3-It,It+.92),null,z?.1*(F?ke(.9,-.1,Ct):ke(1.3,.2,Ct)):.05*ke(.2,-.8,It)]);S(pt,9373453,14719520,.035,z?[]:[{c:[0,ot.back+.4,-.25],r:[-1,0,0],u:[0,0,1],s:.15}],P)}if(Ot.crown){let P=L(d);P.position.set(0,.5,-.03),P.scale.setScalar(.92);let F=m(c.gold,0,0,0,.19,.165,.1,P);F.material=c.gold;for(let z=0;z<6;z++){let st=z/6*Math.PI*2,q=new Pt(new kn(.058,.15,16),c.gold);q.position.set(Math.sin(st)*.165,.11,Math.cos(st)*.165),q.castShadow=!0,P.add(q),u(z%2?c.gloss:c.white,Math.sin(st)*.17,.2,Math.cos(st)*.17,.024,.024,.024,P)}}}let lt=new Mt;n.add(lt);let ie=new Pt(new hi(1.5,1.56,.1,96),new sn({color:1776158,roughness:.5,metalness:.3}));ie.position.y=-.055,ie.receiveShadow=!0,lt.add(ie);let Bt=new Pt(new an(1.5,.02,12,140),new sn({color:9437190,emissive:16713744,emissiveIntensity:1}));Bt.rotation.x=Math.PI/2,Bt.position.y=-.004,lt.add(Bt);let $t=new sn({color:4868174,roughness:.5}),Oe=new sn({color:9437190,emissive:16713744,emissiveIntensity:.9,roughness:.4}),Et=[];for(let d=0;d<60;d++){let M=d/60*Math.PI*2,L=d%5?.06:.11,E=new Pt(new zn(d%5?.014:.028,.01,L),$t);E.position.set(Math.sin(M)*(1.43-L/2),.001,Math.cos(M)*(1.43-L/2)),E.rotation.y=M,lt.add(E),Et.push(E)}t.bare&&(lt.visible=!1);function jt(d){let M=(E,T)=>{let I=new qn;return E.forEach(([P,F],z)=>I[z?"lineTo":"moveTo"](P,F)),new Pt(new ti(I,{depth:.12,bevelEnabled:!1}),T)},L=d==="sleep"?1+Math.round(ot.full*2)+1:d==="doze"?1:0;for(let E=0;E<L;E++){let T=M([[-.5,.5],[.5,.5],[.5,.28],[-.16,-.26],[.5,-.26],[.5,-.5],[-.5,-.5],[-.5,-.28],[.16,.26],[-.5,.26]],c.speed);T.userData={z:E/L,s:.2},et.add(T)}if(d==="none"){let E=new Mt;_(c.spark,[[-.5,.45,0],[-.3,.85,0],[.15,.92,0],[.48,.58,0],[.28,.15,0],[0,-.1,0],[0,-.38,0]],.11,E),u(c.spark,0,-.78,0,.14,.14,.14,E),E.position.set(.78,1.95,.2),E.scale.setScalar(.19),E.userData={s:.19},et.add(E)}if(d==="cheer")for(let[E,T,I]of[[1.2,1.98,.17],[1.44,1.66,.1],[-1.26,1.86,.13]]){let P=new qn;for(let z=0;z<8;z++){let st=z*Math.PI/4,q=z%2?.3:1;P[z?"lineTo":"moveTo"](Math.sin(st)*q,Math.cos(st)*q)}let F=new Pt(new ti(P,{depth:.1,bevelEnabled:!1}),c.spark);F.position.set(E,T,.2),F.userData={s:I},et.add(F)}if(d==="hungry"){let E=new Mt;for(let[I,P,F]of[[0,0,.3],[-.3,-.34,.075],[-.42,-.5,.042]])u(c.white,I,P,-.05,F*1.12,F,.02,E).castShadow=!1;let T=new Mt;T.rotation.z=-.6,T.position.set(-.02,.02,.03),E.add(T),u(c.crisp,0,.05,0,.1,.125,.05,T),m(c.cream,0,-.12,0,.022,.022,.14,T);for(let I of[1,-1])u(c.cream,I*.02,-.19,0,.027,.027,.027,T);E.position.set(1.12,1.98,.2),E.userData={s:1},et.add(E)}if(d==="dance")for(let E=0;E<4;E++){let T=new Mt;u(c.heart,0,0,0,.075,.055,.03,T,[0,0,.4]),x(c.heart,.06,.15,0,.022,.3,.022,T),x(c.heart,.11,.28,0,.12,.05,.022,T,[0,0,-.35]),T.userData={note:E/4,s:1},et.add(T)}if(d==="run")for(let[E,T]of[[1.25,.26],[1.02,.34],[.8,.22]]){let I=new Pt(new zn(T,.035,.02),c.speed);I.position.set(-1.2,E,.2),I.userData={line:E},et.add(I)}}let me=d=>d>=6&&d<17?"day":d>=17&&d<19?"dusk":"night",Wt=(d,M=1)=>new sn({color:0,emissive:d,emissiveIntensity:M}),ft=(d,M=.8,L)=>h(d,M,L),Ut=-.11,Ie=(d,M,L,E=5.4)=>{let T=L.length-1,I=[],P=[],F=[];L.forEach((st,q)=>{let pt=new Le(st),vt=Ut-.4+(E-Ut+.4)*q/T;I.push(-17,vt,M,17,vt,M),P.push(pt.r,pt.g,pt.b,pt.r,pt.g,pt.b),q<T&&F.push(q*2,q*2+1,q*2+2,q*2+1,q*2+3,q*2+2)});let z=new bn;z.setAttribute("position",new dn(new Float32Array(I),3)),z.setAttribute("color",new dn(new Float32Array(P),3)),z.setIndex(F),d.add(new Pt(z,new Fn({vertexColors:!0})))},te=d=>(d.castShadow=!1,d),G=d=>(Math.sin(d*127.1+3.7)*43758.5453%1+1)%1,zt=(d,M,L=46)=>{for(let E=0;E<L;E++){let T=.012+.014*G(E+90);te(u(Wt(16777215,1.4),-11+22*G(E),1.5+2.6*G(E+40),M+.05,T,T,.004,d))}},at=(d,M,L,E,T,I,P=1)=>{for(let[F,z,st]of[[0,0,.34],[.36,-.05,.25],[-.36,-.06,.24],[.14,.16,.24],[-.16,.12,.2]])te(u(Wt(I,P),M+F*T,L+z*T,E,st*T*1.25,st*T*.72,.02,d))},_t=(d,M=1.68)=>te(m(new Fn({color:787718,transparent:!0,opacity:.5}),0,Ut+.03,0,M,M,.004,d,null,64)),Vt=(d,M,L)=>{let[E,T,I]=L[M];d.hemi.intensity=E,d.key.intensity=T,d.key.color.set(I)},Ht=(d,M,L)=>{_(c.black,M,.01,d);let E=new ts(M.map(I=>new V(...I))),T=Math.round(E.getLength()/.42);for(let I=1;I<T;I++){let P=E.getPoint(I/T);te(u(Wt([16764794,16747114,16773320][I%3],L?2.4:.7),P.x,P.y-.07,P.z,.036,.05,.036,d))}},Ce={beach(d,M,L){let E=M==="night",T=M==="dusk",I=-8.6;Ie(d,I,{day:[12577271,9425906,5222630,3117014],dusk:[16765066,16751196,14180474,6965900],night:[2570094,1515855,725557,461604]}[M]),E&&zt(d,I),te(u(Wt(E?16774095:T?16769946:16774863,1.5),E?2.35:T?-1:2.5,E?3:T?.62:3.05,I+.04,T?.52:.38,T?.52:.38,.01,d));for(let[k,it,Ft]of[[-2.7,2.7,1.3],[1,3.3,1],[5.6,2.6,1.5],[-6.6,3,1.4]])at(d,k,it,I+.08,Ft,E?2371676:T?16762528:16777215,E?.7:1);for(let[k,it,Ft]of[[3.6,1.5,.55],[4.9,1.1,.38],[-7.5,2,.7]])te(u(Wt(E?1055539:T?8014428:4165510,.8),k,Ut+.05,I+.12,it,Ft,.05,d));({day:[1937344,2598351,4571352,8379360],dusk:[9067136,11561592,13665396,15247496],night:[793152,1057358,1454174,2048112]})[M].forEach((k,it)=>te(x(Wt(k,.95),0,Ut-.03+it*.004,I+.7+it*1.35,34,.03,1.4,d)));for(let[k,it]of[[-3.28,.09],[-3.75,.05],[-4.9,.03],[-6.3,.02]]){let Ft=[];for(let ue=0;ue<=40;ue++)Ft.push([-15+ue*.75,Ut+.02,k+.1*Math.sin(ue*1.7)+.06*Math.sin(ue*.6)]);let gt=_(Wt(E?10466528:16777215,E?.7:1),Ft,it*.5,d);gt.castShadow=!1,gt.scale.y=.4,gt.position.y=(Ut+.02)*.6}if(E||T)for(let k=0;k<12;k++)te(x(Wt(E?15265023:16769184,.9),(E?2.2:-1)+(G(k)-.5)*.5,Ut+.005,I+.5+k*.36,.22+.5*G(k+9),.006,.03,d));let F=ft(13081190,.95),z=ft(11107406,.95);te(x(z,0,Ut-.05,-3.02,34,.08,.34,d)),te(x(F,0,Ut-.04,1.2,34,.08,8.2,d));for(let k=0;k<46;k++)te(u(k%3?z:F,-7+14*G(k),Ut,-2.7+3.4*G(k+50),.16+.2*G(k+7),.018,.06,d));te(m(ft(9398852,.95),0,Ut+.006,0,1.92,1.96,.03,d,null,64)),_t(d);let st=(k,it,Ft,gt,ue=1)=>{let Me=new Mt;Me.position.set(k,Ut,it),Me.scale.setScalar(ue),d.add(Me);let Ue=[0,.25,.5,.75,1].map(Se=>[gt*Se*Se,Ft*Se,0]);_(ft(9069112,.9),Ue,.085,Me);for(let Se=1;Se<12;Se++){let Ye=Se/12;m(ft(7162408,.9),gt*Ye*Ye,Ft*Ye,0,.098,.088,.035,Me)}for(let Se=0;Se<9;Se++){let Ye=Se/9*Math.PI*2+.3,hn=Se%2?ft(3115578,.6):ft(4629828,.6);for(let He=0;He<4;He++){let he=u(hn,gt+Math.cos(Ye)*(.2+He*.25),Ft+.1-He*He*.07,Math.sin(Ye)*(.2+He*.25),.22,.03,.115-He*.02,Me);he.rotation.order="YZX",he.rotation.set(0,-Ye,-.08-He*.22)}}for(let Se of[0,2.1,4.2])u(ft(5913116,.7),gt+Math.cos(Se)*.12,Ft-.08,Math.sin(Se)*.12,.085,.095,.085,Me)};st(2.55,-2.5,2.95,-.42),st(-4.6,-2.7,3.1,.6,1.05),st(6.4,-2.9,2.8,-.5),st(5.5,-3,2.3,.4,.9);let q=(k,it,Ft,gt)=>{let ue=new Mt;ue.position.set(k,Ut,it),ue.rotation.z=.12,d.add(ue),m(ft(15789026),0,1.05,0,.028,.028,2.1,ue);for(let Me=0;Me<10;Me++){let Ue=new Pt(new ns(1,8,8,Me/10*Math.PI*2,Math.PI/5,0,.98),new sn({color:Me%2?Ft:gt,roughness:.8,side:Sn}));Ue.scale.y=.72,Ue.position.y=1.4,Ue.castShadow=!0,ue.add(Ue)}u(c.gold,0,2.14,0,.045,.06,.045,ue)};q(-1.95,-2.15,10820128,15920354),q(4.1,-2.2,2060175,15920354);let pt=(k,it,Ft)=>{let gt=new Mt;gt.position.set(k,Ut,it),gt.rotation.y=.22,d.add(gt);let ue=ft(10119740,.7);x(ue,0,.24,.1,.62,.05,1,gt),x(ft(Ft,.9),0,.29,.1,.56,.06,.98,gt),x(ue,0,.46,-.55,.62,.05,.56,gt,[.85,0,0]),x(ft(Ft,.9),0,.5,-.53,.56,.06,.54,gt,[.85,0,0]);for(let Me of[-.26,.26])for(let Ue of[-.3,.52])x(ue,Me,.11,Ue,.05,.24,.05,gt);u(c.white,0,.67,-.66,.17,.06,.09,gt,[.85,0,0])};pt(-1.98,-1.95,10820128),pt(4.2,-1.9,2784668);let vt=new Mt;vt.position.set(1.72,Ut+.92,-2.35),vt.rotation.set(-.1,-.12,-.13),d.add(vt),u(c.gloss,0,0,0,.29,1.05,.055,vt),u(c.white,0,0,.012,.2,.93,.052,vt),u(c.gloss,0,0,.02,.05,.9,.05,vt),p(c.gloss,0,.36,.066,.13,vt);let Ct=new Mt;Ct.position.set(2.02,Ut,-.98),d.add(Ct);let It=ft(14199666,.95);m(It,0,.05,0,.34,.38,.12,Ct),m(It,0,.2,0,.15,.17,.24,Ct);for(let k of[.6,2.5,4.4]){m(It,Math.cos(k)*.24,.17,Math.sin(k)*.24,.075,.085,.18,Ct);let it=new Pt(new kn(.09,.11,16),c.red);it.position.set(Math.cos(k)*.24,.31,Math.sin(k)*.24),Ct.add(it)}let Yt=new Pt(new kn(.18,.18,20),c.red);Yt.position.y=.41,Ct.add(Yt),m(c.steel,0,.55,0,.006,.006,.16,Ct),x(c.white,.05,.6,0,.09,.05,.006,Ct);let ee=new Mt;ee.position.set(-2.05,Ut+.21,-.72),ee.rotation.set(.4,.3,.3),d.add(ee);for(let k=0;k<6;k++){let it=new Pt(new ns(.21,8,16,k/6*Math.PI*2,Math.PI/3),ft([13115434,16052456,15776044,16052456,2785200,16052456][k],.45));it.castShadow=!0,ee.add(it)}for(let[k,it,Ft]of[[1.62,-.55,.09],[-1.55,-1.25,.07],[3.1,-.8,.1],[-3.2,-.9,.1]])for(let gt=0;gt<5;gt++){let ue=gt/5*Math.PI*2;u(ft(14709050,.8),k+Math.cos(ue)*Ft*.7,Ut+.022,it+Math.sin(ue)*Ft*.7,Ft*.75,.022,Ft*.32,d,[0,-ue,0])}let $=new Mt;$.position.set(-6.1,Ut,-2.9),d.add($);for(let k of[-.6,.6])for(let it of[-.4,.4])m(ft(9067060),k,.5,it,.05,.06,1,$);x(ft(10119740),0,1.02,0,1.6,.07,1.2,$),x(ft(10820128,.8),0,1.55,-.1,1.15,1,.8,$),x(ft(15920354),0,1.6,.31,.62,.46,.03,$),x(Wt(E?16762992:7320784,E?1.4:.7),0,1.6,.33,.52,.36,.02,$);let rt=new Pt(new kn(1.15,.5,4),ft(15920354));rt.rotation.y=Math.PI/4,rt.position.set(0,2.3,-.1),$.add(rt);let St=new Mt;St.position.set(-3,Ut+.1,-7),d.add(St),te(u(c.white,0,0,0,.48,.15,.16,St)),te(m(ft(9067060),0,.55,0,.018,.018,1.1,St));let U=new qn;if(U.moveTo(.04,.15),U.lineTo(.04,1.1),U.lineTo(.62,.18),St.add(new Pt(new ti(U,{depth:.01,bevelEnabled:!1}),ft(13115434,.9))),!E)for(let[k,it]of[[-.9,3.1],[-.35,3.32],[3.4,2.5]])_(Wt(2829107,.6),[[k-.16,it+.05,I+.2],[k-.07,it+.09,I+.2],[k,it,I+.2],[k+.07,it+.09,I+.2],[k+.16,it+.05,I+.2]],.012,d);if(Ht(d,[[-4.1,3,-2.5],[-2.9,2.55,-2.4],[-1.6,2.72,-2.4],[.2,2.48,-2.45],[2.1,2.85,-2.5],[4,2.5,-2.6],[6,2.7,-2.8]],M!=="day"),Vt(L,M,{day:[1.15,1.9,16774104],dusk:[.7,1.4,16751714],night:[.45,.6,10467071]}),M!=="day"){let k=new ui(16756832,5,7,1.6);k.position.set(-1,2.2,-1.6);let it=k.clone();it.position.set(2.6,2.2,-1.5),d.add(k,it)}},gym(d,M,L){let E=M==="night",T=-2.7,I=ft(6052192,.95),P=ft(2302503,.9),F=ft(10489880,.7),z=new sn({color:6119528,metalness:.75,roughness:.35}),st=Wt(16717344,1.7),q=ft(1907744,.95);te(x(I,0,2.6,T-.05,16,5.6,.1,d));for(let U=0;U<15;U++)for(let k=-20;k<20;k++)G(k*31+U*7)>.55&&te(x(ft([6907245,5591642,6380388][(k+U+60)%3],.95),k*.4+U%2*.2,Ut+.12+U*.24,T+.004,.37,.21,.014,d));te(x(P,0,Ut+.1,T+.04,16,.24,.08,d));for(let U of[2.98,3.03])te(x(st,0,U,T+.06,16,.025,.03,d));te(x(st,0,Ut+.24,T+.07,16,.02,.02,d));for(let U=0;U<11;U++)for(let k=-8;k<8;k++)te(x(ft((U+k)%2?3815487:4473161,.9),k*.98+.49,Ut-.03,T+.5+U*.66,.965,.06,.645,d));for(let U=0;U<90;U++)te(u(U%3?c.red:z,-7.6+15.2*G(U),Ut+.003,T+.3+3.2*G(U+33),.014,.002,.012,d));let pt=new Pt(new an(2,.03,8,90),F);pt.rotation.x=Math.PI/2,pt.position.y=Ut+.005,d.add(pt),te(m(q,0,Ut+.004,0,1.96,1.96,.01,d,null,64)),_t(d);let vt=new Mt;vt.position.set(1.42,2.28,T+.06),d.add(vt),m(P,0,0,0,.56,.56,.06,vt,[Math.PI/2,0,0],48);let Ct=new Pt(new an(.56,.022,10,60),st);Ct.position.z=.04,vt.add(Ct),p(Wt(16777215,1.2),0,-.02,.05,.31,vt);let It={day:[10475250,14217467],dusk:[15766362,16764822],night:[791604,1845848]}[M];for(let U of[-1.55,-5.2,5.2]){let k=new Mt;k.position.set(U,2.22,T+.03),d.add(k),te(x(Wt(It[0],1),0,.24,0,1.5,.5,.02,k)),te(x(Wt(It[1],1),0,-.22,0,1.5,.46,.02,k));for(let it=0;it<9;it++){let Ft=.16+.36*G(it+U*3+40);if(te(x(Wt(E?658976:M==="dusk"?6964816:8363440,.8),-.66+it*.165,-.45+Ft/2,.015,.15,Ft,.01,k)),E)for(let gt=0;gt<3;gt++)te(x(Wt(16765562,1.4),-.69+it*.165+gt%2*.06,-.4+gt*.1*Ft*2.4,.024,.025,.03,.004,k))}for(let it of[-.77,-.26,.26,.77])x(P,it,0,.04,.05,1.04,.07,k);for(let it of[-.49,.03,.51])x(P,0,it,.04,1.58,.05,.07,k)}(U=>{let k=new Mt;k.position.set(U,Ut,-2.15),d.add(k);for(let it of[-.98,.98])x(z,it,.58,0,.07,1.16,.5,k);for(let[it,Ft]of[[.26,.125],[.62,.105],[.98,.088]]){x(P,0,it,.02,1.96,.05,.36,k,[.22,0,0]);for(let gt=0;gt<5;gt++){let ue=-.76+gt*.38;m(z,ue,it+.03+Ft,.03,.026,.026,.2,k,[0,0,Math.PI/2]);for(let Me of[-.1,.1])m(gt%2?c.gloss:q,ue+Me,it+.03+Ft,.03,Ft,Ft,.09,k,[0,0,Math.PI/2],8)}}})(2.12),(U=>{let k=new Mt;k.position.set(U,Ut,-2.05),d.add(k);for(let it of[-.55,.55])for(let Ft of[-.35,.3])x(F,it,1.12,Ft,.07,2.24,.07,k);for(let it of[-.35,.3])x(F,0,2.22,it,1.17,.07,.07,k);for(let it of[-.55,.55])x(F,it,2.22,0,.07,.07,.68,k),x(F,it,.05,0,.07,.07,.9,k),x(z,it,1.24,.38,.06,.05,.12,k);m(z,0,1.31,.4,.022,.022,2.2,k,[0,0,Math.PI/2]);for(let it of[1,-1])m(q,it*.78,1.31,.4,.29,.29,.07,k,[0,0,Math.PI/2]),m(c.gloss,it*.86,1.31,.4,.22,.22,.06,k,[0,0,Math.PI/2]),m(z,it*.78,1.31,.4,.05,.05,.2,k,[0,0,Math.PI/2])})(-2);let $=new Mt;$.position.set(-3.55,0,-1.9),d.add($),m(c.gloss,0,1.45,0,.25,.25,1.15,$),m(c.black,0,1.96,0,.255,.255,.1,$),m(c.black,0,.96,0,.255,.255,.1,$),m(z,0,2.7,0,.015,.015,1.3,$),p(c.white,0,1.46,.25,.13,$);for(let[U,k,it,Ft]of[[1.84,-.98,1,c.gloss],[2.2,-.8,.85,q],[-2,-.75,.9,q]]){let gt=new Mt;gt.position.set(U,Ut,k),gt.scale.setScalar(it),d.add(gt),u(Ft,0,.15,0,.16,.15,.16,gt);let ue=new Pt(new an(.085,.024,10,30),z);ue.position.y=.33,ue.scale.y=1.15,ue.castShadow=!0,gt.add(ue)}u(ft(10820128,.5),3.55,Ut+.4,-1.7,.4,.4,.4,d);let rt=new Mt;rt.position.set(4.9,Ut,-1.75),rt.rotation.y=-.25,d.add(rt),x(c.black,0,.48,.1,.4,.1,1.5,rt);for(let U of[-.5,.7])x(F,0,.22,U,.32,.44,.07,rt);for(let U of[-.42,.42])x(F,U,.62,-.5,.06,1.24,.06,rt);m(z,0,1.16,-.46,.02,.02,1.9,rt,[0,0,Math.PI/2]);for(let U of[1,-1])m(q,U*.74,1.16,-.46,.25,.25,.1,rt,[0,0,Math.PI/2]);let St=new Mt;St.position.set(-5.4,Ut,-1.8),St.rotation.y=.5,d.add(St),x(c.black,0,.14,.1,.72,.16,1.7,St),x(q,0,.23,.15,.54,.02,1.5,St);for(let U of[-.34,.34])x(z,U,.72,-.62,.05,1.1,.06,St,[-.1,0,0]);x(c.black,0,1.28,-.66,.74,.34,.06,St,[-.4,0,0]),x(Wt(16722480,1.1),0,1.29,-.62,.44,.2,.02,St,[-.4,0,0]);for(let U=0;U<3;U++)x(ft(3025971,.6),6.6+U*.5,1,T+.24,.48,2.2,.44,d),x(c.red,6.6+U*.5+.15,1.1,T+.47,.04,.16,.02,d);for(let U of[-4.2,0,4.2])te(x(P,U,3.42,-1.2,2.3,.06,.3,d)),te(x(Wt(16774112,1.8),U,3.385,-1.2,2.2,.02,.22,d));Vt(L,M,{day:[1.5,2,16774892],dusk:[1.25,1.7,16769736],night:[1.05,1.4,15790335]});for(let U of[-1.6,1.8]){let k=new ui(16730688,E?4:2,6,1.6);k.position.set(U,2.7,-1.9),d.add(k)}},park(d,M,L){let E=M==="night",T=M!=="day",I=-8.8,P=T?2:.55;Ie(d,I,{day:[14086395,10870006,6733292,4168927],dusk:[16764564,16092778,11819134,5717888],night:[3811938,2169420,1052467,526368]}[M]),E&&zt(d,I),te(u(Wt(E?16774095:16774080,1.5),3.3,E?3.2:T?1.1:3.2,I+.04,.3,.3,.01,d));for(let[$,rt,St]of[[1.2,3.2,1.1],[-4.6,2.9,1.4],[6.2,2.9,1.3]])at(d,$,rt,I+.08,St,E?3813988:T?16760736:16777215,E?.7:1);for(let $=0;$<26;$++)te(u(Wt(E?1054762:T?6112344:5216862,.8),-9.6+$*.78,Ut+.05,I+.25,.55,.42+.3*G($),.05,d));let F=ft(9273465,.9);te(x(ft(6130250,.95),0,Ut-.06,-6.2,34,.08,5.2,d)),te(x(F,0,Ut-.04,.6,34,.08,8.6,d));for(let $=1;$<5;$++){let rt=new Pt(new an(1.75+$*.52,.012,6,90),ft(6971227,.9));rt.rotation.x=Math.PI/2,rt.position.y=Ut+.003,d.add(rt)}for(let $=0;$<24;$++){let rt=$/24*Math.PI*2;te(x(ft(6971227,.9),Math.cos(rt)*2.9,Ut+.002,Math.sin(rt)*2.9,1.9,.006,.014,d,[0,-rt,0]))}te(m(ft(9244694,.9),0,Ut+.008,0,1.92,1.92,.02,d,null,64)),_t(d);let z=new Mt;z.position.set(-1.72,1.66,-5.6),d.add(z);let st=ft(15789028,.5);for(let $ of[-.16,.16])for(let rt of[1.62,1.2]){let St=new Pt(new an(rt,.032,8,72),rt>1.5?ft(11867164,.5):st);St.position.z=$,z.add(St)}for(let $=0;$<12;$++){let rt=$/12*Math.PI*2,St=Math.cos(rt),U=Math.sin(rt);m(st,St*.8,U*.8,0,.016,.016,1.6,z,[0,0,rt+Math.PI/2],8),te(u(Wt([16765562,16738922,9099519][$%3],P*1.2),St*1.62,U*1.62,.2,.055,.055,.03,z));let k=new Mt;k.position.set(St*1.62,U*1.62-.22,0),z.add(k);let it=ft([13115434,15773740,2918072,3971672,15233068,9064360][$%6],.5);u(it,0,.05,0,.17,.09,.15,k),x(it,0,-.09,0,.3,.14,.26,k),x(Wt(T?16769696:12575474,T?1.2:.6),0,0,0,.27,.07,.24,k)}m(c.gold,0,0,0,.17,.17,.44,z,[Math.PI/2,0,0]),p(c.gloss,0,0,.23,.11,z);for(let $ of[1,-1])for(let rt of[-.28,.28])_(ft(11867164,.5),[[0,0,rt],[$*.42,-.9,rt],[$*.86,-1.8,rt]],.05,z);let q=new Mt;q.position.set(2.15,Ut,-3.35),d.add(q),m(ft(11867164,.5),0,.1,0,1.22,1.28,.18,q,null,48),m(c.gold,0,.2,0,1.2,1.2,.03,q,null,48),m(ft(15722202),0,.95,0,.26,.26,1.5,q);for(let $=0;$<14;$++){let rt=new Pt(new kn(1.32,.62,4,1,!0,$/14*Math.PI*2,Math.PI/7),new sn({color:$%2?10820128:15920354,roughness:.7,side:Sn}));rt.position.y=2.06,rt.castShadow=!0,q.add(rt),te(u(Wt([16765562,16773320][$%2],P*1.2),Math.sin($/14*6.283)*1.29,1.7,Math.cos($/14*6.283)*1.29,.05,.05,.05,q))}m(c.gold,0,1.73,0,1.3,1.3,.1,q,null,48),u(c.gold,0,2.42,0,.09,.11,.09,q);for(let $=0;$<7;$++){let rt=$/7*Math.PI*2+.35,St=new Mt;St.position.set(Math.cos(rt)*.86,.74+.1*Math.sin($*2.2),Math.sin(rt)*.86),St.rotation.y=-rt,q.add(St),m(c.gold,0,.2-.1*Math.sin($*2.2),0,.018,.018,1.55,St);let U=[c.white,ft(9067060,.6),ft(3814969,.6)][$%3];u(U,0,0,0,.11,.12,.24,St),u(U,0,.17,.22,.065,.14,.08,St,[.5,0,0]),u(U,0,.28,.31,.055,.06,.11,St,[.35,0,0]),u(c.gloss,0,.11,-.02,.1,.05,.11,St);for(let k of[1,-1])for(let it of[-.14,.15])m(U,k*.06,-.19,it+.03,.025,.02,.22,St,[k*0+(it>0?-.5:.4),0,0],8)}let pt=$=>.55+1.15*Math.max(0,Math.sin($*.78+1.1))**1.3+.35*Math.sin($*1.7),vt=[];for(let $=0;$<=44;$++){let rt=-9.5+$*.45;vt.push([rt,1+pt(rt),-7.7])}for(let $ of[0,.07])_(ft(13115434,.5),vt.map(([rt,St,U])=>[rt,St+$,U]),.022,d);for(let $=0;$<=44;$+=2)m(st,vt[$][0],(vt[$][1]+Ut)/2,-7.72,.016,.016,vt[$][1]-Ut,d,null,6);for(let $=0;$<4;$++){let rt=vt[36+$]||vt[40];x(ft(15773740,.5),rt[0],rt[1]+.16,-7.66,.36,.17,.16,d,[0,0,.2])}let Ct=($,rt,St)=>{let U=new Mt;U.position.set($,Ut,rt),d.add(U),[[0,0],[.2,-.12],[-.2,-.1],[.1,.22],[-.13,.2],[.28,.12],[-.3,.13]].forEach(([k,it],Ft)=>{let gt=h([13115434,15773740,2918072,15920354,14160923,3971672,15233068][Ft],.25,{clearcoat:.7});u(gt,k,St+it,Ft%3*.08,.135,.165,.135,U),_(c.line,[[k,St+it-.16,Ft%3*.08],[k*.5,St*.62,.03],[0,.3,0]],.004,U)}),x(c.gloss,0,.15,0,.22,.3,.22,U)};Ct(-2.06,-1.15,1.55),Ct(5,-1.4,1.7);let It=new Mt;It.position.set(-3.55,Ut,-2.1),d.add(It),x(ft(11867164,.5),0,.62,0,1,.56,.62,It);for(let $=0;$<6;$++)x(ft(15920354),-.42+$*.17,.62,.312,.07,.56,.01,It);x(new is({color:16777215,transparent:!0,opacity:.22,roughness:.1}),0,1.2,0,.92,.6,.54,It);for(let $=0;$<46;$++)u($%3?ft(16774088):ft(16768906),-.38+.76*G($),.95+.22*G($+20),-.2+.44*G($+60),.055,.05,.055,It);x(c.gold,0,1.53,0,1.04,.05,.66,It),x(ft(11867164,.5),0,1.66,0,.9,.2,.5,It),p(c.white,0,1.66,.26,.075,It);for(let $ of[1,-1]){let rt=new Pt(new an(.24,.028,8,36),c.gold);rt.position.set($*.36,.24,.36),It.add(rt);for(let St=0;St<4;St++)m(c.gold,$*.36,.24,.36,.01,.01,.46,It,[0,0,St*Math.PI/4],6)}let Yt=new Mt;Yt.position.set(5.9,Ut,-4.6),d.add(Yt);for(let $=0;$<16;$++){let rt=$/16*Math.PI*2,St=new sn({color:$%2?10820128:15920354,roughness:.8,side:Sn}),U=new Pt(new hi(1.7,1.75,1.4,4,1,!0,rt,Math.PI/8),St),k=new Pt(new kn(1.95,1.3,4,1,!0,rt,Math.PI/8),St);U.position.y=.7,k.position.y=2.02,Yt.add(U,k)}m(c.gold,0,2.85,0,.02,.02,.5,Yt),x(c.gloss,.18,3,0,.34,.18,.01,Yt);let ee=new Mt;ee.position.set(-6,Ut,-2.6),d.add(ee),x(ft(11867164,.6),0,.55,0,1.3,1.1,.8,ee),x(Wt(T?16767120:9418952,T?1.3:.6),0,1.42,0,1.1,.62,.6,ee);for(let $ of[1,-1])x(ft(15920354),$*.62,1.42,.36,.07,.66,.07,ee);for(let $=0;$<8;$++)x($%2?ft(15920354):ft(10820128),-.63+$*.18,1.86,.34,.18,.05,.52,ee,[.45,0,0]);x(ft(11867164,.6),0,1.98,0,1.44,.3,.8,ee),p(c.gold,0,1.98,.41,.11,ee);for(let $ of[-2.75,3.95])m(c.black,$,1.1,-2.35,.035,.05,2.3,d),u(Wt(16769184,T?2.4:.7),$,2.34,-2.35,.14,.16,.14,d),m(c.black,$,2.5,-2.35,.05,.12,.07,d);if(Ht(d,[[-6.5,3.1,-2.4],[-4.6,2.72,-2.4],[-2.7,3.05,-2.4],[-.9,2.74,-2.45],[.9,3.05,-2.5],[2.6,2.78,-2.45],[4.2,3.05,-2.4],[6.6,2.8,-2.4]],T),E)for(let[$,rt,St,U]of[[.55,2.75,16765562,.55],[-3.6,3.15,16738936,.45],[4.6,3,9099519,.5]])for(let k=0;k<16;k++){let it=k/16*Math.PI*2;for(let Ft=1;Ft<5;Ft++)te(u(Wt(St,2.2-Ft*.3),$+Math.cos(it)*U*Ft*.22,rt+Math.sin(it)*U*Ft*.22-Ft*Ft*.006,I+.5,.02,.02,.006,d))}if(Vt(L,M,{day:[1.1,1.8,16774366],dusk:[.75,1.3,16752748],night:[.5,.6,11577599]}),T)for(let $ of[-2.4,2.4]){let rt=new ui(16756832,6,7,1.6);rt.position.set($,2.1,-1.7),d.add(rt)}},bedroom(d,M,L){let E=(ct,Lt=.8,de)=>h(ct,Lt,de),T=M==="night",I=M==="dusk",P=-.11,F=-2.7,z=(ct,Lt=1)=>new sn({color:0,emissive:ct,emissiveIntensity:Lt}),st=E(8014640,.6),q=E(4926752,.65),pt=E(15327187,.85),vt=E(9244694,.9),Ct=E(10820128,.9),It=E(3814969,.9),Yt=E(15920872,.8),ee=x(E(6968919,.95),0,2.6,F-.05,16,5.6,.1,d);ee.castShadow=!1,x(E(4404794,.9),0,.42,F+.02,16,1.06,.05,d),x(q,0,.97,F+.05,16,.07,.09,d),x(q,0,P+.09,F+.05,16,.18,.08,d);for(let ct=-10;ct<=10;ct++)x(E(3747121,.9),ct*.78,.44,F+.055,.03,.92,.02,d);for(let ct=0;ct<17;ct++){let Lt=F+.2+ct*.4,de=x(E([7161137,7686965,6504493,7358515][ct%4],.55),0,P-.03,Lt,16,.06,.394,d);de.castShadow=!1;for(let ve=-3;ve<=3;ve++)x(q,ve*2.3+ct%3*.77,P+.001,Lt,.012,.004,.39,d).castShadow=!1}let $=E(3813942,.95),rt=m($,0,P+.012,-.05,2.25,2.25,.024,d,null,72);rt.castShadow=!1;for(let[ct,Lt]of[[2.12,pt],[1.9,vt]]){let de=new Pt(new an(ct,.022,8,90),Lt);de.rotation.x=Math.PI/2,de.position.set(0,P+.026,-.05),de.scale.z=.3,de.receiveShadow=!0,d.add(de)}let St=m(new Fn({color:787718,transparent:!0,opacity:.55}),0,P+.03,0,1.68,1.68,.004,d,null,64);St.castShadow=!1;let U=new Mt;U.position.set(-1.38,2.02,F+.03),d.add(U);let k={day:[9425141,14151935],dusk:[15764043,16763274],night:[726068,1911900]}[M];x(z(k[0],T?.8:1),0,.33,0,1.36,.7,.02,U),x(z(k[1],T?.8:1),0,-.33,0,1.36,.64,.02,U);let it=u(z(T?16774088:I?16769162:16773808,1.5),T?.34:-.34,T?.36:I?-.2:.34,.02,.135,.135,.01,U);if(it.castShadow=!1,T){u(z(726068,.8),.41,.4,.035,.115,.115,.01,U);for(let ct=0;ct<16;ct++)u(z(16777215,1.3),-.62+(Math.sin(ct*12.99)*43758.5%1+1)%1*1.24,-.12+(Math.sin(ct*78.23)*12345.6%1+1)%1*.74,.022,.009+ct%3*.004,.009+ct%3*.004,.004,U)}else for(let[ct,Lt,de]of[[.28,.3,.15],[.44,.26,.11],[.13,.25,.1],[-.3,-.02,.1],[-.17,-.05,.08]])u(z(I?16767408:16777215,1.1),ct,Lt,.022,de*1.5,de*.7,.01,U);for(let[ct,Lt,de]of[[-.46,-.52,.22],[-.12,-.55,.2],[.22,-.52,.24],[.52,-.54,.19]])u(z(T?793116:I?7031344:6265426,.8),ct,Lt,.03,de,de*.62,.01,U);x(Yt,0,.71,.05,1.56,.09,.12,U),x(Yt,0,-.7,.07,1.62,.1,.2,U);for(let ct of[-.73,0,.73])x(Yt,ct,0,.05,ct?.09:.05,1.4,.1,U);x(Yt,0,.02,.05,1.4,.05,.08,U);let Ft=m(q,0,.9,.14,.025,.025,2.1,U,[0,0,Math.PI/2]);for(let ct of[1,-1]){u(q,ct*1.06,.9,.14,.05,.05,.05,U);for(let Lt=0;Lt<5;Lt++)m(vt,ct*(.66+Lt*.085),.09,.14+Lt%2*.05,.062,.072,1.62,U,null,14);x(c.gold,ct*.84,-.18,.21,.42,.05,.05,U)}let gt=new Mt;gt.position.set(2.05,P,-1.78),d.add(gt),x(st,0,.24,0,2.9,.26,1.42,gt);for(let ct of[-1.38,1.38])for(let Lt of[-.62,.62])m(q,ct,.06,Lt,.05,.04,.12,gt);x(st,1.46,.72,0,.12,1.25,1.46,gt),x(st,-1.46,.4,0,.1,.55,1.46,gt),x(Yt,0,.47,0,2.76,.22,1.34,gt),u(Yt,1.02,.66,.06,.3,.14,.5,gt),u(pt,.84,.72,.22,.22,.13,.32,gt,[0,0,.5]);let ue=x(vt,-.42,.52,.01,1.92,.22,1.42,gt);for(let ct=0;ct<6;ct++)u(Ct,-1.25+ct*.33,.62,.02,.2,.045,.7,gt);x(pt,.5,.6,.01,.2,.09,1.43,gt),p(Yt,-.35,.47,.73,.15,gt),p(Yt,-1,.47,.73,.1,gt,[0,0,.4]),p(Yt,.22,.47,.73,.1,gt,[0,0,-.4]);let Me=new Mt;Me.position.set(-2.02,P,-2.1),d.add(Me),x(st,0,.36,0,.74,.62,.56,Me),x(q,0,.69,0,.82,.05,.62,Me);for(let ct of[.5,.24])x(E(9066296,.6),0,ct,.285,.64,.21,.02,Me),u(c.gold,0,ct,.31,.03,.03,.03,Me);m(c.gold,-.12,.74,0,.11,.13,.04,Me),m(c.gold,-.12,.9,0,.018,.018,.3,Me);let Ue=new Pt(new hi(.15,.26,.3,28,1,!0),new sn({color:16768942,emissive:16757850,emissiveIntensity:M==="day"?.25:1.5,side:Sn}));Ue.position.set(-.12,1.14,0),Me.add(Ue),u(z(16769704,M==="day"?.6:2.5),-.12,1.1,0,.06,.06,.06,Me),u(c.gloss,.22,.8,.1,.095,.095,.05,Me),u(Yt,.22,.8,.135,.075,.075,.025,Me),x(c.black,.22,.815,.162,.008,.045,.004,Me),x(c.black,.237,.8,.162,.038,.008,.004,Me);for(let ct of[1,-1])u(c.gold,.22+ct*.06,.895,.1,.035,.028,.03,Me);let Se=(ct,Lt,de,ve,Mn,ri)=>{let Hn=new Mt;return Hn.position.set(ct,Lt,F+.05),d.add(Hn),x(Mn,0,0,0,de,ve,.05,Hn),x(ri,0,0,.02,de-.1,ve-.1,.03,Hn),Hn},Ye=Se(1.28,2.1,.78,1,q,E(15721686));p(c.gloss,0,.12,.04,.27,Ye),x(c.black,0,-.3,.04,.44,.045,.01,Ye),x(It,0,-.38,.04,.3,.03,.01,Ye);let hn=Se(2.06,2.38,.5,.5,c.gold,E(9244694));u(Yt,0,-.02,.03,.15,.14,.01,hn);for(let ct of[1,-1])u(Yt,ct*.1,.12,.03,.05,.08,.01,hn,[0,0,-ct*.3]);for(let ct of[1,-1])u(c.black,ct*.05,.01,.045,.018,.022,.006,hn);u(c.black,0,-.05,.045,.025,.018,.006,hn);let He=new Mt;He.position.set(2.12,1.72,F+.18),d.add(He),x(st,0,0,0,.86,.05,.28,He),m(c.gold,-.24,.1,0,.07,.05,.05,He),m(c.gold,-.24,.17,0,.018,.018,.12,He),m(c.gold,-.24,.28,0,.095,.045,.14,He);for(let ct of[1,-1]){let Lt=new Pt(new an(.042,.01,8,20),c.gold);Lt.position.set(-.24+ct*.1,.28,0),He.add(Lt)}for(let ct=0;ct<4;ct++)x([Ct,pt,It,E(10254908)][ct],.06+ct*.062,.15-ct%2*.02,0,.05,.25-ct%2*.04,.18,He,ct===3?[0,0,-.16]:null);let he=[];for(let ct=0;ct<=26;ct++){let Lt=-6.5+ct*.5;he.push([Lt,3.02-.16*Math.abs(Math.sin(ct*Math.PI/4)),F+.1])}_(c.black,he,.01,d);for(let ct=1;ct<26;ct++)u(z([16764794,16747114][ct%2],M==="day"?.7:2.2),he[ct][0],he[ct][1]-.07,F+.11,.036,.05,.036,d).castShadow=!1;let Kt=new Mt;Kt.position.set(1.98,P+.07,-.62),Kt.rotation.y=.5,d.add(Kt),m(pt,0,0,0,.045,.045,.3,Kt,[0,0,Math.PI/2]);for(let ct of[1,-1])for(let Lt of[1,-1])u(pt,ct*.16,0,Lt*.05,.065,.06,.06,Kt);let be=u(E(13229086,.8),-2.16,P+.15,-.72,.15,.15,.15,d),we=new Pt(new an(.151,.01,8,40),Yt);we.position.copy(be.position),we.rotation.set(.6,.5,0),d.add(we);let ne=new Mt;ne.position.set(-3.75,P,-2.35),d.add(ne),x(q,0,1.15,-.16,1.5,2.3,.05,ne);for(let ct of[-.75,.75])x(st,ct,1.15,0,.06,2.3,.42,ne);for(let ct=0;ct<5;ct++)if(x(st,0,.04+ct*.56,0,1.5,.05,.42,ne),ct<4)for(let Lt=0;Lt<9-ct;Lt++){let de=.3+(Lt*7+ct*3)%5*.028;x([vt,pt,It,E(9071162),E(3559531),Ct][(Lt+ct*2)%6],-.62+Lt*.105,.07+ct*.56+de/2,.02,.085,de,.28,ne)}u(c.gloss,.48,.07+3*.56+.13,.05,.13,.13,.13,ne),Zt(E(14180378),.14,(()=>{let ct=new Mt;return ct.position.set(.5,.07+2*.56+.15,.05),ne.add(ct),ct})(),c.line);let ge=(ct,Lt,de)=>{let ve=new Mt;ve.position.set(ct,P,Lt),ve.scale.setScalar(de),d.add(ve),m(E(14275272),0,.22,0,.26,.19,.44,ve),m(q,0,.44,0,.23,.23,.02,ve);for(let Mn=0;Mn<11;Mn++){let ri=Mn*2.4,Hn=.3+Mn%4*.11;u(Mn%2?E(3107628,.6):E(4162872,.6),Math.cos(ri)*Hn*.62,.7+Hn*.9+Mn%3*.1,Math.sin(ri)*Hn*.5,.1,.3,.035,ve,[Math.sin(ri)*.7,-ri,-Math.cos(ri)*.8])}};ge(-2.78,-2.25,.95),ge(6.1,-2.1,1.15);let xe=new Mt;xe.position.set(4.75,P,-2.15),d.add(xe),x(st,0,.92,0,1.7,.07,.72,xe);for(let ct of[-.76,.76])x(q,ct,.45,0,.08,.9,.64,xe);x(c.black,0,1.36,-.16,.82,.5,.04,xe),x(z(8000024,.8),0,1.36,-.135,.76,.44,.01,xe),p(Yt,0,1.35,-.125,.11,xe),m(c.black,0,1.03,-.16,.03,.03,.18,xe),x(It,0,.97,.14,.56,.02,.18,xe),m(c.gloss,.56,1.03,.1,.055,.045,.13,xe);let en=Se(4.75,2.45,1.1,.62,q,It);for(let ct=0;ct<3;ct++)u(ct===1?c.gold:pt,-.32+ct*.32,0,.03,.11,.11,.012,en);let oe=new Mt;oe.position.set(-5.6,P,F+.06),d.add(oe),x(q,0,1.45,0,1.3,2.95,.08,oe),x(E(9066296,.6),0,1.43,.03,1.1,2.78,.07,oe);for(let ct of[2.05,.8])x(st,0,ct,.07,.8,ct>1?1:.95,.03,oe);u(c.gold,.44,1.38,.12,.05,.05,.05,oe),L.hemi.intensity={day:.95,dusk:.6,night:.42}[M],L.key.intensity={day:1.5,dusk:1.1,night:.55}[M],L.key.color.set({day:16774370,dusk:16757370,night:10335487}[M]);let Ne=new ui(16756832,M==="day"?1.2:7,6,1.6);Ne.position.set(-2.05,1.25,-1.75),d.add(Ne);let Ze=new ui(16751200,M==="day"?.6:3.2,8,1.6);Ze.position.set(1.6,2.7,-1.6),d.add(Ze)}},$e=new ji,ln=new Mt;$e.add(ln),$e.environment=n.environment,$e.environmentIntensity=.28;let De={hemi:new fr(16771548,4861738,.8),key:new os(16777215,1.2)};De.key.position.set(-2.4,5.5,5.5),De.key.castShadow=!0,De.key.shadow.mapSize.set(1024,1024),De.key.shadow.radius=6,De.key.shadow.bias=-.001,De.key.shadow.normalBias=.03,Object.assign(De.key.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:.5,far:16}),$e.add(De.hemi,De.key);let vn=null,Ln="",ii=null,Gs=null,fi=()=>vn?`${vn}|${me(Gs??new Date().getHours())}|${i.width}x${i.height}`:"";function Ws(){let d=fi();if(d===Ln)return;let M=Ln.split("|"),L=d.split("|");if(Ln=d,!d){n.background=null,ii?.dispose(),ii=null;return}(M[0]!==L[0]||M[1]!==L[1]||!ln.children.length)&&(Qt(ln),Ce[vn](ln,L[1],De)),ii?.dispose(),ii=new jn(i.width,i.height,{type:e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")?as:Qn,samples:4}),e.setRenderTarget(ii),e.render($e,r),e.setRenderTarget(null),n.background=ii.texture}let wi=[];for(let d=0;d<46;d++){let M=new Pt(new zn(.05,.008,.03),new sn({color:[14426920,16119286,15778666,9276820][d%4],roughness:.5}));M.visible=!1,n.add(M),wi.push({c:M,v:new V,r:new V,t:0})}let fn={form:3,fat:.5,m:.4,act:null,full:0},rn=null,Cn=t.yaw??null,Vn=0,cn=null,Be=0,Xs=0,si=0,ls=!1,b=null,W=2,Q=!1,j=0,X=0,Tt=t.dpr||2,Gt=!0,se=!1,re=()=>{let d=i.clientWidth,M=i.clientHeight;if(!d||!M)return;let L=Math.min(Tt,devicePixelRatio||1);e.setPixelRatio(L),e.setSize(d,M,!1),r.aspect=d/M,r.updateProjectionMatrix(),j=0},_e=d=>d<.5?2*d*d:1-(-2*d+2)**2/2,Te={jump:.95,flex:1.9,dance:2.6,spin:1.2,wave:1.9,grow:1.5,morph:1.3,eat:2.6};function ae(d=wi.length){for(let M of wi.slice(0,d))M.c.visible=!0,M.t=1.6+Math.random()*.9,M.c.position.set((Math.random()-.5)*.5,2.3,(Math.random()-.5)*.5),M.v.set((Math.random()-.5)*3,2+Math.random()*2.2,(Math.random()-.5)*3),M.r.set(Math.random()*9,Math.random()*9,Math.random()*9)}function Ve(d){Q||b?.k==="morph"||(["sleep","doze","full"].includes(ot?.act)?d="grow":ot?.act?d=d==="morph"?d:"jump":d==="flex"&&ot?.form>=4&&(d="eat"),b={k:d,t:0,d:Te[d]||1},gn())}let qe=()=>{let d=rn?.form!==fn.form,M=rn&&rn.act!==fn.act;rn={form:fn.form,fat:fn.fat,act:fn.act,full:fn.full},Dt(rn.form,rn.fat,fn.m,rn.act,rn.full),(d||M)&&!se&&(Cn=t.yaw??(rn.act?mt[rn.act]??.42:Rt[rn.form])),(!Q||d)&&(j=j||0)},Je=()=>!rn||rn.form!==fn.form||Math.abs(rn.fat-fn.fat)>.02||rn.act!==fn.act||Math.abs(rn.full-fn.full)>.1;function yn(d){Be+=d,w.value=Q?0:Be;let M=Q?0:1;rn||qe(),Je()&&!b&&(Q?qe():b={k:"morph",t:0,d:Te.morph});let L=0,E=0,T=0,I=0,P=0,F=0,z=.03+.03*Math.sin(Be*(ot.form===1?9:3.4))*M,st=1,q=ot.form>=4&&!ot.act?Math.max(0,Math.sin(Be*.55))**6*M:0,pt=1,vt=0;if(b){b.t+=d;let U=ni(b.t/b.d,0,1),k=Math.sin(U*Math.PI);if(b.k==="jump"){let it=ni((U-.2)/.55,0,1);L=.42*4*it*(1-it),E=U<.2?-.1*Math.sin(U/.2*Math.PI):U>.75?-.12*Math.sin((U-.75)/.25*Math.PI):.04,I=-.12*Math.sin(it*Math.PI*2),z=.2,st=3}if(b.k==="flex"&&(vt=k,E=.03*Math.sin(b.t*11)*k),b.k==="dance"){let it=b.t*8.5;T=.09*Math.sin(it)*k,L=.09*Math.abs(Math.sin(it))*k,P=.4*Math.sin(it/2)*k,z=.15,st=3}b.k==="spin"&&(P=_e(U)*Math.PI*2,L=.12*k),b.k==="wave"&&(F=k,z=.14,st=2.5),b.k==="eat"&&(q=Math.max(q,ke(0,.2,U)*ke(1,.8,U))),b.k==="grow"&&(E=.05*Math.sin(b.t*16)*(1-U)),b.k==="morph"&&(P=_e(U)*Math.PI*4,pt=1-.3*Math.exp(-(((U-.5)/.16)**2)),L=.25*k,U>=.5&&!b.l&&(b.l=1,qe(),ae(22))),U>=1&&(b=null)}let Ct=ot.act?9:ot.form,It=Math.sin(Be*(ot.act==="sleep"?1.5:2.1))*M,Yt=ot.body;ht.position.y=L,ht.rotation.set(I,P,T),ht.scale.setScalar(pt),ot.props.scale.setScalar(pt<.99?Math.max(.01,2*pt-1):1),Yt.scale.set(1+.006*It-E*.4,1+.008*It+E,1+.008*It-E*.4);let ee=[0,0,0],$=null;if(ot.act&&($=bt(Be,d,M),ee=$.hr||ee,z=($.mo??.04)+(M&&!$.slow?.02*Math.sin(Be*5):0),$.breathe&&Yt.scale.set(1+$.breathe*.6,1,1+$.breathe*1.6),($.slow||$.tail)&&(st=.25),F)){let U=ot.limbs[0];U.w.rotation.z+=.3*Math.sin(Be*10)*F}if(Ct===1){let U=Be*8.5*M+.9;Yt.position.y=.07+.05*Math.abs(Math.sin(U)),Yt.rotation.x=.025*Math.sin(U*2);for(let k of ot.limbs)k.rotation.x=.62*Math.sin(U+k.userData.ph)*(k.userData.front?1:-1)*(k.userData.front?1:.85);ee=[.03*Math.sin(U*2),0,0]}if(Ct===3){let U=M*.5*(1-Math.cos(Be*1.9));Yt.position.y=.045-.15*U,Yt.rotation.x=-.02*U;for(let k of ot.limbs)k.position.y0??=k.position.y,k.scale.y=1-.15*U/(k.userData.front?.68:.63);ee=[-.07*U,0,0]}if(Ct===0&&(ee=[.02*It,.16*Math.sin(Be*.7)*M,.05*Math.sin(Be*1.1)*M]),Ct===2&&(Yt.scale.x+=.035*vt+.01*It,Yt.scale.z+=.03*vt,ee=[-.05*vt,.06*Math.sin(Be*.8)*M,0]),Ct===4||Ct===5){ee=[-.05+.05*q,.03*Math.sin(Be)*M,.05*Math.sin(Be*1.7)*M];let[U,k]=ot.limbs;U.rotation.set(-.55*q-.25*F,-.35*q*(Ct===5?1:.9),.25*F*Math.sin(Be*9)),Ct===5&&(k.rotation.x=-.06*Math.sin(Be*1.7)*M),q>.5&&(z=.1*Math.abs(Math.sin(Be*12))),ot.limbs[2].rotation.x=.05*Math.sin(Be*2.3)*M,ot.limbs[3].rotation.x=.05*Math.sin(Be*2.3+1.5)*M}else if(Ct!==9)if(F&&Ct!==3){let U=ot.limbs[0];U.rotation.x=-1.25*F+0,U.rotation.z=.25*Math.sin(Be*10)*F}else Ct!==1&&(ot.limbs[0].rotation.x=0,ot.limbs[0].rotation.z=0);$?ot.headG.rotation.set(...ee):ot.headG.rotation.set(ee[0]+(Ct>=4?-.06:0),ee[1]+[-.28,-.24,-.16,-.34,-.04,-.02][Ct],ee[2]+(Ct<4?.05:.02)),ot.head.jaw.rotation.x=z,ot.tail.rotation.z=.16*Math.sin(Be*5*(st>1?2:1))*M*Math.min(2,st),ot.tail.rotation.y=.12*Math.sin(Be*3.1)*M,W-=d,W<-.13&&(W=2+Math.random()*3.5);for(let U of ot.head.eyes)U.scale.y=W<0&&M?.1:.84;et.children.forEach((U,k)=>{let it=U.userData,Ft=it.s;if(it.z!=null){let gt=(Be*.28*M+it.z+.15)%1,ue=ot.act==="sleep";U.position.set((ue?-.55:.42)+.42*gt+.05*Math.sin(Be*2+k),(ue?1.25:1.75)+.85*gt,.3),U.scale.setScalar(.09+.15*gt),U.rotation.z=.25*Math.sin(Be*1.4+k*2),U.visible=gt>.05&&gt<.96;return}if(it.note!=null){let gt=(Be*.4*M+it.note+.1)%1;U.position.set((k%2?1:-1)*(.95+.25*gt)+.06*Math.sin(Be*4+k),.9+1*gt,.3),U.scale.setScalar(Math.sin(gt*Math.PI)*.95+.05),U.rotation.z=.2*Math.sin(Be*5+k);return}if(it.line){U.visible=Math.abs(Math.sin(Cn))>.25,U.position.x=-Math.sign(Math.sin(Cn)||1)*(1.15+.18*((Be*2.4+k*.33)%1));return}U.scale.setScalar(Ft*(1+(Ft===1&&Ct===9?.03:.14)*Math.sin(Be*3.2+k*1.7)*M)),Ct===1&&(U.visible=Math.abs(Math.sin(Cn))>.25,U.position.x=-Math.sign(Math.sin(Cn)||1)*(1.26+.1*((Be*2.2+k*.33)%1)))}),et.visible=pt>.97,cn||(Vn*=Math.exp(-d*2.3),Cn+=Vn*d),tt.rotation.y=Cn,lt.rotation.y=Cn;for(let U of wi)U.c.visible&&(U.t-=d,U.v.y-=5.5*d,U.v.multiplyScalar(1-d*.9),U.c.position.addScaledVector(U.v,d),U.c.rotation.set(U.r.x*Be,U.r.y*Be,U.r.z),(U.t<0||U.c.position.y<0)&&(U.c.visible=!1));let rt=Math.tan(r.fov*Math.PI/360),St=Math.max(1.72/rt,1.6/(rt*r.aspect))*(t.zoom||1);j=j?Ee(j,St,1-Math.exp(-d*4)):St,r.position.set(0,1.2+j*.13,j),r.lookAt(0,1.2,0),(vn||Ln)&&(r.updateMatrixWorld(),Ws()),e.render(n,r),Gt&&(Gt=!1,t.onReady?.())}let Ge=()=>b||cn||Math.abs(Vn)>.02||Je()||wi.some(d=>d.c.visible);function le(d){if(si=0,!ls)return;let M=d-Xs;if(M<(Ge()?14:31)){si=requestAnimationFrame(le);return}if(Xs=d,X=M>42&&M<400?X+1:Math.max(0,X-2),X>20)if(X=0,O.k)Tt>1.25&&(Tt=1.25,o.shadow.mapSize.set(512,512),o.shadow.map?.dispose(),o.shadow.map=null,re());else{O.k=.6;for(let L of B)L.lod(.6)}yn(Math.min(b?.14:.05,M/1e3)),(!Q||Ge())&&(si=requestAnimationFrame(le))}function gn(){ls&&!si&&(si=requestAnimationFrame(le))}i.style.touchAction="pan-y",i.addEventListener("pointerdown",d=>{cn={x:d.clientX,y:d.clientY,yaw:Cn,t:performance.now(),m:0,px:d.clientX,pt:performance.now()},Vn=0,i.setPointerCapture(d.pointerId),gn()}),i.addEventListener("pointermove",d=>{if(!cn)return;let M=d.clientX-cn.x,L=performance.now();cn.m=Math.max(cn.m,Pn(M,d.clientY-cn.y)),cn.m>8&&(se=!0),Cn=cn.yaw+M*.011;let E=(d.clientX-cn.px)*.011/Math.max(.008,(L-cn.pt)/1e3);Vn=Ee(Vn,ni(E,-14,14),.5),cn.px=d.clientX,cn.pt=L,gn()});let We=d=>{if(!cn)return;let M=d.type==="pointerup"&&cn.m<8&&performance.now()-cn.t<450;(performance.now()-cn.pt>90||Q)&&(Vn=0),cn=null,M&&t.onTap?.(),gn()};i.addEventListener("pointerup",We),i.addEventListener("pointercancel",We),i.addEventListener("keydown",d=>{(d.key==="ArrowLeft"||d.key==="ArrowRight")&&(d.preventDefault(),se=!0,Cn+=d.key==="ArrowLeft"?-.3:.3,gn()),(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),t.onTap?.())});let Dn=new ResizeObserver(()=>{re(),gn()});return Dn.observe(i),re(),{play:Ve,party:ae,show(d){ls=d,Xs=performance.now(),d?gn():si&&(cancelAnimationFrame(si),si=0)},set(d){if(d.form!=null&&(fn.form=ni(Math.round(d.form),0,5)),d.fat!=null&&(fn.fat=ni(d.fat,0,1)),d.m!=null&&(fn.m=d.m),d.act!==void 0&&(fn.act=dt[d.act]?d.act:null),d.full!=null&&(fn.full=ni(d.full,0,1)),d.room!==void 0&&(vn=Ce[d.room]?d.room:null),d.hour!==void 0&&(Gs=d.hour),d.still!=null&&(Q=d.still),d.now&&(b=null,qe()),d.acc){let M=!1;for(let L in Ot){let E=d.acc.includes(L)?1:0;Ot[L]!==E&&(Ot[L]=E,M=!0)}M&&yt()}d.part!=null&&Et.forEach((M,L)=>{M.material=L<Math.round(d.part*60)?Oe:$t}),gn()},info:()=>({...e.info.render}),frame(d={}){return d.yaw!=null&&(Cn=d.yaw),d.t!=null&&(Be=d.t),d.move&&(b={k:d.move,t:d.at,d:Te[d.move]}),yn(1e-4),rn.form},dispose(){ls=!1,ii?.dispose(),Dn.disconnect(),e.dispose()}}}export{Ym as createAvatar};
