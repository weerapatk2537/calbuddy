/* CalBuddy avatar. Source: src/avatar.src.js. Includes three.js r170, MIT License, see src/THREE-LICENSE.txt */
var Jl=0,mc=1,Kl=2;var Sl=1,ec=2,On=3,ei=0,Ke=1,hn=2,jn=0,Yi=1,gc=2,_c=3,xc=4,Ql=5,gi=100,jl=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,ah=203,La=204,Da=205,oh=206,ch=207,lh=208,hh=209,uh=210,dh=211,fh=212,ph=213,mh=214,Ua=0,Na=1,Fa=2,Ki=3,Oa=4,Ba=5,za=6,ka=7,bl=0,gh=1,_h=2,ti=0,xh=1,vh=2,yh=3,nc=4,Mh=5,Sh=6,bh=7;var wl=300,Qi=301,ji=302,Va=303,Ha=304,qr=306,Ga=1e3,vi=1001,Wa=1002,Mn=1003,wh=1004;var Hs=1005;var An=1006,Kr=1007;var yi=1008;var Hn=1009,El=1010,Tl=1011,Cs=1012,ic=1013,Mi=1014,zn=1015,Bs=1016,sc=1017,rc=1018,ts=1020,Al=35902,Cl=1021,Rl=1022,yn=1023,Il=1024,Pl=1025,Zi=1026,es=1027,Ll=1028,ac=1029,Dl=1030,oc=1031;var cc=1033,fr=33776,pr=33777,mr=33778,gr=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,$a=36196,Ja=37492,Ka=37496,Qa=37808,ja=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,co=37818,lo=37819,ho=37820,uo=37821,_r=36492,fo=36494,po=36495,Ul=36283,mo=36284,go=36285,_o=36286;var xr=2300,xo=2301,Qr=2302,vc=2400,yc=2401,Mc=2402;var Eh=3200,Th=3201;var Nl=0,Ah=1,Qn="",rn="srgb",ls="srgb-linear",Yr="linear",Re="srgb";var Pi=7680;var Sc=519,Ch=512,Rh=513,Ih=514,Fl=515,Ph=516,Lh=517,Dh=518,Uh=519,bc=35044;var wc="300 es",kn=2e3,vr=2001,ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jr=Math.PI/180,vo=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Nh(i,t){return(i%t+t)%t}function ta(i,t,e){return(1-e)*i+e*t}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],m=n[2],d=n[5],g=n[8],S=s[0],_=s[3],p=s[6],L=s[1],C=s[4],A=s[7],G=s[2],N=s[5],B=s[8];return r[0]=a*S+o*L+l*G,r[3]=a*_+o*C+l*N,r[6]=a*p+o*A+l*B,r[1]=h*S+c*L+f*G,r[4]=h*_+c*C+f*N,r[7]=h*p+c*A+f*B,r[2]=m*S+d*L+g*G,r[5]=m*_+d*C+g*N,r[8]=m*p+d*A+g*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*a-o*h,m=o*l-c*r,d=h*r-a*l,g=e*f+n*m+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=f*S,t[1]=(s*h-c*n)*S,t[2]=(o*n-s*a)*S,t[3]=m*S,t[4]=(c*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=d*S,t[7]=(n*l-h*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ea.makeScale(t,e)),this}rotate(t){return this.premultiply(ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ea=new de;function Ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=yr("canvas");return i.style.display="block",i}var Ec={};function Ss(i){i in Ec||(Ec[i]=!0,console.warn(i))}function Oh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Bh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var we={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?Yr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tc=[.64,.33,.3,.6,.15,.06],Ac=[.2126,.7152,.0722],Cc=[.3127,.329],Rc=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[ls]:{primaries:Tc,whitePoint:Cc,transfer:Yr,toXYZ:Rc,fromXYZ:Ic,luminanceCoefficients:Ac,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:Tc,whitePoint:Cc,transfer:Re,toXYZ:Rc,fromXYZ:Ic,luminanceCoefficients:Ac,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Li,yo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=yr("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kh=0,Mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(na(s[a].image)):r.push(na(s[a]))}else r=na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vh=0,fn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=An,a=yi,o=yn,l=Hn,h=i.DEFAULT_ANISOTROPY,c=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=hs(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=wl;fn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],m=l[1],d=l[5],g=l[9],S=l[2],_=l[6],p=l[10];if(Math.abs(c-m)<.01&&Math.abs(f-S)<.01&&Math.abs(g-_)<.01){if(Math.abs(c+m)<.1&&Math.abs(f+S)<.1&&Math.abs(g+_)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(h+1)/2,A=(d+1)/2,G=(p+1)/2,N=(c+m)/4,B=(f+S)/4,k=(g+_)/4;return C>A&&C>G?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=N/n,r=B/n):A>G?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=N/s,r=k/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=B/r,s=k/r),this.set(n,s,r,e),this}let L=Math.sqrt((_-g)*(_-g)+(f-S)*(f-S)+(m-c)*(m-c));return Math.abs(L)<.001&&(L=1),this.x=(_-g)/L,this.y=(f-S)/L,this.z=(m-c)/L,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3],m=r[a+0],d=r[a+1],g=r[a+2],S=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(o===1){t[e+0]=m,t[e+1]=d,t[e+2]=g,t[e+3]=S;return}if(f!==S||l!==m||h!==d||c!==g){let _=1-o,p=l*m+h*d+c*g+f*S,L=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){let G=Math.sqrt(C),N=Math.atan2(G,p*L);_=Math.sin(_*N)/G,o=Math.sin(o*N)/G}let A=o*L;if(l=l*_+m*A,h=h*_+d*A,c=c*_+g*A,f=f*_+S*A,_===1-o){let G=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=G,h*=G,c*=G,f*=G}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[a],m=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+c*f+l*d-h*m,t[e+1]=l*g+c*m+h*f-o*d,t[e+2]=h*g+c*d+o*m-l*f,t[e+3]=c*g-o*f-l*m-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),f=o(r/2),m=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=m*c*f+h*d*g,this._y=h*d*f-m*c*g,this._z=h*c*g+m*d*f,this._w=h*c*f-m*d*g;break;case"YXZ":this._x=m*c*f+h*d*g,this._y=h*d*f-m*c*g,this._z=h*c*g-m*d*f,this._w=h*c*f+m*d*g;break;case"ZXY":this._x=m*c*f-h*d*g,this._y=h*d*f+m*c*g,this._z=h*c*g+m*d*f,this._w=h*c*f-m*d*g;break;case"ZYX":this._x=m*c*f-h*d*g,this._y=h*d*f+m*c*g,this._z=h*c*g-m*d*f,this._w=h*c*f+m*d*g;break;case"YZX":this._x=m*c*f+h*d*g,this._y=h*d*f+m*c*g,this._z=h*c*g-m*d*f,this._w=h*c*f-m*d*g;break;case"XZY":this._x=m*c*f-h*d*g,this._y=h*d*f-m*c*g,this._z=h*c*g+m*d*f,this._w=h*c*f+m*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],m=n+o+f;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-e)*c)/h,m=Math.sin(e*c)/h;return this._w=a*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*c,this.y=n+l*c+o*h-r*f,this.z=s+l*f+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new z,Pc=new ii,Si=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Ws.subVectors(this.max,_s),Di.subVectors(t.a,_s),Ui.subVectors(t.b,_s),Ni.subVectors(t.c,_s),qn.subVectors(Ui,Di),Yn.subVectors(Ni,Ui),li.subVectors(Di,Ni);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-li.z,li.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,li.z,0,-li.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-li.y,li.x,0];return!sa(e,Di,Ui,Ni,Ws)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,Di,Ui,Ni,Ws))?!1:(Xs.crossVectors(qn,Yn),e=[Xs.x,Xs.y,Xs.z],sa(e,Di,Ui,Ni,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ln=[new z,new z,new z,new z,new z,new z,new z,new z],_n=new z,Gs=new Si,Di=new z,Ui=new z,Ni=new z,qn=new z,Yn=new z,li=new z,_s=new z,Ws=new z,Xs=new z,hi=new z;function sa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),h=e.dot(hi),c=n.dot(hi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Hh=new Si,xs=new z,ra=new z,Rs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);let e=xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(ra)),this.expandByPoint(xs.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new z,aa=new z,qs=new z,Zn=new z,oa=new z,Ys=new z,ca=new z,bo=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){aa.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(aa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qs),o=Zn.dot(this.direction),l=-Zn.dot(qs),h=Zn.lengthSq(),c=Math.abs(1-a*a),f,m,d,g;if(c>0)if(f=a*l-o,m=a*o-l,g=r*c,f>=0)if(m>=-g)if(m<=g){let S=1/c;f*=S,m*=S,d=f*(f+a*m+2*o)+m*(a*f+m+2*l)+h}else m=r,f=Math.max(0,-(a*m+o)),d=-f*f+m*(m+2*l)+h;else m=-r,f=Math.max(0,-(a*m+o)),d=-f*f+m*(m+2*l)+h;else m<=-g?(f=Math.max(0,-(-a*r+o)),m=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+m*(m+2*l)+h):m<=g?(f=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+h):(f=Math.max(0,-(a*r+o)),m=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+m*(m+2*l)+h);else m=a>0?-r:r,f=Math.max(0,-(a*m+o)),d=-f*f+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(aa).addScaledVector(qs,m),d}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),c>=0?(r=(t.min.y-m.y)*c,a=(t.max.y-m.y)*c):(r=(t.max.y-m.y)*c,a=(t.min.y-m.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(o=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){oa.subVectors(e,t),Ys.subVectors(n,t),ca.crossVectors(oa,Ys);let a=this.direction.dot(ca),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);let l=o*this.direction.dot(Ys.crossVectors(Zn,Ys));if(l<0)return null;let h=o*this.direction.dot(oa.cross(Zn));if(h<0||l+h>a)return null;let c=-o*Zn.dot(ca);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(t,e,n,s,r,a,o,l,h,c,f,m,d,g,S,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,f,m,d,g,S,_)}set(t,e,n,s,r,a,o,l,h,c,f,m,d,g,S,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=f,p[14]=m,p[3]=d,p[7]=g,p[11]=S,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),a=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=a*c,d=a*f,g=o*c,S=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+g*h,e[5]=m-S*h,e[9]=-o*l,e[2]=S-m*h,e[6]=g+d*h,e[10]=a*l}else if(t.order==="YXZ"){let m=l*c,d=l*f,g=h*c,S=h*f;e[0]=m+S*o,e[4]=g*o-d,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-o,e[2]=d*o-g,e[6]=S+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*c,d=l*f,g=h*c,S=h*f;e[0]=m-S*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*c,e[9]=S-m*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*c,d=a*f,g=o*c,S=o*f;e[0]=l*c,e[4]=g*h-d,e[8]=m*h+S,e[1]=l*f,e[5]=S*h+m,e[9]=d*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,d=a*h,g=o*l,S=o*h;e[0]=l*c,e[4]=S-m*f,e[8]=g*f+d,e[1]=f,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*f+g,e[10]=m-S*f}else if(t.order==="XZY"){let m=a*l,d=a*h,g=o*l,S=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=m*f+S,e[5]=a*c,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*c,e[10]=S*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gh,t,Wh)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),$n.crossVectors(n,cn),$n.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),$n.crossVectors(n,cn)),$n.normalize(),Zs.crossVectors(cn,$n),s[0]=$n.x,s[4]=Zs.x,s[8]=cn.x,s[1]=$n.y,s[5]=Zs.y,s[9]=cn.y,s[2]=$n.z,s[6]=Zs.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],m=n[9],d=n[13],g=n[2],S=n[6],_=n[10],p=n[14],L=n[3],C=n[7],A=n[11],G=n[15],N=s[0],B=s[4],k=s[8],T=s[12],w=s[1],D=s[5],Y=s[9],X=s[13],J=s[2],st=s[6],Z=s[10],it=s[14],$=s[3],tt=s[7],St=s[11],Nt=s[15];return r[0]=a*N+o*w+l*J+h*$,r[4]=a*B+o*D+l*st+h*tt,r[8]=a*k+o*Y+l*Z+h*St,r[12]=a*T+o*X+l*it+h*Nt,r[1]=c*N+f*w+m*J+d*$,r[5]=c*B+f*D+m*st+d*tt,r[9]=c*k+f*Y+m*Z+d*St,r[13]=c*T+f*X+m*it+d*Nt,r[2]=g*N+S*w+_*J+p*$,r[6]=g*B+S*D+_*st+p*tt,r[10]=g*k+S*Y+_*Z+p*St,r[14]=g*T+S*X+_*it+p*Nt,r[3]=L*N+C*w+A*J+G*$,r[7]=L*B+C*D+A*st+G*tt,r[11]=L*k+C*Y+A*Z+G*St,r[15]=L*T+C*X+A*it+G*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],m=t[10],d=t[14],g=t[3],S=t[7],_=t[11],p=t[15];return g*(+r*l*f-s*h*f-r*o*m+n*h*m+s*o*d-n*l*d)+S*(+e*l*d-e*h*m+r*a*m-s*a*d+s*h*c-r*l*c)+_*(+e*h*f-e*o*d-r*a*f+n*a*d+r*o*c-n*h*c)+p*(-s*o*c-e*l*f+e*o*m+s*a*f-n*a*m+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],m=t[10],d=t[11],g=t[12],S=t[13],_=t[14],p=t[15],L=f*_*h-S*m*h+S*l*d-o*_*d-f*l*p+o*m*p,C=g*m*h-c*_*h-g*l*d+a*_*d+c*l*p-a*m*p,A=c*S*h-g*f*h+g*o*d-a*S*d-c*o*p+a*f*p,G=g*f*l-c*S*l-g*o*m+a*S*m+c*o*_-a*f*_,N=e*L+n*C+s*A+r*G;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=L*B,t[1]=(S*m*r-f*_*r-S*s*d+n*_*d+f*s*p-n*m*p)*B,t[2]=(o*_*r-S*l*r+S*s*h-n*_*h-o*s*p+n*l*p)*B,t[3]=(f*l*r-o*m*r-f*s*h+n*m*h+o*s*d-n*l*d)*B,t[4]=C*B,t[5]=(c*_*r-g*m*r+g*s*d-e*_*d-c*s*p+e*m*p)*B,t[6]=(g*l*r-a*_*r-g*s*h+e*_*h+a*s*p-e*l*p)*B,t[7]=(a*m*r-c*l*r+c*s*h-e*m*h-a*s*d+e*l*d)*B,t[8]=A*B,t[9]=(g*f*r-c*S*r-g*n*d+e*S*d+c*n*p-e*f*p)*B,t[10]=(a*S*r-g*o*r+g*n*h-e*S*h-a*n*p+e*o*p)*B,t[11]=(c*o*r-a*f*r-c*n*h+e*f*h+a*n*d-e*o*d)*B,t[12]=G*B,t[13]=(c*S*s-g*f*s+g*n*m-e*S*m-c*n*_+e*f*_)*B,t[14]=(g*o*s-a*S*s-g*n*l+e*S*l+a*n*_-e*o*_)*B,t[15]=(a*f*s-c*o*s+c*n*l-e*f*l-a*n*m+e*o*m)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,f=o+o,m=r*h,d=r*c,g=r*f,S=a*c,_=a*f,p=o*f,L=l*h,C=l*c,A=l*f,G=n.x,N=n.y,B=n.z;return s[0]=(1-(S+p))*G,s[1]=(d+A)*G,s[2]=(g-C)*G,s[3]=0,s[4]=(d-A)*N,s[5]=(1-(m+p))*N,s[6]=(_+L)*N,s[7]=0,s[8]=(g+C)*B,s[9]=(_-L)*B,s[10]=(1-(m+S))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),a=Fi.set(s[4],s[5],s[6]).length(),o=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let h=1/r,c=1/a,f=1/o;return xn.elements[0]*=h,xn.elements[1]*=h,xn.elements[2]*=h,xn.elements[4]*=c,xn.elements[5]*=c,xn.elements[6]*=c,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=kn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),d,g;if(o===kn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===vr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn){let l=this.elements,h=1/(e-t),c=1/(n-s),f=1/(a-r),m=(e+t)*h,d=(n+s)*c,g,S;if(o===kn)g=(a+r)*f,S=-2*f;else if(o===vr)g=r*f,S=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=S,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fi=new z,xn=new Pe,Gh=new z(0,0,0),Wh=new z(1,1,1),$n=new z,Zs=new z,cn=new z,Lc=new Pe,Dc=new ii,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],f=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xh=0,Uc=new z,Oi=new ii,Un=new Pe,$s=new z,vs=new z,qh=new z,Yh=new ii,Nc=new z(1,0,0),Fc=new z(0,1,0),Oc=new z(0,0,1),Bc={type:"added"},Zh={type:"removed"},Bi={type:"childadded",child:null},la={type:"childremoved",child:null},tn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Cn,n=new ii,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new de}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Nc,t)}rotateY(t){return this.rotateOnAxis(Fc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Uc.copy(t).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nc,t)}translateY(t){return this.translateOnAxis(Fc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(vs,$s,this.up):Un.lookAt($s,vs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Un),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zh),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,qh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Yh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),m=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};tn.DEFAULT_UP=new z(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new z,Nn=new z,ha=new z,Fn=new z,zi=new z,ki=new z,zc=new z,ua=new z,da=new z,fa=new z,pa=new Ie,ma=new Ie,ga=new Ie,_i=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Nn.subVectors(n,e),ha.subVectors(t,e);let a=vn.dot(vn),o=vn.dot(Nn),l=vn.dot(ha),h=Nn.dot(Nn),c=Nn.dot(ha),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let m=1/f,d=(h*l-o*c)*m,g=(a*c-o*l)*m;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pa,r.x),a.addScaledVector(ma,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Nn.subVectors(t,e),vn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),vn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zi.subVectors(s,n),ki.subVectors(r,n),ua.subVectors(t,n);let l=zi.dot(ua),h=ki.dot(ua);if(l<=0&&h<=0)return e.copy(n);da.subVectors(t,s);let c=zi.dot(da),f=ki.dot(da);if(c>=0&&f<=c)return e.copy(s);let m=l*f-c*h;if(m<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(zi,a);fa.subVectors(t,r);let d=zi.dot(fa),g=ki.dot(fa);if(g>=0&&d<=g)return e.copy(r);let S=d*h-l*g;if(S<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(ki,o);let _=c*g-d*f;if(_<=0&&f-c>=0&&d-g>=0)return zc.subVectors(r,s),o=(f-c)/(f-c+(d-g)),e.copy(s).addScaledVector(zc,o);let p=1/(_+S+m);return a=S*p,o=m*p,e.copy(n).addScaledVector(zi,a).addScaledVector(ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function _a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Nh(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_a(a,r,t+1/3),this.g=_a(a,r,t),this.b=_a(a,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Bl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return we.fromWorkingColorSpace($e.copy(this),t),Math.round(Xe($e.r*255,0,255))*65536+Math.round(Xe($e.g*255,0,255))*256+Math.round(Xe($e.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=rn){we.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Js);let n=ta(Jn.h,Js.h,e),s=ta(Jn.s,Js.s,e),r=ta(Jn.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new pe;pe.NAMES=Bl;var $h=0,bi=class extends ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=hs(),this.name="",this.blending=Yi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sn=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new z,Ks=new Mt,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}};var wr=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Er=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jh=0,dn=new Pe,xa=new tn,Vi=new z,ln=new Si,ys=new Si,We=new z,Qe=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ol(t)?Er:wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(ln.min,ys.min),ln.expandByPoint(We),We.addVectors(ln.max,ys.max),ln.expandByPoint(We)):(ln.expandByPoint(ys.min),ln.expandByPoint(ys.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)We.fromBufferAttribute(o,h),l&&(Vi.fromBufferAttribute(t,h),We.add(Vi)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new z,l[k]=new z;let h=new z,c=new z,f=new z,m=new Mt,d=new Mt,g=new Mt,S=new z,_=new z;function p(k,T,w){h.fromBufferAttribute(n,k),c.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),m.fromBufferAttribute(r,k),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),c.sub(h),f.sub(h),d.sub(m),g.sub(m);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(S.copy(c).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),_.copy(f).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(D),o[k].add(S),o[T].add(S),o[w].add(S),l[k].add(_),l[T].add(_),l[w].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let k=0,T=L.length;k<T;++k){let w=L[k],D=w.start,Y=w.count;for(let X=D,J=D+Y;X<J;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let C=new z,A=new z,G=new z,N=new z;function B(k){G.fromBufferAttribute(s,k),N.copy(G);let T=o[k];C.copy(T),C.sub(G.multiplyScalar(G.dot(T))).normalize(),A.crossVectors(N,T);let D=A.dot(l[k])<0?-1:1;a.setXYZW(k,C.x,C.y,C.z,D)}for(let k=0,T=L.length;k<T;++k){let w=L[k],D=w.start,Y=w.count;for(let X=D,J=D+Y;X<J;X+=3)B(t.getX(X+0)),B(t.getX(X+1)),B(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,h=new z,c=new z,f=new z;if(t)for(let m=0,d=t.count;m<d;m+=3){let g=t.getX(m+0),S=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,_),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),n.setXYZ(m+0,c.x,c.y,c.z),n.setXYZ(m+1,c.x,c.y,c.z),n.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,f=o.normalized,m=new h.constructor(l.length*c),d=0,g=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*c;for(let p=0;p<c;p++)m[g++]=h[d++]}return new qe(m,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){let m=h[c],d=t(m,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,m=h.length;f<m;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let m=0,d=f.length;m<d;m++)c.push(f[m].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kc=new Pe,ui=new bo,Qs=new Rs,Vc=new z,js=new z,tr=new z,er=new z,va=new z,nr=new z,Hc=new z,ir=new z,Ft=class extends tn{constructor(t=new Qe,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){nr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],f=r[l];c!==0&&(va.fromBufferAttribute(f,t),a?nr.addScaledVector(va,c):nr.addScaledVector(va.sub(e),c))}e.add(nr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(Qs.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Qs,Vc)===null||ui.origin.distanceToSquared(Vc)>(t.far-t.near)**2))&&(kc.copy(r).invert(),ui.copy(t.ray).applyMatrix4(kc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,m=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=m.length;g<S;g++){let _=m[g],p=a[_.materialIndex],L=Math.max(_.start,d.start),C=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let A=L,G=C;A<G;A+=3){let N=o.getX(A),B=o.getX(A+1),k=o.getX(A+2);s=sr(this,p,t,n,h,c,f,N,B,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let _=g,p=S;_<p;_+=3){let L=o.getX(_),C=o.getX(_+1),A=o.getX(_+2);s=sr(this,a,t,n,h,c,f,L,C,A),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=m.length;g<S;g++){let _=m[g],p=a[_.materialIndex],L=Math.max(_.start,d.start),C=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let A=L,G=C;A<G;A+=3){let N=A,B=A+1,k=A+2;s=sr(this,p,t,n,h,c,f,N,B,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let _=g,p=S;_<p;_+=3){let L=_,C=_+1,A=_+2;s=sr(this,a,t,n,h,c,f,L,C,A),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Kh(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ei,o),l===null)return null;ir.copy(o),ir.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ir);return h<e.near||h>e.far?null:{distance:h,point:ir.clone(),object:i}}function sr(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,js),i.getVertexPosition(l,tr),i.getVertexPosition(h,er);let c=Kh(i,t,e,n,js,tr,er,Hc);if(c){let f=new z;_i.getBarycoord(Hc,js,tr,er,f),s&&(c.uv=_i.getInterpolatedAttribute(s,o,l,h,f,new Mt)),r&&(c.uv1=_i.getInterpolatedAttribute(r,o,l,h,f,new Mt)),a&&(c.normal=_i.getInterpolatedAttribute(a,o,l,h,f,new z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:h,normal:new z,materialIndex:0};_i.getNormal(js,tr,er,m.normal),c.face=m,c.barycoord=f}return c}var un=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],f=[],m=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(f,2));function g(S,_,p,L,C,A,G,N,B,k,T){let w=A/B,D=G/k,Y=A/2,X=G/2,J=N/2,st=B+1,Z=k+1,it=0,$=0,tt=new z;for(let St=0;St<Z;St++){let Nt=St*D-X;for(let ce=0;ce<st;ce++){let he=ce*w-Y;tt[S]=he*L,tt[_]=Nt*C,tt[p]=J,h.push(tt.x,tt.y,tt.z),tt[S]=0,tt[_]=0,tt[p]=N>0?1:-1,c.push(tt.x,tt.y,tt.z),f.push(ce/B),f.push(1-St/k),it+=1}}for(let St=0;St<k;St++)for(let Nt=0;Nt<B;Nt++){let ce=m+Nt+st*St,he=m+Nt+st*(St+1),at=m+(Nt+1)+st*(St+1),xt=m+(Nt+1)+st*St;l.push(ce,he,xt),l.push(he,at,xt),$+=6}o.addGroup(d,$,T),d+=$,m+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var jh={clone:ns,merge:je},tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Qh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Tr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new z,Gc=new Mt,Wc=new Mt,Je=class extends Tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Gc,Wc),e.subVectors(Wc,Gc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hi=-90,Gi=1,wo=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Hi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new Je(Hi,Gi,t,e);r.layers=this.layers,this.add(r);let a=new Je(Hi,Gi,t,e);a.layers=this.layers,this.add(a);let o=new Je(Hi,Gi,t,e);o.layers=this.layers,this.add(o);let l=new Je(Hi,Gi,t,e);l.layers=this.layers,this.add(l);let h=new Je(Hi,Gi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(f,m,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends fn{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Eo=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:jn});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=An),new wo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ya=new z,nu=new z,iu=new de,Bn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ya.subVectors(n,e).cross(nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||iu.getNormalMatrix(t),s=this.coplanarPoint(ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Rs,rr=new z,Is=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],f=s[6],m=s[7],d=s[8],g=s[9],S=s[10],_=s[11],p=s[12],L=s[13],C=s[14],A=s[15];if(n[0].setComponents(l-r,m-h,_-d,A-p).normalize(),n[1].setComponents(l+r,m+h,_+d,A+p).normalize(),n[2].setComponents(l+a,m+c,_+g,A+L).normalize(),n[3].setComponents(l-a,m-c,_-g,A-L).normalize(),n[4].setComponents(l-o,m-f,_-S,A-C).normalize(),e===kn)n[5].setComponents(l+o,m+f,_+S,A+C).normalize();else if(e===vr)n[5].setComponents(o,f,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rr.x=s.normal.x>0?t.max.x:t.min.x,rr.y=s.normal.y>0?t.max.y:t.min.y,rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function su(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,c),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,h){let c=l.array,f=l.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,c);else{f.sort((d,g)=>d.start-g.start);let m=0;for(let d=1;d<f.length;d++){let g=f[m],S=f[d];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++m,f[m]=S)}f.length=m+1;for(let d=0,g=f.length;d<g;d++){let S=f[d];i.bufferSubData(h,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Cr=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,f=t/o,m=e/l,d=[],g=[],S=[],_=[];for(let p=0;p<c;p++){let L=p*m-a;for(let C=0;C<h;C++){let A=C*f-r;g.push(A,-L,0),S.push(0,0,1),_.push(C/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let L=0;L<o;L++){let C=L+h*p,A=L+h*(p+1),G=L+1+h*(p+1),N=L+1+h*p;d.push(C,A,N),d.push(A,G,N)}this.setIndex(d),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(S,3)),this.setAttribute("uv",new Le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,au=`#ifdef USE_ALPHAHASH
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
#endif`,ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uu=`#ifdef USE_AOMAP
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
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fu=`#ifdef USE_BATCHING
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
#endif`,pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xu=`#ifdef USE_IRIDESCENCE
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
#endif`,vu=`#ifdef USE_BUMPMAP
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cu=`#define PI 3.141592653589793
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
} // validated`,Ru=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iu=`vec3 transformedNormal = objectNormal;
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
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qu=`#ifdef USE_GRADIENTMAP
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
}`,Yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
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
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nd=`PhysicalMaterial material;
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
#endif`,id=`struct PhysicalMaterial {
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
}`,sd=`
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,od=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pd=`#if defined( USE_POINTS_UV )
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
#endif`,md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,Cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,af=`uniform sampler2D t2D;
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`#include <common>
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
}`,df=`#if DEPTH_PACKING == 3200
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
}`,ff=`#define DISTANCE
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
}`,pf=`#define DISTANCE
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`uniform float scale;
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
}`,xf=`uniform vec3 diffuse;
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
}`,vf=`#include <common>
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
}`,yf=`uniform vec3 diffuse;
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
}`,Mf=`#define LAMBERT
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
}`,Sf=`#define LAMBERT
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
}`,bf=`#define MATCAP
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
}`,wf=`#define MATCAP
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
}`,Ef=`#define NORMAL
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
}`,Tf=`#define NORMAL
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
}`,Af=`#define PHONG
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
}`,Cf=`#define PHONG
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
}`,Rf=`#define STANDARD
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
}`,If=`#define STANDARD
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
}`,Pf=`#define TOON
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
}`,Lf=`#define TOON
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
}`,Df=`uniform float size;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Ff=`uniform vec3 color;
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
}`,Of=`uniform float rotation;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:ru,alphahash_pars_fragment:au,alphamap_fragment:ou,alphamap_pars_fragment:cu,alphatest_fragment:lu,alphatest_pars_fragment:hu,aomap_fragment:uu,aomap_pars_fragment:du,batching_pars_vertex:fu,batching_vertex:pu,begin_vertex:mu,beginnormal_vertex:gu,bsdfs:_u,iridescence_fragment:xu,bumpmap_pars_fragment:vu,clipping_planes_fragment:yu,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:Su,clipping_planes_vertex:bu,color_fragment:wu,color_pars_fragment:Eu,color_pars_vertex:Tu,color_vertex:Au,common:Cu,cube_uv_reflection_fragment:Ru,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Pu,displacementmap_vertex:Lu,emissivemap_fragment:Du,emissivemap_pars_fragment:Uu,colorspace_fragment:Nu,colorspace_pars_fragment:Fu,envmap_fragment:Ou,envmap_common_pars_fragment:Bu,envmap_pars_fragment:zu,envmap_pars_vertex:ku,envmap_physical_pars_fragment:Ku,envmap_vertex:Vu,fog_vertex:Hu,fog_pars_vertex:Gu,fog_fragment:Wu,fog_pars_fragment:Xu,gradientmap_pars_fragment:qu,lightmap_pars_fragment:Yu,lights_lambert_fragment:Zu,lights_lambert_pars_fragment:$u,lights_pars_begin:Ju,lights_toon_fragment:Qu,lights_toon_pars_fragment:ju,lights_phong_fragment:td,lights_phong_pars_fragment:ed,lights_physical_fragment:nd,lights_physical_pars_fragment:id,lights_fragment_begin:sd,lights_fragment_maps:rd,lights_fragment_end:ad,logdepthbuf_fragment:od,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:dd,map_particle_fragment:fd,map_particle_pars_fragment:pd,metalnessmap_fragment:md,metalnessmap_pars_fragment:gd,morphinstance_vertex:_d,morphcolor_vertex:xd,morphnormal_vertex:vd,morphtarget_pars_vertex:yd,morphtarget_vertex:Md,normal_fragment_begin:Sd,normal_fragment_maps:bd,normal_pars_fragment:wd,normal_pars_vertex:Ed,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Cd,clearcoat_normal_fragment_maps:Rd,clearcoat_pars_fragment:Id,iridescence_pars_fragment:Pd,opaque_fragment:Ld,packing:Dd,premultiplied_alpha_fragment:Ud,project_vertex:Nd,dithering_fragment:Fd,dithering_pars_fragment:Od,roughnessmap_fragment:Bd,roughnessmap_pars_fragment:zd,shadowmap_pars_fragment:kd,shadowmap_pars_vertex:Vd,shadowmap_vertex:Hd,shadowmask_pars_fragment:Gd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:Zd,specularmap_pars_fragment:$d,tonemapping_fragment:Jd,tonemapping_pars_fragment:Kd,transmission_fragment:Qd,transmission_pars_fragment:jd,uv_pars_fragment:tf,uv_pars_vertex:ef,uv_vertex:nf,worldpos_vertex:sf,background_vert:rf,background_frag:af,backgroundCube_vert:of,backgroundCube_frag:cf,cube_vert:lf,cube_frag:hf,depth_vert:uf,depth_frag:df,distanceRGBA_vert:ff,distanceRGBA_frag:pf,equirect_vert:mf,equirect_frag:gf,linedashed_vert:_f,linedashed_frag:xf,meshbasic_vert:vf,meshbasic_frag:yf,meshlambert_vert:Mf,meshlambert_frag:Sf,meshmatcap_vert:bf,meshmatcap_frag:wf,meshnormal_vert:Ef,meshnormal_frag:Tf,meshphong_vert:Af,meshphong_frag:Cf,meshphysical_vert:Rf,meshphysical_frag:If,meshtoon_vert:Pf,meshtoon_frag:Lf,points_vert:Df,points_frag:Uf,shadow_vert:Nf,shadow_frag:Ff,sprite_vert:Of,sprite_frag:Bf},At={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Tn={basic:{uniforms:je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new pe(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:je([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:je([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new pe(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:je([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:je([At.points,At.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:je([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:je([At.common,At.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:je([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:je([At.sprite,At.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:je([At.common,At.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:je([At.lights,At.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Tn.physical={uniforms:je([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var ar={r:0,b:0,g:0},fi=new Cn,zf=new Pe;function kf(i,t,e,n,s,r,a){let o=new pe(0),l=r===!0?0:1,h,c,f=null,m=0,d=null;function g(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?e:t).get(C)),C}function S(L){let C=!1,A=g(L);A===null?p(o,l):A&&A.isColor&&(p(A,1),C=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?n.buffers.color.setClear(0,0,0,1,a):G==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(L,C){let A=g(C);A&&(A.isCubeTexture||A.mapping===qr)?(c===void 0&&(c=new Ft(new un(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:ns(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(G,N,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),fi.copy(C.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),c.material.uniforms.envMap.value=A,c.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zf.makeRotationFromEuler(fi)),c.material.toneMapped=we.getTransfer(A.colorSpace)!==Re,(f!==A||m!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,m=A.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Ft(new Cr(2,2),new Rn({name:"BackgroundMaterial",uniforms:ns(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=we.getTransfer(A.colorSpace)!==Re,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||m!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,m=A.version,d=i.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null))}function p(L,C){L.getRGB(ar,zl(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,C,a)}return{getClearColor:function(){return o},setClearColor:function(L,C=1){o.set(L),l=C,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,p(o,l)},render:S,addToRenderList:_}}function Vf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(w,D,Y,X,J){let st=!1,Z=f(X,Y,D);r!==Z&&(r=Z,h(r.object)),st=d(w,X,Y,J),st&&g(w,X,Y,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,A(w,D,Y,X),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function h(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function f(w,D,Y){let X=Y.wireframe===!0,J=n[w.id];J===void 0&&(J={},n[w.id]=J);let st=J[D.id];st===void 0&&(st={},J[D.id]=st);let Z=st[X];return Z===void 0&&(Z=m(l()),st[X]=Z),Z}function m(w){let D=[],Y=[],X=[];for(let J=0;J<e;J++)D[J]=0,Y[J]=0,X[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:X,object:w,attributes:{},index:null}}function d(w,D,Y,X){let J=r.attributes,st=D.attributes,Z=0,it=Y.getAttributes();for(let $ in it)if(it[$].location>=0){let St=J[$],Nt=st[$];if(Nt===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Nt=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Nt=w.instanceColor)),St===void 0||St.attribute!==Nt||Nt&&St.data!==Nt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==X}function g(w,D,Y,X){let J={},st=D.attributes,Z=0,it=Y.getAttributes();for(let $ in it)if(it[$].location>=0){let St=st[$];St===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));let Nt={};Nt.attribute=St,St&&St.data&&(Nt.data=St.data),J[$]=Nt,Z++}r.attributes=J,r.attributesNum=Z,r.index=X}function S(){let w=r.newAttributes;for(let D=0,Y=w.length;D<Y;D++)w[D]=0}function _(w){p(w,0)}function p(w,D){let Y=r.newAttributes,X=r.enabledAttributes,J=r.attributeDivisors;Y[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),J[w]!==D&&(i.vertexAttribDivisor(w,D),J[w]=D)}function L(){let w=r.newAttributes,D=r.enabledAttributes;for(let Y=0,X=D.length;Y<X;Y++)D[Y]!==w[Y]&&(i.disableVertexAttribArray(Y),D[Y]=0)}function C(w,D,Y,X,J,st,Z){Z===!0?i.vertexAttribIPointer(w,D,Y,J,st):i.vertexAttribPointer(w,D,Y,X,J,st)}function A(w,D,Y,X){S();let J=X.attributes,st=Y.getAttributes(),Z=D.defaultAttributeValues;for(let it in st){let $=st[it];if($.location>=0){let tt=J[it];if(tt===void 0&&(it==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),it==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),tt!==void 0){let St=tt.normalized,Nt=tt.itemSize,ce=t.get(tt);if(ce===void 0)continue;let he=ce.buffer,at=ce.type,xt=ce.bytesPerElement,Ot=at===i.INT||at===i.UNSIGNED_INT||tt.gpuType===ic;if(tt.isInterleavedBufferAttribute){let vt=tt.data,Rt=vt.stride,re=tt.offset;if(vt.isInstancedInterleavedBuffer){for(let Qt=0;Qt<$.locationSize;Qt++)p($.location+Qt,vt.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Qt=0;Qt<$.locationSize;Qt++)_($.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Qt=0;Qt<$.locationSize;Qt++)C($.location+Qt,Nt/$.locationSize,at,St,Rt*xt,(re+Nt/$.locationSize*Qt)*xt,Ot)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<$.locationSize;vt++)p($.location+vt,tt.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<$.locationSize;vt++)_($.location+vt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let vt=0;vt<$.locationSize;vt++)C($.location+vt,Nt/$.locationSize,at,St,Nt*xt,Nt/$.locationSize*vt*xt,Ot)}}else if(Z!==void 0){let St=Z[it];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv($.location,St);break;case 3:i.vertexAttrib3fv($.location,St);break;case 4:i.vertexAttrib4fv($.location,St);break;default:i.vertexAttrib1fv($.location,St)}}}}L()}function G(){k();for(let w in n){let D=n[w];for(let Y in D){let X=D[Y];for(let J in X)c(X[J].object),delete X[J];delete D[Y]}delete n[w]}}function N(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let Y in D){let X=D[Y];for(let J in X)c(X[J].object),delete X[J];delete D[Y]}delete n[w.id]}function B(w){for(let D in n){let Y=n[D];if(Y[w.id]===void 0)continue;let X=Y[w.id];for(let J in X)c(X[J].object),delete X[J];delete Y[w.id]}}function k(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:T,dispose:G,releaseStatesOfGeometry:N,releaseStatesOfProgram:B,initAttributes:S,enableAttribute:_,disableUnusedAttributes:L}}function Hf(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),e.update(c,n,f))}function o(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let d=0;for(let g=0;g<f;g++)d+=c[g];e.update(d,n,1)}function l(h,c,f,m){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)a(h[g],c[g],m[g]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,c,0,m,0,f);let g=0;for(let S=0;S<f;S++)g+=c[S]*m[S];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==yn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let k=B===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Hn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==zn&&!k)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=g>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:L,maxVaryings:C,maxFragmentUniforms:A,vertexTextures:G,maxSamples:N}}function Wf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let d=f.length!==0||m||n!==0||s;return s=m,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=c(f,m,0)},this.setState=function(f,m,d){let g=f.clippingPlanes,S=f.clipIntersection,_=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!_)r?c(null):h();else{let L=r?0:n,C=L*4,A=p.clippingState||null;l.value=A,A=c(g,m,C,d);for(let G=0;G!==C;++G)A[G]=e[G];p.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=L}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,m,d,g){let S=f!==null?f.length:0,_=null;if(S!==0){if(_=l.value,g!==!0||_===null){let p=d+S*4,L=m.matrixWorldInverse;o.getNormalMatrix(L),(_===null||_.length<p)&&(_=new Float32Array(p));for(let C=0,A=d;C!==S;++C,A+=4)a.copy(f[C]).applyMatrix4(L,o),a.normal.toArray(_,A),_[A+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}function Xf(i){let t=new WeakMap;function e(a,o){return o===Va?a.mapping=Qi:o===Ha&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Va||o===Ha)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Eo(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Rr=class extends Tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xi=4,Xc=[.125,.215,.35,.446,.526,.582],xi=20,Ma=new Rr,qc=new pe,Sa=null,ba=0,wa=0,Ea=!1,mi=(1+Math.sqrt(5))/2,Wi=1/mi,Yc=[new z(-mi,Wi,0),new z(mi,Wi,0),new z(-Wi,0,mi),new z(Wi,0,mi),new z(0,mi,-Wi),new z(0,mi,Wi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sa=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sa,ba,wa),this._renderer.xr.enabled=Ea,t.scissorTest=!1,or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sa=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Bs,format:yn,colorSpace:ls,depthBuffer:!1},s=Zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qf(r)),this._blurMaterial=Yf(r,t,e)}return s}_compileMaterial(t){let e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,n,s){let o=new Je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,m=c.toneMapping;c.getClearColor(qc),c.toneMapping=ti,c.autoClear=!1;let d=new Sn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Ft(new un,d),S=!1,_=t.background;_?_.isColor&&(d.color.copy(_),t.background=null,S=!0):(d.color.copy(qc),S=!0);for(let p=0;p<6;p++){let L=p%3;L===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):L===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let C=this._cubeSize;or(s,L*C,p>2?C:0,C,C),c.setRenderTarget(s),S&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=m,c.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ma)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yc[(s-r-1)%Yc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Ft(this._lodPlanes[s],h),m=h.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xi-1),S=r/g,_=isFinite(r)?1+Math.floor(c*S):xi;_>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${xi}`);let p=[],L=0;for(let B=0;B<xi;++B){let k=B/S,T=Math.exp(-k*k/2);p.push(T),B===0?L+=T:B<_&&(L+=2*T)}for(let B=0;B<p.length;B++)p[B]=p[B]/L;m.envMap.value=t.texture,m.samples.value=_,m.weights.value=p,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:C}=this;m.dTheta.value=g,m.mipInt.value=C-n;let A=this._sizeLods[s],G=3*A*(s>C-Xi?s-C+Xi:0),N=4*(this._cubeSize-A);or(e,G,N,3*A,2*A),l.setRenderTarget(e),l.render(f,Ma)}};function qf(i){let t=[],e=[],n=[],s=i,r=i-Xi+1+Xc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Xi?l=Xc[a-i+Xi-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,f=1+h,m=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,g=6,S=3,_=2,p=1,L=new Float32Array(S*g*d),C=new Float32Array(_*g*d),A=new Float32Array(p*g*d);for(let N=0;N<d;N++){let B=N%3*2/3-1,k=N>2?0:-1,T=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];L.set(T,S*g*N),C.set(m,_*g*N);let w=[N,N,N,N,N,N];A.set(w,p*g*N)}let G=new Qe;G.setAttribute("position",new qe(L,S)),G.setAttribute("uv",new qe(C,_)),G.setAttribute("faceIndex",new qe(A,p)),t.push(G),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zc(i,t,e){let n=new Gn(i,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yf(i,t,e){let n=new Float32Array(xi),s=new z(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function $c(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Jc(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function Zf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Va||l===Ha,c=l===Qi||l===ji;if(h||c){let f=t.get(o),m=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new is(i)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new is(i)),f=h?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $f(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jf(i,t,e,n){let s={},r=new WeakMap;function a(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);for(let g in m.morphAttributes){let S=m.morphAttributes[g];for(let _=0,p=S.length;_<p;_++)t.remove(S[_])}m.removeEventListener("dispose",a),delete s[m.id];let d=r.get(m);d&&(t.remove(d),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(f,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let S=d[g];for(let _=0,p=S.length;_<p;_++)t.update(S[_],i.ARRAY_BUFFER)}}function h(f){let m=[],d=f.index,g=f.attributes.position,S=0;if(d!==null){let L=d.array;S=d.version;for(let C=0,A=L.length;C<A;C+=3){let G=L[C+0],N=L[C+1],B=L[C+2];m.push(G,N,N,B,B,G)}}else if(g!==void 0){let L=g.array;S=g.version;for(let C=0,A=L.length/3-1;C<A;C+=3){let G=C+0,N=C+1,B=C+2;m.push(G,N,N,B,B,G)}}else return;let _=new(Ol(m)?Er:wr)(m,1);_.version=S;let p=r.get(f);p&&t.remove(p),r.set(f,_)}function c(f){let m=r.get(f);if(m){let d=f.index;d!==null&&m.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function Kf(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*a),e.update(d,n,1)}function h(m,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,m*a,g),e.update(d,n,g))}function c(m,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,g);let _=0;for(let p=0;p<g;p++)_+=d[p];e.update(_,n,1)}function f(m,d,g,S){if(g===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<m.length;p++)h(m[p]/a,d[p],S[p]);else{_.multiDrawElementsInstancedWEBGL(n,d,0,r,m,0,S,0,g);let p=0;for(let L=0;L<g;L++)p+=d[L]*S[L];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function Qf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jf(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,m=n.get(o);if(m===void 0||m.count!==f){let T=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",T)};m!==void 0&&m.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],C=0;d===!0&&(C=1),g===!0&&(C=2),S===!0&&(C=3);let A=o.attributes.position.count*C,G=1;A>t.maxTextureSize&&(G=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let N=new Float32Array(A*G*4*f),B=new Sr(N,A,G,f);B.type=zn,B.needsUpdate=!0;let k=C*4;for(let w=0;w<f;w++){let D=_[w],Y=p[w],X=L[w],J=A*G*4*w;for(let st=0;st<D.count;st++){let Z=st*k;d===!0&&(s.fromBufferAttribute(D,st),N[J+Z+0]=s.x,N[J+Z+1]=s.y,N[J+Z+2]=s.z,N[J+Z+3]=0),g===!0&&(s.fromBufferAttribute(Y,st),N[J+Z+4]=s.x,N[J+Z+5]=s.y,N[J+Z+6]=s.z,N[J+Z+7]=0),S===!0&&(s.fromBufferAttribute(X,st),N[J+Z+8]=s.x,N[J+Z+9]=s.y,N[J+Z+10]=s.z,N[J+Z+11]=X.itemSize===4?s.w:1)}}m={count:f,texture:B,size:new Mt(A,G)},n.set(o,m),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let S=0;S<h.length;S++)d+=h[S];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function tp(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,f=t.get(l,c);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return f}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Ir=class extends fn{constructor(t,e,n,s,r,a,o,l,h,c=Zi){if(c!==Zi&&c!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Zi&&(n=Mi),n===void 0&&c===es&&(n=ts),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vl=new fn,Kc=new Ir(1,1),Hl=new Sr,Gl=new So,Wl=new Ar,Qc=[],jc=[],tl=new Float32Array(16),el=new Float32Array(9),nl=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zr(i,t){let e=jc[t];e===void 0&&(e=new Int32Array(t),jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ep(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;nl.set(n),i.uniformMatrix2fv(this.addr,!1,nl),Ge(e,n)}}function ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;el.set(n),i.uniformMatrix3fv(this.addr,!1,el),Ge(e,n)}}function op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;tl.set(n),i.uniformMatrix4fv(this.addr,!1,tl),Ge(e,n)}}function cp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kc.compareFunction=Fl,r=Kc):r=Vl,e.setTexture2D(t||r,s)}function _p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gl,s)}function xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wl,s)}function vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hl,s)}function yp(i){switch(i){case 5126:return ep;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return rp;case 35675:return ap;case 35676:return op;case 5124:case 35670:return cp;case 35667:case 35671:return lp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return dp;case 36294:return fp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return _p;case 35680:case 36300:case 36308:case 36293:return xp;case 36289:case 36303:case 36311:case 36292:return vp}}function Mp(i,t){i.uniform1fv(this.addr,t)}function Sp(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function bp(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function wp(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Ep(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tp(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ap(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cp(i,t){i.uniform1iv(this.addr,t)}function Rp(i,t){i.uniform2iv(this.addr,t)}function Ip(i,t){i.uniform3iv(this.addr,t)}function Pp(i,t){i.uniform4iv(this.addr,t)}function Lp(i,t){i.uniform1uiv(this.addr,t)}function Dp(i,t){i.uniform2uiv(this.addr,t)}function Up(i,t){i.uniform3uiv(this.addr,t)}function Np(i,t){i.uniform4uiv(this.addr,t)}function Fp(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vl,r[a])}function Op(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gl,r[a])}function Bp(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wl,r[a])}function zp(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hl,r[a])}function kp(i){switch(i){case 5126:return Mp;case 35664:return Sp;case 35665:return bp;case 35666:return wp;case 35674:return Ep;case 35675:return Tp;case 35676:return Ap;case 5124:case 35670:return Cp;case 35667:case 35671:return Rp;case 35668:case 35672:return Ip;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Dp;case 36295:return Up;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return zp}}var To=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yp(e.type)}},Ao=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kp(e.type)}},Co=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ta=/(\w+)(\])?(\[|\.)?/g;function il(i,t){i.seq.push(t),i.map[t.id]=t}function Vp(i,t,e){let n=i.name,s=n.length;for(Ta.lastIndex=0;;){let r=Ta.exec(n),a=Ta.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){il(e,h===void 0?new To(o,i,t):new Ao(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Co(o),il(e,f)),e=f}}}var Ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Vp(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hp=37297,Gp=0;function Wp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rl=new de;function Xp(i){we._getMatrix(rl,we.workingColorSpace,i);let t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function al(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wp(i.getShaderSource(t),a)}else return s}function qp(i,t){let e=Xp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yp(i,t){let e;switch(t){case xh:e="Linear";break;case vh:e="Reinhard";break;case yh:e="Cineon";break;case nc:e="ACESFilmic";break;case Sh:e="AgX";break;case bh:e="Neutral";break;case Mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cr=new z;function Zp(){we.getLuminanceCoefficients(cr);let i=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $p(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Jp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bs(i){return i!==""}function ol(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ro(i){return i.replace(Qp,tm)}var jp=new Map;function tm(i,t){let e=fe[t];if(e===void 0){let n=jp.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ro(e)}var em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(i){return i.replace(em,nm)}function nm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function im(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function sm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ji:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ji&&(t="ENVMAP_MODE_REFRACTION"),t}function am(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bl:t="ENVMAP_BLENDING_MULTIPLY";break;case gh:t="ENVMAP_BLENDING_MIX";break;case _h:t="ENVMAP_BLENDING_ADD";break}return t}function om(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=im(e),h=sm(e),c=rm(e),f=am(e),m=om(e),d=$p(e),g=Jp(r),S=s.createProgram(),_,p,L=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`)):(_=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),p=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?fe.tonemapping_pars_fragment:"",e.toneMapping!==ti?Yp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,qp("linearToOutputTexel",e.outputColorSpace),Zp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),a=Ro(a),a=ol(a,e),a=cl(a,e),o=Ro(o),o=ol(o,e),o=cl(o,e),a=ll(a),o=ll(o),e.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=L+_+a,A=L+p+o,G=sl(s,s.VERTEX_SHADER,C),N=sl(s,s.FRAGMENT_SHADER,A);s.attachShader(S,G),s.attachShader(S,N),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function B(D){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(S).trim(),X=s.getShaderInfoLog(G).trim(),J=s.getShaderInfoLog(N).trim(),st=!0,Z=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,G,N);else{let it=al(s,G,"vertex"),$=al(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+it+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||J==="")&&(Z=!1);Z&&(D.diagnostics={runnable:st,programLog:Y,vertexShader:{log:X,prefix:_},fragmentShader:{log:J,prefix:p}})}s.deleteShader(G),s.deleteShader(N),k=new Ji(s,S),T=Kp(s,S)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let T;this.getAttributes=function(){return T===void 0&&B(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,Hp)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gp++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=G,this.fragmentShader=N,this}var lm=0,Io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Po(t),e.set(t,n)),n}},Po=class{constructor(t){this.id=lm++,this.code=t,this.usedTimes=0}};function hm(i,t,e,n,s,r,a){let o=new br,l=new Io,h=new Set,c=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return h.add(T),T===0?"uv":`uv${T}`}function _(T,w,D,Y,X){let J=Y.fog,st=X.geometry,Z=T.isMeshStandardMaterial?Y.environment:null,it=(T.isMeshStandardMaterial?e:t).get(T.envMap||Z),$=it&&it.mapping===qr?it.image.height:null,tt=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let St=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Nt=St!==void 0?St.length:0,ce=0;st.morphAttributes.position!==void 0&&(ce=1),st.morphAttributes.normal!==void 0&&(ce=2),st.morphAttributes.color!==void 0&&(ce=3);let he,at,xt,Ot;if(tt){let Se=Tn[tt];he=Se.vertexShader,at=Se.fragmentShader}else he=T.vertexShader,at=T.fragmentShader,l.update(T),xt=l.getVertexShaderID(T),Ot=l.getFragmentShaderID(T);let vt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),re=X.isInstancedMesh===!0,Qt=X.isBatchedMesh===!0,ve=!!T.map,ct=!!T.matcap,pt=!!it,U=!!T.aoMap,Gt=!!T.lightMap,ft=!!T.bumpMap,Ut=!!T.normalMap,_t=!!T.displacementMap,$t=!!T.emissiveMap,Pt=!!T.metalnessMap,I=!!T.roughnessMap,E=T.anisotropy>0,q=T.clearcoat>0,rt=T.dispersion>0,lt=T.iridescence>0,nt=T.sheen>0,zt=T.transmission>0,bt=E&&!!T.anisotropyMap,Lt=q&&!!T.clearcoatMap,ge=q&&!!T.clearcoatNormalMap,mt=q&&!!T.clearcoatRoughnessMap,Bt=lt&&!!T.iridescenceMap,Zt=lt&&!!T.iridescenceThicknessMap,kt=nt&&!!T.sheenColorMap,yt=nt&&!!T.sheenRoughnessMap,ne=!!T.specularMap,te=!!T.specularColorMap,ae=!!T.specularIntensityMap,F=zt&&!!T.transmissionMap,wt=zt&&!!T.thicknessMap,K=!!T.gradientMap,ot=!!T.alphaMap,dt=T.alphaTest>0,Et=!!T.alphaHash,jt=!!T.extensions,Ee=ti;T.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let Be={shaderID:tt,shaderType:T.type,shaderName:T.name,vertexShader:he,fragmentShader:at,defines:T.defines,customVertexShaderID:xt,customFragmentShaderID:Ot,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Qt,batchingColor:Qt&&X._colorsTexture!==null,instancing:re,instancingColor:re&&X.instanceColor!==null,instancingMorph:re&&X.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:ls,alphaToCoverage:!!T.alphaToCoverage,map:ve,matcap:ct,envMap:pt,envMapMode:pt&&it.mapping,envMapCubeUVHeight:$,aoMap:U,lightMap:Gt,bumpMap:ft,normalMap:Ut,displacementMap:m&&_t,emissiveMap:$t,normalMapObjectSpace:Ut&&T.normalMapType===Ah,normalMapTangentSpace:Ut&&T.normalMapType===Nl,metalnessMap:Pt,roughnessMap:I,anisotropy:E,anisotropyMap:bt,clearcoat:q,clearcoatMap:Lt,clearcoatNormalMap:ge,clearcoatRoughnessMap:mt,dispersion:rt,iridescence:lt,iridescenceMap:Bt,iridescenceThicknessMap:Zt,sheen:nt,sheenColorMap:kt,sheenRoughnessMap:yt,specularMap:ne,specularColorMap:te,specularIntensityMap:ae,transmission:zt,transmissionMap:F,thicknessMap:wt,gradientMap:K,opaque:T.transparent===!1&&T.blending===Yi&&T.alphaToCoverage===!1,alphaMap:ot,alphaTest:dt,alphaHash:Et,combine:T.combine,mapUv:ve&&S(T.map.channel),aoMapUv:U&&S(T.aoMap.channel),lightMapUv:Gt&&S(T.lightMap.channel),bumpMapUv:ft&&S(T.bumpMap.channel),normalMapUv:Ut&&S(T.normalMap.channel),displacementMapUv:_t&&S(T.displacementMap.channel),emissiveMapUv:$t&&S(T.emissiveMap.channel),metalnessMapUv:Pt&&S(T.metalnessMap.channel),roughnessMapUv:I&&S(T.roughnessMap.channel),anisotropyMapUv:bt&&S(T.anisotropyMap.channel),clearcoatMapUv:Lt&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:ge&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:yt&&S(T.sheenRoughnessMap.channel),specularMapUv:ne&&S(T.specularMap.channel),specularColorMapUv:te&&S(T.specularColorMap.channel),specularIntensityMapUv:ae&&S(T.specularIntensityMap.channel),transmissionMapUv:F&&S(T.transmissionMap.channel),thicknessMapUv:wt&&S(T.thicknessMap.channel),alphaMapUv:ot&&S(T.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Ut||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!st.attributes.uv&&(ve||ot),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Rt,skinning:X.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ve&&T.map.isVideoTexture===!0&&we.getTransfer(T.map.colorSpace)===Re,decodeVideoTextureEmissive:$t&&T.emissiveMap.isVideoTexture===!0&&we.getTransfer(T.emissiveMap.colorSpace)===Re,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===hn,flipSided:T.side===Ke,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:jt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&T.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Be.vertexUv1s=h.has(1),Be.vertexUv2s=h.has(2),Be.vertexUv3s=h.has(3),h.clear(),Be}function p(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)w.push(D),w.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(L(w,T),C(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function L(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function C(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function A(T){let w=g[T.type],D;if(w){let Y=Tn[w];D=jh.clone(Y.uniforms)}else D=T.uniforms;return D}function G(T,w){let D;for(let Y=0,X=c.length;Y<X;Y++){let J=c[Y];if(J.cacheKey===w){D=J,++D.usedTimes;break}}return D===void 0&&(D=new cm(i,w,T,r),c.push(D)),D}function N(T){if(--T.usedTimes===0){let w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function B(T){l.remove(T)}function k(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:A,acquireProgram:G,releaseProgram:N,releaseShaderCache:B,programs:c,dispose:k}}function um(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ul(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,m,d,g,S,_){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:m,material:d,groupOrder:g,renderOrder:f.renderOrder,z:S,group:_},i[t]=p):(p.id=f.id,p.object=f,p.geometry=m,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=S,p.group=_),t++,p}function o(f,m,d,g,S,_){let p=a(f,m,d,g,S,_);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,m,d,g,S,_){let p=a(f,m,d,g,S,_);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(f,m){e.length>1&&e.sort(f||dm),n.length>1&&n.sort(m||ul),s.length>1&&s.sort(m||ul)}function c(){for(let f=t,m=i.length;f<m;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function fm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dl,i.set(n,[a])):s>=r.length?(a=new dl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function pm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new pe};break;case"SpotLight":e={position:new z,direction:new z,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function mm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gm=0;function _m(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xm(i){let t=new pm,e=mm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new z);let s=new z,r=new Pe,a=new Pe;function o(h){let c=0,f=0,m=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,S=0,_=0,p=0,L=0,C=0,A=0,G=0,N=0,B=0;h.sort(_m);for(let T=0,w=h.length;T<w;T++){let D=h[T],Y=D.color,X=D.intensity,J=D.distance,st=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=Y.r*X,f+=Y.g*X,m+=Y.b*X;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],X);B++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,$=e.get(D);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=D.shadow.matrix,L++}n.directional[d]=Z,d++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(Y).multiplyScalar(X),Z.distance=J,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[S]=Z;let it=D.shadow;if(D.map&&(n.spotLightMap[G]=D.map,G++,it.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[S]=it.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,n.spotShadow[S]=$,n.spotShadowMap[S]=st,A++}S++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(Y).multiplyScalar(X),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=Z,_++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let it=D.shadow,$=e.get(D);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,$.shadowCameraNear=it.camera.near,$.shadowCameraFar=it.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=D.shadow.matrix,C++}n.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(X),Z.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[p]=Z,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=m;let k=n.hash;(k.directionalLength!==d||k.pointLength!==g||k.spotLength!==S||k.rectAreaLength!==_||k.hemiLength!==p||k.numDirectionalShadows!==L||k.numPointShadows!==C||k.numSpotShadows!==A||k.numSpotMaps!==G||k.numLightProbes!==B)&&(n.directional.length=d,n.spot.length=S,n.rectArea.length=_,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=A+G-N,n.spotLightMap.length=G,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=B,k.directionalLength=d,k.pointLength=g,k.spotLength=S,k.rectAreaLength=_,k.hemiLength=p,k.numDirectionalShadows=L,k.numPointShadows=C,k.numSpotShadows=A,k.numSpotMaps=G,k.numLightProbes=B,n.version=gm++)}function l(h,c){let f=0,m=0,d=0,g=0,S=0,_=c.matrixWorldInverse;for(let p=0,L=h.length;p<L;p++){let C=h[p];if(C.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),f++}else if(C.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),d++}else if(C.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(_),a.identity(),r.copy(C.matrixWorld),r.premultiply(_),a.extractRotation(r),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(C.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(_),m++}else if(C.isHemisphereLight){let A=n.hemi[S];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(_),S++}}}return{setup:o,setupView:l,state:n}}function fl(i){let t=new xm(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fl(i),t.set(s,[o])):r>=a.length?(o=new fl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lo=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mm=`uniform sampler2D shadow_pass;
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
}`;function Sm(i,t,e){let n=new Is,s=new Mt,r=new Mt,a=new Ie,o=new Lo({depthPacking:Th}),l=new Do,h={},c=e.maxTextureSize,f={[ei]:Ke,[Ke]:ei,[hn]:hn},m=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:ym,fragmentShader:Mm}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ft(g,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let p=this.type;this.render=function(N,B,k){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(jn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=p!==On&&this.type===On,J=p===On&&this.type!==On;for(let st=0,Z=N.length;st<Z;st++){let it=N[st],$=it.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let tt=$.getFrameExtents();if(s.multiply(tt),r.copy($.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/tt.x),s.x=r.x*tt.x,$.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/tt.y),s.y=r.y*tt.y,$.mapSize.y=r.y)),$.map===null||X===!0||J===!0){let Nt=this.type!==On?{minFilter:Mn,magFilter:Mn}:{};$.map!==null&&$.map.dispose(),$.map=new Gn(s.x,s.y,Nt),$.map.texture.name=it.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let St=$.getViewportCount();for(let Nt=0;Nt<St;Nt++){let ce=$.getViewport(Nt);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),Y.viewport(a),$.updateMatrices(it,Nt),n=$.getFrustum(),A(B,k,$.camera,it,this.type)}$.isPointLightShadow!==!0&&this.type===On&&L($,k),$.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(T,w,D)};function L(N,B){let k=t.update(S);m.defines.VSM_SAMPLES!==N.blurSamples&&(m.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Gn(s.x,s.y)),m.uniforms.shadow_pass.value=N.map.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(B,null,k,m,S,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(B,null,k,d,S,null)}function C(N,B,k,T){let w=null,D=k.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(D!==void 0)w=D;else if(w=k.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let Y=w.uuid,X=B.uuid,J=h[Y];J===void 0&&(J={},h[Y]=J);let st=J[X];st===void 0&&(st=w.clone(),J[X]=st,B.addEventListener("dispose",G)),w=st}if(w.visible=B.visible,w.wireframe=B.wireframe,T===On?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:f[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Y=i.properties.get(w);Y.light=k}return w}function A(N,B,k,T,w){if(N.visible===!1)return;if(N.layers.test(B.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&w===On)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,N.matrixWorld);let X=t.update(N),J=N.material;if(Array.isArray(J)){let st=X.groups;for(let Z=0,it=st.length;Z<it;Z++){let $=st[Z],tt=J[$.materialIndex];if(tt&&tt.visible){let St=C(N,tt,T,w);N.onBeforeShadow(i,N,B,k,X,St,$),i.renderBufferDirect(k,null,X,St,N,$),N.onAfterShadow(i,N,B,k,X,St,$)}}}else if(J.visible){let st=C(N,J,T,w);N.onBeforeShadow(i,N,B,k,X,st,null),i.renderBufferDirect(k,null,X,st,N,null),N.onAfterShadow(i,N,B,k,X,st,null)}}let Y=N.children;for(let X=0,J=Y.length;X<J;X++)A(Y[X],B,k,T,w)}function G(N){N.target.removeEventListener("dispose",G);for(let k in h){let T=h[k],w=N.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var bm={[Ua]:Na,[Fa]:za,[Oa]:ka,[Ki]:Ba,[Na]:Ua,[za]:Fa,[ka]:Oa,[Ba]:Ki};function wm(i,t){function e(){let F=!1,wt=new Ie,K=null,ot=new Ie(0,0,0,0);return{setMask:function(dt){K!==dt&&!F&&(i.colorMask(dt,dt,dt,dt),K=dt)},setLocked:function(dt){F=dt},setClear:function(dt,Et,jt,Ee,Be){Be===!0&&(dt*=Ee,Et*=Ee,jt*=Ee),wt.set(dt,Et,jt,Ee),ot.equals(wt)===!1&&(i.clearColor(dt,Et,jt,Ee),ot.copy(wt))},reset:function(){F=!1,K=null,ot.set(-1,0,0,0)}}}function n(){let F=!1,wt=!1,K=null,ot=null,dt=null;return{setReversed:function(Et){if(wt!==Et){let jt=t.get("EXT_clip_control");wt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=dt;dt=null,this.setClear(Ee)}wt=Et},getReversed:function(){return wt},setTest:function(Et){Et?vt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(Et){K!==Et&&!F&&(i.depthMask(Et),K=Et)},setFunc:function(Et){if(wt&&(Et=bm[Et]),ot!==Et){switch(Et){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Et}},setLocked:function(Et){F=Et},setClear:function(Et){dt!==Et&&(wt&&(Et=1-Et),i.clearDepth(Et),dt=Et)},reset:function(){F=!1,K=null,ot=null,dt=null,wt=!1}}}function s(){let F=!1,wt=null,K=null,ot=null,dt=null,Et=null,jt=null,Ee=null,Be=null;return{setTest:function(Se){F||(Se?vt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Se){wt!==Se&&!F&&(i.stencilMask(Se),wt=Se)},setFunc:function(Se,nn,on){(K!==Se||ot!==nn||dt!==on)&&(i.stencilFunc(Se,nn,on),K=Se,ot=nn,dt=on)},setOp:function(Se,nn,on){(Et!==Se||jt!==nn||Ee!==on)&&(i.stencilOp(Se,nn,on),Et=Se,jt=nn,Ee=on)},setLocked:function(Se){F=Se},setClear:function(Se){Be!==Se&&(i.clearStencil(Se),Be=Se)},reset:function(){F=!1,wt=null,K=null,ot=null,dt=null,Et=null,jt=null,Ee=null,Be=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},f={},m=new WeakMap,d=[],g=null,S=!1,_=null,p=null,L=null,C=null,A=null,G=null,N=null,B=new pe(0,0,0),k=0,T=!1,w=null,D=null,Y=null,X=null,J=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,it=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=it>=1):$.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=it>=2);let tt=null,St={},Nt=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),he=new Ie().fromArray(Nt),at=new Ie().fromArray(ce);function xt(F,wt,K,ot){let dt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(F,Et),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<K;jt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(wt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return Et}let Ot={};Ot[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Ki),ft(!1),Ut(mc),vt(i.CULL_FACE),U(jn);function vt(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function Rt(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function re(F,wt){return f[F]!==wt?(i.bindFramebuffer(F,wt),f[F]=wt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=wt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function Qt(F,wt){let K=d,ot=!1;if(F){K=m.get(wt),K===void 0&&(K=[],m.set(wt,K));let dt=F.textures;if(K.length!==dt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,jt=dt.length;Et<jt;Et++)K[Et]=i.COLOR_ATTACHMENT0+Et;K.length=dt.length,ot=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ot=!0);ot&&i.drawBuffers(K)}function ve(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ct={[gi]:i.FUNC_ADD,[jl]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};ct[eh]=i.MIN,ct[nh]=i.MAX;let pt={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,wt,K,ot,dt,Et,jt,Ee,Be,Se){if(F===jn){S===!0&&(Rt(i.BLEND),S=!1);return}if(S===!1&&(vt(i.BLEND),S=!0),F!==Ql){if(F!==_||Se!==T){if((p!==gi||A!==gi)&&(i.blendEquation(i.FUNC_ADD),p=gi,A=gi),Se)switch(F){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}L=null,C=null,G=null,N=null,B.set(0,0,0),k=0,_=F,T=Se}return}dt=dt||wt,Et=Et||K,jt=jt||ot,(wt!==p||dt!==A)&&(i.blendEquationSeparate(ct[wt],ct[dt]),p=wt,A=dt),(K!==L||ot!==C||Et!==G||jt!==N)&&(i.blendFuncSeparate(pt[K],pt[ot],pt[Et],pt[jt]),L=K,C=ot,G=Et,N=jt),(Ee.equals(B)===!1||Be!==k)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Be),B.copy(Ee),k=Be),_=F,T=!1}function Gt(F,wt){F.side===hn?Rt(i.CULL_FACE):vt(i.CULL_FACE);let K=F.side===Ke;wt&&(K=!K),ft(K),F.blending===Yi&&F.transparent===!1?U(jn):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ot=F.stencilWrite;o.setTest(ot),ot&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function Ut(F){F!==Jl?(vt(i.CULL_FACE),F!==D&&(F===mc?i.cullFace(i.BACK):F===Kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),D=F}function _t(F){F!==Y&&(Z&&i.lineWidth(F),Y=F)}function $t(F,wt,K){F?(vt(i.POLYGON_OFFSET_FILL),(X!==wt||J!==K)&&(i.polygonOffset(wt,K),X=wt,J=K)):Rt(i.POLYGON_OFFSET_FILL)}function Pt(F){F?vt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function I(F){F===void 0&&(F=i.TEXTURE0+st-1),tt!==F&&(i.activeTexture(F),tt=F)}function E(F,wt,K){K===void 0&&(tt===null?K=i.TEXTURE0+st-1:K=tt);let ot=St[K];ot===void 0&&(ot={type:void 0,texture:void 0},St[K]=ot),(ot.type!==F||ot.texture!==wt)&&(tt!==K&&(i.activeTexture(K),tt=K),i.bindTexture(F,wt||Ot[F]),ot.type=F,ot.texture=wt)}function q(){let F=St[tt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){he.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),he.copy(F))}function yt(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function ne(F,wt){let K=h.get(wt);K===void 0&&(K=new WeakMap,h.set(wt,K));let ot=K.get(F);ot===void 0&&(ot=i.getUniformBlockIndex(wt,F.name),K.set(F,ot))}function te(F,wt){let ot=h.get(wt).get(F);l.get(wt)!==ot&&(i.uniformBlockBinding(wt,ot,F.__bindingPointIndex),l.set(wt,ot))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},tt=null,St={},f={},m=new WeakMap,d=[],g=null,S=!1,_=null,p=null,L=null,C=null,A=null,G=null,N=null,B=new pe(0,0,0),k=0,T=!1,w=null,D=null,Y=null,X=null,J=null,he.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Rt,bindFramebuffer:re,drawBuffers:Qt,useProgram:ve,setBlending:U,setMaterial:Gt,setFlipSided:ft,setCullFace:Ut,setLineWidth:_t,setPolygonOffset:$t,setScissorTest:Pt,activeTexture:I,bindTexture:E,unbindTexture:q,compressedTexImage2D:rt,compressedTexImage3D:lt,texImage2D:Bt,texImage3D:Zt,updateUBOMapping:ne,uniformBlockBinding:te,texStorage2D:ge,texStorage3D:mt,texSubImage2D:nt,texSubImage3D:zt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Lt,scissor:kt,viewport:yt,reset:ae}}function pl(i,t,e,n){let s=Em(n);switch(e){case Cl:return i*t;case Il:return i*t;case Pl:return i*t*2;case Ll:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case Rl:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _r:case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case go:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case Hn:case El:return{byteLength:1,components:1};case Cs:case Tl:case Bs:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Mi:case ic:case zn:return{byteLength:4,components:1};case Al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Tm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,c=new WeakMap,f,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):yr("canvas")}function S(I,E,q){let rt=1,lt=Pt(I);if((lt.width>q||lt.height>q)&&(rt=q/Math.max(lt.width,lt.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(rt*lt.width),zt=Math.floor(rt*lt.height);f===void 0&&(f=g(nt,zt));let bt=E?g(nt,zt):f;return bt.width=nt,bt.height=zt,bt.getContext("2d").drawImage(I,0,0,nt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+nt+"x"+zt+")."),bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function _(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,E,q,rt,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=E;if(E===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),E===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),E===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),E===i.RGBA){let zt=lt?Yr:we.getTransfer(rt);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=zt===Re?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function A(I,E){let q;return I?E===null||E===Mi||E===ts?q=i.DEPTH24_STENCIL8:E===zn?q=i.DEPTH32F_STENCIL8:E===Cs&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mi||E===ts?q=i.DEPTH_COMPONENT24:E===zn?q=i.DEPTH_COMPONENT32F:E===Cs&&(q=i.DEPTH_COMPONENT16),q}function G(I,E){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function N(I){let E=I.target;E.removeEventListener("dispose",N),k(E),E.isVideoTexture&&c.delete(E)}function B(I){let E=I.target;E.removeEventListener("dispose",B),w(E)}function k(I){let E=n.get(I);if(E.__webglInit===void 0)return;let q=I.source,rt=m.get(q);if(rt){let lt=rt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&T(I),Object.keys(rt).length===0&&m.delete(q)}n.remove(I)}function T(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let q=I.source,rt=m.get(q);delete rt[E.__cacheKey],a.memory.textures--}function w(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let lt=0;lt<E.__webglFramebuffer[rt].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[rt][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=I.textures;for(let rt=0,lt=q.length;rt<lt;rt++){let nt=n.get(q[rt]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(q[rt])}n.remove(I)}let D=0;function Y(){D=0}function X(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function J(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function st(I,E){let q=n.get(I);if(I.isVideoTexture&&_t(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){let rt=I.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(q,I,E);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function Z(I,E){let q=n.get(I);if(I.version>0&&q.__version!==I.version){at(q,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function it(I,E){let q=n.get(I);if(I.version>0&&q.__version!==I.version){at(q,I,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function $(I,E){let q=n.get(I);if(I.version>0&&q.__version!==I.version){xt(q,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let tt={[Ga]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},St={[Mn]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Nt={[Ch]:i.NEVER,[Uh]:i.ALWAYS,[Rh]:i.LESS,[Fl]:i.LEQUAL,[Ih]:i.EQUAL,[Dh]:i.GEQUAL,[Ph]:i.GREATER,[Lh]:i.NOTEQUAL};function ce(I,E){if(E.type===zn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Kr||E.magFilter===Hs||E.magFilter===yi||E.minFilter===An||E.minFilter===Kr||E.minFilter===Hs||E.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,tt[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,tt[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,tt[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,St[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,St[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==Hs&&E.minFilter!==yi||E.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(I,E){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",N));let rt=E.source,lt=m.get(rt);lt===void 0&&(lt={},m.set(rt,lt));let nt=J(E);if(nt!==I.__cacheKey){lt[nt]===void 0&&(lt[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),lt[nt].usedTimes++;let zt=lt[I.__cacheKey];zt!==void 0&&(lt[I.__cacheKey].usedTimes--,zt.usedTimes===0&&T(E)),I.__cacheKey=nt,I.__webglTexture=lt[nt].texture}return q}function at(I,E,q){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let lt=he(I,E),nt=E.source;e.bindTexture(rt,I.__webglTexture,i.TEXTURE0+q);let zt=n.get(nt);if(nt.version!==zt.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let bt=we.getPrimaries(we.workingColorSpace),Lt=E.colorSpace===Qn?null:we.getPrimaries(E.colorSpace),ge=E.colorSpace===Qn||bt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let mt=S(E.image,!1,s.maxTextureSize);mt=$t(E,mt);let Bt=r.convert(E.format,E.colorSpace),Zt=r.convert(E.type),kt=C(E.internalFormat,Bt,Zt,E.colorSpace,E.isVideoTexture);ce(rt,E);let yt,ne=E.mipmaps,te=E.isVideoTexture!==!0,ae=zt.__version===void 0||lt===!0,F=nt.dataReady,wt=G(E,mt);if(E.isDepthTexture)kt=A(E.format===es,E.type),ae&&(te?e.texStorage2D(i.TEXTURE_2D,1,kt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,kt,mt.width,mt.height,0,Bt,Zt,null));else if(E.isDataTexture)if(ne.length>0){te&&ae&&e.texStorage2D(i.TEXTURE_2D,wt,kt,ne[0].width,ne[0].height);for(let K=0,ot=ne.length;K<ot;K++)yt=ne[K],te?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,yt.width,yt.height,Bt,Zt,yt.data):e.texImage2D(i.TEXTURE_2D,K,kt,yt.width,yt.height,0,Bt,Zt,yt.data);E.generateMipmaps=!1}else te?(ae&&e.texStorage2D(i.TEXTURE_2D,wt,kt,mt.width,mt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,Bt,Zt,mt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,mt.width,mt.height,0,Bt,Zt,mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){te&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,kt,ne[0].width,ne[0].height,mt.depth);for(let K=0,ot=ne.length;K<ot;K++)if(yt=ne[K],E.format!==yn)if(Bt!==null)if(te){if(F)if(E.layerUpdates.size>0){let dt=pl(yt.width,yt.height,E.format,E.type);for(let Et of E.layerUpdates){let jt=yt.data.subarray(Et*dt/yt.data.BYTES_PER_ELEMENT,(Et+1)*dt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Et,yt.width,yt.height,1,Bt,jt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,mt.depth,Bt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,kt,yt.width,yt.height,mt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,mt.depth,Bt,Zt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,kt,yt.width,yt.height,mt.depth,0,Bt,Zt,yt.data)}else{te&&ae&&e.texStorage2D(i.TEXTURE_2D,wt,kt,ne[0].width,ne[0].height);for(let K=0,ot=ne.length;K<ot;K++)yt=ne[K],E.format!==yn?Bt!==null?te?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,yt.width,yt.height,Bt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,kt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,yt.width,yt.height,Bt,Zt,yt.data):e.texImage2D(i.TEXTURE_2D,K,kt,yt.width,yt.height,0,Bt,Zt,yt.data)}else if(E.isDataArrayTexture)if(te){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,kt,mt.width,mt.height,mt.depth),F)if(E.layerUpdates.size>0){let K=pl(mt.width,mt.height,E.format,E.type);for(let ot of E.layerUpdates){let dt=mt.data.subarray(ot*K/mt.data.BYTES_PER_ELEMENT,(ot+1)*K/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,mt.width,mt.height,1,Bt,Zt,dt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Bt,Zt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,mt.width,mt.height,mt.depth,0,Bt,Zt,mt.data);else if(E.isData3DTexture)te?(ae&&e.texStorage3D(i.TEXTURE_3D,wt,kt,mt.width,mt.height,mt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Bt,Zt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,mt.width,mt.height,mt.depth,0,Bt,Zt,mt.data);else if(E.isFramebufferTexture){if(ae)if(te)e.texStorage2D(i.TEXTURE_2D,wt,kt,mt.width,mt.height);else{let K=mt.width,ot=mt.height;for(let dt=0;dt<wt;dt++)e.texImage2D(i.TEXTURE_2D,dt,kt,K,ot,0,Bt,Zt,null),K>>=1,ot>>=1}}else if(ne.length>0){if(te&&ae){let K=Pt(ne[0]);e.texStorage2D(i.TEXTURE_2D,wt,kt,K.width,K.height)}for(let K=0,ot=ne.length;K<ot;K++)yt=ne[K],te?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Bt,Zt,yt):e.texImage2D(i.TEXTURE_2D,K,kt,Bt,Zt,yt);E.generateMipmaps=!1}else if(te){if(ae){let K=Pt(mt);e.texStorage2D(i.TEXTURE_2D,wt,kt,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,Zt,mt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Bt,Zt,mt);_(E)&&p(rt),zt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function xt(I,E,q){if(E.image.length!==6)return;let rt=he(I,E),lt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let nt=n.get(lt);if(lt.version!==nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let zt=we.getPrimaries(we.workingColorSpace),bt=E.colorSpace===Qn?null:we.getPrimaries(E.colorSpace),Lt=E.colorSpace===Qn||zt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,Bt=[];for(let ot=0;ot<6;ot++)!ge&&!mt?Bt[ot]=S(E.image[ot],!0,s.maxCubemapSize):Bt[ot]=mt?E.image[ot].image:E.image[ot],Bt[ot]=$t(E,Bt[ot]);let Zt=Bt[0],kt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),ne=C(E.internalFormat,kt,yt,E.colorSpace),te=E.isVideoTexture!==!0,ae=nt.__version===void 0||rt===!0,F=lt.dataReady,wt=G(E,Zt);ce(i.TEXTURE_CUBE_MAP,E);let K;if(ge){te&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ne,Zt.width,Zt.height);for(let ot=0;ot<6;ot++){K=Bt[ot].mipmaps;for(let dt=0;dt<K.length;dt++){let Et=K[dt];E.format!==yn?kt!==null?te?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt,0,0,Et.width,Et.height,kt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt,ne,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt,0,0,Et.width,Et.height,kt,yt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt,ne,Et.width,Et.height,0,kt,yt,Et.data)}}}else{if(K=E.mipmaps,te&&ae){K.length>0&&wt++;let ot=Pt(Bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(mt){te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Bt[ot].width,Bt[ot].height,kt,yt,Bt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Bt[ot].width,Bt[ot].height,0,kt,yt,Bt[ot].data);for(let dt=0;dt<K.length;dt++){let jt=K[dt].image[ot].image;te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt+1,0,0,jt.width,jt.height,kt,yt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt+1,ne,jt.width,jt.height,0,kt,yt,jt.data)}}else{te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,kt,yt,Bt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,kt,yt,Bt[ot]);for(let dt=0;dt<K.length;dt++){let Et=K[dt];te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt+1,0,0,kt,yt,Et.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt+1,ne,kt,yt,Et.image[ot])}}}_(E)&&p(i.TEXTURE_CUBE_MAP),nt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ot(I,E,q,rt,lt,nt){let zt=r.convert(q.format,q.colorSpace),bt=r.convert(q.type),Lt=C(q.internalFormat,zt,bt,q.colorSpace),ge=n.get(E),mt=n.get(q);if(mt.__renderTarget=E,!ge.__hasExternalTextures){let Bt=Math.max(1,E.width>>nt),Zt=Math.max(1,E.height>>nt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,nt,Lt,Bt,Zt,E.depth,0,zt,bt,null):e.texImage2D(lt,nt,Lt,Bt,Zt,0,zt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,lt,mt.__webglTexture,0,ft(E)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,lt,mt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(I,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let rt=E.depthTexture,lt=rt&&rt.isDepthTexture?rt.type:null,nt=A(E.stencilBuffer,lt),zt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ft(E);Ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,nt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{let rt=E.textures;for(let lt=0;lt<rt.length;lt++){let nt=rt[lt],zt=r.convert(nt.format,nt.colorSpace),bt=r.convert(nt.type),Lt=C(nt.internalFormat,zt,bt,nt.colorSpace),ge=ft(E);q&&Ut(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Lt,E.width,E.height):Ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),st(E.depthTexture,0);let lt=rt.__webglTexture,nt=ft(E);if(E.depthTexture.format===Zi)Ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(E.depthTexture.format===es)Ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function re(I){let E=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",lt)};rt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=rt}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Rt(E.__webglFramebuffer,I)}else if(q){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),vt(E.__webglDepthbuffer[rt],I,!1);else{let lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),vt(E.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(I,E,q){let rt=n.get(I);E!==void 0&&Ot(rt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&re(I)}function ve(I){let E=I.texture,q=n.get(I),rt=n.get(E);I.addEventListener("dispose",B);let lt=I.textures,nt=I.isWebGLCubeRenderTarget===!0,zt=lt.length>1;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,a.memory.textures++),nt){q.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[bt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)q.__webglFramebuffer[bt][Lt]=i.createFramebuffer()}else q.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let bt=0;bt<E.mipmaps.length;bt++)q.__webglFramebuffer[bt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let bt=0,Lt=lt.length;bt<Lt;bt++){let ge=n.get(lt[bt]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ut(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let bt=0;bt<lt.length;bt++){let Lt=lt[bt];q.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[bt]);let ge=r.convert(Lt.format,Lt.colorSpace),mt=r.convert(Lt.type),Bt=C(Lt.internalFormat,ge,mt,Lt.colorSpace,I.isXRRenderTarget===!0),Zt=ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,q.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,E);for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Ot(q.__webglFramebuffer[bt][Lt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Lt);else Ot(q.__webglFramebuffer[bt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);_(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let bt=0,Lt=lt.length;bt<Lt;bt++){let ge=lt[bt],mt=n.get(ge);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),ce(i.TEXTURE_2D,ge),Ot(q.__webglFramebuffer,I,ge,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),_(ge)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,rt.__webglTexture),ce(bt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Ot(q.__webglFramebuffer[Lt],I,E,i.COLOR_ATTACHMENT0,bt,Lt);else Ot(q.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,bt,0);_(E)&&p(bt),e.unbindTexture()}I.depthBuffer&&re(I)}function ct(I){let E=I.textures;for(let q=0,rt=E.length;q<rt;q++){let lt=E[q];if(_(lt)){let nt=L(I),zt=n.get(lt).__webglTexture;e.bindTexture(nt,zt),p(nt),e.unbindTexture()}}}let pt=[],U=[];function Gt(I){if(I.samples>0){if(Ut(I)===!1){let E=I.textures,q=I.width,rt=I.height,lt=i.COLOR_BUFFER_BIT,nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(I),bt=E.length>1;if(bt)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);let ge=n.get(E[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,lt,i.NEAREST),l===!0&&(pt.length=0,U.length=0,pt.push(i.COLOR_ATTACHMENT0+Lt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pt.push(nt),U.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Lt]);let ge=n.get(E[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,ge,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ft(I){return Math.min(s.maxSamples,I.samples)}function Ut(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function _t(I){let E=a.render.frame;c.get(I)!==E&&(c.set(I,E),I.update())}function $t(I,E){let q=I.colorSpace,rt=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==ls&&q!==Qn&&(we.getTransfer(q)===Re?(rt!==yn||lt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Pt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=st,this.setTexture2DArray=Z,this.setTexture3D=it,this.setTextureCube=$,this.rebindTextures=Qt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Ut}function Am(i,t){function e(n,s=Qn){let r,a=we.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return i.BYTE;if(n===Tl)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Bs)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Rl)return i.RGB;if(n===yn)return i.RGBA;if(n===Il)return i.LUMINANCE;if(n===Pl)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Dl)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===fo||n===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_r)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===mo||n===go||n===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Uo=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Dt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cm={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let S of t.hand.values()){let _=e.getJointPose(S,n),p=this._getHandJoint(h,S);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],m=c.position.distanceTo(f.position),d=.02,g=.005;h.inputState.pinching&&m>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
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

}`,No=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:Rm,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fo=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,m=null,d=null,g=null,S=new No,_=e.getContextAttributes(),p=null,L=null,C=[],A=[],G=new Mt,N=null,B=new Je;B.viewport=new Ie;let k=new Je;k.viewport=new Ie;let T=[B,k],w=new Uo,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let xt=C[at];return xt===void 0&&(xt=new ws,C[at]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(at){let xt=C[at];return xt===void 0&&(xt=new ws,C[at]=xt),xt.getGripSpace()},this.getHand=function(at){let xt=C[at];return xt===void 0&&(xt=new ws,C[at]=xt),xt.getHandSpace()};function X(at){let xt=A.indexOf(at.inputSource);if(xt===-1)return;let Ot=C[xt];Ot!==void 0&&(Ot.update(at.inputSource,at.frame,h||a),Ot.dispatchEvent({type:at.type,data:at.inputSource}))}function J(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",st);for(let at=0;at<C.length;at++){let xt=A[at];xt!==null&&(A[at]=null,C[at].disconnect(xt))}D=null,Y=null,S.reset(),t.setRenderTarget(p),d=null,m=null,f=null,s=null,L=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(at){h=at},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",J),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(G),s.renderState.layers===void 0){let xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),L=new Gn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let xt=null,Ot=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?es:Zi,Ot=_.stencil?ts:Mi);let Rt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=new XRWebGLBinding(s,e),m=f.createProjectionLayer(Rt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),L=new Gn(m.textureWidth,m.textureHeight,{format:yn,type:Hn,depthTexture:new Ir(m.textureWidth,m.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function st(at){for(let xt=0;xt<at.removed.length;xt++){let Ot=at.removed[xt],vt=A.indexOf(Ot);vt>=0&&(A[vt]=null,C[vt].disconnect(Ot))}for(let xt=0;xt<at.added.length;xt++){let Ot=at.added[xt],vt=A.indexOf(Ot);if(vt===-1){for(let re=0;re<C.length;re++)if(re>=A.length){A.push(Ot),vt=re;break}else if(A[re]===null){A[re]=Ot,vt=re;break}if(vt===-1)break}let Rt=C[vt];Rt&&Rt.connect(Ot)}}let Z=new z,it=new z;function $(at,xt,Ot){Z.setFromMatrixPosition(xt.matrixWorld),it.setFromMatrixPosition(Ot.matrixWorld);let vt=Z.distanceTo(it),Rt=xt.projectionMatrix.elements,re=Ot.projectionMatrix.elements,Qt=Rt[14]/(Rt[10]-1),ve=Rt[14]/(Rt[10]+1),ct=(Rt[9]+1)/Rt[5],pt=(Rt[9]-1)/Rt[5],U=(Rt[8]-1)/Rt[0],Gt=(re[8]+1)/re[0],ft=Qt*U,Ut=Qt*Gt,_t=vt/(-U+Gt),$t=_t*-U;if(xt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX($t),at.translateZ(_t),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Rt[10]===-1)at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let Pt=Qt+_t,I=ve+_t,E=ft-$t,q=Ut+(vt-$t),rt=ct*ve/I*Pt,lt=pt*ve/I*Pt;at.projectionMatrix.makePerspective(E,q,rt,lt,Pt,I),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function tt(at,xt){xt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(xt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let xt=at.near,Ot=at.far;S.texture!==null&&(S.depthNear>0&&(xt=S.depthNear),S.depthFar>0&&(Ot=S.depthFar)),w.near=k.near=B.near=xt,w.far=k.far=B.far=Ot,(D!==w.near||Y!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,Y=w.far),B.layers.mask=at.layers.mask|2,k.layers.mask=at.layers.mask|4,w.layers.mask=B.layers.mask|k.layers.mask;let vt=at.parent,Rt=w.cameras;tt(w,vt);for(let re=0;re<Rt.length;re++)tt(Rt[re],vt);Rt.length===2?$(w,B,k):w.projectionMatrix.copy(B.projectionMatrix),St(at,w,vt)};function St(at,xt,Ot){Ot===null?at.matrix.copy(xt.matrixWorld):(at.matrix.copy(Ot.matrixWorld),at.matrix.invert(),at.matrix.multiply(xt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=vo*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(at){l=at,m!==null&&(m.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let Nt=null;function ce(at,xt){if(c=xt.getViewerPose(h||a),g=xt,c!==null){let Ot=c.views;d!==null&&(t.setRenderTargetFramebuffer(L,d.framebuffer),t.setRenderTarget(L));let vt=!1;Ot.length!==w.cameras.length&&(w.cameras.length=0,vt=!0);for(let re=0;re<Ot.length;re++){let Qt=Ot[re],ve=null;if(d!==null)ve=d.getViewport(Qt);else{let pt=f.getViewSubImage(m,Qt);ve=pt.viewport,re===0&&(t.setRenderTargetTextures(L,pt.colorTexture,m.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(L))}let ct=T[re];ct===void 0&&(ct=new Je,ct.layers.enable(re),ct.viewport=new Ie,T[re]=ct),ct.matrix.fromArray(Qt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Qt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ve.x,ve.y,ve.width,ve.height),re===0&&(w.matrix.copy(ct.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),vt===!0&&w.cameras.push(ct)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let re=f.getDepthInformation(Ot[0]);re&&re.isValid&&re.texture&&S.init(t,re,s.renderState)}}for(let Ot=0;Ot<C.length;Ot++){let vt=A[Ot],Rt=C[Ot];vt!==null&&Rt!==void 0&&Rt.update(vt,xt,h||a)}Nt&&Nt(at,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let he=new kl;he.setAnimationLoop(ce),this.setAnimationLoop=function(at){Nt=at},this.dispose=function(){}}},pi=new Cn,Pm=new Pe;function Lm(i,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,zl(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,L,C,A){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),f(_,p)):p.isMeshPhongMaterial?(r(_,p),c(_,p)):p.isMeshStandardMaterial?(r(_,p),m(_,p),p.isMeshPhysicalMaterial&&d(_,p,A)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),S(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,L,C):p.isSpriteMaterial?h(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Ke&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Ke&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let L=t.get(p),C=L.envMap,A=L.envMapRotation;C&&(_.envMap.value=C,pi.copy(A),pi.x*=-1,pi.y*=-1,pi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),_.envMapRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(pi)),_.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,L,C){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*L,_.scale.value=C*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function f(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function m(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,L){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=L.texture,_.transmissionSamplerSize.value.set(L.width,L.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function S(_,p){let L=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(L.matrixWorld),_.nearDistance.value=L.shadow.camera.near,_.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,C){let A=C.program;n.uniformBlockBinding(L,A)}function h(L,C){let A=s[L.id];A===void 0&&(g(L),A=c(L),s[L.id]=A,L.addEventListener("dispose",_));let G=C.program;n.updateUBOMapping(L,G);let N=t.render.frame;r[L.id]!==N&&(m(L),r[L.id]=N)}function c(L){let C=f();L.__bindingPointIndex=C;let A=i.createBuffer(),G=L.__size,N=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,G,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,A),A}function f(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(L){let C=s[L.id],A=L.uniforms,G=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let N=0,B=A.length;N<B;N++){let k=Array.isArray(A[N])?A[N]:[A[N]];for(let T=0,w=k.length;T<w;T++){let D=k[T];if(d(D,N,T,G)===!0){let Y=D.__offset,X=Array.isArray(D.value)?D.value:[D.value],J=0;for(let st=0;st<X.length;st++){let Z=X[st],it=S(Z);typeof Z=="number"||typeof Z=="boolean"?(D.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,Y+J,D.__data)):Z.isMatrix3?(D.__data[0]=Z.elements[0],D.__data[1]=Z.elements[1],D.__data[2]=Z.elements[2],D.__data[3]=0,D.__data[4]=Z.elements[3],D.__data[5]=Z.elements[4],D.__data[6]=Z.elements[5],D.__data[7]=0,D.__data[8]=Z.elements[6],D.__data[9]=Z.elements[7],D.__data[10]=Z.elements[8],D.__data[11]=0):(Z.toArray(D.__data,J),J+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(L,C,A,G){let N=L.value,B=C+"_"+A;if(G[B]===void 0)return typeof N=="number"||typeof N=="boolean"?G[B]=N:G[B]=N.clone(),!0;{let k=G[B];if(typeof N=="number"||typeof N=="boolean"){if(k!==N)return G[B]=N,!0}else if(k.equals(N)===!1)return k.copy(N),!0}return!1}function g(L){let C=L.uniforms,A=0,G=16;for(let B=0,k=C.length;B<k;B++){let T=Array.isArray(C[B])?C[B]:[C[B]];for(let w=0,D=T.length;w<D;w++){let Y=T[w],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let J=0,st=X.length;J<st;J++){let Z=X[J],it=S(Z),$=A%G,tt=$%it.boundary,St=$+tt;A+=tt,St!==0&&G-St<it.storage&&(A+=G-St),Y.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=A,A+=it.storage}}}let N=A%G;return N>0&&(A+=G-N),L.__size=A,L.__cache={},this}function S(L){let C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=48,C.storage=48):L.isMatrix4?(C.boundary=64,C.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),C}function _(L){let C=L.target;C.removeEventListener("dispose",_);let A=a.indexOf(C.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let L in s)i.deleteBuffer(s[L]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Pr=class{constructor(t={}){let{canvas:e=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),S=new Int32Array(4),_=null,p=null,L=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=ti,this.toneMappingExposure=1;let A=this,G=!1,N=0,B=0,k=null,T=-1,w=null,D=new Ie,Y=new Ie,X=null,J=new pe(0),st=0,Z=e.width,it=e.height,$=1,tt=null,St=null,Nt=new Ie(0,0,Z,it),ce=new Ie(0,0,Z,it),he=!1,at=new Is,xt=!1,Ot=!1,vt=new Pe,Rt=new Pe,re=new z,Qt=new Ie,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function pt(){return k===null?$:1}let U=n;function Gt(u,v){return e.getContext(u,v)}try{let u={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){let v="webgl2";if(U=Gt(v,u),U===null)throw Gt(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let ft,Ut,_t,$t,Pt,I,E,q,rt,lt,nt,zt,bt,Lt,ge,mt,Bt,Zt,kt,yt,ne,te,ae,F;function wt(){ft=new $f(U),ft.init(),te=new Am(U,ft),Ut=new Gf(U,ft,t,te),_t=new wm(U,ft),Ut.reverseDepthBuffer&&m&&_t.buffers.depth.setReversed(!0),$t=new Qf(U),Pt=new um,I=new Tm(U,ft,_t,Pt,Ut,te,$t),E=new Xf(A),q=new Zf(A),rt=new su(U),ae=new Vf(U,rt),lt=new Jf(U,rt,$t,ae),nt=new tp(U,lt,rt,$t),kt=new jf(U,Ut,I),mt=new Wf(Pt),zt=new hm(A,E,q,ft,Ut,ae,mt),bt=new Lm(A,Pt),Lt=new fm,ge=new vm(ft),Zt=new kf(A,E,q,_t,nt,d,l),Bt=new Sm(A,nt,Ut),F=new Dm(U,$t,Ut,_t),yt=new Hf(U,ft,$t),ne=new Kf(U,ft,$t),$t.programs=zt.programs,A.capabilities=Ut,A.extensions=ft,A.properties=Pt,A.renderLists=Lt,A.shadowMap=Bt,A.state=_t,A.info=$t}wt();let K=new Fo(A,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let u=ft.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){let u=ft.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(u){u!==void 0&&($=u,this.setSize(Z,it,!1))},this.getSize=function(u){return u.set(Z,it)},this.setSize=function(u,v,b=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=u,it=v,e.width=Math.floor(u*$),e.height=Math.floor(v*$),b===!0&&(e.style.width=u+"px",e.style.height=v+"px"),this.setViewport(0,0,u,v)},this.getDrawingBufferSize=function(u){return u.set(Z*$,it*$).floor()},this.setDrawingBufferSize=function(u,v,b){Z=u,it=v,$=b,e.width=Math.floor(u*b),e.height=Math.floor(v*b),this.setViewport(0,0,u,v)},this.getCurrentViewport=function(u){return u.copy(D)},this.getViewport=function(u){return u.copy(Nt)},this.setViewport=function(u,v,b,y){u.isVector4?Nt.set(u.x,u.y,u.z,u.w):Nt.set(u,v,b,y),_t.viewport(D.copy(Nt).multiplyScalar($).round())},this.getScissor=function(u){return u.copy(ce)},this.setScissor=function(u,v,b,y){u.isVector4?ce.set(u.x,u.y,u.z,u.w):ce.set(u,v,b,y),_t.scissor(Y.copy(ce).multiplyScalar($).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(u){_t.setScissorTest(he=u)},this.setOpaqueSort=function(u){tt=u},this.setTransparentSort=function(u){St=u},this.getClearColor=function(u){return u.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(u=!0,v=!0,b=!0){let y=0;if(u){let M=!1;if(k!==null){let R=k.texture.format;M=R===cc||R===oc||R===ac}if(M){let R=k.texture.type,P=R===Hn||R===Mi||R===Cs||R===ts||R===sc||R===rc,O=Zt.getClearColor(),W=Zt.getClearAlpha(),H=O.r,Q=O.g,j=O.b;P?(g[0]=H,g[1]=Q,g[2]=j,g[3]=W,U.clearBufferuiv(U.COLOR,0,g)):(S[0]=H,S[1]=Q,S[2]=j,S[3]=W,U.clearBufferiv(U.COLOR,0,S))}else y|=U.COLOR_BUFFER_BIT}v&&(y|=U.DEPTH_BUFFER_BIT),b&&(y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Lt.dispose(),ge.dispose(),Pt.dispose(),E.dispose(),q.dispose(),nt.dispose(),ae.dispose(),F.dispose(),zt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ci),K.removeEventListener("sessionend",ps),mn.stop()};function ot(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let u=$t.autoReset,v=Bt.enabled,b=Bt.autoUpdate,y=Bt.needsUpdate,M=Bt.type;wt(),$t.autoReset=u,Bt.enabled=v,Bt.autoUpdate=b,Bt.needsUpdate=y,Bt.type=M}function Et(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function jt(u){let v=u.target;v.removeEventListener("dispose",jt),Ee(v)}function Ee(u){Be(u),Pt.remove(u)}function Be(u){let v=Pt.get(u).programs;v!==void 0&&(v.forEach(function(b){zt.releaseProgram(b)}),u.isShaderMaterial&&zt.releaseShaderCache(u))}this.renderBufferDirect=function(u,v,b,y,M,R){v===null&&(v=ve);let P=M.isMesh&&M.matrixWorld.determinant()<0,O=ks(u,v,b,y,M);_t.setMaterial(y,P);let W=b.index,H=1;if(y.wireframe===!0){if(W=lt.getWireframeAttribute(b),W===void 0)return;H=2}let Q=b.drawRange,j=b.attributes.position,ut=Q.start*H,gt=(Q.start+Q.count)*H;R!==null&&(ut=Math.max(ut,R.start*H),gt=Math.min(gt,(R.start+R.count)*H)),W!==null?(ut=Math.max(ut,0),gt=Math.min(gt,W.count)):j!=null&&(ut=Math.max(ut,0),gt=Math.min(gt,j.count));let It=gt-ut;if(It<0||It===1/0)return;ae.setup(M,y,O,b,W);let Vt,Ct=yt;if(W!==null&&(Vt=rt.get(W),Ct=ne,Ct.setIndex(Vt)),M.isMesh)y.wireframe===!0?(_t.setLineWidth(y.wireframeLinewidth*pt()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(M.isLine){let et=y.linewidth;et===void 0&&(et=1),_t.setLineWidth(et*pt()),M.isLineSegments?Ct.setMode(U.LINES):M.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else M.isPoints?Ct.setMode(U.POINTS):M.isSprite&&Ct.setMode(U.TRIANGLES);if(M.isBatchedMesh)if(M._multiDrawInstances!==null)Ct.renderMultiDrawInstances(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount,M._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Ct.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let et=M._multiDrawStarts,Xt=M._multiDrawCounts,V=M._multiDrawCount,ht=W?rt.get(W).bytesPerElement:1,Tt=Pt.get(y).currentProgram.getUniforms();for(let ie=0;ie<V;ie++)Tt.setValue(U,"_gl_DrawID",ie),Ct.render(et[ie]/ht,Xt[ie])}else if(M.isInstancedMesh)Ct.renderInstances(ut,It,M.count);else if(b.isInstancedBufferGeometry){let et=b._maxInstanceCount!==void 0?b._maxInstanceCount:1/0,Xt=Math.min(b.instanceCount,et);Ct.renderInstances(ut,It,Xt)}else Ct.render(ut,It)};function Se(u,v,b){u.transparent===!0&&u.side===hn&&u.forceSinglePass===!1?(u.side=Ke,u.needsUpdate=!0,ci(u,v,b),u.side=ei,u.needsUpdate=!0,ci(u,v,b),u.side=hn):ci(u,v,b)}this.compile=function(u,v,b=null){b===null&&(b=u),p=ge.get(b),p.init(v),C.push(p),b.traverseVisible(function(M){M.isLight&&M.layers.test(v.layers)&&(p.pushLight(M),M.castShadow&&p.pushShadow(M))}),u!==b&&u.traverseVisible(function(M){M.isLight&&M.layers.test(v.layers)&&(p.pushLight(M),M.castShadow&&p.pushShadow(M))}),p.setupLights();let y=new Set;return u.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let R=M.material;if(R)if(Array.isArray(R))for(let P=0;P<R.length;P++){let O=R[P];Se(O,b,M),y.add(O)}else Se(R,b,M),y.add(R)}),C.pop(),p=null,y},this.compileAsync=function(u,v,b=null){let y=this.compile(u,v,b);return new Promise(M=>{function R(){if(y.forEach(function(P){Pt.get(P).currentProgram.isReady()&&y.delete(P)}),y.size===0){M(u);return}setTimeout(R,10)}ft.get("KHR_parallel_shader_compile")!==null?R():setTimeout(R,10)})};let nn=null;function on(u){nn&&nn(u)}function Ci(){mn.stop()}function ps(){mn.start()}let mn=new kl;mn.setAnimationLoop(on),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(u){nn=u,K.setAnimationLoop(u),u===null?mn.stop():mn.start()},K.addEventListener("sessionstart",Ci),K.addEventListener("sessionend",ps),this.render=function(u,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(v),v=K.getCamera()),u.isScene===!0&&u.onBeforeRender(A,u,v,k),p=ge.get(u,C.length),p.init(v),C.push(p),Rt.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),at.setFromProjectionMatrix(Rt),Ot=this.localClippingEnabled,xt=mt.init(this.clippingPlanes,Ot),_=Lt.get(u,L.length),_.init(),L.push(_),K.enabled===!0&&K.isPresenting===!0){let R=A.xr.getDepthSensingMesh();R!==null&&Ri(R,v,-1/0,A.sortObjects)}Ri(u,v,0,A.sortObjects),_.finish(),A.sortObjects===!0&&_.sort(tt,St),ct=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ct&&Zt.addToRenderList(_,u),this.info.render.frame++,xt===!0&&mt.beginShadows();let b=p.state.shadowsArray;Bt.render(b,u,v),xt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let y=_.opaque,M=_.transmissive;if(p.setupLights(),v.isArrayCamera){let R=v.cameras;if(M.length>0)for(let P=0,O=R.length;P<O;P++){let W=R[P];ai(y,M,u,W)}ct&&Zt.render(u);for(let P=0,O=R.length;P<O;P++){let W=R[P];zs(_,u,W,W.viewport)}}else M.length>0&&ai(y,M,u,v),ct&&Zt.render(u),zs(_,u,v);k!==null&&(I.updateMultisampleRenderTarget(k),I.updateRenderTargetMipmap(k)),u.isScene===!0&&u.onAfterRender(A,u,v),ae.resetDefaultState(),T=-1,w=null,C.pop(),C.length>0?(p=C[C.length-1],xt===!0&&mt.setGlobalState(A.clippingPlanes,p.state.camera)):p=null,L.pop(),L.length>0?_=L[L.length-1]:_=null};function Ri(u,v,b,y){if(u.visible===!1)return;if(u.layers.test(v.layers)){if(u.isGroup)b=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(v);else if(u.isLight)p.pushLight(u),u.castShadow&&p.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||at.intersectsSprite(u)){y&&Qt.setFromMatrixPosition(u.matrixWorld).applyMatrix4(Rt);let P=nt.update(u),O=u.material;O.visible&&_.push(u,P,O,b,Qt.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||at.intersectsObject(u))){let P=nt.update(u),O=u.material;if(y&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),Qt.copy(u.boundingSphere.center)):(P.boundingSphere===null&&P.computeBoundingSphere(),Qt.copy(P.boundingSphere.center)),Qt.applyMatrix4(u.matrixWorld).applyMatrix4(Rt)),Array.isArray(O)){let W=P.groups;for(let H=0,Q=W.length;H<Q;H++){let j=W[H],ut=O[j.materialIndex];ut&&ut.visible&&_.push(u,P,ut,b,Qt.z,j)}}else O.visible&&_.push(u,P,O,b,Qt.z,null)}}let R=u.children;for(let P=0,O=R.length;P<O;P++)Ri(R[P],v,b,y)}function zs(u,v,b,y){let M=u.opaque,R=u.transmissive,P=u.transparent;p.setupLightsView(b),xt===!0&&mt.setGlobalState(A.clippingPlanes,b),y&&_t.viewport(D.copy(y)),M.length>0&&oi(M,v,b),R.length>0&&oi(R,v,b),P.length>0&&oi(P,v,b),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ai(u,v,b,y){if((b.isScene===!0?b.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[y.id]===void 0&&(p.state.transmissionRenderTarget[y.id]=new Gn(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Bs:Hn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let R=p.state.transmissionRenderTarget[y.id],P=y.viewport||D;R.setSize(P.z,P.w);let O=A.getRenderTarget();A.setRenderTarget(R),A.getClearColor(J),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),ct&&Zt.render(b);let W=A.toneMapping;A.toneMapping=ti;let H=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),p.setupLightsView(y),xt===!0&&mt.setGlobalState(A.clippingPlanes,y),oi(u,b,y),I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Q=!1;for(let j=0,ut=v.length;j<ut;j++){let gt=v[j],It=gt.object,Vt=gt.geometry,Ct=gt.material,et=gt.group;if(Ct.side===hn&&It.layers.test(y.layers)){let Xt=Ct.side;Ct.side=Ke,Ct.needsUpdate=!0,ms(It,b,y,Vt,Ct,et),Ct.side=Xt,Ct.needsUpdate=!0,Q=!0}}Q===!0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R))}A.setRenderTarget(O),A.setClearColor(J,st),H!==void 0&&(y.viewport=H),A.toneMapping=W}function oi(u,v,b){let y=v.isScene===!0?v.overrideMaterial:null;for(let M=0,R=u.length;M<R;M++){let P=u[M],O=P.object,W=P.geometry,H=y===null?P.material:y,Q=P.group;O.layers.test(b.layers)&&ms(O,v,b,W,H,Q)}}function ms(u,v,b,y,M,R){u.onBeforeRender(A,v,b,y,M,R),u.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),M.onBeforeRender(A,v,b,y,u,R),M.transparent===!0&&M.side===hn&&M.forceSinglePass===!1?(M.side=Ke,M.needsUpdate=!0,A.renderBufferDirect(b,v,y,M,u,R),M.side=ei,M.needsUpdate=!0,A.renderBufferDirect(b,v,y,M,u,R),M.side=hn):A.renderBufferDirect(b,v,y,M,u,R),u.onAfterRender(A,v,b,y,M,R)}function ci(u,v,b){v.isScene!==!0&&(v=ve);let y=Pt.get(u),M=p.state.lights,R=p.state.shadowsArray,P=M.state.version,O=zt.getParameters(u,M.state,R,v,b),W=zt.getProgramCacheKey(O),H=y.programs;y.environment=u.isMeshStandardMaterial?v.environment:null,y.fog=v.fog,y.envMap=(u.isMeshStandardMaterial?q:E).get(u.envMap||y.environment),y.envMapRotation=y.environment!==null&&u.envMap===null?v.environmentRotation:u.envMapRotation,H===void 0&&(u.addEventListener("dispose",jt),H=new Map,y.programs=H);let Q=H.get(W);if(Q!==void 0){if(y.currentProgram===Q&&y.lightsStateVersion===P)return gn(u,O),Q}else O.uniforms=zt.getUniforms(u),u.onBeforeCompile(O,A),Q=zt.acquireProgram(O,W),H.set(W,Q),y.uniforms=O.uniforms;let j=y.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(j.clippingPlanes=mt.uniform),gn(u,O),y.needsLights=x(u),y.lightsStateVersion=P,y.needsLights&&(j.ambientLightColor.value=M.state.ambient,j.lightProbe.value=M.state.probe,j.directionalLights.value=M.state.directional,j.directionalLightShadows.value=M.state.directionalShadow,j.spotLights.value=M.state.spot,j.spotLightShadows.value=M.state.spotShadow,j.rectAreaLights.value=M.state.rectArea,j.ltc_1.value=M.state.rectAreaLTC1,j.ltc_2.value=M.state.rectAreaLTC2,j.pointLights.value=M.state.point,j.pointLightShadows.value=M.state.pointShadow,j.hemisphereLights.value=M.state.hemi,j.directionalShadowMap.value=M.state.directionalShadowMap,j.directionalShadowMatrix.value=M.state.directionalShadowMatrix,j.spotShadowMap.value=M.state.spotShadowMap,j.spotLightMatrix.value=M.state.spotLightMatrix,j.spotLightMap.value=M.state.spotLightMap,j.pointShadowMap.value=M.state.pointShadowMap,j.pointShadowMatrix.value=M.state.pointShadowMatrix),y.currentProgram=Q,y.uniformsList=null,Q}function Ii(u){if(u.uniformsList===null){let v=u.currentProgram.getUniforms();u.uniformsList=Ji.seqWithValue(v.seq,u.uniforms)}return u.uniformsList}function gn(u,v){let b=Pt.get(u);b.outputColorSpace=v.outputColorSpace,b.batching=v.batching,b.batchingColor=v.batchingColor,b.instancing=v.instancing,b.instancingColor=v.instancingColor,b.instancingMorph=v.instancingMorph,b.skinning=v.skinning,b.morphTargets=v.morphTargets,b.morphNormals=v.morphNormals,b.morphColors=v.morphColors,b.morphTargetsCount=v.morphTargetsCount,b.numClippingPlanes=v.numClippingPlanes,b.numIntersection=v.numClipIntersection,b.vertexAlphas=v.vertexAlphas,b.vertexTangents=v.vertexTangents,b.toneMapping=v.toneMapping}function ks(u,v,b,y,M){v.isScene!==!0&&(v=ve),I.resetTextureUnits();let R=v.fog,P=y.isMeshStandardMaterial?v.environment:null,O=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ls,W=(y.isMeshStandardMaterial?q:E).get(y.envMap||P),H=y.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,Q=!!b.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),j=!!b.morphAttributes.position,ut=!!b.morphAttributes.normal,gt=!!b.morphAttributes.color,It=ti;y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(It=A.toneMapping);let Vt=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,Ct=Vt!==void 0?Vt.length:0,et=Pt.get(y),Xt=p.state.lights;if(xt===!0&&(Ot===!0||u!==w)){let me=u===w&&y.id===T;mt.setState(y,u,me)}let V=!1;y.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Xt.state.version||et.outputColorSpace!==O||M.isBatchedMesh&&et.batching===!1||!M.isBatchedMesh&&et.batching===!0||M.isBatchedMesh&&et.batchingColor===!0&&M.colorTexture===null||M.isBatchedMesh&&et.batchingColor===!1&&M.colorTexture!==null||M.isInstancedMesh&&et.instancing===!1||!M.isInstancedMesh&&et.instancing===!0||M.isSkinnedMesh&&et.skinning===!1||!M.isSkinnedMesh&&et.skinning===!0||M.isInstancedMesh&&et.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&et.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&et.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&et.instancingMorph===!1&&M.morphTexture!==null||et.envMap!==W||y.fog===!0&&et.fog!==R||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==mt.numPlanes||et.numIntersection!==mt.numIntersection)||et.vertexAlphas!==H||et.vertexTangents!==Q||et.morphTargets!==j||et.morphNormals!==ut||et.morphColors!==gt||et.toneMapping!==It||et.morphTargetsCount!==Ct)&&(V=!0):(V=!0,et.__version=y.version);let ht=et.currentProgram;V===!0&&(ht=ci(y,v,M));let Tt=!1,ie=!1,Wt=!1,Jt=ht.getUniforms(),Ue=et.uniforms;if(_t.useProgram(ht.program)&&(Tt=!0,ie=!0,Wt=!0),y.id!==T&&(T=y.id,ie=!0),Tt||w!==u){_t.buffers.depth.getReversed()?(vt.copy(u.projectionMatrix),Bh(vt),zh(vt),Jt.setValue(U,"projectionMatrix",vt)):Jt.setValue(U,"projectionMatrix",u.projectionMatrix),Jt.setValue(U,"viewMatrix",u.matrixWorldInverse);let Ae=Jt.map.cameraPosition;Ae!==void 0&&Ae.setValue(U,re.setFromMatrixPosition(u.matrixWorld)),Ut.logarithmicDepthBuffer&&Jt.setValue(U,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&Jt.setValue(U,"isOrthographic",u.isOrthographicCamera===!0),w!==u&&(w=u,ie=!0,Wt=!0)}if(M.isSkinnedMesh){Jt.setOptional(U,M,"bindMatrix"),Jt.setOptional(U,M,"bindMatrixInverse");let me=M.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Jt.setValue(U,"boneTexture",me.boneTexture,I))}M.isBatchedMesh&&(Jt.setOptional(U,M,"batchingTexture"),Jt.setValue(U,"batchingTexture",M._matricesTexture,I),Jt.setOptional(U,M,"batchingIdTexture"),Jt.setValue(U,"batchingIdTexture",M._indirectTexture,I),Jt.setOptional(U,M,"batchingColorTexture"),M._colorsTexture!==null&&Jt.setValue(U,"batchingColorTexture",M._colorsTexture,I));let Me=b.morphAttributes;if((Me.position!==void 0||Me.normal!==void 0||Me.color!==void 0)&&kt.update(M,b,ht),(ie||et.receiveShadow!==M.receiveShadow)&&(et.receiveShadow=M.receiveShadow,Jt.setValue(U,"receiveShadow",M.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(Ue.envMap.value=W,Ue.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&v.environment!==null&&(Ue.envMapIntensity.value=v.environmentIntensity),ie&&(Jt.setValue(U,"toneMappingExposure",A.toneMappingExposure),et.needsLights&&Vs(Ue,Wt),R&&y.fog===!0&&bt.refreshFogUniforms(Ue,R),bt.refreshMaterialUniforms(Ue,y,$,it,p.state.transmissionRenderTarget[u.id]),Ji.upload(U,Ii(et),Ue,I)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(Ji.upload(U,Ii(et),Ue,I),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&Jt.setValue(U,"center",M.center),Jt.setValue(U,"modelViewMatrix",M.modelViewMatrix),Jt.setValue(U,"normalMatrix",M.normalMatrix),Jt.setValue(U,"modelMatrix",M.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){let me=y.uniformsGroups;for(let Ae=0,Fe=me.length;Ae<Fe;Ae++){let Ve=me[Ae];F.update(Ve,ht),F.bind(Ve,ht)}}return ht}function Vs(u,v){u.ambientLightColor.needsUpdate=v,u.lightProbe.needsUpdate=v,u.directionalLights.needsUpdate=v,u.directionalLightShadows.needsUpdate=v,u.pointLights.needsUpdate=v,u.pointLightShadows.needsUpdate=v,u.spotLights.needsUpdate=v,u.spotLightShadows.needsUpdate=v,u.rectAreaLights.needsUpdate=v,u.hemisphereLights.needsUpdate=v}function x(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(u,v,b){Pt.get(u.texture).__webglTexture=v,Pt.get(u.depthTexture).__webglTexture=b;let y=Pt.get(u);y.__hasExternalTextures=!0,y.__autoAllocateDepthBuffer=b===void 0,y.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(u,v){let b=Pt.get(u);b.__webglFramebuffer=v,b.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(u,v=0,b=0){k=u,N=v,B=b;let y=!0,M=null,R=!1,P=!1;if(u){let W=Pt.get(u);if(W.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(U.FRAMEBUFFER,null),y=!1;else if(W.__webglFramebuffer===void 0)I.setupRenderTarget(u);else if(W.__hasExternalTextures)I.rebindTextures(u,Pt.get(u.texture).__webglTexture,Pt.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){let j=u.depthTexture;if(W.__boundDepthTexture!==j){if(j!==null&&Pt.has(j)&&(u.width!==j.image.width||u.height!==j.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(u)}}let H=u.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(P=!0);let Q=Pt.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(Q[v])?M=Q[v][b]:M=Q[v],R=!0):u.samples>0&&I.useMultisampledRTT(u)===!1?M=Pt.get(u).__webglMultisampledFramebuffer:Array.isArray(Q)?M=Q[b]:M=Q,D.copy(u.viewport),Y.copy(u.scissor),X=u.scissorTest}else D.copy(Nt).multiplyScalar($).floor(),Y.copy(ce).multiplyScalar($).floor(),X=he;if(_t.bindFramebuffer(U.FRAMEBUFFER,M)&&y&&_t.drawBuffers(u,M),_t.viewport(D),_t.scissor(Y),_t.setScissorTest(X),R){let W=Pt.get(u.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+v,W.__webglTexture,b)}else if(P){let W=Pt.get(u.texture),H=v||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,W.__webglTexture,b||0,H)}T=-1},this.readRenderTargetPixels=function(u,v,b,y,M,R,P){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O=Pt.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&P!==void 0&&(O=O[P]),O){_t.bindFramebuffer(U.FRAMEBUFFER,O);try{let W=u.texture,H=W.format,Q=W.type;if(!Ut.textureFormatReadable(H)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=u.width-y&&b>=0&&b<=u.height-M&&U.readPixels(v,b,y,M,te.convert(H),te.convert(Q),R)}finally{let W=k!==null?Pt.get(k).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(u,v,b,y,M,R,P){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O=Pt.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&P!==void 0&&(O=O[P]),O){let W=u.texture,H=W.format,Q=W.type;if(!Ut.textureFormatReadable(H))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=u.width-y&&b>=0&&b<=u.height-M){_t.bindFramebuffer(U.FRAMEBUFFER,O);let j=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,j),U.bufferData(U.PIXEL_PACK_BUFFER,R.byteLength,U.STREAM_READ),U.readPixels(v,b,y,M,te.convert(H),te.convert(Q),0);let ut=k!==null?Pt.get(k).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,ut);let gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Oh(U,gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,j),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,R),U.deleteBuffer(j),U.deleteSync(gt),R}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(u,v=null,b=0){u.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,u=arguments[1]);let y=Math.pow(2,-b),M=Math.floor(u.image.width*y),R=Math.floor(u.image.height*y),P=v!==null?v.x:0,O=v!==null?v.y:0;I.setTexture2D(u,0),U.copyTexSubImage2D(U.TEXTURE_2D,b,0,0,P,O,M,R),_t.unbindTexture()},this.copyTextureToTexture=function(u,v,b=null,y=null,M=0){u.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),y=arguments[0]||null,u=arguments[1],v=arguments[2],M=arguments[3]||0,b=null);let R,P,O,W,H,Q,j,ut,gt,It=u.isCompressedTexture?u.mipmaps[M]:u.image;b!==null?(R=b.max.x-b.min.x,P=b.max.y-b.min.y,O=b.isBox3?b.max.z-b.min.z:1,W=b.min.x,H=b.min.y,Q=b.isBox3?b.min.z:0):(R=It.width,P=It.height,O=It.depth||1,W=0,H=0,Q=0),y!==null?(j=y.x,ut=y.y,gt=y.z):(j=0,ut=0,gt=0);let Vt=te.convert(v.format),Ct=te.convert(v.type),et;v.isData3DTexture?(I.setTexture3D(v,0),et=U.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(I.setTexture2DArray(v,0),et=U.TEXTURE_2D_ARRAY):(I.setTexture2D(v,0),et=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,v.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,v.unpackAlignment);let Xt=U.getParameter(U.UNPACK_ROW_LENGTH),V=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ht=U.getParameter(U.UNPACK_SKIP_PIXELS),Tt=U.getParameter(U.UNPACK_SKIP_ROWS),ie=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,It.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,W),U.pixelStorei(U.UNPACK_SKIP_ROWS,H),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Q);let Wt=u.isDataArrayTexture||u.isData3DTexture,Jt=v.isDataArrayTexture||v.isData3DTexture;if(u.isRenderTargetTexture||u.isDepthTexture){let Ue=Pt.get(u),Me=Pt.get(v),me=Pt.get(Ue.__renderTarget),Ae=Pt.get(Me.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,me.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Fe=0;Fe<O;Fe++)Wt&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(u).__webglTexture,M,Q+Fe),u.isDepthTexture?(Jt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(v).__webglTexture,M,gt+Fe),U.blitFramebuffer(W,H,R,P,j,ut,R,P,U.DEPTH_BUFFER_BIT,U.NEAREST)):Jt?U.copyTexSubImage3D(et,M,j,ut,gt+Fe,W,H,R,P):U.copyTexSubImage2D(et,M,j,ut,gt+Fe,W,H,R,P);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jt?u.isDataTexture||u.isData3DTexture?U.texSubImage3D(et,M,j,ut,gt,R,P,O,Vt,Ct,It.data):v.isCompressedArrayTexture?U.compressedTexSubImage3D(et,M,j,ut,gt,R,P,O,Vt,It.data):U.texSubImage3D(et,M,j,ut,gt,R,P,O,Vt,Ct,It):u.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,M,j,ut,R,P,Vt,Ct,It.data):u.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,M,j,ut,It.width,It.height,Vt,It.data):U.texSubImage2D(U.TEXTURE_2D,M,j,ut,R,P,Vt,Ct,It);U.pixelStorei(U.UNPACK_ROW_LENGTH,Xt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,V),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ie),M===0&&v.generateMipmaps&&U.generateMipmap(et),_t.unbindTexture()},this.copyTextureToTexture3D=function(u,v,b=null,y=null,M=0){return u.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),b=arguments[0]||null,y=arguments[1]||null,u=arguments[2],v=arguments[3],M=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(u,v,b,y,M)},this.initRenderTarget=function(u){Pt.get(u).__webglFramebuffer===void 0&&I.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?I.setTextureCube(u,0):u.isData3DTexture?I.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?I.setTexture2DArray(u,0):I.setTexture2D(u,0),_t.unbindTexture()},this.resetState=function(){N=0,B=0,k=null,_t.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var ss=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lr=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],m=n[s+1]-c,d=(a-c)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],a=[],o=new z,l=new Pe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ps=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,d=h-this.aY;l=m*c-d*f+this.aX,h=m*f+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oo=class extends Ps{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let m=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;m*=c,d*=c,s(a,o,m,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var lr=new z,Aa=new hc,Ca=new hc,Ra=new hc,rs=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(lr.subVectors(s[0],s[1]).add(s[0]),h=lr);let f=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=lr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(f),d),S=Math.pow(f.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(c),d);S<1e-4&&(S=1),g<1e-4&&(g=S),_<1e-4&&(_=S),Aa.initNonuniformCatmullRom(h.x,f.x,m.x,c.x,g,S,_),Ca.initNonuniformCatmullRom(h.y,f.y,m.y,c.y,g,S,_),Ra.initNonuniformCatmullRom(h.z,f.z,m.z,c.z,g,S,_)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(h.x,f.x,m.x,c.x,this.tension),Ca.initCatmullRom(h.y,f.y,m.y,c.y,this.tension),Ra.initCatmullRom(h.z,f.z,m.z,c.z,this.tension));return n.set(Aa.calc(l),Ca.calc(l),Ra.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ml(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Um(i,t){let e=1-i;return e*e*t}function Nm(i,t){return 2*(1-i)*i*t}function Fm(i,t){return i*i*t}function Es(i,t,e,n){return Um(i,t)+Nm(i,e)+Fm(i,n)}function Om(i,t){let e=1-i;return e*e*e*t}function Bm(i,t){let e=1-i;return 3*e*e*i*t}function zm(i,t){return 3*(1-i)*i*i*t}function km(i,t){return i*i*i*t}function Ts(i,t,e,n,s){return Om(i,t)+Bm(i,e)+zm(i,n)+km(i,s)}var Dr=class extends pn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,s.x,r.x,a.x,o.x),Ts(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends pn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,s.x,r.x,a.x,o.x),Ts(t,s.y,r.y,a.y,o.y),Ts(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ur=class extends pn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends pn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends pn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends pn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y),Es(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ml(o,l.x,h.x,c.x,f.x),ml(o,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Br=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:rs,CubicBezierCurve:Dr,CubicBezierCurve3:Bo,EllipseCurve:Ps,LineCurve:Ur,LineCurve3:zo,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:Fr,SplineCurve:Or}),ko=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Br[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Br[s.type]().fromJSON(s))}return this}},zr=class extends ko{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ur(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Nr(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Dr(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Or(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new Ps(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ls=class i extends Qe{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,f=new z,m=new Mt,d=new z,g=new z,S=new z,_=0,p=0;for(let L=0;L<=t.length-1;L++)switch(L){case 0:_=t[L+1].x-t[L].x,p=t[L+1].y-t[L].y,d.x=p*1,d.y=-_,d.z=p*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(S.x,S.y,S.z);break;default:_=t[L+1].x-t[L].x,p=t[L+1].y-t[L].y,d.x=p*1,d.y=-_,d.z=p*0,g.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(g)}for(let L=0;L<=e;L++){let C=n+L*c*s,A=Math.sin(C),G=Math.cos(C);for(let N=0;N<=t.length-1;N++){f.x=t[N].x*A,f.y=t[N].y,f.z=t[N].x*G,a.push(f.x,f.y,f.z),m.x=L/e,m.y=N/(t.length-1),o.push(m.x,m.y);let B=l[3*N+0]*A,k=l[3*N+1],T=l[3*N+0]*G;h.push(B,k,T)}}for(let L=0;L<e;L++)for(let C=0;C<t.length-1;C++){let A=C+L*t.length,G=A,N=A+t.length,B=A+t.length+1,k=A+1;r.push(G,N,k),r.push(B,k,N)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],m=[],d=[],g=0,S=[],_=n/2,p=0;L(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(c),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(m,3)),this.setAttribute("uv",new Le(d,2));function L(){let A=new z,G=new z,N=0,B=(e-t)/n;for(let k=0;k<=r;k++){let T=[],w=k/r,D=w*(e-t)+t;for(let Y=0;Y<=s;Y++){let X=Y/s,J=X*l+o,st=Math.sin(J),Z=Math.cos(J);G.x=D*st,G.y=-w*n+_,G.z=D*Z,f.push(G.x,G.y,G.z),A.set(st,B,Z).normalize(),m.push(A.x,A.y,A.z),d.push(X,1-w),T.push(g++)}S.push(T)}for(let k=0;k<s;k++)for(let T=0;T<r;T++){let w=S[T][k],D=S[T+1][k],Y=S[T+1][k+1],X=S[T][k+1];(t>0||T!==0)&&(c.push(w,D,X),N+=3),(e>0||T!==r-1)&&(c.push(D,Y,X),N+=3)}h.addGroup(p,N,0),p+=N}function C(A){let G=g,N=new Mt,B=new z,k=0,T=A===!0?t:e,w=A===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,_*w,0),m.push(0,w,0),d.push(.5,.5),g++;let D=g;for(let Y=0;Y<=s;Y++){let J=Y/s*l+o,st=Math.cos(J),Z=Math.sin(J);B.x=T*Z,B.y=_*w,B.z=T*st,f.push(B.x,B.y,B.z),m.push(0,w,0),N.x=st*.5+.5,N.y=Z*.5*w+.5,d.push(N.x,N.y),g++}for(let Y=0;Y<s;Y++){let X=G+Y,J=D+Y;A===!0?c.push(J,J+1,X):c.push(J+1,J,X),k+=3}h.addGroup(p,k,A===!0?1:2),p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ri=class i extends si{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bn=class extends zr{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zr().fromJSON(s))}return this}},Vm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xl(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,f,m,d;if(n&&(r=qm(i,t,r,e)),i.length>80*e){o=h=i[0],l=c=i[1];for(let g=e;g<s;g+=e)f=i[g],m=i[g+1],f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>c&&(c=m);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return Ds(r,a,e,o,l,d,0),a}};function Xl(i,t,e,n,s){let r,a;if(s===i0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=gl(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=gl(r,i[r],i[r+1],a);return a&&$r(a,a.next)&&(Ns(a),a=a.next),a}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($r(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Km(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?Gm(i,n,s,r):Hm(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Ns(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Wm(wi(i),t,e),Ds(i,t,e,n,s,r,2)):a===2&&Xm(i,t,e,n,s,r):Ds(wi(i),t,e,n,s,r,1);break}}}function Hm(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=s<r?s<a?s:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,m=s>r?s>a?s:a:r>a?r:a,d=o>l?o>h?o:h:l>h?l:h,g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=m&&g.y>=f&&g.y<=d&&qi(s,o,r,l,a,h,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,f=r.y,m=a.y,d=o<l?o<h?o:h:l<h?l:h,g=c<f?c<m?c:m:f<m?f:m,S=o>l?o>h?o:h:l>h?l:h,_=c>f?c>m?c:m:f>m?f:m,p=Vo(d,g,t,e,n),L=Vo(S,_,t,e,n),C=i.prevZ,A=i.nextZ;for(;C&&C.z>=p&&A&&A.z<=L;){if(C.x>=d&&C.x<=S&&C.y>=g&&C.y<=_&&C!==s&&C!==a&&qi(o,c,l,f,h,m,C.x,C.y)&&Oe(C.prev,C,C.next)>=0||(C=C.prevZ,A.x>=d&&A.x<=S&&A.y>=g&&A.y<=_&&A!==s&&A!==a&&qi(o,c,l,f,h,m,A.x,A.y)&&Oe(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;C&&C.z>=p;){if(C.x>=d&&C.x<=S&&C.y>=g&&C.y<=_&&C!==s&&C!==a&&qi(o,c,l,f,h,m,C.x,C.y)&&Oe(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;A&&A.z<=L;){if(A.x>=d&&A.x<=S&&A.y>=g&&A.y<=_&&A!==s&&A!==a&&qi(o,c,l,f,h,m,A.x,A.y)&&Oe(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Wm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!$r(s,r)&&ql(s,n,n.next,r)&&Us(s,r)&&Us(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ns(n),Ns(n.next),n=i=r),n=n.next}while(n!==i);return wi(n)}function Xm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&t0(a,o)){let l=Yl(a,o);a=wi(a,a.next),l=wi(l,l.next),Ds(a,t,e,n,s,r,0),Ds(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qm(i,t,e,n){let s=[],r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=Xl(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(jm(h));for(s.sort(Ym),r=0;r<s.length;r++)e=Zm(s[r],e);return e}function Ym(i,t){return i.x-t.x}function Zm(i,t){let e=$m(i,t);if(!e)return t;let n=Yl(e,i);return wi(n,n.next),wi(e,e.next)}function $m(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let m=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>n&&(n=m,s=e.x<e.next.x?e:e.next,m===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&qi(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Us(e,i)&&(f<c||f===c&&(e.x>s.x||e.x===s.x&&Jm(s,e)))&&(s=e,c=f)),e=e.next;while(e!==o);return s}function Jm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Km(i,t,e,n){let s=i;do s.z===0&&(s.z=Vo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qm(s)}function Qm(i){let t,e,n,s,r,a,o,l,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function Vo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function t0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!e0(i,t)&&(Us(i,t)&&Us(t,i)&&n0(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||$r(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $r(i,t){return i.x===t.x&&i.y===t.y}function ql(i,t,e,n){let s=ur(Oe(i,t,e)),r=ur(Oe(i,t,n)),a=ur(Oe(e,n,i)),o=ur(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&hr(i,e,t)||r===0&&hr(i,n,t)||a===0&&hr(e,i,n)||o===0&&hr(e,t,n))}function hr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ur(i){return i>0?1:i<0?-1:0}function e0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ql(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Us(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function n0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yl(i,t){let e=new Ho(i.i,i.x,i.y),n=new Ho(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gl(i,t,e,n){let s=new Ho(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ho(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function i0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var As=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_l(t),xl(n,t);let a=t.length;e.forEach(_l);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xl(n,e[l]);let o=Vm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _l(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var In=class i extends Qe{constructor(t=new bn([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,L=e.UVGenerator!==void 0?e.UVGenerator:s0,C,A=!1,G,N,B,k;p&&(C=p.getSpacedPoints(c),A=!0,m=!1,G=p.computeFrenetFrames(c,!1),N=new z,B=new z,k=new z),m||(_=0,d=0,g=0,S=0);let T=o.extractPoints(h),w=T.shape,D=T.holes;if(!As.isClockWise(w)){w=w.reverse();for(let ct=0,pt=D.length;ct<pt;ct++){let U=D[ct];As.isClockWise(U)&&(D[ct]=U.reverse())}}let X=As.triangulateShape(w,D),J=w;for(let ct=0,pt=D.length;ct<pt;ct++){let U=D[ct];w=w.concat(U)}function st(ct,pt,U){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(pt,U)}let Z=w.length,it=X.length;function $(ct,pt,U){let Gt,ft,Ut,_t=ct.x-pt.x,$t=ct.y-pt.y,Pt=U.x-ct.x,I=U.y-ct.y,E=_t*_t+$t*$t,q=_t*I-$t*Pt;if(Math.abs(q)>Number.EPSILON){let rt=Math.sqrt(E),lt=Math.sqrt(Pt*Pt+I*I),nt=pt.x-$t/rt,zt=pt.y+_t/rt,bt=U.x-I/lt,Lt=U.y+Pt/lt,ge=((bt-nt)*I-(Lt-zt)*Pt)/(_t*I-$t*Pt);Gt=nt+_t*ge-ct.x,ft=zt+$t*ge-ct.y;let mt=Gt*Gt+ft*ft;if(mt<=2)return new Mt(Gt,ft);Ut=Math.sqrt(mt/2)}else{let rt=!1;_t>Number.EPSILON?Pt>Number.EPSILON&&(rt=!0):_t<-Number.EPSILON?Pt<-Number.EPSILON&&(rt=!0):Math.sign($t)===Math.sign(I)&&(rt=!0),rt?(Gt=-$t,ft=_t,Ut=Math.sqrt(E)):(Gt=_t,ft=$t,Ut=Math.sqrt(E/2))}return new Mt(Gt/Ut,ft/Ut)}let tt=[];for(let ct=0,pt=J.length,U=pt-1,Gt=ct+1;ct<pt;ct++,U++,Gt++)U===pt&&(U=0),Gt===pt&&(Gt=0),tt[ct]=$(J[ct],J[U],J[Gt]);let St=[],Nt,ce=tt.concat();for(let ct=0,pt=D.length;ct<pt;ct++){let U=D[ct];Nt=[];for(let Gt=0,ft=U.length,Ut=ft-1,_t=Gt+1;Gt<ft;Gt++,Ut++,_t++)Ut===ft&&(Ut=0),_t===ft&&(_t=0),Nt[Gt]=$(U[Gt],U[Ut],U[_t]);St.push(Nt),ce=ce.concat(Nt)}for(let ct=0;ct<_;ct++){let pt=ct/_,U=d*Math.cos(pt*Math.PI/2),Gt=g*Math.sin(pt*Math.PI/2)+S;for(let ft=0,Ut=J.length;ft<Ut;ft++){let _t=st(J[ft],tt[ft],Gt);vt(_t.x,_t.y,-U)}for(let ft=0,Ut=D.length;ft<Ut;ft++){let _t=D[ft];Nt=St[ft];for(let $t=0,Pt=_t.length;$t<Pt;$t++){let I=st(_t[$t],Nt[$t],Gt);vt(I.x,I.y,-U)}}}let he=g+S;for(let ct=0;ct<Z;ct++){let pt=m?st(w[ct],ce[ct],he):w[ct];A?(B.copy(G.normals[0]).multiplyScalar(pt.x),N.copy(G.binormals[0]).multiplyScalar(pt.y),k.copy(C[0]).add(B).add(N),vt(k.x,k.y,k.z)):vt(pt.x,pt.y,0)}for(let ct=1;ct<=c;ct++)for(let pt=0;pt<Z;pt++){let U=m?st(w[pt],ce[pt],he):w[pt];A?(B.copy(G.normals[ct]).multiplyScalar(U.x),N.copy(G.binormals[ct]).multiplyScalar(U.y),k.copy(C[ct]).add(B).add(N),vt(k.x,k.y,k.z)):vt(U.x,U.y,f/c*ct)}for(let ct=_-1;ct>=0;ct--){let pt=ct/_,U=d*Math.cos(pt*Math.PI/2),Gt=g*Math.sin(pt*Math.PI/2)+S;for(let ft=0,Ut=J.length;ft<Ut;ft++){let _t=st(J[ft],tt[ft],Gt);vt(_t.x,_t.y,f+U)}for(let ft=0,Ut=D.length;ft<Ut;ft++){let _t=D[ft];Nt=St[ft];for(let $t=0,Pt=_t.length;$t<Pt;$t++){let I=st(_t[$t],Nt[$t],Gt);A?vt(I.x,I.y+C[c-1].y,C[c-1].x+U):vt(I.x,I.y,f+U)}}}at(),xt();function at(){let ct=s.length/3;if(m){let pt=0,U=Z*pt;for(let Gt=0;Gt<it;Gt++){let ft=X[Gt];Rt(ft[2]+U,ft[1]+U,ft[0]+U)}pt=c+_*2,U=Z*pt;for(let Gt=0;Gt<it;Gt++){let ft=X[Gt];Rt(ft[0]+U,ft[1]+U,ft[2]+U)}}else{for(let pt=0;pt<it;pt++){let U=X[pt];Rt(U[2],U[1],U[0])}for(let pt=0;pt<it;pt++){let U=X[pt];Rt(U[0]+Z*c,U[1]+Z*c,U[2]+Z*c)}}n.addGroup(ct,s.length/3-ct,0)}function xt(){let ct=s.length/3,pt=0;Ot(J,pt),pt+=J.length;for(let U=0,Gt=D.length;U<Gt;U++){let ft=D[U];Ot(ft,pt),pt+=ft.length}n.addGroup(ct,s.length/3-ct,1)}function Ot(ct,pt){let U=ct.length;for(;--U>=0;){let Gt=U,ft=U-1;ft<0&&(ft=ct.length-1);for(let Ut=0,_t=c+_*2;Ut<_t;Ut++){let $t=Z*Ut,Pt=Z*(Ut+1),I=pt+Gt+$t,E=pt+ft+$t,q=pt+ft+Pt,rt=pt+Gt+Pt;re(I,E,q,rt)}}}function vt(ct,pt,U){l.push(ct),l.push(pt),l.push(U)}function Rt(ct,pt,U){Qt(ct),Qt(pt),Qt(U);let Gt=s.length/3,ft=L.generateTopUV(n,s,Gt-3,Gt-2,Gt-1);ve(ft[0]),ve(ft[1]),ve(ft[2])}function re(ct,pt,U,Gt){Qt(ct),Qt(pt),Qt(Gt),Qt(pt),Qt(U),Qt(Gt);let ft=s.length/3,Ut=L.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);ve(Ut[0]),ve(Ut[1]),ve(Ut[3]),ve(Ut[1]),ve(Ut[2]),ve(Ut[3])}function Qt(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function ve(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return r0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Br[s.type]().fromJSON(s)),new i(n,t.options)}},s0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new Mt(r,a),new Mt(o,l),new Mt(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],m=t[s*3],d=t[s*3+1],g=t[s*3+2],S=t[r*3],_=t[r*3+1],p=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new Mt(a,1-l),new Mt(h,1-f),new Mt(m,1-g),new Mt(S,1-p)]:[new Mt(o,1-l),new Mt(c,1-f),new Mt(d,1-g),new Mt(_,1-p)]}};function r0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],f=new z,m=new z,d=[],g=[],S=[],_=[];for(let p=0;p<=n;p++){let L=[],C=p/n,A=0;p===0&&a===0?A=.5/e:p===n&&l===Math.PI&&(A=-.5/e);for(let G=0;G<=e;G++){let N=G/e;f.x=-t*Math.cos(s+N*r)*Math.sin(a+C*o),f.y=t*Math.cos(a+C*o),f.z=t*Math.sin(s+N*r)*Math.sin(a+C*o),g.push(f.x,f.y,f.z),m.copy(f).normalize(),S.push(m.x,m.y,m.z),_.push(N+A,1-C),L.push(h++)}c.push(L)}for(let p=0;p<n;p++)for(let L=0;L<e;L++){let C=c[p][L+1],A=c[p][L],G=c[p+1][L],N=c[p+1][L+1];(p!==0||a>0)&&d.push(C,A,N),(p!==n-1||l<Math.PI)&&d.push(A,G,N)}this.setIndex(d),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(S,3)),this.setAttribute("uv",new Le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new z,f=new z,m=new z;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let S=g/s*r,_=d/n*Math.PI*2;f.x=(t+e*Math.cos(_))*Math.cos(S),f.y=(t+e*Math.cos(_))*Math.sin(S),f.z=e*Math.sin(_),o.push(f.x,f.y,f.z),c.x=t*Math.cos(S),c.y=t*Math.sin(S),m.subVectors(f,c).normalize(),l.push(m.x,m.y,m.z),h.push(g/s),h.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let S=(s+1)*d+g-1,_=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,L=(s+1)*d+g;a.push(S,_,L),a.push(_,p,L)}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kr=class i extends Qe{constructor(t=new Fr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,h=new Mt,c=new z,f=[],m=[],d=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(m,3)),this.setAttribute("uv",new Le(d,2));function S(){for(let C=0;C<e;C++)_(C);_(r===!1?e:0),L(),p()}function _(C){c=t.getPointAt(C/e,c);let A=a.normals[C],G=a.binormals[C];for(let N=0;N<=s;N++){let B=N/s*Math.PI*2,k=Math.sin(B),T=-Math.cos(B);l.x=T*A.x+k*G.x,l.y=T*A.y+k*G.y,l.z=T*A.z+k*G.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let C=1;C<=e;C++)for(let A=1;A<=s;A++){let G=(s+1)*(C-1)+(A-1),N=(s+1)*C+(A-1),B=(s+1)*C+A,k=(s+1)*(C-1)+A;g.push(G,N,k),g.push(N,B,k)}}function L(){for(let C=0;C<=e;C++)for(let A=0;A<=s;A++)h.x=C/e,h.y=A/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Br[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ye=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},as=class extends Ye{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function dr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function a0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Go=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yc:r=t,o=2*e-n;break;case Mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,l=2*n-e;break;case Mc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),S=g*g,_=S*g,p=-m*_+2*m*S-m*g,L=(1+m)*_+(-1.5-2*m)*S+(-.5+m)*g+1,C=(-1-d)*_+(1.5+d)*S+.5*g,A=d*_-d*S;for(let G=0;G!==o;++G)r[G]=p*a[c+G]+L*a[h+G]+C*a[l+G]+A*a[f+G];return r}},Wo=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),f=1-c;for(let m=0;m!==o;++m)r[m]=a[h+m]*f+a[l+m]*c;return r}},Xo=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case Qr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&a0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*n,m=f-n,d=f+n;for(let g=0;g!==n;++g){let S=e[f+g];if(S!==e[m+g]||S!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=xo;var Ei=class extends wn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=xr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends wn{};qo.prototype.ValueTypeName="color";var Yo=class extends wn{};Yo.prototype.ValueTypeName="number";var Zo=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)ii.slerpFlat(r,0,a,h-o,a,h,l);return r}},Vr=class extends wn{InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends wn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=xr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends wn{};$o.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,m=h.length;f<m;f+=2){let d=h[f],g=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}},o0=new Jo,Ko=class{constructor(t){this.manager=t!==void 0?t:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Hr=class extends Os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ia=new Pe,vl=new z,yl=new z,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(vl),yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yl),e.updateMatrixWorld(),Ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ml=new Pe,Ms=new z,Pa=new z,Qo=class extends Gr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ms),Pa.copy(n.position),Pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pa),n.updateMatrixWorld(),s.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml)}},Wr=class extends Os{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},jo=class extends Gr{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new jo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xr=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var uc="\\[\\]\\.:\\/",c0=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",l0="[^"+uc.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",dc),u0=/(WCOD+)?/.source.replace("WCOD",l0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),p0=new RegExp("^"+h0+u0+d0+f0+"$"),m0=["material","materials","bones","map"],tc=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(t){let e=p0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);m0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=tc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Jr=class extends ss{constructor(){super();let t=new un;t.deleteAttribute("uv");let e=new Ye({side:Ke}),n=new Ye,s=new Wr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ft(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ft(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ft(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ft(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new Ft(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new Ft(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let f=new Ft(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let m=new Ft(t,ds(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let d=new Ft(t,ds(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Ft(t,ds(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let S=new Ft(t,ds(43));S.position.set(-.462,8.89,14.52),S.scale.set(4.38,5.441,.088),this.add(S);let _=new Ft(t,ds(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let p=new Ft(t,ds(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ds(i){let t=new Sn;return t.color.setScalar(i),t}var oe=(i,t,e)=>i+(t-i)*e,En=(i,t,e)=>Math.min(e,Math.max(t,i)),ye=(i,t,e)=>{let n=En((e-i)/(t-i),0,1);return n*n*(3-2*n)},en=Math.hypot,Zl=(i,t,e,n,s,r)=>{let a=en(i/n,t/s,e/r),o=en(i/n/n,t/s/s,e/r/r);return o<1e-6?-Math.min(n,s,r):a*(a-1)/o},$l=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Ai=(i,t=.12)=>{let e=i.map(n=>n[0]==="e"?{e:1,p:n.slice(1,7),k:n[7]??t}:{p:n.slice(1,9),k:n[9]??t});return(n,s,r)=>{let a=9;for(let o of e){let l=o.p,h;if(o.e)h=Zl(n-l[0],s-l[1],r-l[2],l[3],l[4],l[5]);else{let c=l[4]-l[0],f=l[5]-l[1],m=l[6]-l[2],d=En(((n-l[0])*c+(s-l[1])*f+(r-l[2])*m)/(c*c+f*f+m*m),0,1);h=en(n-l[0]-c*d,s-l[1]-f*d,r-l[2]-m*d)-oe(l[3],l[7],d)}a=a>8?h:$l(a,h,o.k)}return a}};function fs(i,t,e){let n=[0,1,2].map(a=>Math.ceil((t[a+3]-t[a])/e)+1),s=new Float32Array(n[0]*n[1]*n[2]),r=0;for(let a=0;a<n[2];a++)for(let o=0;o<n[1];o++)for(let l=0;l<n[0];l++)s[r++]=i(t[0]+l*e,t[1]+o*e,t[2]+a*e);return{f:i,b:t,h:e,n,v:s}}function Pn(i,t,e){let{f:n,b:s,h:r,n:a,v:o}=i,[l,h,c]=a,f=new Int32Array(o.length).fill(-1),m=[],d=[],g=(T,w,D)=>T+l*(w+h*D),S=[];for(let T=0;T<8;T++)S.push([T&1,T>>1&1,T>>2&1]);let _=[];for(let T=0;T<8;T++)for(let w of[1,2,4])T&w||_.push([T,T|w]);let p=new Float32Array(8);for(let T=0;T<c-1;T++)for(let w=0;w<h-1;w++)for(let D=0;D<l-1;D++){let Y=0;for(let it=0;it<8;it++)p[it]=o[g(D+S[it][0],w+S[it][1],T+S[it][2])]-t,p[it]<0&&(Y|=1<<it);if(!Y||Y===255)continue;let X=0,J=0,st=0,Z=0;for(let[it,$]of _)if(p[it]<0!=p[$]<0){let tt=p[it]/(p[it]-p[$]);X+=oe(S[it][0],S[$][0],tt),J+=oe(S[it][1],S[$][1],tt),st+=oe(S[it][2],S[$][2],tt),Z++}f[g(D,w,T)]=m.length/3,m.push(s[0]+(D+X/Z)*r,s[1]+(w+J/Z)*r,s[2]+(T+st/Z)*r)}let L=(T,w,D,Y,X)=>{T<0||w<0||D<0||Y<0||(X?d.push(T,D,w,T,Y,D):d.push(T,w,D,T,D,Y))};for(let T=1;T<c-1;T++)for(let w=1;w<h-1;w++)for(let D=1;D<l-1;D++){let Y=o[g(D,w,T)]<t;Y!==o[g(D+1,w,T)]<t&&L(f[g(D,w-1,T-1)],f[g(D,w,T-1)],f[g(D,w,T)],f[g(D,w-1,T)],!Y),Y!==o[g(D,w+1,T)]<t&&L(f[g(D-1,w,T-1)],f[g(D-1,w,T)],f[g(D,w,T)],f[g(D,w,T-1)],!Y),Y!==o[g(D,w,T+1)]<t&&L(f[g(D-1,w-1,T)],f[g(D,w-1,T)],f[g(D,w,T)],f[g(D-1,w,T)],!Y)}let C=m.length/3,A=new Float32Array(C*3),G=new Float32Array(C),N=new Float32Array(C*3),B=r*.6;for(let T=0;T<C;T++){let w=m[T*3],D=m[T*3+1],Y=m[T*3+2],X=n(w+B,D,Y)-n(w-B,D,Y),J=n(w,D+B,Y)-n(w,D-B,Y),st=n(w,D,Y+B)-n(w,D,Y-B),Z=en(X,J,st)||1;X/=Z,J/=Z,st/=Z,A.set([X,J,st],T*3);let it=e(w,D,Y,X,J,st);G[T]=it[0],N.set(it[1]||[1,1,1],T*3),it[2]&&(m[T*3]+=X*it[2],m[T*3+1]+=J*it[2],m[T*3+2]+=st*it[2])}let k=new Qe;return k.setAttribute("position",new qe(new Float32Array(m),3)),k.setAttribute("normal",new qe(A,3)),k.setAttribute("aLen",new qe(G,1)),k.setAttribute("color",new qe(N,3)),k.setIndex(d),k}var g0=[1,.56,.55],_0=[.2,.03,.04],x0="float paw(vec2 q){float d=length((q-vec2(0.,-.30))/vec2(.50,.40))-1.;d=min(d,length((q-vec2(-.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(-.23,.50))/vec2(.20,.29))-1.);d=min(d,length((q-vec2(.23,.50))/vec2(.20,.29))-1.);return d;}";function E0(i,t={}){let e=new Pr({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!!t.keep});e.outputColorSpace=rn,e.toneMapping=nc,e.toneMappingExposure=.92,e.shadowMap.enabled=!0,e.shadowMap.type=ec;let n=new ss,s=new is(e);n.environment=s.fromScene(new Jr,.05).texture,n.environmentIntensity=.5,s.dispose();let r=new Je(26,1,.1,40),a=new cs(16773604,2.3);a.position.set(-2.2,5.2,5),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=7,a.shadow.bias=-.001,a.shadow.normalBias=.04,Object.assign(a.shadow.camera,{left:-2,right:2,top:3,bottom:-1.4,near:1,far:12});let o=new cs(16730698,1.7);o.position.set(3.4,2.2,-3.4);let l=new cs(16765136,.8);l.position.set(-3.5,2.4,-3),n.add(a,o,l,new Hr(16777215,5913148,.55));let h=(x,u=.5,v={})=>new as({color:x,roughness:u,...v}),c={red:h(11013138,.6),gloss:h(11799828,.3,{clearcoat:.6}),black:h(526346,.16,{clearcoat:1}),nose:h(854796,.34,{clearcoat:.6}),eye:h(787716,.3),iris:h(4858898,.25),tongue:h(14831708,.42,{clearcoat:.4}),pad:h(15765394,.6),white:h(16250354,.35,{clearcoat:.4}),glint:new Sn({color:16777215}),line:new Ye({color:2757906,roughness:.6}),gold:new Ye({color:15906354,metalness:.85,roughness:.25}),steel:new Ye({color:10133674,metalness:.8,roughness:.3}),mat:h(2895155,.85),leaf:h(4168228,.55),leaf2:h(6797619,.55),carrot:h(15624732,.5),fry:h(16037164,.5),bun:h(14255407,.42,{clearcoat:.3}),crisp:h(12148763,.5,{clearcoat:.35}),meat:h(5909014,.7),cheese:h(16762414,.4),tom:h(13181464,.4),wood:h(11035182,.6),box:h(14863270,.75),cream:h(16773350,.45),cake:h(10820898,.6),tea:h(13208149,.25,{clearcoat:.6}),pearl:h(2298380,.25),clear:h(16777215,.1,{transparent:!0,opacity:.25,depthWrite:!1}),spark:new Sn({color:16766474}),heart:new Ye({color:12584976,emissive:10487308,emissiveIntensity:.35,roughness:.35}),dash:new Sn({color:16756768}),speed:new Sn({color:15263982})},f=new Fs(1,28,20),m=new Set([f]),d=(x,u,v,b,y,M,R,P,O)=>{let W=new Ft(f,x);return W.position.set(u,v,b),W.scale.set(y,M,R),O&&W.rotation.set(...O),W.castShadow=!0,W.receiveShadow=!x.isMeshBasicMaterial,P.add(W),W},g=(x,u,v,b,y,M,R,P,O,W=32)=>{let H=new Ft(new si(y,M,R,W),x);return H.position.set(u,v,b),O&&H.rotation.set(...O),H.castShadow=H.receiveShadow=!0,P.add(H),H},S=(x,u,v,b,y,M,R,P,O)=>{let W=new Ft(new un(y,M,R),x);return W.position.set(u,v,b),O&&W.rotation.set(...O),W.castShadow=W.receiveShadow=!0,P.add(W),W},_=(x,u,v,b)=>{let y=new Ft(new kr(new rs(u.map(M=>new z(...M))),20,v,10),x);return y.castShadow=!0,b.add(y),y},p=(x,u,v,b,y,M,R)=>{let P=new Dt;for(let[O,W,H,Q]of[[0,-.3,.5,.4],[-.6,.1,.19,.27],[.6,.1,.19,.27],[-.23,.5,.2,.29],[.23,.5,.2,.29]])d(x,O*y,W*y,0,H*y,Q*y,.05*y,P);return P.position.set(u,v,b),R&&P.rotation.set(...R),M.add(P),P},L="attribute float aLen;attribute float aShell;varying float vH;varying vec3 vB;varying float vL;uniform vec3 uComb;uniform float uT;",C="float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}",A={value:0},G=(x,u,v)=>{let b=new Ye({color:16775925,roughness:.86,vertexColors:!0}),y={value:new z(...u)};return b.onBeforeCompile=M=>{M.uniforms.uComb=y,M.uniforms.uT=A,M.vertexShader=(x?L:L.replace("attribute float aShell;",""))+C+`
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vB=position;vL=aLen;${x?"vH=aShell;float cl=.62+.55*ns(position*9.);vec3 cb=uComb+.35*(vec3(ns(position*6.+3.),ns(position*6.+9.),ns(position*6.+15.))-.5)*2.;transformed+=(normal*vH+cb*vH*vH+vec3(.05,0.,.02)*sin(uT*1.6+position.y*4.)*vH*vH)*aLen*cl;":"vH=0.;transformed-=normal*.004;"}`),M.fragmentShader="varying float vH;varying vec3 vB;varying float vL;"+C+`
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float fl=smoothstep(.0,.07,vL);${x?`vec3 q=vB*${v.toFixed(1)};vec3 c=floor(q);float r=hs(c),r2=hs(c+7.3);vec3 o=vec3(.32)+.36*vec3(r,r2,hs(c+3.1));float d=length(fract(q)-o),tip=.45+.55*r2;float rad=.74*(1.-pow(vH/tip,2.2));if(vH>tip||d>rad)discard;`:""}
        vec3 root=mix(vec3(1.),vec3(.97,.87,.84),fl);diffuseColor.rgb*=mix(root,vec3(1.04),pow(vH,.5));`)},b.customProgramCacheKey=()=>"fur"+(x?1:0)+v,b},N={n:16},B=[];function k(x,u,v,b,y=30){let M=new Dt,R=new Ft(x,G(0,v,y));if(R.castShadow=R.receiveShadow=!0,M.add(R),u){let P=new Xr,O=x.attributes.aLen.array,W=x.index.array,H=[];for(let gt of["position","normal","aLen","color"])P.setAttribute(gt,x.attributes[gt]);for(let gt=0;gt<W.length;gt+=3)O[W[gt]]+O[W[gt+1]]+O[W[gt+2]]>.02&&H.push(W[gt],W[gt+1],W[gt+2]);P.setIndex(H);let Q=new Lr(new Float32Array(u),1);P.setAttribute("aShell",Q);let j=new Ft(P,G(1,v,y));j.receiveShadow=!0,j.frustumCulled=!1,M.add(j);let ut={n:u,lod(gt){let It=Math.max(4,Math.round(u*gt));for(let Vt=0;Vt<It;Vt++)Q.array[Vt]=(Vt+1)/It;Q.needsUpdate=!0,P.instanceCount=It}};ut.lod(N.k||1),B.push(ut)}return b.add(M),M}let T=(x,u,v,b,y,M)=>{let R=new as({color:16777215,roughness:.7,sheen:.2,sheenRoughness:.5,sheenColor:new pe(5592412),side:hn});R.onBeforeCompile=O=>{O.vertexShader=`attribute float aLen;varying float vE;varying vec3 vB;varying vec3 vO;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aLen;vB=position;vO=normal;`);let W=H=>{let Q=new pe(H);return`vec3(${Q.r.toFixed(4)},${Q.g.toFixed(4)},${Q.b.toFixed(4)})`};O.fragmentShader=`varying float vE;varying vec3 vB;varying vec3 vO;${x0}
`+O.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vE<0.)discard;vec3 bc=${W(u)};${y.map(({c:H,r:Q,u:j,s:ut})=>`{vec3 w=vB-vec3(${H.map(gt=>gt.toFixed(3))});vec3 R=vec3(${Q.map(gt=>gt.toFixed(3))}),U=vec3(${j.map(gt=>gt.toFixed(3))});float d=paw(vec2(dot(w,R),dot(w,U))/${ut.toFixed(3)});if(dot(vO,cross(R,U))>.1)bc=mix(vec3(.9),bc,smoothstep(-.06,.06,d));}`).join("")}diffuseColor.rgb=mix(${W(v)},bc,smoothstep(${(b-.006).toFixed(4)},${(b+.006).toFixed(4)},vE));`)},R.customProgramCacheKey=()=>"cl"+u+v+b+JSON.stringify(y);let P=new Ft(x,R);return P.castShadow=P.receiveShadow=!0,M.add(P),P},w=(x,u)=>.268+.1*u-.06*Math.abs(x);function D(x,u,v,b,y){let M=1+.16*u,R=Ai([["e",0,.05,-.02,.46,.43,.43],["e",.17,-.13,.03,.34*M,.31,.33,.2],["e",-.17,-.13,.03,.34*M,.31,.33,.2],["e",0,-.4,-.02,.36*y,.32*y,.34*y,.25],["e",0,-.055,.37,.175,.125,.19,.12],["e",.075,-.095,.505,.1,.08,.09,.05],["e",-.075,-.095,.505,.1,.08,.09,.05],["e",0,-.285,.39,.125,.055,.15,.07]],.15),P=Ai([["c",.275,.34,-.06,.17,.34,.545,-.07,.07],["c",-.275,.34,-.06,.17,-.34,.545,-.07,.07]],.01),O=(Ct,et,Xt)=>P(Ct,et,Xt<-.07?Xt:-.07+(Xt+.07)*1.5),W=(Ct,et,Xt)=>{let V=et-Math.abs(Ct)*.42+.005;return Zl(Ct,V+.205,Xt-.5,.165,.082,.19)},Q=fs((Ct,et,Xt)=>{let V=$l(R(Ct,et,Xt),O(Ct,et,Xt),.07),ht=-W(Ct,et,Xt),Tt=Math.max(.03-Math.abs(V-ht),0)/.03;return Math.max(V,ht)+Tt*Tt*.0075},[-.84,-.84,-.62,.84,.8,.72],.034),j=Pn(Q,0,(Ct,et,Xt,V,ht,Tt)=>{let ie=Math.abs(Ct),Wt=W(Ct,et,Xt),Jt=O(Ct,et,Xt)<.02&&et>.36;if(Wt<.016&&Xt>.28&&Wt>-.05)return[0,_0];if(Jt){let Ve=ie-oe(.275,.355,(et-.34)/.27),Kt=Tt>.45&&Math.abs(Ve)<.1*(1-(et-.34)/.32)&&et>.36;return[Kt?.012:.06,Kt?g0:null]}let Ue=ye(.2,.44,Xt)*ye(.42,.22,ie)*ye(-.36,-.18,et),Me=ye(.36,.48,Xt)*ye(-.42,-.3,et),me=oe(.165,.05,Ue);me=oe(me,.016,Me),me*=oe(1,.45,ye(.12,.32,et)),et<-.28&&(me=oe(.165,.2,ye(-.28,-.6,et))*(Me>.5?.1:1)),Math.abs(et-w(Ct,Xt))<.1&&(me=0);let Fe=ye(.3,.05,en(ie-.175,(et-.06)*1.1,Xt>.1?0:1));return[me*oe(1,.55,Fe)]}),ut=k(j,20,[0,-.62,-.1],x,28),gt=Pn(Q,.012,(Ct,et,Xt)=>{let ht=Math.abs(et-w(Ct,Xt)),Tt=.084-ht;return[O(Ct,et,Xt)<0&&et>.33?-.1:Tt,null,.012+.04*Math.sqrt(Math.max(0,1-(ht/.084)**2))]});T(gt,10225164,9045258,.006,[],x),d(c.nose,0,.012,.6,.078,.055,.052,x,[-.2,0,0]),d(c.glint,-.022,.045,.64,.016,.007,.005,x),_(c.line,[[0,-.03,.598],[0,-.075,.6],[0,-.1,.59]],.006,x);let It=new Dt;It.position.set(0,-.225,.38),x.add(It),d(c.tongue,0,.006,.08,.082,.026,.13,It,[.12,0,0]),d(c.tongue,0,-.035,.18,.07,.07,.022,It,[-.25,0,0]);for(let Ct of[1,-1]){let et=new Ft(new ri(.009,.024,8),c.white);et.position.set(Ct*.088,-.138,.565),et.rotation.x=Math.PI,x.add(et)}let Vt=[];for(let Ct of[1,-1]){let et=new Dt;if(et.position.set(Ct*.182,.078,.385),et.rotation.set(-.12,Ct*.38,0),v||et.scale.setScalar(.84),x.add(et),v){let Xt=[];for(let V=0;V<=8;V++){let ht=V/8*2-1;Xt.push([ht*.085,(v==="sleep"?-.03:.038)*(1-ht*ht),.045-.02*ht*ht])}_(c.line,Xt,.0135,et)}else b||(d(c.line,0,.004,0,.092,.104,.034,et),d(c.eye,0,0,.008,.082,.094,.04,et),d(c.iris,0,-.044,.014,.046,.034,.032,et),d(c.glint,.022,.036,.042,.019,.021,.007,et),d(c.glint,-.026,-.032,.043,.008,.009,.005,et),Vt.push(et));_(c.line,[[-.03,0,0],[0,.012,.006],[.03,.004,0]],.0055,x).position.set(Ct*.17,.182+(v?-.01:0),.425)}return{eyes:Vt,jaw:It,hair:ut,S:Q}}let Y=(x,u,v)=>{let b=new Dt;x.add(b);for(let y of[1,-1]){let M=new bn,R=.125,P=.082;M.moveTo(-R,P*.8),M.quadraticCurveTo(-R,P,-R+.03,P),M.lineTo(R-.03,P),M.quadraticCurveTo(R,P,R,P*.7),M.quadraticCurveTo(R*.95,-P,R*.25,-P),M.lineTo(-R*.35,-P),M.quadraticCurveTo(-R*.95,-P*.9,-R,P*.8);let O=new Ft(new In(M,{depth:.02,bevelSize:.01,bevelThickness:.01,bevelSegments:3,curveSegments:14}),u);O.position.set(y*.165,.085,.475),O.scale.x=y,y<0&&(O.material=u),O.rotation.set(-.05,y*.3,0),O.castShadow=!0,b.add(O),_(v,[[y*.275,.135,.46],[y*.42,.15,.25],[y*.5,.14,0]],.013,b),S(c.glint,y*.165-.035,.118,.516,.055,.01,.002,b,[0,y*.3,.5])}return _(v,[[-.06,.13,.512],[0,.145,.535],[.06,.13,.512]],.012,b),b},X=(x,u,v,b,y={})=>{let M=new Dt;M.position.set(...u),x.add(M);let R=[];for(let et=0;et<v.length-1;et++)R.push(["c",...v[et],...v[et+1],.08]);let[P,O,W,H,Q,j]=b;R.push(["e",...b,.09]);let ut=y.toe||[0,0,1],gt=y.side||[1,0,0];for(let et of[-1,0,1])R.push(["e",P+ut[0]*j*.62+gt[0]*et*H*.52,O+ut[1]*j*.62-Q*(y.sit?-.1:.18)+gt[1]*et*H*.52,W+ut[2]*j*.62+gt[2]*et*H*.52,H*.36,H*.38,H*.42,.025]);y.more&&R.push(...y.more);let It=Ai(R,.08),Vt=[9,9,9,-9,-9,-9];for(let et of R){let Xt=(V,ht)=>{for(let Tt=0;Tt<3;Tt++)Vt[Tt]=Math.min(Vt[Tt],V[Tt]-ht-.08),Vt[Tt+3]=Math.max(Vt[Tt+3],V[Tt]+ht+.08)};et[0]==="e"?Xt(et.slice(1,4),Math.max(et[4],et[5],et[6])):(Xt(et.slice(1,4),et[4]),Xt(et.slice(5,8),et[8]))}let Ct=fs(It,Vt,y.h||.03);return k(Pn(Ct,0,(et,Xt,V)=>{let ht=en(et-P,Xt-O,V-W);return[oe(.022,y.len||.06,ye(H,H+.35,ht))]}),8,[0,-.5,0],M,34),M},J=(x,u,v,b,y,M)=>{let R=new Dt;R.position.set(u,v,b),R.rotation.set(...M),x.add(R),d(c.pad,0,-.05*y,0,.095*y,.075*y,.03*y,R);for(let[P,O]of[[-.1,.055],[-.036,.105],[.036,.105],[.1,.055]])d(c.pad,P*y,O*y,0,.03*y,.037*y,.022*y,R);return R},st=(x,u,v,b)=>{let y=new Dt;y.position.set(...u),x.add(y);let M=Ai([["c",0,0,0,.1,0,v*.8,-v*.55,v*.6],["e",0,v*1.05,-v*.35,v*.62,v*.66,v*.62]],.15),R=fs(M,[-v,-.2,-v*1.5,v,v*1.95,v*.6],.05);return k(Pn(R,0,(P,O)=>[b*ye(-.05,v*.6,O)+.03]),18,[0,.05,-.15],y,24),y},Z=new Dt,it=new Dt,$=new Dt;n.add(Z,$),Z.add(it);let tt=null,St={bow:0,medal:0,glasses:0,phones:0,cape:0,crown:0},Nt=[],ce={hi:[[.34,.46,.22],[.3,-.02,.14],[.1,-.52,.5],[-.12,-.3,.2]],flag:[[.3,.26,.34],[.26,-.14,.22],[.1,-.52,.5],[-.12,-.3,.2]],sit:[[-.16,-.6,.74],[.12,-.4,.34],[.16,-.6,.74],[-.12,-.4,.34]],lift:[[.1,-.02,.56],[.2,-.26,.26],[-.1,-.02,.56],[-.2,-.26,.26]],work:[[.26,-.1,.44],[.24,-.28,.22],[.1,-.52,.5],[-.12,-.3,.2]]},he=ce[t.pose],at={none:.2,cheer:.15,hungry:.22,full:.25,eat:.25,sleep:.22,doze:.25,ready:.2,gym:.22,hiit:.15,yoga:.25,bike:.95,row:1,ellip:.85,swim:.95,pilates:1,run:.75,walk:.6,hike:.6,stairs:1,golf:.2,dance:.1,muay:.55,other:.1},xt=[.62,.68,.42,.72,.3,.22];function Ot(x){x.traverse(u=>{u.geometry&&!m.has(u.geometry)&&u.geometry.dispose(),u.material?.customProgramCacheKey&&/fur|cl/.test(u.material.customProgramCacheKey())&&u.material.dispose()}),x.clear()}function vt(x,u,v,b,y){Ot(it),Ot($);for(let V of[...Z.children])V!==it&&(Ot(V),Z.remove(V));if(B.length=0,Nt=[],b){re(x,u,b,y),Bt(b);return}let M=new Dt,R=new Dt,P=new Dt;it.add(M),Z.add(R);let O={form:x,body:M,props:R,headG:P,limbs:[],fat:u};tt=O,M.add(P);let W=x>=4,H=[],Q,j,ut=[],gt,It;if(W){let V=x===5,ht=V?1.2+.22*u:he?.76:.9+.14*u,Tt=.66*ht,ie=V?.74+.03*u:.66,Wt=.6*ht;H.push(["e",0,ie-.02,0,Tt,ie,Wt],["e",0,1.22,0,.46*(V?1.34+.1*u:he?.92:1.05),.42,.42*(V?1.2:1),.25]);let Jt=[0,V?2.04:1.94,.1];P.position.set(...Jt),O.head=D(P,V?1.5+.5*u:he?.35:.8+.4*u,!he,!1,V?1.16:1.05),P.scale.setScalar(V?1.08:1.02),P.rotation.set(-.08,.05,.05),Q=[-Tt-.12,-.06,-Wt-.1,Tt+.12,1.72,Wt+.14];let Ue=(V?.56:.42)+.04*u,Me=1.28;gt=V?.86:.4,j=(Kt,Ht,le)=>{let ue=Math.abs(Kt),qt=en(Ht-Me+.02,le-.06)-.2,se=en(Kt*.9,Ht-1.84,le-.16)-.44;return Math.min(Ht-gt-.1*(Kt/Tt)**2+(V?.06*le:0),ue>.25?qt:1,se)},It=()=>.06,ut=[{c:[V?0:.22,V?1.13:.72,Wt],r:[1,0,0],u:[0,.97,V?-.24:.1],s:V?.125:.1},{c:[0,1.02,-Wt],r:[-1,0,0],u:[0,1,0],s:.12}];let me=V?.165:.135,Ae=Wt*(V?.86:.8);for(let Kt of[1,-1]){let Ht=V?[Kt*.02,.1,Ae+.1]:Kt>0?[.04,.06,Ae+.02]:[.2,-.36,Ae+.08],le=he?he[Kt>0?1:3]:[Kt*.2,V?-.22:-.28,Ae*.45];he&&Ht.splice(0,3,...he[Kt>0?0:2]);let ue=X(M,[Kt*Ue,Me,.04],[[0,0,0,me*1.25],[...le,me*1.05],[Ht[0],Ht[1]-.03,Ht[2]-.06,me*.86]],[...Ht,me*.98,me*.92,me*.95],{len:.06,toe:[Kt*-.25,.25,.9],sit:1});ue.userData={k:Kt,arm:1},O.limbs.push(ue);let qt=new Dt;qt.position.set(...Ht),ue.add(qt),ue.userData.hand=qt}for(let Kt of[1,-1]){let Ht=Tt*.58,le=Kt*(V?.22:.2),ue=Wt*.62+(V?.3:.34),qt=X(M,[Kt*Ht,.26,Wt*.35],[[0,.02,0,V?.25:.215],[le*.7,0,ue*.55,V?.2:.175],[le,0,ue,.13]],[le,.05,ue+.02,.175,.205,.115],{len:.05,toe:[0,.86,.3],sit:1});qt.userData={k:Kt,foot:1},O.limbs.push(qt),J(qt,le,.045,ue+.125,1.25,[-.1,Kt*.12,0])}O.tail=st(M,[0,.32,-Wt*.82],.42,.25),O.tail.rotation.x=-.5;let Fe=O.limbs[0].userData.hand,Ve=O.limbs[1].userData.hand;if(he){let Kt=t.pose;if(Kt==="hi"&&(Fe.rotation.set(-.2,.1,-.25),J(Fe,0,0,.125,.85,[0,0,0])),Kt==="flag"){let Ht=new Dt;Ht.position.set(0,0,.09),Ht.rotation.z=-.1,Fe.add(Ht),g(c.steel,0,.38,0,.022,.022,1.5,Ht),d(c.gold,0,1.15,0,.05,.05,.05,Ht);let le=new bn;le.moveTo(0,0),le.quadraticCurveTo(.3,.1,.62,0),le.lineTo(.52,-.22),le.lineTo(.62,-.44),le.quadraticCurveTo(.3,-.34,0,-.44);let ue=new Ft(new In(le,{depth:.02,bevelEnabled:!1}),c.gloss);ue.position.set(.02,1.1,-.01),ue.castShadow=!0,Ht.add(ue),p(c.white,.29,.9,.016,.12,Ht)}if(Kt==="sit"){let Ht=new Dt;Ht.position.set(0,.5,.92),R.add(Ht),S(c.steel,0,0,0,.8,.035,.46,Ht),S(c.steel,0,.25,.26,.8,.5,.03,Ht,[.22,0,0]),p(c.white,0,.25,.28,.1,Ht,[.22,0,0])}if(Kt==="lift"){let Ht=new Dt;Ht.position.set(0,1.28,.68),M.add(Ht),g(c.steel,0,0,0,.028,.028,2.5,Ht,[0,0,Math.PI/2]);for(let le of[1,-1])g(c.gloss,le*.92,0,0,.32,.32,.09,Ht,[0,0,Math.PI/2]),g(c.black,le*1.02,0,0,.25,.25,.08,Ht,[0,0,Math.PI/2]),g(c.steel,le*1.1,0,0,.06,.06,.06,Ht,[0,0,Math.PI/2])}if(Kt==="work"){let Ht=new Dt;Ht.position.set(.02,0,.09),Fe.add(Ht),g(c.wood,0,-.05,0,.03,.03,1.55,Ht),g(c.wood,0,.74,0,.032,.032,.26,Ht,[0,0,Math.PI/2]);let le=new bn;le.moveTo(-.17,.16),le.lineTo(.17,.16),le.lineTo(.17,-.06),le.quadraticCurveTo(.12,-.24,0,-.3),le.quadraticCurveTo(-.12,-.24,-.17,-.06);let ue=new Ft(new In(le,{depth:.03,bevelSize:.01,bevelThickness:.01}),c.steel);ue.position.set(0,-.86,-.015),ue.castShadow=!0,Ht.add(ue);let qt=new Dt;qt.position.set(0,.27,-.03),qt.rotation.x=-.04,P.add(qt);let se=new Ft(new Fs(.53,40,20,0,Math.PI*2,0,Math.PI/2),c.cheese);se.scale.set(1,.78,.98),se.castShadow=!0,qt.add(se),g(c.cheese,0,.01,.05,.6,.6,.035,qt);let _e=new Ft(new an(.5,.045,12,40,Math.PI),c.fry);_e.rotation.y=Math.PI/2,_e.scale.y=.8,qt.add(_e)}}else if(V){let Kt=new Dt;Kt.position.set(-.02,.06,.1),Kt.rotation.set(.1,0,.3),Ve.add(Kt),g(c.cream,0,-.05,0,.03,.03,.26,Kt);for(let ee of[1,-1])d(c.cream,ee*.025,-.18,0,.036,.036,.036,Kt);d(c.crisp,0,.22,0,.15,.185,.135,Kt),d(c.crisp,.01,.08,0,.085,.12,.08,Kt);for(let ee=0;ee<16;ee++){let Te=ee*2.4,be=-.8+1.6*ee/15,Wn=Math.sqrt(1-be*be);d(ee%3?c.crisp:c.bun,Math.cos(Te)*Wn*.137,.22+be*.165,Math.sin(Te)*Wn*.123,.038,.034,.034,Kt)}let Ht=new Dt;Ht.position.set(0,.1,.13),Ht.rotation.set(.25,0,-.06),Ht.scale.setScalar(1.1),Fe.add(Ht),d(c.bun,0,.075,0,.165,.1,.165,Ht),g(c.leaf2,0,.05,0,.178,.172,.024,Ht,null,9),g(c.cheese,0,.025,0,.168,.168,.018,Ht,null,4),g(c.tom,0,.004,0,.158,.158,.02,Ht),g(c.meat,0,-.03,0,.165,.165,.045,Ht),g(c.bun,0,-.08,0,.16,.14,.055,Ht);for(let ee=0;ee<14;ee++){let Te=ee*2.4,be=.115*Math.sqrt(ee/14);d(c.cream,Math.cos(Te)*be,.075+.1*Math.sqrt(1-(be/.165)**2),Math.sin(Te)*be,.01,.005,.007,Ht)}let le=new Dt;le.position.set(-1.02,0,.78),le.rotation.y=-.25,R.add(le);let ue=g(c.gloss,0,.2,0,.215,.165,.4,le);p(c.white,0,.2,.205,.095,le,[.12,0,0]);let qt=new Ft(new an(.213,.012,8,40),c.white);qt.rotation.x=Math.PI/2,qt.position.y=.4,le.add(qt);for(let ee=0;ee<19;ee++){let Te=ee*2.4,be=.165*Math.sqrt(ee/19);S(c.fry,Math.cos(Te)*be,.45+.07*(ee*7%5/5),Math.sin(Te)*be,.046,.32,.046,le,[Math.sin(Te)*be*.9,Te,-Math.cos(Te)*be*.9])}let se=new Dt;se.position.set(-.4,0,1.28),se.rotation.y=.08,R.add(se),S(c.box,0,.035,0,.6,.07,.36,se);let _e=new Ft(new si(.25,.25,.035,40),c.bun);_e.scale.z=.6,_e.position.y=.088,se.add(_e);let ze=new Ft(new si(.215,.215,.02,40),c.cheese);ze.scale.z=.58,ze.position.y=.108,se.add(ze);for(let[ee,Te]of[[0,0],[.12,.03],[-.12,.02],[.05,-.07],[-.06,.075],[-.05,-.065]])d(c.tom,ee,.118,Te,.034,.008,.026,se);let Yt=new Dt;Yt.position.set(.42,0,1.24),R.add(Yt),g(c.wood,0,.025,0,.24,.24,.045,Yt),g(c.cake,0,.125,0,.165,.165,.15,Yt),g(c.cream,0,.125,0,.169,.169,.028,Yt);for(let ee=0;ee<9;ee++){let Te=ee/9*Math.PI*2;d(c.cream,Math.cos(Te)*.13,.205,Math.sin(Te)*.13,.042,.034,.042,Yt)}d(c.cream,0,.215,0,.09,.05,.09,Yt);let xe=new Ft(new ri(.052,.1,16),c.gloss);xe.position.y=.28,xe.rotation.x=Math.PI,Yt.add(xe),d(c.leaf,0,.335,0,.035,.01,.035,Yt);let Ce=new Dt;Ce.position.set(1.04,0,.8),R.add(Ce),g(c.tea,0,.22,0,.165,.125,.4,Ce),g(c.clear,0,.26,0,.185,.132,.5,Ce).castShadow=!1;for(let ee=0;ee<16;ee++){let Te=ee*2.4;d(c.pearl,Math.cos(Te)*(.128+.0015*ee),.05+.012*ee,Math.sin(Te)*(.128+.0015*ee),.028,.028,.028,Ce)}let De=new Ft(new an(.185,.014,8,40),c.white);De.rotation.x=Math.PI/2,De.position.y=.51,Ce.add(De),g(c.cream,0,.44,0,.172,.166,.06,Ce),g(c.gloss,.05,.52,0,.02,.02,.46,Ce,[0,0,-.16])}else{let Kt=new Dt;Kt.rotation.set(.1,0,.38),Kt.position.set(0,.02,.1),Fe.add(Kt),g(c.steel,0,.1,0,.013,.016,.44,Kt),S(c.steel,0,.34,0,.085,.035,.014,Kt);for(let ue=0;ue<4;ue++)S(c.steel,-.033+ue*.022,.395,0,.01,.09,.012,Kt);g(c.leaf2,0,.44,0,.028,.035,.12,Kt);for(let[ue,qt,se,_e]of[[0,.54,0,.075],[.07,.5,.01,.06],[-.07,.5,0,.06],[0,.5,.06,.06],[.03,.56,-.03,.05]])d(c.leaf,ue,qt,se,_e,_e*.85,_e,Kt);let Ht=new Dt;Ht.position.set(.18,.07,.2),Ve.add(Ht),O.bowl=Ht;let le=new Ft(new Ls([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(ue=>new Mt(...ue)),48),c.white.clone());le.material.side=hn,le.castShadow=le.receiveShadow=!0,Ht.add(le);for(let ue=0;ue<22;ue++){let qt=ue*2.4,se=.235*Math.sqrt(ue/22);d([c.leaf,c.leaf2,c.carrot,c.leaf,c.tom,c.leaf2,c.carrot][ue%7],Math.cos(qt)*se,.115+.05*(1-ue/22),Math.sin(qt)*se,.06,.038,.05,Ht,[qt,qt*2,0])}}O.neck=[0,1.44,.46+(V?.12:0)],O.back=1}else{let V=x===2,ht=x===3,Tt=[.86,.98,1.14,1.06][x]+[.08,.07,.05,.1][x]*u,ie=[.92,.94,.96,.56][x],Wt=[.082,.102,.145,.125][x],Jt=[.2,.225,.37,.29][x],Ue=[.05,.07,.2,.06][x],Me=ie+Ue,me=ie-Ue*.4,Ae=.36,Fe=ht?-.62:-.5;if(H.push(["e",0,Me,Ae-.05,.32*Tt*(V?1.22:1),.36*Tt*(V?1.1:1),.36],["e",0,(Me+me)/2-.02*u,-.1,.285*Tt,(.28+.05*u)*Tt,.48,.2],["e",0,me,Fe+.02,.28*Tt,.29*Tt,.32,.2]),V)for(let qt of[1,-1]){H.push(["e",qt*.145,Me+.02,Ae+.27,.155,.125,.09,.05]);for(let[se,_e,ze]of[[-.175,.245,.07],[-.285,.185,.066],[-.385,.11,.06]])H.push(["e",qt*.072,Me+se,Ae+_e,ze,.052,.055,.022])}let Ve=[0,[1.78,1.82,1.98,1.34][x],[.6,.64,.5,.66][x]];H.push(["c",0,Me+.12,Ae+.02,.27*Tt,0,Ve[1]-.42,Ve[2]-.12,.27*Tt,.2]),P.position.set(...Ve),O.head=D(P,x===3?.35+.3*u:x*.18+.1*u,!1,V,x===0?.92:V?.86:1),P.scale.setScalar([1,1.05,1.08,1.05][x]),V&&(O.shades=Y(P,c.black,c.black)),Q=[-.7,ie-.56,-1.08,.7,Ve[1]-.22,.92],gt=ht?-.46:-.4;let Kt=Me-.1;j=(qt,se,_e)=>{let ze=Math.abs(qt),Yt=en(se-Kt+.02,(_e-Ae)*1.08)-(V?.17:.165+.03*Tt),xe=en(qt,(se-(Me+.42))*.92,(_e-(Ae+.22))*.95)-(V?.36:.4),Ce=_e>Ae&&!V?en(ze,(se-Me-.1)*.72)-.15:1,De=Math.min(_e-gt+.12*(se-ie),ze>.1?Yt:1,xe,Ce);return V&&_e>.05&&(De=Math.min(De,ze-.215-.12*ye(Me-.1,Me+.3,se))),Math.min(De,Ve[1]-.42-se+(_e<.2?.1:0))};let Ht=(qt,se,_e)=>{if(!V||_e<.15)return null;let ze=Math.abs(qt);if(ze>.3||se>Me+.16)return null;let Yt=Math.exp(-((ze/.02)**2))*ye(Me+.14,Me+.02,se);for(let xe of[-.115,-.232,-.337,-.44])Yt=Math.max(Yt,Math.exp(-(((se-Me-xe-.25*ze*(xe>-.2?1:.2))/.02)**2))*ye(.19,.12,ze));return Yt*=.42,[1-Yt*.7,1-Yt,1-Yt]};O.ab=Ht,It=(qt,se,_e)=>V&&_e>Ae+.02&&Math.abs(qt)<.28&&se<Me+.08?.012:_e<gt?.075:.06,ut=V?[]:[{c:[.1,Me-.26,Ae+.3],r:[1,0,0],u:[0,.88,.47],s:.066}],ut.push({c:[0,ie+.3,-.2],r:[-1,0,0],u:[0,0,1],s:.085});let le=[0,0,0,Wt*1.55],ue=ht?Kt:Kt-.02;for(let qt of[1,-1]){let se=qt*Jt,_e=x===1,ze=ht?qt*.1:V?qt*.05:0,Yt=[[0,0,0,Wt*1.5],[ze*.5,-ue*.48,ht?-.03:-.04,Wt*(V?1.28:1.06)],[ze,-ue+.15,0,Wt*.98]],xe=X(M,[se,ue,Ae-.02],Yt,[ze,-ue+.092,.045,Wt*1.32,.088,Wt*1.55],{len:V?.03:.035,more:V?[["e",qt*.05,-.16,-.01,.17,.17,.16,.1]]:null});xe.userData={k:qt,front:1,ph:_e?qt>0?0:Math.PI:0},O.limbs.push(xe)}for(let qt of[1,-1]){let se=qt*Jt*.98,_e=ht?[[0,0,0,Wt*1.65],[qt*.04,-.14,-.28,Wt*1.2],[qt*.05,-me+.17,-.56,Wt*.9]]:[[0,0,.02,Wt*1.9],[0,-me*.44,.06,Wt*1.35],[0,-me*.62,-.13,Wt*.92],[0,-me+.15,-.1,Wt*.88]],ze=ht?-.55:-.06,Yt=X(M,[se,me-.04,Fe],_e,[ht?qt*.05:0,-me+.13,ze,Wt*1.25,.085,Wt*1.5],{len:.045});Yt.userData={k:qt,ph:x===1&&qt>0?Math.PI:0},O.limbs.push(Yt)}if(O.tail=st(M,[0,me+.22*Tt,Fe-.22],ht?.4:.44+.03*x,ht?.24:.27),ht){let qt=S(c.mat,0,.022,-.12,1.28,.045,2.25,R);qt.castShadow=!1,M.position.y=.045;let se=new Dt;se.position.set(.6,.245,.78),se.rotation.set(0,-.35,0),R.add(se);for(let _e of[1,-1])g(c.gloss,0,0,_e*.15,.2,.2,.11,se,[Math.PI/2,0,0],8),g(c.gloss,0,0,_e*.21,.15,.18,.03,se,[_e*Math.PI/2,0,0],8),p(c.white,0,-.005,_e*.228,.095,se,[0,_e<0?Math.PI:0,0]);g(c.steel,0,0,0,.05,.05,.24,se,[Math.PI/2,0,0])}O.neck=[0,Me+.16,Ae+.4],O.back=ie}let Vt=fs(Ai(H,.16),Q,.04);O.S=Vt,O.box=Q,k(Pn(Vt,0,(V,ht,Tt)=>[j(V,ht,Tt)>-.03?0:It(V,ht,Tt),O.ab?.(V,ht,Tt)]),9,[0,-.45,-.25],M,32),T(Pn(Vt,.016,(V,ht,Tt)=>{let ie=j(V,ht,Tt);return[ie,null,.014*ye(.055,.03,ie)]}),789519,11012110,.04,ut,M),O.vest=j;let Ct=(V,ht,Tt)=>{let ie=new bn;for(let Jt=0;Jt<8;Jt++){let Ue=Jt*Math.PI/4,Me=Jt%2?.3:1;ie[Jt?"quadraticCurveTo":"moveTo"](...Jt?[Math.sin(Ue-Math.PI/8)*.3,Math.cos(Ue-Math.PI/8)*.3,Math.sin(Ue)*Me,Math.cos(Ue)*Me]:[0,1])}ie.quadraticCurveTo(-.115,.277,0,1);let Wt=new Ft(new In(ie,{depth:.1,bevelEnabled:!1}),c.spark);Wt.position.set(V,ht,.2),Wt.scale.setScalar(Tt),Wt.userData.s=Tt,$.add(Wt)},et=(V,ht,Tt)=>{let ie=new bn;ie.moveTo(0,-.9),ie.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45),ie.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);let Wt=new Ft(new In(ie,{depth:.25,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:16}),c.heart);Wt.position.set(V,ht,.2),Wt.scale.setScalar(Tt),Wt.rotation.z=-.2,Wt.userData.s=Tt,$.add(Wt)},Xt=(V,ht,Tt,ie,Wt)=>{let Jt=new Ft(new un(Wt,.035,.02),V);Jt.position.set(ht,Tt,.2),Jt.rotation.z=ie,Jt.userData.s=1,$.add(Jt)};if(he||x===2&&(Ct(1.22,1.84,.18),Ct(1.44,1.56,.11)),!he&&x===5&&(et(1.3,1.9,.125),et(1.5,1.64,.08)),x===0&&(Xt(c.dash,1.14,1.96,1.2,.16),Xt(c.dash,1.29,1.82,.62,.17),Xt(c.dash,1.32,1.64,.05,.14)),!he&&x===4&&(Xt(c.dash,1.12,1.98,1.2,.16),Xt(c.dash,1.27,1.84,.62,.17),Xt(c.dash,1.3,1.66,.05,.14)),x===1)for(let[V,ht,Tt]of[[-1.22,.95,.26],[-1.34,.8,.32],[-1.2,.64,.22]])Xt(c.speed,V,ht,-.08,Tt);lt()}let Rt=(x=0,u=0,v=0)=>new z(x,u,v);function re(x,u,v,b){v==="full"&&(b*=2.2);let y=new Dt,M=new Dt,R=new Dt,P=new Dt;P.rotation.order="YXZ",it.add(P),P.add(y),Z.add(M),y.add(R);let O=v==="sleep"||v==="doze"||v==="full",W=x===2,H=x===5,Q=u-.5,j=[.295,.325,.43,.37,.44,.56][x]+.03*Q,ut=[.265,.3,.345,.365,.55,.78][x]+[.03,.03,.02,.05,.1,.14][x]*Q+.05*b,gt=[.235,.265,.3,.33,.5,.7][x]+[.03,.03,.02,.05,.1,.14][x]*Q+.07*b,It=[.072,.084,.125,.098,.12,.15][x],Vt=[.092,.108,.145,.125,.155,.195][x],Ct=.33,et=.31,Xt=.3+.04*(x>=4),V=.28+.04*(x>=4),ht={form:x,fat:u,act:v,full:b,body:y,props:M,headG:R,rig:P,limbs:[],sw:j+.02,hw:Math.max(.15,ut*.48),bw:ut,bd:gt,A:Ct,B:et,la:Xt,lb:V,up:1,sy:.8,cape:[-.16,.98]};tt=ht;let Tt=[["e",0,.03,0,Math.max(.24,ut*.86),.24,Math.max(.22,gt*.84)],["e",0,.3,gt*.1,ut,.36,gt,.2],["e",0,.68,0,j,.3,Math.max(.26,j*.78),.22]];if(W)for(let Yt of[1,-1]){Tt.push(["e",Yt*.15,.72,.235,.16,.12,.1,.05]);for(let[xe,Ce]of[[.5,.262],[.385,.262],[.27,.252]])Tt.push(["e",Yt*.075,xe,Ce,.07,.054,.06,.022])}Tt.push(["c",0,.76,0,.24,0,1.02,.02,.25,.2]),R.position.set(0,1.26,.07);let ie=W&&!O&&v!=="swim";ht.head=D(R,[0,.15,.2,.35,.9,1.6][x]+.3*Q,O?"sleep":x>=4||v==="yoga",ie,W?.86:x===0?.92:1),R.scale.setScalar(H?1.06:1),ie&&(ht.shades=Y(R,c.black,c.black));let Wt=[-Math.max(j,ut)-.14,-.3,-Math.max(gt,.36)-.12,Math.max(j,ut)+.14,1.08,gt+.24],Jt=fs(Ai(Tt,.16),Wt,.038);ht.S=Jt;let Ue=H?.3:.02,Me=.78,me=ht.vest=(Yt,xe,Ce)=>{let De=Math.abs(Yt),ee=en(xe-Me+.03,Ce)-(.15+It*.35),Te=en(Yt*.95,xe-1.22,Ce-.12)-.36,be=Math.min(xe-Ue-.05*(Yt/ut)**2,De>j*.55?ee:1,Te);return W&&Ce>.05&&(be=Math.min(be,De-.2-.1*ye(.55,.9,xe))),be},Ae=(Yt,xe,Ce)=>{if(!W||Ce<.12)return null;let De=Math.abs(Yt);if(De>.28||xe>.88||xe<.2)return null;let ee=Math.exp(-((De/.02)**2))*ye(.86,.74,xe);for(let Te of[.585,.445,.33])ee=Math.max(ee,Math.exp(-(((xe-Te-.25*De*(Te>.5?1:.2))/.02)**2))*ye(.2,.12,De));return ee*=.42,[1-ee*.7,1-ee,1-ee]};k(Pn(Jt,0,(Yt,xe,Ce)=>[me(Yt,xe,Ce)>-.03?0:W&&Ce>.1&&Math.abs(Yt)<.28&&xe>.2?.012:.055,Ae(Yt,xe,Ce)]),9,[0,-.45,-.15],y,32);let Fe=Yt=>({c:[H?0:ut*.42,H?.62:.24,Yt],r:[1,0,0],u:[0,1,0],s:H?.12:.085});T(Pn(Jt,.016,(Yt,xe,Ce)=>{let De=me(Yt,xe,Ce);return[De,null,.014*ye(.055,.03,De)]}),789519,11012110,.036,[...W?[]:[Fe(gt)],{c:[0,.62,-j],r:[-1,0,0],u:[0,1,0],s:.115}],y);let Ve=(Yt,xe,Ce=8)=>{let De=Ai(Yt,.08),ee=[9,9,9,-9,-9,-9];for(let be of Yt){let Wn=(fc,pc)=>{for(let Xn=0;Xn<3;Xn++)ee[Xn]=Math.min(ee[Xn],fc[Xn]-pc-.07),ee[Xn+3]=Math.max(ee[Xn+3],fc[Xn]+pc+.07)};be[0]==="e"?Wn(be.slice(1,4),Math.max(be[4],be[5],be[6])):(Wn(be.slice(1,4),be[4]),Wn(be.slice(5,8),be[8]))}let Te=Pn(fs(De,ee,.03),0,xe);return()=>{let be=new Dt;return P.add(be),k(Te,Ce,[0,-.4,0],be,34),be}},Kt=(Yt,xe,Ce,De,ee,Te,be)=>[-1,0,1].map(Wn=>["e",Yt+Wn*De*.52,xe+be[1]*Te*.62-ee*.1,Ce+be[2]*Te*.62,De*.36,De*.38,De*.42,.025]),Ht=W?[["e",0,-Xt*.5,.035,It*1.18,.12,It*1.12,.06]]:[],le=W?[["e",0,-Ct*.45,.03,Vt*1.12,.15,Vt*1.1,.07]]:[],ue=Ve([["c",0,.02,0,It*1.22,0,-Xt,0,It],...Ht],()=>[.04]),qt=Ve([["c",0,0,0,It,0,-V+.02,0,It*.88],["e",0,-V-.03,.01,It*1.12,It*1.12,It*1.05],...Kt(0,-V-.05,.01,It*1.12,It,It*1.1,[0,-.75,.55])],(Yt,xe)=>[oe(.018,.042,ye(-V+.02,-V+.16,xe))]),se=Ve([["c",0,.03,0,Vt*1.35,0,-Ct,0,Vt*.98],...le],()=>[.045]),_e=Ve([["c",0,0,0,Vt*.98,0,-et+.03,0,Vt*.74]],()=>[.038]),ze=Ve([["e",0,-.015,.065,Vt*1,.072,Vt*1.45],["c",0,.05,0,Vt*.74,0,0,.02,Vt*.7],...Kt(0,-.02,.065,Vt,.05,Vt*1.45,[0,0,1])],()=>[.018]);for(let Yt of[1,-1])ht.limbs.push({s:Yt,arm:1,u:ue(),w:qt(),a:Xt,b:V,hand:new Dt},{s:Yt,leg:1,u:se(),w:_e(),f:ze(),a:Ct,b:et});for(let Yt of ht.limbs)if(Yt.hand)Yt.hand.position.set(0,-V-.05,.02),Yt.w.add(Yt.hand);else{let xe=J(Yt.f,0,-.082,.07,.9,[Math.PI/2,0,0]);xe.scale.z=.5}ht.tail=st(y,[0,.06,-gt*.84-.02],x>=4?.4:.36,.23),ht.tail.rotation.x=-.35,ht.neck=[0,.92,.34+(H?.06:0)],ht.back=.5,ht.pose=rt[v](ht),lt()}let Qt=new Pe,ve=Rt(),ct=Rt(),pt=Rt(),U=(x,u,v,b)=>{ct.copy(u).sub(v).normalize(),pt.copy(b).addScaledVector(ct,-b.dot(ct)),pt.lengthSq()<1e-5&&pt.set(1,0,0),pt.normalize(),ve.crossVectors(ct,pt),Qt.makeBasis(ve,ct,pt),x.quaternion.setFromRotationMatrix(Qt),x.position.copy(u)};function Gt(x,u,v,b,y){let M=Rt().copy(v).sub(u),R=En(M.length(),.12,(x.a+x.b)*.995);M.normalize();let P=(x.a*x.a+R*R-x.b*x.b)/(2*R),O=Math.sqrt(Math.max(0,x.a*x.a-P*P)),W=Rt().copy(b).addScaledVector(M,-b.dot(M));W.lengthSq()<1e-5&&W.set(0,0,1),W.normalize();let H=Rt().copy(u).addScaledVector(M,P).addScaledVector(W,O),Q=Rt().copy(u).addScaledVector(M,R);return U(x.u,u,H,y),U(x.w,H,Q,y),Q}function ft(x,u,v){let b=tt,y=b.pose(x,v),M=b.rig,[R=0,P=.7,O=0]=y.at||[];M.position.set(R,P,O),M.rotation.set(...y.R||[0,0,0]),b.body.rotation.set(...y.b||[0,0,0]),b.body.updateMatrix(),M.updateMatrix();let W=new Pe().copy(M.matrix).invert();for(let H of b.limbs){let Q=H.s,j=Q>0?0:1;if(H.arm){let ut=Rt(Q*b.sw*.88,b.sy,0).applyMatrix4(b.body.matrix),gt=y.ha?.[j],It=gt?Rt(...gt).applyMatrix4(W):Rt(...y.h[j]).add(ut);Gt(H,ut,It,Rt(...y.ep?.[j]||[Q*.6,-.5,-.7]),Rt(...y.hf||[0,0,1]))}else{let ut=Rt(Q*b.hw,0,0),gt=y.fa?.[j],It=gt?Rt(...gt).applyMatrix4(W):Rt(...y.f[j]),Vt=Gt(H,ut,It,Rt(...y.kp?.[j]||[Q*.15,.1,1]),Rt(0,0,1));H.f.position.copy(Vt),H.f.rotation.set(y.fp?.[j]||0,Q*(y.fy??.16),0)}}return y}let Ut=(x,u,v,b)=>{let y=new Dt;if(v.add(y),d(x,0,0,0,u,u,u,y),b)for(let M of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){let R=new Ft(new an(u*1.002,u*.035,8,40),b);R.rotation.set(...M),y.add(R)}return y},_t=(x,u=.95,v=2.3)=>{let b=S(c.mat,0,.018,0,u,.036,v,x.props);return b.castShadow=!1,b},$t=(x,u,v)=>{let b=new Dt;x.limbs[0].hand.add(b),b.rotation.x=Math.PI/2+.75,g(c.black,0,0,0,.024,.024,.24,b),g(c.gloss,0,.24,0,.014,.014,.28,b);let y=new Ft(new an(.17,.016,10,40),c.gloss);y.scale.y=u,y.position.y=.37+.17*u,y.castShadow=!0,b.add(y);for(let M=-3;M<=3;M++){let R=Math.sqrt(1-(M/4)**2);S(c.white,M*.042,.37+.17*u,0,.004,.33*u*R,.004,b),S(c.white,0,.37+.17*u+M*.042*u,0,.33*R,.004,.004,b)}return b},Pt=(x,u,v,b,y)=>[0,Math.PI].map((M,R)=>{let P=u+M;return[(R?-1:1)*x.hw*.9,-y+.09+b*Math.max(0,Math.cos(P)),v*Math.sin(P)-b*.35*Math.max(0,Math.cos(P))]}),I=(x,u,v,b=-.34)=>[Math.PI,0].map((y,M)=>{let R=M?-1:1,P=Math.sin(u+y);return[R*(Math.max(.03,x.bw-x.sw+.1)+.02),b+.22*Math.max(0,P)*v*2.2,.1+v*P]}),E=(x,u)=>{let v=new Dt;x.add(v);let b=new Ft(new Ls([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(y=>new Mt(...y)),48),u?c.white.clone():c.gloss.clone());if(b.material.side=hn,b.castShadow=b.receiveShadow=!0,v.add(b),p(u?c.gloss:c.white,0,.02,.262,.055,v,[-.55,0,0]),u)for(let y=0;y<20;y++){let M=y*2.4,R=.22*Math.sqrt(y/20);d([c.leaf,c.leaf2,c.carrot,c.cream,c.tom,c.leaf2][y%6],Math.cos(M)*R,.105+.05*(1-y/20),Math.sin(M)*R,.058,.038,.05,v,[M,M*2,0])}return v},q=(x,u=.2)=>({f:[1,-1].map(v=>[v*(x.hw+u),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35}),rt={cheer:x=>(u,v)=>{let b=u*5.4,y=Math.abs(Math.sin(b))*v,M=x.la+x.lb,R=.1*Math.sin(b*2)*v;return{at:[0,.69+.15*y,0],f:[1,-1].map(P=>[P*(x.hw+.06+.06*y),-.6+.05*y,-.06*y]),fp:[.5*y,.5*y],h:[1,-1].map(P=>[P*(.36+R*P),M*.74,.1]),ep:[[1,-.3,-.2],[-1,-.3,-.2]],b:[-.05,.08*Math.sin(b/2)*v,0],hr:[-.1,-.04,.08*Math.sin(b/2)*v],mo:.14}},hungry:x=>{_t(x,1.5,1.5);let u=E(x.props),v=.5+.78*x.bd,b=.74;return(y,M)=>{let R=Math.sin(y*1.3)*M,P=Math.max(0,Math.sin(y*.7))**4*M;return u.position.set(0,b+.05*P,v),u.rotation.set(.34,0,.05*R),{at:[0,.24,-.16],...q(x),h:[],ha:[1,-1].map(O=>[O*.25,b+.01+.05*P,v-.06]),ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,0,.03*R],hr:[-.06-.08*P,0,.17],slow:1,mo:-.02}}},full:x=>{_t(x,1.5,1.5);let u=x.props,v=new Dt;v.position.set(-.98,0,.74),v.rotation.y=.3,u.add(v),g(c.gloss,0,.17,0,.18,.14,.34,v),p(c.white,0,.17,.172,.08,v,[.12,0,0]);for(let M=0;M<6;M++)S(c.fry,Math.cos(M*2.4)*.09,.36,Math.sin(M*2.4)*.09,.042,.26,.042,v,[.15*Math.sin(M),M,.15*Math.cos(M)]);let b=g(c.white,.96,.025,.76,.25,.19,.04,u);d(c.cream,.92,.06,.76,.13,.02,.03,u,[0,.5,0]),d(c.crisp,1.02,.07,.72,.06,.045,.05,u);let y=new Dt;return y.position.set(.62,0,1.12),u.add(y),g(c.tea,0,.1,0,.12,.105,.16,y),g(c.clear,0,.22,0,.145,.105,.42,y).castShadow=!1,g(c.gloss,.04,.42,0,.016,.016,.38,y,[0,0,-.2]),(M,R)=>{let P=Math.sin(M*1.5)*R;return{at:[0,.25,-.1],R:[-.2,0,0],...q(x,.24),h:[1,-1].map((O,W)=>[-O*(x.sw*.88-.2),-.42+.02*(W?P:-P),x.bd+.1+.03*P]),ep:[[1,.1,-.1],[-1,.1,-.1]],hr:[.06,.05,-.07+.03*P],slow:1,mo:.02+.05*Math.max(0,P),breathe:.03*P,tail:.2}}},eat:x=>{_t(x,1.5,1.5);let u=E(x.props,1),v=.46+.8*x.bd,b=.66,y=new Dt;x.props.add(y),g(c.steel,0,.1,0,.012,.015,.36,y),S(c.steel,0,.3,0,.075,.035,.013,y);for(let M=0;M<3;M++)S(c.steel,-.026+M*.026,.35,0,.011,.08,.011,y);return d(c.leaf,0,.41,0,.06,.05,.055,y),d(c.leaf2,.03,.44,.01,.04,.035,.04,y),(M,R)=>{let P=R?ye(-.2,.7,Math.sin(M*1.9)):.6;u.position.set(-.12,b,v),u.rotation.set(.26,0,0);let O=[oe(.3,.24,P),oe(b+.12,1.02,P),oe(v+.02,.62+.3*x.bd,P)];return y.position.set(O[0]-.03,O[1],O[2]+.06),y.rotation.set(oe(.5,-.1,P),0,oe(.9,.42,P)),{at:[0,.24,-.16],...q(x),h:[],ha:[O,[-.34,b-.02,v-.04]],ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,.04*P,0],hr:[-.02+.05*P,-.04,.05*Math.sin(M*1.9)*R],mo:P>.8?.1*Math.abs(Math.sin(M*11)):.03}}},run:x=>(u,v)=>{let b=u*9.5*v+.6,y=Pt(x,b,.34,.3,.7);return{at:[0,.7+.07*Math.abs(Math.sin(b))*1,0],f:y,fp:[0,Math.PI].map(M=>.7*Math.max(0,-Math.sin(b+M))-.2),h:I(x,b,.3,-.26),b:[.15,.1*Math.sin(b),0],hr:[-.08,-.1,0],mo:.1,lines:1}},walk:x=>{let u=new Dt;return x.limbs[2].hand.add(u),g(c.gloss,0,-.02,.03,.055,.055,.22,u),g(c.white,0,.11,.03,.035,.045,.05,u),(v,b)=>{let y=v*4.6*b+.6;return{at:[0,.7+.025*Math.abs(Math.sin(y)),0],f:Pt(x,y,.22,.13,.7),h:I(x,y,.16,-.42),b:[.03,.07*Math.sin(y),.02*Math.sin(y)],hr:[0,-.1,.04*Math.sin(y)]}}},hike:x=>{let u=new Dt;u.position.set(0,.52,-Math.max(x.bd,.32)*.9-.1),x.body.add(u),d(c.gloss,0,0,0,.3,.36,.18,u),d(c.red,0,-.1,-.13,.2,.16,.09,u);let v=g(c.fry,0,.38,0,.09,.09,.58,u,[0,0,Math.PI/2]);for(let M of[1,-1])_(c.red,[[M*.2,.22,.02],[M*.24,.36,.3],[M*.25,.18,.52+(x.form===5?.1:0)]],.022,u);let b=new Dt;x.props.add(b),g(c.wood,0,0,0,.02,.024,1.35,b),d(c.wood,0,.68,0,.035,.035,.035,b);let y=d(c.steel,-.95,.07,.55,.2,.13,.16,x.props);return d(c.leaf,.95,.1,-.55,.16,.16,.16,x.props),d(c.leaf2,1.1,.07,-.45,.11,.11,.11,x.props),(M,R)=>{let P=M*4.2*R+.6,O=x.sw+.3,W=.28+.12*Math.sin(P+Math.PI);return b.position.set(O,.66,W),b.rotation.x=-.14*Math.sin(P),{at:[0,.7+.03*Math.abs(Math.sin(P)),0],f:Pt(x,P,.22,.22,.7),h:[[0,0,0],I(x,P,.16,-.4)[1]],ha:[[O,1.08,W+.02],null],b:[.1,.06*Math.sin(P),0],hr:[-.06,-.1,0]}}},stairs:x=>{for(let u=0;u<3;u++){let v=S(u%2?c.mat:c.gloss,0,.07+.14*u,.3+.34*u,1.1,.14*(u*2+1)*0+.14,.34,x.props);u&&S(c.mat,0,.07*u,.3+.34*u,1.1,.14*u,.34,x.props),v.castShadow=!0}return(u,v)=>{let b=u*5*v+.9,y=[0,Math.PI].map((M,R)=>{let P=.5+.5*Math.sin(b+M);return[(R?-1:1)*x.hw*.9,.09+.3*ye(.25,.7,P),-.14+.48*P]});return{at:[0,.78+.05*Math.sin(b*2),.04],f:[],fa:y,h:I(x,b,.24,-.28),b:[.14,.07*Math.sin(b),0],hr:[-.05,-.1,0],mo:.08}}},ellip:x=>{let u=x.props,v=x.bd;S(c.mat,0,.05,.05,.9,.08,1.9,u),g(c.gloss,0,.34,.78,.3,.3,.14,u,[0,0,Math.PI/2]),g(c.black,0,.34,.78,.18,.18,.17,u,[0,0,Math.PI/2]),g(c.steel,0,.9,.82,.035,.035,1.05,u),S(c.black,0,1.45,.8,.32,.2,.04,u,[-.4,0,0]);let b=[1,-1].map(M=>{let R=new Dt;return R.position.set(M*(x.sw+.16),.35,.74),u.add(R),g(c.steel,0,.55,0,.024,.024,1.1,R),g(c.black,0,1.06,0,.034,.034,.22,R),R}),y=[1,-1].map(()=>S(c.black,0,0,0,.22,.05,.42,u));return(M,R)=>{let P=M*5*R+.6,O=[0,Math.PI].map((H,Q)=>{let j=P+H;return[(Q?-1:1)*x.hw*.95,.3+.1*Math.sin(j),.02+.26*Math.cos(j)]});O.forEach((H,Q)=>y[Q].position.set(H[0],H[1]-.11,H[2]+.05));let W=b.map((H,Q)=>{let j=.2*Math.cos(P+(Q?0:Math.PI))-.22-.1*v;return H.rotation.x=j,[H.position.x,.35+1.05*Math.cos(j),.74+1.05*Math.sin(j)]});return{at:[0,.9+.02*Math.sin(P*2),0],f:[],fa:O,h:[],ha:W,b:[.06,.08*Math.cos(P),0],hr:[0,-.1,0]}}},bike:x=>{let u=x.props,v=.46+.4*x.bd,b=.2+.36*x.bw;for(let O of[-.72,.8]){let W=new Dt;W.position.set(0,.34,O),u.add(W);let H=new Ft(new an(.31,.03,12,48),c.black);H.rotation.y=Math.PI/2,H.castShadow=!0,W.add(H);for(let Q=0;Q<6;Q++)g(c.steel,0,0,0,.006,.006,.6,W,[Q*Math.PI/6,0,0],6);x.w=[...x.w||[],W]}let y=(O,W,H=.028,Q=c.gloss)=>_(Q,[O,[(O[0]+W[0])/2,(O[1]+W[1])/2,(O[2]+W[2])/2],W],H,u);y([0,.34,.1],[0,.84,-.14]),y([0,.34,.1],[0,.34,-.72]),y([0,.34,-.72],[0,.74,-.1],.02),y([0,.34,.1],[0,.9,.58]),y([0,.78,-.11],[0,.94,.56]),y([0,.34,.8],[0,1.12,.55],.024),y([-b,1.16,v],[b,1.16,v],.022,c.black),y([0,1.12,.55],[0,1.16,v],.022,c.black),d(c.black,0,.86,-.12,.17,.05,.22,u);let M=new Dt;M.position.set(0,.34,.1),u.add(M);let R=new Ft(new an(.1,.018,8,28),c.steel);R.rotation.y=Math.PI/2,M.add(R);let P=[1,-1].map(O=>S(c.black,O*(x.hw+.02),0,0,.18,.035,.14,u));return(O,W)=>{let H=O*6*W+.4;for(let j of x.w)j.rotation.x=H*1.6;M.rotation.x=H;let Q=[0,Math.PI].map((j,ut)=>{let gt=H+j,It=.34+.13*Math.cos(gt),Vt=.1+.13*Math.sin(gt);return P[ut].position.y=It,P[ut].position.z=Vt,[P[ut].position.x,It+.1,Vt-.05]});return{at:[0,.95,-.13],f:[],fa:Q,fy:0,fp:[.1,.1],h:[],ha:[[b-.04,1.22,v-.03],[-b+.04,1.22,v-.03]],b:[.26,0,.03*Math.sin(H)],hr:[-.2,-.14,0],mo:.09}}},gym:x=>{let u=new Dt;x.props.add(u),g(c.steel,0,0,0,.024,.024,2.2,u,[0,0,Math.PI/2]);for(let v of[1,-1])g(c.gloss,v*.9,0,0,.28,.28,.08,u,[0,0,Math.PI/2]),g(c.black,v*.98,0,0,.21,.21,.07,u,[0,0,Math.PI/2]);return(v,b)=>{let y=b?ye(-.45,.45,Math.sin(v*2.1)):.6,M=b*(1-y)*.04,R=oe(.98,1.34,y),P=oe(.5,.5,y)+.06*Math.sin(y*Math.PI)+.75*Math.max(0,x.bd-.36);u.position.set(0,R,P);let O=x.sw+.18;return{at:[0,.7-M,0],f:[[x.hw+.08,-.61+M,0],[-x.hw-.08,-.61+M,0]],h:[],ha:[[O,R-.02,P-.02],[-O,R-.02,P-.02]],ep:[[.5,-.9,-.2],[-.5,-.9,-.2]],b:[-.04,0,0],hr:[-.04,-.08,0],mo:.05+.06*y,pump:y}}},hiit:x=>(u,v)=>{let b=v?.5-.5*Math.cos(u*7.5):.8,y=oe(-1.25,1.05,b),M=x.la+x.lb;return{at:[0,.68+.16*Math.abs(Math.sin(u*7.5*v)),0],f:[1,-1].map(R=>[R*(x.hw+.24*b),-.6,0]),h:[1,-1].map(R=>[R*(Math.cos(y)*M*.95+.06),Math.sin(y)*M*.95,.04]),ep:[[0,0,-1],[0,0,-1]],hr:[-.05,-.08,0],mo:.14,fp:[.1,.1]}},swim:x=>{let u=new as({color:2068420,roughness:.12,transparent:!0,opacity:.62,clearcoat:1,depthWrite:!1}),v=g(u,0,.3,0,1.46,1.46,.5,x.props,null,72);v.castShadow=!1;let b=[0,1,2].map(()=>{let R=new Ft(new an(1,.012,8,60),c.white);return R.rotation.x=Math.PI/2,R.position.y=.56,x.props.add(R),R}),y=[...Array(12)].map(()=>d(c.white,0,0,0,.03,.03,.03,x.props)),M=new Dt;x.headG.add(M);for(let R of[1,-1])d(c.black,R*.17,.08,.43,.115,.085,.055,M,[-.08,R*.34,0]),d(c.glint,R*.17-.035,.115,.487,.022,.01,.004,M,[0,R*.3,.4]);return _(c.gloss,[[-.06,.09,.48],[0,.1,.5],[.06,.09,.48]],.016,M),_(c.gloss,[[.28,.09,.4],[.46,.1,.1],[.4,.1,-.25],[0,.1,-.47],[-.4,.1,-.25],[-.46,.1,.1],[-.28,.09,.4]],.022,M),(R,P)=>{let O=R*4.2*P+1;b.forEach((H,Q)=>{let j=(R*.45*P+Q/3)%1;H.scale.set(.55+.88*j,.55+.88*j,1),H.visible=j<.97}),y.forEach((H,Q)=>{let j=(R*1.5*P+Q/12)%1,ut=Q*2.4;H.position.set(Math.cos(ut)*(.12+.3*j),.56+1.1*j*(1-j),-1.05-Math.sin(ut)*.16*j),H.scale.setScalar(.032*(1-j))});let W=x.la+x.lb;return{at:[0,.6+.02*Math.sin(O*2),-.46],R:[1.28,0,0],f:[1,-1].map((H,Q)=>[H*x.hw*.8,-.58,.1*Math.sin(R*13*P+Q*Math.PI)]),fp:[1.1,1.1],h:[0,Math.PI].map((H,Q)=>{let j=O+H;return[(Q?-1:1)*(.1+.1*Math.max(0,-Math.sin(j))),Math.cos(j)*W*.95,-Math.sin(j)*W*.85]}),ep:[[1,0,-.4],[-1,0,-.4]],b:[0,.22*Math.sin(O),0],hr:[-1.18,-.06,.1*Math.sin(O)],mo:.1,tail:1}}},yoga:x=>(_t(x),(u,v)=>{let b=.025*Math.sin(u*1.2)*v,y=x.la+x.lb;return{at:[.03+b,.715,0],R:[0,0,0],f:[[x.hw*.55,-.625,0],[-x.hw*.15+.02,-.34,.11]],kp:[[.1,0,1],[-1,.1,.35]],fp:[0,.5],h:[1,-1].map(M=>[-M*(x.sw*.88-.05),y*.86,.24+.3*0]),ep:[[1,0,-.1],[-1,0,-.1]],b:[0,0,-b],hr:[0,-.05,b],mo:-.02}}),pilates:x=>(_t(x,1,2.5),(u,v)=>{let b=.06*Math.sin(u*1.6)*v;return{at:[0,.24+.06*x.bd,-.4],R:[-.55+b,0,0],f:[1,-1].map(y=>[y*x.hw*.7,.06+0*b-0,.62]),kp:[[.2,1,0],[-.2,1,0]],fp:[.9,.9],h:[1,-1].map(y=>[y*(.06+Math.max(0,x.bw-x.sw)*.8),-.3,.5]),ep:[[1,-.3,0],[-1,-.3,0]],hr:[.3,-.05,0]}}),row:x=>{let u=x.props;S(c.steel,0,.2,-.1,.1,.06,2.1,u),S(c.mat,0,.1,-1.05,.5,.2,.1,u),g(c.gloss,0,.4,.98,.3,.3,.16,u,[0,0,Math.PI/2]),g(c.black,0,.4,.98,.2,.2,.19,u,[0,0,Math.PI/2]);let v=S(c.black,0,.27,0,.42,.07,.3,u),b=g(c.black,0,0,0,.02,.02,.62,u,[0,0,Math.PI/2]),y=g(c.steel,0,0,0,.008,.008,1,u);for(let M of[1,-1])S(c.black,M*(x.hw+.02),.3,.62,.2,.3,.05,u,[-.6,0,0]);return(M,R)=>{let P=R?.5-.5*Math.cos(M*3.4):.5,O=oe(.16,-.14,P)-.25*Math.max(0,x.bd-.35),W=oe(.28,-.24,ye(.3,1,P));v.position.z=O;let H=oe(.78,.36,P)+.7*Math.max(0,x.bd-.36),Q=.86;return b.position.set(0,Q,H),y.position.set(0,(Q+.55)/2,(H+.95)/2),y.rotation.x=Math.atan2(.95-H,.55-Q),y.scale.y=en(.95-H,.55-Q),{at:[0,.44,O],f:[],fa:[1,-1].map(j=>[j*(x.hw+.02),.38,.56]),kp:[[.35,1,.1],[-.35,1,.1]],fp:[-.7,-.7],fy:0,h:[],ha:[1,-1].map(j=>[j*.24,Q+.02,H-.02]),ep:[[1,-.4,-.4],[-1,-.4,-.4]],b:[W,0,0],hr:[-W*.6,-.1,0],mo:.08}}},dance:x=>(u,v)=>{let b=u*5.2*v+.6,y=Math.sin(b);return{at:[.1*y,.68+.05*Math.abs(Math.cos(b)),0],R:[0,.25*Math.sin(b/2),0],f:[1,-1].map((M,R)=>[M*(x.hw+.07)-.1*y,-.6+.12*Math.max(0,M*y),.03]),h:[[.3,.42+.14*y,.1],[-.36-.04*y,-.02+.3*Math.max(0,-y)-.12,.24]],b:[0,.14*y,-.13*y],hr:[-.05,-.05,.14*y],mo:.13,notes:1}},badm:x=>{let u=$t(x,1.25),v=new Dt;x.props.add(v),d(c.gloss,0,0,0,.035,.035,.035,v);let b=new Ft(new ri(.075,.14,14,1,!0),c.white);return b.rotation.x=Math.PI,b.position.y=.09,v.add(b),(y,M)=>{let R=(y*.8*M+.35)%1,P=ye(.3,.52,R)*ye(1,.7,R),O=oe(.75,.42,R);return v.position.set(.62+.35*Math.sin(R*Math.PI*2),2.05+.55*Math.abs(Math.sin(R*Math.PI)),.55+.25*Math.cos(R*Math.PI*2)),v.rotation.z=Math.sin(R*6.28)*.8,{at:[0,.68+.08*P,0],f:[[x.hw+.1,-.6,.18],[-x.hw-.1,-.6+.05*P,-.16]],h:[[oe(.3,.16,P),oe(.18,.5,P),oe(-.06,.3,P)],[-.34,.12,.3]],ep:[[.8,-.2,-.6],[-.8,-.5,-.2]],hf:[0,.2,1],b:[.1*P,oe(-.28,.22,P),0],hr:[-.16,.05,0],mo:.08}}},tennis:x=>{$t(x,1.15);let u=Ut(h(13229086,.7),.065,x.props,c.white);return(v,b)=>{let y=(v*.7*b+.3)%1,M=ye(.15,.45,y)*ye(1,.75,y);return u.position.set(oe(1.25,.75,Math.abs(1-2*y)),.3+.75*Math.abs(Math.sin(y*Math.PI*2)),oe(.25,.95,y)),{at:[0,.64,0],f:[[x.hw+.14,-.55,.1],[-x.hw-.14,-.55,0]],h:[[oe(.48,.2,M),oe(-.16,.1,M),oe(-.1,.46,M)],[-.3,-.06,.34]],ep:[[.5,-.8,-.5],[-.8,-.5,-.2]],b:[.1,oe(-.42,.42,M),0],hr:[-.05,oe(.15,-.25,M),0],mo:.06}}},football:x=>{let u=new Dt;x.props.add(u),d(c.white,0,0,0,.17,.17,.17,u);for(let v=0;v<12;v++){let b=1-2*(v+.5)/12,y=v*2.4,M=Math.sqrt(1-b*b);d(c.black,Math.cos(y)*M*.145,b*.145,Math.sin(y)*M*.145,.05,.05,.05,u)}return(v,b)=>{let y=(v*1.15*b+.2)%1,M=Math.exp(-(((y<.5?y:y-1)/.16)**2));return u.position.set(x.hw+.05,.42+2.3*y*(1-y),.62),u.rotation.set(v*4*b,0,v*2*b),{at:[-.04,.7,0],f:[[x.hw+.03,oe(-.6,-.38,M),oe(-.05,.44,M)],[-x.hw,-.61,0]],fp:[oe(.1,-.5,M),0],h:[[.34,-.12,-.1-.1*M],[-.36,-.02,.18+.12*M]],b:[-.08*M,.1*M,.05],hr:[.12,-.05,0],mo:.08}}},basket:x=>{let u=Ut(h(14180378,.7),.2,x.props,c.line);return(v,b)=>{let y=(v*1.7*b+.1)%1,M=1-(2*y-1)**2,R=x.sw+.3,P=.22+.62*(1-M);return u.position.set(R,P,.36),u.rotation.x=v*5*b,{at:[0,.62+.02*M,0],f:[[x.hw+.14,-.53,.12],[-x.hw-.14,-.53,-.06]],h:[[0,0,0],[-.34,-.06,.34]],ha:[[R,Math.max(.98,Math.min(1.16,P+.27)),.34],null],b:[.2,.12,-.06],hr:[-.14,.06,0],mo:.09}}},muay:x=>{for(let u of[0,2]){let v=x.limbs[u].hand;d(c.gloss,0,-.03,.02,.155,.165,.165,v),d(c.gloss,x.limbs[u].s*-.1,0,.1,.06,.09,.06,v),g(c.white,0,.12,0,.105,.115,.08,v)}return(u,v)=>{let b=u*1.3*v+.12,y=b%1,M=Math.floor(b)%2,R=Math.exp(-(((y-.35)/.13)**2)),P=.3+.35*Math.max(0,x.bd-.35);return{at:[0,.67+.03*Math.abs(Math.sin(u*7*v)),0],f:[[x.hw+.07,-.58,.16],[-x.hw-.07,-.58,-.16]],h:[0,1].map(O=>{let W=O?-1:1,H=O===M?R:0;return[oe(-W*.05,-W*.2,H),oe(.02,.12,H),oe(P,.62,H)]}),ep:[[.9,-.7,-.3],[-.9,-.7,-.3]],b:[.1,(M?.42:-.42)*R,0],hr:[0,(M?-.3:.3)*R,0],mo:.03+.1*R}}},golf:x=>{let u=new Dt;x.props.add(u),g(c.steel,0,-.42,0,.012,.012,.9,u),g(c.black,0,0,0,.022,.022,.22,u),S(c.steel,.05,-.87,0,.15,.07,.04,u);let v=d(c.white,0,.05,0,.05,.05,.05,x.props);return g(h(1920278,.9),0,.005,0,1.38,1.38,.012,x.props,null,60),(b,y)=>{let M=(b*.42*y+.05)%1,R=ye(0,.38,M),P=ye(.42,.56,M),O=ye(.85,1,M),W=(-1.9*R+3.7*P)*(1-O),H=x.bd+.22;u.position.set(Math.sin(W)*.42,.98-.1+.3*(1-Math.cos(W)),H),u.rotation.set(-.28,0,W);let Q=En((M-.49)/.3,0,1);return v.position.set(.05+2.4*Q,.05+1.6*Q*(1-.3*Q),H+.28),v.visible=Q<.6,{at:[0,.67,0],f:[[x.hw+.13,-.58,0],[-x.hw-.13,-.58,0]],h:[],ha:[[u.position.x+.03,u.position.y+.05,H],[u.position.x-.03,u.position.y-.03,H+.01]],ep:[[.9,-.3,-.3],[-.9,-.3,-.3]],b:[.2,W*.22,0],hr:[.14,-W*.14,0],mo:.02}}},other:x=>(_t(x,1.5,1.5),(u,v)=>{let b=Math.sin(u*1.5)*v+(v?0:.7),y=x.la+x.lb;return{at:[-.06*b,.69,0],f:[1,-1].map(M=>[M*(x.hw+.1)+.06*b,-.6,0]),h:[1,-1].map(M=>{let R=En(.5-.5*M*b*1.3,0,1);return[oe(M*(.16+Math.max(0,x.bw-x.sw)),-M*.05,R),oe(-.38,y*.93,R),.08]}),ep:[[1,0,-.2],[-1,0,-.2]],b:[0,0,-.26*b],hr:[0,-.05,-.06*b]}}),ready:x=>(u,v)=>{let b=Math.sin(u*8)*v;return{at:[0,.69+.012*Math.sin(u*2.2)*v,0],f:[1,-1].map(y=>[y*(x.hw+.04),-.6,0]),h:[[.3+.07*b,.36,.14],[-Math.max(.04,x.bw-x.sw+.06),-.4,.16]],ep:[[.8,-.8,0],[-.8,-.4,-.5]],b:[0,.03,.02],hr:[-.04,-.08,.06],mo:.08}},none:x=>(_t(x,1.5,1.5),(u,v)=>({at:[0,.24,-.16],f:[1,-1].map(b=>[b*(x.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[[-.02,-.06,.4+.3*Math.max(0,x.bd-.36)],[-Math.max(0,x.bw-x.sw-.06),-.44,.3+.3*Math.max(0,x.bd-.36)]],ep:[[.9,-.8,-.2],[-1,-.2,-.4]],b:[0,.05*Math.sin(u*.8)*v,0],hr:[-.1,.22*Math.sin(u*.8)*v,.16],slow:1})),doze:x=>(_t(x,1.5,1.5),(u,v)=>{let b=ye(-.2,1,Math.sin(u*.9))*v;return{at:[0,.24,-.16],f:[1,-1].map(y=>[y*(x.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[1,-1].map(y=>[y*Math.max(0,x.bw-x.sw-.06),-.44,.3+.3*Math.max(0,x.bd-.36)]),ep:[[1,-.2,-.4],[-1,-.2,-.4]],b:[.05+.05*b,0,.05*Math.sin(u*.45)*v],hr:[.1+.22*b,0,.1*Math.sin(u*.45)*v],mo:-.05,slow:1,zz:1}}),sleep:x=>{let u=x.props,v=Math.max(x.bd*.84,.32),b=.12+v,y=new Dt;u.add(y),d(c.mat,0,.075,0,1.46,.11,.78,y);let M=d(c.white,-.86+.34,.2,0,.4,.16,.5,y);M.position.x=-.8;let R=new Dt;R.position.set(.02,.3,-.05),R.rotation.set(-.1,0,-.12),x.headG.add(R);let P=[[0,0,0],[.02,.22,-.02],[.14,.4,-.05],[.34,.44,-.04],[.48,.3,0]];_(c.red,P.slice(0,3),.001,R);let O=new rs(P.map(H=>Rt(...H)));for(let H=0;H<=34;H++){let Q=H/34,j=O.getPoint(Q),ut=oe(.47,.05,Q**.7);d(c.red,j.x,j.y,j.z,ut,ut*.3+.03,ut*.97,R)}d(c.white,.5,.25,.01,.085,.085,.085,R);let W=new Ft(new an(.45,.075,14,48),c.white);if(W.rotation.x=Math.PI/2,W.scale.y=.96,W.position.y=-.02,R.add(W),x.full>.3){let H=new Dt;H.position.set(1.02,0,.92),u.add(H),g(c.tea,0,.2,0,.135,.105,.34,H),g(c.clear,0,.23,0,.15,.11,.42,H).castShadow=!1,g(c.gloss,.04,.44,0,.016,.016,.36,H,[0,0,-.16])}if(x.full>.6){let H=new Dt;H.position.set(.42,.1,1.12),H.rotation.set(0,.3,Math.PI/2-.05),u.add(H),g(c.gloss,0,0,0,.17,.13,.34,H);for(let Q=0;Q<6;Q++)S(c.fry,(Q%3-1)*.07,.24+.05*(Q%2),(Q%2-.5)*.1,.04,.22,.04,H,[0,Q,.1*(Q-3)])}return(H,Q)=>{let j=Math.sin(H*1.5)*Q;return{at:[.42,b,0],R:[-Math.PI/2,Math.PI/2,0],f:[[x.hw+.22,-.5,-v*.35],[-x.hw-.18,-.42,.06]],kp:[[.7,.2,1],[-.8,.2,.9]],fp:[.5,.5],fy:.5,h:[[.34,-.2,-v*.3],[.06-x.sw*.1,-.34,x.bd+.05+.02*j]],ep:[[.6,0,-.8],[-1,.1,.1]],b:[0,0,0],hr:[.06,-.98,-.1+.06*Math.sin(H*.5)*Q],mo:-.02+.05*Math.max(0,j),slow:1,breathe:.035*j,zz:1+Math.round(x.full*2),tail:.2}}}};function lt(){for(let R of Nt)Ot(R),R.removeFromParent();if(Nt=[],!tt)return;let x=tt.headG,u=tt.body,v=R=>{let P=new Dt;return R.add(P),Nt.push(P),P},[b,y,M]=tt.neck;if(tt.shades&&(tt.shades.visible=!St.glasses),St.bow){let R=v(x);R.position.set(0,-.5,.47),R.rotation.x=.25;for(let P of[1,-1]){let O=new Ft(new ri(.115,.2,20),c.gloss);O.scale.z=.5,O.position.x=P*.1,O.rotation.z=P*Math.PI/2,O.castShadow=!0,R.add(O)}d(c.gloss,0,0,.02,.045,.05,.045,R)}if(St.medal){let R=v(u);R.position.set(b,y-.17,M+(tt.up?0:tt.form===2?.04:tt.form>=4?.1:-.02)),g(c.gold,0,0,0,.105,.105,.03,R,[Math.PI/2,0,0]),p(c.gloss,0,0,.018,.06,R);for(let P of[1,-1])S(c.gloss,P*.07,.17,-.03,.045,.26,.012,R,[-.2,0,-P*.42])}if(St.glasses){let R=v(x);for(let P of[1,-1]){let O=new Ft(new an(.115,.014,12,40),c.gold);O.position.set(P*.175,.075,.475),O.rotation.y=P*.3,R.add(O),_(c.gold,[[P*.29,.09,.44],[P*.43,.12,.24],[P*.5,.12,0]],.012,R)}_(c.gold,[[-.065,.095,.505],[0,.115,.53],[.065,.095,.505]],.012,R)}if(St.phones){let R=v(x),P=[];for(let O=0;O<=12;O++){let W=O/12*Math.PI;P.push([Math.cos(W)*.6,.06+Math.sin(W)*.56,.02])}_(c.black,P,.03,R);for(let O of[1,-1])g(c.gloss,O*.62,.02,.02,.17,.17,.11,R,[0,0,Math.PI/2]),g(c.black,O*.55,.02,.02,.18,.18,.07,R,[0,0,Math.PI/2]),p(c.white,O*.68,.02,.02,.085,R,[0,O*Math.PI/2,0])}if(St.cape){let R=v(u),P=tt.up,O=P||tt.form>=4,W=tt.vest,H=O?.07:.06,Q=Pn(tt.S,H,(j,ut,gt)=>[P?Math.min(-.02-gt,tt.cape[1]-ut,ut-tt.cape[0]):O?Math.min(-.02-gt,1.44-ut,ut-.12):Math.min(ut-tt.back+.1+.1*Math.sin(gt*9)*.3,.3-gt,gt+.92),null,O?.1*(P?ye(.9,-.1,ut):ye(1.3,.2,ut)):.05*ye(.2,-.8,gt)]);T(Q,9373453,14719520,.035,O?[]:[{c:[0,tt.back+.4,-.25],r:[-1,0,0],u:[0,0,1],s:.15}],R)}if(St.crown){let R=v(x);R.position.set(0,.5,-.03),R.scale.setScalar(.92);let P=g(c.gold,0,0,0,.19,.165,.1,R);P.material=c.gold;for(let O=0;O<6;O++){let W=O/6*Math.PI*2,H=new Ft(new ri(.058,.15,16),c.gold);H.position.set(Math.sin(W)*.165,.11,Math.cos(W)*.165),H.castShadow=!0,R.add(H),d(O%2?c.gloss:c.white,Math.sin(W)*.17,.2,Math.cos(W)*.17,.024,.024,.024,R)}}}let nt=new Dt;n.add(nt);let zt=new Ft(new si(1.5,1.56,.1,96),new Ye({color:1776158,roughness:.5,metalness:.3}));zt.position.y=-.055,zt.receiveShadow=!0,nt.add(zt);let bt=new Ft(new an(1.5,.02,12,140),new Ye({color:9437190,emissive:16713744,emissiveIntensity:1}));bt.rotation.x=Math.PI/2,bt.position.y=-.004,nt.add(bt);let Lt=new Ye({color:4868174,roughness:.5}),ge=new Ye({color:9437190,emissive:16713744,emissiveIntensity:.9,roughness:.4}),mt=[];for(let x=0;x<60;x++){let u=x/60*Math.PI*2,v=x%5?.06:.11,b=new Ft(new un(x%5?.014:.028,.01,v),Lt);b.position.set(Math.sin(u)*(1.43-v/2),.001,Math.cos(u)*(1.43-v/2)),b.rotation.y=u,nt.add(b),mt.push(b)}t.bare&&(nt.visible=!1);function Bt(x){let u=(b,y)=>{let M=new bn;return b.forEach(([R,P],O)=>M[O?"lineTo":"moveTo"](R,P)),new Ft(new In(M,{depth:.12,bevelEnabled:!1}),y)},v=x==="sleep"?1+Math.round(tt.full*2)+1:x==="doze"?1:0;for(let b=0;b<v;b++){let y=u([[-.5,.5],[.5,.5],[.5,.28],[-.16,-.26],[.5,-.26],[.5,-.5],[-.5,-.5],[-.5,-.28],[.16,.26],[-.5,.26]],c.speed);y.userData={z:b/v,s:.2},$.add(y)}if(x==="none"){let b=new Dt;_(c.speed,[[-.5,.45,0],[-.3,.85,0],[.15,.92,0],[.48,.58,0],[.28,.15,0],[0,-.1,0],[0,-.38,0]],.11,b),d(c.speed,0,-.78,0,.14,.14,.14,b),b.position.set(.78,1.95,.2),b.scale.setScalar(.19),b.userData={s:.19},$.add(b)}if(x==="cheer")for(let[b,y,M]of[[1.2,1.98,.17],[1.44,1.66,.1],[-1.26,1.86,.13]]){let R=new bn;for(let O=0;O<8;O++){let W=O*Math.PI/4,H=O%2?.3:1;R[O?"lineTo":"moveTo"](Math.sin(W)*H,Math.cos(W)*H)}let P=new Ft(new In(R,{depth:.1,bevelEnabled:!1}),c.spark);P.position.set(b,y,.2),P.userData={s:M},$.add(P)}if(x==="hungry"){let b=new Dt;for(let[M,R,P]of[[0,0,.3],[-.3,-.34,.075],[-.42,-.5,.042]])d(c.white,M,R,-.05,P*1.12,P,.02,b).castShadow=!1;let y=new Dt;y.rotation.z=-.6,y.position.set(-.02,.02,.03),b.add(y),d(c.crisp,0,.05,0,.1,.125,.05,y),g(c.cream,0,-.12,0,.022,.022,.14,y);for(let M of[1,-1])d(c.cream,M*.02,-.19,0,.027,.027,.027,y);b.position.set(1.12,1.98,.2),b.userData={s:1},$.add(b)}if(x==="dance")for(let b=0;b<4;b++){let y=new Dt;d(c.heart,0,0,0,.075,.055,.03,y,[0,0,.4]),S(c.heart,.06,.15,0,.022,.3,.022,y),S(c.heart,.11,.28,0,.12,.05,.022,y,[0,0,-.35]),y.userData={note:b/4,s:1},$.add(y)}if(x==="run")for(let[b,y]of[[1.25,.26],[1.02,.34],[.8,.22]]){let M=new Ft(new un(y,.035,.02),c.speed);M.position.set(-1.2,b,.2),M.userData={line:b},$.add(M)}}let Zt=[];for(let x=0;x<46;x++){let u=new Ft(new un(.05,.008,.03),new Ye({color:[14426920,16119286,15778666,9276820][x%4],roughness:.5}));u.visible=!1,n.add(u),Zt.push({c:u,v:new z,r:new z,t:0})}let kt={form:3,fat:.5,m:.4,act:null,full:0},yt=null,ne=t.yaw??null,te=0,ae=null,F=0,wt=0,K=0,ot=!1,dt=null,Et=2,jt=!1,Ee=0,Be=0,Se=t.dpr||2,nn=!0,on=!1,Ci=()=>{let x=i.clientWidth,u=i.clientHeight;if(!x||!u)return;let v=Math.min(Se,devicePixelRatio||1);e.setPixelRatio(v),e.setSize(x,u,!1),r.aspect=x/u,r.updateProjectionMatrix(),Ee=0},ps=x=>x<.5?2*x*x:1-(-2*x+2)**2/2,mn={jump:.95,flex:1.9,dance:2.6,spin:1.2,wave:1.9,grow:1.5,morph:1.3,eat:2.6};function Ri(x=Zt.length){for(let u of Zt.slice(0,x))u.c.visible=!0,u.t=1.6+Math.random()*.9,u.c.position.set((Math.random()-.5)*.5,2.3,(Math.random()-.5)*.5),u.v.set((Math.random()-.5)*3,2+Math.random()*2.2,(Math.random()-.5)*3),u.r.set(Math.random()*9,Math.random()*9,Math.random()*9)}function zs(x){jt||dt?.k==="morph"||(["sleep","doze","full"].includes(tt?.act)?x="grow":tt?.act?x=x==="morph"?x:"jump":x==="flex"&&tt?.form>=4&&(x="eat"),dt={k:x,t:0,d:mn[x]||1},gn())}let ai=()=>{let x=yt?.form!==kt.form,u=yt&&yt.act!==kt.act;yt={form:kt.form,fat:kt.fat,act:kt.act,full:kt.full},vt(yt.form,yt.fat,kt.m,yt.act,yt.full),(x||u)&&!on&&(ne=t.yaw??(yt.act?at[yt.act]??.42:xt[yt.form])),(!jt||x)&&(Ee=Ee||0)},oi=()=>!yt||yt.form!==kt.form||Math.abs(yt.fat-kt.fat)>.02||yt.act!==kt.act||Math.abs(yt.full-kt.full)>.1;function ms(x){F+=x,A.value=jt?0:F;let u=jt?0:1;yt||ai(),oi()&&!dt&&(jt?ai():dt={k:"morph",t:0,d:mn.morph});let v=0,b=0,y=0,M=0,R=0,P=0,O=.03+.03*Math.sin(F*(tt.form===1?9:3.4))*u,W=1,H=tt.form>=4&&!tt.act?Math.max(0,Math.sin(F*.55))**6*u:0,Q=1,j=0;if(dt){dt.t+=x;let V=En(dt.t/dt.d,0,1),ht=Math.sin(V*Math.PI);if(dt.k==="jump"){let Tt=En((V-.2)/.55,0,1);v=.42*4*Tt*(1-Tt),b=V<.2?-.1*Math.sin(V/.2*Math.PI):V>.75?-.12*Math.sin((V-.75)/.25*Math.PI):.04,M=-.12*Math.sin(Tt*Math.PI*2),O=.2,W=3}if(dt.k==="flex"&&(j=ht,b=.03*Math.sin(dt.t*11)*ht),dt.k==="dance"){let Tt=dt.t*8.5;y=.09*Math.sin(Tt)*ht,v=.09*Math.abs(Math.sin(Tt))*ht,R=.4*Math.sin(Tt/2)*ht,O=.15,W=3}dt.k==="spin"&&(R=ps(V)*Math.PI*2,v=.12*ht),dt.k==="wave"&&(P=ht,O=.14,W=2.5),dt.k==="eat"&&(H=Math.max(H,ye(0,.2,V)*ye(1,.8,V))),dt.k==="grow"&&(b=.05*Math.sin(dt.t*16)*(1-V)),dt.k==="morph"&&(R=ps(V)*Math.PI*4,Q=1-.3*Math.exp(-(((V-.5)/.16)**2)),v=.25*ht,V>=.5&&!dt.l&&(dt.l=1,ai(),Ri(22))),V>=1&&(dt=null)}let ut=tt.act?9:tt.form,gt=Math.sin(F*(tt.act==="sleep"?1.5:2.1))*u,It=tt.body;it.position.y=v,it.rotation.set(M,R,y),it.scale.setScalar(Q),tt.props.scale.setScalar(Q<.99?Math.max(.01,2*Q-1):1),It.scale.set(1+.006*gt-b*.4,1+.008*gt+b,1+.008*gt-b*.4);let Vt=[0,0,0],Ct=null;if(tt.act&&(Ct=ft(F,x,u),Vt=Ct.hr||Vt,O=(Ct.mo??.04)+(u&&!Ct.slow?.02*Math.sin(F*5):0),Ct.breathe&&It.scale.set(1+Ct.breathe*.6,1,1+Ct.breathe*1.6),(Ct.slow||Ct.tail)&&(W=.25),P)){let V=tt.limbs[0];V.w.rotation.z+=.3*Math.sin(F*10)*P}if(ut===1){let V=F*8.5*u+.9;It.position.y=.07+.05*Math.abs(Math.sin(V)),It.rotation.x=.025*Math.sin(V*2);for(let ht of tt.limbs)ht.rotation.x=.62*Math.sin(V+ht.userData.ph)*(ht.userData.front?1:-1)*(ht.userData.front?1:.85);Vt=[.03*Math.sin(V*2),0,0]}if(ut===3){let V=u*.5*(1-Math.cos(F*1.9));It.position.y=.045-.15*V,It.rotation.x=-.02*V;for(let ht of tt.limbs)ht.position.y0??=ht.position.y,ht.scale.y=1-.15*V/(ht.userData.front?.68:.63);Vt=[-.07*V,0,0]}if(ut===0&&(Vt=[.02*gt,.16*Math.sin(F*.7)*u,.05*Math.sin(F*1.1)*u]),ut===2&&(It.scale.x+=.035*j+.01*gt,It.scale.z+=.03*j,Vt=[-.05*j,.06*Math.sin(F*.8)*u,0]),ut===4||ut===5){Vt=[-.05+.05*H,.03*Math.sin(F)*u,.05*Math.sin(F*1.7)*u];let[V,ht]=tt.limbs;V.rotation.set(-.55*H-.25*P,-.35*H*(ut===5?1:.9),.25*P*Math.sin(F*9)),ut===5&&(ht.rotation.x=-.06*Math.sin(F*1.7)*u),H>.5&&(O=.1*Math.abs(Math.sin(F*12))),tt.limbs[2].rotation.x=.05*Math.sin(F*2.3)*u,tt.limbs[3].rotation.x=.05*Math.sin(F*2.3+1.5)*u}else if(ut!==9)if(P&&ut!==3){let V=tt.limbs[0];V.rotation.x=-1.25*P+0,V.rotation.z=.25*Math.sin(F*10)*P}else ut!==1&&(tt.limbs[0].rotation.x=0,tt.limbs[0].rotation.z=0);Ct?tt.headG.rotation.set(...Vt):tt.headG.rotation.set(Vt[0]+(ut>=4?-.06:0),Vt[1]+[-.28,-.24,-.16,-.34,-.04,-.02][ut],Vt[2]+(ut<4?.05:.02)),tt.head.jaw.rotation.x=O,tt.tail.rotation.z=.16*Math.sin(F*5*(W>1?2:1))*u*Math.min(2,W),tt.tail.rotation.y=.12*Math.sin(F*3.1)*u,Et-=x,Et<-.13&&(Et=2+Math.random()*3.5);for(let V of tt.head.eyes)V.scale.y=Et<0&&u?.1:.84;$.children.forEach((V,ht)=>{let Tt=V.userData,ie=Tt.s;if(Tt.z!=null){let Wt=(F*.28*u+Tt.z+.15)%1,Jt=tt.act==="sleep";V.position.set((Jt?-.55:.42)+.42*Wt+.05*Math.sin(F*2+ht),(Jt?1.25:1.75)+.85*Wt,.3),V.scale.setScalar(.09+.15*Wt),V.rotation.z=.25*Math.sin(F*1.4+ht*2),V.visible=Wt>.05&&Wt<.96;return}if(Tt.note!=null){let Wt=(F*.4*u+Tt.note+.1)%1;V.position.set((ht%2?1:-1)*(.95+.25*Wt)+.06*Math.sin(F*4+ht),.9+1*Wt,.3),V.scale.setScalar(Math.sin(Wt*Math.PI)*.95+.05),V.rotation.z=.2*Math.sin(F*5+ht);return}if(Tt.line){V.visible=Math.abs(Math.sin(ne))>.25,V.position.x=-Math.sign(Math.sin(ne)||1)*(1.15+.18*((F*2.4+ht*.33)%1));return}V.scale.setScalar(ie*(1+(ie===1&&ut===9?.03:.14)*Math.sin(F*3.2+ht*1.7)*u)),ut===1&&(V.visible=Math.abs(Math.sin(ne))>.25,V.position.x=-Math.sign(Math.sin(ne)||1)*(1.26+.1*((F*2.2+ht*.33)%1)))}),$.visible=Q>.97,ae||(te*=Math.exp(-x*2.3),ne+=te*x),Z.rotation.y=ne,nt.rotation.y=ne;for(let V of Zt)V.c.visible&&(V.t-=x,V.v.y-=5.5*x,V.v.multiplyScalar(1-x*.9),V.c.position.addScaledVector(V.v,x),V.c.rotation.set(V.r.x*F,V.r.y*F,V.r.z),(V.t<0||V.c.position.y<0)&&(V.c.visible=!1));let et=Math.tan(r.fov*Math.PI/360),Xt=Math.max(1.72/et,1.6/(et*r.aspect))*(t.zoom||1);Ee=Ee?oe(Ee,Xt,1-Math.exp(-x*4)):Xt,r.position.set(0,1.2+Ee*.13,Ee),r.lookAt(0,1.2,0),e.render(n,r),nn&&(nn=!1,t.onReady?.())}let ci=()=>dt||ae||Math.abs(te)>.02||oi()||Zt.some(x=>x.c.visible);function Ii(x){if(K=0,!ot)return;let u=x-wt;if(u<(ci()?14:31)){K=requestAnimationFrame(Ii);return}if(wt=x,Be=u>42&&u<400?Be+1:Math.max(0,Be-2),Be>20)if(Be=0,N.k)Se>1.25&&(Se=1.25,a.shadow.mapSize.set(512,512),a.shadow.map?.dispose(),a.shadow.map=null,Ci());else{N.k=.6;for(let v of B)v.lod(.6)}ms(Math.min(dt?.14:.05,u/1e3)),(!jt||ci())&&(K=requestAnimationFrame(Ii))}function gn(){ot&&!K&&(K=requestAnimationFrame(Ii))}i.style.touchAction="pan-y",i.addEventListener("pointerdown",x=>{ae={x:x.clientX,y:x.clientY,yaw:ne,t:performance.now(),m:0,px:x.clientX,pt:performance.now()},te=0,i.setPointerCapture(x.pointerId),gn()}),i.addEventListener("pointermove",x=>{if(!ae)return;let u=x.clientX-ae.x,v=performance.now();ae.m=Math.max(ae.m,en(u,x.clientY-ae.y)),ae.m>8&&(on=!0),ne=ae.yaw+u*.011;let b=(x.clientX-ae.px)*.011/Math.max(.008,(v-ae.pt)/1e3);te=oe(te,En(b,-14,14),.5),ae.px=x.clientX,ae.pt=v,gn()});let ks=x=>{if(!ae)return;let u=x.type==="pointerup"&&ae.m<8&&performance.now()-ae.t<450;(performance.now()-ae.pt>90||jt)&&(te=0),ae=null,u&&t.onTap?.(),gn()};i.addEventListener("pointerup",ks),i.addEventListener("pointercancel",ks),i.addEventListener("keydown",x=>{(x.key==="ArrowLeft"||x.key==="ArrowRight")&&(x.preventDefault(),on=!0,ne+=x.key==="ArrowLeft"?-.3:.3,gn()),(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),t.onTap?.())});let Vs=new ResizeObserver(()=>{Ci(),gn()});return Vs.observe(i),Ci(),{play:zs,party:Ri,show(x){ot=x,wt=performance.now(),x?gn():K&&(cancelAnimationFrame(K),K=0)},set(x){if(x.form!=null&&(kt.form=En(Math.round(x.form),0,5)),x.fat!=null&&(kt.fat=En(x.fat,0,1)),x.m!=null&&(kt.m=x.m),x.act!==void 0&&(kt.act=rt[x.act]?x.act:null),x.full!=null&&(kt.full=En(x.full,0,1)),x.still!=null&&(jt=x.still),x.now&&(dt=null,ai()),x.acc){let u=!1;for(let v in St){let b=x.acc.includes(v)?1:0;St[v]!==b&&(St[v]=b,u=!0)}u&&lt()}x.part!=null&&mt.forEach((u,v)=>{u.material=v<Math.round(x.part*60)?ge:Lt}),gn()},info:()=>({...e.info.render}),frame(x={}){return x.yaw!=null&&(ne=x.yaw),x.t!=null&&(F=x.t),x.move&&(dt={k:x.move,t:x.at,d:mn[x.move]}),ms(1e-4),yt.form},dispose(){ot=!1,Vs.disconnect(),e.dispose()}}}export{E0 as createAvatar};
