/* CalBuddy avatar. Source: src/avatar.src.js. Includes three.js r170, MIT License, see src/THREE-LICENSE.txt */
var ou=0,wl=1,au=2;var Ph=1,el=2,Ii=3,Ji=0,Bn=1,Tn=2,Zi=0,Xs=1,El=2,Tl=3,Al=4,cu=5,ls=100,lu=101,hu=102,uu=103,fu=104,du=200,pu=201,mu=202,gu=203,Da=204,Ua=205,xu=206,_u=207,vu=208,yu=209,Mu=210,bu=211,Su=212,wu=213,Eu=214,Na=0,Fa=1,Oa=2,$s=3,Ba=4,za=5,ka=6,Va=7,Lh=0,Tu=1,Au=2,$i=0,Cu=1,Ru=2,Iu=3,nl=4,Pu=5,Lu=6,Du=7;var Dh=300,Js=301,Ks=302,Ha=303,Ga=304,Bo=306,Wa=1e3,fs=1001,Xa=1002,ui=1003,Uu=1004;var Nr=1005;var xi=1006,Qo=1007;var ds=1008;var fi=1009,Uh=1010,Nh=1011,Mr=1012,il=1013,ps=1014,Li=1015,ws=1016,sl=1017,rl=1018,Qs=1020,Fh=35902,Oh=1021,Bh=1022,hi=1023,zh=1024,kh=1025,qs=1026,js=1027,Vh=1028,ol=1029,Hh=1030,al=1031;var cl=1033,oo=33776,ao=33777,co=33778,lo=33779,qa=35840,Ya=35841,Za=35842,$a=35843,Ja=36196,Ka=37492,Qa=37496,ja=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,cc=37817,lc=37818,hc=37819,uc=37820,fc=37821,ho=36492,dc=36494,pc=36495,Gh=36283,mc=36284,gc=36285,xc=36286;var uo=2300,_c=2301,jo=2302,Cl=2400,Rl=2401,Il=2402;var Nu=3200,Fu=3201;var Wh=0,Ou=1,Yi="",Wn="srgb",ir="srgb-linear",zo="linear",sn="srgb";var Rs=7680;var Pl=519,Bu=512,zu=513,ku=514,Xh=515,Vu=516,Hu=517,Gu=518,Wu=519,Ll=35044;var Dl="300 es",Di=2e3,fo=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ta=Math.PI/180,vc=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function En(i,t,e){return Math.max(t,Math.min(e,i))}function Xu(i,t){return(i%t+t)%t}function ea(i,t,e){return(1-e)*i+e*t}function lr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class i{constructor(t,e,n,s,r,o,c,h,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,h,u)}set(t,e,n,s,r,o,c,h,u){let a=this.elements;return a[0]=t,a[1]=s,a[2]=c,a[3]=e,a[4]=r,a[5]=h,a[6]=n,a[7]=o,a[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[3],h=n[6],u=n[1],a=n[4],m=n[7],g=n[2],f=n[5],d=n[8],_=s[0],x=s[3],p=s[6],U=s[1],I=s[4],C=s[7],J=s[2],z=s[5],V=s[8];return r[0]=o*_+c*U+h*J,r[3]=o*x+c*I+h*z,r[6]=o*p+c*C+h*V,r[1]=u*_+a*U+m*J,r[4]=u*x+a*I+m*z,r[7]=u*p+a*C+m*V,r[2]=g*_+f*U+d*J,r[5]=g*x+f*I+d*z,r[8]=g*p+f*C+d*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],a=t[8];return e*o*a-e*c*u-n*r*a+n*c*h+s*r*u-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],a=t[8],m=a*o-c*u,g=c*h-a*r,f=u*r-o*h,d=e*m+n*g+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=m*_,t[1]=(s*u-a*n)*_,t[2]=(c*n-s*o)*_,t[3]=g*_,t[4]=(a*e-s*h)*_,t[5]=(s*r-c*e)*_,t[6]=f*_,t[7]=(n*h-u*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,c){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*c)+o+t,-s*u,s*h,-s*(-u*o+h*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},na=new Ue;function qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){let i=po("canvas");return i.style.display="block",i}var Ul={};function mr(i){i in Ul||(Ul[i]=!0,console.warn(i))}function Yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $u(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ye={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===sn&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===sn&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?zo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nl=[.64,.33,.3,.6,.15,.06],Fl=[.2126,.7152,.0722],Ol=[.3127,.329],Bl=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[ir]:{primaries:Nl,whitePoint:Ol,transfer:zo,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:Fl,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:Nl,whitePoint:Ol,transfer:sn,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:Fl,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}});var Is,yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=po("canvas")),Is.width=t.width,Is.height=t.height;let n=Is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ju=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(ia(s[o].image)):r.push(ia(s[o]))}else r=ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ku=0,ii=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fs,s=fs,r=xi,o=ds,c=hi,h=fi,u=i.DEFAULT_ANISOTROPY,a=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=sr(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Dh;ii.DEFAULT_ANISOTROPY=1;var rn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],a=h[4],m=h[8],g=h[1],f=h[5],d=h[9],_=h[2],x=h[6],p=h[10];if(Math.abs(a-g)<.01&&Math.abs(m-_)<.01&&Math.abs(d-x)<.01){if(Math.abs(a+g)<.1&&Math.abs(m+_)<.1&&Math.abs(d+x)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(u+1)/2,C=(f+1)/2,J=(p+1)/2,z=(a+g)/4,V=(m+_)/4,X=(d+x)/4;return I>C&&I>J?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=z/n,r=V/n):C>J?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=z/s,r=X/s):J<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(J),n=V/r,s=X/r),this.set(n,s,r,e),this}let U=Math.sqrt((x-d)*(x-d)+(m-_)*(m-_)+(g-a)*(g-a));return Math.abs(U)<.001&&(U=1),this.x=(x-d)/U,this.y=(m-_)/U,this.z=(g-a)/U,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ii(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},go=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,c){let h=n[s+0],u=n[s+1],a=n[s+2],m=n[s+3],g=r[o+0],f=r[o+1],d=r[o+2],_=r[o+3];if(c===0){t[e+0]=h,t[e+1]=u,t[e+2]=a,t[e+3]=m;return}if(c===1){t[e+0]=g,t[e+1]=f,t[e+2]=d,t[e+3]=_;return}if(m!==_||h!==g||u!==f||a!==d){let x=1-c,p=h*g+u*f+a*d+m*_,U=p>=0?1:-1,I=1-p*p;if(I>Number.EPSILON){let J=Math.sqrt(I),z=Math.atan2(J,p*U);x=Math.sin(x*z)/J,c=Math.sin(c*z)/J}let C=c*U;if(h=h*x+g*C,u=u*x+f*C,a=a*x+d*C,m=m*x+_*C,x===1-c){let J=1/Math.sqrt(h*h+u*u+a*a+m*m);h*=J,u*=J,a*=J,m*=J}}t[e]=h,t[e+1]=u,t[e+2]=a,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let c=n[s],h=n[s+1],u=n[s+2],a=n[s+3],m=r[o],g=r[o+1],f=r[o+2],d=r[o+3];return t[e]=c*d+a*m+h*f-u*g,t[e+1]=h*d+a*g+u*m-c*f,t[e+2]=u*d+a*f+c*g-h*m,t[e+3]=a*d-c*m-h*g-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,h=Math.sin,u=c(n/2),a=c(s/2),m=c(r/2),g=h(n/2),f=h(s/2),d=h(r/2);switch(o){case"XYZ":this._x=g*a*m+u*f*d,this._y=u*f*m-g*a*d,this._z=u*a*d+g*f*m,this._w=u*a*m-g*f*d;break;case"YXZ":this._x=g*a*m+u*f*d,this._y=u*f*m-g*a*d,this._z=u*a*d-g*f*m,this._w=u*a*m+g*f*d;break;case"ZXY":this._x=g*a*m-u*f*d,this._y=u*f*m+g*a*d,this._z=u*a*d+g*f*m,this._w=u*a*m-g*f*d;break;case"ZYX":this._x=g*a*m-u*f*d,this._y=u*f*m+g*a*d,this._z=u*a*d-g*f*m,this._w=u*a*m+g*f*d;break;case"YZX":this._x=g*a*m+u*f*d,this._y=u*f*m+g*a*d,this._z=u*a*d-g*f*m,this._w=u*a*m-g*f*d;break;case"XZY":this._x=g*a*m-u*f*d,this._y=u*f*m-g*a*d,this._z=u*a*d+g*f*m,this._w=u*a*m+g*f*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],c=e[5],h=e[9],u=e[2],a=e[6],m=e[10],g=n+c+m;if(g>0){let f=.5/Math.sqrt(g+1);this._w=.25/f,this._x=(a-h)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(n>c&&n>m){let f=2*Math.sqrt(1+n-c-m);this._w=(a-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(c>m){let f=2*Math.sqrt(1+c-n-m);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+a)/f}else{let f=2*Math.sqrt(1+m-n-c);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(h+a)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=e._x,h=e._y,u=e._z,a=e._w;return this._x=n*a+o*c+s*u-r*h,this._y=s*a+o*h+r*c-n*u,this._z=r*a+o*u+n*h-s*c,this._w=o*a-n*c-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,c=o*t._w+n*t._x+s*t._y+r*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-c*c;if(h<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let u=Math.sqrt(h),a=Math.atan2(u,c),m=Math.sin((1-e)*a)/u,g=Math.sin(e*a)/u;return this._w=o*m+this._w*g,this._x=n*m+this._x*g,this._y=s*m+this._y*g,this._z=r*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,c=t.z,h=t.w,u=2*(o*s-c*n),a=2*(c*e-r*s),m=2*(r*n-o*e);return this.x=e+h*u+o*m-c*a,this.y=n+h*a+c*u-r*m,this.z=s+h*m+r*a-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,c=e.y,h=e.z;return this.x=s*h-r*c,this.y=r*o-n*h,this.z=n*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sa=new G,kl=new Qi,ms=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),Or.subVectors(this.max,hr),Ps.subVectors(t.a,hr),Ls.subVectors(t.b,hr),Ds.subVectors(t.c,hr),Vi.subVectors(Ls,Ps),Hi.subVectors(Ds,Ls),ns.subVectors(Ps,Ds);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-ns.z,ns.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,ns.z,0,-ns.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-ns.y,ns.x,0];return!ra(e,Ps,Ls,Ds,Or)||(e=[1,0,0,0,1,0,0,0,1],!ra(e,Ps,Ls,Ds,Or))?!1:(Br.crossVectors(Vi,Hi),e=[Br.x,Br.y,Br.z],ra(e,Ps,Ls,Ds,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ei=[new G,new G,new G,new G,new G,new G,new G,new G],ai=new G,Fr=new ms,Ps=new G,Ls=new G,Ds=new G,Vi=new G,Hi=new G,ns=new G,hr=new G,Or=new G,Br=new G,is=new G;function ra(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let c=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),h=t.dot(is),u=e.dot(is),a=n.dot(is);if(Math.max(-Math.max(h,u,a),Math.min(h,u,a))>c)return!1}return!0}var Qu=new ms,ur=new G,oa=new G,br=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(oa)),this.expandByPoint(ur.copy(t.center).sub(oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new G,aa=new G,zr=new G,Gi=new G,ca=new G,kr=new G,la=new G,Sc=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){aa.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(aa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zr),c=Gi.dot(this.direction),h=-Gi.dot(zr),u=Gi.lengthSq(),a=Math.abs(1-o*o),m,g,f,d;if(a>0)if(m=o*h-c,g=o*c-h,d=r*a,m>=0)if(g>=-d)if(g<=d){let _=1/a;m*=_,g*=_,f=m*(m+o*g+2*c)+g*(o*m+g+2*h)+u}else g=r,m=Math.max(0,-(o*g+c)),f=-m*m+g*(g+2*h)+u;else g=-r,m=Math.max(0,-(o*g+c)),f=-m*m+g*(g+2*h)+u;else g<=-d?(m=Math.max(0,-(-o*r+c)),g=m>0?-r:Math.min(Math.max(-r,-h),r),f=-m*m+g*(g+2*h)+u):g<=d?(m=0,g=Math.min(Math.max(-r,-h),r),f=g*(g+2*h)+u):(m=Math.max(0,-(o*r+c)),g=m>0?r:Math.min(Math.max(-r,-h),r),f=-m*m+g*(g+2*h)+u);else g=o>0?-r:r,m=Math.max(0,-(o*g+c)),f=-m*m+g*(g+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(aa).addScaledVector(zr,g),f}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,h=n+o;return h<0?null:c<0?this.at(h,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,c,h,u=1/this.direction.x,a=1/this.direction.y,m=1/this.direction.z,g=this.origin;return u>=0?(n=(t.min.x-g.x)*u,s=(t.max.x-g.x)*u):(n=(t.max.x-g.x)*u,s=(t.min.x-g.x)*u),a>=0?(r=(t.min.y-g.y)*a,o=(t.max.y-g.y)*a):(r=(t.max.y-g.y)*a,o=(t.min.y-g.y)*a),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(c=(t.min.z-g.z)*m,h=(t.max.z-g.z)*m):(c=(t.max.z-g.z)*m,h=(t.min.z-g.z)*m),n>h||c>s)||((c>n||n!==n)&&(n=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){ca.subVectors(e,t),kr.subVectors(n,t),la.crossVectors(ca,kr);let o=this.direction.dot(la),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let h=c*this.direction.dot(kr.crossVectors(Gi,kr));if(h<0)return null;let u=c*this.direction.dot(ca.cross(Gi));if(u<0||h+u>o)return null;let a=-c*Gi.dot(la);return a<0?null:this.at(a/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class i{constructor(t,e,n,s,r,o,c,h,u,a,m,g,f,d,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,h,u,a,m,g,f,d,_,x)}set(t,e,n,s,r,o,c,h,u,a,m,g,f,d,_,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=c,p[13]=h,p[2]=u,p[6]=a,p[10]=m,p[14]=g,p[3]=f,p[7]=d,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s),a=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let g=o*a,f=o*m,d=c*a,_=c*m;e[0]=h*a,e[4]=-h*m,e[8]=u,e[1]=f+d*u,e[5]=g-_*u,e[9]=-c*h,e[2]=_-g*u,e[6]=d+f*u,e[10]=o*h}else if(t.order==="YXZ"){let g=h*a,f=h*m,d=u*a,_=u*m;e[0]=g+_*c,e[4]=d*c-f,e[8]=o*u,e[1]=o*m,e[5]=o*a,e[9]=-c,e[2]=f*c-d,e[6]=_+g*c,e[10]=o*h}else if(t.order==="ZXY"){let g=h*a,f=h*m,d=u*a,_=u*m;e[0]=g-_*c,e[4]=-o*m,e[8]=d+f*c,e[1]=f+d*c,e[5]=o*a,e[9]=_-g*c,e[2]=-o*u,e[6]=c,e[10]=o*h}else if(t.order==="ZYX"){let g=o*a,f=o*m,d=c*a,_=c*m;e[0]=h*a,e[4]=d*u-f,e[8]=g*u+_,e[1]=h*m,e[5]=_*u+g,e[9]=f*u-d,e[2]=-u,e[6]=c*h,e[10]=o*h}else if(t.order==="YZX"){let g=o*h,f=o*u,d=c*h,_=c*u;e[0]=h*a,e[4]=_-g*m,e[8]=d*m+f,e[1]=m,e[5]=o*a,e[9]=-c*a,e[2]=-u*a,e[6]=f*m+d,e[10]=g-_*m}else if(t.order==="XZY"){let g=o*h,f=o*u,d=c*h,_=c*u;e[0]=h*a,e[4]=-m,e[8]=u*a,e[1]=g*m+_,e[5]=o*a,e[9]=f*m-d,e[2]=d*m-f,e[6]=c*a,e[10]=_*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ju,t,tf)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Wi.crossVectors(n,Kn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Wi.crossVectors(n,Kn)),Wi.normalize(),Vr.crossVectors(Kn,Wi),s[0]=Wi.x,s[4]=Vr.x,s[8]=Kn.x,s[1]=Wi.y,s[5]=Vr.y,s[9]=Kn.y,s[2]=Wi.z,s[6]=Vr.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[4],h=n[8],u=n[12],a=n[1],m=n[5],g=n[9],f=n[13],d=n[2],_=n[6],x=n[10],p=n[14],U=n[3],I=n[7],C=n[11],J=n[15],z=s[0],V=s[4],X=s[8],A=s[12],w=s[1],N=s[5],tt=s[9],j=s[13],ot=s[2],lt=s[6],nt=s[10],xt=s[14],st=s[3],Dt=s[7],Ht=s[11],Qt=s[15];return r[0]=o*z+c*w+h*ot+u*st,r[4]=o*V+c*N+h*lt+u*Dt,r[8]=o*X+c*tt+h*nt+u*Ht,r[12]=o*A+c*j+h*xt+u*Qt,r[1]=a*z+m*w+g*ot+f*st,r[5]=a*V+m*N+g*lt+f*Dt,r[9]=a*X+m*tt+g*nt+f*Ht,r[13]=a*A+m*j+g*xt+f*Qt,r[2]=d*z+_*w+x*ot+p*st,r[6]=d*V+_*N+x*lt+p*Dt,r[10]=d*X+_*tt+x*nt+p*Ht,r[14]=d*A+_*j+x*xt+p*Qt,r[3]=U*z+I*w+C*ot+J*st,r[7]=U*V+I*N+C*lt+J*Dt,r[11]=U*X+I*tt+C*nt+J*Ht,r[15]=U*A+I*j+C*xt+J*Qt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],c=t[5],h=t[9],u=t[13],a=t[2],m=t[6],g=t[10],f=t[14],d=t[3],_=t[7],x=t[11],p=t[15];return d*(+r*h*m-s*u*m-r*c*g+n*u*g+s*c*f-n*h*f)+_*(+e*h*f-e*u*g+r*o*g-s*o*f+s*u*a-r*h*a)+x*(+e*u*m-e*c*f-r*o*m+n*o*f+r*c*a-n*u*a)+p*(-s*c*a-e*h*m+e*c*g+s*o*m-n*o*g+n*h*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],a=t[8],m=t[9],g=t[10],f=t[11],d=t[12],_=t[13],x=t[14],p=t[15],U=m*x*u-_*g*u+_*h*f-c*x*f-m*h*p+c*g*p,I=d*g*u-a*x*u-d*h*f+o*x*f+a*h*p-o*g*p,C=a*_*u-d*m*u+d*c*f-o*_*f-a*c*p+o*m*p,J=d*m*h-a*_*h-d*c*g+o*_*g+a*c*x-o*m*x,z=e*U+n*I+s*C+r*J;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=U*V,t[1]=(_*g*r-m*x*r-_*s*f+n*x*f+m*s*p-n*g*p)*V,t[2]=(c*x*r-_*h*r+_*s*u-n*x*u-c*s*p+n*h*p)*V,t[3]=(m*h*r-c*g*r-m*s*u+n*g*u+c*s*f-n*h*f)*V,t[4]=I*V,t[5]=(a*x*r-d*g*r+d*s*f-e*x*f-a*s*p+e*g*p)*V,t[6]=(d*h*r-o*x*r-d*s*u+e*x*u+o*s*p-e*h*p)*V,t[7]=(o*g*r-a*h*r+a*s*u-e*g*u-o*s*f+e*h*f)*V,t[8]=C*V,t[9]=(d*m*r-a*_*r-d*n*f+e*_*f+a*n*p-e*m*p)*V,t[10]=(o*_*r-d*c*r+d*n*u-e*_*u-o*n*p+e*c*p)*V,t[11]=(a*c*r-o*m*r-a*n*u+e*m*u+o*n*f-e*c*f)*V,t[12]=J*V,t[13]=(a*_*s-d*m*s+d*n*g-e*_*g-a*n*x+e*m*x)*V,t[14]=(d*c*s-o*_*s-d*n*h+e*_*h+o*n*x-e*c*x)*V,t[15]=(o*m*s-a*c*s+a*n*h-e*m*h-o*n*g+e*c*g)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,c=t.y,h=t.z,u=r*o,a=r*c;return this.set(u*o+n,u*c-s*h,u*h+s*c,0,u*c+s*h,a*c+n,a*h-s*o,0,u*h-s*c,a*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,c=e._z,h=e._w,u=r+r,a=o+o,m=c+c,g=r*u,f=r*a,d=r*m,_=o*a,x=o*m,p=c*m,U=h*u,I=h*a,C=h*m,J=n.x,z=n.y,V=n.z;return s[0]=(1-(_+p))*J,s[1]=(f+C)*J,s[2]=(d-I)*J,s[3]=0,s[4]=(f-C)*z,s[5]=(1-(g+p))*z,s[6]=(x+U)*z,s[7]=0,s[8]=(d+I)*V,s[9]=(x-U)*V,s[10]=(1-(g+_))*V,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),c=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);let u=1/r,a=1/o,m=1/c;return ci.elements[0]*=u,ci.elements[1]*=u,ci.elements[2]*=u,ci.elements[4]*=a,ci.elements[5]*=a,ci.elements[6]*=a,ci.elements[8]*=m,ci.elements[9]*=m,ci.elements[10]*=m,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,o,c=Di){let h=this.elements,u=2*r/(e-t),a=2*r/(n-s),m=(e+t)/(e-t),g=(n+s)/(n-s),f,d;if(c===Di)f=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(c===fo)f=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=a,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=d,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,c=Di){let h=this.elements,u=1/(e-t),a=1/(n-s),m=1/(o-r),g=(e+t)*u,f=(n+s)*a,d,_;if(c===Di)d=(o+r)*m,_=-2*m;else if(c===fo)d=r*m,_=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-g,h[1]=0,h[5]=2*a,h[9]=0,h[13]=-f,h[2]=0,h[6]=0,h[10]=_,h[14]=-d,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new G,ci=new on,ju=new G(0,0,0),tf=new G(1,1,1),Wi=new G,Vr=new G,Kn=new G,Vl=new on,Hl=new Qi,_i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],h=s[1],u=s[5],a=s[9],m=s[2],g=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,u),this._z=0);break;case"YXZ":this._x=Math.asin(-En(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-En(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-a,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-a,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ef=0,Gl=new G,Ns=new Qi,Ai=new on,Hr=new G,fr=new G,nf=new G,sf=new Qi,Wl=new G(1,0,0),Xl=new G(0,1,0),ql=new G(0,0,1),Yl={type:"added"},rf={type:"removed"},Fs={type:"childadded",child:null},ha={type:"childremoved",child:null},Vn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new _i,n=new Qi,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new Ue}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(fr,Hr,this.up):Ai.lookAt(Hr,fr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,a=h.length;u<a;u++){let m=h[u];r(t.shapes,m)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(r(t.materials,this.material[h]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(r(t.animations,h))}}if(e){let c=o(t.geometries),h=o(t.materials),u=o(t.textures),a=o(t.images),m=o(t.shapes),g=o(t.skeletons),f=o(t.animations),d=o(t.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),a.length>0&&(n.images=a),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(c){let h=[];for(let u in c){let a=c[u];delete a.metadata,h.push(a)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Vn.DEFAULT_UP=new G(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new G,Ci=new G,ua=new G,Ri=new G,Os=new G,Bs=new G,Zl=new G,fa=new G,da=new G,pa=new G,ma=new rn,ga=new rn,xa=new rn,hs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ci.subVectors(n,e),ua.subVectors(t,e);let o=li.dot(li),c=li.dot(Ci),h=li.dot(ua),u=Ci.dot(Ci),a=Ci.dot(ua),m=o*u-c*c;if(m===0)return r.set(0,0,0),null;let g=1/m,f=(u*h-c*a)*g,d=(o*a-c*h)*g;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,c,h){return this.getBarycoord(t,e,n,s,Ri)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ri.x),h.addScaledVector(o,Ri.y),h.addScaledVector(c,Ri.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return ma.setScalar(0),ga.setScalar(0),xa.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,n),xa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ma,r.x),o.addScaledVector(ga,r.y),o.addScaledVector(xa,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ci.subVectors(t,e),li.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),li.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,c;Os.subVectors(s,n),Bs.subVectors(r,n),fa.subVectors(t,n);let h=Os.dot(fa),u=Bs.dot(fa);if(h<=0&&u<=0)return e.copy(n);da.subVectors(t,s);let a=Os.dot(da),m=Bs.dot(da);if(a>=0&&m<=a)return e.copy(s);let g=h*m-a*u;if(g<=0&&h>=0&&a<=0)return o=h/(h-a),e.copy(n).addScaledVector(Os,o);pa.subVectors(t,r);let f=Os.dot(pa),d=Bs.dot(pa);if(d>=0&&f<=d)return e.copy(r);let _=f*u-h*d;if(_<=0&&u>=0&&d<=0)return c=u/(u-d),e.copy(n).addScaledVector(Bs,c);let x=a*d-f*m;if(x<=0&&m-a>=0&&f-d>=0)return Zl.subVectors(r,s),c=(m-a)/(m-a+(f-d)),e.copy(s).addScaledVector(Zl,c);let p=1/(x+_+g);return o=_*p,c=g*p,e.copy(n).addScaledVector(Os,o).addScaledVector(Bs,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function _a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=Xu(t,1),e=En(e,0,1),n=En(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_a(o,r,t+1/3),this.g=_a(o,r,t),this.b=_a(o,r,t-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){let n=Yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return Ye.fromWorkingColorSpace(Fn.copy(this),t),Math.round(En(Fn.r*255,0,255))*65536+Math.round(En(Fn.g*255,0,255))*256+Math.round(En(Fn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),c=Math.min(n,s,r),h,u,a=(c+o)/2;if(c===o)h=0,u=0;else{let m=o-c;switch(u=a<=.5?m/(o+c):m/(2-o-c),o){case n:h=(s-r)/m+(s<r?6:0);break;case s:h=(r-n)/m+2;break;case r:h=(n-s)/m+4;break}h/=6}return t.h=h,t.s=u,t.l=a,t}getRGB(t,e=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Wn){Ye.fromWorkingColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Gr);let n=ea(Xi.h,Gr.h,e),s=ea(Xi.s,Gr.s,e),r=ea(Xi.l,Gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Le;Le.NAMES=Yh;var of=0,gs=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=sr(),this.name="",this.blending=Xs,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let h=r[c];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xn=class extends gs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _n=new G,Wr=new Ot,vn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}};var _o=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vo=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},af=0,ni=new on,va=new Vn,zs=new G,Qn=new ms,dr=new ms,wn=new G,Ln=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?vo:_o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return va.lookAt(t),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new an(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];dr.setFromBufferAttribute(c),this.morphTargetsRelative?(wn.addVectors(Qn.min,dr.min),Qn.expandByPoint(wn),wn.addVectors(Qn.max,dr.max),Qn.expandByPoint(wn)):(Qn.expandByPoint(dr.min),Qn.expandByPoint(dr.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],h=this.morphTargetsRelative;for(let u=0,a=c.count;u<a;u++)wn.fromBufferAttribute(c,u),h&&(zs.fromBufferAttribute(t,u),wn.add(zs)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],h=[];for(let X=0;X<n.count;X++)c[X]=new G,h[X]=new G;let u=new G,a=new G,m=new G,g=new Ot,f=new Ot,d=new Ot,_=new G,x=new G;function p(X,A,w){u.fromBufferAttribute(n,X),a.fromBufferAttribute(n,A),m.fromBufferAttribute(n,w),g.fromBufferAttribute(r,X),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),a.sub(u),m.sub(u),f.sub(g),d.sub(g);let N=1/(f.x*d.y-d.x*f.y);isFinite(N)&&(_.copy(a).multiplyScalar(d.y).addScaledVector(m,-f.y).multiplyScalar(N),x.copy(m).multiplyScalar(f.x).addScaledVector(a,-d.x).multiplyScalar(N),c[X].add(_),c[A].add(_),c[w].add(_),h[X].add(x),h[A].add(x),h[w].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let X=0,A=U.length;X<A;++X){let w=U[X],N=w.start,tt=w.count;for(let j=N,ot=N+tt;j<ot;j+=3)p(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let I=new G,C=new G,J=new G,z=new G;function V(X){J.fromBufferAttribute(s,X),z.copy(J);let A=c[X];I.copy(A),I.sub(J.multiplyScalar(J.dot(A))).normalize(),C.crossVectors(z,A);let N=C.dot(h[X])<0?-1:1;o.setXYZW(X,I.x,I.y,I.z,N)}for(let X=0,A=U.length;X<A;++X){let w=U[X],N=w.start,tt=w.count;for(let j=N,ot=N+tt;j<ot;j+=3)V(t.getX(j+0)),V(t.getX(j+1)),V(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,f=n.count;g<f;g++)n.setXYZ(g,0,0,0);let s=new G,r=new G,o=new G,c=new G,h=new G,u=new G,a=new G,m=new G;if(t)for(let g=0,f=t.count;g<f;g+=3){let d=t.getX(g+0),_=t.getX(g+1),x=t.getX(g+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),a.subVectors(o,r),m.subVectors(s,r),a.cross(m),c.fromBufferAttribute(n,d),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),c.add(a),h.add(a),u.add(a),n.setXYZ(d,c.x,c.y,c.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let g=0,f=e.count;g<f;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),a.subVectors(o,r),m.subVectors(s,r),a.cross(m),n.setXYZ(g+0,a.x,a.y,a.z),n.setXYZ(g+1,a.x,a.y,a.z),n.setXYZ(g+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(c,h){let u=c.array,a=c.itemSize,m=c.normalized,g=new u.constructor(h.length*a),f=0,d=0;for(let _=0,x=h.length;_<x;_++){c.isInterleavedBufferAttribute?f=h[_]*c.data.stride+c.offset:f=h[_]*a;for(let p=0;p<a;p++)g[d++]=u[f++]}return new vn(g,a,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let h=s[c],u=t(h,n);e.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let h=[],u=r[c];for(let a=0,m=u.length;a<m;a++){let g=u[a],f=t(g,n);h.push(f)}e.morphAttributes[c]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],a=[];for(let m=0,g=u.length;m<g;m++){let f=u[m];a.push(f.toJSON(t.data))}a.length>0&&(s[h]=a,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let a=s[u];this.setAttribute(u,a.clone(e))}let r=t.morphAttributes;for(let u in r){let a=[],m=r[u];for(let g=0,f=m.length;g<f;g++)a.push(m[g].clone(e));this.morphAttributes[u]=a}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,a=o.length;u<a;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$l=new on,ss=new Sc,Xr=new br,Jl=new G,qr=new G,Yr=new G,Zr=new G,ya=new G,$r=new G,Kl=new G,Jr=new G,Rt=class extends Vn{constructor(t=new Ln,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){$r.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let a=c[h],m=r[h];a!==0&&(ya.fromBufferAttribute(m,t),o?$r.addScaledVector(ya,a):$r.addScaledVector(ya.sub(e),a))}e.add($r)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Xr.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Xr,Jl)===null||ss.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&($l.copy(r).invert(),ss.copy(t.ray).applyMatrix4($l),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,c=r.index,h=r.attributes.position,u=r.attributes.uv,a=r.attributes.uv1,m=r.attributes.normal,g=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(o))for(let d=0,_=g.length;d<_;d++){let x=g[d],p=o[x.materialIndex],U=Math.max(x.start,f.start),I=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let C=U,J=I;C<J;C+=3){let z=c.getX(C),V=c.getX(C+1),X=c.getX(C+2);s=Kr(this,p,t,n,u,a,m,z,V,X),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let x=d,p=_;x<p;x+=3){let U=c.getX(x),I=c.getX(x+1),C=c.getX(x+2);s=Kr(this,o,t,n,u,a,m,U,I,C),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let d=0,_=g.length;d<_;d++){let x=g[d],p=o[x.materialIndex],U=Math.max(x.start,f.start),I=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let C=U,J=I;C<J;C+=3){let z=C,V=C+1,X=C+2;s=Kr(this,p,t,n,u,a,m,z,V,X),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),_=Math.min(h.count,f.start+f.count);for(let x=d,p=_;x<p;x+=3){let U=x,I=x+1,C=x+2;s=Kr(this,o,t,n,u,a,m,U,I,C),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function cf(i,t,e,n,s,r,o,c){let h;if(t.side===Bn?h=n.intersectTriangle(o,r,s,!0,c):h=n.intersectTriangle(s,r,o,t.side===Ji,c),h===null)return null;Jr.copy(c),Jr.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Jr);return u<e.near||u>e.far?null:{distance:u,point:Jr.clone(),object:i}}function Kr(i,t,e,n,s,r,o,c,h,u){i.getVertexPosition(c,qr),i.getVertexPosition(h,Yr),i.getVertexPosition(u,Zr);let a=cf(i,t,e,n,qr,Yr,Zr,Kl);if(a){let m=new G;hs.getBarycoord(Kl,qr,Yr,Zr,m),s&&(a.uv=hs.getInterpolatedAttribute(s,c,h,u,m,new Ot)),r&&(a.uv1=hs.getInterpolatedAttribute(r,c,h,u,m,new Ot)),o&&(a.normal=hs.getInterpolatedAttribute(o,c,h,u,m,new G),a.normal.dot(n.direction)>0&&a.normal.multiplyScalar(-1));let g={a:c,b:h,c:u,normal:new G,materialIndex:0};hs.getNormal(qr,Yr,Zr,g.normal),a.face=g,a.barycoord=m}return a}var jn=class i extends Ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],u=[],a=[],m=[],g=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new an(u,3)),this.setAttribute("normal",new an(a,3)),this.setAttribute("uv",new an(m,2));function d(_,x,p,U,I,C,J,z,V,X,A){let w=C/V,N=J/X,tt=C/2,j=J/2,ot=z/2,lt=V+1,nt=X+1,xt=0,st=0,Dt=new G;for(let Ht=0;Ht<nt;Ht++){let Qt=Ht*N-j;for(let Me=0;Me<lt;Me++){let We=Me*w-tt;Dt[_]=We*U,Dt[x]=Qt*I,Dt[p]=ot,u.push(Dt.x,Dt.y,Dt.z),Dt[_]=0,Dt[x]=0,Dt[p]=z>0?1:-1,a.push(Dt.x,Dt.y,Dt.z),m.push(Me/V),m.push(1-Ht/X),xt+=1}}for(let Ht=0;Ht<X;Ht++)for(let Qt=0;Qt<V;Qt++){let Me=g+Qt+lt*Ht,We=g+Qt+lt*(Ht+1),dt=g+(Qt+1)+lt*(Ht+1),Ct=g+(Qt+1)+lt*Ht;h.push(Me,We,Ct),h.push(We,dt,Ct),st+=6}c.addGroup(f,st,A),f+=st,g+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function lf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var hf={clone:tr,merge:kn},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends gs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yo=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new G,Ql=new Ot,jl=new Ot,On=class extends yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ql,jl),e.subVectors(jl,Ql)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,Vs=1,wc=class extends Vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(ks,Vs,t,e);s.layers=this.layers,this.add(s);let r=new On(ks,Vs,t,e);r.layers=this.layers,this.add(r);let o=new On(ks,Vs,t,e);o.layers=this.layers,this.add(o);let c=new On(ks,Vs,t,e);c.layers=this.layers,this.add(c);let h=new On(ks,Vs,t,e);h.layers=this.layers,this.add(h);let u=new On(ks,Vs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,c,h]=e;for(let u of e)this.remove(u);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,h,u,a]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,c),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,a),t.setRenderTarget(m,g,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Mo=class extends ii{constructor(t,e,n,s,r,o,c,h,u,a){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,n,s,r,o,c,h,u,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ec=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Zi});r.uniforms.tEquirect.value=e;let o=new Rt(s,r),c=e.minFilter;return e.minFilter===ds&&(e.minFilter=xi),new wc(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ma=new G,df=new G,pf=new Ue,Pi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ma.subVectors(n,e).cross(df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pf.getNormalMatrix(t),s=this.coplanarPoint(Ma).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new br,Qr=new G,Sr=class{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){let n=this.planes,s=t.elements,r=s[0],o=s[1],c=s[2],h=s[3],u=s[4],a=s[5],m=s[6],g=s[7],f=s[8],d=s[9],_=s[10],x=s[11],p=s[12],U=s[13],I=s[14],C=s[15];if(n[0].setComponents(h-r,g-u,x-f,C-p).normalize(),n[1].setComponents(h+r,g+u,x+f,C+p).normalize(),n[2].setComponents(h+o,g+a,x+d,C+U).normalize(),n[3].setComponents(h-o,g-a,x-d,C-U).normalize(),n[4].setComponents(h-c,g-m,x-_,C-I).normalize(),e===Di)n[5].setComponents(h+c,g+m,x+_,C+I).normalize();else if(e===fo)n[5].setComponents(c,m,_,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $h(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mf(i){let t=new WeakMap;function e(c,h){let u=c.array,a=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,a),c.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,h,u){let a=h.array,m=h.updateRanges;if(i.bindBuffer(u,c),m.length===0)i.bufferSubData(u,0,a);else{m.sort((f,d)=>f.start-d.start);let g=0;for(let f=1;f<m.length;f++){let d=m[g],_=m[f];_.start<=d.start+d.count+1?d.count=Math.max(d.count,_.start+_.count-d.start):(++g,m[g]=_)}m.length=g+1;for(let f=0,d=m.length;f<d;f++){let _=m[f];i.bufferSubData(u,_.start*a.BYTES_PER_ELEMENT,a,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let a=t.get(c);(!a||a.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:s,remove:r,update:o}}var bo=class i extends Ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(n),h=Math.floor(s),u=c+1,a=h+1,m=t/c,g=e/h,f=[],d=[],_=[],x=[];for(let p=0;p<a;p++){let U=p*g-o;for(let I=0;I<u;I++){let C=I*m-r;d.push(C,-U,0),_.push(0,0,1),x.push(I/c),x.push(1-p/h)}}for(let p=0;p<h;p++)for(let U=0;U<c;U++){let I=U+u*p,C=U+u*(p+1),J=U+1+u*(p+1),z=U+1+u*p;f.push(I,C,z),f.push(C,J,z)}this.setIndex(f),this.setAttribute("position",new an(d,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,id=`#ifdef USE_GRADIENTMAP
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
}`,sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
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
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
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
#endif`,pd=`struct PhysicalMaterial {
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
}`,md=`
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,bp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,wp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Up=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Fp=`#define NORMAL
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
}`,Op=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,zp=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Vp=`#define TOON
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
}`,Hp=`#define TOON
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
}`,Gp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:gf,alphahash_pars_fragment:xf,alphamap_fragment:_f,alphamap_pars_fragment:vf,alphatest_fragment:yf,alphatest_pars_fragment:Mf,aomap_fragment:bf,aomap_pars_fragment:Sf,batching_pars_vertex:wf,batching_vertex:Ef,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Cf,iridescence_fragment:Rf,bumpmap_pars_fragment:If,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:Nf,color_pars_fragment:Ff,color_pars_vertex:Of,color_vertex:Bf,common:zf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Gf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Zf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Jf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:cd,envmap_vertex:Qf,fog_vertex:jf,fog_pars_vertex:td,fog_fragment:ed,fog_pars_fragment:nd,gradientmap_pars_fragment:id,lightmap_pars_fragment:sd,lights_lambert_fragment:rd,lights_lambert_pars_fragment:od,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:hd,lights_phong_fragment:ud,lights_phong_pars_fragment:fd,lights_physical_fragment:dd,lights_physical_pars_fragment:pd,lights_fragment_begin:md,lights_fragment_maps:gd,lights_fragment_end:xd,logdepthbuf_fragment:_d,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Md,map_fragment:bd,map_pars_fragment:Sd,map_particle_fragment:wd,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:Ad,morphinstance_vertex:Cd,morphcolor_vertex:Rd,morphnormal_vertex:Id,morphtarget_pars_vertex:Pd,morphtarget_vertex:Ld,normal_fragment_begin:Dd,normal_fragment_maps:Ud,normal_pars_fragment:Nd,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:Vd,iridescence_pars_fragment:Hd,opaque_fragment:Gd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:Zd,roughnessmap_fragment:$d,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Qd,shadowmap_vertex:jd,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:op,tonemapping_fragment:ap,tonemapping_pars_fragment:cp,transmission_fragment:lp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:fp,uv_vertex:dp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:vp,cube_frag:yp,depth_vert:Mp,depth_frag:bp,distanceRGBA_vert:Sp,distanceRGBA_frag:wp,equirect_vert:Ep,equirect_frag:Tp,linedashed_vert:Ap,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Ip,meshlambert_vert:Pp,meshlambert_frag:Lp,meshmatcap_vert:Dp,meshmatcap_frag:Up,meshnormal_vert:Np,meshnormal_frag:Fp,meshphong_vert:Op,meshphong_frag:Bp,meshphysical_vert:zp,meshphysical_frag:kp,meshtoon_vert:Vp,meshtoon_frag:Hp,points_vert:Gp,points_frag:Wp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:Yp,sprite_frag:Zp},zt={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},gi={basic:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:kn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:kn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:kn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:kn([zt.points,zt.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:kn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:kn([zt.common,zt.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:kn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:kn([zt.sprite,zt.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:kn([zt.common,zt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:kn([zt.lights,zt.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};gi.physical={uniforms:kn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var jr={r:0,b:0,g:0},os=new _i,$p=new on;function Jp(i,t,e,n,s,r,o){let c=new Le(0),h=r===!0?0:1,u,a,m=null,g=0,f=null;function d(U){let I=U.isScene===!0?U.background:null;return I&&I.isTexture&&(I=(U.backgroundBlurriness>0?e:t).get(I)),I}function _(U){let I=!1,C=d(U);C===null?p(c,h):C&&C.isColor&&(p(C,1),I=!0);let J=i.xr.getEnvironmentBlendMode();J==="additive"?n.buffers.color.setClear(0,0,0,1,o):J==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(U,I){let C=d(I);C&&(C.isCubeTexture||C.mapping===Bo)?(a===void 0&&(a=new Rt(new jn(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:tr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(J,z,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(a)),os.copy(I.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),a.material.uniforms.envMap.value=C,a.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4($p.makeRotationFromEuler(os)),a.material.toneMapped=Ye.getTransfer(C.colorSpace)!==sn,(m!==C||g!==C.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,m=C,g=C.version,f=i.toneMapping),a.layers.enableAll(),U.unshift(a,a.geometry,a.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new Rt(new bo(2,2),new vi({name:"BackgroundMaterial",uniforms:tr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,u.material.toneMapped=Ye.getTransfer(C.colorSpace)!==sn,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(m!==C||g!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=C,g=C.version,f=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null))}function p(U,I){U.getRGB(jr,Zh(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,I,o)}return{getClearColor:function(){return c},setClearColor:function(U,I=1){c.set(U),h=I,p(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,p(c,h)},render:_,addToRenderList:x}}function Kp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function c(w,N,tt,j,ot){let lt=!1,nt=m(j,tt,N);r!==nt&&(r=nt,u(r.object)),lt=f(w,j,tt,ot),lt&&d(w,j,tt,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,C(w,N,tt,j),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function h(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function a(w){return i.deleteVertexArray(w)}function m(w,N,tt){let j=tt.wireframe===!0,ot=n[w.id];ot===void 0&&(ot={},n[w.id]=ot);let lt=ot[N.id];lt===void 0&&(lt={},ot[N.id]=lt);let nt=lt[j];return nt===void 0&&(nt=g(h()),lt[j]=nt),nt}function g(w){let N=[],tt=[],j=[];for(let ot=0;ot<e;ot++)N[ot]=0,tt[ot]=0,j[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:tt,attributeDivisors:j,object:w,attributes:{},index:null}}function f(w,N,tt,j){let ot=r.attributes,lt=N.attributes,nt=0,xt=tt.getAttributes();for(let st in xt)if(xt[st].location>=0){let Ht=ot[st],Qt=lt[st];if(Qt===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(Qt=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(Qt=w.instanceColor)),Ht===void 0||Ht.attribute!==Qt||Qt&&Ht.data!==Qt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==j}function d(w,N,tt,j){let ot={},lt=N.attributes,nt=0,xt=tt.getAttributes();for(let st in xt)if(xt[st].location>=0){let Ht=lt[st];Ht===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(Ht=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(Ht=w.instanceColor));let Qt={};Qt.attribute=Ht,Ht&&Ht.data&&(Qt.data=Ht.data),ot[st]=Qt,nt++}r.attributes=ot,r.attributesNum=nt,r.index=j}function _(){let w=r.newAttributes;for(let N=0,tt=w.length;N<tt;N++)w[N]=0}function x(w){p(w,0)}function p(w,N){let tt=r.newAttributes,j=r.enabledAttributes,ot=r.attributeDivisors;tt[w]=1,j[w]===0&&(i.enableVertexAttribArray(w),j[w]=1),ot[w]!==N&&(i.vertexAttribDivisor(w,N),ot[w]=N)}function U(){let w=r.newAttributes,N=r.enabledAttributes;for(let tt=0,j=N.length;tt<j;tt++)N[tt]!==w[tt]&&(i.disableVertexAttribArray(tt),N[tt]=0)}function I(w,N,tt,j,ot,lt,nt){nt===!0?i.vertexAttribIPointer(w,N,tt,ot,lt):i.vertexAttribPointer(w,N,tt,j,ot,lt)}function C(w,N,tt,j){_();let ot=j.attributes,lt=tt.getAttributes(),nt=N.defaultAttributeValues;for(let xt in lt){let st=lt[xt];if(st.location>=0){let Dt=ot[xt];if(Dt===void 0&&(xt==="instanceMatrix"&&w.instanceMatrix&&(Dt=w.instanceMatrix),xt==="instanceColor"&&w.instanceColor&&(Dt=w.instanceColor)),Dt!==void 0){let Ht=Dt.normalized,Qt=Dt.itemSize,Me=t.get(Dt);if(Me===void 0)continue;let We=Me.buffer,dt=Me.type,Ct=Me.bytesPerElement,Xt=dt===i.INT||dt===i.UNSIGNED_INT||Dt.gpuType===il;if(Dt.isInterleavedBufferAttribute){let Et=Dt.data,yt=Et.stride,ye=Dt.offset;if(Et.isInstancedInterleavedBuffer){for(let fe=0;fe<st.locationSize;fe++)p(st.location+fe,Et.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let fe=0;fe<st.locationSize;fe++)x(st.location+fe);i.bindBuffer(i.ARRAY_BUFFER,We);for(let fe=0;fe<st.locationSize;fe++)I(st.location+fe,Qt/st.locationSize,dt,Ht,yt*Ct,(ye+Qt/st.locationSize*fe)*Ct,Xt)}else{if(Dt.isInstancedBufferAttribute){for(let Et=0;Et<st.locationSize;Et++)p(st.location+Et,Dt.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let Et=0;Et<st.locationSize;Et++)x(st.location+Et);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Et=0;Et<st.locationSize;Et++)I(st.location+Et,Qt/st.locationSize,dt,Ht,Qt*Ct,Qt/st.locationSize*Et*Ct,Xt)}}else if(nt!==void 0){let Ht=nt[xt];if(Ht!==void 0)switch(Ht.length){case 2:i.vertexAttrib2fv(st.location,Ht);break;case 3:i.vertexAttrib3fv(st.location,Ht);break;case 4:i.vertexAttrib4fv(st.location,Ht);break;default:i.vertexAttrib1fv(st.location,Ht)}}}}U()}function J(){X();for(let w in n){let N=n[w];for(let tt in N){let j=N[tt];for(let ot in j)a(j[ot].object),delete j[ot];delete N[tt]}delete n[w]}}function z(w){if(n[w.id]===void 0)return;let N=n[w.id];for(let tt in N){let j=N[tt];for(let ot in j)a(j[ot].object),delete j[ot];delete N[tt]}delete n[w.id]}function V(w){for(let N in n){let tt=n[N];if(tt[w.id]===void 0)continue;let j=tt[w.id];for(let ot in j)a(j[ot].object),delete j[ot];delete tt[w.id]}}function X(){A(),o=!0,r!==s&&(r=s,u(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:X,resetDefaultState:A,dispose:J,releaseStatesOfGeometry:z,releaseStatesOfProgram:V,initAttributes:_,enableAttribute:x,disableUnusedAttributes:U}}function Qp(i,t,e){let n;function s(u){n=u}function r(u,a){i.drawArrays(n,u,a),e.update(a,n,1)}function o(u,a,m){m!==0&&(i.drawArraysInstanced(n,u,a,m),e.update(a,n,m))}function c(u,a,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,a,0,m);let f=0;for(let d=0;d<m;d++)f+=a[d];e.update(f,n,1)}function h(u,a,m,g){if(m===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<u.length;d++)o(u[d],a[d],g[d]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,a,0,g,0,m);let d=0;for(let _=0;_<m;_++)d+=a[_]*g[_];e.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let V=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(V){return!(V!==hi&&n.convert(V)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(V){let X=V===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(V!==fi&&n.convert(V)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==Li&&!X)}function h(V){if(V==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",a=h(u);a!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",a,"instead."),u=a);let m=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),U=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),J=d>0,z=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:g,maxTextures:f,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:U,maxVaryings:I,maxFragmentUniforms:C,vertexTextures:J,maxSamples:z}}function t0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pi,c=new Ue,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let f=m.length!==0||g||n!==0||s;return s=g,n=m.length,f},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,g){e=a(m,g,0)},this.setState=function(m,g,f){let d=m.clippingPlanes,_=m.clipIntersection,x=m.clipShadows,p=i.get(m);if(!s||d===null||d.length===0||r&&!x)r?a(null):u();else{let U=r?0:n,I=U*4,C=p.clippingState||null;h.value=C,C=a(d,g,I,f);for(let J=0;J!==I;++J)C[J]=e[J];p.clippingState=C,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=U}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function a(m,g,f,d){let _=m!==null?m.length:0,x=null;if(_!==0){if(x=h.value,d!==!0||x===null){let p=f+_*4,U=g.matrixWorldInverse;c.getNormalMatrix(U),(x===null||x.length<p)&&(x=new Float32Array(p));for(let I=0,C=f;I!==_;++I,C+=4)o.copy(m[I]).applyMatrix4(U,c),o.normal.toArray(x,C),x[C+3]=o.constant}h.value=x,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function e0(i){let t=new WeakMap;function e(o,c){return c===Ha?o.mapping=Js:c===Ga&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let c=o.mapping;if(c===Ha||c===Ga)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let u=new Ec(h.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var So=class extends yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,c=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,c-=a*this.view.offsetY,h=c-a*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,th=[.125,.215,.35,.446,.526,.582],us=20,ba=new So,eh=new Le,Sa=null,wa=0,Ea=0,Ta=!1,cs=(1+Math.sqrt(5))/2,Hs=1/cs,nh=[new G(-cs,Hs,0),new G(cs,Hs,0),new G(-Hs,0,cs),new G(Hs,0,cs),new G(0,cs,-Hs),new G(0,cs,Hs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sa=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sa,wa,Ea),this._renderer.xr.enabled=Ta,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sa=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:ws,format:hi,colorSpace:ir,depthBuffer:!1},s=ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(r)),this._blurMaterial=i0(r,t,e)}return s}_compileMaterial(t){let e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,s){let c=new On(90,1,e,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],a=this._renderer,m=a.autoClear,g=a.toneMapping;a.getClearColor(eh),a.toneMapping=$i,a.autoClear=!1;let f=new Xn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),d=new Rt(new jn,f),_=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,_=!0):(f.color.copy(eh),_=!0);for(let p=0;p<6;p++){let U=p%3;U===0?(c.up.set(0,h[p],0),c.lookAt(u[p],0,0)):U===1?(c.up.set(0,0,h[p]),c.lookAt(0,u[p],0)):(c.up.set(0,h[p],0),c.lookAt(0,0,u[p]));let I=this._cubeSize;to(s,U*I,p>2?I:0,I,I),a.setRenderTarget(s),_&&a.render(d,c),a.render(t,c)}d.geometry.dispose(),d.material.dispose(),a.toneMapping=g,a.autoClear=m,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=t;let h=this._cubeSize;to(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,ba)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=nh[(s-r-1)%nh.length];this._blur(t,r-1,r,o,c)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,c){let h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let a=3,m=new Rt(this._lodPlanes[s],u),g=u.uniforms,f=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),_=r/d,x=isFinite(r)?1+Math.floor(a*_):us;x>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${us}`);let p=[],U=0;for(let V=0;V<us;++V){let X=V/_,A=Math.exp(-X*X/2);p.push(A),V===0?U+=A:V<x&&(U+=2*A)}for(let V=0;V<p.length;V++)p[V]=p[V]/U;g.envMap.value=t.texture,g.samples.value=x,g.weights.value=p,g.latitudinal.value=o==="latitudinal",c&&(g.poleAxis.value=c);let{_lodMax:I}=this;g.dTheta.value=d,g.mipInt.value=I-n;let C=this._sizeLods[s],J=3*C*(s>I-Gs?s-I+Gs:0),z=4*(this._cubeSize-C);to(e,J,z,3*C,2*C),h.setRenderTarget(e),h.render(m,ba)}};function n0(i){let t=[],e=[],n=[],s=i,r=i-Gs+1+th.length;for(let o=0;o<r;o++){let c=Math.pow(2,s);e.push(c);let h=1/c;o>i-Gs?h=th[o-i+Gs-1]:o===0&&(h=0),n.push(h);let u=1/(c-2),a=-u,m=1+u,g=[a,a,m,a,m,m,a,a,m,m,a,m],f=6,d=6,_=3,x=2,p=1,U=new Float32Array(_*d*f),I=new Float32Array(x*d*f),C=new Float32Array(p*d*f);for(let z=0;z<f;z++){let V=z%3*2/3-1,X=z>2?0:-1,A=[V,X,0,V+2/3,X,0,V+2/3,X+1,0,V,X,0,V+2/3,X+1,0,V,X+1,0];U.set(A,_*d*z),I.set(g,x*d*z);let w=[z,z,z,z,z,z];C.set(w,p*d*z)}let J=new Ln;J.setAttribute("position",new vn(U,_)),J.setAttribute("uv",new vn(I,x)),J.setAttribute("faceIndex",new vn(C,p)),t.push(J),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ih(i,t,e){let n=new di(i,t,e);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function i0(i,t,e){let n=new Float32Array(us),s=new G(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ll(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function sh(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function rh(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}function s0(i){let t=new WeakMap,e=null;function n(c){if(c&&c.isTexture){let h=c.mapping,u=h===Ha||h===Ga,a=h===Js||h===Ks;if(u||a){let m=t.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return e===null&&(e=new er(i)),m=u?e.fromEquirectangular(c,m):e.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{let f=c.image;return u&&f&&f.height>0||a&&f&&s(f)?(e===null&&(e=new er(i)),m=u?e.fromEquirectangular(c):e.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",r),m.texture):null}}}return c}function s(c){let h=0,u=6;for(let a=0;a<u;a++)c[a]!==void 0&&h++;return h===u}function r(c){let h=c.target;h.removeEventListener("dispose",r);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function r0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,t,e,n){let s={},r=new WeakMap;function o(m){let g=m.target;g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);for(let d in g.morphAttributes){let _=g.morphAttributes[d];for(let x=0,p=_.length;x<p;x++)t.remove(_[x])}g.removeEventListener("dispose",o),delete s[g.id];let f=r.get(g);f&&(t.remove(f),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function h(m){let g=m.attributes;for(let d in g)t.update(g[d],i.ARRAY_BUFFER);let f=m.morphAttributes;for(let d in f){let _=f[d];for(let x=0,p=_.length;x<p;x++)t.update(_[x],i.ARRAY_BUFFER)}}function u(m){let g=[],f=m.index,d=m.attributes.position,_=0;if(f!==null){let U=f.array;_=f.version;for(let I=0,C=U.length;I<C;I+=3){let J=U[I+0],z=U[I+1],V=U[I+2];g.push(J,z,z,V,V,J)}}else if(d!==void 0){let U=d.array;_=d.version;for(let I=0,C=U.length/3-1;I<C;I+=3){let J=I+0,z=I+1,V=I+2;g.push(J,z,z,V,V,J)}}else return;let x=new(qh(g)?vo:_o)(g,1);x.version=_;let p=r.get(m);p&&t.remove(p),r.set(m,x)}function a(m){let g=r.get(m);if(g){let f=m.index;f!==null&&g.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:c,update:h,getWireframeAttribute:a}}function a0(i,t,e){let n;function s(g){n=g}let r,o;function c(g){r=g.type,o=g.bytesPerElement}function h(g,f){i.drawElements(n,f,r,g*o),e.update(f,n,1)}function u(g,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,g*o,d),e.update(f,n,d))}function a(g,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}function m(g,f,d,_){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<g.length;p++)u(g[p]/o,f[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,g,0,_,0,d);let p=0;for(let U=0;U<d;U++)p+=f[U]*_[U];e.update(p,n,1)}}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=a,this.renderMultiDrawInstances=m}function c0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,t,e){let n=new WeakMap,s=new rn;function r(o,c,h){let u=o.morphTargetInfluences,a=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=a!==void 0?a.length:0,g=n.get(c);if(g===void 0||g.count!==m){let A=function(){V.dispose(),n.delete(c),c.removeEventListener("dispose",A)};g!==void 0&&g.texture.dispose();let f=c.morphAttributes.position!==void 0,d=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],U=c.morphAttributes.color||[],I=0;f===!0&&(I=1),d===!0&&(I=2),_===!0&&(I=3);let C=c.attributes.position.count*I,J=1;C>t.maxTextureSize&&(J=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let z=new Float32Array(C*J*4*m),V=new go(z,C,J,m);V.type=Li,V.needsUpdate=!0;let X=I*4;for(let w=0;w<m;w++){let N=x[w],tt=p[w],j=U[w],ot=C*J*4*w;for(let lt=0;lt<N.count;lt++){let nt=lt*X;f===!0&&(s.fromBufferAttribute(N,lt),z[ot+nt+0]=s.x,z[ot+nt+1]=s.y,z[ot+nt+2]=s.z,z[ot+nt+3]=0),d===!0&&(s.fromBufferAttribute(tt,lt),z[ot+nt+4]=s.x,z[ot+nt+5]=s.y,z[ot+nt+6]=s.z,z[ot+nt+7]=0),_===!0&&(s.fromBufferAttribute(j,lt),z[ot+nt+8]=s.x,z[ot+nt+9]=s.y,z[ot+nt+10]=s.z,z[ot+nt+11]=j.itemSize===4?s.w:1)}}g={count:m,texture:V,size:new Ot(C,J)},n.set(c,g),c.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];let d=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",d),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function h0(i,t,e,n){let s=new WeakMap;function r(h){let u=n.render.frame,a=h.geometry,m=t.get(h,a);if(s.get(m)!==u&&(t.update(m),s.set(m,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let g=h.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return m}function o(){s=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var wo=class extends ii{constructor(t,e,n,s,r,o,c,h,u,a=qs){if(a!==qs&&a!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&a===qs&&(n=ps),n===void 0&&a===js&&(n=Qs),super(null,s,r,o,c,h,a,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:ui,this.minFilter=h!==void 0?h:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jh=new ii,oh=new wo(1,1),Kh=new go,Qh=new bc,jh=new Mo,ah=[],ch=[],lh=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,i[o].toArray(r,c)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=ch[t];e===void 0&&(e=new Int32Array(t),ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function m0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),bn(e,n)}}function g0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),bn(e,n)}}function x0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),bn(e,n)}}function _0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function b0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(oh.compareFunction=Xh,r=oh):r=Jh,e.setTexture2D(t||r,s)}function A0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function C0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jh,s)}function R0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kh,s)}function I0(i){switch(i){case 5126:return u0;case 35664:return f0;case 35665:return d0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return y0;case 35669:case 35673:return M0;case 5125:return b0;case 36294:return S0;case 36295:return w0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}function P0(i,t){i.uniform1fv(this.addr,t)}function L0(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function U0(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function N0(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F0(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O0(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function B0(i,t){i.uniform1iv(this.addr,t)}function z0(i,t){i.uniform2iv(this.addr,t)}function k0(i,t){i.uniform3iv(this.addr,t)}function V0(i,t){i.uniform4iv(this.addr,t)}function H0(i,t){i.uniform1uiv(this.addr,t)}function G0(i,t){i.uniform2uiv(this.addr,t)}function W0(i,t){i.uniform3uiv(this.addr,t)}function X0(i,t){i.uniform4uiv(this.addr,t)}function q0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jh,r[o])}function Y0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qh,r[o])}function Z0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jh,r[o])}function $0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kh,r[o])}function J0(i){switch(i){case 5126:return P0;case 35664:return L0;case 35665:return D0;case 35666:return U0;case 35674:return N0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return k0;case 35669:case 35673:return V0;case 5125:return H0;case 36294:return G0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return $0}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I0(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J0(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},Aa=/(\w+)(\])?(\[|\.)?/g;function fh(i,t){i.seq.push(t),i.map[t.id]=t}function K0(i,t,e){let n=i.name,s=n.length;for(Aa.lastIndex=0;;){let r=Aa.exec(n),o=Aa.lastIndex,c=r[1],h=r[2]==="]",u=r[3];if(h&&(c=c|0),u===void 0||u==="["&&o+2===s){fh(e,u===void 0?new Tc(c,i,t):new Ac(c,i,t));break}else{let m=e.map[c];m===void 0&&(m=new Cc(c),fh(e,m)),e=m}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);K0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],h=n[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Q0=37297,j0=0;function tm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var ph=new Ue;function em(i){Ye._getMatrix(ph,Ye.workingColorSpace,i);let t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tm(i.getShaderSource(t),o)}else return s}function nm(i,t){let e=em(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function im(i,t){let e;switch(t){case Cu:e="Linear";break;case Ru:e="Reinhard";break;case Iu:e="Cineon";break;case nl:e="ACESFilmic";break;case Lu:e="AgX";break;case Du:e="Neutral";break;case Pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eo=new G;function sm(){Ye.getLuminanceCoefficients(eo);let i=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function om(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function am(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:c}}return e}function gr(i){return i!==""}function gh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(cm,hm)}var lm=new Map;function hm(i,t){let e=Ne[t];if(e===void 0){let n=lm.get(t);if(n!==void 0)e=Ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}var um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(um,fm)}function fm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===el?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function pm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function gm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case Au:t="ENVMAP_BLENDING_ADD";break}return t}function xm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _m(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,h=dm(e),u=pm(e),a=mm(e),m=gm(e),g=xm(e),f=rm(e),d=om(r),_=s.createProgram(),x,p,U=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(x=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+a:"",e.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Ne.tonemapping_pars_fragment:"",e.toneMapping!==$i?im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,nm("linearToOutputTexel",e.outputColorSpace),sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),o=Rc(o),o=gh(o,e),o=xh(o,e),c=Rc(c),c=gh(c,e),c=xh(c,e),o=_h(o),c=_h(c),e.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=U+x+o,C=U+p+c,J=dh(s,s.VERTEX_SHADER,I),z=dh(s,s.FRAGMENT_SHADER,C);s.attachShader(_,J),s.attachShader(_,z),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function V(N){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(_).trim(),j=s.getShaderInfoLog(J).trim(),ot=s.getShaderInfoLog(z).trim(),lt=!0,nt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,J,z);else{let xt=mh(s,J,"vertex"),st=mh(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+tt+`
`+xt+`
`+st)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(j===""||ot==="")&&(nt=!1);nt&&(N.diagnostics={runnable:lt,programLog:tt,vertexShader:{log:j,prefix:x},fragmentShader:{log:ot,prefix:p}})}s.deleteShader(J),s.deleteShader(z),X=new Zs(s,_),A=am(s,_)}let X;this.getUniforms=function(){return X===void 0&&V(this),X};let A;this.getAttributes=function(){return A===void 0&&V(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Q0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=J,this.fragmentShader=z,this}var vm=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=vm++,this.code=t,this.usedTimes=0}};function ym(i,t,e,n,s,r,o){let c=new xo,h=new Ic,u=new Set,a=[],m=s.logarithmicDepthBuffer,g=s.vertexTextures,f=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return u.add(A),A===0?"uv":`uv${A}`}function x(A,w,N,tt,j){let ot=tt.fog,lt=j.geometry,nt=A.isMeshStandardMaterial?tt.environment:null,xt=(A.isMeshStandardMaterial?e:t).get(A.envMap||nt),st=xt&&xt.mapping===Bo?xt.image.height:null,Dt=d[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let Ht=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Qt=Ht!==void 0?Ht.length:0,Me=0;lt.morphAttributes.position!==void 0&&(Me=1),lt.morphAttributes.normal!==void 0&&(Me=2),lt.morphAttributes.color!==void 0&&(Me=3);let We,dt,Ct,Xt;if(Dt){let Oe=gi[Dt];We=Oe.vertexShader,dt=Oe.fragmentShader}else We=A.vertexShader,dt=A.fragmentShader,h.update(A),Ct=h.getVertexShaderID(A),Xt=h.getFragmentShaderID(A);let Et=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),ye=j.isInstancedMesh===!0,fe=j.isBatchedMesh===!0,He=!!A.map,ft=!!A.matcap,It=!!xt,O=!!A.aoMap,ie=!!A.lightMap,At=!!A.bumpMap,Wt=!!A.normalMap,wt=!!A.displacementMap,xe=!!A.emissiveMap,qt=!!A.metalnessMap,P=!!A.roughnessMap,T=A.anisotropy>0,Q=A.clearcoat>0,ht=A.dispersion>0,Mt=A.iridescence>0,pt=A.sheen>0,se=A.transmission>0,Ut=T&&!!A.anisotropyMap,Yt=Q&&!!A.clearcoatMap,De=Q&&!!A.clearcoatNormalMap,Tt=Q&&!!A.clearcoatRoughnessMap,jt=Mt&&!!A.iridescenceMap,de=Mt&&!!A.iridescenceThicknessMap,he=pt&&!!A.sheenColorMap,te=pt&&!!A.sheenRoughnessMap,_t=!!A.specularMap,ae=!!A.specularColorMap,Fe=!!A.specularIntensityMap,q=se&&!!A.transmissionMap,Nt=se&&!!A.thicknessMap,at=!!A.gradientMap,mt=!!A.alphaMap,Bt=A.alphaTest>0,kt=!!A.alphaHash,we=!!A.extensions,Xe=$i;A.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let pn={shaderID:Dt,shaderType:A.type,shaderName:A.name,vertexShader:We,fragmentShader:dt,defines:A.defines,customVertexShaderID:Ct,customFragmentShaderID:Xt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:fe,batchingColor:fe&&j._colorsTexture!==null,instancing:ye,instancingColor:ye&&j.instanceColor!==null,instancingMorph:ye&&j.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ir,alphaToCoverage:!!A.alphaToCoverage,map:He,matcap:ft,envMap:It,envMapMode:It&&xt.mapping,envMapCubeUVHeight:st,aoMap:O,lightMap:ie,bumpMap:At,normalMap:Wt,displacementMap:g&&wt,emissiveMap:xe,normalMapObjectSpace:Wt&&A.normalMapType===Ou,normalMapTangentSpace:Wt&&A.normalMapType===Wh,metalnessMap:qt,roughnessMap:P,anisotropy:T,anisotropyMap:Ut,clearcoat:Q,clearcoatMap:Yt,clearcoatNormalMap:De,clearcoatRoughnessMap:Tt,dispersion:ht,iridescence:Mt,iridescenceMap:jt,iridescenceThicknessMap:de,sheen:pt,sheenColorMap:he,sheenRoughnessMap:te,specularMap:_t,specularColorMap:ae,specularIntensityMap:Fe,transmission:se,transmissionMap:q,thicknessMap:Nt,gradientMap:at,opaque:A.transparent===!1&&A.blending===Xs&&A.alphaToCoverage===!1,alphaMap:mt,alphaTest:Bt,alphaHash:kt,combine:A.combine,mapUv:He&&_(A.map.channel),aoMapUv:O&&_(A.aoMap.channel),lightMapUv:ie&&_(A.lightMap.channel),bumpMapUv:At&&_(A.bumpMap.channel),normalMapUv:Wt&&_(A.normalMap.channel),displacementMapUv:wt&&_(A.displacementMap.channel),emissiveMapUv:xe&&_(A.emissiveMap.channel),metalnessMapUv:qt&&_(A.metalnessMap.channel),roughnessMapUv:P&&_(A.roughnessMap.channel),anisotropyMapUv:Ut&&_(A.anisotropyMap.channel),clearcoatMapUv:Yt&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:he&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:te&&_(A.sheenRoughnessMap.channel),specularMapUv:_t&&_(A.specularMap.channel),specularColorMapUv:ae&&_(A.specularColorMap.channel),specularIntensityMapUv:Fe&&_(A.specularIntensityMap.channel),transmissionMapUv:q&&_(A.transmissionMap.channel),thicknessMapUv:Nt&&_(A.thicknessMap.channel),alphaMapUv:mt&&_(A.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Wt||T),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!lt.attributes.uv&&(He||mt),fog:!!ot,useFog:A.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:yt,skinning:j.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Qt,morphTextureStride:Me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:He&&A.map.isVideoTexture===!0&&Ye.getTransfer(A.map.colorSpace)===sn,decodeVideoTextureEmissive:xe&&A.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(A.emissiveMap.colorSpace)===sn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Tn,flipSided:A.side===Bn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:we&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&A.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return pn.vertexUv1s=u.has(1),pn.vertexUv2s=u.has(2),pn.vertexUv3s=u.has(3),u.clear(),pn}function p(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let N in A.defines)w.push(N),w.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(U(w,A),I(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function U(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function I(A,w){c.disableAll(),w.supportsVertexTextures&&c.enable(0),w.instancing&&c.enable(1),w.instancingColor&&c.enable(2),w.instancingMorph&&c.enable(3),w.matcap&&c.enable(4),w.envMap&&c.enable(5),w.normalMapObjectSpace&&c.enable(6),w.normalMapTangentSpace&&c.enable(7),w.clearcoat&&c.enable(8),w.iridescence&&c.enable(9),w.alphaTest&&c.enable(10),w.vertexColors&&c.enable(11),w.vertexAlphas&&c.enable(12),w.vertexUv1s&&c.enable(13),w.vertexUv2s&&c.enable(14),w.vertexUv3s&&c.enable(15),w.vertexTangents&&c.enable(16),w.anisotropy&&c.enable(17),w.alphaHash&&c.enable(18),w.batching&&c.enable(19),w.dispersion&&c.enable(20),w.batchingColor&&c.enable(21),A.push(c.mask),c.disableAll(),w.fog&&c.enable(0),w.useFog&&c.enable(1),w.flatShading&&c.enable(2),w.logarithmicDepthBuffer&&c.enable(3),w.reverseDepthBuffer&&c.enable(4),w.skinning&&c.enable(5),w.morphTargets&&c.enable(6),w.morphNormals&&c.enable(7),w.morphColors&&c.enable(8),w.premultipliedAlpha&&c.enable(9),w.shadowMapEnabled&&c.enable(10),w.doubleSided&&c.enable(11),w.flipSided&&c.enable(12),w.useDepthPacking&&c.enable(13),w.dithering&&c.enable(14),w.transmission&&c.enable(15),w.sheen&&c.enable(16),w.opaque&&c.enable(17),w.pointsUvs&&c.enable(18),w.decodeVideoTexture&&c.enable(19),w.decodeVideoTextureEmissive&&c.enable(20),w.alphaToCoverage&&c.enable(21),A.push(c.mask)}function C(A){let w=d[A.type],N;if(w){let tt=gi[w];N=hf.clone(tt.uniforms)}else N=A.uniforms;return N}function J(A,w){let N;for(let tt=0,j=a.length;tt<j;tt++){let ot=a[tt];if(ot.cacheKey===w){N=ot,++N.usedTimes;break}}return N===void 0&&(N=new _m(i,w,A,r),a.push(N)),N}function z(A){if(--A.usedTimes===0){let w=a.indexOf(A);a[w]=a[a.length-1],a.pop(),A.destroy()}}function V(A){h.remove(A)}function X(){h.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:C,acquireProgram:J,releaseProgram:z,releaseShaderCache:V,programs:a,dispose:X}}function Mm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,h){i.get(o)[c]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m,g,f,d,_,x){let p=i[t];return p===void 0?(p={id:m.id,object:m,geometry:g,material:f,groupOrder:d,renderOrder:m.renderOrder,z:_,group:x},i[t]=p):(p.id=m.id,p.object=m,p.geometry=g,p.material=f,p.groupOrder=d,p.renderOrder=m.renderOrder,p.z=_,p.group=x),t++,p}function c(m,g,f,d,_,x){let p=o(m,g,f,d,_,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function h(m,g,f,d,_,x){let p=o(m,g,f,d,_,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function u(m,g){e.length>1&&e.sort(m||bm),n.length>1&&n.sort(g||yh),s.length>1&&s.sort(g||yh)}function a(){for(let m=t,g=i.length;m<g;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:a,sort:u}}function Sm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mh,i.set(n,[o])):s>=r.length?(o=new Mh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Le};break;case"SpotLight":e={position:new G,direction:new G,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":e={color:new Le,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Em(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tm=0;function Am(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cm(i){let t=new wm,e=Em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new on,o=new on;function c(u){let a=0,m=0,g=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,d=0,_=0,x=0,p=0,U=0,I=0,C=0,J=0,z=0,V=0;u.sort(Am);for(let A=0,w=u.length;A<w;A++){let N=u[A],tt=N.color,j=N.intensity,ot=N.distance,lt=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)a+=tt.r*j,m+=tt.g*j,g+=tt.b*j;else if(N.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(N.sh.coefficients[nt],j);V++}else if(N.isDirectionalLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let xt=N.shadow,st=e.get(N);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,n.directionalShadow[f]=st,n.directionalShadowMap[f]=lt,n.directionalShadowMatrix[f]=N.shadow.matrix,U++}n.directional[f]=nt,f++}else if(N.isSpotLight){let nt=t.get(N);nt.position.setFromMatrixPosition(N.matrixWorld),nt.color.copy(tt).multiplyScalar(j),nt.distance=ot,nt.coneCos=Math.cos(N.angle),nt.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),nt.decay=N.decay,n.spot[_]=nt;let xt=N.shadow;if(N.map&&(n.spotLightMap[J]=N.map,J++,xt.updateMatrices(N),N.castShadow&&z++),n.spotLightMatrix[_]=xt.matrix,N.castShadow){let st=e.get(N);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,n.spotShadow[_]=st,n.spotShadowMap[_]=lt,C++}_++}else if(N.isRectAreaLight){let nt=t.get(N);nt.color.copy(tt).multiplyScalar(j),nt.halfWidth.set(N.width*.5,0,0),nt.halfHeight.set(0,N.height*.5,0),n.rectArea[x]=nt,x++}else if(N.isPointLight){let nt=t.get(N);if(nt.color.copy(N.color).multiplyScalar(N.intensity),nt.distance=N.distance,nt.decay=N.decay,N.castShadow){let xt=N.shadow,st=e.get(N);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,st.shadowCameraNear=xt.camera.near,st.shadowCameraFar=xt.camera.far,n.pointShadow[d]=st,n.pointShadowMap[d]=lt,n.pointShadowMatrix[d]=N.shadow.matrix,I++}n.point[d]=nt,d++}else if(N.isHemisphereLight){let nt=t.get(N);nt.skyColor.copy(N.color).multiplyScalar(j),nt.groundColor.copy(N.groundColor).multiplyScalar(j),n.hemi[p]=nt,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=a,n.ambient[1]=m,n.ambient[2]=g;let X=n.hash;(X.directionalLength!==f||X.pointLength!==d||X.spotLength!==_||X.rectAreaLength!==x||X.hemiLength!==p||X.numDirectionalShadows!==U||X.numPointShadows!==I||X.numSpotShadows!==C||X.numSpotMaps!==J||X.numLightProbes!==V)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=x,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=C+J-z,n.spotLightMap.length=J,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=V,X.directionalLength=f,X.pointLength=d,X.spotLength=_,X.rectAreaLength=x,X.hemiLength=p,X.numDirectionalShadows=U,X.numPointShadows=I,X.numSpotShadows=C,X.numSpotMaps=J,X.numLightProbes=V,n.version=Tm++)}function h(u,a){let m=0,g=0,f=0,d=0,_=0,x=a.matrixWorldInverse;for(let p=0,U=u.length;p<U;p++){let I=u[p];if(I.isDirectionalLight){let C=n.directional[m];C.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),m++}else if(I.isSpotLight){let C=n.spot[f];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),f++}else if(I.isRectAreaLight){let C=n.rectArea[d];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(x),o.identity(),r.copy(I.matrixWorld),r.premultiply(x),o.extractRotation(r),C.halfWidth.set(I.width*.5,0,0),C.halfHeight.set(0,I.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),d++}else if(I.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(x),g++}else if(I.isHemisphereLight){let C=n.hemi[_];C.direction.setFromMatrixPosition(I.matrixWorld),C.direction.transformDirection(x),_++}}}return{setup:c,setupView:h,state:n}}function bh(i){let t=new Cm(i),e=[],n=[];function s(a){u.camera=a,e.length=0,n.length=0}function r(a){e.push(a)}function o(a){n.push(a)}function c(){t.setup(e)}function h(a){t.setupView(e,a)}let u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o}}function Rm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new bh(i),t.set(s,[c])):r>=o.length?(c=new bh(i),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lc=class extends gs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends gs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Im=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pm=`uniform sampler2D shadow_pass;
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
}`;function Lm(i,t,e){let n=new Sr,s=new Ot,r=new Ot,o=new rn,c=new Lc({depthPacking:Fu}),h=new Dc,u={},a=e.maxTextureSize,m={[Ji]:Bn,[Bn]:Ji,[Tn]:Tn},g=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Im,fragmentShader:Pm}),f=g.clone();f.defines.HORIZONTAL_PASS=1;let d=new Ln;d.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(d,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(z,V,X){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||z.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(Zi),tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let j=p!==Ii&&this.type===Ii,ot=p===Ii&&this.type!==Ii;for(let lt=0,nt=z.length;lt<nt;lt++){let xt=z[lt],st=xt.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let Dt=st.getFrameExtents();if(s.multiply(Dt),r.copy(st.mapSize),(s.x>a||s.y>a)&&(s.x>a&&(r.x=Math.floor(a/Dt.x),s.x=r.x*Dt.x,st.mapSize.x=r.x),s.y>a&&(r.y=Math.floor(a/Dt.y),s.y=r.y*Dt.y,st.mapSize.y=r.y)),st.map===null||j===!0||ot===!0){let Qt=this.type!==Ii?{minFilter:ui,magFilter:ui}:{};st.map!==null&&st.map.dispose(),st.map=new di(s.x,s.y,Qt),st.map.texture.name=xt.name+".shadowMap",st.camera.updateProjectionMatrix()}i.setRenderTarget(st.map),i.clear();let Ht=st.getViewportCount();for(let Qt=0;Qt<Ht;Qt++){let Me=st.getViewport(Qt);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),tt.viewport(o),st.updateMatrices(xt,Qt),n=st.getFrustum(),C(V,X,st.camera,xt,this.type)}st.isPointLightShadow!==!0&&this.type===Ii&&U(st,X),st.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(A,w,N)};function U(z,V){let X=t.update(_);g.defines.VSM_SAMPLES!==z.blurSamples&&(g.defines.VSM_SAMPLES=z.blurSamples,f.defines.VSM_SAMPLES=z.blurSamples,g.needsUpdate=!0,f.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new di(s.x,s.y)),g.uniforms.shadow_pass.value=z.map.texture,g.uniforms.resolution.value=z.mapSize,g.uniforms.radius.value=z.radius,i.setRenderTarget(z.mapPass),i.clear(),i.renderBufferDirect(V,null,X,g,_,null),f.uniforms.shadow_pass.value=z.mapPass.texture,f.uniforms.resolution.value=z.mapSize,f.uniforms.radius.value=z.radius,i.setRenderTarget(z.map),i.clear(),i.renderBufferDirect(V,null,X,f,_,null)}function I(z,V,X,A){let w=null,N=X.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(N!==void 0)w=N;else if(w=X.isPointLight===!0?h:c,i.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0){let tt=w.uuid,j=V.uuid,ot=u[tt];ot===void 0&&(ot={},u[tt]=ot);let lt=ot[j];lt===void 0&&(lt=w.clone(),ot[j]=lt,V.addEventListener("dispose",J)),w=lt}if(w.visible=V.visible,w.wireframe=V.wireframe,A===Ii?w.side=V.shadowSide!==null?V.shadowSide:V.side:w.side=V.shadowSide!==null?V.shadowSide:m[V.side],w.alphaMap=V.alphaMap,w.alphaTest=V.alphaTest,w.map=V.map,w.clipShadows=V.clipShadows,w.clippingPlanes=V.clippingPlanes,w.clipIntersection=V.clipIntersection,w.displacementMap=V.displacementMap,w.displacementScale=V.displacementScale,w.displacementBias=V.displacementBias,w.wireframeLinewidth=V.wireframeLinewidth,w.linewidth=V.linewidth,X.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let tt=i.properties.get(w);tt.light=X}return w}function C(z,V,X,A,w){if(z.visible===!1)return;if(z.layers.test(V.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&w===Ii)&&(!z.frustumCulled||n.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,z.matrixWorld);let j=t.update(z),ot=z.material;if(Array.isArray(ot)){let lt=j.groups;for(let nt=0,xt=lt.length;nt<xt;nt++){let st=lt[nt],Dt=ot[st.materialIndex];if(Dt&&Dt.visible){let Ht=I(z,Dt,A,w);z.onBeforeShadow(i,z,V,X,j,Ht,st),i.renderBufferDirect(X,null,j,Ht,z,st),z.onAfterShadow(i,z,V,X,j,Ht,st)}}}else if(ot.visible){let lt=I(z,ot,A,w);z.onBeforeShadow(i,z,V,X,j,lt,null),i.renderBufferDirect(X,null,j,lt,z,null),z.onAfterShadow(i,z,V,X,j,lt,null)}}let tt=z.children;for(let j=0,ot=tt.length;j<ot;j++)C(tt[j],V,X,A,w)}function J(z){z.target.removeEventListener("dispose",J);for(let X in u){let A=u[X],w=z.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var Dm={[Na]:Fa,[Oa]:ka,[Ba]:Va,[$s]:za,[Fa]:Na,[ka]:Oa,[Va]:Ba,[za]:$s};function Um(i,t){function e(){let q=!1,Nt=new rn,at=null,mt=new rn(0,0,0,0);return{setMask:function(Bt){at!==Bt&&!q&&(i.colorMask(Bt,Bt,Bt,Bt),at=Bt)},setLocked:function(Bt){q=Bt},setClear:function(Bt,kt,we,Xe,pn){pn===!0&&(Bt*=Xe,kt*=Xe,we*=Xe),Nt.set(Bt,kt,we,Xe),mt.equals(Nt)===!1&&(i.clearColor(Bt,kt,we,Xe),mt.copy(Nt))},reset:function(){q=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let q=!1,Nt=!1,at=null,mt=null,Bt=null;return{setReversed:function(kt){if(Nt!==kt){let we=t.get("EXT_clip_control");Nt?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);let Xe=Bt;Bt=null,this.setClear(Xe)}Nt=kt},getReversed:function(){return Nt},setTest:function(kt){kt?Et(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(kt){at!==kt&&!q&&(i.depthMask(kt),at=kt)},setFunc:function(kt){if(Nt&&(kt=Dm[kt]),mt!==kt){switch(kt){case Na:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=kt}},setLocked:function(kt){q=kt},setClear:function(kt){Bt!==kt&&(Nt&&(kt=1-kt),i.clearDepth(kt),Bt=kt)},reset:function(){q=!1,at=null,mt=null,Bt=null,Nt=!1}}}function s(){let q=!1,Nt=null,at=null,mt=null,Bt=null,kt=null,we=null,Xe=null,pn=null;return{setTest:function(Oe){q||(Oe?Et(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Oe){Nt!==Oe&&!q&&(i.stencilMask(Oe),Nt=Oe)},setFunc:function(Oe,An,Dn){(at!==Oe||mt!==An||Bt!==Dn)&&(i.stencilFunc(Oe,An,Dn),at=Oe,mt=An,Bt=Dn)},setOp:function(Oe,An,Dn){(kt!==Oe||we!==An||Xe!==Dn)&&(i.stencilOp(Oe,An,Dn),kt=Oe,we=An,Xe=Dn)},setLocked:function(Oe){q=Oe},setClear:function(Oe){pn!==Oe&&(i.clearStencil(Oe),pn=Oe)},reset:function(){q=!1,Nt=null,at=null,mt=null,Bt=null,kt=null,we=null,Xe=null,pn=null}}}let r=new e,o=new n,c=new s,h=new WeakMap,u=new WeakMap,a={},m={},g=new WeakMap,f=[],d=null,_=!1,x=null,p=null,U=null,I=null,C=null,J=null,z=null,V=new Le(0,0,0),X=0,A=!1,w=null,N=null,tt=null,j=null,ot=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,xt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(st)[1]),nt=xt>=1):st.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),nt=xt>=2);let Dt=null,Ht={},Qt=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),We=new rn().fromArray(Qt),dt=new rn().fromArray(Me);function Ct(q,Nt,at,mt){let Bt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(q,kt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<at;we++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Nt+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return kt}let Xt={};Xt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Et(i.DEPTH_TEST),o.setFunc($s),At(!1),Wt(wl),Et(i.CULL_FACE),O(Zi);function Et(q){a[q]!==!0&&(i.enable(q),a[q]=!0)}function yt(q){a[q]!==!1&&(i.disable(q),a[q]=!1)}function ye(q,Nt){return m[q]!==Nt?(i.bindFramebuffer(q,Nt),m[q]=Nt,q===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Nt),q===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function fe(q,Nt){let at=f,mt=!1;if(q){at=g.get(Nt),at===void 0&&(at=[],g.set(Nt,at));let Bt=q.textures;if(at.length!==Bt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,we=Bt.length;kt<we;kt++)at[kt]=i.COLOR_ATTACHMENT0+kt;at.length=Bt.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function He(q){return d!==q?(i.useProgram(q),d=q,!0):!1}let ft={[ls]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};ft[uu]=i.MIN,ft[fu]=i.MAX;let It={[du]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Eu]:i.ONE_MINUS_CONSTANT_ALPHA};function O(q,Nt,at,mt,Bt,kt,we,Xe,pn,Oe){if(q===Zi){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(Et(i.BLEND),_=!0),q!==cu){if(q!==x||Oe!==A){if((p!==ls||C!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,C=ls),Oe)switch(q){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}U=null,I=null,J=null,z=null,V.set(0,0,0),X=0,x=q,A=Oe}return}Bt=Bt||Nt,kt=kt||at,we=we||mt,(Nt!==p||Bt!==C)&&(i.blendEquationSeparate(ft[Nt],ft[Bt]),p=Nt,C=Bt),(at!==U||mt!==I||kt!==J||we!==z)&&(i.blendFuncSeparate(It[at],It[mt],It[kt],It[we]),U=at,I=mt,J=kt,z=we),(Xe.equals(V)===!1||pn!==X)&&(i.blendColor(Xe.r,Xe.g,Xe.b,pn),V.copy(Xe),X=pn),x=q,A=!1}function ie(q,Nt){q.side===Tn?yt(i.CULL_FACE):Et(i.CULL_FACE);let at=q.side===Bn;Nt&&(at=!at),At(at),q.blending===Xs&&q.transparent===!1?O(Zi):O(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let mt=q.stencilWrite;c.setTest(mt),mt&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),xe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(q){w!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),w=q)}function Wt(q){q!==ou?(Et(i.CULL_FACE),q!==N&&(q===wl?i.cullFace(i.BACK):q===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),N=q}function wt(q){q!==tt&&(nt&&i.lineWidth(q),tt=q)}function xe(q,Nt,at){q?(Et(i.POLYGON_OFFSET_FILL),(j!==Nt||ot!==at)&&(i.polygonOffset(Nt,at),j=Nt,ot=at)):yt(i.POLYGON_OFFSET_FILL)}function qt(q){q?Et(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function P(q){q===void 0&&(q=i.TEXTURE0+lt-1),Dt!==q&&(i.activeTexture(q),Dt=q)}function T(q,Nt,at){at===void 0&&(Dt===null?at=i.TEXTURE0+lt-1:at=Dt);let mt=Ht[at];mt===void 0&&(mt={type:void 0,texture:void 0},Ht[at]=mt),(mt.type!==q||mt.texture!==Nt)&&(Dt!==at&&(i.activeTexture(at),Dt=at),i.bindTexture(q,Nt||Xt[q]),mt.type=q,mt.texture=Nt)}function Q(){let q=Ht[Dt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function se(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function jt(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function de(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function he(q){We.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),We.copy(q))}function te(q){dt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),dt.copy(q))}function _t(q,Nt){let at=u.get(Nt);at===void 0&&(at=new WeakMap,u.set(Nt,at));let mt=at.get(q);mt===void 0&&(mt=i.getUniformBlockIndex(Nt,q.name),at.set(q,mt))}function ae(q,Nt){let mt=u.get(Nt).get(q);h.get(Nt)!==mt&&(i.uniformBlockBinding(Nt,mt,q.__bindingPointIndex),h.set(Nt,mt))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),a={},Dt=null,Ht={},m={},g=new WeakMap,f=[],d=null,_=!1,x=null,p=null,U=null,I=null,C=null,J=null,z=null,V=new Le(0,0,0),X=0,A=!1,w=null,N=null,tt=null,j=null,ot=null,We.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Et,disable:yt,bindFramebuffer:ye,drawBuffers:fe,useProgram:He,setBlending:O,setMaterial:ie,setFlipSided:At,setCullFace:Wt,setLineWidth:wt,setPolygonOffset:xe,setScissorTest:qt,activeTexture:P,bindTexture:T,unbindTexture:Q,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:jt,texImage3D:de,updateUBOMapping:_t,uniformBlockBinding:ae,texStorage2D:De,texStorage3D:Tt,texSubImage2D:pt,texSubImage3D:se,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Yt,scissor:he,viewport:te,reset:Fe}}function Sh(i,t,e,n){let s=Nm(n);switch(e){case Oh:return i*t;case zh:return i*t;case kh:return i*t*2;case Vh:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Hh:return i*t*2/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case Bh:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case $a:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ho:case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gh:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nm(i){switch(i){case fi:case Uh:return{byteLength:1,components:1};case Mr:case Nh:case ws:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case ps:case il:case Li:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fm(i,t,e,n,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ot,a=new WeakMap,m,g=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return f?new OffscreenCanvas(P,T):po("canvas")}function _(P,T,Q){let ht=1,Mt=qt(P);if((Mt.width>Q||Mt.height>Q)&&(ht=Q/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pt=Math.floor(ht*Mt.width),se=Math.floor(ht*Mt.height);m===void 0&&(m=d(pt,se));let Ut=T?d(pt,se):m;return Ut.width=pt,Ut.height=se,Ut.getContext("2d").drawImage(P,0,0,pt,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+se+")."),Ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(P,T,Q,ht,Mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt=T;if(T===i.RED&&(Q===i.FLOAT&&(pt=i.R32F),Q===i.HALF_FLOAT&&(pt=i.R16F),Q===i.UNSIGNED_BYTE&&(pt=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pt=i.R8UI),Q===i.UNSIGNED_SHORT&&(pt=i.R16UI),Q===i.UNSIGNED_INT&&(pt=i.R32UI),Q===i.BYTE&&(pt=i.R8I),Q===i.SHORT&&(pt=i.R16I),Q===i.INT&&(pt=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(pt=i.RG32F),Q===i.HALF_FLOAT&&(pt=i.RG16F),Q===i.UNSIGNED_BYTE&&(pt=i.RG8)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(pt=i.RG16UI),Q===i.UNSIGNED_INT&&(pt=i.RG32UI),Q===i.BYTE&&(pt=i.RG8I),Q===i.SHORT&&(pt=i.RG16I),Q===i.INT&&(pt=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),Q===i.UNSIGNED_INT&&(pt=i.RGB32UI),Q===i.BYTE&&(pt=i.RGB8I),Q===i.SHORT&&(pt=i.RGB16I),Q===i.INT&&(pt=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(pt=i.RGBA32UI),Q===i.BYTE&&(pt=i.RGBA8I),Q===i.SHORT&&(pt=i.RGBA16I),Q===i.INT&&(pt=i.RGBA32I)),T===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),T===i.RGBA){let se=Mt?zo:Ye.getTransfer(ht);Q===i.FLOAT&&(pt=i.RGBA32F),Q===i.HALF_FLOAT&&(pt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(pt=se===sn?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function C(P,T){let Q;return P?T===null||T===ps||T===Qs?Q=i.DEPTH24_STENCIL8:T===Li?Q=i.DEPTH32F_STENCIL8:T===Mr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ps||T===Qs?Q=i.DEPTH_COMPONENT24:T===Li?Q=i.DEPTH_COMPONENT32F:T===Mr&&(Q=i.DEPTH_COMPONENT16),Q}function J(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==ui&&P.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function z(P){let T=P.target;T.removeEventListener("dispose",z),X(T),T.isVideoTexture&&a.delete(T)}function V(P){let T=P.target;T.removeEventListener("dispose",V),w(T)}function X(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Q=P.source,ht=g.get(Q);if(ht){let Mt=ht[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&A(P),Object.keys(ht).length===0&&g.delete(Q)}n.remove(P)}function A(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Q=P.source,ht=g.get(Q);delete ht[T.__cacheKey],o.memory.textures--}function w(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let Mt=0;Mt<T.__webglFramebuffer[ht].length;Mt++)i.deleteFramebuffer(T.__webglFramebuffer[ht][Mt]);else i.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)i.deleteFramebuffer(T.__webglFramebuffer[ht]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=P.textures;for(let ht=0,Mt=Q.length;ht<Mt;ht++){let pt=n.get(Q[ht]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(Q[ht])}n.remove(P)}let N=0;function tt(){N=0}function j(){let P=N;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function ot(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function lt(P,T){let Q=n.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){let ht=P.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{dt(Q,P,T);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function nt(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){dt(Q,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function xt(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){dt(Q,P,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function st(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){Ct(Q,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let Dt={[Wa]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},Ht={[ui]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Qt={[Bu]:i.NEVER,[Wu]:i.ALWAYS,[zu]:i.LESS,[Xh]:i.LEQUAL,[ku]:i.EQUAL,[Gu]:i.GEQUAL,[Vu]:i.GREATER,[Hu]:i.NOTEQUAL};function Me(P,T){if(T.type===Li&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xi||T.magFilter===Qo||T.magFilter===Nr||T.magFilter===ds||T.minFilter===xi||T.minFilter===Qo||T.minFilter===Nr||T.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Dt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Dt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Dt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ht[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ht[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Qt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ui||T.minFilter!==Nr&&T.minFilter!==ds||T.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function We(P,T){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",z));let ht=T.source,Mt=g.get(ht);Mt===void 0&&(Mt={},g.set(ht,Mt));let pt=ot(T);if(pt!==P.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),Mt[pt].usedTimes++;let se=Mt[P.__cacheKey];se!==void 0&&(Mt[P.__cacheKey].usedTimes--,se.usedTimes===0&&A(T)),P.__cacheKey=pt,P.__webglTexture=Mt[pt].texture}return Q}function dt(P,T,Q){let ht=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=i.TEXTURE_3D);let Mt=We(P,T),pt=T.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+Q);let se=n.get(pt);if(pt.version!==se.__version||Mt===!0){e.activeTexture(i.TEXTURE0+Q);let Ut=Ye.getPrimaries(Ye.workingColorSpace),Yt=T.colorSpace===Yi?null:Ye.getPrimaries(T.colorSpace),De=T.colorSpace===Yi||Ut===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Tt=_(T.image,!1,s.maxTextureSize);Tt=xe(T,Tt);let jt=r.convert(T.format,T.colorSpace),de=r.convert(T.type),he=I(T.internalFormat,jt,de,T.colorSpace,T.isVideoTexture);Me(ht,T);let te,_t=T.mipmaps,ae=T.isVideoTexture!==!0,Fe=se.__version===void 0||Mt===!0,q=pt.dataReady,Nt=J(T,Tt);if(T.isDepthTexture)he=C(T.format===js,T.type),Fe&&(ae?e.texStorage2D(i.TEXTURE_2D,1,he,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,he,Tt.width,Tt.height,0,jt,de,null));else if(T.isDataTexture)if(_t.length>0){ae&&Fe&&e.texStorage2D(i.TEXTURE_2D,Nt,he,_t[0].width,_t[0].height);for(let at=0,mt=_t.length;at<mt;at++)te=_t[at],ae?q&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,te.width,te.height,jt,de,te.data):e.texImage2D(i.TEXTURE_2D,at,he,te.width,te.height,0,jt,de,te.data);T.generateMipmaps=!1}else ae?(Fe&&e.texStorage2D(i.TEXTURE_2D,Nt,he,Tt.width,Tt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt.width,Tt.height,jt,de,Tt.data)):e.texImage2D(i.TEXTURE_2D,0,he,Tt.width,Tt.height,0,jt,de,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&Fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,he,_t[0].width,_t[0].height,Tt.depth);for(let at=0,mt=_t.length;at<mt;at++)if(te=_t[at],T.format!==hi)if(jt!==null)if(ae){if(q)if(T.layerUpdates.size>0){let Bt=Sh(te.width,te.height,T.format,T.type);for(let kt of T.layerUpdates){let we=te.data.subarray(kt*Bt/te.data.BYTES_PER_ELEMENT,(kt+1)*Bt/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,kt,te.width,te.height,1,jt,we)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,te.width,te.height,Tt.depth,jt,te.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,he,te.width,te.height,Tt.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,te.width,te.height,Tt.depth,jt,de,te.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,he,te.width,te.height,Tt.depth,0,jt,de,te.data)}else{ae&&Fe&&e.texStorage2D(i.TEXTURE_2D,Nt,he,_t[0].width,_t[0].height);for(let at=0,mt=_t.length;at<mt;at++)te=_t[at],T.format!==hi?jt!==null?ae?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,te.width,te.height,jt,te.data):e.compressedTexImage2D(i.TEXTURE_2D,at,he,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?q&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,te.width,te.height,jt,de,te.data):e.texImage2D(i.TEXTURE_2D,at,he,te.width,te.height,0,jt,de,te.data)}else if(T.isDataArrayTexture)if(ae){if(Fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,he,Tt.width,Tt.height,Tt.depth),q)if(T.layerUpdates.size>0){let at=Sh(Tt.width,Tt.height,T.format,T.type);for(let mt of T.layerUpdates){let Bt=Tt.data.subarray(mt*at/Tt.data.BYTES_PER_ELEMENT,(mt+1)*at/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,Tt.width,Tt.height,1,jt,de,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,jt,de,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,he,Tt.width,Tt.height,Tt.depth,0,jt,de,Tt.data);else if(T.isData3DTexture)ae?(Fe&&e.texStorage3D(i.TEXTURE_3D,Nt,he,Tt.width,Tt.height,Tt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,jt,de,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,he,Tt.width,Tt.height,Tt.depth,0,jt,de,Tt.data);else if(T.isFramebufferTexture){if(Fe)if(ae)e.texStorage2D(i.TEXTURE_2D,Nt,he,Tt.width,Tt.height);else{let at=Tt.width,mt=Tt.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,he,at,mt,0,jt,de,null),at>>=1,mt>>=1}}else if(_t.length>0){if(ae&&Fe){let at=qt(_t[0]);e.texStorage2D(i.TEXTURE_2D,Nt,he,at.width,at.height)}for(let at=0,mt=_t.length;at<mt;at++)te=_t[at],ae?q&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,jt,de,te):e.texImage2D(i.TEXTURE_2D,at,he,jt,de,te);T.generateMipmaps=!1}else if(ae){if(Fe){let at=qt(Tt);e.texStorage2D(i.TEXTURE_2D,Nt,he,at.width,at.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,jt,de,Tt)}else e.texImage2D(i.TEXTURE_2D,0,he,jt,de,Tt);x(T)&&p(ht),se.__version=pt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ct(P,T,Q){if(T.image.length!==6)return;let ht=We(P,T),Mt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let pt=n.get(Mt);if(Mt.version!==pt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Q);let se=Ye.getPrimaries(Ye.workingColorSpace),Ut=T.colorSpace===Yi?null:Ye.getPrimaries(T.colorSpace),Yt=T.colorSpace===Yi||se===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let De=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,jt=[];for(let mt=0;mt<6;mt++)!De&&!Tt?jt[mt]=_(T.image[mt],!0,s.maxCubemapSize):jt[mt]=Tt?T.image[mt].image:T.image[mt],jt[mt]=xe(T,jt[mt]);let de=jt[0],he=r.convert(T.format,T.colorSpace),te=r.convert(T.type),_t=I(T.internalFormat,he,te,T.colorSpace),ae=T.isVideoTexture!==!0,Fe=pt.__version===void 0||ht===!0,q=Mt.dataReady,Nt=J(T,de);Me(i.TEXTURE_CUBE_MAP,T);let at;if(De){ae&&Fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,_t,de.width,de.height);for(let mt=0;mt<6;mt++){at=jt[mt].mipmaps;for(let Bt=0;Bt<at.length;Bt++){let kt=at[Bt];T.format!==hi?he!==null?ae?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt,0,0,kt.width,kt.height,he,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt,_t,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt,0,0,kt.width,kt.height,he,te,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt,_t,kt.width,kt.height,0,he,te,kt.data)}}}else{if(at=T.mipmaps,ae&&Fe){at.length>0&&Nt++;let mt=qt(jt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,_t,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Tt){ae?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,jt[mt].width,jt[mt].height,he,te,jt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,_t,jt[mt].width,jt[mt].height,0,he,te,jt[mt].data);for(let Bt=0;Bt<at.length;Bt++){let we=at[Bt].image[mt].image;ae?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt+1,0,0,we.width,we.height,he,te,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt+1,_t,we.width,we.height,0,he,te,we.data)}}else{ae?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,he,te,jt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,_t,he,te,jt[mt]);for(let Bt=0;Bt<at.length;Bt++){let kt=at[Bt];ae?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt+1,0,0,he,te,kt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Bt+1,_t,he,te,kt.image[mt])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),pt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Xt(P,T,Q,ht,Mt,pt){let se=r.convert(Q.format,Q.colorSpace),Ut=r.convert(Q.type),Yt=I(Q.internalFormat,se,Ut,Q.colorSpace),De=n.get(T),Tt=n.get(Q);if(Tt.__renderTarget=T,!De.__hasExternalTextures){let jt=Math.max(1,T.width>>pt),de=Math.max(1,T.height>>pt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,pt,Yt,jt,de,T.depth,0,se,Ut,null):e.texImage2D(Mt,pt,Yt,jt,de,0,se,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Wt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Mt,Tt.__webglTexture,0,At(T)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,Mt,Tt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(P,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ht=T.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,pt=C(T.stencilBuffer,Mt),se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=At(T);Wt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,pt,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,P)}else{let ht=T.textures;for(let Mt=0;Mt<ht.length;Mt++){let pt=ht[Mt],se=r.convert(pt.format,pt.colorSpace),Ut=r.convert(pt.type),Yt=I(pt.internalFormat,se,Ut,pt.colorSpace),De=At(T);Q&&Wt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Yt,T.width,T.height):Wt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Yt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Yt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(T.depthTexture);ht.__renderTarget=T,(!ht.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),lt(T.depthTexture,0);let Mt=ht.__webglTexture,pt=At(T);if(T.depthTexture.format===qs)Wt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===js)Wt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function ye(P){let T=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ht){let Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=ht}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");yt(T.__webglFramebuffer,P)}else if(Q){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=i.createRenderbuffer(),Et(T.__webglDepthbuffer[ht],P,!1);else{let Mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Et(T.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,T,Q){let ht=n.get(P);T!==void 0&&Xt(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ye(P)}function He(P){let T=P.texture,Q=n.get(P),ht=n.get(T);P.addEventListener("dispose",V);let Mt=P.textures,pt=P.isWebGLCubeRenderTarget===!0,se=Mt.length>1;if(se||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=T.version,o.memory.textures++),pt){Q.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[Ut]=[];for(let Yt=0;Yt<T.mipmaps.length;Yt++)Q.__webglFramebuffer[Ut][Yt]=i.createFramebuffer()}else Q.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)Q.__webglFramebuffer[Ut]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(se)for(let Ut=0,Yt=Mt.length;Ut<Yt;Ut++){let De=n.get(Mt[Ut]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Wt(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){let Yt=Mt[Ut];Q.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Ut]);let De=r.convert(Yt.format,Yt.colorSpace),Tt=r.convert(Yt.type),jt=I(Yt.internalFormat,De,Tt,Yt.colorSpace,P.isXRRenderTarget===!0),de=At(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,jt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let Yt=0;Yt<T.mipmaps.length;Yt++)Xt(Q.__webglFramebuffer[Ut][Yt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Yt);else Xt(Q.__webglFramebuffer[Ut],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);x(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(se){for(let Ut=0,Yt=Mt.length;Ut<Yt;Ut++){let De=Mt[Ut],Tt=n.get(De);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture),Me(i.TEXTURE_2D,De),Xt(Q.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),x(De)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,ht.__webglTexture),Me(Ut,T),T.mipmaps&&T.mipmaps.length>0)for(let Yt=0;Yt<T.mipmaps.length;Yt++)Xt(Q.__webglFramebuffer[Yt],P,T,i.COLOR_ATTACHMENT0,Ut,Yt);else Xt(Q.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Ut,0);x(T)&&p(Ut),e.unbindTexture()}P.depthBuffer&&ye(P)}function ft(P){let T=P.textures;for(let Q=0,ht=T.length;Q<ht;Q++){let Mt=T[Q];if(x(Mt)){let pt=U(P),se=n.get(Mt).__webglTexture;e.bindTexture(pt,se),p(pt),e.unbindTexture()}}}let It=[],O=[];function ie(P){if(P.samples>0){if(Wt(P)===!1){let T=P.textures,Q=P.width,ht=P.height,Mt=i.COLOR_BUFFER_BIT,pt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(P),Ut=T.length>1;if(Ut)for(let Yt=0;Yt<T.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[Yt]);let De=n.get(T[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,Q,ht,0,0,Q,ht,Mt,i.NEAREST),h===!0&&(It.length=0,O.length=0,It.push(i.COLOR_ATTACHMENT0+Yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(It.push(pt),O.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let Yt=0;Yt<T.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,se.__webglColorRenderbuffer[Yt]);let De=n.get(T[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,De,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function At(P){return Math.min(s.maxSamples,P.samples)}function Wt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(P){let T=o.render.frame;a.get(P)!==T&&(a.set(P,T),P.update())}function xe(P,T){let Q=P.colorSpace,ht=P.format,Mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==ir&&Q!==Yi&&(Ye.getTransfer(Q)===sn?(ht!==hi||Mt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=j,this.resetTextureUnits=tt,this.setTexture2D=lt,this.setTexture2DArray=nt,this.setTexture3D=xt,this.setTextureCube=st,this.rebindTextures=fe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=Wt}function Om(i,t){function e(n,s=Yi){let r,o=Ye.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===hi)return i.RGBA;if(n===zh)return i.LUMINANCE;if(n===kh)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===Vh)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Hh)return i.RG;if(n===al)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===oo||n===ao||n===co||n===lo)if(o===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Ka)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===dc||n===pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gh||n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Uc=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},gt=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),p=this._getHandJoint(u,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let a=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],g=a.position.distanceTo(m.position),f=.02,d=.005;u.inputState.pinching&&g>f+d?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&g<=f-d&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,km=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ii,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vi({vertexShader:zm,fragmentShader:km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,c="local-floor",h=1,u=null,a=null,m=null,g=null,f=null,d=null,_=new Nc,x=e.getContextAttributes(),p=null,U=null,I=[],C=[],J=new Ot,z=null,V=new On;V.viewport=new rn;let X=new On;X.viewport=new rn;let A=[V,X],w=new Uc,N=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let Ct=I[dt];return Ct===void 0&&(Ct=new xr,I[dt]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(dt){let Ct=I[dt];return Ct===void 0&&(Ct=new xr,I[dt]=Ct),Ct.getGripSpace()},this.getHand=function(dt){let Ct=I[dt];return Ct===void 0&&(Ct=new xr,I[dt]=Ct),Ct.getHandSpace()};function j(dt){let Ct=C.indexOf(dt.inputSource);if(Ct===-1)return;let Xt=I[Ct];Xt!==void 0&&(Xt.update(dt.inputSource,dt.frame,u||o),Xt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function ot(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",lt);for(let dt=0;dt<I.length;dt++){let Ct=C[dt];Ct!==null&&(C[dt]=null,I[dt].disconnect(Ct))}N=null,tt=null,_.reset(),t.setRenderTarget(p),f=null,g=null,m=null,s=null,U=null,We.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(J.width,J.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){r=dt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){c=dt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(dt){u=dt},this.getBaseLayer=function(){return g!==null?g:f},this.getBinding=function(){return m},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",lt),x.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(J),s.renderState.layers===void 0){let Ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),U=new di(f.framebufferWidth,f.framebufferHeight,{format:hi,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Ct=null,Xt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=x.stencil?js:qs,Xt=x.stencil?Qs:ps);let yt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};m=new XRWebGLBinding(s,e),g=m.createProjectionLayer(yt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),U=new di(g.textureWidth,g.textureHeight,{format:hi,type:fi,depthTexture:new wo(g.textureWidth,g.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(c),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function lt(dt){for(let Ct=0;Ct<dt.removed.length;Ct++){let Xt=dt.removed[Ct],Et=C.indexOf(Xt);Et>=0&&(C[Et]=null,I[Et].disconnect(Xt))}for(let Ct=0;Ct<dt.added.length;Ct++){let Xt=dt.added[Ct],Et=C.indexOf(Xt);if(Et===-1){for(let ye=0;ye<I.length;ye++)if(ye>=C.length){C.push(Xt),Et=ye;break}else if(C[ye]===null){C[ye]=Xt,Et=ye;break}if(Et===-1)break}let yt=I[Et];yt&&yt.connect(Xt)}}let nt=new G,xt=new G;function st(dt,Ct,Xt){nt.setFromMatrixPosition(Ct.matrixWorld),xt.setFromMatrixPosition(Xt.matrixWorld);let Et=nt.distanceTo(xt),yt=Ct.projectionMatrix.elements,ye=Xt.projectionMatrix.elements,fe=yt[14]/(yt[10]-1),He=yt[14]/(yt[10]+1),ft=(yt[9]+1)/yt[5],It=(yt[9]-1)/yt[5],O=(yt[8]-1)/yt[0],ie=(ye[8]+1)/ye[0],At=fe*O,Wt=fe*ie,wt=Et/(-O+ie),xe=wt*-O;if(Ct.matrixWorld.decompose(dt.position,dt.quaternion,dt.scale),dt.translateX(xe),dt.translateZ(wt),dt.matrixWorld.compose(dt.position,dt.quaternion,dt.scale),dt.matrixWorldInverse.copy(dt.matrixWorld).invert(),yt[10]===-1)dt.projectionMatrix.copy(Ct.projectionMatrix),dt.projectionMatrixInverse.copy(Ct.projectionMatrixInverse);else{let qt=fe+wt,P=He+wt,T=At-xe,Q=Wt+(Et-xe),ht=ft*He/P*qt,Mt=It*He/P*qt;dt.projectionMatrix.makePerspective(T,Q,ht,Mt,qt,P),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert()}}function Dt(dt,Ct){Ct===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(Ct.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let Ct=dt.near,Xt=dt.far;_.texture!==null&&(_.depthNear>0&&(Ct=_.depthNear),_.depthFar>0&&(Xt=_.depthFar)),w.near=X.near=V.near=Ct,w.far=X.far=V.far=Xt,(N!==w.near||tt!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,tt=w.far),V.layers.mask=dt.layers.mask|2,X.layers.mask=dt.layers.mask|4,w.layers.mask=V.layers.mask|X.layers.mask;let Et=dt.parent,yt=w.cameras;Dt(w,Et);for(let ye=0;ye<yt.length;ye++)Dt(yt[ye],Et);yt.length===2?st(w,V,X):w.projectionMatrix.copy(V.projectionMatrix),Ht(dt,w,Et)};function Ht(dt,Ct,Xt){Xt===null?dt.matrix.copy(Ct.matrixWorld):(dt.matrix.copy(Xt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(Ct.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(Ct.projectionMatrix),dt.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=vc*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(g===null&&f===null))return h},this.setFoveation=function(dt){h=dt,g!==null&&(g.fixedFoveation=dt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=dt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let Qt=null;function Me(dt,Ct){if(a=Ct.getViewerPose(u||o),d=Ct,a!==null){let Xt=a.views;f!==null&&(t.setRenderTargetFramebuffer(U,f.framebuffer),t.setRenderTarget(U));let Et=!1;Xt.length!==w.cameras.length&&(w.cameras.length=0,Et=!0);for(let ye=0;ye<Xt.length;ye++){let fe=Xt[ye],He=null;if(f!==null)He=f.getViewport(fe);else{let It=m.getViewSubImage(g,fe);He=It.viewport,ye===0&&(t.setRenderTargetTextures(U,It.colorTexture,g.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(U))}let ft=A[ye];ft===void 0&&(ft=new On,ft.layers.enable(ye),ft.viewport=new rn,A[ye]=ft),ft.matrix.fromArray(fe.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(fe.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(He.x,He.y,He.width,He.height),ye===0&&(w.matrix.copy(ft.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Et===!0&&w.cameras.push(ft)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let ye=m.getDepthInformation(Xt[0]);ye&&ye.isValid&&ye.texture&&_.init(t,ye,s.renderState)}}for(let Xt=0;Xt<I.length;Xt++){let Et=C[Xt],yt=I[Xt];Et!==null&&yt!==void 0&&yt.update(Et,Ct,u||o)}Qt&&Qt(dt,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),d=null}let We=new $h;We.setAnimationLoop(Me),this.setAnimationLoop=function(dt){Qt=dt},this.dispose=function(){}}},as=new _i,Vm=new on;function Hm(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Zh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,U,I,C){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),m(x,p)):p.isMeshPhongMaterial?(r(x,p),a(x,p)):p.isMeshStandardMaterial?(r(x,p),g(x,p),p.isMeshPhysicalMaterial&&f(x,p,C)):p.isMeshMatcapMaterial?(r(x,p),d(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&c(x,p)):p.isPointsMaterial?h(x,p,U,I):p.isSpriteMaterial?u(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Bn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Bn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let U=t.get(p),I=U.envMap,C=U.envMapRotation;I&&(x.envMap.value=I,as.copy(C),as.x*=-1,as.y*=-1,as.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),x.envMapRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(as)),x.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function c(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function h(x,p,U,I){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*U,x.scale.value=I*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function a(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function m(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function g(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,U){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let U=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gm(i,t,e,n){let s={},r={},o=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(U,I){let C=I.program;n.uniformBlockBinding(U,C)}function u(U,I){let C=s[U.id];C===void 0&&(d(U),C=a(U),s[U.id]=C,U.addEventListener("dispose",x));let J=I.program;n.updateUBOMapping(U,J);let z=t.render.frame;r[U.id]!==z&&(g(U),r[U.id]=z)}function a(U){let I=m();U.__bindingPointIndex=I;let C=i.createBuffer(),J=U.__size,z=U.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,J,z),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,C),C}function m(){for(let U=0;U<c;U++)if(o.indexOf(U)===-1)return o.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(U){let I=s[U.id],C=U.uniforms,J=U.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let z=0,V=C.length;z<V;z++){let X=Array.isArray(C[z])?C[z]:[C[z]];for(let A=0,w=X.length;A<w;A++){let N=X[A];if(f(N,z,A,J)===!0){let tt=N.__offset,j=Array.isArray(N.value)?N.value:[N.value],ot=0;for(let lt=0;lt<j.length;lt++){let nt=j[lt],xt=_(nt);typeof nt=="number"||typeof nt=="boolean"?(N.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,tt+ot,N.__data)):nt.isMatrix3?(N.__data[0]=nt.elements[0],N.__data[1]=nt.elements[1],N.__data[2]=nt.elements[2],N.__data[3]=0,N.__data[4]=nt.elements[3],N.__data[5]=nt.elements[4],N.__data[6]=nt.elements[5],N.__data[7]=0,N.__data[8]=nt.elements[6],N.__data[9]=nt.elements[7],N.__data[10]=nt.elements[8],N.__data[11]=0):(nt.toArray(N.__data,ot),ot+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,tt,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(U,I,C,J){let z=U.value,V=I+"_"+C;if(J[V]===void 0)return typeof z=="number"||typeof z=="boolean"?J[V]=z:J[V]=z.clone(),!0;{let X=J[V];if(typeof z=="number"||typeof z=="boolean"){if(X!==z)return J[V]=z,!0}else if(X.equals(z)===!1)return X.copy(z),!0}return!1}function d(U){let I=U.uniforms,C=0,J=16;for(let V=0,X=I.length;V<X;V++){let A=Array.isArray(I[V])?I[V]:[I[V]];for(let w=0,N=A.length;w<N;w++){let tt=A[w],j=Array.isArray(tt.value)?tt.value:[tt.value];for(let ot=0,lt=j.length;ot<lt;ot++){let nt=j[ot],xt=_(nt),st=C%J,Dt=st%xt.boundary,Ht=st+Dt;C+=Dt,Ht!==0&&J-Ht<xt.storage&&(C+=J-Ht),tt.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=C,C+=xt.storage}}}let z=C%J;return z>0&&(C+=J-z),U.__size=C,U.__cache={},this}function _(U){let I={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(I.boundary=4,I.storage=4):U.isVector2?(I.boundary=8,I.storage=8):U.isVector3||U.isColor?(I.boundary=16,I.storage=12):U.isVector4?(I.boundary=16,I.storage=16):U.isMatrix3?(I.boundary=48,I.storage=48):U.isMatrix4?(I.boundary=64,I.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),I}function x(U){let I=U.target;I.removeEventListener("dispose",x);let C=o.indexOf(I.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let U in s)i.deleteBuffer(s[U]);o=[],s={},r={}}return{bind:h,update:u,dispose:p}}var Eo=class{constructor(t={}){let{canvas:e=qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),_=new Int32Array(4),x=null,p=null,U=[],I=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wn,this.toneMapping=$i,this.toneMappingExposure=1;let C=this,J=!1,z=0,V=0,X=null,A=-1,w=null,N=new rn,tt=new rn,j=null,ot=new Le(0),lt=0,nt=e.width,xt=e.height,st=1,Dt=null,Ht=null,Qt=new rn(0,0,nt,xt),Me=new rn(0,0,nt,xt),We=!1,dt=new Sr,Ct=!1,Xt=!1,Et=new on,yt=new on,ye=new G,fe=new rn,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function It(){return X===null?st:1}let O=n;function ie(S,k){return e.getContext(S,k)}try{let S={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:a,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),O===null){let k="webgl2";if(O=ie(k,S),O===null)throw ie(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let At,Wt,wt,xe,qt,P,T,Q,ht,Mt,pt,se,Ut,Yt,De,Tt,jt,de,he,te,_t,ae,Fe,q;function Nt(){At=new r0(O),At.init(),ae=new Om(O,At),Wt=new jp(O,At,t,ae),wt=new Um(O,At),Wt.reverseDepthBuffer&&g&&wt.buffers.depth.setReversed(!0),xe=new c0(O),qt=new Mm,P=new Fm(O,At,wt,qt,Wt,ae,xe),T=new e0(C),Q=new s0(C),ht=new mf(O),Fe=new Kp(O,ht),Mt=new o0(O,ht,xe,Fe),pt=new h0(O,Mt,ht,xe),he=new l0(O,Wt,P),Tt=new t0(qt),se=new ym(C,T,Q,At,Wt,Fe,Tt),Ut=new Hm(C,qt),Yt=new Sm,De=new Rm(At),de=new Jp(C,T,Q,wt,pt,f,h),jt=new Lm(C,pt,Wt),q=new Gm(O,xe,Wt,wt),te=new Qp(O,At,xe),_t=new a0(O,At,xe),xe.programs=se.programs,C.capabilities=Wt,C.extensions=At,C.properties=qt,C.renderLists=Yt,C.shadowMap=jt,C.state=wt,C.info=xe}Nt();let at=new Fc(C,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=At.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=At.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(S){S!==void 0&&(st=S,this.setSize(nt,xt,!1))},this.getSize=function(S){return S.set(nt,xt)},this.setSize=function(S,k,rt=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=S,xt=k,e.width=Math.floor(S*st),e.height=Math.floor(k*st),rt===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(nt*st,xt*st).floor()},this.setDrawingBufferSize=function(S,k,rt){nt=S,xt=k,st=rt,e.width=Math.floor(S*rt),e.height=Math.floor(k*rt),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(N)},this.getViewport=function(S){return S.copy(Qt)},this.setViewport=function(S,k,rt,$){S.isVector4?Qt.set(S.x,S.y,S.z,S.w):Qt.set(S,k,rt,$),wt.viewport(N.copy(Qt).multiplyScalar(st).round())},this.getScissor=function(S){return S.copy(Me)},this.setScissor=function(S,k,rt,$){S.isVector4?Me.set(S.x,S.y,S.z,S.w):Me.set(S,k,rt,$),wt.scissor(tt.copy(Me).multiplyScalar(st).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(S){wt.setScissorTest(We=S)},this.setOpaqueSort=function(S){Dt=S},this.setTransparentSort=function(S){Ht=S},this.getClearColor=function(S){return S.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(S=!0,k=!0,rt=!0){let $=0;if(S){let Y=!1;if(X!==null){let Pt=X.texture.format;Y=Pt===cl||Pt===al||Pt===ol}if(Y){let Pt=X.texture.type,Vt=Pt===fi||Pt===ps||Pt===Mr||Pt===Qs||Pt===sl||Pt===rl,re=de.getClearColor(),oe=de.getClearAlpha(),be=re.r,Ce=re.g,ne=re.b;Vt?(d[0]=be,d[1]=Ce,d[2]=ne,d[3]=oe,O.clearBufferuiv(O.COLOR,0,d)):(_[0]=be,_[1]=Ce,_[2]=ne,_[3]=oe,O.clearBufferiv(O.COLOR,0,_))}else $|=O.COLOR_BUFFER_BIT}k&&($|=O.DEPTH_BUFFER_BIT),rt&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Yt.dispose(),De.dispose(),qt.dispose(),T.dispose(),Q.dispose(),pt.dispose(),Fe.dispose(),q.dispose(),se.dispose(),at.dispose(),at.removeEventListener("sessionstart",Pr),at.removeEventListener("sessionend",Ni),bi.stop()};function mt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),J=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),J=!1;let S=xe.autoReset,k=jt.enabled,rt=jt.autoUpdate,$=jt.needsUpdate,Y=jt.type;Nt(),xe.autoReset=S,jt.enabled=k,jt.autoUpdate=rt,jt.needsUpdate=$,jt.type=Y}function kt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function we(S){let k=S.target;k.removeEventListener("dispose",we),Xe(k)}function Xe(S){pn(S),qt.remove(S)}function pn(S){let k=qt.get(S).programs;k!==void 0&&(k.forEach(function(rt){se.releaseProgram(rt)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,rt,$,Y,Pt){k===null&&(k=He);let Vt=Y.isMesh&&Y.matrixWorld.determinant()<0,re=Go(S,k,rt,$,Y);wt.setMaterial($,Vt);let oe=rt.index,be=1;if($.wireframe===!0){if(oe=Mt.getWireframeAttribute(rt),oe===void 0)return;be=2}let Ce=rt.drawRange,ne=rt.attributes.position,ze=Ce.start*be,ke=(Ce.start+Ce.count)*be;Pt!==null&&(ze=Math.max(ze,Pt.start*be),ke=Math.min(ke,(Pt.start+Pt.count)*be)),oe!==null?(ze=Math.max(ze,0),ke=Math.min(ke,oe.count)):ne!=null&&(ze=Math.max(ze,0),ke=Math.min(ke,ne.count));let Je=ke-ze;if(Je<0||Je===1/0)return;Fe.setup(Y,$,re,rt,oe);let yn,Be=te;if(oe!==null&&(yn=ht.get(oe),Be=_t,Be.setIndex(yn)),Y.isMesh)$.wireframe===!0?(wt.setLineWidth($.wireframeLinewidth*It()),Be.setMode(O.LINES)):Be.setMode(O.TRIANGLES);else if(Y.isLine){let ce=$.linewidth;ce===void 0&&(ce=1),wt.setLineWidth(ce*It()),Y.isLineSegments?Be.setMode(O.LINES):Y.isLineLoop?Be.setMode(O.LINE_LOOP):Be.setMode(O.LINE_STRIP)}else Y.isPoints?Be.setMode(O.POINTS):Y.isSprite&&Be.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Be.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ce=Y._multiDrawStarts,oi=Y._multiDrawCounts,Ze=Y._multiDrawCount,Cn=oe?ht.get(oe).bytesPerElement:1,$e=qt.get($).currentProgram.getUniforms();for(let Ve=0;Ve<Ze;Ve++)$e.setValue(O,"_gl_DrawID",Ve),Be.render(ce[Ve]/Cn,oi[Ve])}else if(Y.isInstancedMesh)Be.renderInstances(ze,Je,Y.count);else if(rt.isInstancedBufferGeometry){let ce=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,oi=Math.min(rt.instanceCount,ce);Be.renderInstances(ze,Je,oi)}else Be.render(ze,Je)};function Oe(S,k,rt){S.transparent===!0&&S.side===Tn&&S.forceSinglePass===!1?(S.side=Bn,S.needsUpdate=!0,es(S,k,rt),S.side=Ji,S.needsUpdate=!0,es(S,k,rt),S.side=Tn):es(S,k,rt)}this.compile=function(S,k,rt=null){rt===null&&(rt=S),p=De.get(rt),p.init(k),I.push(p),rt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),S!==rt&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let $=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Pt=Y.material;if(Pt)if(Array.isArray(Pt))for(let Vt=0;Vt<Pt.length;Vt++){let re=Pt[Vt];Oe(re,rt,Y),$.add(re)}else Oe(Pt,rt,Y),$.add(Pt)}),I.pop(),p=null,$},this.compileAsync=function(S,k,rt=null){let $=this.compile(S,k,rt);return new Promise(Y=>{function Pt(){if($.forEach(function(Vt){qt.get(Vt).currentProgram.isReady()&&$.delete(Vt)}),$.size===0){Y(S);return}setTimeout(Pt,10)}At.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let An=null;function Dn(S){An&&An(S)}function Pr(){bi.stop()}function Ni(){bi.start()}let bi=new $h;bi.setAnimationLoop(Dn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(S){An=S,at.setAnimationLoop(S),S===null?bi.stop():bi.start()},at.addEventListener("sessionstart",Pr),at.addEventListener("sessionend",Ni),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(k),k=at.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,k,X),p=De.get(S,I.length),p.init(k),I.push(p),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),dt.setFromProjectionMatrix(yt),Xt=this.localClippingEnabled,Ct=Tt.init(this.clippingPlanes,Xt),x=Yt.get(S,U.length),x.init(),U.push(x),at.enabled===!0&&at.isPresenting===!0){let Pt=C.xr.getDepthSensingMesh();Pt!==null&&Ts(Pt,k,-1/0,C.sortObjects)}Ts(S,k,0,C.sortObjects),x.finish(),C.sortObjects===!0&&x.sort(Dt,Ht),ft=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ft&&de.addToRenderList(x,S),this.info.render.frame++,Ct===!0&&Tt.beginShadows();let rt=p.state.shadowsArray;jt.render(rt,S,k),Ct===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=x.opaque,Y=x.transmissive;if(p.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(Y.length>0)for(let Vt=0,re=Pt.length;Vt<re;Vt++){let oe=Pt[Vt];Si($,Y,S,oe)}ft&&de.render(S);for(let Vt=0,re=Pt.length;Vt<re;Vt++){let oe=Pt[Vt];As(x,S,oe,oe.viewport)}}else Y.length>0&&Si($,Y,S,k),ft&&de.render(S),As(x,S,k);X!==null&&(P.updateMultisampleRenderTarget(X),P.updateRenderTargetMipmap(X)),S.isScene===!0&&S.onAfterRender(C,S,k),Fe.resetDefaultState(),A=-1,w=null,I.pop(),I.length>0?(p=I[I.length-1],Ct===!0&&Tt.setGlobalState(C.clippingPlanes,p.state.camera)):p=null,U.pop(),U.length>0?x=U[U.length-1]:x=null};function Ts(S,k,rt,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)rt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||dt.intersectsSprite(S)){$&&fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(yt);let Vt=pt.update(S),re=S.material;re.visible&&x.push(S,Vt,re,rt,fe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||dt.intersectsObject(S))){let Vt=pt.update(S),re=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),fe.copy(S.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),fe.copy(Vt.boundingSphere.center)),fe.applyMatrix4(S.matrixWorld).applyMatrix4(yt)),Array.isArray(re)){let oe=Vt.groups;for(let be=0,Ce=oe.length;be<Ce;be++){let ne=oe[be],ze=re[ne.materialIndex];ze&&ze.visible&&x.push(S,Vt,ze,rt,fe.z,ne)}}else re.visible&&x.push(S,Vt,re,rt,fe.z,null)}}let Pt=S.children;for(let Vt=0,re=Pt.length;Vt<re;Vt++)Ts(Pt[Vt],k,rt,$)}function As(S,k,rt,$){let Y=S.opaque,Pt=S.transmissive,Vt=S.transparent;p.setupLightsView(rt),Ct===!0&&Tt.setGlobalState(C.clippingPlanes,rt),$&&wt.viewport(N.copy($)),Y.length>0&&Fi(Y,k,rt),Pt.length>0&&Fi(Pt,k,rt),Vt.length>0&&Fi(Vt,k,rt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Si(S,k,rt,$){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new di(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?ws:fi,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let Pt=p.state.transmissionRenderTarget[$.id],Vt=$.viewport||N;Pt.setSize(Vt.z,Vt.w);let re=C.getRenderTarget();C.setRenderTarget(Pt),C.getClearColor(ot),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),ft&&de.render(rt);let oe=C.toneMapping;C.toneMapping=$i;let be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ct===!0&&Tt.setGlobalState(C.clippingPlanes,$),Fi(S,rt,$),P.updateMultisampleRenderTarget(Pt),P.updateRenderTargetMipmap(Pt),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ne=0,ze=k.length;ne<ze;ne++){let ke=k[ne],Je=ke.object,yn=ke.geometry,Be=ke.material,ce=ke.group;if(Be.side===Tn&&Je.layers.test($.layers)){let oi=Be.side;Be.side=Bn,Be.needsUpdate=!0,Cs(Je,rt,$,yn,Be,ce),Be.side=oi,Be.needsUpdate=!0,Ce=!0}}Ce===!0&&(P.updateMultisampleRenderTarget(Pt),P.updateRenderTargetMipmap(Pt))}C.setRenderTarget(re),C.setClearColor(ot,lt),be!==void 0&&($.viewport=be),C.toneMapping=oe}function Fi(S,k,rt){let $=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Pt=S.length;Y<Pt;Y++){let Vt=S[Y],re=Vt.object,oe=Vt.geometry,be=$===null?Vt.material:$,Ce=Vt.group;re.layers.test(rt.layers)&&Cs(re,k,rt,oe,be,Ce)}}function Cs(S,k,rt,$,Y,Pt){S.onBeforeRender(C,k,rt,$,Y,Pt),S.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(C,k,rt,$,S,Pt),Y.transparent===!0&&Y.side===Tn&&Y.forceSinglePass===!1?(Y.side=Bn,Y.needsUpdate=!0,C.renderBufferDirect(rt,k,$,Y,S,Pt),Y.side=Ji,Y.needsUpdate=!0,C.renderBufferDirect(rt,k,$,Y,S,Pt),Y.side=Tn):C.renderBufferDirect(rt,k,$,Y,S,Pt),S.onAfterRender(C,k,rt,$,Y,Pt)}function es(S,k,rt){k.isScene!==!0&&(k=He);let $=qt.get(S),Y=p.state.lights,Pt=p.state.shadowsArray,Vt=Y.state.version,re=se.getParameters(S,Y.state,Pt,k,rt),oe=se.getProgramCacheKey(re),be=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?Q:T).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,be===void 0&&(S.addEventListener("dispose",we),be=new Map,$.programs=be);let Ce=be.get(oe);if(Ce!==void 0){if($.currentProgram===Ce&&$.lightsStateVersion===Vt)return ar(S,re),Ce}else re.uniforms=se.getUniforms(S),S.onBeforeCompile(re,C),Ce=se.acquireProgram(re,oe),be.set(oe,Ce),$.uniforms=re.uniforms;let ne=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ne.clippingPlanes=Tt.uniform),ar(S,re),$.needsLights=nn(S),$.lightsStateVersion=Vt,$.needsLights&&(ne.ambientLightColor.value=Y.state.ambient,ne.lightProbe.value=Y.state.probe,ne.directionalLights.value=Y.state.directional,ne.directionalLightShadows.value=Y.state.directionalShadow,ne.spotLights.value=Y.state.spot,ne.spotLightShadows.value=Y.state.spotShadow,ne.rectAreaLights.value=Y.state.rectArea,ne.ltc_1.value=Y.state.rectAreaLTC1,ne.ltc_2.value=Y.state.rectAreaLTC2,ne.pointLights.value=Y.state.point,ne.pointLightShadows.value=Y.state.pointShadow,ne.hemisphereLights.value=Y.state.hemi,ne.directionalShadowMap.value=Y.state.directionalShadowMap,ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ne.spotShadowMap.value=Y.state.spotShadowMap,ne.spotLightMatrix.value=Y.state.spotLightMatrix,ne.spotLightMap.value=Y.state.spotLightMap,ne.pointShadowMap.value=Y.state.pointShadowMap,ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Ce,$.uniformsList=null,Ce}function Lr(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Zs.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function ar(S,k){let rt=qt.get(S);rt.outputColorSpace=k.outputColorSpace,rt.batching=k.batching,rt.batchingColor=k.batchingColor,rt.instancing=k.instancing,rt.instancingColor=k.instancingColor,rt.instancingMorph=k.instancingMorph,rt.skinning=k.skinning,rt.morphTargets=k.morphTargets,rt.morphNormals=k.morphNormals,rt.morphColors=k.morphColors,rt.morphTargetsCount=k.morphTargetsCount,rt.numClippingPlanes=k.numClippingPlanes,rt.numIntersection=k.numClipIntersection,rt.vertexAlphas=k.vertexAlphas,rt.vertexTangents=k.vertexTangents,rt.toneMapping=k.toneMapping}function Go(S,k,rt,$,Y){k.isScene!==!0&&(k=He),P.resetTextureUnits();let Pt=k.fog,Vt=$.isMeshStandardMaterial?k.environment:null,re=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ir,oe=($.isMeshStandardMaterial?Q:T).get($.envMap||Vt),be=$.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Ce=!!rt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ne=!!rt.morphAttributes.position,ze=!!rt.morphAttributes.normal,ke=!!rt.morphAttributes.color,Je=$i;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Je=C.toneMapping);let yn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Be=yn!==void 0?yn.length:0,ce=qt.get($),oi=p.state.lights;if(Ct===!0&&(Xt===!0||S!==w)){let Un=S===w&&$.id===A;Tt.setState($,S,Un)}let Ze=!1;$.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==oi.state.version||ce.outputColorSpace!==re||Y.isBatchedMesh&&ce.batching===!1||!Y.isBatchedMesh&&ce.batching===!0||Y.isBatchedMesh&&ce.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ce.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ce.instancing===!1||!Y.isInstancedMesh&&ce.instancing===!0||Y.isSkinnedMesh&&ce.skinning===!1||!Y.isSkinnedMesh&&ce.skinning===!0||Y.isInstancedMesh&&ce.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ce.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ce.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ce.instancingMorph===!1&&Y.morphTexture!==null||ce.envMap!==oe||$.fog===!0&&ce.fog!==Pt||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==Tt.numPlanes||ce.numIntersection!==Tt.numIntersection)||ce.vertexAlphas!==be||ce.vertexTangents!==Ce||ce.morphTargets!==ne||ce.morphNormals!==ze||ce.morphColors!==ke||ce.toneMapping!==Je||ce.morphTargetsCount!==Be)&&(Ze=!0):(Ze=!0,ce.__version=$.version);let Cn=ce.currentProgram;Ze===!0&&(Cn=es($,k,Y));let $e=!1,Ve=!1,Sn=!1,qe=Cn.getUniforms(),Qe=ce.uniforms;if(wt.useProgram(Cn.program)&&($e=!0,Ve=!0,Sn=!0),$.id!==A&&(A=$.id,Ve=!0),$e||w!==S){wt.buffers.depth.getReversed()?(Et.copy(S.projectionMatrix),Zu(Et),$u(Et),qe.setValue(O,"projectionMatrix",Et)):qe.setValue(O,"projectionMatrix",S.projectionMatrix),qe.setValue(O,"viewMatrix",S.matrixWorldInverse);let Rn=qe.map.cameraPosition;Rn!==void 0&&Rn.setValue(O,ye.setFromMatrixPosition(S.matrixWorld)),Wt.logarithmicDepthBuffer&&qe.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&qe.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Ve=!0,Sn=!0)}if(Y.isSkinnedMesh){qe.setOptional(O,Y,"bindMatrix"),qe.setOptional(O,Y,"bindMatrixInverse");let Un=Y.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),qe.setValue(O,"boneTexture",Un.boneTexture,P))}Y.isBatchedMesh&&(qe.setOptional(O,Y,"batchingTexture"),qe.setValue(O,"batchingTexture",Y._matricesTexture,P),qe.setOptional(O,Y,"batchingIdTexture"),qe.setValue(O,"batchingIdTexture",Y._indirectTexture,P),qe.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&qe.setValue(O,"batchingColorTexture",Y._colorsTexture,P));let Re=rt.morphAttributes;if((Re.position!==void 0||Re.normal!==void 0||Re.color!==void 0)&&he.update(Y,rt,Cn),(Ve||ce.receiveShadow!==Y.receiveShadow)&&(ce.receiveShadow=Y.receiveShadow,qe.setValue(O,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Qe.envMap.value=oe,Qe.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Qe.envMapIntensity.value=k.environmentIntensity),Ve&&(qe.setValue(O,"toneMappingExposure",C.toneMappingExposure),ce.needsLights&&Wo(Qe,Sn),Pt&&$.fog===!0&&Ut.refreshFogUniforms(Qe,Pt),Ut.refreshMaterialUniforms(Qe,$,st,xt,p.state.transmissionRenderTarget[S.id]),Zs.upload(O,Lr(ce),Qe,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zs.upload(O,Lr(ce),Qe,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&qe.setValue(O,"center",Y.center),qe.setValue(O,"modelViewMatrix",Y.modelViewMatrix),qe.setValue(O,"normalMatrix",Y.normalMatrix),qe.setValue(O,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Un=$.uniformsGroups;for(let Rn=0,Zn=Un.length;Rn<Zn;Rn++){let tn=Un[Rn];q.update(tn,Cn),q.bind(tn,Cn)}}return Cn}function Wo(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function nn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(S,k,rt){qt.get(S.texture).__webglTexture=k,qt.get(S.depthTexture).__webglTexture=rt;let $=qt.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=rt===void 0,$.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){let rt=qt.get(S);rt.__webglFramebuffer=k,rt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,rt=0){X=S,z=k,V=rt;let $=!0,Y=null,Pt=!1,Vt=!1;if(S){let oe=qt.get(S);if(oe.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(oe.__webglFramebuffer===void 0)P.setupRenderTarget(S);else if(oe.__hasExternalTextures)P.rebindTextures(S,qt.get(S.texture).__webglTexture,qt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ne=S.depthTexture;if(oe.__boundDepthTexture!==ne){if(ne!==null&&qt.has(ne)&&(S.width!==ne.image.width||S.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(S)}}let be=S.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Vt=!0);let Ce=qt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ce[k])?Y=Ce[k][rt]:Y=Ce[k],Pt=!0):S.samples>0&&P.useMultisampledRTT(S)===!1?Y=qt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ce)?Y=Ce[rt]:Y=Ce,N.copy(S.viewport),tt.copy(S.scissor),j=S.scissorTest}else N.copy(Qt).multiplyScalar(st).floor(),tt.copy(Me).multiplyScalar(st).floor(),j=We;if(wt.bindFramebuffer(O.FRAMEBUFFER,Y)&&$&&wt.drawBuffers(S,Y),wt.viewport(N),wt.scissor(tt),wt.setScissorTest(j),Pt){let oe=qt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,oe.__webglTexture,rt)}else if(Vt){let oe=qt.get(S.texture),be=k||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,oe.__webglTexture,rt||0,be)}A=-1},this.readRenderTargetPixels=function(S,k,rt,$,Y,Pt,Vt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Vt!==void 0&&(re=re[Vt]),re){wt.bindFramebuffer(O.FRAMEBUFFER,re);try{let oe=S.texture,be=oe.format,Ce=oe.type;if(!Wt.textureFormatReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&rt>=0&&rt<=S.height-Y&&O.readPixels(k,rt,$,Y,ae.convert(be),ae.convert(Ce),Pt)}finally{let oe=X!==null?qt.get(X).__webglFramebuffer:null;wt.bindFramebuffer(O.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(S,k,rt,$,Y,Pt,Vt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Vt!==void 0&&(re=re[Vt]),re){let oe=S.texture,be=oe.format,Ce=oe.type;if(!Wt.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-$&&rt>=0&&rt<=S.height-Y){wt.bindFramebuffer(O.FRAMEBUFFER,re);let ne=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ne),O.bufferData(O.PIXEL_PACK_BUFFER,Pt.byteLength,O.STREAM_READ),O.readPixels(k,rt,$,Y,ae.convert(be),ae.convert(Ce),0);let ze=X!==null?qt.get(X).__webglFramebuffer:null;wt.bindFramebuffer(O.FRAMEBUFFER,ze);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Yu(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ne),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Pt),O.deleteBuffer(ne),O.deleteSync(ke),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,rt=0){S.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);let $=Math.pow(2,-rt),Y=Math.floor(S.image.width*$),Pt=Math.floor(S.image.height*$),Vt=k!==null?k.x:0,re=k!==null?k.y:0;P.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,rt,0,0,Vt,re,Y,Pt),wt.unbindTexture()},this.copyTextureToTexture=function(S,k,rt=null,$=null,Y=0){S.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],k=arguments[2],Y=arguments[3]||0,rt=null);let Pt,Vt,re,oe,be,Ce,ne,ze,ke,Je=S.isCompressedTexture?S.mipmaps[Y]:S.image;rt!==null?(Pt=rt.max.x-rt.min.x,Vt=rt.max.y-rt.min.y,re=rt.isBox3?rt.max.z-rt.min.z:1,oe=rt.min.x,be=rt.min.y,Ce=rt.isBox3?rt.min.z:0):(Pt=Je.width,Vt=Je.height,re=Je.depth||1,oe=0,be=0,Ce=0),$!==null?(ne=$.x,ze=$.y,ke=$.z):(ne=0,ze=0,ke=0);let yn=ae.convert(k.format),Be=ae.convert(k.type),ce;k.isData3DTexture?(P.setTexture3D(k,0),ce=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),ce=O.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),ce=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let oi=O.getParameter(O.UNPACK_ROW_LENGTH),Ze=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Cn=O.getParameter(O.UNPACK_SKIP_PIXELS),$e=O.getParameter(O.UNPACK_SKIP_ROWS),Ve=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Je.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Je.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,oe),O.pixelStorei(O.UNPACK_SKIP_ROWS,be),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ce);let Sn=S.isDataArrayTexture||S.isData3DTexture,qe=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Qe=qt.get(S),Re=qt.get(k),Un=qt.get(Qe.__renderTarget),Rn=qt.get(Re.__renderTarget);wt.bindFramebuffer(O.READ_FRAMEBUFFER,Un.__webglFramebuffer),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Zn=0;Zn<re;Zn++)Sn&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(S).__webglTexture,Y,Ce+Zn),S.isDepthTexture?(qe&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(k).__webglTexture,Y,ke+Zn),O.blitFramebuffer(oe,be,Pt,Vt,ne,ze,Pt,Vt,O.DEPTH_BUFFER_BIT,O.NEAREST)):qe?O.copyTexSubImage3D(ce,Y,ne,ze,ke+Zn,oe,be,Pt,Vt):O.copyTexSubImage2D(ce,Y,ne,ze,ke+Zn,oe,be,Pt,Vt);wt.bindFramebuffer(O.READ_FRAMEBUFFER,null),wt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qe?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(ce,Y,ne,ze,ke,Pt,Vt,re,yn,Be,Je.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(ce,Y,ne,ze,ke,Pt,Vt,re,yn,Je.data):O.texSubImage3D(ce,Y,ne,ze,ke,Pt,Vt,re,yn,Be,Je):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Y,ne,ze,Pt,Vt,yn,Be,Je.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Y,ne,ze,Je.width,Je.height,yn,Je.data):O.texSubImage2D(O.TEXTURE_2D,Y,ne,ze,Pt,Vt,yn,Be,Je);O.pixelStorei(O.UNPACK_ROW_LENGTH,oi),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ze),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,$e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ve),Y===0&&k.generateMipmaps&&O.generateMipmap(ce),wt.unbindTexture()},this.copyTextureToTexture3D=function(S,k,rt=null,$=null,Y=0){return S.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,$=arguments[1]||null,S=arguments[2],k=arguments[3],Y=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,rt,$,Y)},this.initRenderTarget=function(S){qt.get(S).__webglFramebuffer===void 0&&P.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?P.setTextureCube(S,0):S.isData3DTexture?P.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?P.setTexture2DArray(S,0):P.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){z=0,V=0,X=null,wt.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}};var xs=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var To=class extends vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let c=0,h=r-1,u;for(;c<=h;)if(s=Math.floor(c+(h-c)/2),u=n[s]-o,u<0)c=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let a=n[s],g=n[s+1]-a,f=(o-a)/g;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),h=e||(o.isVector2?new Ot:new G);return h.copy(c).sub(o).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],o=[],c=new G,h=new on;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new G)}r[0]=new G,o[0]=new G;let u=Number.MAX_VALUE,a=Math.abs(s[0].x),m=Math.abs(s[0].y),g=Math.abs(s[0].z);a<=u&&(u=a,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),g<=u&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),c.crossVectors(s[f-1],s[f]),c.length()>Number.EPSILON){c.normalize();let d=Math.acos(En(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(c,d))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(En(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(h.makeRotationAxis(s[d],f*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,c=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=h}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let a=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=h-this.aX,f=u-this.aY;h=g*a-f*m+this.aX,u=g*m+f*a+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hl(){let i=0,t=0,e=0,n=0;function s(r,o,c,h){i=r,t=c,e=-3*r+3*o-2*c-h,n=2*r-2*o+c+h}return{initCatmullRom:function(r,o,c,h,u){s(o,c,u*(c-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,c,h,u,a,m){let g=(o-r)/u-(c-r)/(u+a)+(c-o)/a,f=(c-o)/a-(h-o)/(a+m)+(h-c)/m;g*=a,f*=a,s(o,c,g,f)},calc:function(r){let o=r*r,c=o*r;return i+t*r+e*o+n*c}}}var no=new G,Ca=new hl,Ra=new hl,Ia=new hl,_s=class extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1);let u,a;this.closed||c>0?u=s[(c-1)%r]:(no.subVectors(s[0],s[1]).add(s[0]),u=no);let m=s[c%r],g=s[(c+1)%r];if(this.closed||c+2<r?a=s[(c+2)%r]:(no.subVectors(s[r-1],s[r-2]).add(s[r-1]),a=no),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(u.distanceToSquared(m),f),_=Math.pow(m.distanceToSquared(g),f),x=Math.pow(g.distanceToSquared(a),f);_<1e-4&&(_=1),d<1e-4&&(d=_),x<1e-4&&(x=_),Ca.initNonuniformCatmullRom(u.x,m.x,g.x,a.x,d,_,x),Ra.initNonuniformCatmullRom(u.y,m.y,g.y,a.y,d,_,x),Ia.initNonuniformCatmullRom(u.z,m.z,g.z,a.z,d,_,x)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(u.x,m.x,g.x,a.x,this.tension),Ra.initCatmullRom(u.y,m.y,g.y,a.y,this.tension),Ia.initCatmullRom(u.z,m.z,g.z,a.z,this.tension));return n.set(Ca.calc(h),Ra.calc(h),Ia.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,c=i*i,h=i*c;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*c+r*i+e}function Wm(i,t){let e=1-i;return e*e*t}function Xm(i,t){return 2*(1-i)*i*t}function qm(i,t){return i*i*t}function _r(i,t,e,n){return Wm(i,t)+Xm(i,e)+qm(i,n)}function Ym(i,t){let e=1-i;return e*e*e*t}function Zm(i,t){let e=1-i;return 3*e*e*i*t}function $m(i,t){return 3*(1-i)*i*i*t}function Jm(i,t){return i*i*i*t}function vr(i,t,e,n,s){return Ym(i,t)+Zm(i,e)+$m(i,n)+Jm(i,s)}var Ao=class extends si{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(vr(t,s.x,r.x,o.x,c.x),vr(t,s.y,r.y,o.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends si{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(vr(t,s.x,r.x,o.x,c.x),vr(t,s.y,r.y,o.y,c.y),vr(t,s.z,r.z,o.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends si{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends si{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends si{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends si{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y),_r(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),c=r-o,h=s[o===0?o:o-1],u=s[o],a=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(wh(c,h.x,u.x,a.x,m.x),wh(c,h.y,u.y,a.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Lo=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:_s,CubicBezierCurve:Ao,CubicBezierCurve3:Bc,EllipseCurve:wr,LineCurve:Co,LineCurve3:zc,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:Io,SplineCurve:Po}),kc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,c=this.curves[r],h=c.getLength(),u=h===0?0:1-o/h;return c.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],c=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,h=o.getPoints(c);for(let u=0;u<h.length;u++){let a=h[u];n&&n.equals(a)||(e.push(a),n=a)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lo[s.type]().fromJSON(s))}return this}},Do=class extends kc{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Co(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ro(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let c=new Ao(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,e+h,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,c,h){let u=this.currentPoint.x,a=this.currentPoint.y;return this.absellipse(t+u,e+a,n,s,r,o,c,h),this}absellipse(t,e,n,s,r,o,c,h){let u=new wr(t,e,n,s,r,o,c,h);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let a=u.getPoint(1);return this.currentPoint.copy(a),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Er=class i extends Ln{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=En(s,0,Math.PI*2);let r=[],o=[],c=[],h=[],u=[],a=1/e,m=new G,g=new Ot,f=new G,d=new G,_=new G,x=0,p=0;for(let U=0;U<=t.length-1;U++)switch(U){case 0:x=t[U+1].x-t[U].x,p=t[U+1].y-t[U].y,f.x=p*1,f.y=-x,f.z=p*0,_.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(_.x,_.y,_.z);break;default:x=t[U+1].x-t[U].x,p=t[U+1].y-t[U].y,f.x=p*1,f.y=-x,f.z=p*0,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),h.push(f.x,f.y,f.z),_.copy(d)}for(let U=0;U<=e;U++){let I=n+U*a*s,C=Math.sin(I),J=Math.cos(I);for(let z=0;z<=t.length-1;z++){m.x=t[z].x*C,m.y=t[z].y,m.z=t[z].x*J,o.push(m.x,m.y,m.z),g.x=U/e,g.y=z/(t.length-1),c.push(g.x,g.y);let V=h[3*z+0]*C,X=h[3*z+1],A=h[3*z+0]*J;u.push(V,X,A)}}for(let U=0;U<e;U++)for(let I=0;I<t.length-1;I++){let C=I+U*t.length,J=C,z=C+t.length,V=C+t.length+1,X=C+1;r.push(J,z,X),r.push(V,X,z)}this.setIndex(r),this.setAttribute("position",new an(o,3)),this.setAttribute("uv",new an(c,2)),this.setAttribute("normal",new an(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yi=class i extends Ln{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let a=[],m=[],g=[],f=[],d=0,_=[],x=n/2,p=0;U(),o===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(a),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(g,3)),this.setAttribute("uv",new an(f,2));function U(){let C=new G,J=new G,z=0,V=(e-t)/n;for(let X=0;X<=r;X++){let A=[],w=X/r,N=w*(e-t)+t;for(let tt=0;tt<=s;tt++){let j=tt/s,ot=j*h+c,lt=Math.sin(ot),nt=Math.cos(ot);J.x=N*lt,J.y=-w*n+x,J.z=N*nt,m.push(J.x,J.y,J.z),C.set(lt,V,nt).normalize(),g.push(C.x,C.y,C.z),f.push(j,1-w),A.push(d++)}_.push(A)}for(let X=0;X<s;X++)for(let A=0;A<r;A++){let w=_[A][X],N=_[A+1][X],tt=_[A+1][X+1],j=_[A][X+1];(t>0||A!==0)&&(a.push(w,N,j),z+=3),(e>0||A!==r-1)&&(a.push(N,tt,j),z+=3)}u.addGroup(p,z,0),p+=z}function I(C){let J=d,z=new Ot,V=new G,X=0,A=C===!0?t:e,w=C===!0?1:-1;for(let tt=1;tt<=s;tt++)m.push(0,x*w,0),g.push(0,w,0),f.push(.5,.5),d++;let N=d;for(let tt=0;tt<=s;tt++){let ot=tt/s*h+c,lt=Math.cos(ot),nt=Math.sin(ot);V.x=A*nt,V.y=x*w,V.z=A*lt,m.push(V.x,V.y,V.z),g.push(0,w,0),z.x=lt*.5+.5,z.y=nt*.5*w+.5,f.push(z.x,z.y),d++}for(let tt=0;tt<s;tt++){let j=J+tt,ot=N+tt;C===!0?a.push(ot,ot+1,j):a.push(ot+1,ot,j),X+=3}u.addGroup(p,X,C===!0?1:2),p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class i extends yi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,c=Math.PI*2){super(0,t,e,n,s,r,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ti=class extends Do{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Do().fromJSON(s))}return this}},Km={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let c,h,u,a,m,g,f;if(n&&(r=ng(i,t,r,e)),i.length>80*e){c=u=i[0],h=a=i[1];for(let d=e;d<s;d+=e)m=i[d],g=i[d+1],m<c&&(c=m),g<h&&(h=g),m>u&&(u=m),g>a&&(a=g);f=Math.max(u-c,a-h),f=f!==0?32767/f:0}return Tr(r,o,e,c,h,f,0),o}};function tu(i,t,e,n,s){let r,o;if(s===dg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Eh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Eh(r,i[r],i[r+1],o);return o&&Vo(o,o.next)&&(Cr(o),o=o.next),o}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vo(e,e.next)||fn(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Tr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ag(i,n,s,r);let c=i,h,u;for(;i.prev!==i.next;){if(h=i.prev,u=i.next,r?jm(i,n,s,r):Qm(i)){t.push(h.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Cr(i),i=u.next,c=u.next;continue}if(i=u,i===c){o?o===1?(i=tg(vs(i),t,e),Tr(i,t,e,n,s,r,2)):o===2&&eg(i,t,e,n,s,r):Tr(vs(i),t,e,n,s,r,1);break}}}function Qm(i){let t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,c=t.y,h=e.y,u=n.y,a=s<r?s<o?s:o:r<o?r:o,m=c<h?c<u?c:u:h<u?h:u,g=s>r?s>o?s:o:r>o?r:o,f=c>h?c>u?c:u:h>u?h:u,d=n.next;for(;d!==t;){if(d.x>=a&&d.x<=g&&d.y>=m&&d.y<=f&&Ws(s,c,r,h,o,u,d.x,d.y)&&fn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function jm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(fn(s,r,o)>=0)return!1;let c=s.x,h=r.x,u=o.x,a=s.y,m=r.y,g=o.y,f=c<h?c<u?c:u:h<u?h:u,d=a<m?a<g?a:g:m<g?m:g,_=c>h?c>u?c:u:h>u?h:u,x=a>m?a>g?a:g:m>g?m:g,p=Vc(f,d,t,e,n),U=Vc(_,x,t,e,n),I=i.prevZ,C=i.nextZ;for(;I&&I.z>=p&&C&&C.z<=U;){if(I.x>=f&&I.x<=_&&I.y>=d&&I.y<=x&&I!==s&&I!==o&&Ws(c,a,h,m,u,g,I.x,I.y)&&fn(I.prev,I,I.next)>=0||(I=I.prevZ,C.x>=f&&C.x<=_&&C.y>=d&&C.y<=x&&C!==s&&C!==o&&Ws(c,a,h,m,u,g,C.x,C.y)&&fn(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;I&&I.z>=p;){if(I.x>=f&&I.x<=_&&I.y>=d&&I.y<=x&&I!==s&&I!==o&&Ws(c,a,h,m,u,g,I.x,I.y)&&fn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;C&&C.z<=U;){if(C.x>=f&&C.x<=_&&C.y>=d&&C.y<=x&&C!==s&&C!==o&&Ws(c,a,h,m,u,g,C.x,C.y)&&fn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function tg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Vo(s,r)&&eu(s,n,n.next,r)&&Ar(s,r)&&Ar(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return vs(n)}function eg(i,t,e,n,s,r){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&hg(o,c)){let h=nu(o,c);o=vs(o,o.next),h=vs(h,h.next),Tr(o,t,e,n,s,r,0),Tr(h,t,e,n,s,r,0);return}c=c.next}o=o.next}while(o!==i)}function ng(i,t,e,n){let s=[],r,o,c,h,u;for(r=0,o=t.length;r<o;r++)c=t[r]*n,h=r<o-1?t[r+1]*n:i.length,u=tu(i,c,h,n,!1),u===u.next&&(u.steiner=!0),s.push(lg(u));for(s.sort(ig),r=0;r<s.length;r++)e=sg(s[r],e);return e}function ig(i,t){return i.x-t.x}function sg(i,t){let e=rg(i,t);if(!e)return t;let n=nu(e,i);return vs(n,n.next),vs(e,e.next)}function rg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let g=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=r&&g>n&&(n=g,s=e.x<e.next.x?e:e.next,g===r))return s}e=e.next}while(e!==t);if(!s)return null;let c=s,h=s.x,u=s.y,a=1/0,m;e=s;do r>=e.x&&e.x>=h&&r!==e.x&&Ws(o<u?r:n,o,h,u,o<u?n:r,o,e.x,e.y)&&(m=Math.abs(o-e.y)/(r-e.x),Ar(e,i)&&(m<a||m===a&&(e.x>s.x||e.x===s.x&&og(s,e)))&&(s=e,a=m)),e=e.next;while(e!==c);return s}function og(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function ag(i,t,e,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cg(s)}function cg(i){let t,e,n,s,r,o,c,h,u=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,c=0,t=0;t<u&&(c++,n=n.nextZ,!!n);t++);for(h=u;c>0||h>0&&n;)c!==0&&(h===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,c--):(s=n,n=n.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,u*=2}while(o>1);return i}function Vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ws(i,t,e,n,s,r,o,c){return(s-o)*(t-c)>=(i-o)*(r-c)&&(i-o)*(n-c)>=(e-o)*(t-c)&&(e-o)*(r-c)>=(s-o)*(n-c)}function hg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ug(i,t)&&(Ar(i,t)&&Ar(t,i)&&fg(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||Vo(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vo(i,t){return i.x===t.x&&i.y===t.y}function eu(i,t,e,n){let s=so(fn(i,t,e)),r=so(fn(i,t,n)),o=so(fn(e,n,i)),c=so(fn(e,n,t));return!!(s!==r&&o!==c||s===0&&io(i,e,t)||r===0&&io(i,n,t)||o===0&&io(e,i,n)||c===0&&io(e,t,n))}function io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function so(i){return i>0?1:i<0?-1:0}function ug(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&eu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ar(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function fg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nu(i,t){let e=new Hc(i.i,i.x,i.y),n=new Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eh(i,t,e,n){let s=new Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Th(t),Ah(n,t);let o=t.length;e.forEach(Th);for(let h=0;h<e.length;h++)s.push(o),o+=e[h].length,Ah(n,e[h]);let c=Km.triangulate(n,s);for(let h=0;h<c.length;h+=3)r.push(c.slice(h,h+3));return r}};function Th(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ah(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ri=class i extends Ln{constructor(t=new ti([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];o(u)}this.setAttribute("position",new an(s,3)),this.setAttribute("uv",new an(r,2)),this.computeVertexNormals();function o(c){let h=[],u=e.curveSegments!==void 0?e.curveSegments:12,a=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,U=e.UVGenerator!==void 0?e.UVGenerator:pg,I,C=!1,J,z,V,X;p&&(I=p.getSpacedPoints(a),C=!0,g=!1,J=p.computeFrenetFrames(a,!1),z=new G,V=new G,X=new G),g||(x=0,f=0,d=0,_=0);let A=c.extractPoints(u),w=A.shape,N=A.holes;if(!yr.isClockWise(w)){w=w.reverse();for(let ft=0,It=N.length;ft<It;ft++){let O=N[ft];yr.isClockWise(O)&&(N[ft]=O.reverse())}}let j=yr.triangulateShape(w,N),ot=w;for(let ft=0,It=N.length;ft<It;ft++){let O=N[ft];w=w.concat(O)}function lt(ft,It,O){return It||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(It,O)}let nt=w.length,xt=j.length;function st(ft,It,O){let ie,At,Wt,wt=ft.x-It.x,xe=ft.y-It.y,qt=O.x-ft.x,P=O.y-ft.y,T=wt*wt+xe*xe,Q=wt*P-xe*qt;if(Math.abs(Q)>Number.EPSILON){let ht=Math.sqrt(T),Mt=Math.sqrt(qt*qt+P*P),pt=It.x-xe/ht,se=It.y+wt/ht,Ut=O.x-P/Mt,Yt=O.y+qt/Mt,De=((Ut-pt)*P-(Yt-se)*qt)/(wt*P-xe*qt);ie=pt+wt*De-ft.x,At=se+xe*De-ft.y;let Tt=ie*ie+At*At;if(Tt<=2)return new Ot(ie,At);Wt=Math.sqrt(Tt/2)}else{let ht=!1;wt>Number.EPSILON?qt>Number.EPSILON&&(ht=!0):wt<-Number.EPSILON?qt<-Number.EPSILON&&(ht=!0):Math.sign(xe)===Math.sign(P)&&(ht=!0),ht?(ie=-xe,At=wt,Wt=Math.sqrt(T)):(ie=wt,At=xe,Wt=Math.sqrt(T/2))}return new Ot(ie/Wt,At/Wt)}let Dt=[];for(let ft=0,It=ot.length,O=It-1,ie=ft+1;ft<It;ft++,O++,ie++)O===It&&(O=0),ie===It&&(ie=0),Dt[ft]=st(ot[ft],ot[O],ot[ie]);let Ht=[],Qt,Me=Dt.concat();for(let ft=0,It=N.length;ft<It;ft++){let O=N[ft];Qt=[];for(let ie=0,At=O.length,Wt=At-1,wt=ie+1;ie<At;ie++,Wt++,wt++)Wt===At&&(Wt=0),wt===At&&(wt=0),Qt[ie]=st(O[ie],O[Wt],O[wt]);Ht.push(Qt),Me=Me.concat(Qt)}for(let ft=0;ft<x;ft++){let It=ft/x,O=f*Math.cos(It*Math.PI/2),ie=d*Math.sin(It*Math.PI/2)+_;for(let At=0,Wt=ot.length;At<Wt;At++){let wt=lt(ot[At],Dt[At],ie);Et(wt.x,wt.y,-O)}for(let At=0,Wt=N.length;At<Wt;At++){let wt=N[At];Qt=Ht[At];for(let xe=0,qt=wt.length;xe<qt;xe++){let P=lt(wt[xe],Qt[xe],ie);Et(P.x,P.y,-O)}}}let We=d+_;for(let ft=0;ft<nt;ft++){let It=g?lt(w[ft],Me[ft],We):w[ft];C?(V.copy(J.normals[0]).multiplyScalar(It.x),z.copy(J.binormals[0]).multiplyScalar(It.y),X.copy(I[0]).add(V).add(z),Et(X.x,X.y,X.z)):Et(It.x,It.y,0)}for(let ft=1;ft<=a;ft++)for(let It=0;It<nt;It++){let O=g?lt(w[It],Me[It],We):w[It];C?(V.copy(J.normals[ft]).multiplyScalar(O.x),z.copy(J.binormals[ft]).multiplyScalar(O.y),X.copy(I[ft]).add(V).add(z),Et(X.x,X.y,X.z)):Et(O.x,O.y,m/a*ft)}for(let ft=x-1;ft>=0;ft--){let It=ft/x,O=f*Math.cos(It*Math.PI/2),ie=d*Math.sin(It*Math.PI/2)+_;for(let At=0,Wt=ot.length;At<Wt;At++){let wt=lt(ot[At],Dt[At],ie);Et(wt.x,wt.y,m+O)}for(let At=0,Wt=N.length;At<Wt;At++){let wt=N[At];Qt=Ht[At];for(let xe=0,qt=wt.length;xe<qt;xe++){let P=lt(wt[xe],Qt[xe],ie);C?Et(P.x,P.y+I[a-1].y,I[a-1].x+O):Et(P.x,P.y,m+O)}}}dt(),Ct();function dt(){let ft=s.length/3;if(g){let It=0,O=nt*It;for(let ie=0;ie<xt;ie++){let At=j[ie];yt(At[2]+O,At[1]+O,At[0]+O)}It=a+x*2,O=nt*It;for(let ie=0;ie<xt;ie++){let At=j[ie];yt(At[0]+O,At[1]+O,At[2]+O)}}else{for(let It=0;It<xt;It++){let O=j[It];yt(O[2],O[1],O[0])}for(let It=0;It<xt;It++){let O=j[It];yt(O[0]+nt*a,O[1]+nt*a,O[2]+nt*a)}}n.addGroup(ft,s.length/3-ft,0)}function Ct(){let ft=s.length/3,It=0;Xt(ot,It),It+=ot.length;for(let O=0,ie=N.length;O<ie;O++){let At=N[O];Xt(At,It),It+=At.length}n.addGroup(ft,s.length/3-ft,1)}function Xt(ft,It){let O=ft.length;for(;--O>=0;){let ie=O,At=O-1;At<0&&(At=ft.length-1);for(let Wt=0,wt=a+x*2;Wt<wt;Wt++){let xe=nt*Wt,qt=nt*(Wt+1),P=It+ie+xe,T=It+At+xe,Q=It+At+qt,ht=It+ie+qt;ye(P,T,Q,ht)}}}function Et(ft,It,O){h.push(ft),h.push(It),h.push(O)}function yt(ft,It,O){fe(ft),fe(It),fe(O);let ie=s.length/3,At=U.generateTopUV(n,s,ie-3,ie-2,ie-1);He(At[0]),He(At[1]),He(At[2])}function ye(ft,It,O,ie){fe(ft),fe(It),fe(ie),fe(It),fe(O),fe(ie);let At=s.length/3,Wt=U.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);He(Wt[0]),He(Wt[1]),He(Wt[3]),He(Wt[1]),He(Wt[2]),He(Wt[3])}function fe(ft){s.push(h[ft*3+0]),s.push(h[ft*3+1]),s.push(h[ft*3+2])}function He(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let c=e[t.shapes[r]];n.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lo[s.type]().fromJSON(s)),new i(n,t.options)}},pg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],c=t[n*3],h=t[n*3+1],u=t[s*3],a=t[s*3+1];return[new Ot(r,o),new Ot(c,h),new Ot(u,a)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],c=t[e*3+1],h=t[e*3+2],u=t[n*3],a=t[n*3+1],m=t[n*3+2],g=t[s*3],f=t[s*3+1],d=t[s*3+2],_=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(c-a)<Math.abs(o-u)?[new Ot(o,1-h),new Ot(u,1-m),new Ot(g,1-d),new Ot(_,1-p)]:[new Ot(c,1-h),new Ot(a,1-m),new Ot(f,1-d),new Ot(x,1-p)]}};function mg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ji=class i extends Ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+c,Math.PI),u=0,a=[],m=new G,g=new G,f=[],d=[],_=[],x=[];for(let p=0;p<=n;p++){let U=[],I=p/n,C=0;p===0&&o===0?C=.5/e:p===n&&h===Math.PI&&(C=-.5/e);for(let J=0;J<=e;J++){let z=J/e;m.x=-t*Math.cos(s+z*r)*Math.sin(o+I*c),m.y=t*Math.cos(o+I*c),m.z=t*Math.sin(s+z*r)*Math.sin(o+I*c),d.push(m.x,m.y,m.z),g.copy(m).normalize(),_.push(g.x,g.y,g.z),x.push(z+C,1-I),U.push(u++)}a.push(U)}for(let p=0;p<n;p++)for(let U=0;U<e;U++){let I=a[p][U+1],C=a[p][U],J=a[p+1][U],z=a[p+1][U+1];(p!==0||o>0)&&f.push(I,C,z),(p!==n-1||h<Math.PI)&&f.push(C,J,z)}this.setIndex(f),this.setAttribute("position",new an(d,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends Ln{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],u=[],a=new G,m=new G,g=new G;for(let f=0;f<=n;f++)for(let d=0;d<=s;d++){let _=d/s*r,x=f/n*Math.PI*2;m.x=(t+e*Math.cos(x))*Math.cos(_),m.y=(t+e*Math.cos(x))*Math.sin(_),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),a.x=t*Math.cos(_),a.y=t*Math.sin(_),g.subVectors(m,a).normalize(),h.push(g.x,g.y,g.z),u.push(d/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let d=1;d<=s;d++){let _=(s+1)*f+d-1,x=(s+1)*(f-1)+d-1,p=(s+1)*(f-1)+d,U=(s+1)*f+d;o.push(_,x,U),o.push(x,p,U)}this.setIndex(o),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Uo=class i extends Ln{constructor(t=new Io(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new G,h=new G,u=new Ot,a=new G,m=[],g=[],f=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(g,3)),this.setAttribute("uv",new an(f,2));function _(){for(let I=0;I<e;I++)x(I);x(r===!1?e:0),U(),p()}function x(I){a=t.getPointAt(I/e,a);let C=o.normals[I],J=o.binormals[I];for(let z=0;z<=s;z++){let V=z/s*Math.PI*2,X=Math.sin(V),A=-Math.cos(V);h.x=A*C.x+X*J.x,h.y=A*C.y+X*J.y,h.z=A*C.z+X*J.z,h.normalize(),g.push(h.x,h.y,h.z),c.x=a.x+n*h.x,c.y=a.y+n*h.y,c.z=a.z+n*h.z,m.push(c.x,c.y,c.z)}}function p(){for(let I=1;I<=e;I++)for(let C=1;C<=s;C++){let J=(s+1)*(I-1)+(C-1),z=(s+1)*I+(C-1),V=(s+1)*I+C,X=(s+1)*(I-1)+C;d.push(J,z,X),d.push(z,V,X)}}function U(){for(let I=0;I<=e;I++)for(let C=0;C<=s;C++)u.x=I/e,u.y=C/s,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var hn=class extends gs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ys=class extends hn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ro(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gc=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],h=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,c=2*e-n;break;case Il:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Rl:o=t,h=2*n-e;break;case Il:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let u=(n-e)*.5,a=this.valueSize;this._weightPrev=u/(e-c),this._weightNext=u/(h-n),this._offsetPrev=r*a,this._offsetNext=o*a}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,a=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),_=d*d,x=_*d,p=-g*x+2*g*_-g*d,U=(1+g)*x+(-1.5-2*g)*_+(-.5+g)*d+1,I=(-1-f)*x+(1.5+f)*_+.5*d,C=f*x-f*_;for(let J=0;J!==c;++J)r[J]=p*o[a+J]+U*o[u+J]+I*o[h+J]+C*o[m+J];return r}},Wc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,a=(n-e)/(s-e),m=1-a;for(let g=0;g!==c;++g)r[g]=o[u+g]*m+o[h+g]*a;return r}},Xc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case _c:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let h=n[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,o),t=!1;break}o=h}if(s!==void 0&&gg(s))for(let c=0,h=s.length;c!==h;++c){let u=s[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,o=1;for(let c=1;c<r;++c){let h=!1,u=t[c],a=t[c+1];if(u!==a&&(c!==1||u!==t[0]))if(s)h=!0;else{let m=c*n,g=m-n,f=m+n;for(let d=0;d!==n;++d){let _=e[m+d];if(_!==e[g+d]||_!==e[f+d]){h=!0;break}}}if(h){if(c!==o){t[o]=t[c];let m=c*n,g=o*n;for(let f=0;f!==n;++f)e[g+f]=e[m+f]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,h=o*n,u=0;u!==n;++u)e[h+u]=e[c+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=_c;var Ms=class extends pi{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=uo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends pi{};qc.prototype.ValueTypeName="color";var Yc=class extends pi{};Yc.prototype.ValueTypeName="number";var Zc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(n-e)/(s-e),u=t*c;for(let a=u+c;u!==a;u+=4)Qi.slerpFlat(r,0,o,u-c,o,u,h);return r}},No=class extends pi{InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends pi{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=uo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends pi{};$c.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,n){let s=this,r=!1,o=0,c=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(a){c++,r===!1&&s.onStart!==void 0&&s.onStart(a,o,c),r=!0},this.itemEnd=function(a){o++,s.onProgress!==void 0&&s.onProgress(a,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(a){s.onError!==void 0&&s.onError(a)},this.resolveURL=function(a){return h?h(a):a},this.setURLModifier=function(a){return h=a,this},this.addHandler=function(a,m){return u.push(a,m),this},this.removeHandler=function(a){let m=u.indexOf(a);return m!==-1&&u.splice(m,2),this},this.getHandler=function(a){for(let m=0,g=u.length;m<g;m+=2){let f=u[m],d=u[m+1];if(f.global&&(f.lastIndex=0),f.test(a))return d}return null}}},xg=new Jc,Kc=class{constructor(t){this.manager=t!==void 0?t:xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends Vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ir=class extends Rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pa=new on,Ch=new G,Rh=new G,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ch),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ih=new on,pr=new G,La=new G,Qc=class extends Fo{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new rn(2,1,1,1),new rn(0,1,1,1),new rn(3,1,1,1),new rn(1,1,1,1),new rn(3,0,1,1),new rn(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(pr),La.copy(n.position),La.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(La),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),Ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih)}},Mi=class extends Rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},jc=class extends Fo{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oo=class extends Ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ul="\\[\\]\\.:\\/",_g=new RegExp("["+ul+"]","g"),fl="[^"+ul+"]",vg="[^"+ul.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",fl),Mg=/(WCOD+)?/.source.replace("WCOD",vg),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),wg=new RegExp("^"+yg+Mg+bg+Sg+"$"),Eg=["material","materials","bones","map"],tl=class{constructor(t,e,n){let s=n||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},un=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(t){let e=wg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let h=n(c.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===u){u=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=tl;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ho=class extends xs{constructor(){super();let t=new jn;t.deleteAttribute("uv");let e=new hn({side:Bn}),n=new hn,s=new Mi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Rt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let c=new Rt(t,n);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Rt(t,n);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Rt(t,n);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let a=new Rt(t,n);a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),this.add(a);let m=new Rt(t,n);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let g=new Rt(t,or(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let f=new Rt(t,or(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let d=new Rt(t,or(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let _=new Rt(t,or(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let x=new Rt(t,or(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let p=new Rt(t,or(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function or(i){let t=new Xn;return t.color.setScalar(i),t}var ge=(i,t,e)=>i+(t-i)*e,Yn=(i,t,e)=>Math.min(e,Math.max(t,i)),$t=(i,t,e)=>{let n=Yn((e-i)/(t-i),0,1);return n*n*(3-2*n)},xn=Math.hypot,iu=(i,t,e,n,s,r)=>{let o=xn(i/n,t/s,e/r),c=xn(i/n/n,t/s/s,e/r/r);return c<1e-6?-Math.min(n,s,r):o*(o-1)/c},su=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},ts=(i,t=.12)=>{let e=i.map(n=>n[0]==="e"?{e:1,p:n.slice(1,7),k:n[7]??t}:{p:n.slice(1,9),k:n[9]??t});return(n,s,r)=>{let o=9;for(let c of e){let h=c.p,u;if(c.e)u=iu(n-h[0],s-h[1],r-h[2],h[3],h[4],h[5]);else{let a=h[4]-h[0],m=h[5]-h[1],g=h[6]-h[2],f=Yn(((n-h[0])*a+(s-h[1])*m+(r-h[2])*g)/(a*a+m*m+g*g),0,1);u=xn(n-h[0]-a*f,s-h[1]-m*f,r-h[2]-g*f)-ge(h[3],h[7],f)}o=o>8?u:su(o,u,c.k)}return o}};function Es(i,t,e){let n=[0,1,2].map(o=>Math.ceil((t[o+3]-t[o])/e)+1),s=new Float32Array(n[0]*n[1]*n[2]),r=0;for(let o=0;o<n[2];o++)for(let c=0;c<n[1];c++)for(let h=0;h<n[0];h++)s[r++]=i(t[0]+h*e,t[1]+c*e,t[2]+o*e);return{f:i,b:t,h:e,n,v:s}}function gn(i,t,e){let{f:n,b:s,h:r,n:o,v:c}=i,[h,u,a]=o,m=new Int32Array(c.length).fill(-1),g=[],f=[],d=(A,w,N)=>A+h*(w+u*N),_=[];for(let A=0;A<8;A++)_.push([A&1,A>>1&1,A>>2&1]);let x=[];for(let A=0;A<8;A++)for(let w of[1,2,4])A&w||x.push([A,A|w]);let p=new Float32Array(8);for(let A=0;A<a-1;A++)for(let w=0;w<u-1;w++)for(let N=0;N<h-1;N++){let tt=0;for(let xt=0;xt<8;xt++)p[xt]=c[d(N+_[xt][0],w+_[xt][1],A+_[xt][2])]-t,p[xt]<0&&(tt|=1<<xt);if(!tt||tt===255)continue;let j=0,ot=0,lt=0,nt=0;for(let[xt,st]of x)if(p[xt]<0!=p[st]<0){let Dt=p[xt]/(p[xt]-p[st]);j+=ge(_[xt][0],_[st][0],Dt),ot+=ge(_[xt][1],_[st][1],Dt),lt+=ge(_[xt][2],_[st][2],Dt),nt++}m[d(N,w,A)]=g.length/3,g.push(s[0]+(N+j/nt)*r,s[1]+(w+ot/nt)*r,s[2]+(A+lt/nt)*r)}let U=(A,w,N,tt,j)=>{A<0||w<0||N<0||tt<0||(j?f.push(A,N,w,A,tt,N):f.push(A,w,N,A,N,tt))};for(let A=1;A<a-1;A++)for(let w=1;w<u-1;w++)for(let N=1;N<h-1;N++){let tt=c[d(N,w,A)]<t;tt!==c[d(N+1,w,A)]<t&&U(m[d(N,w-1,A-1)],m[d(N,w,A-1)],m[d(N,w,A)],m[d(N,w-1,A)],!tt),tt!==c[d(N,w+1,A)]<t&&U(m[d(N-1,w,A-1)],m[d(N-1,w,A)],m[d(N,w,A)],m[d(N,w,A-1)],!tt),tt!==c[d(N,w,A+1)]<t&&U(m[d(N-1,w-1,A)],m[d(N,w-1,A)],m[d(N,w,A)],m[d(N-1,w,A)],!tt)}let I=g.length/3,C=new Float32Array(I*3),J=new Float32Array(I),z=new Float32Array(I*3),V=r*.6;for(let A=0;A<I;A++){let w=g[A*3],N=g[A*3+1],tt=g[A*3+2],j=n(w+V,N,tt)-n(w-V,N,tt),ot=n(w,N+V,tt)-n(w,N-V,tt),lt=n(w,N,tt+V)-n(w,N,tt-V),nt=xn(j,ot,lt)||1;j/=nt,ot/=nt,lt/=nt,C.set([j,ot,lt],A*3);let xt=e(w,N,tt,j,ot,lt);J[A]=xt[0],z.set(xt[1]||[1,1,1],A*3),xt[2]&&(g[A*3]+=j*xt[2],g[A*3+1]+=ot*xt[2],g[A*3+2]+=lt*xt[2])}let X=new Ln;return X.setAttribute("position",new vn(new Float32Array(g),3)),X.setAttribute("normal",new vn(C,3)),X.setAttribute("aLen",new vn(J,1)),X.setAttribute("color",new vn(z,3)),X.setIndex(f),X}var Tg=[1,.56,.55],Ag=[.2,.03,.04],Cg="float paw(vec2 q){float d=length((q-vec2(0.,-.30))/vec2(.50,.40))-1.;d=min(d,length((q-vec2(-.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(-.23,.50))/vec2(.20,.29))-1.);d=min(d,length((q-vec2(.23,.50))/vec2(.20,.29))-1.);return d;}";function Ng(i,t={}){let e=new Eo({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!!t.keep});e.outputColorSpace=Wn,e.toneMapping=nl,e.toneMappingExposure=.92,e.shadowMap.enabled=!0,e.shadowMap.type=el;let n=new xs,s=new er(e);n.environment=s.fromScene(new Ho,.05).texture,n.environmentIntensity=.5,s.dispose();let r=new On(26,1,.1,40),o=new Ss(16773604,2.3);o.position.set(-2.2,5.2,5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=7,o.shadow.bias=-.001,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-2,right:2,top:3,bottom:-1.4,near:1,far:12});let c=new Ss(16730698,1.7);c.position.set(3.4,2.2,-3.4);let h=new Ss(16765136,.8);h.position.set(-3.5,2.4,-3),n.add(o,c,h,new Ir(16777215,5913148,.55));let u=(l,v=.5,b={})=>new ys({color:l,roughness:v,...b}),a={red:u(11013138,.6),gloss:u(11799828,.3,{clearcoat:.6}),black:u(526346,.16,{clearcoat:1}),nose:u(854796,.34,{clearcoat:.6}),eye:u(787716,.3),iris:u(4858898,.25),tongue:u(14831708,.42,{clearcoat:.4}),pad:u(15765394,.6),white:u(16250354,.35,{clearcoat:.4}),glint:new Xn({color:16777215}),line:new hn({color:2757906,roughness:.6}),gold:new hn({color:15906354,metalness:.85,roughness:.25}),steel:new hn({color:10133674,metalness:.8,roughness:.3}),mat:u(2895155,.85),leaf:u(4168228,.55),leaf2:u(6797619,.55),carrot:u(15624732,.5),fry:u(16037164,.5),bun:u(14255407,.42,{clearcoat:.3}),crisp:u(12148763,.5,{clearcoat:.35}),meat:u(5909014,.7),cheese:u(16762414,.4),tom:u(13181464,.4),wood:u(11035182,.6),box:u(14863270,.75),cream:u(16773350,.45),cake:u(10820898,.6),tea:u(13208149,.25,{clearcoat:.6}),pearl:u(2298380,.25),clear:u(16777215,.1,{transparent:!0,opacity:.25,depthWrite:!1}),spark:new Xn({color:16766474}),heart:new hn({color:12584976,emissive:10487308,emissiveIntensity:.35,roughness:.35}),dash:new Xn({color:16756768}),speed:new Xn({color:15263982})},m=new ji(1,28,20),g=new Set([m]),f=(l,v,b,y,M,E,R,L,D)=>{let H=new Rt(m,l);return H.position.set(v,b,y),H.scale.set(M,E,R),D&&H.rotation.set(...D),H.castShadow=!0,H.receiveShadow=!l.isMeshBasicMaterial,L.add(H),H},d=(l,v,b,y,M,E,R,L,D,H=32)=>{let B=new Rt(new yi(M,E,R,H),l);return B.position.set(v,b,y),D&&B.rotation.set(...D),B.castShadow=B.receiveShadow=!0,L.add(B),B},_=(l,v,b,y,M,E,R,L,D)=>{let H=new Rt(new jn(M,E,R),l);return H.position.set(v,b,y),D&&H.rotation.set(...D),H.castShadow=H.receiveShadow=!0,L.add(H),H},x=(l,v,b,y)=>{let M=new Rt(new Uo(new _s(v.map(E=>new G(...E))),Math.max(20,v.length*4),b,v.length>30?6:10),l);return M.castShadow=!0,y.add(M),M},p=(l,v,b,y,M,E,R)=>{let L=new gt;for(let[D,H,B,K]of[[0,-.3,.5,.4],[-.6,.1,.19,.27],[.6,.1,.19,.27],[-.23,.5,.2,.29],[.23,.5,.2,.29]])f(l,D*M,H*M,0,B*M,K*M,.05*M,L);return L.position.set(v,b,y),R&&L.rotation.set(...R),E.add(L),L},U="attribute float aLen;attribute float aShell;varying float vH;varying vec3 vB;varying float vL;uniform vec3 uComb;uniform float uT;",I="float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}",C={value:0},J=(l,v,b)=>{let y=new hn({color:16775925,roughness:.86,vertexColors:!0}),M={value:new G(...v)};return y.onBeforeCompile=E=>{E.uniforms.uComb=M,E.uniforms.uT=C,E.vertexShader=(l?U:U.replace("attribute float aShell;",""))+I+`
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vB=position;vL=aLen;${l?"vH=aShell;float cl=.62+.55*ns(position*9.);vec3 cb=uComb+.35*(vec3(ns(position*6.+3.),ns(position*6.+9.),ns(position*6.+15.))-.5)*2.;transformed+=(normal*vH+cb*vH*vH+vec3(.05,0.,.02)*sin(uT*1.6+position.y*4.)*vH*vH)*aLen*cl;":"vH=0.;transformed-=normal*.004;"}`),E.fragmentShader="varying float vH;varying vec3 vB;varying float vL;"+I+`
`+E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float fl=smoothstep(.0,.07,vL);${l?`vec3 q=vB*${b.toFixed(1)};vec3 c=floor(q);float r=hs(c),r2=hs(c+7.3);vec3 o=vec3(.32)+.36*vec3(r,r2,hs(c+3.1));float d=length(fract(q)-o),tip=.45+.55*r2;float rad=.74*(1.-pow(vH/tip,2.2));if(vH>tip||d>rad)discard;`:""}
        vec3 root=mix(vec3(1.),vec3(.97,.87,.84),fl);diffuseColor.rgb*=mix(root,vec3(1.04),pow(vH,.5));`)},y.customProgramCacheKey=()=>"fur"+(l?1:0)+b,y},z={n:16},V=[],X=l=>{let v=new Le(l);return[v.r,v.g,v.b]},A=(l,v,b,y={})=>({b:X(l),l:X(v),d:X(b),...y}),w={white:null,cream:A(15980974,16774110,15121796),orange:A(15043132,16769981,13396514),choco:A(8079918,14264439,5910813,{eye:1}),grey:A(10132646,15790322,6448238),tan:A(2828846,14257482,1776158,{eye:1,brow:1}),parti:A(16775925,16777215,14251822,{patch:1}),sakura:A(16167874,16773362,15371171)},N=null,tt={head:(l,v,b)=>{let y=Math.abs(l),M=w[N],E=$t(1.25,.75,xn(y/.3,(v+.17)/.24,(b-.46)/.3)),R=$t(-.1,-.34,v)*$t(-.05,.3,b),L=M.eye?$t(.165,.115,xn(y-.182,(v-.075)*1.05))*$t(.2,.3,b):0,D=M.brow?$t(.055,.03,xn(y-.15,(v-.2)*1.3))*$t(.2,.3,b):0,H=M.patch||M.brow?0:$t(.085,.035,y)*$t(.2,.34,b)*$t(-.1,.05,v)*.8;return[Math.max(E,R*.85,L,D,H),M.patch?Math.max($t(.07,.13,y+.05*Math.sin(v*9))*$t(-.12,-.02,v)*$t(.52,.44,b),0):Math.max($t(.3,.5,v),$t(.05,-.35,b)*.6)]},body:(l,v,b,y,M,E)=>[Math.max($t(.45,.85,E),$t(-.3,-.8,M)*.8),w[N].patch?$t(.52,.58,.5+.25*Math.sin(l*7+1)+.25*Math.sin(v*6+b*5))*$t(.3,-.1,E):$t(-.2,-.8,E)*.7],tail:(l,v,b)=>[w[N].patch?0:$t(.1,.45,v)*.75,w[N].patch?$t(.34,.22,v):0],foot:()=>[1,0],arm:()=>[0,0]};function j(l,v){let b=w[N];if(!b||l.userData.co)return;l.userData.co=1;let y=l.attributes.position.array,M=l.attributes.normal.array,E=l.attributes.color.array;for(let R=0;R<E.length;R+=3){if(E[R]===ot[0]||Math.abs(E[R+1]-.56)<.001&&E[R]===1)continue;let[L,D]=v(y[R],y[R+1],y[R+2],M[R],M[R+1],M[R+2]);for(let H=0;H<3;H++)E[R+H]*=ge(ge(b.b[H],b.d[H],Yn(D,0,1)),b.l[H],Yn(L,0,1))}}let ot=new Float32Array([.2]);function lt(l,v,b,y,M=30,E=tt.body){j(l,E);let R=new gt,L=new Rt(l,J(0,b,M));if(L.castShadow=L.receiveShadow=!0,R.add(L),v){let D=new Oo,H=l.attributes.aLen.array,B=l.index.array,K=[];for(let Ft of["position","normal","aLen","color"])D.setAttribute(Ft,l.attributes[Ft]);for(let Ft=0;Ft<B.length;Ft+=3)H[B[Ft]]+H[B[Ft+1]]+H[B[Ft+2]]>.02&&K.push(B[Ft],B[Ft+1],B[Ft+2]);D.setIndex(K);let ct=new To(new Float32Array(v),1);D.setAttribute("aShell",ct);let Lt=new Rt(D,J(1,b,M));Lt.receiveShadow=!0,Lt.frustumCulled=!1,R.add(Lt);let Zt={n:v,lod(Ft){let Jt=Math.max(4,Math.round(v*Ft));for(let Z=0;Z<Jt;Z++)ct.array[Z]=(Z+1)/Jt;ct.needsUpdate=!0,D.instanceCount=Jt}};Zt.lod(z.k||1),V.push(Zt)}return y.add(R),R}let nt=(l,v,b,y,M,E,R={})=>{let L=new ys({color:16777215,roughness:.7,sheen:.2,sheenRoughness:.5,sheenColor:new Le(5592412),side:Tn,...R.mat||{}});L.onBeforeCompile=H=>{H.vertexShader=`attribute float aLen;varying float vE;varying vec3 vB;varying vec3 vO;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aLen;vB=position;vO=normal;`);let B=K=>{let ct=new Le(K);return`vec3(${ct.r.toFixed(4)},${ct.g.toFixed(4)},${ct.b.toFixed(4)})`};H.fragmentShader=`varying float vE;varying vec3 vB;varying vec3 vO;${Cg}
`+H.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vE<0.)discard;vec3 bc=${B(v)};${M.map(({c:K,r:ct,u:Lt,s:Zt})=>`{vec3 w=vB-vec3(${K.map(Ft=>Ft.toFixed(3))});vec3 R=vec3(${ct.map(Ft=>Ft.toFixed(3))}),U=vec3(${Lt.map(Ft=>Ft.toFixed(3))});float d=paw(vec2(dot(w,R),dot(w,U))/${Zt.toFixed(3)});if(dot(vO,cross(R,U))>.1)bc=mix(vec3(.9),bc,smoothstep(-.06,.06,d));}`).join("")}${R.pat||""}diffuseColor.rgb=mix(${B(b)},bc,smoothstep(${(y-.006).toFixed(4)},${(y+.006).toFixed(4)},vE));`)},L.customProgramCacheKey=()=>"cl"+v+b+y+JSON.stringify(M)+(R.pat||"");let D=new Rt(l,L);return D.castShadow=D.receiveShadow=!0,E.add(D),D},xt=(l,v)=>.268+.1*v-.06*Math.abs(l),st={},Dt=(l,v,b)=>Math.min((xn(l/.42,(v+.05)/.4)-1)*.4+$t(.16,-.06,b)*.5,v+.6);function Ht(l,v,b,y,M){let E=1+.16*v,R=ts([["e",0,.05,-.02,.46,.43,.43],["e",.17,-.13,.03,.34*E,.31,.33,.2],["e",-.17,-.13,.03,.34*E,.31,.33,.2],["e",0,-.4,-.02,.36*M,.32*M,.34*M,.25],["e",0,-.055,.37,.175,.125,.19,.12],["e",.075,-.095,.505,.1,.08,.09,.05],["e",-.075,-.095,.505,.1,.08,.09,.05],["e",0,-.285,.39,.125,.055,.15,.07]],.15),L=ts([["c",.275,.34,-.06,.17,.34,.545,-.07,.07],["c",-.275,.34,-.06,.17,-.34,.545,-.07,.07]],.01),D=(Z,it,bt)=>L(Z,it,bt<-.07?bt:-.07+(bt+.07)*1.5),H=(Z,it,bt)=>{let F=it-Math.abs(Z)*.42+.005;return iu(Z,F+.205,bt-.5,.165,.082,.19)},K=Es((Z,it,bt)=>{let F=su(R(Z,it,bt),D(Z,it,bt),.07),W=-H(Z,it,bt),et=Math.max(.03-Math.abs(F-W),0)/.03;return Math.max(F,W)+et*et*.0075},[-.84,-.84,-.62,.84,.8,.72],.034),ct=gn(K,0,(Z,it,bt,F,W,et)=>{let St=Math.abs(Z),ut=H(Z,it,bt),ue=D(Z,it,bt)<.02&&it>.36;if(ut<.016&&bt>.28&&ut>-.05)return[0,Ag];if(ue){let je=St-ge(.275,.355,(it-.34)/.27),le=et>.45&&Math.abs(je)<.1*(1-(it-.34)/.32)&&it>.36;return[st.hood?0:le?.012:.06,le?Tg:null]}let Ee=$t(.2,.44,bt)*$t(.42,.22,St)*$t(-.36,-.18,it),Ie=$t(.36,.48,bt)*$t(-.42,-.3,it),Te=ge(.165,.05,Ee);Te=ge(Te,.016,Ie),Te*=ge(1,.45,$t(.12,.32,it)),it<-.28&&(Te=ge(.165,.2,$t(-.28,-.6,it))*(Ie>.5?.1:1)),Math.abs(it-xt(Z,bt))<.1&&st.band!==null&&(Te=0),st.hood&&Dt(Z,it,bt)>-.03&&(Te=0);let dn=$t(.3,.05,xn(St-.175,(it-.06)*1.1,bt>.1?0:1));return[Te*ge(1,.55,dn)]}),Lt=lt(ct,20,[0,-.62,-.1],l,28,tt.head);st.hood&&nt(gn(K,.04,(Z,it,bt)=>{let F=Dt(Z,it,bt);return[F,null,.03*$t(.1,0,F)]}),st.hood,st.rim??st.hood,.03,[],l,st.o);let Zt=st.band===null?null:gn(K,.012,(Z,it,bt)=>{let W=Math.abs(it-xt(Z,bt)),et=.084-W;return[D(Z,it,bt)<0&&it>.33?-.1:et,null,.012+.04*Math.sqrt(Math.max(0,1-(W/.084)**2))]});Zt&&nt(Zt,st.band??10225164,st.band??9045258,.006,[],l),f(a.nose,0,.012,.6,.078,.055,.052,l,[-.2,0,0]),f(a.glint,-.022,.045,.64,.016,.007,.005,l),x(a.line,[[0,-.03,.598],[0,-.075,.6],[0,-.1,.59]],.006,l);let Ft=new gt;Ft.position.set(0,-.225,.38),l.add(Ft),f(a.tongue,0,.006,.08,.082,.026,.13,Ft,[.12,0,0]),f(a.tongue,0,-.035,.18,.07,.07,.022,Ft,[-.25,0,0]);for(let Z of[1,-1]){let it=new Rt(new qn(.009,.024,8),a.white);it.position.set(Z*.088,-.138,.565),it.rotation.x=Math.PI,l.add(it)}let Jt=[];for(let Z of[1,-1]){let it=new gt;if(it.position.set(Z*.182,.078,.385),it.rotation.set(-.12,Z*.38,0),b||it.scale.setScalar(.84),l.add(it),b){let bt=[];for(let F=0;F<=8;F++){let W=F/8*2-1;bt.push([W*.085,(b==="sleep"?-.03:.038)*(1-W*W),.045-.02*W*W])}x(a.line,bt,.0135,it)}else y||(f(a.line,0,.004,0,.092,.104,.034,it),f(a.eye,0,0,.008,.082,.094,.04,it),f(a.iris,0,-.044,.014,.046,.034,.032,it),f(a.glint,.022,.036,.042,.019,.021,.007,it),f(a.glint,-.026,-.032,.043,.008,.009,.005,it),Jt.push(it));x(a.line,[[-.03,0,0],[0,.012,.006],[.03,.004,0]],.0055,l).position.set(Z*.17,.182+(b?-.01:0),.425)}return{eyes:Jt,jaw:Ft,hair:Lt,S:K}}let Qt=(l,v,b)=>{let y=new gt;l.add(y);for(let M of[1,-1]){let E=new ti,R=.125,L=.082;E.moveTo(-R,L*.8),E.quadraticCurveTo(-R,L,-R+.03,L),E.lineTo(R-.03,L),E.quadraticCurveTo(R,L,R,L*.7),E.quadraticCurveTo(R*.95,-L,R*.25,-L),E.lineTo(-R*.35,-L),E.quadraticCurveTo(-R*.95,-L*.9,-R,L*.8);let D=new Rt(new ri(E,{depth:.02,bevelSize:.01,bevelThickness:.01,bevelSegments:3,curveSegments:14}),v);D.position.set(M*.165,.085,.475),D.scale.x=M,M<0&&(D.material=v),D.rotation.set(-.05,M*.3,0),D.castShadow=!0,y.add(D),x(b,[[M*.275,.135,.46],[M*.42,.15,.25],[M*.5,.14,0]],.013,y),_(a.glint,M*.165-.035,.118,.516,.055,.01,.002,y,[0,M*.3,.5])}return x(b,[[-.06,.13,.512],[0,.145,.535],[.06,.13,.512]],.012,y),y},Me=(l,v,b,y,M={})=>{let E=new gt;E.position.set(...v),l.add(E);let R=[];for(let it=0;it<b.length-1;it++)R.push(["c",...b[it],...b[it+1],.08]);let[L,D,H,B,K,ct]=y;R.push(["e",...y,.09]);let Lt=M.toe||[0,0,1],Zt=M.side||[1,0,0];for(let it of[-1,0,1])R.push(["e",L+Lt[0]*ct*.62+Zt[0]*it*B*.52,D+Lt[1]*ct*.62-K*(M.sit?-.1:.18)+Zt[1]*it*B*.52,H+Lt[2]*ct*.62+Zt[2]*it*B*.52,B*.36,B*.38,B*.42,.025]);M.more&&R.push(...M.more);let Ft=ts(R,.08),Jt=[9,9,9,-9,-9,-9];for(let it of R){let bt=(F,W)=>{for(let et=0;et<3;et++)Jt[et]=Math.min(Jt[et],F[et]-W-.08),Jt[et+3]=Math.max(Jt[et+3],F[et]+W+.08)};it[0]==="e"?bt(it.slice(1,4),Math.max(it[4],it[5],it[6])):(bt(it.slice(1,4),it[4]),bt(it.slice(5,8),it[8]))}let Z=Es(Ft,Jt,M.h||.03);return lt(gn(Z,0,(it,bt,F)=>{let W=xn(it-L,bt-D,F-H);return[ge(.022,M.len||.06,$t(B,B+.35,W))]}),8,[0,-.5,0],E,34,(it,bt,F)=>[$t(.26,.12,xn(it-L,bt-D,F-H)-B*.4),0]),E},We=(l,v,b,y,M,E)=>{let R=new gt;R.position.set(v,b,y),R.rotation.set(...E),l.add(R),f(a.pad,0,-.05*M,0,.095*M,.075*M,.03*M,R);for(let[L,D]of[[-.1,.055],[-.036,.105],[.036,.105],[.1,.055]])f(a.pad,L*M,D*M,0,.03*M,.037*M,.022*M,R);return R},dt=(l,v,b,y)=>{let M=new gt;M.position.set(...v),l.add(M);let E=ts([["c",0,0,0,.1,0,b*.8,-b*.55,b*.6],["e",0,b*1.05,-b*.35,b*.62,b*.66,b*.62]],.15),R=Es(E,[-b,-.2,-b*1.5,b,b*1.95,b*.6],.05);return lt(gn(R,0,(L,D)=>[y*$t(-.05,b*.6,D)+.03]),18,[0,.05,-.15],M,24,tt.tail),M},Ct=new gt,Xt=new gt,Et=new gt;n.add(Ct,Et),Ct.add(Xt);let yt=null,ye={bow:0,medal:0,glasses:0,phones:0,cape:0,crown:0},fe=[],He={hi:[[.34,.46,.22],[.3,-.02,.14],[.1,-.52,.5],[-.12,-.3,.2]],flag:[[.3,.26,.34],[.26,-.14,.22],[.1,-.52,.5],[-.12,-.3,.2]],sit:[[-.16,-.6,.74],[.12,-.4,.34],[.16,-.6,.74],[-.12,-.4,.34]],lift:[[.1,-.02,.56],[.2,-.26,.26],[-.1,-.02,.56],[-.2,-.26,.26]],work:[[.26,-.1,.44],[.24,-.28,.22],[.1,-.52,.5],[-.12,-.3,.2]]},ft=He[t.pose],It={none:.2,cheer:.15,hungry:.22,full:.25,eat:.25,sleep:.22,doze:.25,ready:.2,gym:.22,hiit:.15,yoga:.25,bike:.95,row:1,ellip:.85,swim:.95,pilates:1,run:.75,walk:.6,hike:.6,stairs:1,golf:.2,dance:.1,muay:.55,other:.1},O=[.62,.68,.42,.72,.3,.22];function ie(l){l.traverse(v=>{v.geometry&&!g.has(v.geometry)&&v.geometry.dispose(),v.material?.customProgramCacheKey&&/fur|cl/.test(v.material.customProgramCacheKey())&&v.material.dispose()}),l.clear()}function At(l,v,b,y,M){ie(Xt),ie(Et);for(let F of[...Ct.children])F!==Xt&&(ie(F),Ct.remove(F));if(V.length=0,fe=[],st={},!y&&Ni[Wt]&&!ft&&(y="fit"),y){xe(l,v,y,M),Go(y);return}let E=new gt,R=new gt,L=new gt;Xt.add(E),Ct.add(R);let D={form:l,body:E,props:R,headG:L,limbs:[],fat:v};yt=D,E.add(L);let H=l>=4,B=[],K,ct,Lt=[],Zt,Ft;if(H){let F=l===5,W=F?1.2+.22*v:ft?.76:.9+.14*v,et=.66*W,St=F?.74+.03*v:.66,ut=.6*W;B.push(["e",0,St-.02,0,et,St,ut],["e",0,1.22,0,.46*(F?1.34+.1*v:ft?.92:1.05),.42,.42*(F?1.2:1),.25]);let ue=[0,F?2.04:1.94,.1];L.position.set(...ue),D.head=Ht(L,F?1.5+.5*v:ft?.35:.8+.4*v,!ft,!1,F?1.16:1.05),L.scale.setScalar(F?1.08:1.02),L.rotation.set(-.08,.05,.05),K=[-et-.12,-.06,-ut-.1,et+.12,1.72,ut+.14];let Ee=(F?.56:.42)+.04*v,Ie=1.28;Zt=F?.86:.4,ct=(le,Kt,_e)=>{let Se=Math.abs(le),ee=xn(Kt-Ie+.02,_e-.06)-.2,pe=xn(le*.9,Kt-1.84,_e-.16)-.44;return Math.min(Kt-Zt-.1*(le/et)**2+(F?.06*_e:0),Se>.25?ee:1,pe)},Ft=()=>.06,Lt=[{c:[F?0:.22,F?1.13:.72,ut],r:[1,0,0],u:[0,.97,F?-.24:.1],s:F?.125:.1},{c:[0,1.02,-ut],r:[-1,0,0],u:[0,1,0],s:.12}];let Te=F?.165:.135,Ke=ut*(F?.86:.8);for(let le of[1,-1]){let Kt=F?[le*.02,.1,Ke+.1]:le>0?[.04,.06,Ke+.02]:[.2,-.36,Ke+.08],_e=ft?ft[le>0?1:3]:[le*.2,F?-.22:-.28,Ke*.45];ft&&Kt.splice(0,3,...ft[le>0?0:2]);let Se=Me(E,[le*Ee,Ie,.04],[[0,0,0,Te*1.25],[..._e,Te*1.05],[Kt[0],Kt[1]-.03,Kt[2]-.06,Te*.86]],[...Kt,Te*.98,Te*.92,Te*.95],{len:.06,toe:[le*-.25,.25,.9],sit:1});Se.userData={k:le,arm:1},D.limbs.push(Se);let ee=new gt;ee.position.set(...Kt),Se.add(ee),Se.userData.hand=ee}for(let le of[1,-1]){let Kt=et*.58,_e=le*(F?.22:.2),Se=ut*.62+(F?.3:.34),ee=Me(E,[le*Kt,.26,ut*.35],[[0,.02,0,F?.25:.215],[_e*.7,0,Se*.55,F?.2:.175],[_e,0,Se,.13]],[_e,.05,Se+.02,.175,.205,.115],{len:.05,toe:[0,.86,.3],sit:1});ee.userData={k:le,foot:1},D.limbs.push(ee),We(ee,_e,.045,Se+.125,1.25,[-.1,le*.12,0])}D.tail=dt(E,[0,.32,-ut*.82],.42,.25),D.tail.rotation.x=-.5;let dn=D.limbs[0].userData.hand,je=D.limbs[1].userData.hand;if(ft){let le=t.pose;if(le==="hi"&&(dn.rotation.set(-.2,.1,-.25),We(dn,0,0,.125,.85,[0,0,0])),le==="flag"){let Kt=new gt;Kt.position.set(0,0,.09),Kt.rotation.z=-.1,dn.add(Kt),d(a.steel,0,.38,0,.022,.022,1.5,Kt),f(a.gold,0,1.15,0,.05,.05,.05,Kt);let _e=new ti;_e.moveTo(0,0),_e.quadraticCurveTo(.3,.1,.62,0),_e.lineTo(.52,-.22),_e.lineTo(.62,-.44),_e.quadraticCurveTo(.3,-.34,0,-.44);let Se=new Rt(new ri(_e,{depth:.02,bevelEnabled:!1}),a.gloss);Se.position.set(.02,1.1,-.01),Se.castShadow=!0,Kt.add(Se),p(a.white,.29,.9,.016,.12,Kt)}if(le==="sit"){let Kt=new gt;Kt.position.set(0,.5,.92),R.add(Kt),_(a.steel,0,0,0,.8,.035,.46,Kt),_(a.steel,0,.25,.26,.8,.5,.03,Kt,[.22,0,0]),p(a.white,0,.25,.28,.1,Kt,[.22,0,0])}if(le==="lift"){let Kt=new gt;Kt.position.set(0,1.28,.68),E.add(Kt),d(a.steel,0,0,0,.028,.028,2.5,Kt,[0,0,Math.PI/2]);for(let _e of[1,-1])d(a.gloss,_e*.92,0,0,.32,.32,.09,Kt,[0,0,Math.PI/2]),d(a.black,_e*1.02,0,0,.25,.25,.08,Kt,[0,0,Math.PI/2]),d(a.steel,_e*1.1,0,0,.06,.06,.06,Kt,[0,0,Math.PI/2])}if(le==="work"){let Kt=new gt;Kt.position.set(.02,0,.09),dn.add(Kt),d(a.wood,0,-.05,0,.03,.03,1.55,Kt),d(a.wood,0,.74,0,.032,.032,.26,Kt,[0,0,Math.PI/2]);let _e=new ti;_e.moveTo(-.17,.16),_e.lineTo(.17,.16),_e.lineTo(.17,-.06),_e.quadraticCurveTo(.12,-.24,0,-.3),_e.quadraticCurveTo(-.12,-.24,-.17,-.06);let Se=new Rt(new ri(_e,{depth:.03,bevelSize:.01,bevelThickness:.01}),a.steel);Se.position.set(0,-.86,-.015),Se.castShadow=!0,Kt.add(Se);let ee=new gt;ee.position.set(0,.27,-.03),ee.rotation.x=-.04,L.add(ee);let pe=new Rt(new ji(.53,40,20,0,Math.PI*2,0,Math.PI/2),a.cheese);pe.scale.set(1,.78,.98),pe.castShadow=!0,ee.add(pe),d(a.cheese,0,.01,.05,.6,.6,.035,ee);let me=new Rt(new ln(.5,.045,12,40,Math.PI),a.fry);me.rotation.y=Math.PI/2,me.scale.y=.8,ee.add(me)}}else if(F){let le=new gt;le.position.set(-.02,.06,.1),le.rotation.set(.1,0,.3),je.add(le),d(a.cream,0,-.05,0,.03,.03,.26,le);for(let Gt of[1,-1])f(a.cream,Gt*.025,-.18,0,.036,.036,.036,le);f(a.crisp,0,.22,0,.15,.185,.135,le),f(a.crisp,.01,.08,0,.085,.12,.08,le);for(let Gt=0;Gt<16;Gt++){let Ae=Gt*2.4,en=-.8+1.6*Gt/15,Hn=Math.sqrt(1-en*en);f(Gt%3?a.crisp:a.bun,Math.cos(Ae)*Hn*.137,.22+en*.165,Math.sin(Ae)*Hn*.123,.038,.034,.034,le)}let Kt=new gt;Kt.position.set(0,.1,.13),Kt.rotation.set(.25,0,-.06),Kt.scale.setScalar(1.1),dn.add(Kt),f(a.bun,0,.075,0,.165,.1,.165,Kt),d(a.leaf2,0,.05,0,.178,.172,.024,Kt,null,9),d(a.cheese,0,.025,0,.168,.168,.018,Kt,null,4),d(a.tom,0,.004,0,.158,.158,.02,Kt),d(a.meat,0,-.03,0,.165,.165,.045,Kt),d(a.bun,0,-.08,0,.16,.14,.055,Kt);for(let Gt=0;Gt<14;Gt++){let Ae=Gt*2.4,en=.115*Math.sqrt(Gt/14);f(a.cream,Math.cos(Ae)*en,.075+.1*Math.sqrt(1-(en/.165)**2),Math.sin(Ae)*en,.01,.005,.007,Kt)}let _e=new gt;_e.position.set(-1.02,0,.78),_e.rotation.y=-.25,R.add(_e);let Se=d(a.gloss,0,.2,0,.215,.165,.4,_e);p(a.white,0,.2,.205,.095,_e,[.12,0,0]);let ee=new Rt(new ln(.213,.012,8,40),a.white);ee.rotation.x=Math.PI/2,ee.position.y=.4,_e.add(ee);for(let Gt=0;Gt<19;Gt++){let Ae=Gt*2.4,en=.165*Math.sqrt(Gt/19);_(a.fry,Math.cos(Ae)*en,.45+.07*(Gt*7%5/5),Math.sin(Ae)*en,.046,.32,.046,_e,[Math.sin(Ae)*en*.9,Ae,-Math.cos(Ae)*en*.9])}let pe=new gt;pe.position.set(-.4,0,1.28),pe.rotation.y=.08,R.add(pe),_(a.box,0,.035,0,.6,.07,.36,pe);let me=new Rt(new yi(.25,.25,.035,40),a.bun);me.scale.z=.6,me.position.y=.088,pe.add(me);let cn=new Rt(new yi(.215,.215,.02,40),a.cheese);cn.scale.z=.58,cn.position.y=.108,pe.add(cn);for(let[Gt,Ae]of[[0,0],[.12,.03],[-.12,.02],[.05,-.07],[-.06,.075],[-.05,-.065]])f(a.tom,Gt,.118,Ae,.034,.008,.026,pe);let Ge=new gt;Ge.position.set(.42,0,1.24),R.add(Ge),d(a.wood,0,.025,0,.24,.24,.045,Ge),d(a.cake,0,.125,0,.165,.165,.15,Ge),d(a.cream,0,.125,0,.169,.169,.028,Ge);for(let Gt=0;Gt<9;Gt++){let Ae=Gt/9*Math.PI*2;f(a.cream,Math.cos(Ae)*.13,.205,Math.sin(Ae)*.13,.042,.034,.042,Ge)}f(a.cream,0,.215,0,.09,.05,.09,Ge);let In=new Rt(new qn(.052,.1,16),a.gloss);In.position.y=.28,In.rotation.x=Math.PI,Ge.add(In),f(a.leaf,0,.335,0,.035,.01,.035,Ge);let zn=new gt;zn.position.set(1.04,0,.8),R.add(zn),d(a.tea,0,.22,0,.165,.125,.4,zn),d(a.clear,0,.26,0,.185,.132,.5,zn).castShadow=!1;for(let Gt=0;Gt<16;Gt++){let Ae=Gt*2.4;f(a.pearl,Math.cos(Ae)*(.128+.0015*Gt),.05+.012*Gt,Math.sin(Ae)*(.128+.0015*Gt),.028,.028,.028,zn)}let vt=new Rt(new ln(.185,.014,8,40),a.white);vt.rotation.x=Math.PI/2,vt.position.y=.51,zn.add(vt),d(a.cream,0,.44,0,.172,.166,.06,zn),d(a.gloss,.05,.52,0,.02,.02,.46,zn,[0,0,-.16])}else{let le=new gt;le.rotation.set(.1,0,.38),le.position.set(0,.02,.1),dn.add(le),d(a.steel,0,.1,0,.013,.016,.44,le),_(a.steel,0,.34,0,.085,.035,.014,le);for(let Se=0;Se<4;Se++)_(a.steel,-.033+Se*.022,.395,0,.01,.09,.012,le);d(a.leaf2,0,.44,0,.028,.035,.12,le);for(let[Se,ee,pe,me]of[[0,.54,0,.075],[.07,.5,.01,.06],[-.07,.5,0,.06],[0,.5,.06,.06],[.03,.56,-.03,.05]])f(a.leaf,Se,ee,pe,me,me*.85,me,le);let Kt=new gt;Kt.position.set(.18,.07,.2),je.add(Kt),D.bowl=Kt;let _e=new Rt(new Er([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(Se=>new Ot(...Se)),48),a.white.clone());_e.material.side=Tn,_e.castShadow=_e.receiveShadow=!0,Kt.add(_e);for(let Se=0;Se<22;Se++){let ee=Se*2.4,pe=.235*Math.sqrt(Se/22);f([a.leaf,a.leaf2,a.carrot,a.leaf,a.tom,a.leaf2,a.carrot][Se%7],Math.cos(ee)*pe,.115+.05*(1-Se/22),Math.sin(ee)*pe,.06,.038,.05,Kt,[ee,ee*2,0])}}D.neck=[0,1.44,.46+(F?.12:0)],D.back=1}else{let F=l===2,W=l===3,et=[.86,.98,1.14,1.06][l]+[.08,.07,.05,.1][l]*v,St=[.92,.94,.96,.56][l],ut=[.082,.102,.145,.125][l],ue=[.2,.225,.37,.29][l],Ee=[.05,.07,.2,.06][l],Ie=St+Ee,Te=St-Ee*.4,Ke=.36,dn=W?-.62:-.5;if(B.push(["e",0,Ie,Ke-.05,.32*et*(F?1.22:1),.36*et*(F?1.1:1),.36],["e",0,(Ie+Te)/2-.02*v,-.1,.285*et,(.28+.05*v)*et,.48,.2],["e",0,Te,dn+.02,.28*et,.29*et,.32,.2]),F)for(let ee of[1,-1]){B.push(["e",ee*.145,Ie+.02,Ke+.27,.155,.125,.09,.05]);for(let[pe,me,cn]of[[-.175,.245,.07],[-.285,.185,.066],[-.385,.11,.06]])B.push(["e",ee*.072,Ie+pe,Ke+me,cn,.052,.055,.022])}let je=[0,[1.78,1.82,1.98,1.34][l],[.6,.64,.5,.66][l]];B.push(["c",0,Ie+.12,Ke+.02,.27*et,0,je[1]-.42,je[2]-.12,.27*et,.2]),L.position.set(...je),D.head=Ht(L,l===3?.35+.3*v:l*.18+.1*v,!1,F,l===0?.92:F?.86:1),L.scale.setScalar([1,1.05,1.08,1.05][l]),F&&(D.shades=Qt(L,a.black,a.black)),K=[-.7,St-.56,-1.08,.7,je[1]-.22,.92],Zt=W?-.46:-.4;let le=Ie-.1;ct=(ee,pe,me)=>{let cn=Math.abs(ee),Ge=xn(pe-le+.02,(me-Ke)*1.08)-(F?.17:.165+.03*et),In=xn(ee,(pe-(Ie+.42))*.92,(me-(Ke+.22))*.95)-(F?.36:.4),zn=me>Ke&&!F?xn(cn,(pe-Ie-.1)*.72)-.15:1,vt=Math.min(me-Zt+.12*(pe-St),cn>.1?Ge:1,In,zn);return F&&me>.05&&(vt=Math.min(vt,cn-.215-.12*$t(Ie-.1,Ie+.3,pe))),Math.min(vt,je[1]-.42-pe+(me<.2?.1:0))};let Kt=(ee,pe,me)=>{if(!F||me<.15)return null;let cn=Math.abs(ee);if(cn>.3||pe>Ie+.16)return null;let Ge=Math.exp(-((cn/.02)**2))*$t(Ie+.14,Ie+.02,pe);for(let In of[-.115,-.232,-.337,-.44])Ge=Math.max(Ge,Math.exp(-(((pe-Ie-In-.25*cn*(In>-.2?1:.2))/.02)**2))*$t(.19,.12,cn));return Ge*=.42,[1-Ge*.7,1-Ge,1-Ge]};D.ab=Kt,Ft=(ee,pe,me)=>F&&me>Ke+.02&&Math.abs(ee)<.28&&pe<Ie+.08?.012:me<Zt?.075:.06,Lt=F?[]:[{c:[.1,Ie-.26,Ke+.3],r:[1,0,0],u:[0,.88,.47],s:.066}],Lt.push({c:[0,St+.3,-.2],r:[-1,0,0],u:[0,0,1],s:.085});let _e=[0,0,0,ut*1.55],Se=W?le:le-.02;for(let ee of[1,-1]){let pe=ee*ue,me=l===1,cn=W?ee*.1:F?ee*.05:0,Ge=[[0,0,0,ut*1.5],[cn*.5,-Se*.48,W?-.03:-.04,ut*(F?1.28:1.06)],[cn,-Se+.15,0,ut*.98]],In=Me(E,[pe,Se,Ke-.02],Ge,[cn,-Se+.092,.045,ut*1.32,.088,ut*1.55],{len:F?.03:.035,more:F?[["e",ee*.05,-.16,-.01,.17,.17,.16,.1]]:null});In.userData={k:ee,front:1,ph:me?ee>0?0:Math.PI:0},D.limbs.push(In)}for(let ee of[1,-1]){let pe=ee*ue*.98,me=W?[[0,0,0,ut*1.65],[ee*.04,-.14,-.28,ut*1.2],[ee*.05,-Te+.17,-.56,ut*.9]]:[[0,0,.02,ut*1.9],[0,-Te*.44,.06,ut*1.35],[0,-Te*.62,-.13,ut*.92],[0,-Te+.15,-.1,ut*.88]],cn=W?-.55:-.06,Ge=Me(E,[pe,Te-.04,dn],me,[W?ee*.05:0,-Te+.13,cn,ut*1.25,.085,ut*1.5],{len:.045});Ge.userData={k:ee,ph:l===1&&ee>0?Math.PI:0},D.limbs.push(Ge)}if(D.tail=dt(E,[0,Te+.22*et,dn-.22],W?.4:.44+.03*l,W?.24:.27),W){let ee=_(a.mat,0,.022,-.12,1.28,.045,2.25,R);ee.castShadow=!1,E.position.y=.045;let pe=new gt;pe.position.set(.6,.245,.78),pe.rotation.set(0,-.35,0),R.add(pe);for(let me of[1,-1])d(a.gloss,0,0,me*.15,.2,.2,.11,pe,[Math.PI/2,0,0],8),d(a.gloss,0,0,me*.21,.15,.18,.03,pe,[me*Math.PI/2,0,0],8),p(a.white,0,-.005,me*.228,.095,pe,[0,me<0?Math.PI:0,0]);d(a.steel,0,0,0,.05,.05,.24,pe,[Math.PI/2,0,0])}D.neck=[0,Ie+.16,Ke+.4],D.back=St}let Jt=Es(ts(B,.16),K,.04);D.S=Jt,D.box=K,lt(gn(Jt,0,(F,W,et)=>[ct(F,W,et)>-.03?0:Ft(F,W,et),D.ab?.(F,W,et)]),9,[0,-.45,-.25],E,32),nt(gn(Jt,.016,(F,W,et)=>{let St=ct(F,W,et);return[St,null,.014*$t(.055,.03,St)]}),789519,11012110,.04,Lt,E),D.vest=ct;let Z=(F,W,et)=>{let St=new ti;for(let ue=0;ue<8;ue++){let Ee=ue*Math.PI/4,Ie=ue%2?.3:1;St[ue?"quadraticCurveTo":"moveTo"](...ue?[Math.sin(Ee-Math.PI/8)*.3,Math.cos(Ee-Math.PI/8)*.3,Math.sin(Ee)*Ie,Math.cos(Ee)*Ie]:[0,1])}St.quadraticCurveTo(-.115,.277,0,1);let ut=new Rt(new ri(St,{depth:.1,bevelEnabled:!1}),a.spark);ut.position.set(F,W,.2),ut.scale.setScalar(et),ut.userData.s=et,Et.add(ut)},it=(F,W,et)=>{let St=new ti;St.moveTo(0,-.9),St.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45),St.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);let ut=new Rt(new ri(St,{depth:.25,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:16}),a.heart);ut.position.set(F,W,.2),ut.scale.setScalar(et),ut.rotation.z=-.2,ut.userData.s=et,Et.add(ut)},bt=(F,W,et,St,ut)=>{let ue=new Rt(new jn(ut,.035,.02),F);ue.position.set(W,et,.2),ue.rotation.z=St,ue.userData.s=1,Et.add(ue)};if(ft||l===2&&(Z(1.22,1.84,.18),Z(1.44,1.56,.11)),!ft&&l===5&&(it(1.3,1.9,.125),it(1.5,1.64,.08)),l===0&&(bt(a.dash,1.14,1.96,1.2,.16),bt(a.dash,1.29,1.82,.62,.17),bt(a.dash,1.32,1.64,.05,.14)),!ft&&l===4&&(bt(a.dash,1.12,1.98,1.2,.16),bt(a.dash,1.27,1.84,.62,.17),bt(a.dash,1.3,1.66,.05,.14)),l===1)for(let[F,W,et]of[[-1.22,.95,.26],[-1.34,.8,.32],[-1.2,.64,.22]])bt(a.speed,F,W,-.08,et);As()}let Wt=null,wt=(l=0,v=0,b=0)=>new G(l,v,b);function xe(l,v,b,y){let M=b==="swim"?null:Ni[Wt]||null,E=b==="sleep";st=M?M.head(E):{},b==="full"&&(y*=2.2);let R=new gt,L=new gt,D=new gt,H=new gt;H.rotation.order="YXZ",Xt.add(H),H.add(R),Ct.add(L),R.add(D);let B=b==="sleep"||b==="doze"||b==="full",K=l===2,ct=l===5,Lt=v-.5,Zt=[.295,.325,.43,.37,.44,.56][l]+.03*Lt,Ft=[.265,.3,.345,.365,.55,.78][l]+[.03,.03,.02,.05,.1,.14][l]*Lt+.05*y,Jt=[.235,.265,.3,.33,.5,.7][l]+[.03,.03,.02,.05,.1,.14][l]*Lt+.07*y,Z=[.072,.084,.125,.098,.12,.15][l],it=[.092,.108,.145,.125,.155,.195][l],bt=.33,F=.31,W=.3+.04*(l>=4),et=.28+.04*(l>=4),St={form:l,fat:v,act:b,full:y,body:R,props:L,headG:D,rig:H,limbs:[],sw:Zt+.02,hw:Math.max(.15,Ft*.48),bw:Ft,bd:Jt,A:bt,B:F,la:W,lb:et,up:1,sy:.8,cape:[-.16,.98]};yt=St;let ut=[["e",0,.03,0,Math.max(.24,Ft*.86),.24,Math.max(.22,Jt*.84)],["e",0,.3,Jt*.1,Ft,.36,Jt,.2],["e",0,.68,0,Zt,.3,Math.max(.26,Zt*.78),.22]];if(K)for(let ve of[1,-1]){ut.push(["e",ve*.15,.72,.235,.16,.12,.1,.05]);for(let[Pe,mn]of[[.5,.262],[.385,.262],[.27,.252]])ut.push(["e",ve*.075,Pe,mn,.07,.054,.06,.022])}ut.push(["c",0,.76,0,.24,0,1.02,.02,.25,.2]),D.position.set(0,1.26,.07);let ue=K&&!B&&b!=="swim"&&!M?.noShades;St.head=Ht(D,[0,.15,.2,.35,.9,1.6][l]+.3*Lt,B?"sleep":l>=4||b==="yoga",ue,K?.86:l===0?.92:1),D.scale.setScalar(ct?1.06:1),ue&&(St.shades=Qt(D,a.black,a.black));let Ee=[-Math.max(Zt,Ft)-.14,-.3,-Math.max(Jt,.36)-.12,Math.max(Zt,Ft)+.14,1.08,Jt+.24],Ie=Es(ts(ut,.16),Ee,.038);St.S=Ie;let Te=ct?.3:.02,Ke=.78,dn=St.vest=(ve,Pe,mn)=>{let Pn=Math.abs(ve),ei=xn(Pe-Ke+.03,mn)-(.15+Z*.35),$n=xn(ve*.95,Pe-1.22,mn-.12)-.36,wi=Math.min(Pe-Te-.05*(ve/Ft)**2,Pn>Zt*.55?ei:1,$n);return K&&mn>.05&&(wi=Math.min(wi,Pn-.2-.1*$t(.55,.9,Pe))),wi},je=(ve,Pe,mn)=>{if(!K||mn<.12)return null;let Pn=Math.abs(ve);if(Pn>.28||Pe>.88||Pe<.2)return null;let ei=Math.exp(-((Pn/.02)**2))*$t(.86,.74,Pe);for(let $n of[.585,.445,.33])ei=Math.max(ei,Math.exp(-(((Pe-$n-.25*Pn*($n>.5?1:.2))/.02)**2))*$t(.2,.12,Pn));return ei*=.42,[1-ei*.7,1-ei,1-ei]},le=M?(ve,Pe,mn)=>M.top&&Pe>M.hem(St)-.02||M.pl&&Pe<(M.wt?.(St)??.13):(ve,Pe,mn)=>dn(ve,Pe,mn)>-.03;lt(gn(Ie,0,(ve,Pe,mn)=>[...M&&le(ve,Pe,mn)?[0,null,-.016]:[le(ve,Pe,mn)?0:K&&mn>.1&&Math.abs(ve)<.28&&Pe>.2?.012:.055,je(ve,Pe,mn)]]),9,[0,-.45,-.15],R,32);let Kt=ve=>({c:[ct?0:Ft*.42,ct?.62:.24,ve],r:[1,0,0],u:[0,1,0],s:ct?.12:.085});M||nt(gn(Ie,.016,(ve,Pe,mn)=>{let Pn=dn(ve,Pe,mn);return[Pn,null,.014*$t(.055,.03,Pn)]}),789519,11012110,.036,[...K?[]:[Kt(Jt)],{c:[0,.62,-Zt],r:[-1,0,0],u:[0,1,0],s:.115}],R);let _e=(ve,Pe,mn=8,Pn=tt.arm)=>{let ei=ts(ve,.08),$n=[9,9,9,-9,-9,-9];for(let Jn of ve){let Ko=(bl,Sl)=>{for(let ki=0;ki<3;ki++)$n[ki]=Math.min($n[ki],bl[ki]-Sl-.07),$n[ki+3]=Math.max($n[ki+3],bl[ki]+Sl+.07)};Jn[0]==="e"?Ko(Jn.slice(1,4),Math.max(Jn[4],Jn[5],Jn[6])):(Ko(Jn.slice(1,4),Jn[4]),Ko(Jn.slice(5,8),Jn[8]))}let wi=Es(ei,$n,.03),Jo=gn(wi,0,Pe),Ml=()=>{let Jn=new gt;return H.add(Jn),lt(Jo,mn,[0,-.4,0],Jn,34,Pn),Jn};return Ml.S=wi,Ml},Se=M?.sl||0,ee=M?.pl||0,pe=Math.min(1,Se),me=Math.max(0,Se-1),cn=Math.min(1,ee),Ge=Math.max(0,ee-1),In=(ve,Pe,mn,Pn,ei,$n,wi)=>[-1,0,1].map(Jo=>["e",ve+Jo*Pn*.52,Pe+wi[1]*$n*.62-ei*.1,mn+wi[2]*$n*.62,Pn*.36,Pn*.38,Pn*.42,.025]),zn=K?[["e",0,-W*.5,.035,Z*1.18,.12,Z*1.12,.06]]:[],vt=K?[["e",0,-bt*.45,.03,it*1.12,.15,it*1.1,.07]]:[],Gt=_e([["c",0,.02,0,Z*1.22,0,-W,0,Z],...zn],(ve,Pe)=>pe&&(me||Pe>-W*pe)?[0,null,-.014]:[.04]),Ae=_e([["c",0,0,0,Z,0,-et+.02,0,Z*.88],["e",0,-et-.03,.01,Z*1.12,Z*1.12,Z*1.05],...In(0,-et-.05,.01,Z*1.12,Z,Z*1.1,[0,-.75,.55])],(ve,Pe)=>me&&Pe>-(et-.04)*me?[0,null,-.012]:[ge(.018,.042,$t(-et+.02,-et+.16,Pe))],8,(ve,Pe)=>[$t(-et*.55,-et*.85,Pe),0]),en=_e([["c",0,.03,0,it*1.35,0,-bt,0,it*.98],...vt],(ve,Pe)=>ee&&(Ge||Pe>-bt*cn)?[0,null,-.014]:[.045]),Hn=_e([["c",0,0,0,it*.98,0,-F+.03,0,it*.74]],(ve,Pe)=>Ge&&Pe>-(F-.03)*Ge?[0,null,-.012]:[.038],8,(ve,Pe)=>[$t(-F*.55,-F*.85,Pe),0]),mi=_e([["e",0,-.015,.065,it*1,.072,it*1.45],["c",0,.05,0,it*.74,0,0,.02,it*.7],...In(0,-.02,.065,it,.05,it*1.45,[0,0,1])],()=>[.018],8,tt.foot);for(let ve of[1,-1])St.limbs.push({s:ve,arm:1,u:Gt(),w:Ae(),a:W,b:et,hand:new gt},{s:ve,leg:1,u:en(),w:Hn(),f:mi(),a:bt,b:F});for(let ve of St.limbs)if(ve.hand)ve.hand.position.set(0,-et-.05,.02),ve.w.add(ve.hand);else{let Pe=We(ve.f,0,-.082,.07,.9,[Math.PI/2,0,0]);Pe.scale.z=.5}St.tail=dt(R,[0,.06,-Jt*.84-.02],l>=4?.4:.36,.23),St.tail.rotation.x=-.35,St.neck=[0,.92,.34+(ct?.06:0)],St.back=.5,M&&(St.P={uA:Gt,lA:Ae,uL:en,lL:Hn,ft:mi,la:W,lb:et,A:bt,B:F,ra:Z,rl:it,cw:Zt,sU:pe,sW:me,pU:cn,pW:Ge},St.S=Ie,St.nap=B,bi(St,M,b,E)),St.pose=(M&&b==="fit"?M.pose:Ts[b])(St),As()}let qt=new on,P=wt(),T=wt(),Q=wt(),ht=(l,v,b,y)=>{T.copy(v).sub(b).normalize(),Q.copy(y).addScaledVector(T,-y.dot(T)),Q.lengthSq()<1e-5&&Q.set(1,0,0),Q.normalize(),P.crossVectors(T,Q),qt.makeBasis(P,T,Q),l.quaternion.setFromRotationMatrix(qt),l.position.copy(v)};function Mt(l,v,b,y,M){let E=wt().copy(b).sub(v),R=Yn(E.length(),.12,(l.a+l.b)*.995);E.normalize();let L=(l.a*l.a+R*R-l.b*l.b)/(2*R),D=Math.sqrt(Math.max(0,l.a*l.a-L*L)),H=wt().copy(y).addScaledVector(E,-y.dot(E));H.lengthSq()<1e-5&&H.set(0,0,1),H.normalize();let B=wt().copy(v).addScaledVector(E,L).addScaledVector(H,D),K=wt().copy(v).addScaledVector(E,R);return ht(l.u,v,B,M),ht(l.w,B,K,M),K}function pt(l,v,b){let y=yt,M=y.pose(l,b),E=y.rig,[R=0,L=.7,D=0]=M.at||[];E.position.set(R,L,D),E.rotation.set(...M.R||[0,0,0]),y.body.rotation.set(...M.b||[0,0,0]),y.body.updateMatrix(),E.updateMatrix();let H=new on().copy(E.matrix).invert();for(let B of y.limbs){let K=B.s,ct=K>0?0:1;if(B.arm){let Lt=wt(K*y.sw*.88,y.sy,0).applyMatrix4(y.body.matrix),Zt=M.ha?.[ct],Ft=Zt?wt(...Zt).applyMatrix4(H):wt(...M.h[ct]).add(Lt);Mt(B,Lt,Ft,wt(...M.ep?.[ct]||[K*.6,-.5,-.7]),wt(...M.hf||[0,0,1]))}else{let Lt=wt(K*y.hw,0,0),Zt=M.fa?.[ct],Ft=Zt?wt(...Zt).applyMatrix4(H):wt(...M.f[ct]),Jt=Mt(B,Lt,Ft,wt(...M.kp?.[ct]||[K*.15,.1,1]),wt(0,0,1));B.f.position.copy(Jt),B.f.rotation.set(M.fp?.[ct]||0,K*(M.fy??.16),0)}}return y.hold&&y.hold.quaternion.copy(y.limbs[0].w.quaternion).invert(),M}let se=(l,v,b,y)=>{let M=new gt;if(b.add(M),f(l,0,0,0,v,v,v,M),y)for(let E of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){let R=new Rt(new ln(v*1.002,v*.035,8,40),y);R.rotation.set(...E),M.add(R)}return M},Ut=(l,v=.95,b=2.3)=>{let y=_(a.mat,0,.018,0,v,.036,b,l.props);return y.castShadow=!1,y},Yt=(l,v,b)=>{let y=new gt;l.limbs[0].hand.add(y),y.rotation.x=Math.PI/2+.75,d(a.black,0,0,0,.024,.024,.24,y),d(a.gloss,0,.24,0,.014,.014,.28,y);let M=new Rt(new ln(.17,.016,10,40),a.gloss);M.scale.y=v,M.position.y=.37+.17*v,M.castShadow=!0,y.add(M);for(let E=-3;E<=3;E++){let R=Math.sqrt(1-(E/4)**2);_(a.white,E*.042,.37+.17*v,0,.004,.33*v*R,.004,y),_(a.white,0,.37+.17*v+E*.042*v,0,.33*R,.004,.004,y)}return y},De=(l,v,b,y,M)=>[0,Math.PI].map((E,R)=>{let L=v+E;return[(R?-1:1)*l.hw*.9,-M+.09+y*Math.max(0,Math.cos(L)),b*Math.sin(L)-y*.35*Math.max(0,Math.cos(L))]}),Tt=(l,v,b,y=-.34)=>[Math.PI,0].map((M,E)=>{let R=E?-1:1,L=Math.sin(v+M);return[R*(Math.max(.03,l.bw-l.sw+.1)+.02),y+.22*Math.max(0,L)*b*2.2,.1+b*L]}),jt=(l,v)=>{let b=new gt;l.add(b);let y=new Rt(new Er([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(M=>new Ot(...M)),48),v?a.white.clone():a.gloss.clone());if(y.material.side=Tn,y.castShadow=y.receiveShadow=!0,b.add(y),p(v?a.gloss:a.white,0,.02,.262,.055,b,[-.55,0,0]),v)for(let M=0;M<20;M++){let E=M*2.4,R=.22*Math.sqrt(M/20);f([a.leaf,a.leaf2,a.carrot,a.cream,a.tom,a.leaf2][M%6],Math.cos(E)*R,.105+.05*(1-M/20),Math.sin(E)*R,.058,.038,.05,b,[E,E*2,0])}return b},de=(l,v=.2)=>({f:[1,-1].map(b=>[b*(l.hw+v),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35}),he=(l,v)=>u(l,.65,v),te=(l,v=1.1)=>new hn({color:l,emissive:l,emissiveIntensity:v,roughness:.4}),_t={ink:he(1315864),red:he(11538458),cream:he(15853266),white:u(16052974,.45),gold:a.gold,lime:te(11989018,.55),sole:u(15921388,.5),brown:he(5977120),denim:he(2902900),stitch:he(14721098),matcha:u(9417562,.35,{clearcoat:.5}),coco:he(5212725),straw:he(14727018),pan:u(1842465,.35,{clearcoat:.5}),yolk:u(16758044,.3,{clearcoat:.7}),skin:he(8013092),sage:he(8824938),pearl:u(16774890,.25,{clearcoat:.8})},ae=(l,v,b,y=.03,M=1)=>{let E=l.S.f,R=1.1*M;for(let L=0;L<40;L++){let D=E(v,b,R);if(D<.002||(R-=D*.8*M,R*M<-.6))break}return R+y*M},Fe=(l,v,b,y,M=.03,E=1)=>{let R=[];for(let D=0;D<y.length-1;D++)for(let H=0;H<5;H++){let B=H/5,K=ge(y[D][0],y[D+1][0],B),ct=ge(y[D][1],y[D+1][1],B);R.push([K,ct,ae(l,K,ct,M,E)])}let L=y[y.length-1];return R.push([L[0],L[1],ae(l,L[0],L[1],M,E)]),x(v,R,b,l.body)},q=(l,v,b,y,M=0,E=1)=>{let R=new Rt(new ln(v,b,12,48),l);return R.rotation.x=Math.PI/2,R.position.y=M,R.scale.y=E,R.castShadow=!0,y.add(R),R},Nt=(l,v,b,y,M={})=>{let E=M.hem??.02,R=(L,D,H)=>xn(L*.95,D-1.24,H-.1)-.34;return nt(gn(l.S,M.iso||.022,(L,D,H)=>{let B=Math.min(D-E,R(L,D,H),M.cut?M.cut(L,D,H):1);return[B,null,.014*$t(.055,.03,B)+(M.bump?M.bump(L,D,H):0)]}),v,b,y,M.marks||[],l.body,M.o)},at=(l,v,b,y,M={})=>{let E=M.waist??.12;nt(gn(l.S,M.iso||.016,(B,K,ct)=>[E-K]),v,M.belt??v,.03,[],l.body,M.o);let R=l.P,L=M.loose||.016,D=gn(R.uL.S,L,(B,K)=>[K+R.A*R.pU+(R.pW?.06:0)]),H=R.pW?gn(R.lL.S,L+(M.flare||0),(B,K)=>[K+(R.B-.03)*R.pW]):null;for(let B of l.limbs)B.leg&&(nt(D,v,R.pW?v:b,y,[],B.u,M.o),H&&nt(H,v,b,y,[],B.w,M.o))},mt=(l,v,b,y,M={})=>{let E=l.P,R=M.iso||.02,L=gn(E.uA.S,R,(H,B)=>[B+E.la*E.sU+(E.sW?.06:0)]),D=E.sW?gn(E.lA.S,R,(H,B)=>[B+(E.lb-.04)*E.sW]):null;for(let H of l.limbs)H.arm&&(nt(L,v,E.sW?v:b,y,[],H.u,M.o),D&&nt(D,M.c2??v,b,y,[],H.w,M.o))},Bt=(l,v,b={})=>{let y=l.P.rl,M=b.hi||.05,E=ts([["e",0,-.012,.07,y*1.1,.078,y*1.6],["c",0,M+.03,-.005,y*.92,0,0,0,y*.92]],.08),R=gn(Es(E,[-y*1.5,-.14,-y*1.5,y*1.5,M+.2,y*2.4],.028),0,(L,D)=>[M-D]);for(let L of l.limbs)if(L.leg){for(let D of L.f.children)D.visible=!1;if(nt(R,v,b.trim??v,.02,[],L.f,b.o),f(b.sole||_t.sole,0,-.07,.072,y*1.24,.04,y*1.76,L.f),b.lace)for(let D=0;D<3;D++)x(_t.white,[[-.05,.06-D*.016,.07+D*.052],[0,.072-D*.016,.075+D*.052],[.05,.06-D*.016,.07+D*.052]],.009,L.f);b.tip&&f(_t.sole,0,-.02,.07+y*1.15,y*.72,.042,y*.48,L.f)}},kt=(l,v)=>{for(let b of l.limbs)b.arm&&v(b.hand,b.s,b)},we=(l,v)=>{for(let b of l.limbs)b.leg&&v(b)},Xe=l=>{let v=new gt;return l.headG.add(v),v},pn=(l,v,b,y,M,E,R,L)=>{let D=new gt;D.position.set(b,y,M),L&&D.rotation.set(...L),R.add(D);for(let H=0;H<5;H++){let B=H/5*6.283;f(l,Math.cos(B)*E*.6,Math.sin(B)*E*.6,0,E*.48,E*.48,E*.16,D)}return f(v,0,0,E*.12,E*.26,E*.26,E*.18,D),D},Oe=(l,v,b={})=>(y,M)=>{let E=Math.sin(y*2.2)*M;return{at:[.012*E,.69+.01*E,0],f:[1,-1].map(R=>[R*(l.hw+.05),-.6,0]),h:v(y,M,E),ep:b.ep||[[.8,-.8,-.1],[-.8,-.5,-.4]],b:[0,.03+.03*E,.015*E],hr:[-.04,-.08+.04*Math.sin(y*.9)*M,.05+.03*E],mo:b.mo??.08}},An=l=>-Math.max(.04,l.bw-l.sw+.08),Dn=l=>Math.max(0,l.bd-.34),Pr=(l,v,b={})=>{let y=new gt;return l.add(y),d(v,0,0,0,.088,.07,.2,y),d(a.clear,0,.03,0,.098,.072,.27,y).castShadow=!1,b.foam&&d(_t.cream,0,.105,0,.09,.088,.035,y),q(_t.white,.098,.008,y,.165),b.straw&&d(b.straw,.02,.2,0,.012,.012,.3,y,[0,0,-.15]),y},Ni={hoodie:{top:1,sl:2,pl:2,hem:()=>-.06,no:"crown phones cape glasses",noShades:1,head:l=>l?{}:{band:null,hood:1513243,rim:2434347},wear(l){let v=(b,y,M)=>M>0?.02*$t(.03,0,Math.max(Math.abs(b)-.21+.25*Math.max(0,y-.15),Math.abs(y-.17)-.11)):0;at(l,6974323,4868946,.04,{loose:.03}),Nt(l,1513243,789519,.05,{hem:-.06,iso:.032,bump:v,marks:[{c:[0,.43,l.bd],r:[1,0,0],u:[0,1,0],s:.075},{c:[0,.56,-l.P.cw],r:[-1,0,0],u:[0,1,0],s:.14}]}),mt(l,1513243,789519,.045,{iso:.03});for(let b of[1,-1]){Fe(l,_t.red,.011,[[b*.07,.86],[b*.095,.7],[b*.105,.52]],.05);let y=.5;f(_t.red,b*.105,y,ae(l,b*.105,y,.05),.016,.026,.016,l.body)}we(l,b=>x(_t.red,[[b.s*(l.P.rl*1.34+.02),-.02,0],[b.s*(l.P.rl*1.16+.03),-l.P.A*.5,0],[b.s*(l.P.rl*.98+.03),-l.P.A,0]],.012,b.u)),Bt(l,11538458,{lace:1,hi:.06})},pose:l=>Oe(l,(v,b,y)=>[[.27+.05*Math.sin(v*7)*b,.34,.16],[An(l),-.36,.18+Dn(l)]])},matcha:{top:1,sl:.55,pl:2,hem:l=>l.form>3?.22:.4,wt:l=>l.form>3?.24:.3,no:"",head:()=>({band:15853266}),wear(l){let v=l.form>3,b=v?.22:.4;at(l,8166750,6982222,.03,{waist:v?.24:.3,belt:6982222}),Nt(l,10139774,15853266,.02,{hem:b}),mt(l,10139774,15853266,.022),Bt(l,16052196,{trim:8824938,hi:.09,sole:_t.cream}),Fe(l,_t.cream,.01,[[-.18,.62],[0,.55],[.18,.62]],.035),p(_t.cream,0,.68,ae(l,0,.68,.032),.045,l.body),pn(_t.pearl,_t.yolk,-.4,.36,.22,.075,Xe(l),[0,-.7,0])},prop(l){let v=Pr(l.hold,_t.matcha,{foam:1,straw:_t.sage});v.position.set(0,.03,.12),p(_t.cream,0,.02,.094,.032,v);let b=new gt;b.position.set(-l.sw-.42,.22,-.15),l.props.add(b),d(_t.sage,0,0,0,.17,.17,.8,b,[0,0,Math.PI/2]).position.y=-.05;for(let y of[1,-1])d(_t.cream,y*.22,-.05,0,.176,.176,.05,b,[0,0,Math.PI/2]);b.scale.setScalar(.7),b.position.y=.155},pose:l=>Oe(l,(v,b,y)=>[[.16,.02+.03*y,.34+Dn(l)*.8],[An(l),-.38,.16]],{ep:[[.9,-.8,-.2],[-.9,-.3,-.5]]})},cafe:{top:1,sl:2,pl:2,hem:()=>0,no:"crown phones",head:()=>({band:null}),wear(l,v){let b=l.P;at(l,3877410,2891545,.03),Nt(l,15787992,14273461,.012,{hem:0,o:{pat:"bc=mix(bc,vec3(.45,.05,.06),step(.62,sin(vB.y*62.))*step(vE,9.));"}}),mt(l,15787992,14273461,.02,{o:{pat:"bc=mix(bc,vec3(.45,.05,.06),step(.62,sin(vB.y*62.)));"}});let y=l.bw*.82+.03;nt(gn(l.S,.046,(E,R,L)=>[Math.min(L-.02,R+.16,ge(y,.17,$t(.52,.66,R))-Math.abs(E),.8-R)]),2902900,2375786,.016,[{c:[0,.66,l.bd*.9],r:[1,0,0],u:[0,1,0],s:.062}],l.body,{pat:"bc*=.90+.16*fract(sin(dot(floor(vB.xy*130.),vec2(12.9,78.2)))*43758.5);"}),Fe(l,_t.stitch,.0045,[[-l.bw*.42,.34],[l.bw*.42,.34]],.056);for(let E of[1,0,-1])Fe(l,_t.stitch,.0045,[[E*l.bw*.42,.34],[E*l.bw*.4,.1]],.056);for(let E of[1,-1])Fe(l,_t.brown,.02,[[E*.15,.79],[E*.19,.9]],.045),f(a.gold,E*.145,.765,ae(l,E*.145,.765,.055),.02,.02,.012,l.body);if(!v){let E=Xe(l);E.position.set(.1,.47,-.03),E.rotation.z=-.2,f(_t.red,0,.03,0,.4,.11,.39,E),f(_t.red,.06,.06,0,.33,.1,.33,E),d(_t.red,.03,.17,0,.014,.02,.07,E)}let M=Xe(l);q(_t.red,.43,.075,M,-.53,.96).rotation.x=Math.PI/2+.14,_(_t.red,.17,-.72,.45,.15,.3,.045,M,[-.12,.25,.18]),_(_t.red,.05,-.7,.48,.13,.24,.045,M,[-.12,.1,-.16]),Bt(l,5977120,{hi:.05,trim:3874832})},prop(l){let v=l.hold,b=new gt;b.position.set(0,.03,.13),v.add(b),d(_t.white,0,.02,0,.105,.072,.12,b);let y=new Rt(new ln(.045,.012,8,24),_t.white);y.position.set(.11,.02,0),b.add(y),d(_t.white,0,-.05,0,.15,.12,.018,b),d(_t.brown,0,.078,0,.098,.098,.008,b),p(_t.cream,0,.086,0,.055,b,[-Math.PI/2,0,0])},pose:l=>Oe(l,(v,b,y)=>[[.17,.06+.02*y,.36+Dn(l)*.8],[An(l),-.38,.16]],{ep:[[.9,-.8,-.2],[-.9,-.3,-.5]]})},avo:{top:1,sl:2,pl:2,hem:()=>-.2,no:"crown phones cape bow medal",noShades:1,head:l=>l?{}:{band:null,hood:4156194,rim:13229178},wear(l,v){let y=l.bw,M="bc*=.86+.24*ns2(vB*16.);",E={mat:{roughness:.8}};at(l,4156194,4156194,0,{loose:.03});let R=.36,L=y*.8;Nt(l,4156194,4156194,0,{hem:-.19,iso:.04,o:{pat:`if(vO.z>.02){float q=length(vec2(vB.x/${L.toFixed(3)},(vB.y-${R})/${.44}));bc=mix(vec3(.80,.84,.34),bc,smoothstep(.97,1.0,q));bc=mix(vec3(.93,.90,.55),bc,smoothstep(.70,.95,q));}`}}),mt(l,4156194,3035158,.03,{iso:.03}),Bt(l,3035158,{sole:_t.brown,hi:.07});let H=.15+.1*(y-.26),B=.3;if(f(_t.skin,0,B,ae(l,0,B,.01),H,H*1.12,.1,l.body),f(a.glint,-H*.35,B+H*.45,ae(l,0,B,.098),.022,.034,.006,l.body,[0,0,.5]),!v){let K=Xe(l);d(_t.brown,0,.54,-.02,.026,.034,.13,K),f(a.leaf2,.11,.62,-.02,.13,.028,.065,K,[0,.2,.35])}},pose:l=>Oe(l,(v,b,y)=>[[.34,.3+.05*Math.sin(v*6)*b,.08],[-.34,.3-.05*Math.sin(v*6)*b,.08]],{ep:[[1,-.6,-.2],[-1,-.6,-.2]],mo:.12})},sea:{top:1,sl:.8,pl:1.7,hem:()=>.06,no:"glasses phones crown",noShades:1,head:()=>({band:null}),wear(l,v){let b=(M,E,R)=>`{vec2 q=vec2(vB.x+vB.z*.6,vB.y)*${R};vec2 c=floor(q);vec2 f=fract(q)-.5-(.22*(vec2(fract(sin(dot(c,vec2(12.9,78.2)))*43758.5),fract(sin(dot(c,vec2(39.3,11.1)))*24634.6))-.5));float an=atan(f.y,f.x),R=length(f),pt=.27+.09*cos(an*5.);bc=mix(${M},bc,smoothstep(pt-.03,pt+.02,R));bc=mix(${E},bc,smoothstep(.075,.095,R));}`;at(l,1006179,14921802,.035,{loose:.065,flare:.01,waist:.14,belt:14921802,o:{pat:"{float y=vB.y*11.;float b=fract(y),n=mod(floor(y),3.);float a=atan(vB.x,vB.z)*4.;if(n<.5)bc=mix(vec3(.80,.48,.10),bc,smoothstep(.10,.16,abs(b-.5-.22*abs(fract(a)*2.-1.)+.11)));else if(n<1.5)bc=mix(vec3(.90,.82,.62),bc,smoothstep(.16,.20,length(vec2(fract(a)-.5,(b-.5)*.9))));else bc=mix(vec3(.80,.48,.10),bc,step(.08,abs(b-.5)));}"}}),Nt(l,12986930,10229280,.012,{hem:.06,iso:.036,cut:(M,E,R)=>R>.05?Math.abs(M)+.3*(.58-E)+(E<.58?.5:0)-0:1,o:{pat:b("vec3(.96,.88,.70)","vec3(.93,.60,.12)","5.6")}}),mt(l,12986930,10229280,.02,{iso:.036,o:{pat:b("vec3(.96,.88,.70)","vec3(.93,.60,.12)","5.6")}}),Fe(l,_t.red,.007,[[0,.58],[0,.08]],.048);for(let M of[.48,.34,.2])f(_t.pearl,.012,M,ae(l,0,M,.055),.018,.018,.009,l.body);let y=Xe(l);l.nap||Qt(y,a.black,a.gold),pn(_t.pearl,_t.yolk,.36,.4,.17,.11,y,[-.1,.55,0]),pn(a.heart,_t.yolk,.47,.26,.12,.07,y,[0,.8,0])},prop(l){let v=l.hold,b=new gt;b.position.set(0,.05,.13),v.add(b),f(_t.coco,0,0,0,.15,.165,.15,b),d(_t.cream,0,.125,0,.088,.11,.05,b),d(a.clear,0,.153,0,.07,.07,.004,b),d(a.gloss,.03,.24,0,.012,.012,.22,b,[0,0,-.2]),pn(_t.pearl,_t.yolk,-.07,.16,.05,.055,b,[-.8,0,0])},pose:l=>Oe(l,(v,b,y)=>[[.2,.04+.02*y,.34+Dn(l)*.8],[-.34,.3+.04*Math.sin(v*5)*b,.1]],{ep:[[.9,-.8,-.2],[-1,-.5,-.2]],mo:.12})},chef:{top:1,sl:2,pl:2,hem:()=>-.06,no:"crown phones",head:()=>({band:16052974}),wear(l,v){at(l,1776416,1776416,0,{loose:.028,o:{pat:"{float a=atan(vB.x,vB.z)*.12;vec2 q=floor(vec2(a*52.,vB.y*34.));bc=mix(bc,vec3(.62),.55*mod(q.x+q.y,2.));}"}}),Nt(l,16052974,11538458,.02,{hem:-.06,iso:.032}),mt(l,16052974,11538458,.03,{iso:.026}),Fe(l,_t.red,.009,[[.15,.8],[.16,.55],[.17,0]],.044);for(let y of[.6,.46,.32,.18])for(let M of[-.05,.1])f(a.black,M,y,ae(l,M,y,.044),.02,.02,.012,l.body);p(_t.red,-.17,.62,ae(l,-.17,.62,.038),.035,l.body,[0,-.3,0]);let b=Xe(l);q(_t.red,.42,.062,b,-.53,.96).rotation.x=Math.PI/2+.14;for(let y of[1,-1]){let M=new Rt(new qn(.075,.21,14),_t.red);M.position.set(y*.09,-.66,.47),M.rotation.z=y*.45,M.castShadow=!0,b.add(M)}if(f(_t.red,0,-.58,.48,.06,.055,.05,b),!v){let y=Xe(l);y.position.set(0,.42,-.05),y.rotation.set(-.08,0,.05),d(_t.white,0,.07,0,.285,.275,.2,y,null,40),f(_t.white,0,.25,0,.35,.15,.34,y);for(let M=0;M<7;M++){let E=M/7*6.283;f(_t.white,Math.cos(E)*.22,.24,Math.sin(E)*.21,.17,.16,.17,y)}q(_t.red,.283,.012,y,.02)}Bt(l,1776416,{hi:.04})},prop(l){let v=l.hold,b=new gt;b.position.set(0,.02,.05),b.rotation.set(.1,0,0),v.add(b),d(_t.pan,0,0,.13,.02,.024,.3,b,[Math.PI/2,0,0]),d(_t.pan,0,.01,.46,.2,.17,.05,b,null,40),q(_t.pan,.2,.012,b,.035).position.z=.46;let y=new gt;y.position.set(0,.05,.46),b.add(y),f(_t.pearl,0,0,0,.13,.014,.115,y),f(_t.pearl,.07,0,.05,.07,.012,.06,y),f(_t.yolk,-.01,.018,0,.05,.034,.05,y),l.egg=y},pose:l=>{let v=Oe(l,(b,y,M)=>{let E=b*.55%1;return[[.24,-.02+.1*(y*$t(0,.12,E)*$t(.34,.16,E)),.26+Dn(l)*.8],[An(l),-.38,.16]]},{ep:[[.9,-.8,-.3],[-.9,-.3,-.5]]});return(b,y)=>{let M=b*.55%1,E=Yn((M-.12)/.42,0,1)*y;return l.egg&&(l.egg.position.y=.05+2*E*(1-E),l.egg.rotation.x=E*Math.PI*2),v(b,y)}}},muay:{top:0,sl:0,pl:.72,hem:()=>9,wt:()=>.19,no:"crown phones cape",head:()=>({band:null}),wear(l,v,b){at(l,11799832,15774760,.05,{loose:.06,waist:.17,belt:15774760,iso:.03,o:{mat:{roughness:.32,sheen:.6,clearcoat:.25}}}),p(a.gold,0,0,ae(l,0,0,.035),.085,l.body),we(l,R=>{x(a.gold,[[R.s*(l.P.rl*1.36+.05),.02,0],[R.s*(l.P.rl*1.28+.065),-l.P.A*.35,0],[R.s*(l.P.rl*1.16+.07),-l.P.A*.66,0]],.016,R.u);for(let L=0;L<4;L++)q(_t.white,l.P.rl*.86+.03,.02,R.w,-l.P.B+.06+L*.03)});for(let R of l.limbs)R.arm&&(q(_t.red,l.P.ra*1.12+.035,.024,R.u,-l.P.la*.48),q(a.gold,l.P.ra*1.12+.036,.01,R.u,-l.P.la*.48+.03));let M=Xe(l),E=[];for(let R=0;R<=40;R++){let L=R/40*6.283,D=Math.sin(L)*.49,H=Math.cos(L)*.46;E.push([D,.268+.1*H-.06*Math.abs(D),H])}if(!v){let R=E.map(([L,D,H])=>[L*.99,D+.045,H*.99]);x(_t.red,E,.036,M),x(a.gold,R,.016,M),x(a.gold,E.map(([L,D,H])=>[L*1.02,D-.042,H*1.02]),.012,M),x(_t.red,[[0,.22,-.47],[.03,.18,-.62],[.05,0,-.68],[.03,-.16,-.66]],.03,M),f(a.gold,.03,-.2,-.66,.035,.06,.035,M);for(let L of[-1,0,1])f(a.gold,L*.11,.3+(L?0:.012),.475-Math.abs(L)*.02,.03,.038,.016,M)}["fit","ready","cheer","hiit","run","other","dance"].includes(b)&&kt(l,(R,L)=>{f(a.gloss,0,-.03,.02,.155,.165,.165,R),f(a.gloss,L*-.1,0,.1,.06,.09,.06,R),d(_t.white,0,.12,0,.105,.115,.08,R),p(a.gold,0,-.03,.183,.055,R)})},pose:l=>(v,b)=>{let y=Math.abs(Math.sin(v*4.5))*b,M=Math.sin(v*4.5)*b,E=.32+Dn(l);return{at:[.02*M,.67+.035*y,0],f:[[l.hw+.08,-.58,.14],[-l.hw-.08,-.58,-.12]],h:[[0,.1+.02*M,E],[.02,.04-.02*M,E-.02]],ep:[[.95,-.7,-.3],[-.95,-.7,-.3]],b:[.06,.1*M,0],hr:[0,-.06,.03*M],mo:.05}}},night:{top:1,sl:2,pl:2,hem:()=>0,no:"glasses crown",noShades:1,head:()=>({band:2105639}),wear(l,v){let b=l.P;at(l,1052950,1052950,0,{loose:.014}),Nt(l,2369070,11989018,.014,{hem:0,iso:.03,o:{mat:{roughness:.38,sheen:.5},pat:"{float d=vB.y-.44-.30*abs(vB.x);bc=mix(bc,vec3(.47,.86,.03),smoothstep(-.008,.008,d));}"}}),mt(l,2369070,11989018,.02,{iso:.024,o:{mat:{roughness:.38}}});for(let M of[1,-1])Fe(l,a.glint,.012,[[-l.bw*.8,.3],[0,.3],[l.bw*.8,.3]],.04,M);Fe(l,a.steel,.008,[[0,.84],[0,.02]],.04),p(a.glint,-.17,.38,ae(l,-.17,.4,.04),.038,l.body,[0,-.3,0]),we(l,M=>{x(_t.lime,[[M.s*(b.rl*1.34+.014),0,0],[M.s*(b.rl*1.16+.018),-b.A*.5,0],[M.s*(b.rl*.98+.018),-b.A,0]],.01,M.u),x(_t.lime,[[M.s*(b.rl*.98+.018),0,0],[M.s*(b.rl*.74+.022),-b.B+.05,0]],.01,M.w)});let y=l.limbs[2];if(q(_t.lime,b.ra*1.1+.05,.022,y.u,-b.la*.5),kt(l,(M,E,R)=>{E>0&&(q(a.black,b.ra*.92+.045,.02,R.w,-b.lb+.05),_(te(3725823,.9),0,-b.lb+.05,b.ra*.92+.07,.07,.06,.012,R.w))}),!l.nap){let M=Xe(l),E=new Rt(new ji(.475,40,14,Math.PI*.5-.95,1.9,Math.PI*.5-.3,.36),u(16734751,.08,{clearcoat:1,metalness:.55,side:Tn}));E.position.set(0,-.015,.065),E.scale.set(1,1,1.02),E.castShadow=!0,M.add(E);let R=[];for(let L=-9;L<=9;L++){let D=L/9*.95;R.push([Math.sin(D)*.478*Math.cos(.3),-.015+.475*Math.sin(.3),.065+Math.cos(D)*.485*Math.cos(.3)])}x(a.black,R,.016,M)}Bt(l,11989018,{trim:1315864,lace:1,hi:.05})},pose:l=>(v,b)=>{let y=v*6*b+.6;return{at:[0,.7+.035*Math.abs(Math.sin(y)),0],f:De(l,y,.1,.17,.7),h:Tt(l,y,.2,-.22),b:[.05,.07*Math.sin(y),0],hr:[-.03,-.06,.02*Math.sin(y)],mo:.09}}},racer:{top:1,sl:2,pl:2,hem:()=>-.2,no:"",noShades:0,head:()=>({band:1315864}),wear(l,v){let b=l.P,y={mat:{roughness:.42,sheen:.4,clearcoat:.2},pat:`{float a=abs(vB.x);float s=${(l.bw*.62).toFixed(3)}+.10*sin(vB.y*3.);bc=mix(bc,vec3(.012,.012,.016),smoothstep(s-.006,s+.006,a));bc=mix(bc,vec3(.88),smoothstep(.022,.016,abs(a-s)));float h=vB.y-.60;bc=mix(bc,vec3(.88),smoothstep(.044,.038,abs(h))*step(a,s));}`};at(l,11799832,1315864,.03,{loose:.02,o:{mat:{roughness:.42,clearcoat:.2}}}),Nt(l,11799832,11799832,0,{hem:-.19,iso:.026,o:y}),mt(l,11799832,1315864,.03,{iso:.02,o:{mat:{roughness:.42,clearcoat:.2}}}),nt(gn(l.S,.04,(E,R)=>[.042-Math.abs(R-.17)]),1315864,1315864,0,[],l.body),_(a.steel,0,.17,ae(l,0,.17,.05),.11,.075,.025,l.body),Fe(l,a.steel,.007,[[0,.88],[0,.24]],.034),p(a.gold,.14,.44,ae(l,.14,.44,.032),.05,l.body,[0,.2,0]),_(_t.white,-.14,.44,ae(l,-.14,.44,.03),.13,.055,.01,l.body,[0,-.25,0]),_(_t.red,-.14,.44,ae(l,-.14,.44,.036),.09,.016,.008,l.body,[0,-.25,0]),we(l,E=>x(_t.white,[[E.s*(b.rl*1.34+.014),0,0],[E.s*(b.rl*1.16+.02),-b.A*.5,0],[E.s*(b.rl*.98+.02),-b.A,0]],.018,E.u));for(let E of l.limbs)E.arm&&(x(_t.white,[[E.s*(b.ra*1.22+.012),0,0],[E.s*(b.ra+.02),-b.la,0]],.015,E.u),q(_t.ink,b.ra*.9+.03,.026,E.w,-b.lb+.05));let M=Xe(l);q(_t.ink,.41,.055,M,-.55,.95),Bt(l,1315864,{hi:.11,trim:11538458,sole:_t.ink})},prop(l){let v=new gt,b=1;v.position.set(-Math.max(l.bw,l.sw)-.2,.24,.2),v.rotation.set(-.15,-.45,.1),v.scale.setScalar(.88),l.body.add(v),f(a.gloss,0,0,0,.25,.25,.28,v),f(a.gloss,0,-.1,.08,.22,.16,.24,v),f(u(1381916,.05,{clearcoat:1,metalness:.6}),0,.03,.07,.235,.095,.235,v),x(_t.white,[[0,.252,.12],[0,.256,0],[0,.2,-.2]],.022,v);for(let y of[1,-1])x(a.gold,[[y*.06,.238,.14],[y*.06,.246,0],[y*.06,.19,-.2]],.01,v),d(a.steel,y*.245,.03,.04,.035,.035,.02,v,[0,0,Math.PI/2]);p(_t.white,0,-.13,.318,.055,v)},pose:l=>Oe(l,(v,b,y)=>[[.25,.38+.03*y,.16],[-Math.max(l.bw-l.sw,0)-.26,-.3,.26]],{ep:[[.9,-.7,-.1],[-1,.2,-.4]]})},champ:{top:1,sl:2,pl:2,hem:()=>.04,no:"phones cape medal crown",noShades:0,head:()=>({band:14721056}),wear(l,v,b){let y=l.P,M={mat:{roughness:.25,sheen:.8,clearcoat:.35}};at(l,16052974,14721056,.03,{loose:.03}),Nt(l,11799832,15774760,.046,{hem:.04,iso:.036,marks:[],o:{...M,pat:"{float a=abs(vB.x);bc=mix(vec3(.80,.46,.04),bc,smoothstep(.0,.008,abs(vB.y-.62-.5*a)-.030));}"}}),mt(l,14721056,11799832,.04,{iso:.03,o:M}),Fe(l,a.gold,.009,[[0,.88],[0,.22]],.046),p(a.gold,0,.58,ae(l,0,.58,-.05,-1),.13,l.body,[0,Math.PI,0]),nt(gn(l.S,.05,(L,D)=>[.068-Math.abs(D-.13)]),1315864,15774760,.01,[],l.body);let E=ae(l,0,.13,.055),R=new gt;R.position.set(0,.13,E),l.body.add(R),d(a.gold,0,0,0,.165,.175,.035,R,[Math.PI/2,0,0],48),q(a.gold,.15,.014,R).rotation.x=0,d(a.gloss,0,0,.016,.125,.125,.012,R,[Math.PI/2,0,0],48),p(a.gold,0,0,.026,.082,R);for(let L of[1,-1]){let D=L*Math.min(.3,l.bw*.78),H=ae(l,D,.13,.05);d(a.gold,D,.13,H,.075,.082,.03,l.body,[Math.PI/2,0,-L*.5]),f(a.heart,D+L*.008,.13,H+.02,.03,.03,.014,l.body)}if(!v){let L=Xe(l);for(let D of[1,-1])for(let H=0;H<8;H++){let B=.3+H*.26,K=Math.sin(B)*.5,ct=Math.cos(B)*.47,Lt=.3+.1*ct-.05*K;f(a.gold,D*K,Lt+.03,ct,.028,.07,.016,L,[-.5,D*B,D*-.75]),f(a.gold,D*K*1.01,Lt-.035,ct*1.01,.026,.058,.015,L,[.5,D*B,D*-2.1])}f(a.heart,0,.33,.49,.04,.046,.022,L)}if(Bt(l,14721056,{lace:1,hi:.08,o:M}),b==="fit")for(let L=0;L<9;L++){let D=new ti;for(let B=0;B<8;B++){let K=B*Math.PI/4,ct=B%2?.28:1;D[B?"lineTo":"moveTo"](Math.sin(K)*ct,Math.cos(K)*ct)}let H=new Rt(new ri(D,{depth:.1,bevelEnabled:!1}),a.spark);H.userData={orb:L/9,s:.055+.03*(L%3)},Et.add(H)}},pose:l=>Oe(l,(v,b,y)=>[[.34,.32+.04*Math.sin(v*3)*b,.06],[An(l)-.04,-.34,.2]],{ep:[[1,-.4,-.3],[-1,.1,-.5]],mo:.11})}};function bi(l,v,b,y){v.wear(l,y,b),b==="fit"&&v.prop&&(l.hold=new gt,l.limbs[0].hand.add(l.hold),v.prop(l))}let Ts={cheer:l=>(v,b)=>{let y=v*5.4,M=Math.abs(Math.sin(y))*b,E=l.la+l.lb,R=.1*Math.sin(y*2)*b;return{at:[0,.69+.15*M,0],f:[1,-1].map(L=>[L*(l.hw+.06+.06*M),-.6+.05*M,-.06*M]),fp:[.5*M,.5*M],h:[1,-1].map(L=>[L*(.36+R*L),E*.74,.1]),ep:[[1,-.3,-.2],[-1,-.3,-.2]],b:[-.05,.08*Math.sin(y/2)*b,0],hr:[-.1,-.04,.08*Math.sin(y/2)*b],mo:.14}},hungry:l=>{Ut(l,1.5,1.5);let v=jt(l.props),b=.5+.78*l.bd,y=.74;return(M,E)=>{let R=Math.sin(M*1.3)*E,L=Math.max(0,Math.sin(M*.7))**4*E;return v.position.set(0,y+.05*L,b),v.rotation.set(.34,0,.05*R),{at:[0,.24,-.16],...de(l),h:[],ha:[1,-1].map(D=>[D*.25,y+.01+.05*L,b-.06]),ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,0,.03*R],hr:[-.06-.08*L,0,.17],slow:1,mo:-.02}}},full:l=>{Ut(l,1.5,1.5);let v=l.props,b=new gt;b.position.set(-.98,0,.74),b.rotation.y=.3,v.add(b),d(a.gloss,0,.17,0,.18,.14,.34,b),p(a.white,0,.17,.172,.08,b,[.12,0,0]);for(let E=0;E<6;E++)_(a.fry,Math.cos(E*2.4)*.09,.36,Math.sin(E*2.4)*.09,.042,.26,.042,b,[.15*Math.sin(E),E,.15*Math.cos(E)]);let y=d(a.white,.96,.025,.76,.25,.19,.04,v);f(a.cream,.92,.06,.76,.13,.02,.03,v,[0,.5,0]),f(a.crisp,1.02,.07,.72,.06,.045,.05,v);let M=new gt;return M.position.set(.62,0,1.12),v.add(M),d(a.tea,0,.1,0,.12,.105,.16,M),d(a.clear,0,.22,0,.145,.105,.42,M).castShadow=!1,d(a.gloss,.04,.42,0,.016,.016,.38,M,[0,0,-.2]),(E,R)=>{let L=Math.sin(E*1.5)*R;return{at:[0,.25,-.1],R:[-.2,0,0],...de(l,.24),h:[1,-1].map((D,H)=>[-D*(l.sw*.88-.2),-.42+.02*(H?L:-L),l.bd+.1+.03*L]),ep:[[1,.1,-.1],[-1,.1,-.1]],hr:[.06,.05,-.07+.03*L],slow:1,mo:.02+.05*Math.max(0,L),breathe:.03*L,tail:.2}}},eat:l=>{Ut(l,1.5,1.5);let v=jt(l.props,1),b=.46+.8*l.bd,y=.66,M=new gt;l.props.add(M),d(a.steel,0,.1,0,.012,.015,.36,M),_(a.steel,0,.3,0,.075,.035,.013,M);for(let E=0;E<3;E++)_(a.steel,-.026+E*.026,.35,0,.011,.08,.011,M);return f(a.leaf,0,.41,0,.06,.05,.055,M),f(a.leaf2,.03,.44,.01,.04,.035,.04,M),(E,R)=>{let L=R?$t(-.2,.7,Math.sin(E*1.9)):.6;v.position.set(-.12,y,b),v.rotation.set(.26,0,0);let D=[ge(.3,.24,L),ge(y+.12,1.02,L),ge(b+.02,.62+.3*l.bd,L)];return M.position.set(D[0]-.03,D[1],D[2]+.06),M.rotation.set(ge(.5,-.1,L),0,ge(.9,.42,L)),{at:[0,.24,-.16],...de(l),h:[],ha:[D,[-.34,y-.02,b-.04]],ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,.04*L,0],hr:[-.02+.05*L,-.04,.05*Math.sin(E*1.9)*R],mo:L>.8?.1*Math.abs(Math.sin(E*11)):.03}}},run:l=>(v,b)=>{let y=v*9.5*b+.6,M=De(l,y,.34,.3,.7);return{at:[0,.7+.07*Math.abs(Math.sin(y))*1,0],f:M,fp:[0,Math.PI].map(E=>.7*Math.max(0,-Math.sin(y+E))-.2),h:Tt(l,y,.3,-.26),b:[.15,.1*Math.sin(y),0],hr:[-.08,-.1,0],mo:.1,lines:1}},walk:l=>{let v=new gt;return l.limbs[2].hand.add(v),d(a.gloss,0,-.02,.03,.055,.055,.22,v),d(a.white,0,.11,.03,.035,.045,.05,v),(b,y)=>{let M=b*4.6*y+.6;return{at:[0,.7+.025*Math.abs(Math.sin(M)),0],f:De(l,M,.22,.13,.7),h:Tt(l,M,.16,-.42),b:[.03,.07*Math.sin(M),.02*Math.sin(M)],hr:[0,-.1,.04*Math.sin(M)]}}},hike:l=>{let v=new gt;v.position.set(0,.52,-Math.max(l.bd,.32)*.9-.1),l.body.add(v),f(a.gloss,0,0,0,.3,.36,.18,v),f(a.red,0,-.1,-.13,.2,.16,.09,v);let b=d(a.fry,0,.38,0,.09,.09,.58,v,[0,0,Math.PI/2]);for(let E of[1,-1])x(a.red,[[E*.2,.22,.02],[E*.24,.36,.3],[E*.25,.18,.52+(l.form===5?.1:0)]],.022,v);let y=new gt;l.props.add(y),d(a.wood,0,0,0,.02,.024,1.35,y),f(a.wood,0,.68,0,.035,.035,.035,y);let M=f(a.steel,-.95,.07,.55,.2,.13,.16,l.props);return f(a.leaf,.95,.1,-.55,.16,.16,.16,l.props),f(a.leaf2,1.1,.07,-.45,.11,.11,.11,l.props),(E,R)=>{let L=E*4.2*R+.6,D=l.sw+.3,H=.28+.12*Math.sin(L+Math.PI);return y.position.set(D,.66,H),y.rotation.x=-.14*Math.sin(L),{at:[0,.7+.03*Math.abs(Math.sin(L)),0],f:De(l,L,.22,.22,.7),h:[[0,0,0],Tt(l,L,.16,-.4)[1]],ha:[[D,1.08,H+.02],null],b:[.1,.06*Math.sin(L),0],hr:[-.06,-.1,0]}}},stairs:l=>{for(let v=0;v<3;v++){let b=_(v%2?a.mat:a.gloss,0,.07+.14*v,.3+.34*v,1.1,.14*(v*2+1)*0+.14,.34,l.props);v&&_(a.mat,0,.07*v,.3+.34*v,1.1,.14*v,.34,l.props),b.castShadow=!0}return(v,b)=>{let y=v*5*b+.9,M=[0,Math.PI].map((E,R)=>{let L=.5+.5*Math.sin(y+E);return[(R?-1:1)*l.hw*.9,.09+.3*$t(.25,.7,L),-.14+.48*L]});return{at:[0,.78+.05*Math.sin(y*2),.04],f:[],fa:M,h:Tt(l,y,.24,-.28),b:[.14,.07*Math.sin(y),0],hr:[-.05,-.1,0],mo:.08}}},ellip:l=>{let v=l.props,b=l.bd;_(a.mat,0,.05,.05,.9,.08,1.9,v),d(a.gloss,0,.34,.78,.3,.3,.14,v,[0,0,Math.PI/2]),d(a.black,0,.34,.78,.18,.18,.17,v,[0,0,Math.PI/2]),d(a.steel,0,.9,.82,.035,.035,1.05,v),_(a.black,0,1.45,.8,.32,.2,.04,v,[-.4,0,0]);let y=[1,-1].map(E=>{let R=new gt;return R.position.set(E*(l.sw+.16),.35,.74),v.add(R),d(a.steel,0,.55,0,.024,.024,1.1,R),d(a.black,0,1.06,0,.034,.034,.22,R),R}),M=[1,-1].map(()=>_(a.black,0,0,0,.22,.05,.42,v));return(E,R)=>{let L=E*5*R+.6,D=[0,Math.PI].map((B,K)=>{let ct=L+B;return[(K?-1:1)*l.hw*.95,.3+.1*Math.sin(ct),.02+.26*Math.cos(ct)]});D.forEach((B,K)=>M[K].position.set(B[0],B[1]-.11,B[2]+.05));let H=y.map((B,K)=>{let ct=.2*Math.cos(L+(K?0:Math.PI))-.22-.1*b;return B.rotation.x=ct,[B.position.x,.35+1.05*Math.cos(ct),.74+1.05*Math.sin(ct)]});return{at:[0,.9+.02*Math.sin(L*2),0],f:[],fa:D,h:[],ha:H,b:[.06,.08*Math.cos(L),0],hr:[0,-.1,0]}}},bike:l=>{let v=l.props,b=.46+.4*l.bd,y=.2+.36*l.bw;for(let D of[-.72,.8]){let H=new gt;H.position.set(0,.34,D),v.add(H);let B=new Rt(new ln(.31,.03,12,48),a.black);B.rotation.y=Math.PI/2,B.castShadow=!0,H.add(B);for(let K=0;K<6;K++)d(a.steel,0,0,0,.006,.006,.6,H,[K*Math.PI/6,0,0],6);l.w=[...l.w||[],H]}let M=(D,H,B=.028,K=a.gloss)=>x(K,[D,[(D[0]+H[0])/2,(D[1]+H[1])/2,(D[2]+H[2])/2],H],B,v);M([0,.34,.1],[0,.84,-.14]),M([0,.34,.1],[0,.34,-.72]),M([0,.34,-.72],[0,.74,-.1],.02),M([0,.34,.1],[0,.9,.58]),M([0,.78,-.11],[0,.94,.56]),M([0,.34,.8],[0,1.12,.55],.024),M([-y,1.16,b],[y,1.16,b],.022,a.black),M([0,1.12,.55],[0,1.16,b],.022,a.black),f(a.black,0,.86,-.12,.17,.05,.22,v);let E=new gt;E.position.set(0,.34,.1),v.add(E);let R=new Rt(new ln(.1,.018,8,28),a.steel);R.rotation.y=Math.PI/2,E.add(R);let L=[1,-1].map(D=>_(a.black,D*(l.hw+.02),0,0,.18,.035,.14,v));return(D,H)=>{let B=D*6*H+.4;for(let ct of l.w)ct.rotation.x=B*1.6;E.rotation.x=B;let K=[0,Math.PI].map((ct,Lt)=>{let Zt=B+ct,Ft=.34+.13*Math.cos(Zt),Jt=.1+.13*Math.sin(Zt);return L[Lt].position.y=Ft,L[Lt].position.z=Jt,[L[Lt].position.x,Ft+.1,Jt-.05]});return{at:[0,.95,-.13],f:[],fa:K,fy:0,fp:[.1,.1],h:[],ha:[[y-.04,1.22,b-.03],[-y+.04,1.22,b-.03]],b:[.26,0,.03*Math.sin(B)],hr:[-.2,-.14,0],mo:.09}}},gym:l=>{let v=new gt;l.props.add(v),d(a.steel,0,0,0,.024,.024,2.2,v,[0,0,Math.PI/2]);for(let b of[1,-1])d(a.gloss,b*.9,0,0,.28,.28,.08,v,[0,0,Math.PI/2]),d(a.black,b*.98,0,0,.21,.21,.07,v,[0,0,Math.PI/2]);return(b,y)=>{let M=y?$t(-.45,.45,Math.sin(b*2.1)):.6,E=y*(1-M)*.04,R=ge(.98,1.34,M),L=ge(.5,.5,M)+.06*Math.sin(M*Math.PI)+.75*Math.max(0,l.bd-.36);v.position.set(0,R,L);let D=l.sw+.18;return{at:[0,.7-E,0],f:[[l.hw+.08,-.61+E,0],[-l.hw-.08,-.61+E,0]],h:[],ha:[[D,R-.02,L-.02],[-D,R-.02,L-.02]],ep:[[.5,-.9,-.2],[-.5,-.9,-.2]],b:[-.04,0,0],hr:[-.04,-.08,0],mo:.05+.06*M,pump:M}}},hiit:l=>(v,b)=>{let y=b?.5-.5*Math.cos(v*7.5):.8,M=ge(-1.25,1.05,y),E=l.la+l.lb;return{at:[0,.68+.16*Math.abs(Math.sin(v*7.5*b)),0],f:[1,-1].map(R=>[R*(l.hw+.24*y),-.6,0]),h:[1,-1].map(R=>[R*(Math.cos(M)*E*.95+.06),Math.sin(M)*E*.95,.04]),ep:[[0,0,-1],[0,0,-1]],hr:[-.05,-.08,0],mo:.14,fp:[.1,.1]}},swim:l=>{let v=new ys({color:2068420,roughness:.12,transparent:!0,opacity:.62,clearcoat:1,depthWrite:!1}),b=d(v,0,.3,0,1.46,1.46,.5,l.props,null,72);b.castShadow=!1;let y=[0,1,2].map(()=>{let R=new Rt(new ln(1,.012,8,60),a.white);return R.rotation.x=Math.PI/2,R.position.y=.56,l.props.add(R),R}),M=[...Array(12)].map(()=>f(a.white,0,0,0,.03,.03,.03,l.props)),E=new gt;l.headG.add(E);for(let R of[1,-1])f(a.black,R*.17,.08,.43,.115,.085,.055,E,[-.08,R*.34,0]),f(a.glint,R*.17-.035,.115,.487,.022,.01,.004,E,[0,R*.3,.4]);return x(a.gloss,[[-.06,.09,.48],[0,.1,.5],[.06,.09,.48]],.016,E),x(a.gloss,[[.28,.09,.4],[.46,.1,.1],[.4,.1,-.25],[0,.1,-.47],[-.4,.1,-.25],[-.46,.1,.1],[-.28,.09,.4]],.022,E),(R,L)=>{let D=R*4.2*L+1;y.forEach((B,K)=>{let ct=(R*.45*L+K/3)%1;B.scale.set(.55+.88*ct,.55+.88*ct,1),B.visible=ct<.97}),M.forEach((B,K)=>{let ct=(R*1.5*L+K/12)%1,Lt=K*2.4;B.position.set(Math.cos(Lt)*(.12+.3*ct),.56+1.1*ct*(1-ct),-1.05-Math.sin(Lt)*.16*ct),B.scale.setScalar(.032*(1-ct))});let H=l.la+l.lb;return{at:[0,.6+.02*Math.sin(D*2),-.46],R:[1.28,0,0],f:[1,-1].map((B,K)=>[B*l.hw*.8,-.58,.1*Math.sin(R*13*L+K*Math.PI)]),fp:[1.1,1.1],h:[0,Math.PI].map((B,K)=>{let ct=D+B;return[(K?-1:1)*(.1+.1*Math.max(0,-Math.sin(ct))),Math.cos(ct)*H*.95,-Math.sin(ct)*H*.85]}),ep:[[1,0,-.4],[-1,0,-.4]],b:[0,.22*Math.sin(D),0],hr:[-1.18,-.06,.1*Math.sin(D)],mo:.1,tail:1}}},yoga:l=>(Ut(l),(v,b)=>{let y=.025*Math.sin(v*1.2)*b,M=l.la+l.lb;return{at:[.03+y,.715,0],R:[0,0,0],f:[[l.hw*.55,-.625,0],[-l.hw*.15+.02,-.34,.11]],kp:[[.1,0,1],[-1,.1,.35]],fp:[0,.5],h:[1,-1].map(E=>[-E*(l.sw*.88-.05),M*.86,.24+.3*0]),ep:[[1,0,-.1],[-1,0,-.1]],b:[0,0,-y],hr:[0,-.05,y],mo:-.02}}),pilates:l=>(Ut(l,1,2.5),(v,b)=>{let y=.06*Math.sin(v*1.6)*b;return{at:[0,.24+.06*l.bd,-.4],R:[-.55+y,0,0],f:[1,-1].map(M=>[M*l.hw*.7,.06+0*y-0,.62]),kp:[[.2,1,0],[-.2,1,0]],fp:[.9,.9],h:[1,-1].map(M=>[M*(.06+Math.max(0,l.bw-l.sw)*.8),-.3,.5]),ep:[[1,-.3,0],[-1,-.3,0]],hr:[.3,-.05,0]}}),row:l=>{let v=l.props;_(a.steel,0,.2,-.1,.1,.06,2.1,v),_(a.mat,0,.1,-1.05,.5,.2,.1,v),d(a.gloss,0,.4,.98,.3,.3,.16,v,[0,0,Math.PI/2]),d(a.black,0,.4,.98,.2,.2,.19,v,[0,0,Math.PI/2]);let b=_(a.black,0,.27,0,.42,.07,.3,v),y=d(a.black,0,0,0,.02,.02,.62,v,[0,0,Math.PI/2]),M=d(a.steel,0,0,0,.008,.008,1,v);for(let E of[1,-1])_(a.black,E*(l.hw+.02),.3,.62,.2,.3,.05,v,[-.6,0,0]);return(E,R)=>{let L=R?.5-.5*Math.cos(E*3.4):.5,D=ge(.16,-.14,L)-.25*Math.max(0,l.bd-.35),H=ge(.28,-.24,$t(.3,1,L));b.position.z=D;let B=ge(.78,.36,L)+.7*Math.max(0,l.bd-.36),K=.86;return y.position.set(0,K,B),M.position.set(0,(K+.55)/2,(B+.95)/2),M.rotation.x=Math.atan2(.95-B,.55-K),M.scale.y=xn(.95-B,.55-K),{at:[0,.44,D],f:[],fa:[1,-1].map(ct=>[ct*(l.hw+.02),.38,.56]),kp:[[.35,1,.1],[-.35,1,.1]],fp:[-.7,-.7],fy:0,h:[],ha:[1,-1].map(ct=>[ct*.24,K+.02,B-.02]),ep:[[1,-.4,-.4],[-1,-.4,-.4]],b:[H,0,0],hr:[-H*.6,-.1,0],mo:.08}}},dance:l=>(v,b)=>{let y=v*5.2*b+.6,M=Math.sin(y);return{at:[.1*M,.68+.05*Math.abs(Math.cos(y)),0],R:[0,.25*Math.sin(y/2),0],f:[1,-1].map((E,R)=>[E*(l.hw+.07)-.1*M,-.6+.12*Math.max(0,E*M),.03]),h:[[.3,.42+.14*M,.1],[-.36-.04*M,-.02+.3*Math.max(0,-M)-.12,.24]],b:[0,.14*M,-.13*M],hr:[-.05,-.05,.14*M],mo:.13,notes:1}},badm:l=>{let v=Yt(l,1.25),b=new gt;l.props.add(b),f(a.gloss,0,0,0,.035,.035,.035,b);let y=new Rt(new qn(.075,.14,14,1,!0),a.white);return y.rotation.x=Math.PI,y.position.y=.09,b.add(y),(M,E)=>{let R=(M*.8*E+.35)%1,L=$t(.3,.52,R)*$t(1,.7,R),D=ge(.75,.42,R);return b.position.set(.62+.35*Math.sin(R*Math.PI*2),2.05+.55*Math.abs(Math.sin(R*Math.PI)),.55+.25*Math.cos(R*Math.PI*2)),b.rotation.z=Math.sin(R*6.28)*.8,{at:[0,.68+.08*L,0],f:[[l.hw+.1,-.6,.18],[-l.hw-.1,-.6+.05*L,-.16]],h:[[ge(.3,.16,L),ge(.18,.5,L),ge(-.06,.3,L)],[-.34,.12,.3]],ep:[[.8,-.2,-.6],[-.8,-.5,-.2]],hf:[0,.2,1],b:[.1*L,ge(-.28,.22,L),0],hr:[-.16,.05,0],mo:.08}}},tennis:l=>{Yt(l,1.15);let v=se(u(13229086,.7),.065,l.props,a.white);return(b,y)=>{let M=(b*.7*y+.3)%1,E=$t(.15,.45,M)*$t(1,.75,M);return v.position.set(ge(1.25,.75,Math.abs(1-2*M)),.3+.75*Math.abs(Math.sin(M*Math.PI*2)),ge(.25,.95,M)),{at:[0,.64,0],f:[[l.hw+.14,-.55,.1],[-l.hw-.14,-.55,0]],h:[[ge(.48,.2,E),ge(-.16,.1,E),ge(-.1,.46,E)],[-.3,-.06,.34]],ep:[[.5,-.8,-.5],[-.8,-.5,-.2]],b:[.1,ge(-.42,.42,E),0],hr:[-.05,ge(.15,-.25,E),0],mo:.06}}},football:l=>{let v=new gt;l.props.add(v),f(a.white,0,0,0,.17,.17,.17,v);for(let b=0;b<12;b++){let y=1-2*(b+.5)/12,M=b*2.4,E=Math.sqrt(1-y*y);f(a.black,Math.cos(M)*E*.145,y*.145,Math.sin(M)*E*.145,.05,.05,.05,v)}return(b,y)=>{let M=(b*1.15*y+.2)%1,E=Math.exp(-(((M<.5?M:M-1)/.16)**2));return v.position.set(l.hw+.05,.42+2.3*M*(1-M),.62),v.rotation.set(b*4*y,0,b*2*y),{at:[-.04,.7,0],f:[[l.hw+.03,ge(-.6,-.38,E),ge(-.05,.44,E)],[-l.hw,-.61,0]],fp:[ge(.1,-.5,E),0],h:[[.34,-.12,-.1-.1*E],[-.36,-.02,.18+.12*E]],b:[-.08*E,.1*E,.05],hr:[.12,-.05,0],mo:.08}}},basket:l=>{let v=se(u(14180378,.7),.2,l.props,a.line);return(b,y)=>{let M=(b*1.7*y+.1)%1,E=1-(2*M-1)**2,R=l.sw+.3,L=.22+.62*(1-E);return v.position.set(R,L,.36),v.rotation.x=b*5*y,{at:[0,.62+.02*E,0],f:[[l.hw+.14,-.53,.12],[-l.hw-.14,-.53,-.06]],h:[[0,0,0],[-.34,-.06,.34]],ha:[[R,Math.max(.98,Math.min(1.16,L+.27)),.34],null],b:[.2,.12,-.06],hr:[-.14,.06,0],mo:.09}}},muay:l=>{for(let v of[0,2]){let b=l.limbs[v].hand;f(a.gloss,0,-.03,.02,.155,.165,.165,b),f(a.gloss,l.limbs[v].s*-.1,0,.1,.06,.09,.06,b),d(a.white,0,.12,0,.105,.115,.08,b)}return(v,b)=>{let y=v*1.3*b+.12,M=y%1,E=Math.floor(y)%2,R=Math.exp(-(((M-.35)/.13)**2)),L=.3+.35*Math.max(0,l.bd-.35);return{at:[0,.67+.03*Math.abs(Math.sin(v*7*b)),0],f:[[l.hw+.07,-.58,.16],[-l.hw-.07,-.58,-.16]],h:[0,1].map(D=>{let H=D?-1:1,B=D===E?R:0;return[ge(-H*.05,-H*.2,B),ge(.02,.12,B),ge(L,.62,B)]}),ep:[[.9,-.7,-.3],[-.9,-.7,-.3]],b:[.1,(E?.42:-.42)*R,0],hr:[0,(E?-.3:.3)*R,0],mo:.03+.1*R}}},golf:l=>{let v=new gt;l.props.add(v),d(a.steel,0,-.42,0,.012,.012,.9,v),d(a.black,0,0,0,.022,.022,.22,v),_(a.steel,.05,-.87,0,.15,.07,.04,v);let b=f(a.white,0,.05,0,.05,.05,.05,l.props);return d(u(1920278,.9),0,.005,0,1.38,1.38,.012,l.props,null,60),(y,M)=>{let E=(y*.42*M+.05)%1,R=$t(0,.38,E),L=$t(.42,.56,E),D=$t(.85,1,E),H=(-1.9*R+3.7*L)*(1-D),B=l.bd+.22;v.position.set(Math.sin(H)*.42,.98-.1+.3*(1-Math.cos(H)),B),v.rotation.set(-.28,0,H);let K=Yn((E-.49)/.3,0,1);return b.position.set(.05+2.4*K,.05+1.6*K*(1-.3*K),B+.28),b.visible=K<.6,{at:[0,.67,0],f:[[l.hw+.13,-.58,0],[-l.hw-.13,-.58,0]],h:[],ha:[[v.position.x+.03,v.position.y+.05,B],[v.position.x-.03,v.position.y-.03,B+.01]],ep:[[.9,-.3,-.3],[-.9,-.3,-.3]],b:[.2,H*.22,0],hr:[.14,-H*.14,0],mo:.02}}},other:l=>(Ut(l,1.5,1.5),(v,b)=>{let y=Math.sin(v*1.5)*b+(b?0:.7),M=l.la+l.lb;return{at:[-.06*y,.69,0],f:[1,-1].map(E=>[E*(l.hw+.1)+.06*y,-.6,0]),h:[1,-1].map(E=>{let R=Yn(.5-.5*E*y*1.3,0,1);return[ge(E*(.16+Math.max(0,l.bw-l.sw)),-E*.05,R),ge(-.38,M*.93,R),.08]}),ep:[[1,0,-.2],[-1,0,-.2]],b:[0,0,-.26*y],hr:[0,-.05,-.06*y]}}),ready:l=>(v,b)=>{let y=Math.sin(v*8)*b;return{at:[0,.69+.012*Math.sin(v*2.2)*b,0],f:[1,-1].map(M=>[M*(l.hw+.04),-.6,0]),h:[[.3+.07*y,.36,.14],[-Math.max(.04,l.bw-l.sw+.06),-.4,.16]],ep:[[.8,-.8,0],[-.8,-.4,-.5]],b:[0,.03,.02],hr:[-.04,-.08,.06],mo:.08}},none:l=>(Ut(l,1.5,1.5),(v,b)=>({at:[0,.24,-.16],f:[1,-1].map(y=>[y*(l.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[[-.02,-.06,.4+.3*Math.max(0,l.bd-.36)],[-Math.max(0,l.bw-l.sw-.06),-.44,.3+.3*Math.max(0,l.bd-.36)]],ep:[[.9,-.8,-.2],[-1,-.2,-.4]],b:[0,.05*Math.sin(v*.8)*b,0],hr:[-.1,.22*Math.sin(v*.8)*b,.16],slow:1})),doze:l=>(Ut(l,1.5,1.5),(v,b)=>{let y=$t(-.2,1,Math.sin(v*.9))*b;return{at:[0,.24,-.16],f:[1,-1].map(M=>[M*(l.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[1,-1].map(M=>[M*Math.max(0,l.bw-l.sw-.06),-.44,.3+.3*Math.max(0,l.bd-.36)]),ep:[[1,-.2,-.4],[-1,-.2,-.4]],b:[.05+.05*y,0,.05*Math.sin(v*.45)*b],hr:[.1+.22*y,0,.1*Math.sin(v*.45)*b],mo:-.05,slow:1,zz:1}}),sleep:l=>{let v=l.props,b=Math.max(l.bd*.84,.32),y=.12+b,M=new gt;v.add(M),f(a.mat,0,.075,0,1.46,.11,.78,M);let E=f(a.white,-.86+.34,.2,0,.4,.16,.5,M);E.position.x=-.8;let R=new gt;R.position.set(.02,.3,-.05),R.rotation.set(-.1,0,-.12),l.headG.add(R);let L=[[0,0,0],[.02,.22,-.02],[.14,.4,-.05],[.34,.44,-.04],[.48,.3,0]];x(a.red,L.slice(0,3),.001,R);let D=new _s(L.map(B=>wt(...B)));for(let B=0;B<=34;B++){let K=B/34,ct=D.getPoint(K),Lt=ge(.47,.05,K**.7);f(a.red,ct.x,ct.y,ct.z,Lt,Lt*.3+.03,Lt*.97,R)}f(a.white,.5,.25,.01,.085,.085,.085,R);let H=new Rt(new ln(.45,.075,14,48),a.white);if(H.rotation.x=Math.PI/2,H.scale.y=.96,H.position.y=-.02,R.add(H),l.full>.3){let B=new gt;B.position.set(1.02,0,.92),v.add(B),d(a.tea,0,.2,0,.135,.105,.34,B),d(a.clear,0,.23,0,.15,.11,.42,B).castShadow=!1,d(a.gloss,.04,.44,0,.016,.016,.36,B,[0,0,-.16])}if(l.full>.6){let B=new gt;B.position.set(.42,.1,1.12),B.rotation.set(0,.3,Math.PI/2-.05),v.add(B),d(a.gloss,0,0,0,.17,.13,.34,B);for(let K=0;K<6;K++)_(a.fry,(K%3-1)*.07,.24+.05*(K%2),(K%2-.5)*.1,.04,.22,.04,B,[0,K,.1*(K-3)])}return(B,K)=>{let ct=Math.sin(B*1.5)*K;return{at:[.42,y,0],R:[-Math.PI/2,Math.PI/2,0],f:[[l.hw+.22,-.5,-b*.35],[-l.hw-.18,-.42,.06]],kp:[[.7,.2,1],[-.8,.2,.9]],fp:[.5,.5],fy:.5,h:[[.34,-.2,-b*.3],[.06-l.sw*.1,-.34,l.bd+.05+.02*ct]],ep:[[.6,0,-.8],[-1,.1,.1]],b:[0,0,0],hr:[.06,-.98,-.1+.06*Math.sin(B*.5)*K],mo:-.02+.05*Math.max(0,ct),slow:1,breathe:.035*ct,zz:1+Math.round(l.full*2),tail:.2}}}};function As(){for(let D of fe)ie(D),D.removeFromParent();if(fe=[],!yt)return;let l=yt.headG,v=yt.body,b=D=>{let H=new gt;return D.add(H),fe.push(H),H},[y,M,E]=yt.neck,R=yt.act&&yt.act!=="swim"&&Ni[Wt]?.no||"",L=ye;{let D=Object.fromEntries(Object.entries(L).map(([H,B])=>[H,R.includes(H)?0:B]));if(yt.shades&&(yt.shades.visible=!D.glasses),D.bow){let H=b(l);H.position.set(0,-.5,.47),H.rotation.x=.25;for(let B of[1,-1]){let K=new Rt(new qn(.115,.2,20),a.gloss);K.scale.z=.5,K.position.x=B*.1,K.rotation.z=B*Math.PI/2,K.castShadow=!0,H.add(K)}f(a.gloss,0,0,.02,.045,.05,.045,H)}if(D.medal){let H=b(v);H.position.set(y,M-.17,E+(yt.up?0:yt.form===2?.04:yt.form>=4?.1:-.02)),d(a.gold,0,0,0,.105,.105,.03,H,[Math.PI/2,0,0]),p(a.gloss,0,0,.018,.06,H);for(let B of[1,-1])_(a.gloss,B*.07,.17,-.03,.045,.26,.012,H,[-.2,0,-B*.42])}if(D.glasses){let H=b(l);for(let B of[1,-1]){let K=new Rt(new ln(.115,.014,12,40),a.gold);K.position.set(B*.175,.075,.475),K.rotation.y=B*.3,H.add(K),x(a.gold,[[B*.29,.09,.44],[B*.43,.12,.24],[B*.5,.12,0]],.012,H)}x(a.gold,[[-.065,.095,.505],[0,.115,.53],[.065,.095,.505]],.012,H)}if(D.phones){let H=b(l),B=[];for(let K=0;K<=12;K++){let ct=K/12*Math.PI;B.push([Math.cos(ct)*.6,.06+Math.sin(ct)*.56,.02])}x(a.black,B,.03,H);for(let K of[1,-1])d(a.gloss,K*.62,.02,.02,.17,.17,.11,H,[0,0,Math.PI/2]),d(a.black,K*.55,.02,.02,.18,.18,.07,H,[0,0,Math.PI/2]),p(a.white,K*.68,.02,.02,.085,H,[0,K*Math.PI/2,0])}if(D.cape){let H=b(v),B=yt.up,K=B||yt.form>=4,ct=yt.vest,Lt=K?.07:.06,Zt=gn(yt.S,Lt,(Ft,Jt,Z)=>[B?Math.min(-.02-Z,yt.cape[1]-Jt,Jt-yt.cape[0]):K?Math.min(-.02-Z,1.44-Jt,Jt-.12):Math.min(Jt-yt.back+.1+.1*Math.sin(Z*9)*.3,.3-Z,Z+.92),null,K?.1*(B?$t(.9,-.1,Jt):$t(1.3,.2,Jt)):.05*$t(.2,-.8,Z)]);nt(Zt,9373453,14719520,.035,K?[]:[{c:[0,yt.back+.4,-.25],r:[-1,0,0],u:[0,0,1],s:.15}],H)}if(D.crown){let H=b(l);H.position.set(0,.5,-.03),H.scale.setScalar(.92);let B=d(a.gold,0,0,0,.19,.165,.1,H);B.material=a.gold;for(let K=0;K<6;K++){let ct=K/6*Math.PI*2,Lt=new Rt(new qn(.058,.15,16),a.gold);Lt.position.set(Math.sin(ct)*.165,.11,Math.cos(ct)*.165),Lt.castShadow=!0,H.add(Lt),f(K%2?a.gloss:a.white,Math.sin(ct)*.17,.2,Math.cos(ct)*.17,.024,.024,.024,H)}}}}let Si=new gt;n.add(Si);let Fi=new Rt(new yi(1.5,1.56,.1,96),new hn({color:1776158,roughness:.5,metalness:.3}));Fi.position.y=-.055,Fi.receiveShadow=!0,Si.add(Fi);let Cs=new Rt(new ln(1.5,.02,12,140),new hn({color:9437190,emissive:16713744,emissiveIntensity:1}));Cs.rotation.x=Math.PI/2,Cs.position.y=-.004,Si.add(Cs);let es=new hn({color:4868174,roughness:.5}),Lr=new hn({color:9437190,emissive:16713744,emissiveIntensity:.9,roughness:.4}),ar=[];for(let l=0;l<60;l++){let v=l/60*Math.PI*2,b=l%5?.06:.11,y=new Rt(new jn(l%5?.014:.028,.01,b),es);y.position.set(Math.sin(v)*(1.43-b/2),.001,Math.cos(v)*(1.43-b/2)),y.rotation.y=v,Si.add(y),ar.push(y)}t.bare&&(Si.visible=!1);function Go(l){let v=(y,M)=>{let E=new ti;return y.forEach(([R,L],D)=>E[D?"lineTo":"moveTo"](R,L)),new Rt(new ri(E,{depth:.12,bevelEnabled:!1}),M)},b=l==="sleep"?1+Math.round(yt.full*2)+1:l==="doze"?1:0;for(let y=0;y<b;y++){let M=v([[-.5,.5],[.5,.5],[.5,.28],[-.16,-.26],[.5,-.26],[.5,-.5],[-.5,-.5],[-.5,-.28],[.16,.26],[-.5,.26]],a.speed);M.userData={z:y/b,s:.2},Et.add(M)}if(l==="none"){let y=new gt;x(a.spark,[[-.5,.45,0],[-.3,.85,0],[.15,.92,0],[.48,.58,0],[.28,.15,0],[0,-.1,0],[0,-.38,0]],.11,y),f(a.spark,0,-.78,0,.14,.14,.14,y),y.position.set(.78,1.95,.2),y.scale.setScalar(.19),y.userData={s:.19},Et.add(y)}if(l==="cheer")for(let[y,M,E]of[[1.2,1.98,.17],[1.44,1.66,.1],[-1.26,1.86,.13]]){let R=new ti;for(let D=0;D<8;D++){let H=D*Math.PI/4,B=D%2?.3:1;R[D?"lineTo":"moveTo"](Math.sin(H)*B,Math.cos(H)*B)}let L=new Rt(new ri(R,{depth:.1,bevelEnabled:!1}),a.spark);L.position.set(y,M,.2),L.userData={s:E},Et.add(L)}if(l==="hungry"){let y=new gt;for(let[E,R,L]of[[0,0,.3],[-.3,-.34,.075],[-.42,-.5,.042]])f(a.white,E,R,-.05,L*1.12,L,.02,y).castShadow=!1;let M=new gt;M.rotation.z=-.6,M.position.set(-.02,.02,.03),y.add(M),f(a.crisp,0,.05,0,.1,.125,.05,M),d(a.cream,0,-.12,0,.022,.022,.14,M);for(let E of[1,-1])f(a.cream,E*.02,-.19,0,.027,.027,.027,M);y.position.set(1.12,1.98,.2),y.userData={s:1},Et.add(y)}if(l==="dance")for(let y=0;y<4;y++){let M=new gt;f(a.heart,0,0,0,.075,.055,.03,M,[0,0,.4]),_(a.heart,.06,.15,0,.022,.3,.022,M),_(a.heart,.11,.28,0,.12,.05,.022,M,[0,0,-.35]),M.userData={note:y/4,s:1},Et.add(M)}if(l==="run")for(let[y,M]of[[1.25,.26],[1.02,.34],[.8,.22]]){let E=new Rt(new jn(M,.035,.02),a.speed);E.position.set(-1.2,y,.2),E.userData={line:y},Et.add(E)}}let Wo=l=>l>=6&&l<17?"day":l>=17&&l<19?"dusk":"night",nn=(l,v=1)=>new hn({color:0,emissive:l,emissiveIntensity:v}),S=(l,v=.8,b)=>u(l,v,b),k=-.11,rt=(l,v,b,y=5.4)=>{let M=b.length-1,E=[],R=[],L=[];b.forEach((H,B)=>{let K=new Le(H),ct=k-.4+(y-k+.4)*B/M;E.push(-17,ct,v,17,ct,v),R.push(K.r,K.g,K.b,K.r,K.g,K.b),B<M&&L.push(B*2,B*2+1,B*2+2,B*2+1,B*2+3,B*2+2)});let D=new Ln;D.setAttribute("position",new vn(new Float32Array(E),3)),D.setAttribute("color",new vn(new Float32Array(R),3)),D.setIndex(L),l.add(new Rt(D,new Xn({vertexColors:!0})))},$=l=>(l.castShadow=!1,l),Y=l=>(Math.sin(l*127.1+3.7)*43758.5453%1+1)%1,Pt=(l,v,b=46)=>{for(let y=0;y<b;y++){let M=.012+.014*Y(y+90);$(f(nn(16777215,1.4),-11+22*Y(y),1.5+2.6*Y(y+40),v+.05,M,M,.004,l))}},Vt=(l,v,b,y,M,E,R=1)=>{for(let[L,D,H]of[[0,0,.34],[.36,-.05,.25],[-.36,-.06,.24],[.14,.16,.24],[-.16,.12,.2]])$(f(nn(E,R),v+L*M,b+D*M,y,H*M*1.25,H*M*.72,.02,l))},re=(l,v=1.68)=>$(d(new Xn({color:787718,transparent:!0,opacity:.5}),0,k+.03,0,v,v,.004,l,null,64)),oe=(l,v,b)=>{let[y,M,E]=b[v];l.hemi.intensity=y,l.key.intensity=M,l.key.color.set(E)},be=(l,v,b)=>{x(a.black,v,.01,l);let y=new _s(v.map(E=>new G(...E))),M=Math.round(y.getLength()/.42);for(let E=1;E<M;E++){let R=y.getPoint(E/M);$(f(nn([16764794,16747114,16773320][E%3],b?2.4:.7),R.x,R.y-.07,R.z,.036,.05,.036,l))}},Ce={beach(l,v,b){let y=v==="night",M=v==="dusk",E=-8.6;rt(l,E,{day:[12577271,9425906,5222630,3117014],dusk:[16765066,16751196,14180474,6965900],night:[2570094,1515855,725557,461604]}[v]),y&&Pt(l,E),$(f(nn(y?16774095:M?16769946:16774863,1.5),y?2.35:M?-1:2.5,y?3:M?.62:3.05,E+.04,M?.52:.38,M?.52:.38,.01,l));for(let[W,et,St]of[[-2.7,2.7,1.3],[1,3.3,1],[5.6,2.6,1.5],[-6.6,3,1.4]])Vt(l,W,et,E+.08,St,y?2371676:M?16762528:16777215,y?.7:1);for(let[W,et,St]of[[3.6,1.5,.55],[4.9,1.1,.38],[-7.5,2,.7]])$(f(nn(y?1055539:M?8014428:4165510,.8),W,k+.05,E+.12,et,St,.05,l));({day:[1937344,2598351,4571352,8379360],dusk:[9067136,11561592,13665396,15247496],night:[793152,1057358,1454174,2048112]})[v].forEach((W,et)=>$(_(nn(W,.95),0,k-.03+et*.004,E+.7+et*1.35,34,.03,1.4,l)));for(let[W,et]of[[-3.28,.09],[-3.75,.05],[-4.9,.03],[-6.3,.02]]){let St=[];for(let ue=0;ue<=40;ue++)St.push([-15+ue*.75,k+.02,W+.1*Math.sin(ue*1.7)+.06*Math.sin(ue*.6)]);let ut=x(nn(y?10466528:16777215,y?.7:1),St,et*.5,l);ut.castShadow=!1,ut.scale.y=.4,ut.position.y=(k+.02)*.6}if(y||M)for(let W=0;W<12;W++)$(_(nn(y?15265023:16769184,.9),(y?2.2:-1)+(Y(W)-.5)*.5,k+.005,E+.5+W*.36,.22+.5*Y(W+9),.006,.03,l));let L=S(13081190,.95),D=S(11107406,.95);$(_(D,0,k-.05,-3.02,34,.08,.34,l)),$(_(L,0,k-.04,1.2,34,.08,8.2,l));for(let W=0;W<46;W++)$(f(W%3?D:L,-7+14*Y(W),k,-2.7+3.4*Y(W+50),.16+.2*Y(W+7),.018,.06,l));$(d(S(9398852,.95),0,k+.006,0,1.92,1.96,.03,l,null,64)),re(l);let H=(W,et,St,ut,ue=1)=>{let Ee=new gt;Ee.position.set(W,k,et),Ee.scale.setScalar(ue),l.add(Ee);let Ie=[0,.25,.5,.75,1].map(Te=>[ut*Te*Te,St*Te,0]);x(S(9069112,.9),Ie,.085,Ee);for(let Te=1;Te<12;Te++){let Ke=Te/12;d(S(7162408,.9),ut*Ke*Ke,St*Ke,0,.098,.088,.035,Ee)}for(let Te=0;Te<9;Te++){let Ke=Te/9*Math.PI*2+.3,dn=Te%2?S(3115578,.6):S(4629828,.6);for(let je=0;je<4;je++){let le=f(dn,ut+Math.cos(Ke)*(.2+je*.25),St+.1-je*je*.07,Math.sin(Ke)*(.2+je*.25),.22,.03,.115-je*.02,Ee);le.rotation.order="YZX",le.rotation.set(0,-Ke,-.08-je*.22)}}for(let Te of[0,2.1,4.2])f(S(5913116,.7),ut+Math.cos(Te)*.12,St-.08,Math.sin(Te)*.12,.085,.095,.085,Ee)};H(2.55,-2.5,2.95,-.42),H(-4.6,-2.7,3.1,.6,1.05),H(6.4,-2.9,2.8,-.5),H(5.5,-3,2.3,.4,.9);let B=(W,et,St,ut)=>{let ue=new gt;ue.position.set(W,k,et),ue.rotation.z=.12,l.add(ue),d(S(15789026),0,1.05,0,.028,.028,2.1,ue);for(let Ee=0;Ee<10;Ee++){let Ie=new Rt(new ji(1,8,8,Ee/10*Math.PI*2,Math.PI/5,0,.98),new hn({color:Ee%2?St:ut,roughness:.8,side:Tn}));Ie.scale.y=.72,Ie.position.y=1.4,Ie.castShadow=!0,ue.add(Ie)}f(a.gold,0,2.14,0,.045,.06,.045,ue)};B(-1.95,-2.15,10820128,15920354),B(4.1,-2.2,2060175,15920354);let K=(W,et,St)=>{let ut=new gt;ut.position.set(W,k,et),ut.rotation.y=.22,l.add(ut);let ue=S(10119740,.7);_(ue,0,.24,.1,.62,.05,1,ut),_(S(St,.9),0,.29,.1,.56,.06,.98,ut),_(ue,0,.46,-.55,.62,.05,.56,ut,[.85,0,0]),_(S(St,.9),0,.5,-.53,.56,.06,.54,ut,[.85,0,0]);for(let Ee of[-.26,.26])for(let Ie of[-.3,.52])_(ue,Ee,.11,Ie,.05,.24,.05,ut);f(a.white,0,.67,-.66,.17,.06,.09,ut,[.85,0,0])};K(-1.98,-1.95,10820128),K(4.2,-1.9,2784668);let ct=new gt;ct.position.set(1.72,k+.92,-2.35),ct.rotation.set(-.1,-.12,-.13),l.add(ct),f(a.gloss,0,0,0,.29,1.05,.055,ct),f(a.white,0,0,.012,.2,.93,.052,ct),f(a.gloss,0,0,.02,.05,.9,.05,ct),p(a.gloss,0,.36,.066,.13,ct);let Lt=new gt;Lt.position.set(2.02,k,-.98),l.add(Lt);let Zt=S(14199666,.95);d(Zt,0,.05,0,.34,.38,.12,Lt),d(Zt,0,.2,0,.15,.17,.24,Lt);for(let W of[.6,2.5,4.4]){d(Zt,Math.cos(W)*.24,.17,Math.sin(W)*.24,.075,.085,.18,Lt);let et=new Rt(new qn(.09,.11,16),a.red);et.position.set(Math.cos(W)*.24,.31,Math.sin(W)*.24),Lt.add(et)}let Ft=new Rt(new qn(.18,.18,20),a.red);Ft.position.y=.41,Lt.add(Ft),d(a.steel,0,.55,0,.006,.006,.16,Lt),_(a.white,.05,.6,0,.09,.05,.006,Lt);let Jt=new gt;Jt.position.set(-2.05,k+.21,-.72),Jt.rotation.set(.4,.3,.3),l.add(Jt);for(let W=0;W<6;W++){let et=new Rt(new ji(.21,8,16,W/6*Math.PI*2,Math.PI/3),S([13115434,16052456,15776044,16052456,2785200,16052456][W],.45));et.castShadow=!0,Jt.add(et)}for(let[W,et,St]of[[1.62,-.55,.09],[-1.55,-1.25,.07],[3.1,-.8,.1],[-3.2,-.9,.1]])for(let ut=0;ut<5;ut++){let ue=ut/5*Math.PI*2;f(S(14709050,.8),W+Math.cos(ue)*St*.7,k+.022,et+Math.sin(ue)*St*.7,St*.75,.022,St*.32,l,[0,-ue,0])}let Z=new gt;Z.position.set(-6.1,k,-2.9),l.add(Z);for(let W of[-.6,.6])for(let et of[-.4,.4])d(S(9067060),W,.5,et,.05,.06,1,Z);_(S(10119740),0,1.02,0,1.6,.07,1.2,Z),_(S(10820128,.8),0,1.55,-.1,1.15,1,.8,Z),_(S(15920354),0,1.6,.31,.62,.46,.03,Z),_(nn(y?16762992:7320784,y?1.4:.7),0,1.6,.33,.52,.36,.02,Z);let it=new Rt(new qn(1.15,.5,4),S(15920354));it.rotation.y=Math.PI/4,it.position.set(0,2.3,-.1),Z.add(it);let bt=new gt;bt.position.set(-3,k+.1,-7),l.add(bt),$(f(a.white,0,0,0,.48,.15,.16,bt)),$(d(S(9067060),0,.55,0,.018,.018,1.1,bt));let F=new ti;if(F.moveTo(.04,.15),F.lineTo(.04,1.1),F.lineTo(.62,.18),bt.add(new Rt(new ri(F,{depth:.01,bevelEnabled:!1}),S(13115434,.9))),!y)for(let[W,et]of[[-.9,3.1],[-.35,3.32],[3.4,2.5]])x(nn(2829107,.6),[[W-.16,et+.05,E+.2],[W-.07,et+.09,E+.2],[W,et,E+.2],[W+.07,et+.09,E+.2],[W+.16,et+.05,E+.2]],.012,l);if(be(l,[[-4.1,3,-2.5],[-2.9,2.55,-2.4],[-1.6,2.72,-2.4],[.2,2.48,-2.45],[2.1,2.85,-2.5],[4,2.5,-2.6],[6,2.7,-2.8]],v!=="day"),oe(b,v,{day:[1.15,1.9,16774104],dusk:[.7,1.4,16751714],night:[.45,.6,10467071]}),v!=="day"){let W=new Mi(16756832,5,7,1.6);W.position.set(-1,2.2,-1.6);let et=W.clone();et.position.set(2.6,2.2,-1.5),l.add(W,et)}},gym(l,v,b){let y=v==="night",M=-2.7,E=S(6052192,.95),R=S(2302503,.9),L=S(10489880,.7),D=new hn({color:6119528,metalness:.75,roughness:.35}),H=nn(16717344,1.7),B=S(1907744,.95);$(_(E,0,2.6,M-.05,16,5.6,.1,l));for(let F=0;F<15;F++)for(let W=-20;W<20;W++)Y(W*31+F*7)>.55&&$(_(S([6907245,5591642,6380388][(W+F+60)%3],.95),W*.4+F%2*.2,k+.12+F*.24,M+.004,.37,.21,.014,l));$(_(R,0,k+.1,M+.04,16,.24,.08,l));for(let F of[2.98,3.03])$(_(H,0,F,M+.06,16,.025,.03,l));$(_(H,0,k+.24,M+.07,16,.02,.02,l));for(let F=0;F<11;F++)for(let W=-8;W<8;W++)$(_(S((F+W)%2?3815487:4473161,.9),W*.98+.49,k-.03,M+.5+F*.66,.965,.06,.645,l));for(let F=0;F<90;F++)$(f(F%3?a.red:D,-7.6+15.2*Y(F),k+.003,M+.3+3.2*Y(F+33),.014,.002,.012,l));let K=new Rt(new ln(2,.03,8,90),L);K.rotation.x=Math.PI/2,K.position.y=k+.005,l.add(K),$(d(B,0,k+.004,0,1.96,1.96,.01,l,null,64)),re(l);let ct=new gt;ct.position.set(1.42,2.28,M+.06),l.add(ct),d(R,0,0,0,.56,.56,.06,ct,[Math.PI/2,0,0],48);let Lt=new Rt(new ln(.56,.022,10,60),H);Lt.position.z=.04,ct.add(Lt),p(nn(16777215,1.2),0,-.02,.05,.31,ct);let Zt={day:[10475250,14217467],dusk:[15766362,16764822],night:[791604,1845848]}[v];for(let F of[-1.55,-5.2,5.2]){let W=new gt;W.position.set(F,2.22,M+.03),l.add(W),$(_(nn(Zt[0],1),0,.24,0,1.5,.5,.02,W)),$(_(nn(Zt[1],1),0,-.22,0,1.5,.46,.02,W));for(let et=0;et<9;et++){let St=.16+.36*Y(et+F*3+40);if($(_(nn(y?658976:v==="dusk"?6964816:8363440,.8),-.66+et*.165,-.45+St/2,.015,.15,St,.01,W)),y)for(let ut=0;ut<3;ut++)$(_(nn(16765562,1.4),-.69+et*.165+ut%2*.06,-.4+ut*.1*St*2.4,.024,.025,.03,.004,W))}for(let et of[-.77,-.26,.26,.77])_(R,et,0,.04,.05,1.04,.07,W);for(let et of[-.49,.03,.51])_(R,0,et,.04,1.58,.05,.07,W)}(F=>{let W=new gt;W.position.set(F,k,-2.15),l.add(W);for(let et of[-.98,.98])_(D,et,.58,0,.07,1.16,.5,W);for(let[et,St]of[[.26,.125],[.62,.105],[.98,.088]]){_(R,0,et,.02,1.96,.05,.36,W,[.22,0,0]);for(let ut=0;ut<5;ut++){let ue=-.76+ut*.38;d(D,ue,et+.03+St,.03,.026,.026,.2,W,[0,0,Math.PI/2]);for(let Ee of[-.1,.1])d(ut%2?a.gloss:B,ue+Ee,et+.03+St,.03,St,St,.09,W,[0,0,Math.PI/2],8)}}})(2.12),(F=>{let W=new gt;W.position.set(F,k,-2.05),l.add(W);for(let et of[-.55,.55])for(let St of[-.35,.3])_(L,et,1.12,St,.07,2.24,.07,W);for(let et of[-.35,.3])_(L,0,2.22,et,1.17,.07,.07,W);for(let et of[-.55,.55])_(L,et,2.22,0,.07,.07,.68,W),_(L,et,.05,0,.07,.07,.9,W),_(D,et,1.24,.38,.06,.05,.12,W);d(D,0,1.31,.4,.022,.022,2.2,W,[0,0,Math.PI/2]);for(let et of[1,-1])d(B,et*.78,1.31,.4,.29,.29,.07,W,[0,0,Math.PI/2]),d(a.gloss,et*.86,1.31,.4,.22,.22,.06,W,[0,0,Math.PI/2]),d(D,et*.78,1.31,.4,.05,.05,.2,W,[0,0,Math.PI/2])})(-2);let Z=new gt;Z.position.set(-3.55,0,-1.9),l.add(Z),d(a.gloss,0,1.45,0,.25,.25,1.15,Z),d(a.black,0,1.96,0,.255,.255,.1,Z),d(a.black,0,.96,0,.255,.255,.1,Z),d(D,0,2.7,0,.015,.015,1.3,Z),p(a.white,0,1.46,.25,.13,Z);for(let[F,W,et,St]of[[1.84,-.98,1,a.gloss],[2.2,-.8,.85,B],[-2,-.75,.9,B]]){let ut=new gt;ut.position.set(F,k,W),ut.scale.setScalar(et),l.add(ut),f(St,0,.15,0,.16,.15,.16,ut);let ue=new Rt(new ln(.085,.024,10,30),D);ue.position.y=.33,ue.scale.y=1.15,ue.castShadow=!0,ut.add(ue)}f(S(10820128,.5),3.55,k+.4,-1.7,.4,.4,.4,l);let it=new gt;it.position.set(4.9,k,-1.75),it.rotation.y=-.25,l.add(it),_(a.black,0,.48,.1,.4,.1,1.5,it);for(let F of[-.5,.7])_(L,0,.22,F,.32,.44,.07,it);for(let F of[-.42,.42])_(L,F,.62,-.5,.06,1.24,.06,it);d(D,0,1.16,-.46,.02,.02,1.9,it,[0,0,Math.PI/2]);for(let F of[1,-1])d(B,F*.74,1.16,-.46,.25,.25,.1,it,[0,0,Math.PI/2]);let bt=new gt;bt.position.set(-5.4,k,-1.8),bt.rotation.y=.5,l.add(bt),_(a.black,0,.14,.1,.72,.16,1.7,bt),_(B,0,.23,.15,.54,.02,1.5,bt);for(let F of[-.34,.34])_(D,F,.72,-.62,.05,1.1,.06,bt,[-.1,0,0]);_(a.black,0,1.28,-.66,.74,.34,.06,bt,[-.4,0,0]),_(nn(16722480,1.1),0,1.29,-.62,.44,.2,.02,bt,[-.4,0,0]);for(let F=0;F<3;F++)_(S(3025971,.6),6.6+F*.5,1,M+.24,.48,2.2,.44,l),_(a.red,6.6+F*.5+.15,1.1,M+.47,.04,.16,.02,l);for(let F of[-4.2,0,4.2])$(_(R,F,3.42,-1.2,2.3,.06,.3,l)),$(_(nn(16774112,1.8),F,3.385,-1.2,2.2,.02,.22,l));oe(b,v,{day:[1.5,2,16774892],dusk:[1.25,1.7,16769736],night:[1.05,1.4,15790335]});for(let F of[-1.6,1.8]){let W=new Mi(16730688,y?4:2,6,1.6);W.position.set(F,2.7,-1.9),l.add(W)}},park(l,v,b){let y=v==="night",M=v!=="day",E=-8.8,R=M?2:.55;rt(l,E,{day:[14086395,10870006,6733292,4168927],dusk:[16764564,16092778,11819134,5717888],night:[3811938,2169420,1052467,526368]}[v]),y&&Pt(l,E),$(f(nn(y?16774095:16774080,1.5),3.3,y?3.2:M?1.1:3.2,E+.04,.3,.3,.01,l));for(let[Z,it,bt]of[[1.2,3.2,1.1],[-4.6,2.9,1.4],[6.2,2.9,1.3]])Vt(l,Z,it,E+.08,bt,y?3813988:M?16760736:16777215,y?.7:1);for(let Z=0;Z<26;Z++)$(f(nn(y?1054762:M?6112344:5216862,.8),-9.6+Z*.78,k+.05,E+.25,.55,.42+.3*Y(Z),.05,l));let L=S(9273465,.9);$(_(S(6130250,.95),0,k-.06,-6.2,34,.08,5.2,l)),$(_(L,0,k-.04,.6,34,.08,8.6,l));for(let Z=1;Z<5;Z++){let it=new Rt(new ln(1.75+Z*.52,.012,6,90),S(6971227,.9));it.rotation.x=Math.PI/2,it.position.y=k+.003,l.add(it)}for(let Z=0;Z<24;Z++){let it=Z/24*Math.PI*2;$(_(S(6971227,.9),Math.cos(it)*2.9,k+.002,Math.sin(it)*2.9,1.9,.006,.014,l,[0,-it,0]))}$(d(S(9244694,.9),0,k+.008,0,1.92,1.92,.02,l,null,64)),re(l);let D=new gt;D.position.set(-1.72,1.66,-5.6),l.add(D);let H=S(15789028,.5);for(let Z of[-.16,.16])for(let it of[1.62,1.2]){let bt=new Rt(new ln(it,.032,8,72),it>1.5?S(11867164,.5):H);bt.position.z=Z,D.add(bt)}for(let Z=0;Z<12;Z++){let it=Z/12*Math.PI*2,bt=Math.cos(it),F=Math.sin(it);d(H,bt*.8,F*.8,0,.016,.016,1.6,D,[0,0,it+Math.PI/2],8),$(f(nn([16765562,16738922,9099519][Z%3],R*1.2),bt*1.62,F*1.62,.2,.055,.055,.03,D));let W=new gt;W.position.set(bt*1.62,F*1.62-.22,0),D.add(W);let et=S([13115434,15773740,2918072,3971672,15233068,9064360][Z%6],.5);f(et,0,.05,0,.17,.09,.15,W),_(et,0,-.09,0,.3,.14,.26,W),_(nn(M?16769696:12575474,M?1.2:.6),0,0,0,.27,.07,.24,W)}d(a.gold,0,0,0,.17,.17,.44,D,[Math.PI/2,0,0]),p(a.gloss,0,0,.23,.11,D);for(let Z of[1,-1])for(let it of[-.28,.28])x(S(11867164,.5),[[0,0,it],[Z*.42,-.9,it],[Z*.86,-1.8,it]],.05,D);let B=new gt;B.position.set(2.15,k,-3.35),l.add(B),d(S(11867164,.5),0,.1,0,1.22,1.28,.18,B,null,48),d(a.gold,0,.2,0,1.2,1.2,.03,B,null,48),d(S(15722202),0,.95,0,.26,.26,1.5,B);for(let Z=0;Z<14;Z++){let it=new Rt(new qn(1.32,.62,4,1,!0,Z/14*Math.PI*2,Math.PI/7),new hn({color:Z%2?10820128:15920354,roughness:.7,side:Tn}));it.position.y=2.06,it.castShadow=!0,B.add(it),$(f(nn([16765562,16773320][Z%2],R*1.2),Math.sin(Z/14*6.283)*1.29,1.7,Math.cos(Z/14*6.283)*1.29,.05,.05,.05,B))}d(a.gold,0,1.73,0,1.3,1.3,.1,B,null,48),f(a.gold,0,2.42,0,.09,.11,.09,B);for(let Z=0;Z<7;Z++){let it=Z/7*Math.PI*2+.35,bt=new gt;bt.position.set(Math.cos(it)*.86,.74+.1*Math.sin(Z*2.2),Math.sin(it)*.86),bt.rotation.y=-it,B.add(bt),d(a.gold,0,.2-.1*Math.sin(Z*2.2),0,.018,.018,1.55,bt);let F=[a.white,S(9067060,.6),S(3814969,.6)][Z%3];f(F,0,0,0,.11,.12,.24,bt),f(F,0,.17,.22,.065,.14,.08,bt,[.5,0,0]),f(F,0,.28,.31,.055,.06,.11,bt,[.35,0,0]),f(a.gloss,0,.11,-.02,.1,.05,.11,bt);for(let W of[1,-1])for(let et of[-.14,.15])d(F,W*.06,-.19,et+.03,.025,.02,.22,bt,[W*0+(et>0?-.5:.4),0,0],8)}let K=Z=>.55+1.15*Math.max(0,Math.sin(Z*.78+1.1))**1.3+.35*Math.sin(Z*1.7),ct=[];for(let Z=0;Z<=44;Z++){let it=-9.5+Z*.45;ct.push([it,1+K(it),-7.7])}for(let Z of[0,.07])x(S(13115434,.5),ct.map(([it,bt,F])=>[it,bt+Z,F]),.022,l);for(let Z=0;Z<=44;Z+=2)d(H,ct[Z][0],(ct[Z][1]+k)/2,-7.72,.016,.016,ct[Z][1]-k,l,null,6);for(let Z=0;Z<4;Z++){let it=ct[36+Z]||ct[40];_(S(15773740,.5),it[0],it[1]+.16,-7.66,.36,.17,.16,l,[0,0,.2])}let Lt=(Z,it,bt)=>{let F=new gt;F.position.set(Z,k,it),l.add(F),[[0,0],[.2,-.12],[-.2,-.1],[.1,.22],[-.13,.2],[.28,.12],[-.3,.13]].forEach(([W,et],St)=>{let ut=u([13115434,15773740,2918072,15920354,14160923,3971672,15233068][St],.25,{clearcoat:.7});f(ut,W,bt+et,St%3*.08,.135,.165,.135,F),x(a.line,[[W,bt+et-.16,St%3*.08],[W*.5,bt*.62,.03],[0,.3,0]],.004,F)}),_(a.gloss,0,.15,0,.22,.3,.22,F)};Lt(-2.06,-1.15,1.55),Lt(5,-1.4,1.7);let Zt=new gt;Zt.position.set(-3.55,k,-2.1),l.add(Zt),_(S(11867164,.5),0,.62,0,1,.56,.62,Zt);for(let Z=0;Z<6;Z++)_(S(15920354),-.42+Z*.17,.62,.312,.07,.56,.01,Zt);_(new ys({color:16777215,transparent:!0,opacity:.22,roughness:.1}),0,1.2,0,.92,.6,.54,Zt);for(let Z=0;Z<46;Z++)f(Z%3?S(16774088):S(16768906),-.38+.76*Y(Z),.95+.22*Y(Z+20),-.2+.44*Y(Z+60),.055,.05,.055,Zt);_(a.gold,0,1.53,0,1.04,.05,.66,Zt),_(S(11867164,.5),0,1.66,0,.9,.2,.5,Zt),p(a.white,0,1.66,.26,.075,Zt);for(let Z of[1,-1]){let it=new Rt(new ln(.24,.028,8,36),a.gold);it.position.set(Z*.36,.24,.36),Zt.add(it);for(let bt=0;bt<4;bt++)d(a.gold,Z*.36,.24,.36,.01,.01,.46,Zt,[0,0,bt*Math.PI/4],6)}let Ft=new gt;Ft.position.set(5.9,k,-4.6),l.add(Ft);for(let Z=0;Z<16;Z++){let it=Z/16*Math.PI*2,bt=new hn({color:Z%2?10820128:15920354,roughness:.8,side:Tn}),F=new Rt(new yi(1.7,1.75,1.4,4,1,!0,it,Math.PI/8),bt),W=new Rt(new qn(1.95,1.3,4,1,!0,it,Math.PI/8),bt);F.position.y=.7,W.position.y=2.02,Ft.add(F,W)}d(a.gold,0,2.85,0,.02,.02,.5,Ft),_(a.gloss,.18,3,0,.34,.18,.01,Ft);let Jt=new gt;Jt.position.set(-6,k,-2.6),l.add(Jt),_(S(11867164,.6),0,.55,0,1.3,1.1,.8,Jt),_(nn(M?16767120:9418952,M?1.3:.6),0,1.42,0,1.1,.62,.6,Jt);for(let Z of[1,-1])_(S(15920354),Z*.62,1.42,.36,.07,.66,.07,Jt);for(let Z=0;Z<8;Z++)_(Z%2?S(15920354):S(10820128),-.63+Z*.18,1.86,.34,.18,.05,.52,Jt,[.45,0,0]);_(S(11867164,.6),0,1.98,0,1.44,.3,.8,Jt),p(a.gold,0,1.98,.41,.11,Jt);for(let Z of[-2.75,3.95])d(a.black,Z,1.1,-2.35,.035,.05,2.3,l),f(nn(16769184,M?2.4:.7),Z,2.34,-2.35,.14,.16,.14,l),d(a.black,Z,2.5,-2.35,.05,.12,.07,l);if(be(l,[[-6.5,3.1,-2.4],[-4.6,2.72,-2.4],[-2.7,3.05,-2.4],[-.9,2.74,-2.45],[.9,3.05,-2.5],[2.6,2.78,-2.45],[4.2,3.05,-2.4],[6.6,2.8,-2.4]],M),y)for(let[Z,it,bt,F]of[[.55,2.75,16765562,.55],[-3.6,3.15,16738936,.45],[4.6,3,9099519,.5]])for(let W=0;W<16;W++){let et=W/16*Math.PI*2;for(let St=1;St<5;St++)$(f(nn(bt,2.2-St*.3),Z+Math.cos(et)*F*St*.22,it+Math.sin(et)*F*St*.22-St*St*.006,E+.5,.02,.02,.006,l))}if(oe(b,v,{day:[1.1,1.8,16774366],dusk:[.75,1.3,16752748],night:[.5,.6,11577599]}),M)for(let Z of[-2.4,2.4]){let it=new Mi(16756832,6,7,1.6);it.position.set(Z,2.1,-1.7),l.add(it)}},bedroom(l,v,b){let y=(vt,Gt=.8,Ae)=>u(vt,Gt,Ae),M=v==="night",E=v==="dusk",R=-.11,L=-2.7,D=(vt,Gt=1)=>new hn({color:0,emissive:vt,emissiveIntensity:Gt}),H=y(8014640,.6),B=y(4926752,.65),K=y(15327187,.85),ct=y(9244694,.9),Lt=y(10820128,.9),Zt=y(3814969,.9),Ft=y(15920872,.8),Jt=_(y(6968919,.95),0,2.6,L-.05,16,5.6,.1,l);Jt.castShadow=!1,_(y(4404794,.9),0,.42,L+.02,16,1.06,.05,l),_(B,0,.97,L+.05,16,.07,.09,l),_(B,0,R+.09,L+.05,16,.18,.08,l);for(let vt=-10;vt<=10;vt++)_(y(3747121,.9),vt*.78,.44,L+.055,.03,.92,.02,l);for(let vt=0;vt<17;vt++){let Gt=L+.2+vt*.4,Ae=_(y([7161137,7686965,6504493,7358515][vt%4],.55),0,R-.03,Gt,16,.06,.394,l);Ae.castShadow=!1;for(let en=-3;en<=3;en++)_(B,en*2.3+vt%3*.77,R+.001,Gt,.012,.004,.39,l).castShadow=!1}let Z=y(3813942,.95),it=d(Z,0,R+.012,-.05,2.25,2.25,.024,l,null,72);it.castShadow=!1;for(let[vt,Gt]of[[2.12,K],[1.9,ct]]){let Ae=new Rt(new ln(vt,.022,8,90),Gt);Ae.rotation.x=Math.PI/2,Ae.position.set(0,R+.026,-.05),Ae.scale.z=.3,Ae.receiveShadow=!0,l.add(Ae)}let bt=d(new Xn({color:787718,transparent:!0,opacity:.55}),0,R+.03,0,1.68,1.68,.004,l,null,64);bt.castShadow=!1;let F=new gt;F.position.set(-1.38,2.02,L+.03),l.add(F);let W={day:[9425141,14151935],dusk:[15764043,16763274],night:[726068,1911900]}[v];_(D(W[0],M?.8:1),0,.33,0,1.36,.7,.02,F),_(D(W[1],M?.8:1),0,-.33,0,1.36,.64,.02,F);let et=f(D(M?16774088:E?16769162:16773808,1.5),M?.34:-.34,M?.36:E?-.2:.34,.02,.135,.135,.01,F);if(et.castShadow=!1,M){f(D(726068,.8),.41,.4,.035,.115,.115,.01,F);for(let vt=0;vt<16;vt++)f(D(16777215,1.3),-.62+(Math.sin(vt*12.99)*43758.5%1+1)%1*1.24,-.12+(Math.sin(vt*78.23)*12345.6%1+1)%1*.74,.022,.009+vt%3*.004,.009+vt%3*.004,.004,F)}else for(let[vt,Gt,Ae]of[[.28,.3,.15],[.44,.26,.11],[.13,.25,.1],[-.3,-.02,.1],[-.17,-.05,.08]])f(D(E?16767408:16777215,1.1),vt,Gt,.022,Ae*1.5,Ae*.7,.01,F);for(let[vt,Gt,Ae]of[[-.46,-.52,.22],[-.12,-.55,.2],[.22,-.52,.24],[.52,-.54,.19]])f(D(M?793116:E?7031344:6265426,.8),vt,Gt,.03,Ae,Ae*.62,.01,F);_(Ft,0,.71,.05,1.56,.09,.12,F),_(Ft,0,-.7,.07,1.62,.1,.2,F);for(let vt of[-.73,0,.73])_(Ft,vt,0,.05,vt?.09:.05,1.4,.1,F);_(Ft,0,.02,.05,1.4,.05,.08,F);let St=d(B,0,.9,.14,.025,.025,2.1,F,[0,0,Math.PI/2]);for(let vt of[1,-1]){f(B,vt*1.06,.9,.14,.05,.05,.05,F);for(let Gt=0;Gt<5;Gt++)d(ct,vt*(.66+Gt*.085),.09,.14+Gt%2*.05,.062,.072,1.62,F,null,14);_(a.gold,vt*.84,-.18,.21,.42,.05,.05,F)}let ut=new gt;ut.position.set(2.05,R,-1.78),l.add(ut),_(H,0,.24,0,2.9,.26,1.42,ut);for(let vt of[-1.38,1.38])for(let Gt of[-.62,.62])d(B,vt,.06,Gt,.05,.04,.12,ut);_(H,1.46,.72,0,.12,1.25,1.46,ut),_(H,-1.46,.4,0,.1,.55,1.46,ut),_(Ft,0,.47,0,2.76,.22,1.34,ut),f(Ft,1.02,.66,.06,.3,.14,.5,ut),f(K,.84,.72,.22,.22,.13,.32,ut,[0,0,.5]);let ue=_(ct,-.42,.52,.01,1.92,.22,1.42,ut);for(let vt=0;vt<6;vt++)f(Lt,-1.25+vt*.33,.62,.02,.2,.045,.7,ut);_(K,.5,.6,.01,.2,.09,1.43,ut),p(Ft,-.35,.47,.73,.15,ut),p(Ft,-1,.47,.73,.1,ut,[0,0,.4]),p(Ft,.22,.47,.73,.1,ut,[0,0,-.4]);let Ee=new gt;Ee.position.set(-2.02,R,-2.1),l.add(Ee),_(H,0,.36,0,.74,.62,.56,Ee),_(B,0,.69,0,.82,.05,.62,Ee);for(let vt of[.5,.24])_(y(9066296,.6),0,vt,.285,.64,.21,.02,Ee),f(a.gold,0,vt,.31,.03,.03,.03,Ee);d(a.gold,-.12,.74,0,.11,.13,.04,Ee),d(a.gold,-.12,.9,0,.018,.018,.3,Ee);let Ie=new Rt(new yi(.15,.26,.3,28,1,!0),new hn({color:16768942,emissive:16757850,emissiveIntensity:v==="day"?.25:1.5,side:Tn}));Ie.position.set(-.12,1.14,0),Ee.add(Ie),f(D(16769704,v==="day"?.6:2.5),-.12,1.1,0,.06,.06,.06,Ee),f(a.gloss,.22,.8,.1,.095,.095,.05,Ee),f(Ft,.22,.8,.135,.075,.075,.025,Ee),_(a.black,.22,.815,.162,.008,.045,.004,Ee),_(a.black,.237,.8,.162,.038,.008,.004,Ee);for(let vt of[1,-1])f(a.gold,.22+vt*.06,.895,.1,.035,.028,.03,Ee);let Te=(vt,Gt,Ae,en,Hn,mi)=>{let ve=new gt;return ve.position.set(vt,Gt,L+.05),l.add(ve),_(Hn,0,0,0,Ae,en,.05,ve),_(mi,0,0,.02,Ae-.1,en-.1,.03,ve),ve},Ke=Te(1.28,2.1,.78,1,B,y(15721686));p(a.gloss,0,.12,.04,.27,Ke),_(a.black,0,-.3,.04,.44,.045,.01,Ke),_(Zt,0,-.38,.04,.3,.03,.01,Ke);let dn=Te(2.06,2.38,.5,.5,a.gold,y(9244694));f(Ft,0,-.02,.03,.15,.14,.01,dn);for(let vt of[1,-1])f(Ft,vt*.1,.12,.03,.05,.08,.01,dn,[0,0,-vt*.3]);for(let vt of[1,-1])f(a.black,vt*.05,.01,.045,.018,.022,.006,dn);f(a.black,0,-.05,.045,.025,.018,.006,dn);let je=new gt;je.position.set(2.12,1.72,L+.18),l.add(je),_(H,0,0,0,.86,.05,.28,je),d(a.gold,-.24,.1,0,.07,.05,.05,je),d(a.gold,-.24,.17,0,.018,.018,.12,je),d(a.gold,-.24,.28,0,.095,.045,.14,je);for(let vt of[1,-1]){let Gt=new Rt(new ln(.042,.01,8,20),a.gold);Gt.position.set(-.24+vt*.1,.28,0),je.add(Gt)}for(let vt=0;vt<4;vt++)_([Lt,K,Zt,y(10254908)][vt],.06+vt*.062,.15-vt%2*.02,0,.05,.25-vt%2*.04,.18,je,vt===3?[0,0,-.16]:null);let le=[];for(let vt=0;vt<=26;vt++){let Gt=-6.5+vt*.5;le.push([Gt,3.02-.16*Math.abs(Math.sin(vt*Math.PI/4)),L+.1])}x(a.black,le,.01,l);for(let vt=1;vt<26;vt++)f(D([16764794,16747114][vt%2],v==="day"?.7:2.2),le[vt][0],le[vt][1]-.07,L+.11,.036,.05,.036,l).castShadow=!1;let Kt=new gt;Kt.position.set(1.98,R+.07,-.62),Kt.rotation.y=.5,l.add(Kt),d(K,0,0,0,.045,.045,.3,Kt,[0,0,Math.PI/2]);for(let vt of[1,-1])for(let Gt of[1,-1])f(K,vt*.16,0,Gt*.05,.065,.06,.06,Kt);let _e=f(y(13229086,.8),-2.16,R+.15,-.72,.15,.15,.15,l),Se=new Rt(new ln(.151,.01,8,40),Ft);Se.position.copy(_e.position),Se.rotation.set(.6,.5,0),l.add(Se);let ee=new gt;ee.position.set(-3.75,R,-2.35),l.add(ee),_(B,0,1.15,-.16,1.5,2.3,.05,ee);for(let vt of[-.75,.75])_(H,vt,1.15,0,.06,2.3,.42,ee);for(let vt=0;vt<5;vt++)if(_(H,0,.04+vt*.56,0,1.5,.05,.42,ee),vt<4)for(let Gt=0;Gt<9-vt;Gt++){let Ae=.3+(Gt*7+vt*3)%5*.028;_([ct,K,Zt,y(9071162),y(3559531),Lt][(Gt+vt*2)%6],-.62+Gt*.105,.07+vt*.56+Ae/2,.02,.085,Ae,.28,ee)}f(a.gloss,.48,.07+3*.56+.13,.05,.13,.13,.13,ee),se(y(14180378),.14,(()=>{let vt=new gt;return vt.position.set(.5,.07+2*.56+.15,.05),ee.add(vt),vt})(),a.line);let pe=(vt,Gt,Ae)=>{let en=new gt;en.position.set(vt,R,Gt),en.scale.setScalar(Ae),l.add(en),d(y(14275272),0,.22,0,.26,.19,.44,en),d(B,0,.44,0,.23,.23,.02,en);for(let Hn=0;Hn<11;Hn++){let mi=Hn*2.4,ve=.3+Hn%4*.11;f(Hn%2?y(3107628,.6):y(4162872,.6),Math.cos(mi)*ve*.62,.7+ve*.9+Hn%3*.1,Math.sin(mi)*ve*.5,.1,.3,.035,en,[Math.sin(mi)*.7,-mi,-Math.cos(mi)*.8])}};pe(-2.78,-2.25,.95),pe(6.1,-2.1,1.15);let me=new gt;me.position.set(4.75,R,-2.15),l.add(me),_(H,0,.92,0,1.7,.07,.72,me);for(let vt of[-.76,.76])_(B,vt,.45,0,.08,.9,.64,me);_(a.black,0,1.36,-.16,.82,.5,.04,me),_(D(8000024,.8),0,1.36,-.135,.76,.44,.01,me),p(Ft,0,1.35,-.125,.11,me),d(a.black,0,1.03,-.16,.03,.03,.18,me),_(Zt,0,.97,.14,.56,.02,.18,me),d(a.gloss,.56,1.03,.1,.055,.045,.13,me);let cn=Te(4.75,2.45,1.1,.62,B,Zt);for(let vt=0;vt<3;vt++)f(vt===1?a.gold:K,-.32+vt*.32,0,.03,.11,.11,.012,cn);let Ge=new gt;Ge.position.set(-5.6,R,L+.06),l.add(Ge),_(B,0,1.45,0,1.3,2.95,.08,Ge),_(y(9066296,.6),0,1.43,.03,1.1,2.78,.07,Ge);for(let vt of[2.05,.8])_(H,0,vt,.07,.8,vt>1?1:.95,.03,Ge);f(a.gold,.44,1.38,.12,.05,.05,.05,Ge),b.hemi.intensity={day:.95,dusk:.6,night:.42}[v],b.key.intensity={day:1.5,dusk:1.1,night:.55}[v],b.key.color.set({day:16774370,dusk:16757370,night:10335487}[v]);let In=new Mi(16756832,v==="day"?1.2:7,6,1.6);In.position.set(-2.05,1.25,-1.75),l.add(In);let zn=new Mi(16751200,v==="day"?.6:3.2,8,1.6);zn.position.set(1.6,2.7,-1.6),l.add(zn)}},ne=new xs,ze=new gt;ne.add(ze),ne.environment=n.environment,ne.environmentIntensity=.28;let ke={hemi:new Ir(16771548,4861738,.8),key:new Ss(16777215,1.2)};ke.key.position.set(-2.4,5.5,5.5),ke.key.castShadow=!0,ke.key.shadow.mapSize.set(1024,1024),ke.key.shadow.radius=6,ke.key.shadow.bias=-.001,ke.key.shadow.normalBias=.03,Object.assign(ke.key.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:.5,far:16}),ne.add(ke.hemi,ke.key);let Je=null,yn="",Be=null,ce=null,oi=()=>Je?`${Je}|${Wo(ce??new Date().getHours())}|${i.width}x${i.height}`:"";function Ze(){let l=oi();if(l===yn)return;let v=yn.split("|"),b=l.split("|");if(yn=l,!l){n.background=null,Be?.dispose(),Be=null;return}(v[0]!==b[0]||v[1]!==b[1]||!ze.children.length)&&(ie(ze),Ce[Je](ze,b[1],ke)),Be?.dispose(),Be=new di(i.width,i.height,{type:e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")?ws:fi,samples:4}),e.setRenderTarget(Be),e.render(ne,r),e.setRenderTarget(null),n.background=Be.texture}let Cn=[];for(let l=0;l<46;l++){let v=new Rt(new jn(.05,.008,.03),new hn({color:[14426920,16119286,15778666,9276820][l%4],roughness:.5}));v.visible=!1,n.add(v),Cn.push({c:v,v:new G,r:new G,t:0})}let $e={coat:"white",wear:null,form:3,fat:.5,m:.4,act:null,full:0},Ve=null,Sn=t.yaw??null,qe=0,Qe=null,Re=0,Un=0,Rn=0,Zn=!1,tn=null,Dr=2,Oi=!1,Bi=0,cr=0,Xo=t.dpr||2,dl=!0,qo=!1,Yo=()=>{let l=i.clientWidth,v=i.clientHeight;if(!l||!v)return;let b=Math.min(Xo,devicePixelRatio||1);e.setPixelRatio(b),e.setSize(l,v,!1),r.aspect=l/v,r.updateProjectionMatrix(),Bi=0},pl=l=>l<.5?2*l*l:1-(-2*l+2)**2/2,Zo={jump:.95,flex:1.9,dance:2.6,spin:1.2,wave:1.9,grow:1.5,morph:1.3,eat:2.6};function ml(l=Cn.length){for(let v of Cn.slice(0,l))v.c.visible=!0,v.t=1.6+Math.random()*.9,v.c.position.set((Math.random()-.5)*.5,2.3,(Math.random()-.5)*.5),v.v.set((Math.random()-.5)*3,2+Math.random()*2.2,(Math.random()-.5)*3),v.r.set(Math.random()*9,Math.random()*9,Math.random()*9)}function ru(l){Oi||tn?.k==="morph"||(["sleep","doze","full"].includes(yt?.act)?l="grow":yt?.act?l=l==="morph"?l:"jump":l==="flex"&&yt?.form>=4&&(l="eat"),tn={k:l,t:0,d:Zo[l]||1},zi())}let Ur=()=>{let l=Ve?.form!==$e.form,v=Ve&&(Ve.act!==$e.act||!!Ve.wear!=!!$e.wear);Wt=$e.wear,N=$e.coat,Ve={coat:$e.coat,wear:$e.wear,form:$e.form,fat:$e.fat,act:$e.act,full:$e.full},At(Ve.form,Ve.fat,$e.m,Ve.act,Ve.full),(l||v)&&!qo&&(Sn=t.yaw??(!Ve.act&&Ni[Ve.wear]?.22:Ve.act?It[Ve.act]??.42:O[Ve.form])),(!Oi||l)&&(Bi=Bi||0)},gl=()=>!Ve||Ve.wear!==$e.wear||Ve.coat!==$e.coat||Ve.form!==$e.form||Math.abs(Ve.fat-$e.fat)>.02||Ve.act!==$e.act||Math.abs(Ve.full-$e.full)>.1;function xl(l){Re+=l,C.value=Oi?0:Re;let v=Oi?0:1;Ve||Ur(),gl()&&!tn&&(Oi?Ur():tn={k:"morph",t:0,d:Zo.morph});let b=0,y=0,M=0,E=0,R=0,L=0,D=.03+.03*Math.sin(Re*(yt.form===1?9:3.4))*v,H=1,B=yt.form>=4&&!yt.act?Math.max(0,Math.sin(Re*.55))**6*v:0,K=1,ct=0;if(tn){tn.t+=l;let F=Yn(tn.t/tn.d,0,1),W=Math.sin(F*Math.PI);if(tn.k==="jump"){let et=Yn((F-.2)/.55,0,1);b=.42*4*et*(1-et),y=F<.2?-.1*Math.sin(F/.2*Math.PI):F>.75?-.12*Math.sin((F-.75)/.25*Math.PI):.04,E=-.12*Math.sin(et*Math.PI*2),D=.2,H=3}if(tn.k==="flex"&&(ct=W,y=.03*Math.sin(tn.t*11)*W),tn.k==="dance"){let et=tn.t*8.5;M=.09*Math.sin(et)*W,b=.09*Math.abs(Math.sin(et))*W,R=.4*Math.sin(et/2)*W,D=.15,H=3}tn.k==="spin"&&(R=pl(F)*Math.PI*2,b=.12*W),tn.k==="wave"&&(L=W,D=.14,H=2.5),tn.k==="eat"&&(B=Math.max(B,$t(0,.2,F)*$t(1,.8,F))),tn.k==="grow"&&(y=.05*Math.sin(tn.t*16)*(1-F)),tn.k==="morph"&&(R=pl(F)*Math.PI*4,K=1-.3*Math.exp(-(((F-.5)/.16)**2)),b=.25*W,F>=.5&&!tn.l&&(tn.l=1,Ur(),ml(22))),F>=1&&(tn=null)}let Lt=yt.act?9:yt.form,Zt=Math.sin(Re*(yt.act==="sleep"?1.5:2.1))*v,Ft=yt.body;Xt.position.y=b,Xt.rotation.set(E,R,M),Xt.scale.setScalar(K),yt.props.scale.setScalar(K<.99?Math.max(.01,2*K-1):1),Ft.scale.set(1+.006*Zt-y*.4,1+.008*Zt+y,1+.008*Zt-y*.4);let Jt=[0,0,0],Z=null;if(yt.act&&(Z=pt(Re,l,v),Jt=Z.hr||Jt,D=(Z.mo??.04)+(v&&!Z.slow?.02*Math.sin(Re*5):0),Z.breathe&&Ft.scale.set(1+Z.breathe*.6,1,1+Z.breathe*1.6),(Z.slow||Z.tail)&&(H=.25),L)){let F=yt.limbs[0];F.w.rotation.z+=.3*Math.sin(Re*10)*L}if(Lt===1){let F=Re*8.5*v+.9;Ft.position.y=.07+.05*Math.abs(Math.sin(F)),Ft.rotation.x=.025*Math.sin(F*2);for(let W of yt.limbs)W.rotation.x=.62*Math.sin(F+W.userData.ph)*(W.userData.front?1:-1)*(W.userData.front?1:.85);Jt=[.03*Math.sin(F*2),0,0]}if(Lt===3){let F=v*.5*(1-Math.cos(Re*1.9));Ft.position.y=.045-.15*F,Ft.rotation.x=-.02*F;for(let W of yt.limbs)W.position.y0??=W.position.y,W.scale.y=1-.15*F/(W.userData.front?.68:.63);Jt=[-.07*F,0,0]}if(Lt===0&&(Jt=[.02*Zt,.16*Math.sin(Re*.7)*v,.05*Math.sin(Re*1.1)*v]),Lt===2&&(Ft.scale.x+=.035*ct+.01*Zt,Ft.scale.z+=.03*ct,Jt=[-.05*ct,.06*Math.sin(Re*.8)*v,0]),Lt===4||Lt===5){Jt=[-.05+.05*B,.03*Math.sin(Re)*v,.05*Math.sin(Re*1.7)*v];let[F,W]=yt.limbs;F.rotation.set(-.55*B-.25*L,-.35*B*(Lt===5?1:.9),.25*L*Math.sin(Re*9)),Lt===5&&(W.rotation.x=-.06*Math.sin(Re*1.7)*v),B>.5&&(D=.1*Math.abs(Math.sin(Re*12))),yt.limbs[2].rotation.x=.05*Math.sin(Re*2.3)*v,yt.limbs[3].rotation.x=.05*Math.sin(Re*2.3+1.5)*v}else if(Lt!==9)if(L&&Lt!==3){let F=yt.limbs[0];F.rotation.x=-1.25*L+0,F.rotation.z=.25*Math.sin(Re*10)*L}else Lt!==1&&(yt.limbs[0].rotation.x=0,yt.limbs[0].rotation.z=0);Z?yt.headG.rotation.set(...Jt):yt.headG.rotation.set(Jt[0]+(Lt>=4?-.06:0),Jt[1]+[-.28,-.24,-.16,-.34,-.04,-.02][Lt],Jt[2]+(Lt<4?.05:.02)),yt.head.jaw.rotation.x=D,yt.tail.rotation.z=.16*Math.sin(Re*5*(H>1?2:1))*v*Math.min(2,H),yt.tail.rotation.y=.12*Math.sin(Re*3.1)*v,Dr-=l,Dr<-.13&&(Dr=2+Math.random()*3.5);for(let F of yt.head.eyes)F.scale.y=Dr<0&&v?.1:.84;Et.children.forEach((F,W)=>{let et=F.userData,St=et.s;if(et.orb!=null){let ut=Re*.9*v+et.orb*6.283;F.position.set(Math.cos(ut)*1.05,1.15+.5*Math.sin(ut*1.7+et.orb*9),Math.sin(ut)*.8),F.scale.setScalar(St*(.7+.5*Math.sin(Re*4+W*2)*v));return}if(et.z!=null){let ut=(Re*.28*v+et.z+.15)%1,ue=yt.act==="sleep";F.position.set((ue?-.55:.42)+.42*ut+.05*Math.sin(Re*2+W),(ue?1.25:1.75)+.85*ut,.3),F.scale.setScalar(.09+.15*ut),F.rotation.z=.25*Math.sin(Re*1.4+W*2),F.visible=ut>.05&&ut<.96;return}if(et.note!=null){let ut=(Re*.4*v+et.note+.1)%1;F.position.set((W%2?1:-1)*(.95+.25*ut)+.06*Math.sin(Re*4+W),.9+1*ut,.3),F.scale.setScalar(Math.sin(ut*Math.PI)*.95+.05),F.rotation.z=.2*Math.sin(Re*5+W);return}if(et.line){F.visible=Math.abs(Math.sin(Sn))>.25,F.position.x=-Math.sign(Math.sin(Sn)||1)*(1.15+.18*((Re*2.4+W*.33)%1));return}F.scale.setScalar(St*(1+(St===1&&Lt===9?.03:.14)*Math.sin(Re*3.2+W*1.7)*v)),Lt===1&&(F.visible=Math.abs(Math.sin(Sn))>.25,F.position.x=-Math.sign(Math.sin(Sn)||1)*(1.26+.1*((Re*2.2+W*.33)%1)))}),Et.visible=K>.97,Qe||(qe*=Math.exp(-l*2.3),Sn+=qe*l),Ct.rotation.y=Sn,Si.rotation.y=Sn;for(let F of Cn)F.c.visible&&(F.t-=l,F.v.y-=5.5*l,F.v.multiplyScalar(1-l*.9),F.c.position.addScaledVector(F.v,l),F.c.rotation.set(F.r.x*Re,F.r.y*Re,F.r.z),(F.t<0||F.c.position.y<0)&&(F.c.visible=!1));let it=Math.tan(r.fov*Math.PI/360),bt=Math.max(1.72/it,1.6/(it*r.aspect))*(t.zoom||1);Bi=Bi?ge(Bi,bt,1-Math.exp(-l*4)):bt,r.position.set(0,1.2+Bi*.13,Bi),r.lookAt(0,1.2,0),(Je||yn)&&(r.updateMatrixWorld(),Ze()),e.render(n,r),dl&&(dl=!1,t.onReady?.())}let _l=()=>tn||Qe||Math.abs(qe)>.02||gl()||Cn.some(l=>l.c.visible);function $o(l){if(Rn=0,!Zn)return;let v=l-Un;if(v<(_l()?14:31)){Rn=requestAnimationFrame($o);return}if(Un=l,cr=v>42&&v<400?cr+1:Math.max(0,cr-2),cr>20)if(cr=0,z.k)Xo>1.25&&(Xo=1.25,o.shadow.mapSize.set(512,512),o.shadow.map?.dispose(),o.shadow.map=null,Yo());else{z.k=.6;for(let b of V)b.lod(.6)}xl(Math.min(tn?.14:.05,v/1e3)),(!Oi||_l())&&(Rn=requestAnimationFrame($o))}function zi(){Zn&&!Rn&&(Rn=requestAnimationFrame($o))}i.style.touchAction="pan-y",i.addEventListener("pointerdown",l=>{Qe={x:l.clientX,y:l.clientY,yaw:Sn,t:performance.now(),m:0,px:l.clientX,pt:performance.now()},qe=0,i.setPointerCapture(l.pointerId),zi()}),i.addEventListener("pointermove",l=>{if(!Qe)return;let v=l.clientX-Qe.x,b=performance.now();Qe.m=Math.max(Qe.m,xn(v,l.clientY-Qe.y)),Qe.m>8&&(qo=!0),Sn=Qe.yaw+v*.011;let y=(l.clientX-Qe.px)*.011/Math.max(.008,(b-Qe.pt)/1e3);qe=ge(qe,Yn(y,-14,14),.5),Qe.px=l.clientX,Qe.pt=b,zi()});let vl=l=>{if(!Qe)return;let v=l.type==="pointerup"&&Qe.m<8&&performance.now()-Qe.t<450;(performance.now()-Qe.pt>90||Oi)&&(qe=0),Qe=null,v&&t.onTap?.(),zi()};i.addEventListener("pointerup",vl),i.addEventListener("pointercancel",vl),i.addEventListener("keydown",l=>{(l.key==="ArrowLeft"||l.key==="ArrowRight")&&(l.preventDefault(),qo=!0,Sn+=l.key==="ArrowLeft"?-.3:.3,zi()),(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),t.onTap?.())});let yl=new ResizeObserver(()=>{Yo(),zi()});return yl.observe(i),Yo(),{play:ru,party:ml,show(l){Zn=l,Un=performance.now(),l?zi():Rn&&(cancelAnimationFrame(Rn),Rn=0)},set(l){if(l.form!=null&&($e.form=Yn(Math.round(l.form),0,5)),l.fat!=null&&($e.fat=Yn(l.fat,0,1)),l.m!=null&&($e.m=l.m),l.act!==void 0&&($e.act=Ts[l.act]?l.act:null),l.coat!==void 0&&($e.coat=l.coat in w?l.coat:"white"),l.fit!==void 0&&($e.wear=Ni[l.fit]?l.fit:null),l.full!=null&&($e.full=Yn(l.full,0,1)),l.room!==void 0&&(Je=Ce[l.room]?l.room:null),l.hour!==void 0&&(ce=l.hour),l.still!=null&&(Oi=l.still),l.now&&(tn=null,Ur()),l.acc){let v=!1;for(let b in ye){let y=l.acc.includes(b)?1:0;ye[b]!==y&&(ye[b]=y,v=!0)}v&&As()}l.part!=null&&ar.forEach((v,b)=>{v.material=b<Math.round(l.part*60)?Lr:es}),zi()},info:()=>({...e.info.render}),frame(l={}){return l.yaw!=null&&(Sn=l.yaw),l.t!=null&&(Re=l.t),l.move&&(tn={k:l.move,t:l.at,d:Zo[l.move]}),xl(1e-4),Ve.form},dispose(){Zn=!1,Be?.dispose(),yl.disconnect(),e.dispose()}}}export{Ng as createAvatar};
