/* CalBuddy avatar. Source: src/avatar.src.js. Includes three.js r170, MIT License, see src/THREE-LICENSE.txt */
var Qh=0,gl=1,jh=2;var Sh=1,$c=2,Pi=3,Zi=0,Bn=1,Rn=2,qi=0,Hs=1,xl=2,_l=3,vl=4,tu=5,os=100,eu=101,nu=102,iu=103,su=104,ru=200,ou=201,au=202,cu=203,Aa=204,Ca=205,lu=206,hu=207,uu=208,du=209,fu=210,pu=211,mu=212,gu=213,xu=214,Ra=0,Ia=1,Pa=2,qs=3,La=4,Da=5,Ua=6,Na=7,wh=0,_u=1,vu=2,Yi=0,yu=1,Mu=2,bu=3,Jc=4,Su=5,wu=6,Eu=7;var Eh=300,Ys=301,Zs=302,Fa=303,Oa=304,Oo=306,Ba=1e3,ls=1001,za=1002,fi=1003,Tu=1004;var Ur=1005;var yi=1006,qo=1007;var hs=1008;var pi=1009,Th=1010,Ah=1011,_r=1012,Kc=1013,us=1014,Di=1015,Ms=1016,Qc=1017,jc=1018,$s=1020,Ch=35902,Rh=1021,Ih=1022,di=1023,Ph=1024,Lh=1025,Gs=1026,Js=1027,Dh=1028,tl=1029,Uh=1030,el=1031;var nl=1033,ro=33776,oo=33777,ao=33778,co=33779,ka=35840,Va=35841,Ha=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,Za=37809,$a=37810,Ja=37811,Ka=37812,Qa=37813,ja=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,lo=36492,ac=36494,cc=36495,Nh=36283,lc=36284,hc=36285,uc=36286;var ho=2300,dc=2301,Yo=2302,yl=2400,Ml=2401,bl=2402;var Au=3200,Cu=3201;var Fh=0,Ru=1,Xi="",Yn="srgb",tr="srgb-linear",Bo="linear",sn="srgb";var Ts=7680;var Sl=519,Iu=512,Pu=513,Lu=514,Oh=515,Du=516,Uu=517,Nu=518,Fu=519,wl=35044;var El="300 es",Ui=2e3,uo=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zo=Math.PI/180,fc=180/Math.PI;function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Cn(i,t,e){return Math.max(t,Math.min(e,i))}function Ou(i,t){return(i%t+t)%t}function $o(i,t,e){return(1-e)*i+e*t}function or(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class i{constructor(t,e,n,s,r,o,c,h,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,h,u)}set(t,e,n,s,r,o,c,h,u){let a=this.elements;return a[0]=t,a[1]=s,a[2]=c,a[3]=e,a[4]=r,a[5]=h,a[6]=n,a[7]=o,a[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[3],h=n[6],u=n[1],a=n[4],m=n[7],g=n[2],d=n[5],f=n[8],_=s[0],x=s[3],p=s[6],U=s[1],R=s[4],A=s[7],$=s[2],B=s[5],k=s[8];return r[0]=o*_+c*U+h*$,r[3]=o*x+c*R+h*B,r[6]=o*p+c*A+h*k,r[1]=u*_+a*U+m*$,r[4]=u*x+a*R+m*B,r[7]=u*p+a*A+m*k,r[2]=g*_+d*U+f*$,r[5]=g*x+d*R+f*B,r[8]=g*p+d*A+f*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],a=t[8];return e*o*a-e*c*u-n*r*a+n*c*h+s*r*u-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],a=t[8],m=a*o-c*u,g=c*h-a*r,d=u*r-o*h,f=e*m+n*g+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=m*_,t[1]=(s*u-a*n)*_,t[2]=(c*n-s*o)*_,t[3]=g*_,t[4]=(a*e-s*h)*_,t[5]=(s*r-c*e)*_,t[6]=d*_,t[7]=(n*h-u*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,c){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*c)+o+t,-s*u,s*h,-s*(-u*o+h*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jo=new Oe;function Bh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=fo("canvas");return i.style.display="block",i}var Tl={};function dr(i){i in Tl||(Tl[i]=!0,console.warn(i))}function zu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ku(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ye={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===sn&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===sn&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Bo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Al=[.64,.33,.3,.6,.15,.06],Cl=[.2126,.7152,.0722],Rl=[.3127,.329],Il=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[tr]:{primaries:Al,whitePoint:Rl,transfer:Bo,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:Cl,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:Al,whitePoint:Rl,transfer:sn,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:Cl,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});var As,pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=fo("canvas")),As.width=t.width,As.height=t.height;let n=As.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hu=0,po=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Ko(s[o].image)):r.push(Ko(s[o]))}else r=Ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gu=0,si=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ls,s=ls,r=yi,o=hs,c=di,h=pi,u=i.DEFAULT_ANISOTROPY,a=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=er(),this.name="",this.source=new po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ba:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ba:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=Eh;si.DEFAULT_ANISOTROPY=1;var rn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],a=h[4],m=h[8],g=h[1],d=h[5],f=h[9],_=h[2],x=h[6],p=h[10];if(Math.abs(a-g)<.01&&Math.abs(m-_)<.01&&Math.abs(f-x)<.01){if(Math.abs(a+g)<.1&&Math.abs(m+_)<.1&&Math.abs(f+x)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(u+1)/2,A=(d+1)/2,$=(p+1)/2,B=(a+g)/4,k=(m+_)/4,W=(f+x)/4;return R>A&&R>$?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=B/n,r=k/n):A>$?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=B/s,r=W/s):$<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt($),n=k/r,s=W/r),this.set(n,s,r,e),this}let U=Math.sqrt((x-f)*(x-f)+(m-_)*(m-_)+(g-a)*(g-a));return Math.abs(U)<.001&&(U=1),this.x=(x-f)/U,this.y=(m-_)/U,this.z=(g-a)/U,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new si(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new po(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mo=class extends si{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends si{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,c){let h=n[s+0],u=n[s+1],a=n[s+2],m=n[s+3],g=r[o+0],d=r[o+1],f=r[o+2],_=r[o+3];if(c===0){t[e+0]=h,t[e+1]=u,t[e+2]=a,t[e+3]=m;return}if(c===1){t[e+0]=g,t[e+1]=d,t[e+2]=f,t[e+3]=_;return}if(m!==_||h!==g||u!==d||a!==f){let x=1-c,p=h*g+u*d+a*f+m*_,U=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let $=Math.sqrt(R),B=Math.atan2($,p*U);x=Math.sin(x*B)/$,c=Math.sin(c*B)/$}let A=c*U;if(h=h*x+g*A,u=u*x+d*A,a=a*x+f*A,m=m*x+_*A,x===1-c){let $=1/Math.sqrt(h*h+u*u+a*a+m*m);h*=$,u*=$,a*=$,m*=$}}t[e]=h,t[e+1]=u,t[e+2]=a,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let c=n[s],h=n[s+1],u=n[s+2],a=n[s+3],m=r[o],g=r[o+1],d=r[o+2],f=r[o+3];return t[e]=c*f+a*m+h*d-u*g,t[e+1]=h*f+a*g+u*m-c*d,t[e+2]=u*f+a*d+c*g-h*m,t[e+3]=a*f-c*m-h*g-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,h=Math.sin,u=c(n/2),a=c(s/2),m=c(r/2),g=h(n/2),d=h(s/2),f=h(r/2);switch(o){case"XYZ":this._x=g*a*m+u*d*f,this._y=u*d*m-g*a*f,this._z=u*a*f+g*d*m,this._w=u*a*m-g*d*f;break;case"YXZ":this._x=g*a*m+u*d*f,this._y=u*d*m-g*a*f,this._z=u*a*f-g*d*m,this._w=u*a*m+g*d*f;break;case"ZXY":this._x=g*a*m-u*d*f,this._y=u*d*m+g*a*f,this._z=u*a*f+g*d*m,this._w=u*a*m-g*d*f;break;case"ZYX":this._x=g*a*m-u*d*f,this._y=u*d*m+g*a*f,this._z=u*a*f-g*d*m,this._w=u*a*m+g*d*f;break;case"YZX":this._x=g*a*m+u*d*f,this._y=u*d*m+g*a*f,this._z=u*a*f-g*d*m,this._w=u*a*m-g*d*f;break;case"XZY":this._x=g*a*m-u*d*f,this._y=u*d*m-g*a*f,this._z=u*a*f+g*d*m,this._w=u*a*m+g*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],c=e[5],h=e[9],u=e[2],a=e[6],m=e[10],g=n+c+m;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(a-h)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>c&&n>m){let d=2*Math.sqrt(1+n-c-m);this._w=(a-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(c>m){let d=2*Math.sqrt(1+c-n-m);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+a)/d}else{let d=2*Math.sqrt(1+m-n-c);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(h+a)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=e._x,h=e._y,u=e._z,a=e._w;return this._x=n*a+o*c+s*u-r*h,this._y=s*a+o*h+r*c-n*u,this._z=r*a+o*u+n*h-s*c,this._w=o*a-n*c-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,c=o*t._w+n*t._x+s*t._y+r*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-c*c;if(h<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let u=Math.sqrt(h),a=Math.atan2(u,c),m=Math.sin((1-e)*a)/u,g=Math.sin(e*a)/u;return this._w=o*m+this._w*g,this._x=n*m+this._x*g,this._y=s*m+this._y*g,this._z=r*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,c=t.z,h=t.w,u=2*(o*s-c*n),a=2*(c*e-r*s),m=2*(r*n-o*e);return this.x=e+h*u+o*m-c*a,this.y=n+h*a+c*u-r*m,this.z=s+h*m+r*a-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,c=e.y,h=e.z;return this.x=s*h-r*c,this.y=r*o-n*h,this.z=n*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new H,Ll=new Ji,ds=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),Fr.subVectors(this.max,ar),Cs.subVectors(t.a,ar),Rs.subVectors(t.b,ar),Is.subVectors(t.c,ar),zi.subVectors(Rs,Cs),ki.subVectors(Is,Rs),ji.subVectors(Cs,Is);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-ji.z,ji.y,zi.z,0,-zi.x,ki.z,0,-ki.x,ji.z,0,-ji.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-ji.y,ji.x,0];return!jo(e,Cs,Rs,Is,Fr)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,Cs,Rs,Is,Fr))?!1:(Or.crossVectors(zi,ki),e=[Or.x,Or.y,Or.z],jo(e,Cs,Rs,Is,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new H,new H,new H,new H,new H,new H,new H,new H],li=new H,Nr=new ds,Cs=new H,Rs=new H,Is=new H,zi=new H,ki=new H,ji=new H,ar=new H,Fr=new H,Or=new H,ts=new H;function jo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let c=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),h=t.dot(ts),u=e.dot(ts),a=n.dot(ts);if(Math.max(-Math.max(h,u,a),Math.min(h,u,a))>c)return!1}return!0}var Wu=new ds,cr=new H,ta=new H,vr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(ta)),this.expandByPoint(cr.copy(t.center).sub(ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new H,ea=new H,Br=new H,Vi=new H,na=new H,zr=new H,ia=new H,xc=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ea.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(ea);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),c=Vi.dot(this.direction),h=-Vi.dot(Br),u=Vi.lengthSq(),a=Math.abs(1-o*o),m,g,d,f;if(a>0)if(m=o*h-c,g=o*c-h,f=r*a,m>=0)if(g>=-f)if(g<=f){let _=1/a;m*=_,g*=_,d=m*(m+o*g+2*c)+g*(o*m+g+2*h)+u}else g=r,m=Math.max(0,-(o*g+c)),d=-m*m+g*(g+2*h)+u;else g=-r,m=Math.max(0,-(o*g+c)),d=-m*m+g*(g+2*h)+u;else g<=-f?(m=Math.max(0,-(-o*r+c)),g=m>0?-r:Math.min(Math.max(-r,-h),r),d=-m*m+g*(g+2*h)+u):g<=f?(m=0,g=Math.min(Math.max(-r,-h),r),d=g*(g+2*h)+u):(m=Math.max(0,-(o*r+c)),g=m>0?r:Math.min(Math.max(-r,-h),r),d=-m*m+g*(g+2*h)+u);else g=o>0?-r:r,m=Math.max(0,-(o*g+c)),d=-m*m+g*(g+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ea).addScaledVector(Br,g),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,h=n+o;return h<0?null:c<0?this.at(h,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,c,h,u=1/this.direction.x,a=1/this.direction.y,m=1/this.direction.z,g=this.origin;return u>=0?(n=(t.min.x-g.x)*u,s=(t.max.x-g.x)*u):(n=(t.max.x-g.x)*u,s=(t.min.x-g.x)*u),a>=0?(r=(t.min.y-g.y)*a,o=(t.max.y-g.y)*a):(r=(t.max.y-g.y)*a,o=(t.min.y-g.y)*a),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(c=(t.min.z-g.z)*m,h=(t.max.z-g.z)*m):(c=(t.max.z-g.z)*m,h=(t.min.z-g.z)*m),n>h||c>s)||((c>n||n!==n)&&(n=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){na.subVectors(e,t),zr.subVectors(n,t),ia.crossVectors(na,zr);let o=this.direction.dot(ia),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Vi.subVectors(this.origin,t);let h=c*this.direction.dot(zr.crossVectors(Vi,zr));if(h<0)return null;let u=c*this.direction.dot(na.cross(Vi));if(u<0||h+u>o)return null;let a=-c*Vi.dot(ia);return a<0?null:this.at(a/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class i{constructor(t,e,n,s,r,o,c,h,u,a,m,g,d,f,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,h,u,a,m,g,d,f,_,x)}set(t,e,n,s,r,o,c,h,u,a,m,g,d,f,_,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=c,p[13]=h,p[2]=u,p[6]=a,p[10]=m,p[14]=g,p[3]=d,p[7]=f,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s),a=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let g=o*a,d=o*m,f=c*a,_=c*m;e[0]=h*a,e[4]=-h*m,e[8]=u,e[1]=d+f*u,e[5]=g-_*u,e[9]=-c*h,e[2]=_-g*u,e[6]=f+d*u,e[10]=o*h}else if(t.order==="YXZ"){let g=h*a,d=h*m,f=u*a,_=u*m;e[0]=g+_*c,e[4]=f*c-d,e[8]=o*u,e[1]=o*m,e[5]=o*a,e[9]=-c,e[2]=d*c-f,e[6]=_+g*c,e[10]=o*h}else if(t.order==="ZXY"){let g=h*a,d=h*m,f=u*a,_=u*m;e[0]=g-_*c,e[4]=-o*m,e[8]=f+d*c,e[1]=d+f*c,e[5]=o*a,e[9]=_-g*c,e[2]=-o*u,e[6]=c,e[10]=o*h}else if(t.order==="ZYX"){let g=o*a,d=o*m,f=c*a,_=c*m;e[0]=h*a,e[4]=f*u-d,e[8]=g*u+_,e[1]=h*m,e[5]=_*u+g,e[9]=d*u-f,e[2]=-u,e[6]=c*h,e[10]=o*h}else if(t.order==="YZX"){let g=o*h,d=o*u,f=c*h,_=c*u;e[0]=h*a,e[4]=_-g*m,e[8]=f*m+d,e[1]=m,e[5]=o*a,e[9]=-c*a,e[2]=-u*a,e[6]=d*m+f,e[10]=g-_*m}else if(t.order==="XZY"){let g=o*h,d=o*u,f=c*h,_=c*u;e[0]=h*a,e[4]=-m,e[8]=u*a,e[1]=g*m+_,e[5]=o*a,e[9]=d*m-f,e[2]=f*m-d,e[6]=c*a,e[10]=_*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xu,t,qu)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Hi.crossVectors(n,Qn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Hi.crossVectors(n,Qn)),Hi.normalize(),kr.crossVectors(Qn,Hi),s[0]=Hi.x,s[4]=kr.x,s[8]=Qn.x,s[1]=Hi.y,s[5]=kr.y,s[9]=Qn.y,s[2]=Hi.z,s[6]=kr.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[4],h=n[8],u=n[12],a=n[1],m=n[5],g=n[9],d=n[13],f=n[2],_=n[6],x=n[10],p=n[14],U=n[3],R=n[7],A=n[11],$=n[15],B=s[0],k=s[4],W=s[8],w=s[12],S=s[1],D=s[5],j=s[9],K=s[13],nt=s[2],ut=s[6],rt=s[10],mt=s[14],at=s[3],Rt=s[7],Lt=s[11],xt=s[15];return r[0]=o*B+c*S+h*nt+u*at,r[4]=o*k+c*D+h*ut+u*Rt,r[8]=o*W+c*j+h*rt+u*Lt,r[12]=o*w+c*K+h*mt+u*xt,r[1]=a*B+m*S+g*nt+d*at,r[5]=a*k+m*D+g*ut+d*Rt,r[9]=a*W+m*j+g*rt+d*Lt,r[13]=a*w+m*K+g*mt+d*xt,r[2]=f*B+_*S+x*nt+p*at,r[6]=f*k+_*D+x*ut+p*Rt,r[10]=f*W+_*j+x*rt+p*Lt,r[14]=f*w+_*K+x*mt+p*xt,r[3]=U*B+R*S+A*nt+$*at,r[7]=U*k+R*D+A*ut+$*Rt,r[11]=U*W+R*j+A*rt+$*Lt,r[15]=U*w+R*K+A*mt+$*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],c=t[5],h=t[9],u=t[13],a=t[2],m=t[6],g=t[10],d=t[14],f=t[3],_=t[7],x=t[11],p=t[15];return f*(+r*h*m-s*u*m-r*c*g+n*u*g+s*c*d-n*h*d)+_*(+e*h*d-e*u*g+r*o*g-s*o*d+s*u*a-r*h*a)+x*(+e*u*m-e*c*d-r*o*m+n*o*d+r*c*a-n*u*a)+p*(-s*c*a-e*h*m+e*c*g+s*o*m-n*o*g+n*h*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],h=t[6],u=t[7],a=t[8],m=t[9],g=t[10],d=t[11],f=t[12],_=t[13],x=t[14],p=t[15],U=m*x*u-_*g*u+_*h*d-c*x*d-m*h*p+c*g*p,R=f*g*u-a*x*u-f*h*d+o*x*d+a*h*p-o*g*p,A=a*_*u-f*m*u+f*c*d-o*_*d-a*c*p+o*m*p,$=f*m*h-a*_*h-f*c*g+o*_*g+a*c*x-o*m*x,B=e*U+n*R+s*A+r*$;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=U*k,t[1]=(_*g*r-m*x*r-_*s*d+n*x*d+m*s*p-n*g*p)*k,t[2]=(c*x*r-_*h*r+_*s*u-n*x*u-c*s*p+n*h*p)*k,t[3]=(m*h*r-c*g*r-m*s*u+n*g*u+c*s*d-n*h*d)*k,t[4]=R*k,t[5]=(a*x*r-f*g*r+f*s*d-e*x*d-a*s*p+e*g*p)*k,t[6]=(f*h*r-o*x*r-f*s*u+e*x*u+o*s*p-e*h*p)*k,t[7]=(o*g*r-a*h*r+a*s*u-e*g*u-o*s*d+e*h*d)*k,t[8]=A*k,t[9]=(f*m*r-a*_*r-f*n*d+e*_*d+a*n*p-e*m*p)*k,t[10]=(o*_*r-f*c*r+f*n*u-e*_*u-o*n*p+e*c*p)*k,t[11]=(a*c*r-o*m*r-a*n*u+e*m*u+o*n*d-e*c*d)*k,t[12]=$*k,t[13]=(a*_*s-f*m*s+f*n*g-e*_*g-a*n*x+e*m*x)*k,t[14]=(f*c*s-o*_*s-f*n*h+e*_*h+o*n*x-e*c*x)*k,t[15]=(o*m*s-a*c*s+a*n*h-e*m*h-o*n*g+e*c*g)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,c=t.y,h=t.z,u=r*o,a=r*c;return this.set(u*o+n,u*c-s*h,u*h+s*c,0,u*c+s*h,a*c+n,a*h-s*o,0,u*h-s*c,a*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,c=e._z,h=e._w,u=r+r,a=o+o,m=c+c,g=r*u,d=r*a,f=r*m,_=o*a,x=o*m,p=c*m,U=h*u,R=h*a,A=h*m,$=n.x,B=n.y,k=n.z;return s[0]=(1-(_+p))*$,s[1]=(d+A)*$,s[2]=(f-R)*$,s[3]=0,s[4]=(d-A)*B,s[5]=(1-(g+p))*B,s[6]=(x+U)*B,s[7]=0,s[8]=(f+R)*k,s[9]=(x-U)*k,s[10]=(1-(g+_))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),c=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);let u=1/r,a=1/o,m=1/c;return hi.elements[0]*=u,hi.elements[1]*=u,hi.elements[2]*=u,hi.elements[4]*=a,hi.elements[5]*=a,hi.elements[6]*=a,hi.elements[8]*=m,hi.elements[9]*=m,hi.elements[10]*=m,e.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,o,c=Ui){let h=this.elements,u=2*r/(e-t),a=2*r/(n-s),m=(e+t)/(e-t),g=(n+s)/(n-s),d,f;if(c===Ui)d=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(c===uo)d=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=a,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=f,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,c=Ui){let h=this.elements,u=1/(e-t),a=1/(n-s),m=1/(o-r),g=(e+t)*u,d=(n+s)*a,f,_;if(c===Ui)f=(o+r)*m,_=-2*m;else if(c===uo)f=r*m,_=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-g,h[1]=0,h[5]=2*a,h[9]=0,h[13]=-d,h[2]=0,h[6]=0,h[10]=_,h[14]=-f,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new H,hi=new on,Xu=new H(0,0,0),qu=new H(1,1,1),Hi=new H,kr=new H,Qn=new H,Dl=new on,Ul=new Ji,Mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],h=s[1],u=s[5],a=s[9],m=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Cn(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Cn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Cn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Cn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-a,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-Cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-a,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yu=0,Nl=new H,Ls=new Ji,Ci=new on,Vr=new H,lr=new H,Zu=new H,$u=new Ji,Fl=new H(1,0,0),Ol=new H(0,1,0),Bl=new H(0,0,1),zl={type:"added"},Ju={type:"removed"},Ds={type:"childadded",child:null},sa={type:"childremoved",child:null},Gn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Mi,n=new Ji,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new Oe}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(lr,Vr,this.up):Ci.lookAt(Vr,lr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),sa.child=t,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,$u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,a=h.length;u<a;u++){let m=h[u];r(t.shapes,m)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(r(t.materials,this.material[h]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(r(t.animations,h))}}if(e){let c=o(t.geometries),h=o(t.materials),u=o(t.textures),a=o(t.images),m=o(t.shapes),g=o(t.skeletons),d=o(t.animations),f=o(t.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),a.length>0&&(n.images=a),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(c){let h=[];for(let u in c){let a=c[u];delete a.metadata,h.push(a)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new H(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new H,Ri=new H,ra=new H,Ii=new H,Us=new H,Ns=new H,kl=new H,oa=new H,aa=new H,ca=new H,la=new rn,ha=new rn,ua=new rn,as=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Ri.subVectors(n,e),ra.subVectors(t,e);let o=ui.dot(ui),c=ui.dot(Ri),h=ui.dot(ra),u=Ri.dot(Ri),a=Ri.dot(ra),m=o*u-c*c;if(m===0)return r.set(0,0,0),null;let g=1/m,d=(u*h-c*a)*g,f=(o*a-c*h)*g;return r.set(1-d-f,f,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,c,h){return this.getBarycoord(t,e,n,s,Ii)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ii.x),h.addScaledVector(o,Ii.y),h.addScaledVector(c,Ii.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return la.setScalar(0),ha.setScalar(0),ua.setScalar(0),la.fromBufferAttribute(t,e),ha.fromBufferAttribute(t,n),ua.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(la,r.x),o.addScaledVector(ha,r.y),o.addScaledVector(ua,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Ri.subVectors(t,e),ui.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ui.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,c;Us.subVectors(s,n),Ns.subVectors(r,n),oa.subVectors(t,n);let h=Us.dot(oa),u=Ns.dot(oa);if(h<=0&&u<=0)return e.copy(n);aa.subVectors(t,s);let a=Us.dot(aa),m=Ns.dot(aa);if(a>=0&&m<=a)return e.copy(s);let g=h*m-a*u;if(g<=0&&h>=0&&a<=0)return o=h/(h-a),e.copy(n).addScaledVector(Us,o);ca.subVectors(t,r);let d=Us.dot(ca),f=Ns.dot(ca);if(f>=0&&d<=f)return e.copy(r);let _=d*u-h*f;if(_<=0&&u>=0&&f<=0)return c=u/(u-f),e.copy(n).addScaledVector(Ns,c);let x=a*f-d*m;if(x<=0&&m-a>=0&&d-f>=0)return kl.subVectors(r,s),c=(m-a)/(m-a+(d-f)),e.copy(s).addScaledVector(kl,c);let p=1/(x+_+g);return o=_*p,c=g*p,e.copy(n).addScaledVector(Us,o).addScaledVector(Ns,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=Ou(t,1),e=Cn(e,0,1),n=Cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=da(o,r,t+1/3),this.g=da(o,r,t),this.b=da(o,r,t-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let n=zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return Ye.fromWorkingColorSpace(Fn.copy(this),t),Math.round(Cn(Fn.r*255,0,255))*65536+Math.round(Cn(Fn.g*255,0,255))*256+Math.round(Cn(Fn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),c=Math.min(n,s,r),h,u,a=(c+o)/2;if(c===o)h=0,u=0;else{let m=o-c;switch(u=a<=.5?m/(o+c):m/(2-o-c),o){case n:h=(s-r)/m+(s<r?6:0);break;case s:h=(r-n)/m+2;break;case r:h=(n-s)/m+4;break}h/=6}return t.h=h,t.s=u,t.l=a,t}getRGB(t,e=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Yn){Ye.fromWorkingColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Hr);let n=$o(Gi.h,Hr.h,e),s=$o(Gi.s,Hr.s,e),r=$o(Gi.l,Hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Be;Be.NAMES=zh;var Ku=0,fs=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=er(),this.name="",this.blending=Hs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let h=r[c];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zn=class extends fs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new H,Gr=new Nt,_n=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=or(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=or(e,this.array)),e}setX(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=or(e,this.array)),e}setY(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=or(e,this.array)),e}setW(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),n=qn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),n=qn(n,this.array),s=qn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),n=qn(n,this.array),s=qn(s,this.array),r=qn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}};var xo=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qu=0,ii=new on,fa=new Gn,Fs=new H,jn=new ds,hr=new ds,An=new H,Ln=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bh(t)?_o:xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return fa.lookAt(t),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new an(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];hr.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(jn.min,hr.min),jn.expandByPoint(An),An.addVectors(jn.max,hr.max),jn.expandByPoint(An)):(jn.expandByPoint(hr.min),jn.expandByPoint(hr.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)An.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(An));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],h=this.morphTargetsRelative;for(let u=0,a=c.count;u<a;u++)An.fromBufferAttribute(c,u),h&&(Fs.fromBufferAttribute(t,u),An.add(Fs)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],h=[];for(let W=0;W<n.count;W++)c[W]=new H,h[W]=new H;let u=new H,a=new H,m=new H,g=new Nt,d=new Nt,f=new Nt,_=new H,x=new H;function p(W,w,S){u.fromBufferAttribute(n,W),a.fromBufferAttribute(n,w),m.fromBufferAttribute(n,S),g.fromBufferAttribute(r,W),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,S),a.sub(u),m.sub(u),d.sub(g),f.sub(g);let D=1/(d.x*f.y-f.x*d.y);isFinite(D)&&(_.copy(a).multiplyScalar(f.y).addScaledVector(m,-d.y).multiplyScalar(D),x.copy(m).multiplyScalar(d.x).addScaledVector(a,-f.x).multiplyScalar(D),c[W].add(_),c[w].add(_),c[S].add(_),h[W].add(x),h[w].add(x),h[S].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let W=0,w=U.length;W<w;++W){let S=U[W],D=S.start,j=S.count;for(let K=D,nt=D+j;K<nt;K+=3)p(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let R=new H,A=new H,$=new H,B=new H;function k(W){$.fromBufferAttribute(s,W),B.copy($);let w=c[W];R.copy(w),R.sub($.multiplyScalar($.dot(w))).normalize(),A.crossVectors(B,w);let D=A.dot(h[W])<0?-1:1;o.setXYZW(W,R.x,R.y,R.z,D)}for(let W=0,w=U.length;W<w;++W){let S=U[W],D=S.start,j=S.count;for(let K=D,nt=D+j;K<nt;K+=3)k(t.getX(K+0)),k(t.getX(K+1)),k(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let s=new H,r=new H,o=new H,c=new H,h=new H,u=new H,a=new H,m=new H;if(t)for(let g=0,d=t.count;g<d;g+=3){let f=t.getX(g+0),_=t.getX(g+1),x=t.getX(g+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),a.subVectors(o,r),m.subVectors(s,r),a.cross(m),c.fromBufferAttribute(n,f),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),c.add(a),h.add(a),u.add(a),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),a.subVectors(o,r),m.subVectors(s,r),a.cross(m),n.setXYZ(g+0,a.x,a.y,a.z),n.setXYZ(g+1,a.x,a.y,a.z),n.setXYZ(g+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(c,h){let u=c.array,a=c.itemSize,m=c.normalized,g=new u.constructor(h.length*a),d=0,f=0;for(let _=0,x=h.length;_<x;_++){c.isInterleavedBufferAttribute?d=h[_]*c.data.stride+c.offset:d=h[_]*a;for(let p=0;p<a;p++)g[f++]=u[d++]}return new _n(g,a,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let h=s[c],u=t(h,n);e.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let h=[],u=r[c];for(let a=0,m=u.length;a<m;a++){let g=u[a],d=t(g,n);h.push(d)}e.morphAttributes[c]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],a=[];for(let m=0,g=u.length;m<g;m++){let d=u[m];a.push(d.toJSON(t.data))}a.length>0&&(s[h]=a,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let a=s[u];this.setAttribute(u,a.clone(e))}let r=t.morphAttributes;for(let u in r){let a=[],m=r[u];for(let g=0,d=m.length;g<d;g++)a.push(m[g].clone(e));this.morphAttributes[u]=a}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,a=o.length;u<a;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new on,es=new xc,Wr=new vr,Hl=new H,Xr=new H,qr=new H,Yr=new H,pa=new H,Zr=new H,Gl=new H,$r=new H,At=class extends Gn{constructor(t=new Ln,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){Zr.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let a=c[h],m=r[h];a!==0&&(pa.fromBufferAttribute(m,t),o?Zr.addScaledVector(pa,a):Zr.addScaledVector(pa.sub(e),a))}e.add(Zr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Wr.containsPoint(es.origin)===!1&&(es.intersectSphere(Wr,Hl)===null||es.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),es.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,c=r.index,h=r.attributes.position,u=r.attributes.uv,a=r.attributes.uv1,m=r.attributes.normal,g=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(o))for(let f=0,_=g.length;f<_;f++){let x=g[f],p=o[x.materialIndex],U=Math.max(x.start,d.start),R=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let A=U,$=R;A<$;A+=3){let B=c.getX(A),k=c.getX(A+1),W=c.getX(A+2);s=Jr(this,p,t,n,u,a,m,B,k,W),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let x=f,p=_;x<p;x+=3){let U=c.getX(x),R=c.getX(x+1),A=c.getX(x+2);s=Jr(this,o,t,n,u,a,m,U,R,A),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let f=0,_=g.length;f<_;f++){let x=g[f],p=o[x.materialIndex],U=Math.max(x.start,d.start),R=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let A=U,$=R;A<$;A+=3){let B=A,k=A+1,W=A+2;s=Jr(this,p,t,n,u,a,m,B,k,W),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let x=f,p=_;x<p;x+=3){let U=x,R=x+1,A=x+2;s=Jr(this,o,t,n,u,a,m,U,R,A),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function ju(i,t,e,n,s,r,o,c){let h;if(t.side===Bn?h=n.intersectTriangle(o,r,s,!0,c):h=n.intersectTriangle(s,r,o,t.side===Zi,c),h===null)return null;$r.copy(c),$r.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo($r);return u<e.near||u>e.far?null:{distance:u,point:$r.clone(),object:i}}function Jr(i,t,e,n,s,r,o,c,h,u){i.getVertexPosition(c,Xr),i.getVertexPosition(h,qr),i.getVertexPosition(u,Yr);let a=ju(i,t,e,n,Xr,qr,Yr,Gl);if(a){let m=new H;as.getBarycoord(Gl,Xr,qr,Yr,m),s&&(a.uv=as.getInterpolatedAttribute(s,c,h,u,m,new Nt)),r&&(a.uv1=as.getInterpolatedAttribute(r,c,h,u,m,new Nt)),o&&(a.normal=as.getInterpolatedAttribute(o,c,h,u,m,new H),a.normal.dot(n.direction)>0&&a.normal.multiplyScalar(-1));let g={a:c,b:h,c:u,normal:new H,materialIndex:0};as.getNormal(Xr,qr,Yr,g.normal),a.face=g,a.barycoord=m}return a}var ti=class i extends Ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],u=[],a=[],m=[],g=0,d=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new an(u,3)),this.setAttribute("normal",new an(a,3)),this.setAttribute("uv",new an(m,2));function f(_,x,p,U,R,A,$,B,k,W,w){let S=A/k,D=$/W,j=A/2,K=$/2,nt=B/2,ut=k+1,rt=W+1,mt=0,at=0,Rt=new H;for(let Lt=0;Lt<rt;Lt++){let xt=Lt*D-K;for(let Se=0;Se<ut;Se++){let Ge=Se*S-j;Rt[_]=Ge*U,Rt[x]=xt*R,Rt[p]=nt,u.push(Rt.x,Rt.y,Rt.z),Rt[_]=0,Rt[x]=0,Rt[p]=B>0?1:-1,a.push(Rt.x,Rt.y,Rt.z),m.push(Se/k),m.push(1-Lt/W),mt+=1}}for(let Lt=0;Lt<W;Lt++)for(let xt=0;xt<k;xt++){let Se=g+xt+ut*Lt,Ge=g+xt+ut*(Lt+1),gt=g+(xt+1)+ut*(Lt+1),wt=g+(xt+1)+ut*Lt;h.push(Se,Ge,wt),h.push(Ge,gt,wt),at+=6}c.addGroup(d,at,w),d+=at,g+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var ed={clone:Ks,merge:Hn},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends fs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vo=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new H,Wl=new Nt,Xl=new Nt,On=class extends vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Bs=1,_c=class extends Gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new On(Os,Bs,t,e);r.layers=this.layers,this.add(r);let o=new On(Os,Bs,t,e);o.layers=this.layers,this.add(o);let c=new On(Os,Bs,t,e);c.layers=this.layers,this.add(c);let h=new On(Os,Bs,t,e);h.layers=this.layers,this.add(h);let u=new On(Os,Bs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,c,h]=e;for(let u of e)this.remove(u);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,h,u,a]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,c),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,a),t.setRenderTarget(m,g,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},yo=class extends si{constructor(t,e,n,s,r,o,c,h,u,a){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,s,r,o,c,h,u,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vc=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:qi});r.uniforms.tEquirect.value=e;let o=new At(s,r),c=e.minFilter;return e.minFilter===hs&&(e.minFilter=yi),new _c(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ma=new H,sd=new H,rd=new Oe,Li=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ma.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rd.getNormalMatrix(t),s=this.coplanarPoint(ma).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new vr,Kr=new H,yr=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui){let n=this.planes,s=t.elements,r=s[0],o=s[1],c=s[2],h=s[3],u=s[4],a=s[5],m=s[6],g=s[7],d=s[8],f=s[9],_=s[10],x=s[11],p=s[12],U=s[13],R=s[14],A=s[15];if(n[0].setComponents(h-r,g-u,x-d,A-p).normalize(),n[1].setComponents(h+r,g+u,x+d,A+p).normalize(),n[2].setComponents(h+o,g+a,x+f,A+U).normalize(),n[3].setComponents(h-o,g-a,x-f,A-U).normalize(),n[4].setComponents(h-c,g-m,x-_,A-R).normalize(),e===Ui)n[5].setComponents(h+c,g+m,x+_,A+R).normalize();else if(e===uo)n[5].setComponents(c,m,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Kr.x=s.normal.x>0?t.max.x:t.min.x,Kr.y=s.normal.y>0?t.max.y:t.min.y,Kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function od(i){let t=new WeakMap;function e(c,h){let u=c.array,a=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,a),c.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,h,u){let a=h.array,m=h.updateRanges;if(i.bindBuffer(u,c),m.length===0)i.bufferSubData(u,0,a);else{m.sort((d,f)=>d.start-f.start);let g=0;for(let d=1;d<m.length;d++){let f=m[g],_=m[d];_.start<=f.start+f.count+1?f.count=Math.max(f.count,_.start+_.count-f.start):(++g,m[g]=_)}m.length=g+1;for(let d=0,f=m.length;d<f;d++){let _=m[d];i.bufferSubData(u,_.start*a.BYTES_PER_ELEMENT,a,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let a=t.get(c);(!a||a.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:s,remove:r,update:o}}var Mo=class i extends Ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(n),h=Math.floor(s),u=c+1,a=h+1,m=t/c,g=e/h,d=[],f=[],_=[],x=[];for(let p=0;p<a;p++){let U=p*g-o;for(let R=0;R<u;R++){let A=R*m-r;f.push(A,-U,0),_.push(0,0,1),x.push(R/c),x.push(1-p/h)}}for(let p=0;p<h;p++)for(let U=0;U<c;U++){let R=U+u*p,A=U+u*(p+1),$=U+1+u*(p+1),B=U+1+u*p;d.push(R,A,B),d.push(A,$,B)}this.setIndex(d),this.setAttribute("position",new an(f,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Od="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,af=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,_f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Ep=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
}`,Dp=`#define TOON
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
}`,Up=`#define TOON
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
}`,Np=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,zp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:ad,alphahash_pars_fragment:cd,alphamap_fragment:ld,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:dd,aomap_fragment:fd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:xd,beginnormal_vertex:_d,bsdfs:vd,iridescence_fragment:yd,bumpmap_pars_fragment:Md,clipping_planes_fragment:bd,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Ed,color_fragment:Td,color_pars_fragment:Ad,color_pars_vertex:Cd,color_vertex:Rd,common:Id,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Dd,displacementmap_vertex:Ud,emissivemap_fragment:Nd,emissivemap_pars_fragment:Fd,colorspace_fragment:Od,colorspace_pars_fragment:Bd,envmap_fragment:zd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Vd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:jd,envmap_vertex:Gd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:$d,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Kd,lights_pars_begin:Qd,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:rf,lights_physical_pars_fragment:of,lights_fragment_begin:af,lights_fragment_maps:cf,lights_fragment_end:lf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:xf,metalnessmap_fragment:_f,metalnessmap_pars_fragment:vf,morphinstance_vertex:yf,morphcolor_vertex:Mf,morphnormal_vertex:bf,morphtarget_pars_vertex:Sf,morphtarget_vertex:wf,normal_fragment_begin:Ef,normal_fragment_maps:Tf,normal_pars_fragment:Af,normal_pars_vertex:Cf,normal_vertex:Rf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Df,iridescence_pars_fragment:Uf,opaque_fragment:Nf,packing:Ff,premultiplied_alpha_fragment:Of,project_vertex:Bf,dithering_fragment:zf,dithering_pars_fragment:kf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Xf,shadowmask_pars_fragment:qf,skinbase_vertex:Yf,skinning_pars_vertex:Zf,skinning_vertex:$f,skinnormal_vertex:Jf,specularmap_fragment:Kf,specularmap_pars_fragment:Qf,tonemapping_fragment:jf,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:op,background_vert:ap,background_frag:cp,backgroundCube_vert:lp,backgroundCube_frag:hp,cube_vert:up,cube_frag:dp,depth_vert:fp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:xp,equirect_frag:_p,linedashed_vert:vp,linedashed_frag:yp,meshbasic_vert:Mp,meshbasic_frag:bp,meshlambert_vert:Sp,meshlambert_frag:wp,meshmatcap_vert:Ep,meshmatcap_frag:Tp,meshnormal_vert:Ap,meshnormal_frag:Cp,meshphong_vert:Rp,meshphong_frag:Ip,meshphysical_vert:Pp,meshphysical_frag:Lp,meshtoon_vert:Dp,meshtoon_frag:Up,points_vert:Np,points_frag:Fp,shadow_vert:Op,shadow_frag:Bp,sprite_vert:zp,sprite_frag:kp},Ht={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},vi={basic:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Be(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Hn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Hn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Be(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Hn([Ht.points,Ht.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Hn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Hn([Ht.common,Ht.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Hn([Ht.sprite,Ht.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Hn([Ht.common,Ht.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Hn([Ht.lights,Ht.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};vi.physical={uniforms:Hn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Qr={r:0,b:0,g:0},is=new Mi,Vp=new on;function Hp(i,t,e,n,s,r,o){let c=new Be(0),h=r===!0?0:1,u,a,m=null,g=0,d=null;function f(U){let R=U.isScene===!0?U.background:null;return R&&R.isTexture&&(R=(U.backgroundBlurriness>0?e:t).get(R)),R}function _(U){let R=!1,A=f(U);A===null?p(c,h):A&&A.isColor&&(p(A,1),R=!0);let $=i.xr.getEnvironmentBlendMode();$==="additive"?n.buffers.color.setClear(0,0,0,1,o):$==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(U,R){let A=f(R);A&&(A.isCubeTexture||A.mapping===Oo)?(a===void 0&&(a=new At(new ti(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ks(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function($,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(a)),is.copy(R.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),a.material.uniforms.envMap.value=A,a.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(is)),a.material.toneMapped=Ye.getTransfer(A.colorSpace)!==sn,(m!==A||g!==A.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,m=A,g=A.version,d=i.toneMapping),a.layers.enableAll(),U.unshift(a,a.geometry,a.material,0,0,null)):A&&A.isTexture&&(u===void 0&&(u=new At(new Mo(2,2),new bi({name:"BackgroundMaterial",uniforms:Ks(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.toneMapped=Ye.getTransfer(A.colorSpace)!==sn,A.matrixAutoUpdate===!0&&A.updateMatrix(),u.material.uniforms.uvTransform.value.copy(A.matrix),(m!==A||g!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,m=A,g=A.version,d=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null))}function p(U,R){U.getRGB(Qr,kh(i)),n.buffers.color.setClear(Qr.r,Qr.g,Qr.b,R,o)}return{getClearColor:function(){return c},setClearColor:function(U,R=1){c.set(U),h=R,p(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,p(c,h)},render:_,addToRenderList:x}}function Gp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function c(S,D,j,K,nt){let ut=!1,rt=m(K,j,D);r!==rt&&(r=rt,u(r.object)),ut=d(S,K,j,nt),ut&&f(S,K,j,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,A(S,D,j,K),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function h(){return i.createVertexArray()}function u(S){return i.bindVertexArray(S)}function a(S){return i.deleteVertexArray(S)}function m(S,D,j){let K=j.wireframe===!0,nt=n[S.id];nt===void 0&&(nt={},n[S.id]=nt);let ut=nt[D.id];ut===void 0&&(ut={},nt[D.id]=ut);let rt=ut[K];return rt===void 0&&(rt=g(h()),ut[K]=rt),rt}function g(S){let D=[],j=[],K=[];for(let nt=0;nt<e;nt++)D[nt]=0,j[nt]=0,K[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:j,attributeDivisors:K,object:S,attributes:{},index:null}}function d(S,D,j,K){let nt=r.attributes,ut=D.attributes,rt=0,mt=j.getAttributes();for(let at in mt)if(mt[at].location>=0){let Lt=nt[at],xt=ut[at];if(xt===void 0&&(at==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),at==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor)),Lt===void 0||Lt.attribute!==xt||xt&&Lt.data!==xt.data)return!0;rt++}return r.attributesNum!==rt||r.index!==K}function f(S,D,j,K){let nt={},ut=D.attributes,rt=0,mt=j.getAttributes();for(let at in mt)if(mt[at].location>=0){let Lt=ut[at];Lt===void 0&&(at==="instanceMatrix"&&S.instanceMatrix&&(Lt=S.instanceMatrix),at==="instanceColor"&&S.instanceColor&&(Lt=S.instanceColor));let xt={};xt.attribute=Lt,Lt&&Lt.data&&(xt.data=Lt.data),nt[at]=xt,rt++}r.attributes=nt,r.attributesNum=rt,r.index=K}function _(){let S=r.newAttributes;for(let D=0,j=S.length;D<j;D++)S[D]=0}function x(S){p(S,0)}function p(S,D){let j=r.newAttributes,K=r.enabledAttributes,nt=r.attributeDivisors;j[S]=1,K[S]===0&&(i.enableVertexAttribArray(S),K[S]=1),nt[S]!==D&&(i.vertexAttribDivisor(S,D),nt[S]=D)}function U(){let S=r.newAttributes,D=r.enabledAttributes;for(let j=0,K=D.length;j<K;j++)D[j]!==S[j]&&(i.disableVertexAttribArray(j),D[j]=0)}function R(S,D,j,K,nt,ut,rt){rt===!0?i.vertexAttribIPointer(S,D,j,nt,ut):i.vertexAttribPointer(S,D,j,K,nt,ut)}function A(S,D,j,K){_();let nt=K.attributes,ut=j.getAttributes(),rt=D.defaultAttributeValues;for(let mt in ut){let at=ut[mt];if(at.location>=0){let Rt=nt[mt];if(Rt===void 0&&(mt==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),mt==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),Rt!==void 0){let Lt=Rt.normalized,xt=Rt.itemSize,Se=t.get(Rt);if(Se===void 0)continue;let Ge=Se.buffer,gt=Se.type,wt=Se.bytesPerElement,se=gt===i.INT||gt===i.UNSIGNED_INT||Rt.gpuType===Kc;if(Rt.isInterleavedBufferAttribute){let Dt=Rt.data,ae=Dt.stride,Ae=Rt.offset;if(Dt.isInstancedInterleavedBuffer){for(let fe=0;fe<at.locationSize;fe++)p(at.location+fe,Dt.meshPerAttribute);S.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let fe=0;fe<at.locationSize;fe++)x(at.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let fe=0;fe<at.locationSize;fe++)R(at.location+fe,xt/at.locationSize,gt,Lt,ae*wt,(Ae+xt/at.locationSize*fe)*wt,se)}else{if(Rt.isInstancedBufferAttribute){for(let Dt=0;Dt<at.locationSize;Dt++)p(at.location+Dt,Rt.meshPerAttribute);S.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Dt=0;Dt<at.locationSize;Dt++)x(at.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Dt=0;Dt<at.locationSize;Dt++)R(at.location+Dt,xt/at.locationSize,gt,Lt,xt*wt,xt/at.locationSize*Dt*wt,se)}}else if(rt!==void 0){let Lt=rt[mt];if(Lt!==void 0)switch(Lt.length){case 2:i.vertexAttrib2fv(at.location,Lt);break;case 3:i.vertexAttrib3fv(at.location,Lt);break;case 4:i.vertexAttrib4fv(at.location,Lt);break;default:i.vertexAttrib1fv(at.location,Lt)}}}}U()}function $(){W();for(let S in n){let D=n[S];for(let j in D){let K=D[j];for(let nt in K)a(K[nt].object),delete K[nt];delete D[j]}delete n[S]}}function B(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let j in D){let K=D[j];for(let nt in K)a(K[nt].object),delete K[nt];delete D[j]}delete n[S.id]}function k(S){for(let D in n){let j=n[D];if(j[S.id]===void 0)continue;let K=j[S.id];for(let nt in K)a(K[nt].object),delete K[nt];delete j[S.id]}}function W(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:W,resetDefaultState:w,dispose:$,releaseStatesOfGeometry:B,releaseStatesOfProgram:k,initAttributes:_,enableAttribute:x,disableUnusedAttributes:U}}function Wp(i,t,e){let n;function s(u){n=u}function r(u,a){i.drawArrays(n,u,a),e.update(a,n,1)}function o(u,a,m){m!==0&&(i.drawArraysInstanced(n,u,a,m),e.update(a,n,m))}function c(u,a,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,a,0,m);let d=0;for(let f=0;f<m;f++)d+=a[f];e.update(d,n,1)}function h(u,a,m,g){if(m===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<u.length;f++)o(u[f],a[f],g[f]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,a,0,g,0,m);let f=0;for(let _=0;_<m;_++)f+=a[_]*g[_];e.update(f,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Xp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==di&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(k){let W=k===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==pi&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Di&&!W)}function h(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",a=h(u);a!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",a,"instead."),u=a);let m=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),U=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),$=f>0,B=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:g,maxTextures:d,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:U,maxVaryings:R,maxFragmentUniforms:A,vertexTextures:$,maxSamples:B}}function qp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Li,c=new Oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let d=m.length!==0||g||n!==0||s;return s=g,n=m.length,d},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,g){e=a(m,g,0)},this.setState=function(m,g,d){let f=m.clippingPlanes,_=m.clipIntersection,x=m.clipShadows,p=i.get(m);if(!s||f===null||f.length===0||r&&!x)r?a(null):u();else{let U=r?0:n,R=U*4,A=p.clippingState||null;h.value=A,A=a(f,g,R,d);for(let $=0;$!==R;++$)A[$]=e[$];p.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=U}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function a(m,g,d,f){let _=m!==null?m.length:0,x=null;if(_!==0){if(x=h.value,f!==!0||x===null){let p=d+_*4,U=g.matrixWorldInverse;c.getNormalMatrix(U),(x===null||x.length<p)&&(x=new Float32Array(p));for(let R=0,A=d;R!==_;++R,A+=4)o.copy(m[R]).applyMatrix4(U,c),o.normal.toArray(x,A),x[A+3]=o.constant}h.value=x,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Yp(i){let t=new WeakMap;function e(o,c){return c===Fa?o.mapping=Ys:c===Oa&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let c=o.mapping;if(c===Fa||c===Oa)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let u=new vc(h.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var bo=class extends vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,c=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,c-=a*this.view.offsetY,h=c-a*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ks=4,ql=[.125,.215,.35,.446,.526,.582],cs=20,ga=new bo,Yl=new Be,xa=null,_a=0,va=0,ya=!1,rs=(1+Math.sqrt(5))/2,zs=1/rs,Zl=[new H(-rs,zs,0),new H(rs,zs,0),new H(-zs,0,rs),new H(zs,0,rs),new H(0,rs,-zs),new H(0,rs,zs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,_a,va),this._renderer.xr.enabled=ya,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:Ms,format:di,colorSpace:tr,depthBuffer:!1},s=$l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=$p(r,t,e)}return s}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,ga)}_sceneToCubeUV(t,e,n,s){let c=new On(90,1,e,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],a=this._renderer,m=a.autoClear,g=a.toneMapping;a.getClearColor(Yl),a.toneMapping=Yi,a.autoClear=!1;let d=new Zn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),f=new At(new ti,d),_=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,_=!0):(d.color.copy(Yl),_=!0);for(let p=0;p<6;p++){let U=p%3;U===0?(c.up.set(0,h[p],0),c.lookAt(u[p],0,0)):U===1?(c.up.set(0,0,h[p]),c.lookAt(0,u[p],0)):(c.up.set(0,h[p],0),c.lookAt(0,0,u[p]));let R=this._cubeSize;jr(s,U*R,p>2?R:0,R,R),a.setRenderTarget(s),_&&a.render(f,c),a.render(t,c)}f.geometry.dispose(),f.material.dispose(),a.toneMapping=g,a.autoClear=m,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ys||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=t;let h=this._cubeSize;jr(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,ga)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=Zl[(s-r-1)%Zl.length];this._blur(t,r-1,r,o,c)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,c){let h=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let a=3,m=new At(this._lodPlanes[s],u),g=u.uniforms,d=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cs-1),_=r/f,x=isFinite(r)?1+Math.floor(a*_):cs;x>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${cs}`);let p=[],U=0;for(let k=0;k<cs;++k){let W=k/_,w=Math.exp(-W*W/2);p.push(w),k===0?U+=w:k<x&&(U+=2*w)}for(let k=0;k<p.length;k++)p[k]=p[k]/U;g.envMap.value=t.texture,g.samples.value=x,g.weights.value=p,g.latitudinal.value=o==="latitudinal",c&&(g.poleAxis.value=c);let{_lodMax:R}=this;g.dTheta.value=f,g.mipInt.value=R-n;let A=this._sizeLods[s],$=3*A*(s>R-ks?s-R+ks:0),B=4*(this._cubeSize-A);jr(e,$,B,3*A,2*A),h.setRenderTarget(e),h.render(m,ga)}};function Zp(i){let t=[],e=[],n=[],s=i,r=i-ks+1+ql.length;for(let o=0;o<r;o++){let c=Math.pow(2,s);e.push(c);let h=1/c;o>i-ks?h=ql[o-i+ks-1]:o===0&&(h=0),n.push(h);let u=1/(c-2),a=-u,m=1+u,g=[a,a,m,a,m,m,a,a,m,m,a,m],d=6,f=6,_=3,x=2,p=1,U=new Float32Array(_*f*d),R=new Float32Array(x*f*d),A=new Float32Array(p*f*d);for(let B=0;B<d;B++){let k=B%3*2/3-1,W=B>2?0:-1,w=[k,W,0,k+2/3,W,0,k+2/3,W+1,0,k,W,0,k+2/3,W+1,0,k,W+1,0];U.set(w,_*f*B),R.set(g,x*f*B);let S=[B,B,B,B,B,B];A.set(S,p*f*B)}let $=new Ln;$.setAttribute("position",new _n(U,_)),$.setAttribute("uv",new _n(R,x)),$.setAttribute("faceIndex",new _n(A,p)),t.push($),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $l(i,t,e){let n=new mi(i,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $p(i,t,e){let n=new Float32Array(cs),s=new H(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Jl(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Kl(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function Jp(i){let t=new WeakMap,e=null;function n(c){if(c&&c.isTexture){let h=c.mapping,u=h===Fa||h===Oa,a=h===Ys||h===Zs;if(u||a){let m=t.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return e===null&&(e=new Qs(i)),m=u?e.fromEquirectangular(c,m):e.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{let d=c.image;return u&&d&&d.height>0||a&&d&&s(d)?(e===null&&(e=new Qs(i)),m=u?e.fromEquirectangular(c):e.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",r),m.texture):null}}}return c}function s(c){let h=0,u=6;for(let a=0;a<u;a++)c[a]!==void 0&&h++;return h===u}function r(c){let h=c.target;h.removeEventListener("dispose",r);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Kp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qp(i,t,e,n){let s={},r=new WeakMap;function o(m){let g=m.target;g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);for(let f in g.morphAttributes){let _=g.morphAttributes[f];for(let x=0,p=_.length;x<p;x++)t.remove(_[x])}g.removeEventListener("dispose",o),delete s[g.id];let d=r.get(g);d&&(t.remove(d),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function h(m){let g=m.attributes;for(let f in g)t.update(g[f],i.ARRAY_BUFFER);let d=m.morphAttributes;for(let f in d){let _=d[f];for(let x=0,p=_.length;x<p;x++)t.update(_[x],i.ARRAY_BUFFER)}}function u(m){let g=[],d=m.index,f=m.attributes.position,_=0;if(d!==null){let U=d.array;_=d.version;for(let R=0,A=U.length;R<A;R+=3){let $=U[R+0],B=U[R+1],k=U[R+2];g.push($,B,B,k,k,$)}}else if(f!==void 0){let U=f.array;_=f.version;for(let R=0,A=U.length/3-1;R<A;R+=3){let $=R+0,B=R+1,k=R+2;g.push($,B,B,k,k,$)}}else return;let x=new(Bh(g)?_o:xo)(g,1);x.version=_;let p=r.get(m);p&&t.remove(p),r.set(m,x)}function a(m){let g=r.get(m);if(g){let d=m.index;d!==null&&g.version<d.version&&u(m)}else u(m);return r.get(m)}return{get:c,update:h,getWireframeAttribute:a}}function jp(i,t,e){let n;function s(g){n=g}let r,o;function c(g){r=g.type,o=g.bytesPerElement}function h(g,d){i.drawElements(n,d,r,g*o),e.update(d,n,1)}function u(g,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,g*o,f),e.update(d,n,f))}function a(g,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,n,1)}function m(g,d,f,_){if(f===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<g.length;p++)u(g[p]/o,d[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,g,0,_,0,f);let p=0;for(let U=0;U<f;U++)p+=d[U]*_[U];e.update(p,n,1)}}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=a,this.renderMultiDrawInstances=m}function t0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e0(i,t,e){let n=new WeakMap,s=new rn;function r(o,c,h){let u=o.morphTargetInfluences,a=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=a!==void 0?a.length:0,g=n.get(c);if(g===void 0||g.count!==m){let w=function(){k.dispose(),n.delete(c),c.removeEventListener("dispose",w)};g!==void 0&&g.texture.dispose();let d=c.morphAttributes.position!==void 0,f=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],U=c.morphAttributes.color||[],R=0;d===!0&&(R=1),f===!0&&(R=2),_===!0&&(R=3);let A=c.attributes.position.count*R,$=1;A>t.maxTextureSize&&($=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let B=new Float32Array(A*$*4*m),k=new mo(B,A,$,m);k.type=Di,k.needsUpdate=!0;let W=R*4;for(let S=0;S<m;S++){let D=x[S],j=p[S],K=U[S],nt=A*$*4*S;for(let ut=0;ut<D.count;ut++){let rt=ut*W;d===!0&&(s.fromBufferAttribute(D,ut),B[nt+rt+0]=s.x,B[nt+rt+1]=s.y,B[nt+rt+2]=s.z,B[nt+rt+3]=0),f===!0&&(s.fromBufferAttribute(j,ut),B[nt+rt+4]=s.x,B[nt+rt+5]=s.y,B[nt+rt+6]=s.z,B[nt+rt+7]=0),_===!0&&(s.fromBufferAttribute(K,ut),B[nt+rt+8]=s.x,B[nt+rt+9]=s.y,B[nt+rt+10]=s.z,B[nt+rt+11]=K.itemSize===4?s.w:1)}}g={count:m,texture:k,size:new Nt(A,$)},n.set(c,g),c.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<u.length;_++)d+=u[_];let f=c.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",f),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function n0(i,t,e,n){let s=new WeakMap;function r(h){let u=n.render.frame,a=h.geometry,m=t.get(h,a);if(s.get(m)!==u&&(t.update(m),s.set(m,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let g=h.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return m}function o(){s=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var So=class extends si{constructor(t,e,n,s,r,o,c,h,u,a=Gs){if(a!==Gs&&a!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&a===Gs&&(n=us),n===void 0&&a===Js&&(n=$s),super(null,s,r,o,c,h,a,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:fi,this.minFilter=h!==void 0?h:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hh=new si,Ql=new So(1,1),Gh=new mo,Wh=new gc,Xh=new yo,jl=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,i[o].toArray(r,c)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function a0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),bn(e,n)}}function c0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),bn(e,n)}}function l0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),bn(e,n)}}function h0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function p0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function _0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ql.compareFunction=Oh,r=Ql):r=Hh,e.setTexture2D(t||r,s)}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xh,s)}function M0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gh,s)}function b0(i){switch(i){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return o0;case 35674:return a0;case 35675:return c0;case 35676:return l0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return M0}}function S0(i,t){i.uniform1fv(this.addr,t)}function w0(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function E0(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function T0(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function A0(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C0(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R0(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I0(i,t){i.uniform1iv(this.addr,t)}function P0(i,t){i.uniform2iv(this.addr,t)}function L0(i,t){i.uniform3iv(this.addr,t)}function D0(i,t){i.uniform4iv(this.addr,t)}function U0(i,t){i.uniform1uiv(this.addr,t)}function N0(i,t){i.uniform2uiv(this.addr,t)}function F0(i,t){i.uniform3uiv(this.addr,t)}function O0(i,t){i.uniform4uiv(this.addr,t)}function B0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hh,r[o])}function z0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wh,r[o])}function k0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xh,r[o])}function V0(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gh,r[o])}function H0(i){switch(i){case 5126:return S0;case 35664:return w0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return C0;case 35676:return R0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return U0;case 36294:return N0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return V0}}var yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b0(e.type)}},Mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H0(e.type)}},bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},Ma=/(\w+)(\])?(\[|\.)?/g;function sh(i,t){i.seq.push(t),i.map[t.id]=t}function G0(i,t,e){let n=i.name,s=n.length;for(Ma.lastIndex=0;;){let r=Ma.exec(n),o=Ma.lastIndex,c=r[1],h=r[2]==="]",u=r[3];if(h&&(c=c|0),u===void 0||u==="["&&o+2===s){sh(e,u===void 0?new yc(c,i,t):new Mc(c,i,t));break}else{let m=e.map[c];m===void 0&&(m=new bc(c),sh(e,m)),e=m}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);G0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],h=n[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W0=37297,X0=0;function q0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var oh=new Oe;function Y0(i){Ye._getMatrix(oh,Ye.workingColorSpace,i);let t=`mat3( ${oh.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ah(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+q0(i.getShaderSource(t),o)}else return s}function Z0(i,t){let e=Y0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $0(i,t){let e;switch(t){case yu:e="Linear";break;case Mu:e="Reinhard";break;case bu:e="Cineon";break;case Jc:e="ACESFilmic";break;case wu:e="AgX";break;case Eu:e="Neutral";break;case Su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var to=new H;function J0(){Ye.getLuminanceCoefficients(to);let i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Q0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:c}}return e}function fr(i){return i!==""}function ch(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(tm,nm)}var em=new Map;function nm(i,t){let e=ke[t];if(e===void 0){let n=em.get(t);if(n!==void 0)e=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}var im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(im,sm)}function sm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function rm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function om(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function am(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function cm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wh:t="ENVMAP_BLENDING_MULTIPLY";break;case _u:t="ENVMAP_BLENDING_MIX";break;case vu:t="ENVMAP_BLENDING_ADD";break}return t}function lm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,h=rm(e),u=om(e),a=am(e),m=cm(e),g=lm(e),d=K0(e),f=Q0(r),_=s.createProgram(),x,p,U=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(x=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+a:"",e.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ke.tonemapping_pars_fragment:"",e.toneMapping!==Yi?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Z0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=Sc(o),o=ch(o,e),o=lh(o,e),c=Sc(c),c=ch(c,e),c=lh(c,e),o=hh(o),c=hh(c),e.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=U+x+o,A=U+p+c,$=rh(s,s.VERTEX_SHADER,R),B=rh(s,s.FRAGMENT_SHADER,A);s.attachShader(_,$),s.attachShader(_,B),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function k(D){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(_).trim(),K=s.getShaderInfoLog($).trim(),nt=s.getShaderInfoLog(B).trim(),ut=!0,rt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ut=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,$,B);else{let mt=ah(s,$,"vertex"),at=ah(s,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+j+`
`+mt+`
`+at)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(K===""||nt==="")&&(rt=!1);rt&&(D.diagnostics={runnable:ut,programLog:j,vertexShader:{log:K,prefix:x},fragmentShader:{log:nt,prefix:p}})}s.deleteShader($),s.deleteShader(B),W=new Xs(s,_),w=j0(s,_)}let W;this.getUniforms=function(){return W===void 0&&k(this),W};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,W0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=$,this.fragmentShader=B,this}var um=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ec(t),e.set(t,n)),n}},Ec=class{constructor(t){this.id=um++,this.code=t,this.usedTimes=0}};function dm(i,t,e,n,s,r,o){let c=new go,h=new wc,u=new Set,a=[],m=s.logarithmicDepthBuffer,g=s.vertexTextures,d=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return u.add(w),w===0?"uv":`uv${w}`}function x(w,S,D,j,K){let nt=j.fog,ut=K.geometry,rt=w.isMeshStandardMaterial?j.environment:null,mt=(w.isMeshStandardMaterial?e:t).get(w.envMap||rt),at=mt&&mt.mapping===Oo?mt.image.height:null,Rt=f[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Lt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,xt=Lt!==void 0?Lt.length:0,Se=0;ut.morphAttributes.position!==void 0&&(Se=1),ut.morphAttributes.normal!==void 0&&(Se=2),ut.morphAttributes.color!==void 0&&(Se=3);let Ge,gt,wt,se;if(Rt){let qe=vi[Rt];Ge=qe.vertexShader,gt=qe.fragmentShader}else Ge=w.vertexShader,gt=w.fragmentShader,h.update(w),wt=h.getVertexShaderID(w),se=h.getFragmentShaderID(w);let Dt=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Ae=K.isInstancedMesh===!0,fe=K.isBatchedMesh===!0,pe=!!w.map,yt=!!w.matcap,It=!!mt,O=!!w.aoMap,ne=!!w.lightMap,Et=!!w.bumpMap,$t=!!w.normalMap,Ut=!!w.displacementMap,ve=!!w.emissiveMap,Yt=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,Q=w.clearcoat>0,ht=w.dispersion>0,Mt=w.iridescence>0,dt=w.sheen>0,Zt=w.transmission>0,kt=T&&!!w.anisotropyMap,ot=Q&&!!w.clearcoatMap,he=Q&&!!w.clearcoatNormalMap,bt=Q&&!!w.clearcoatRoughnessMap,Bt=Mt&&!!w.iridescenceMap,ce=Mt&&!!w.iridescenceThicknessMap,ue=dt&&!!w.sheenColorMap,Gt=dt&&!!w.sheenRoughnessMap,Le=!!w.specularMap,De=!!w.specularColorMap,Je=!!w.specularIntensityMap,X=Zt&&!!w.transmissionMap,zt=Zt&&!!w.thicknessMap,ct=!!w.gradientMap,_t=!!w.alphaMap,Vt=w.alphaTest>0,Wt=!!w.alphaHash,we=!!w.extensions,un=Yi;w.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(un=i.toneMapping);let vn={shaderID:Rt,shaderType:w.type,shaderName:w.name,vertexShader:Ge,fragmentShader:gt,defines:w.defines,customVertexShaderID:wt,customFragmentShaderID:se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:fe,batchingColor:fe&&K._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&K.instanceColor!==null,instancingMorph:Ae&&K.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:tr,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:yt,envMap:It,envMapMode:It&&mt.mapping,envMapCubeUVHeight:at,aoMap:O,lightMap:ne,bumpMap:Et,normalMap:$t,displacementMap:g&&Ut,emissiveMap:ve,normalMapObjectSpace:$t&&w.normalMapType===Ru,normalMapTangentSpace:$t&&w.normalMapType===Fh,metalnessMap:Yt,roughnessMap:P,anisotropy:T,anisotropyMap:kt,clearcoat:Q,clearcoatMap:ot,clearcoatNormalMap:he,clearcoatRoughnessMap:bt,dispersion:ht,iridescence:Mt,iridescenceMap:Bt,iridescenceThicknessMap:ce,sheen:dt,sheenColorMap:ue,sheenRoughnessMap:Gt,specularMap:Le,specularColorMap:De,specularIntensityMap:Je,transmission:Zt,transmissionMap:X,thicknessMap:zt,gradientMap:ct,opaque:w.transparent===!1&&w.blending===Hs&&w.alphaToCoverage===!1,alphaMap:_t,alphaTest:Vt,alphaHash:Wt,combine:w.combine,mapUv:pe&&_(w.map.channel),aoMapUv:O&&_(w.aoMap.channel),lightMapUv:ne&&_(w.lightMap.channel),bumpMapUv:Et&&_(w.bumpMap.channel),normalMapUv:$t&&_(w.normalMap.channel),displacementMapUv:Ut&&_(w.displacementMap.channel),emissiveMapUv:ve&&_(w.emissiveMap.channel),metalnessMapUv:Yt&&_(w.metalnessMap.channel),roughnessMapUv:P&&_(w.roughnessMap.channel),anisotropyMapUv:kt&&_(w.anisotropyMap.channel),clearcoatMapUv:ot&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(w.sheenRoughnessMap.channel),specularMapUv:Le&&_(w.specularMap.channel),specularColorMapUv:De&&_(w.specularColorMap.channel),specularIntensityMapUv:Je&&_(w.specularIntensityMap.channel),transmissionMapUv:X&&_(w.transmissionMap.channel),thicknessMapUv:zt&&_(w.thicknessMap.channel),alphaMapUv:_t&&_(w.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&($t||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ut.attributes.uv&&(pe||_t),fog:!!nt,useFog:w.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ae,skinning:K.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Se,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:un,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&Ye.getTransfer(w.map.colorSpace)===sn,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(w.emissiveMap.colorSpace)===sn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rn,flipSided:w.side===Bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:we&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&w.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return vn.vertexUv1s=u.has(1),vn.vertexUv2s=u.has(2),vn.vertexUv3s=u.has(3),u.clear(),vn}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)S.push(D),S.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(U(S,w),R(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function U(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function R(w,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),w.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reverseDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.decodeVideoTextureEmissive&&c.enable(20),S.alphaToCoverage&&c.enable(21),w.push(c.mask)}function A(w){let S=f[w.type],D;if(S){let j=vi[S];D=ed.clone(j.uniforms)}else D=w.uniforms;return D}function $(w,S){let D;for(let j=0,K=a.length;j<K;j++){let nt=a[j];if(nt.cacheKey===S){D=nt,++D.usedTimes;break}}return D===void 0&&(D=new hm(i,S,w,r),a.push(D)),D}function B(w){if(--w.usedTimes===0){let S=a.indexOf(w);a[S]=a[a.length-1],a.pop(),w.destroy()}}function k(w){h.remove(w)}function W(){h.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:A,acquireProgram:$,releaseProgram:B,releaseShaderCache:k,programs:a,dispose:W}}function fm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,h){i.get(o)[c]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m,g,d,f,_,x){let p=i[t];return p===void 0?(p={id:m.id,object:m,geometry:g,material:d,groupOrder:f,renderOrder:m.renderOrder,z:_,group:x},i[t]=p):(p.id=m.id,p.object=m,p.geometry=g,p.material=d,p.groupOrder=f,p.renderOrder=m.renderOrder,p.z=_,p.group=x),t++,p}function c(m,g,d,f,_,x){let p=o(m,g,d,f,_,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function h(m,g,d,f,_,x){let p=o(m,g,d,f,_,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function u(m,g){e.length>1&&e.sort(m||pm),n.length>1&&n.sort(g||dh),s.length>1&&s.sort(g||dh)}function a(){for(let m=t,g=i.length;m<g;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:a,sort:u}}function mm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fh,i.set(n,[o])):s>=r.length?(o=new fh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Be};break;case"SpotLight":e={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":e={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function xm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _m=0;function vm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ym(i){let t=new gm,e=xm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new H);let s=new H,r=new on,o=new on;function c(u){let a=0,m=0,g=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,f=0,_=0,x=0,p=0,U=0,R=0,A=0,$=0,B=0,k=0;u.sort(vm);for(let w=0,S=u.length;w<S;w++){let D=u[w],j=D.color,K=D.intensity,nt=D.distance,ut=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)a+=j.r*K,m+=j.g*K,g+=j.b*K;else if(D.isLightProbe){for(let rt=0;rt<9;rt++)n.probe[rt].addScaledVector(D.sh.coefficients[rt],K);k++}else if(D.isDirectionalLight){let rt=t.get(D);if(rt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let mt=D.shadow,at=e.get(D);at.shadowIntensity=mt.intensity,at.shadowBias=mt.bias,at.shadowNormalBias=mt.normalBias,at.shadowRadius=mt.radius,at.shadowMapSize=mt.mapSize,n.directionalShadow[d]=at,n.directionalShadowMap[d]=ut,n.directionalShadowMatrix[d]=D.shadow.matrix,U++}n.directional[d]=rt,d++}else if(D.isSpotLight){let rt=t.get(D);rt.position.setFromMatrixPosition(D.matrixWorld),rt.color.copy(j).multiplyScalar(K),rt.distance=nt,rt.coneCos=Math.cos(D.angle),rt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),rt.decay=D.decay,n.spot[_]=rt;let mt=D.shadow;if(D.map&&(n.spotLightMap[$]=D.map,$++,mt.updateMatrices(D),D.castShadow&&B++),n.spotLightMatrix[_]=mt.matrix,D.castShadow){let at=e.get(D);at.shadowIntensity=mt.intensity,at.shadowBias=mt.bias,at.shadowNormalBias=mt.normalBias,at.shadowRadius=mt.radius,at.shadowMapSize=mt.mapSize,n.spotShadow[_]=at,n.spotShadowMap[_]=ut,A++}_++}else if(D.isRectAreaLight){let rt=t.get(D);rt.color.copy(j).multiplyScalar(K),rt.halfWidth.set(D.width*.5,0,0),rt.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=rt,x++}else if(D.isPointLight){let rt=t.get(D);if(rt.color.copy(D.color).multiplyScalar(D.intensity),rt.distance=D.distance,rt.decay=D.decay,D.castShadow){let mt=D.shadow,at=e.get(D);at.shadowIntensity=mt.intensity,at.shadowBias=mt.bias,at.shadowNormalBias=mt.normalBias,at.shadowRadius=mt.radius,at.shadowMapSize=mt.mapSize,at.shadowCameraNear=mt.camera.near,at.shadowCameraFar=mt.camera.far,n.pointShadow[f]=at,n.pointShadowMap[f]=ut,n.pointShadowMatrix[f]=D.shadow.matrix,R++}n.point[f]=rt,f++}else if(D.isHemisphereLight){let rt=t.get(D);rt.skyColor.copy(D.color).multiplyScalar(K),rt.groundColor.copy(D.groundColor).multiplyScalar(K),n.hemi[p]=rt,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=a,n.ambient[1]=m,n.ambient[2]=g;let W=n.hash;(W.directionalLength!==d||W.pointLength!==f||W.spotLength!==_||W.rectAreaLength!==x||W.hemiLength!==p||W.numDirectionalShadows!==U||W.numPointShadows!==R||W.numSpotShadows!==A||W.numSpotMaps!==$||W.numLightProbes!==k)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=x,n.point.length=f,n.hemi.length=p,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=A+$-B,n.spotLightMap.length=$,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=k,W.directionalLength=d,W.pointLength=f,W.spotLength=_,W.rectAreaLength=x,W.hemiLength=p,W.numDirectionalShadows=U,W.numPointShadows=R,W.numSpotShadows=A,W.numSpotMaps=$,W.numLightProbes=k,n.version=_m++)}function h(u,a){let m=0,g=0,d=0,f=0,_=0,x=a.matrixWorldInverse;for(let p=0,U=u.length;p<U;p++){let R=u[p];if(R.isDirectionalLight){let A=n.directional[m];A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(R.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(R.isRectAreaLight){let A=n.rectArea[f];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(R.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),f++}else if(R.isPointLight){let A=n.point[g];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(x),g++}else if(R.isHemisphereLight){let A=n.hemi[_];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(x),_++}}}return{setup:c,setupView:h,state:n}}function ph(i){let t=new ym(i),e=[],n=[];function s(a){u.camera=a,e.length=0,n.length=0}function r(a){e.push(a)}function o(a){n.push(a)}function c(){t.setup(e)}function h(a){t.setupView(e,a)}let u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o}}function Mm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new ph(i),t.set(s,[c])):r>=o.length?(c=new ph(i),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tc=class extends fs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends fs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sm=`uniform sampler2D shadow_pass;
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
}`;function wm(i,t,e){let n=new yr,s=new Nt,r=new Nt,o=new rn,c=new Tc({depthPacking:Cu}),h=new Ac,u={},a=e.maxTextureSize,m={[Zi]:Bn,[Bn]:Zi,[Rn]:Rn},g=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:bm,fragmentShader:Sm}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let f=new Ln;f.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new At(f,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(B,k,W){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||B.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),j=i.state;j.setBlending(qi),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let K=p!==Pi&&this.type===Pi,nt=p===Pi&&this.type!==Pi;for(let ut=0,rt=B.length;ut<rt;ut++){let mt=B[ut],at=mt.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let Rt=at.getFrameExtents();if(s.multiply(Rt),r.copy(at.mapSize),(s.x>a||s.y>a)&&(s.x>a&&(r.x=Math.floor(a/Rt.x),s.x=r.x*Rt.x,at.mapSize.x=r.x),s.y>a&&(r.y=Math.floor(a/Rt.y),s.y=r.y*Rt.y,at.mapSize.y=r.y)),at.map===null||K===!0||nt===!0){let xt=this.type!==Pi?{minFilter:fi,magFilter:fi}:{};at.map!==null&&at.map.dispose(),at.map=new mi(s.x,s.y,xt),at.map.texture.name=mt.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();let Lt=at.getViewportCount();for(let xt=0;xt<Lt;xt++){let Se=at.getViewport(xt);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),j.viewport(o),at.updateMatrices(mt,xt),n=at.getFrustum(),A(k,W,at.camera,mt,this.type)}at.isPointLightShadow!==!0&&this.type===Pi&&U(at,W),at.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(w,S,D)};function U(B,k){let W=t.update(_);g.defines.VSM_SAMPLES!==B.blurSamples&&(g.defines.VSM_SAMPLES=B.blurSamples,d.defines.VSM_SAMPLES=B.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new mi(s.x,s.y)),g.uniforms.shadow_pass.value=B.map.texture,g.uniforms.resolution.value=B.mapSize,g.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(k,null,W,g,_,null),d.uniforms.shadow_pass.value=B.mapPass.texture,d.uniforms.resolution.value=B.mapSize,d.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(k,null,W,d,_,null)}function R(B,k,W,w){let S=null,D=W.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(D!==void 0)S=D;else if(S=W.isPointLight===!0?h:c,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let j=S.uuid,K=k.uuid,nt=u[j];nt===void 0&&(nt={},u[j]=nt);let ut=nt[K];ut===void 0&&(ut=S.clone(),nt[K]=ut,k.addEventListener("dispose",$)),S=ut}if(S.visible=k.visible,S.wireframe=k.wireframe,w===Pi?S.side=k.shadowSide!==null?k.shadowSide:k.side:S.side=k.shadowSide!==null?k.shadowSide:m[k.side],S.alphaMap=k.alphaMap,S.alphaTest=k.alphaTest,S.map=k.map,S.clipShadows=k.clipShadows,S.clippingPlanes=k.clippingPlanes,S.clipIntersection=k.clipIntersection,S.displacementMap=k.displacementMap,S.displacementScale=k.displacementScale,S.displacementBias=k.displacementBias,S.wireframeLinewidth=k.wireframeLinewidth,S.linewidth=k.linewidth,W.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let j=i.properties.get(S);j.light=W}return S}function A(B,k,W,w,S){if(B.visible===!1)return;if(B.layers.test(k.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&S===Pi)&&(!B.frustumCulled||n.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,B.matrixWorld);let K=t.update(B),nt=B.material;if(Array.isArray(nt)){let ut=K.groups;for(let rt=0,mt=ut.length;rt<mt;rt++){let at=ut[rt],Rt=nt[at.materialIndex];if(Rt&&Rt.visible){let Lt=R(B,Rt,w,S);B.onBeforeShadow(i,B,k,W,K,Lt,at),i.renderBufferDirect(W,null,K,Lt,B,at),B.onAfterShadow(i,B,k,W,K,Lt,at)}}}else if(nt.visible){let ut=R(B,nt,w,S);B.onBeforeShadow(i,B,k,W,K,ut,null),i.renderBufferDirect(W,null,K,ut,B,null),B.onAfterShadow(i,B,k,W,K,ut,null)}}let j=B.children;for(let K=0,nt=j.length;K<nt;K++)A(j[K],k,W,w,S)}function $(B){B.target.removeEventListener("dispose",$);for(let W in u){let w=u[W],S=B.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Em={[Ra]:Ia,[Pa]:Ua,[La]:Na,[qs]:Da,[Ia]:Ra,[Ua]:Pa,[Na]:La,[Da]:qs};function Tm(i,t){function e(){let X=!1,zt=new rn,ct=null,_t=new rn(0,0,0,0);return{setMask:function(Vt){ct!==Vt&&!X&&(i.colorMask(Vt,Vt,Vt,Vt),ct=Vt)},setLocked:function(Vt){X=Vt},setClear:function(Vt,Wt,we,un,vn){vn===!0&&(Vt*=un,Wt*=un,we*=un),zt.set(Vt,Wt,we,un),_t.equals(zt)===!1&&(i.clearColor(Vt,Wt,we,un),_t.copy(zt))},reset:function(){X=!1,ct=null,_t.set(-1,0,0,0)}}}function n(){let X=!1,zt=!1,ct=null,_t=null,Vt=null;return{setReversed:function(Wt){if(zt!==Wt){let we=t.get("EXT_clip_control");zt?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);let un=Vt;Vt=null,this.setClear(un)}zt=Wt},getReversed:function(){return zt},setTest:function(Wt){Wt?Dt(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Wt){ct!==Wt&&!X&&(i.depthMask(Wt),ct=Wt)},setFunc:function(Wt){if(zt&&(Wt=Em[Wt]),_t!==Wt){switch(Wt){case Ra:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Wt}},setLocked:function(Wt){X=Wt},setClear:function(Wt){Vt!==Wt&&(zt&&(Wt=1-Wt),i.clearDepth(Wt),Vt=Wt)},reset:function(){X=!1,ct=null,_t=null,Vt=null,zt=!1}}}function s(){let X=!1,zt=null,ct=null,_t=null,Vt=null,Wt=null,we=null,un=null,vn=null;return{setTest:function(qe){X||(qe?Dt(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(qe){zt!==qe&&!X&&(i.stencilMask(qe),zt=qe)},setFunc:function(qe,Sn,Jn){(ct!==qe||_t!==Sn||Vt!==Jn)&&(i.stencilFunc(qe,Sn,Jn),ct=qe,_t=Sn,Vt=Jn)},setOp:function(qe,Sn,Jn){(Wt!==qe||we!==Sn||un!==Jn)&&(i.stencilOp(qe,Sn,Jn),Wt=qe,we=Sn,un=Jn)},setLocked:function(qe){X=qe},setClear:function(qe){vn!==qe&&(i.clearStencil(qe),vn=qe)},reset:function(){X=!1,zt=null,ct=null,_t=null,Vt=null,Wt=null,we=null,un=null,vn=null}}}let r=new e,o=new n,c=new s,h=new WeakMap,u=new WeakMap,a={},m={},g=new WeakMap,d=[],f=null,_=!1,x=null,p=null,U=null,R=null,A=null,$=null,B=null,k=new Be(0,0,0),W=0,w=!1,S=null,D=null,j=null,K=null,nt=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,mt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(at)[1]),rt=mt>=1):at.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),rt=mt>=2);let Rt=null,Lt={},xt=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Ge=new rn().fromArray(xt),gt=new rn().fromArray(Se);function wt(X,zt,ct,_t){let Vt=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(X,Wt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ct;we++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(zt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(zt+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return Wt}let se={};se[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(qs),Et(!1),$t(gl),Dt(i.CULL_FACE),O(qi);function Dt(X){a[X]!==!0&&(i.enable(X),a[X]=!0)}function ae(X){a[X]!==!1&&(i.disable(X),a[X]=!1)}function Ae(X,zt){return m[X]!==zt?(i.bindFramebuffer(X,zt),m[X]=zt,X===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=zt),X===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=zt),!0):!1}function fe(X,zt){let ct=d,_t=!1;if(X){ct=g.get(zt),ct===void 0&&(ct=[],g.set(zt,ct));let Vt=X.textures;if(ct.length!==Vt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,we=Vt.length;Wt<we;Wt++)ct[Wt]=i.COLOR_ATTACHMENT0+Wt;ct.length=Vt.length,_t=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ct)}function pe(X){return f!==X?(i.useProgram(X),f=X,!0):!1}let yt={[os]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};yt[iu]=i.MIN,yt[su]=i.MAX;let It={[ru]:i.ZERO,[ou]:i.ONE,[au]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function O(X,zt,ct,_t,Vt,Wt,we,un,vn,qe){if(X===qi){_===!0&&(ae(i.BLEND),_=!1);return}if(_===!1&&(Dt(i.BLEND),_=!0),X!==tu){if(X!==x||qe!==w){if((p!==os||A!==os)&&(i.blendEquation(i.FUNC_ADD),p=os,A=os),qe)switch(X){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,R=null,$=null,B=null,k.set(0,0,0),W=0,x=X,w=qe}return}Vt=Vt||zt,Wt=Wt||ct,we=we||_t,(zt!==p||Vt!==A)&&(i.blendEquationSeparate(yt[zt],yt[Vt]),p=zt,A=Vt),(ct!==U||_t!==R||Wt!==$||we!==B)&&(i.blendFuncSeparate(It[ct],It[_t],It[Wt],It[we]),U=ct,R=_t,$=Wt,B=we),(un.equals(k)===!1||vn!==W)&&(i.blendColor(un.r,un.g,un.b,vn),k.copy(un),W=vn),x=X,w=!1}function ne(X,zt){X.side===Rn?ae(i.CULL_FACE):Dt(i.CULL_FACE);let ct=X.side===Bn;zt&&(ct=!ct),Et(ct),X.blending===Hs&&X.transparent===!1?O(qi):O(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let _t=X.stencilWrite;c.setTest(_t),_t&&(c.setMask(X.stencilWriteMask),c.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),c.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ve(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function $t(X){X!==Qh?(Dt(i.CULL_FACE),X!==D&&(X===gl?i.cullFace(i.BACK):X===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),D=X}function Ut(X){X!==j&&(rt&&i.lineWidth(X),j=X)}function ve(X,zt,ct){X?(Dt(i.POLYGON_OFFSET_FILL),(K!==zt||nt!==ct)&&(i.polygonOffset(zt,ct),K=zt,nt=ct)):ae(i.POLYGON_OFFSET_FILL)}function Yt(X){X?Dt(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function P(X){X===void 0&&(X=i.TEXTURE0+ut-1),Rt!==X&&(i.activeTexture(X),Rt=X)}function T(X,zt,ct){ct===void 0&&(Rt===null?ct=i.TEXTURE0+ut-1:ct=Rt);let _t=Lt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},Lt[ct]=_t),(_t.type!==X||_t.texture!==zt)&&(Rt!==ct&&(i.activeTexture(ct),Rt=ct),i.bindTexture(X,zt||se[X]),_t.type=X,_t.texture=zt)}function Q(){let X=Lt[Rt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(X){Ge.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Ge.copy(X))}function Gt(X){gt.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),gt.copy(X))}function Le(X,zt){let ct=u.get(zt);ct===void 0&&(ct=new WeakMap,u.set(zt,ct));let _t=ct.get(X);_t===void 0&&(_t=i.getUniformBlockIndex(zt,X.name),ct.set(X,_t))}function De(X,zt){let _t=u.get(zt).get(X);h.get(zt)!==_t&&(i.uniformBlockBinding(zt,_t,X.__bindingPointIndex),h.set(zt,_t))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),a={},Rt=null,Lt={},m={},g=new WeakMap,d=[],f=null,_=!1,x=null,p=null,U=null,R=null,A=null,$=null,B=null,k=new Be(0,0,0),W=0,w=!1,S=null,D=null,j=null,K=null,nt=null,Ge.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Dt,disable:ae,bindFramebuffer:Ae,drawBuffers:fe,useProgram:pe,setBlending:O,setMaterial:ne,setFlipSided:Et,setCullFace:$t,setLineWidth:Ut,setPolygonOffset:ve,setScissorTest:Yt,activeTexture:P,bindTexture:T,unbindTexture:Q,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:Bt,texImage3D:ce,updateUBOMapping:Le,uniformBlockBinding:De,texStorage2D:he,texStorage3D:bt,texSubImage2D:dt,texSubImage3D:Zt,compressedTexSubImage2D:kt,compressedTexSubImage3D:ot,scissor:ue,viewport:Gt,reset:Je}}function mh(i,t,e,n){let s=Am(n);switch(e){case Rh:return i*t;case Ph:return i*t;case Lh:return i*t*2;case Dh:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case Uh:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case ka:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lo:case ac:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nh:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(i){switch(i){case pi:case Th:return{byteLength:1,components:1};case _r:case Ah:case Ms:return{byteLength:2,components:1};case Qc:case jc:return{byteLength:2,components:4};case us:case Kc:case Di:return{byteLength:4,components:1};case Ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cm(i,t,e,n,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Nt,a=new WeakMap,m,g=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,T){return d?new OffscreenCanvas(P,T):fo("canvas")}function _(P,T,Q){let ht=1,Mt=Yt(P);if((Mt.width>Q||Mt.height>Q)&&(ht=Q/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let dt=Math.floor(ht*Mt.width),Zt=Math.floor(ht*Mt.height);m===void 0&&(m=f(dt,Zt));let kt=T?f(dt,Zt):m;return kt.width=dt,kt.height=Zt,kt.getContext("2d").drawImage(P,0,0,dt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+dt+"x"+Zt+")."),kt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(P,T,Q,ht,Mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let dt=T;if(T===i.RED&&(Q===i.FLOAT&&(dt=i.R32F),Q===i.HALF_FLOAT&&(dt=i.R16F),Q===i.UNSIGNED_BYTE&&(dt=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.R8UI),Q===i.UNSIGNED_SHORT&&(dt=i.R16UI),Q===i.UNSIGNED_INT&&(dt=i.R32UI),Q===i.BYTE&&(dt=i.R8I),Q===i.SHORT&&(dt=i.R16I),Q===i.INT&&(dt=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(dt=i.RG32F),Q===i.HALF_FLOAT&&(dt=i.RG16F),Q===i.UNSIGNED_BYTE&&(dt=i.RG8)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(dt=i.RG16UI),Q===i.UNSIGNED_INT&&(dt=i.RG32UI),Q===i.BYTE&&(dt=i.RG8I),Q===i.SHORT&&(dt=i.RG16I),Q===i.INT&&(dt=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),Q===i.UNSIGNED_INT&&(dt=i.RGB32UI),Q===i.BYTE&&(dt=i.RGB8I),Q===i.SHORT&&(dt=i.RGB16I),Q===i.INT&&(dt=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(dt=i.RGBA32UI),Q===i.BYTE&&(dt=i.RGBA8I),Q===i.SHORT&&(dt=i.RGBA16I),Q===i.INT&&(dt=i.RGBA32I)),T===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),T===i.RGBA){let Zt=Mt?Bo:Ye.getTransfer(ht);Q===i.FLOAT&&(dt=i.RGBA32F),Q===i.HALF_FLOAT&&(dt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(dt=Zt===sn?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function A(P,T){let Q;return P?T===null||T===us||T===$s?Q=i.DEPTH24_STENCIL8:T===Di?Q=i.DEPTH32F_STENCIL8:T===_r&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===us||T===$s?Q=i.DEPTH_COMPONENT24:T===Di?Q=i.DEPTH_COMPONENT32F:T===_r&&(Q=i.DEPTH_COMPONENT16),Q}function $(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==fi&&P.minFilter!==yi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function B(P){let T=P.target;T.removeEventListener("dispose",B),W(T),T.isVideoTexture&&a.delete(T)}function k(P){let T=P.target;T.removeEventListener("dispose",k),S(T)}function W(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Q=P.source,ht=g.get(Q);if(ht){let Mt=ht[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&w(P),Object.keys(ht).length===0&&g.delete(Q)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Q=P.source,ht=g.get(Q);delete ht[T.__cacheKey],o.memory.textures--}function S(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let Mt=0;Mt<T.__webglFramebuffer[ht].length;Mt++)i.deleteFramebuffer(T.__webglFramebuffer[ht][Mt]);else i.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)i.deleteFramebuffer(T.__webglFramebuffer[ht]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=P.textures;for(let ht=0,Mt=Q.length;ht<Mt;ht++){let dt=n.get(Q[ht]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(Q[ht])}n.remove(P)}let D=0;function j(){D=0}function K(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function nt(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ut(P,T){let Q=n.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){let ht=P.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Q,P,T);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function rt(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){gt(Q,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function mt(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){gt(Q,P,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function at(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){wt(Q,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let Rt={[Ba]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},Lt={[fi]:i.NEAREST,[Tu]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[yi]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},xt={[Iu]:i.NEVER,[Fu]:i.ALWAYS,[Pu]:i.LESS,[Oh]:i.LEQUAL,[Lu]:i.EQUAL,[Nu]:i.GEQUAL,[Du]:i.GREATER,[Uu]:i.NOTEQUAL};function Se(P,T){if(T.type===Di&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===yi||T.magFilter===qo||T.magFilter===Ur||T.magFilter===hs||T.minFilter===yi||T.minFilter===qo||T.minFilter===Ur||T.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Rt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Rt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Rt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Lt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Lt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===fi||T.minFilter!==Ur&&T.minFilter!==hs||T.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ge(P,T){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",B));let ht=T.source,Mt=g.get(ht);Mt===void 0&&(Mt={},g.set(ht,Mt));let dt=nt(T);if(dt!==P.__cacheKey){Mt[dt]===void 0&&(Mt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),Mt[dt].usedTimes++;let Zt=Mt[P.__cacheKey];Zt!==void 0&&(Mt[P.__cacheKey].usedTimes--,Zt.usedTimes===0&&w(T)),P.__cacheKey=dt,P.__webglTexture=Mt[dt].texture}return Q}function gt(P,T,Q){let ht=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=i.TEXTURE_3D);let Mt=Ge(P,T),dt=T.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+Q);let Zt=n.get(dt);if(dt.version!==Zt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+Q);let kt=Ye.getPrimaries(Ye.workingColorSpace),ot=T.colorSpace===Xi?null:Ye.getPrimaries(T.colorSpace),he=T.colorSpace===Xi||kt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let bt=_(T.image,!1,s.maxTextureSize);bt=ve(T,bt);let Bt=r.convert(T.format,T.colorSpace),ce=r.convert(T.type),ue=R(T.internalFormat,Bt,ce,T.colorSpace,T.isVideoTexture);Se(ht,T);let Gt,Le=T.mipmaps,De=T.isVideoTexture!==!0,Je=Zt.__version===void 0||Mt===!0,X=dt.dataReady,zt=$(T,bt);if(T.isDepthTexture)ue=A(T.format===Js,T.type),Je&&(De?e.texStorage2D(i.TEXTURE_2D,1,ue,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,ue,bt.width,bt.height,0,Bt,ce,null));else if(T.isDataTexture)if(Le.length>0){De&&Je&&e.texStorage2D(i.TEXTURE_2D,zt,ue,Le[0].width,Le[0].height);for(let ct=0,_t=Le.length;ct<_t;ct++)Gt=Le[ct],De?X&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Gt.width,Gt.height,Bt,ce,Gt.data):e.texImage2D(i.TEXTURE_2D,ct,ue,Gt.width,Gt.height,0,Bt,ce,Gt.data);T.generateMipmaps=!1}else De?(Je&&e.texStorage2D(i.TEXTURE_2D,zt,ue,bt.width,bt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,Bt,ce,bt.data)):e.texImage2D(i.TEXTURE_2D,0,ue,bt.width,bt.height,0,Bt,ce,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){De&&Je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,ue,Le[0].width,Le[0].height,bt.depth);for(let ct=0,_t=Le.length;ct<_t;ct++)if(Gt=Le[ct],T.format!==di)if(Bt!==null)if(De){if(X)if(T.layerUpdates.size>0){let Vt=mh(Gt.width,Gt.height,T.format,T.type);for(let Wt of T.layerUpdates){let we=Gt.data.subarray(Wt*Vt/Gt.data.BYTES_PER_ELEMENT,(Wt+1)*Vt/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Wt,Gt.width,Gt.height,1,Bt,we)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Gt.width,Gt.height,bt.depth,Bt,Gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,ue,Gt.width,Gt.height,bt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Gt.width,Gt.height,bt.depth,Bt,ce,Gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,ue,Gt.width,Gt.height,bt.depth,0,Bt,ce,Gt.data)}else{De&&Je&&e.texStorage2D(i.TEXTURE_2D,zt,ue,Le[0].width,Le[0].height);for(let ct=0,_t=Le.length;ct<_t;ct++)Gt=Le[ct],T.format!==di?Bt!==null?De?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Gt.width,Gt.height,Bt,Gt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,ue,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?X&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Gt.width,Gt.height,Bt,ce,Gt.data):e.texImage2D(i.TEXTURE_2D,ct,ue,Gt.width,Gt.height,0,Bt,ce,Gt.data)}else if(T.isDataArrayTexture)if(De){if(Je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,ue,bt.width,bt.height,bt.depth),X)if(T.layerUpdates.size>0){let ct=mh(bt.width,bt.height,T.format,T.type);for(let _t of T.layerUpdates){let Vt=bt.data.subarray(_t*ct/bt.data.BYTES_PER_ELEMENT,(_t+1)*ct/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,bt.width,bt.height,1,Bt,ce,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Bt,ce,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,bt.width,bt.height,bt.depth,0,Bt,ce,bt.data);else if(T.isData3DTexture)De?(Je&&e.texStorage3D(i.TEXTURE_3D,zt,ue,bt.width,bt.height,bt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Bt,ce,bt.data)):e.texImage3D(i.TEXTURE_3D,0,ue,bt.width,bt.height,bt.depth,0,Bt,ce,bt.data);else if(T.isFramebufferTexture){if(Je)if(De)e.texStorage2D(i.TEXTURE_2D,zt,ue,bt.width,bt.height);else{let ct=bt.width,_t=bt.height;for(let Vt=0;Vt<zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,ue,ct,_t,0,Bt,ce,null),ct>>=1,_t>>=1}}else if(Le.length>0){if(De&&Je){let ct=Yt(Le[0]);e.texStorage2D(i.TEXTURE_2D,zt,ue,ct.width,ct.height)}for(let ct=0,_t=Le.length;ct<_t;ct++)Gt=Le[ct],De?X&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Bt,ce,Gt):e.texImage2D(i.TEXTURE_2D,ct,ue,Bt,ce,Gt);T.generateMipmaps=!1}else if(De){if(Je){let ct=Yt(bt);e.texStorage2D(i.TEXTURE_2D,zt,ue,ct.width,ct.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,ce,bt)}else e.texImage2D(i.TEXTURE_2D,0,ue,Bt,ce,bt);x(T)&&p(ht),Zt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function wt(P,T,Q){if(T.image.length!==6)return;let ht=Ge(P,T),Mt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let dt=n.get(Mt);if(Mt.version!==dt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Q);let Zt=Ye.getPrimaries(Ye.workingColorSpace),kt=T.colorSpace===Xi?null:Ye.getPrimaries(T.colorSpace),ot=T.colorSpace===Xi||Zt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Bt=[];for(let _t=0;_t<6;_t++)!he&&!bt?Bt[_t]=_(T.image[_t],!0,s.maxCubemapSize):Bt[_t]=bt?T.image[_t].image:T.image[_t],Bt[_t]=ve(T,Bt[_t]);let ce=Bt[0],ue=r.convert(T.format,T.colorSpace),Gt=r.convert(T.type),Le=R(T.internalFormat,ue,Gt,T.colorSpace),De=T.isVideoTexture!==!0,Je=dt.__version===void 0||ht===!0,X=Mt.dataReady,zt=$(T,ce);Se(i.TEXTURE_CUBE_MAP,T);let ct;if(he){De&&Je&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Le,ce.width,ce.height);for(let _t=0;_t<6;_t++){ct=Bt[_t].mipmaps;for(let Vt=0;Vt<ct.length;Vt++){let Wt=ct[Vt];T.format!==di?ue!==null?De?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,Wt.width,Wt.height,ue,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,Le,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,Wt.width,Wt.height,ue,Gt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,Le,Wt.width,Wt.height,0,ue,Gt,Wt.data)}}}else{if(ct=T.mipmaps,De&&Je){ct.length>0&&zt++;let _t=Yt(Bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Le,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){De?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Bt[_t].width,Bt[_t].height,ue,Gt,Bt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Le,Bt[_t].width,Bt[_t].height,0,ue,Gt,Bt[_t].data);for(let Vt=0;Vt<ct.length;Vt++){let we=ct[Vt].image[_t].image;De?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,we.width,we.height,ue,Gt,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,Le,we.width,we.height,0,ue,Gt,we.data)}}else{De?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ue,Gt,Bt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Le,ue,Gt,Bt[_t]);for(let Vt=0;Vt<ct.length;Vt++){let Wt=ct[Vt];De?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,ue,Gt,Wt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,Le,ue,Gt,Wt.image[_t])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),dt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function se(P,T,Q,ht,Mt,dt){let Zt=r.convert(Q.format,Q.colorSpace),kt=r.convert(Q.type),ot=R(Q.internalFormat,Zt,kt,Q.colorSpace),he=n.get(T),bt=n.get(Q);if(bt.__renderTarget=T,!he.__hasExternalTextures){let Bt=Math.max(1,T.width>>dt),ce=Math.max(1,T.height>>dt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,dt,ot,Bt,ce,T.depth,0,Zt,kt,null):e.texImage2D(Mt,dt,ot,Bt,ce,0,Zt,kt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),$t(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Mt,bt.__webglTexture,0,Et(T)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,Mt,bt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(P,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ht=T.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,dt=A(T.stencilBuffer,Mt),Zt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=Et(T);$t(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,dt,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Zt,i.RENDERBUFFER,P)}else{let ht=T.textures;for(let Mt=0;Mt<ht.length;Mt++){let dt=ht[Mt],Zt=r.convert(dt.format,dt.colorSpace),kt=r.convert(dt.type),ot=R(dt.internalFormat,Zt,kt,dt.colorSpace),he=Et(T);Q&&$t(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ot,T.width,T.height):$t(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(T.depthTexture);ht.__renderTarget=T,(!ht.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ut(T.depthTexture,0);let Mt=ht.__webglTexture,dt=Et(T);if(T.depthTexture.format===Gs)$t(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===Js)$t(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ae(P){let T=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ht){let Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=ht}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");ae(T.__webglFramebuffer,P)}else if(Q){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[ht],P,!1);else{let Mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,T,Q){let ht=n.get(P);T!==void 0&&se(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Ae(P)}function pe(P){let T=P.texture,Q=n.get(P),ht=n.get(T);P.addEventListener("dispose",k);let Mt=P.textures,dt=P.isWebGLCubeRenderTarget===!0,Zt=Mt.length>1;if(Zt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=T.version,o.memory.textures++),dt){Q.__webglFramebuffer=[];for(let kt=0;kt<6;kt++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[kt]=[];for(let ot=0;ot<T.mipmaps.length;ot++)Q.__webglFramebuffer[kt][ot]=i.createFramebuffer()}else Q.__webglFramebuffer[kt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let kt=0;kt<T.mipmaps.length;kt++)Q.__webglFramebuffer[kt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Zt)for(let kt=0,ot=Mt.length;kt<ot;kt++){let he=n.get(Mt[kt]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&$t(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let kt=0;kt<Mt.length;kt++){let ot=Mt[kt];Q.__webglColorRenderbuffer[kt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[kt]);let he=r.convert(ot.format,ot.colorSpace),bt=r.convert(ot.type),Bt=R(ot.internalFormat,he,bt,ot.colorSpace,P.isXRRenderTarget===!0),ce=Et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[kt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Se(i.TEXTURE_CUBE_MAP,T);for(let kt=0;kt<6;kt++)if(T.mipmaps&&T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)se(Q.__webglFramebuffer[kt][ot],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ot);else se(Q.__webglFramebuffer[kt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0);x(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let kt=0,ot=Mt.length;kt<ot;kt++){let he=Mt[kt],bt=n.get(he);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),Se(i.TEXTURE_2D,he),se(Q.__webglFramebuffer,P,he,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,0),x(he)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let kt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(kt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(kt,ht.__webglTexture),Se(kt,T),T.mipmaps&&T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)se(Q.__webglFramebuffer[ot],P,T,i.COLOR_ATTACHMENT0,kt,ot);else se(Q.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,kt,0);x(T)&&p(kt),e.unbindTexture()}P.depthBuffer&&Ae(P)}function yt(P){let T=P.textures;for(let Q=0,ht=T.length;Q<ht;Q++){let Mt=T[Q];if(x(Mt)){let dt=U(P),Zt=n.get(Mt).__webglTexture;e.bindTexture(dt,Zt),p(dt),e.unbindTexture()}}}let It=[],O=[];function ne(P){if(P.samples>0){if($t(P)===!1){let T=P.textures,Q=P.width,ht=P.height,Mt=i.COLOR_BUFFER_BIT,dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=n.get(P),kt=T.length>1;if(kt)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),kt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[ot]);let he=n.get(T[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,Q,ht,0,0,Q,ht,Mt,i.NEAREST),h===!0&&(It.length=0,O.length=0,It.push(i.COLOR_ATTACHMENT0+ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(It.push(dt),O.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),kt)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[ot]);let he=n.get(T[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Et(P){return Math.min(s.maxSamples,P.samples)}function $t(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(P){let T=o.render.frame;a.get(P)!==T&&(a.set(P,T),P.update())}function ve(P,T){let Q=P.colorSpace,ht=P.format,Mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==tr&&Q!==Xi&&(Ye.getTransfer(Q)===sn?(ht!==di||Mt!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function Yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=K,this.resetTextureUnits=j,this.setTexture2D=ut,this.setTexture2DArray=rt,this.setTexture3D=mt,this.setTextureCube=at,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=se,this.useMultisampledRTT=$t}function Rm(i,t){function e(n,s=Xi){let r,o=Ye.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ih)return i.RGB;if(n===di)return i.RGBA;if(n===Ph)return i.LUMINANCE;if(n===Lh)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Dh)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===Uh)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===co)if(o===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ha||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Za||n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===ac||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lo)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nh||n===lc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cc=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pt=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),p=this._getHandJoint(u,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let a=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],g=a.position.distanceTo(m.position),d=.02,f=.005;u.inputState.pinching&&g>d+f?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&g<=d-f&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lm=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new si,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bi({vertexShader:Pm,fragmentShader:Lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Mo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,c="local-floor",h=1,u=null,a=null,m=null,g=null,d=null,f=null,_=new Rc,x=e.getContextAttributes(),p=null,U=null,R=[],A=[],$=new Nt,B=null,k=new On;k.viewport=new rn;let W=new On;W.viewport=new rn;let w=[k,W],S=new Cc,D=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(gt){let wt=R[gt];return wt===void 0&&(wt=new pr,R[gt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(gt){let wt=R[gt];return wt===void 0&&(wt=new pr,R[gt]=wt),wt.getGripSpace()},this.getHand=function(gt){let wt=R[gt];return wt===void 0&&(wt=new pr,R[gt]=wt),wt.getHandSpace()};function K(gt){let wt=A.indexOf(gt.inputSource);if(wt===-1)return;let se=R[wt];se!==void 0&&(se.update(gt.inputSource,gt.frame,u||o),se.dispatchEvent({type:gt.type,data:gt.inputSource}))}function nt(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",ut);for(let gt=0;gt<R.length;gt++){let wt=A[gt];wt!==null&&(A[gt]=null,R[gt].disconnect(wt))}D=null,j=null,_.reset(),t.setRenderTarget(p),d=null,g=null,m=null,s=null,U=null,Ge.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize($.width,$.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(gt){r=gt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(gt){c=gt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(gt){u=gt},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(gt){if(s=gt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",ut),x.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize($),s.renderState.layers===void 0){let wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),U=new mi(d.framebufferWidth,d.framebufferHeight,{format:di,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let wt=null,se=null,Dt=null;x.depth&&(Dt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Js:Gs,se=x.stencil?$s:us);let ae={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};m=new XRWebGLBinding(s,e),g=m.createProjectionLayer(ae),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),U=new mi(g.textureWidth,g.textureHeight,{format:di,type:pi,depthTexture:new So(g.textureWidth,g.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(c),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ut(gt){for(let wt=0;wt<gt.removed.length;wt++){let se=gt.removed[wt],Dt=A.indexOf(se);Dt>=0&&(A[Dt]=null,R[Dt].disconnect(se))}for(let wt=0;wt<gt.added.length;wt++){let se=gt.added[wt],Dt=A.indexOf(se);if(Dt===-1){for(let Ae=0;Ae<R.length;Ae++)if(Ae>=A.length){A.push(se),Dt=Ae;break}else if(A[Ae]===null){A[Ae]=se,Dt=Ae;break}if(Dt===-1)break}let ae=R[Dt];ae&&ae.connect(se)}}let rt=new H,mt=new H;function at(gt,wt,se){rt.setFromMatrixPosition(wt.matrixWorld),mt.setFromMatrixPosition(se.matrixWorld);let Dt=rt.distanceTo(mt),ae=wt.projectionMatrix.elements,Ae=se.projectionMatrix.elements,fe=ae[14]/(ae[10]-1),pe=ae[14]/(ae[10]+1),yt=(ae[9]+1)/ae[5],It=(ae[9]-1)/ae[5],O=(ae[8]-1)/ae[0],ne=(Ae[8]+1)/Ae[0],Et=fe*O,$t=fe*ne,Ut=Dt/(-O+ne),ve=Ut*-O;if(wt.matrixWorld.decompose(gt.position,gt.quaternion,gt.scale),gt.translateX(ve),gt.translateZ(Ut),gt.matrixWorld.compose(gt.position,gt.quaternion,gt.scale),gt.matrixWorldInverse.copy(gt.matrixWorld).invert(),ae[10]===-1)gt.projectionMatrix.copy(wt.projectionMatrix),gt.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{let Yt=fe+Ut,P=pe+Ut,T=Et-ve,Q=$t+(Dt-ve),ht=yt*pe/P*Yt,Mt=It*pe/P*Yt;gt.projectionMatrix.makePerspective(T,Q,ht,Mt,Yt,P),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert()}}function Rt(gt,wt){wt===null?gt.matrixWorld.copy(gt.matrix):gt.matrixWorld.multiplyMatrices(wt.matrixWorld,gt.matrix),gt.matrixWorldInverse.copy(gt.matrixWorld).invert()}this.updateCamera=function(gt){if(s===null)return;let wt=gt.near,se=gt.far;_.texture!==null&&(_.depthNear>0&&(wt=_.depthNear),_.depthFar>0&&(se=_.depthFar)),S.near=W.near=k.near=wt,S.far=W.far=k.far=se,(D!==S.near||j!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,j=S.far),k.layers.mask=gt.layers.mask|2,W.layers.mask=gt.layers.mask|4,S.layers.mask=k.layers.mask|W.layers.mask;let Dt=gt.parent,ae=S.cameras;Rt(S,Dt);for(let Ae=0;Ae<ae.length;Ae++)Rt(ae[Ae],Dt);ae.length===2?at(S,k,W):S.projectionMatrix.copy(k.projectionMatrix),Lt(gt,S,Dt)};function Lt(gt,wt,se){se===null?gt.matrix.copy(wt.matrixWorld):(gt.matrix.copy(se.matrixWorld),gt.matrix.invert(),gt.matrix.multiply(wt.matrixWorld)),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.updateMatrixWorld(!0),gt.projectionMatrix.copy(wt.projectionMatrix),gt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),gt.isPerspectiveCamera&&(gt.fov=fc*2*Math.atan(1/gt.projectionMatrix.elements[5]),gt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(g===null&&d===null))return h},this.setFoveation=function(gt){h=gt,g!==null&&(g.fixedFoveation=gt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=gt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let xt=null;function Se(gt,wt){if(a=wt.getViewerPose(u||o),f=wt,a!==null){let se=a.views;d!==null&&(t.setRenderTargetFramebuffer(U,d.framebuffer),t.setRenderTarget(U));let Dt=!1;se.length!==S.cameras.length&&(S.cameras.length=0,Dt=!0);for(let Ae=0;Ae<se.length;Ae++){let fe=se[Ae],pe=null;if(d!==null)pe=d.getViewport(fe);else{let It=m.getViewSubImage(g,fe);pe=It.viewport,Ae===0&&(t.setRenderTargetTextures(U,It.colorTexture,g.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(U))}let yt=w[Ae];yt===void 0&&(yt=new On,yt.layers.enable(Ae),yt.viewport=new rn,w[Ae]=yt),yt.matrix.fromArray(fe.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(fe.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(pe.x,pe.y,pe.width,pe.height),Ae===0&&(S.matrix.copy(yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Dt===!0&&S.cameras.push(yt)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")){let Ae=m.getDepthInformation(se[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(t,Ae,s.renderState)}}for(let se=0;se<R.length;se++){let Dt=A[se],ae=R[se];Dt!==null&&ae!==void 0&&ae.update(Dt,wt,u||o)}xt&&xt(gt,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),f=null}let Ge=new Vh;Ge.setAnimationLoop(Se),this.setAnimationLoop=function(gt){xt=gt},this.dispose=function(){}}},ss=new Mi,Dm=new on;function Um(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,kh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,U,R,A){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),m(x,p)):p.isMeshPhongMaterial?(r(x,p),a(x,p)):p.isMeshStandardMaterial?(r(x,p),g(x,p),p.isMeshPhysicalMaterial&&d(x,p,A)):p.isMeshMatcapMaterial?(r(x,p),f(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&c(x,p)):p.isPointsMaterial?h(x,p,U,R):p.isSpriteMaterial?u(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Bn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Bn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let U=t.get(p),R=U.envMap,A=U.envMapRotation;R&&(x.envMap.value=R,ss.copy(A),ss.x*=-1,ss.y*=-1,ss.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),x.envMapRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(ss)),x.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function c(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function h(x,p,U,R){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*U,x.scale.value=R*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function a(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function m(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function g(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,U){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let U=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nm(i,t,e,n){let s={},r={},o=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(U,R){let A=R.program;n.uniformBlockBinding(U,A)}function u(U,R){let A=s[U.id];A===void 0&&(f(U),A=a(U),s[U.id]=A,U.addEventListener("dispose",x));let $=R.program;n.updateUBOMapping(U,$);let B=t.render.frame;r[U.id]!==B&&(g(U),r[U.id]=B)}function a(U){let R=m();U.__bindingPointIndex=R;let A=i.createBuffer(),$=U.__size,B=U.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,$,B),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,A),A}function m(){for(let U=0;U<c;U++)if(o.indexOf(U)===-1)return o.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(U){let R=s[U.id],A=U.uniforms,$=U.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let B=0,k=A.length;B<k;B++){let W=Array.isArray(A[B])?A[B]:[A[B]];for(let w=0,S=W.length;w<S;w++){let D=W[w];if(d(D,B,w,$)===!0){let j=D.__offset,K=Array.isArray(D.value)?D.value:[D.value],nt=0;for(let ut=0;ut<K.length;ut++){let rt=K[ut],mt=_(rt);typeof rt=="number"||typeof rt=="boolean"?(D.__data[0]=rt,i.bufferSubData(i.UNIFORM_BUFFER,j+nt,D.__data)):rt.isMatrix3?(D.__data[0]=rt.elements[0],D.__data[1]=rt.elements[1],D.__data[2]=rt.elements[2],D.__data[3]=0,D.__data[4]=rt.elements[3],D.__data[5]=rt.elements[4],D.__data[6]=rt.elements[5],D.__data[7]=0,D.__data[8]=rt.elements[6],D.__data[9]=rt.elements[7],D.__data[10]=rt.elements[8],D.__data[11]=0):(rt.toArray(D.__data,nt),nt+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(U,R,A,$){let B=U.value,k=R+"_"+A;if($[k]===void 0)return typeof B=="number"||typeof B=="boolean"?$[k]=B:$[k]=B.clone(),!0;{let W=$[k];if(typeof B=="number"||typeof B=="boolean"){if(W!==B)return $[k]=B,!0}else if(W.equals(B)===!1)return W.copy(B),!0}return!1}function f(U){let R=U.uniforms,A=0,$=16;for(let k=0,W=R.length;k<W;k++){let w=Array.isArray(R[k])?R[k]:[R[k]];for(let S=0,D=w.length;S<D;S++){let j=w[S],K=Array.isArray(j.value)?j.value:[j.value];for(let nt=0,ut=K.length;nt<ut;nt++){let rt=K[nt],mt=_(rt),at=A%$,Rt=at%mt.boundary,Lt=at+Rt;A+=Rt,Lt!==0&&$-Lt<mt.storage&&(A+=$-Lt),j.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=A,A+=mt.storage}}}let B=A%$;return B>0&&(A+=$-B),U.__size=A,U.__cache={},this}function _(U){let R={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(R.boundary=4,R.storage=4):U.isVector2?(R.boundary=8,R.storage=8):U.isVector3||U.isColor?(R.boundary=16,R.storage=12):U.isVector4?(R.boundary=16,R.storage=16):U.isMatrix3?(R.boundary=48,R.storage=48):U.isMatrix4?(R.boundary=64,R.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),R}function x(U){let R=U.target;R.removeEventListener("dispose",x);let A=o.indexOf(R.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let U in s)i.deleteBuffer(s[U]);o=[],s={},r={}}return{bind:h,update:u,dispose:p}}var wo=class{constructor(t={}){let{canvas:e=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),_=new Int32Array(4),x=null,p=null,U=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=Yi,this.toneMappingExposure=1;let A=this,$=!1,B=0,k=0,W=null,w=-1,S=null,D=new rn,j=new rn,K=null,nt=new Be(0),ut=0,rt=e.width,mt=e.height,at=1,Rt=null,Lt=null,xt=new rn(0,0,rt,mt),Se=new rn(0,0,rt,mt),Ge=!1,gt=new yr,wt=!1,se=!1,Dt=new on,ae=new on,Ae=new H,fe=new rn,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function It(){return W===null?at:1}let O=n;function ne(C,Y){return e.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:a,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),O===null){let Y="webgl2";if(O=ne(Y,C),O===null)throw ne(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Et,$t,Ut,ve,Yt,P,T,Q,ht,Mt,dt,Zt,kt,ot,he,bt,Bt,ce,ue,Gt,Le,De,Je,X;function zt(){Et=new Kp(O),Et.init(),De=new Rm(O,Et),$t=new Xp(O,Et,t,De),Ut=new Tm(O,Et),$t.reverseDepthBuffer&&g&&Ut.buffers.depth.setReversed(!0),ve=new t0(O),Yt=new fm,P=new Cm(O,Et,Ut,Yt,$t,De,ve),T=new Yp(A),Q=new Jp(A),ht=new od(O),Je=new Gp(O,ht),Mt=new Qp(O,ht,ve,Je),dt=new n0(O,Mt,ht,ve),ue=new e0(O,$t,P),bt=new qp(Yt),Zt=new dm(A,T,Q,Et,$t,Je,bt),kt=new Um(A,Yt),ot=new mm,he=new Mm(Et),ce=new Hp(A,T,Q,Ut,dt,d,h),Bt=new wm(A,dt,$t),X=new Nm(O,ve,$t,Ut),Gt=new Wp(O,Et,ve),Le=new jp(O,Et,ve),ve.programs=Zt.programs,A.capabilities=$t,A.extensions=Et,A.properties=Yt,A.renderLists=ot,A.shadowMap=Bt,A.state=Ut,A.info=ve}zt();let ct=new Ic(A,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=Et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(C){C!==void 0&&(at=C,this.setSize(rt,mt,!1))},this.getSize=function(C){return C.set(rt,mt)},this.setSize=function(C,Y,it=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}rt=C,mt=Y,e.width=Math.floor(C*at),e.height=Math.floor(Y*at),it===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(rt*at,mt*at).floor()},this.setDrawingBufferSize=function(C,Y,it){rt=C,mt=Y,at=it,e.width=Math.floor(C*it),e.height=Math.floor(Y*it),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(xt)},this.setViewport=function(C,Y,it,st){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,Y,it,st),Ut.viewport(D.copy(xt).multiplyScalar(at).round())},this.getScissor=function(C){return C.copy(Se)},this.setScissor=function(C,Y,it,st){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,Y,it,st),Ut.scissor(j.copy(Se).multiplyScalar(at).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){Ut.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){Rt=C},this.setTransparentSort=function(C){Lt=C},this.getClearColor=function(C){return C.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(C=!0,Y=!0,it=!0){let st=0;if(C){let q=!1;if(W!==null){let Ct=W.texture.format;q=Ct===nl||Ct===el||Ct===tl}if(q){let Ct=W.texture.type,Ft=Ct===pi||Ct===us||Ct===_r||Ct===$s||Ct===Qc||Ct===jc,te=ce.getClearColor(),ie=ce.getClearAlpha(),ge=te.r,Pe=te.g,re=te.b;Ft?(f[0]=ge,f[1]=Pe,f[2]=re,f[3]=ie,O.clearBufferuiv(O.COLOR,0,f)):(_[0]=ge,_[1]=Pe,_[2]=re,_[3]=ie,O.clearBufferiv(O.COLOR,0,_))}else st|=O.COLOR_BUFFER_BIT}Y&&(st|=O.DEPTH_BUFFER_BIT),it&&(st|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),ot.dispose(),he.dispose(),Yt.dispose(),T.dispose(),Q.dispose(),dt.dispose(),Je.dispose(),X.dispose(),Zt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ss),ct.removeEventListener("sessionend",sr),Ei.stop()};function _t(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;let C=ve.autoReset,Y=Bt.enabled,it=Bt.autoUpdate,st=Bt.needsUpdate,q=Bt.type;zt(),ve.autoReset=C,Bt.enabled=Y,Bt.autoUpdate=it,Bt.needsUpdate=st,Bt.type=q}function Wt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function we(C){let Y=C.target;Y.removeEventListener("dispose",we),un(Y)}function un(C){vn(C),Yt.remove(C)}function vn(C){let Y=Yt.get(C).programs;Y!==void 0&&(Y.forEach(function(it){Zt.releaseProgram(it)}),C.isShaderMaterial&&Zt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,it,st,q,Ct){Y===null&&(Y=pe);let Ft=q.isMesh&&q.matrixWorld.determinant()<0,te=wn(C,Y,it,st,q);Ut.setMaterial(st,Ft);let ie=it.index,ge=1;if(st.wireframe===!0){if(ie=Mt.getWireframeAttribute(it),ie===void 0)return;ge=2}let Pe=it.drawRange,re=it.attributes.position,Xe=Pe.start*ge,Ze=(Pe.start+Pe.count)*ge;Ct!==null&&(Xe=Math.max(Xe,Ct.start*ge),Ze=Math.min(Ze,(Ct.start+Ct.count)*ge)),ie!==null?(Xe=Math.max(Xe,0),Ze=Math.min(Ze,ie.count)):re!=null&&(Xe=Math.max(Xe,0),Ze=Math.min(Ze,re.count));let Ee=Ze-Xe;if(Ee<0||Ee===1/0)return;Je.setup(q,st,te,it,ie);let He,Ue=Gt;if(ie!==null&&(He=ht.get(ie),Ue=Le,Ue.setIndex(He)),q.isMesh)st.wireframe===!0?(Ut.setLineWidth(st.wireframeLinewidth*It()),Ue.setMode(O.LINES)):Ue.setMode(O.TRIANGLES);else if(q.isLine){let ee=st.linewidth;ee===void 0&&(ee=1),Ut.setLineWidth(ee*It()),q.isLineSegments?Ue.setMode(O.LINES):q.isLineLoop?Ue.setMode(O.LINE_LOOP):Ue.setMode(O.LINE_STRIP)}else q.isPoints?Ue.setMode(O.POINTS):q.isSprite&&Ue.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ue.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))Ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ee=q._multiDrawStarts,en=q._multiDrawCounts,Jt=q._multiDrawCount,zn=ie?ht.get(ie).bytesPerElement:1,kn=Yt.get(st).currentProgram.getUniforms();for(let En=0;En<Jt;En++)kn.setValue(O,"_gl_DrawID",En),Ue.render(ee[En]/zn,en[En])}else if(q.isInstancedMesh)Ue.renderInstances(Xe,Ee,q.count);else if(it.isInstancedBufferGeometry){let ee=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,en=Math.min(it.instanceCount,ee);Ue.renderInstances(Xe,Ee,en)}else Ue.render(Xe,Ee)};function qe(C,Y,it){C.transparent===!0&&C.side===Rn&&C.forceSinglePass===!1?(C.side=Bn,C.needsUpdate=!0,me(C,Y,it),C.side=Zi,C.needsUpdate=!0,me(C,Y,it),C.side=Rn):me(C,Y,it)}this.compile=function(C,Y,it=null){it===null&&(it=C),p=he.get(it),p.init(Y),R.push(p),it.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),C!==it&&C.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let st=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Ft=0;Ft<Ct.length;Ft++){let te=Ct[Ft];qe(te,it,q),st.add(te)}else qe(Ct,it,q),st.add(Ct)}),R.pop(),p=null,st},this.compileAsync=function(C,Y,it=null){let st=this.compile(C,Y,it);return new Promise(q=>{function Ct(){if(st.forEach(function(Ft){Yt.get(Ft).currentProgram.isReady()&&st.delete(Ft)}),st.size===0){q(C);return}setTimeout(Ct,10)}Et.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Sn=null;function Jn(C){Sn&&Sn(C)}function Ss(){Ei.stop()}function sr(){Ei.start()}let Ei=new Vh;Ei.setAnimationLoop(Jn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(C){Sn=C,ct.setAnimationLoop(C),C===null?Ei.stop():Ei.start()},ct.addEventListener("sessionstart",Ss),ct.addEventListener("sessionend",sr),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Y),Y=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Y,W),p=he.get(C,R.length),p.init(Y),R.push(p),ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),gt.setFromProjectionMatrix(ae),se=this.localClippingEnabled,wt=bt.init(this.clippingPlanes,se),x=ot.get(C,U.length),x.init(),U.push(x),ct.enabled===!0&&ct.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&ws(Ct,Y,-1/0,A.sortObjects)}ws(C,Y,0,A.sortObjects),x.finish(),A.sortObjects===!0&&x.sort(Rt,Lt),yt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,yt&&ce.addToRenderList(x,C),this.info.render.frame++,wt===!0&&bt.beginShadows();let it=p.state.shadowsArray;Bt.render(it,C,Y),wt===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=x.opaque,q=x.transmissive;if(p.setupLights(),Y.isArrayCamera){let Ct=Y.cameras;if(q.length>0)for(let Ft=0,te=Ct.length;Ft<te;Ft++){let ie=Ct[Ft];Rr(st,q,C,ie)}yt&&ce.render(C);for(let Ft=0,te=Ct.length;Ft<te;Ft++){let ie=Ct[Ft];Cr(x,C,ie,ie.viewport)}}else q.length>0&&Rr(st,q,C,Y),yt&&ce.render(C),Cr(x,C,Y);W!==null&&(P.updateMultisampleRenderTarget(W),P.updateRenderTargetMipmap(W)),C.isScene===!0&&C.onAfterRender(A,C,Y),Je.resetDefaultState(),w=-1,S=null,R.pop(),R.length>0?(p=R[R.length-1],wt===!0&&bt.setGlobalState(A.clippingPlanes,p.state.camera)):p=null,U.pop(),U.length>0?x=U[U.length-1]:x=null};function ws(C,Y,it,st){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||gt.intersectsSprite(C)){st&&fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ae);let Ft=dt.update(C),te=C.material;te.visible&&x.push(C,Ft,te,it,fe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||gt.intersectsObject(C))){let Ft=dt.update(C),te=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),fe.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),fe.copy(Ft.boundingSphere.center)),fe.applyMatrix4(C.matrixWorld).applyMatrix4(ae)),Array.isArray(te)){let ie=Ft.groups;for(let ge=0,Pe=ie.length;ge<Pe;ge++){let re=ie[ge],Xe=te[re.materialIndex];Xe&&Xe.visible&&x.push(C,Ft,Xe,it,fe.z,re)}}else te.visible&&x.push(C,Ft,te,it,fe.z,null)}}let Ct=C.children;for(let Ft=0,te=Ct.length;Ft<te;Ft++)ws(Ct[Ft],Y,it,st)}function Cr(C,Y,it,st){let q=C.opaque,Ct=C.transmissive,Ft=C.transparent;p.setupLightsView(it),wt===!0&&bt.setGlobalState(A.clippingPlanes,it),st&&Ut.viewport(D.copy(st)),q.length>0&&Ke(q,Y,it),Ct.length>0&&Ke(Ct,Y,it),Ft.length>0&&Ke(Ft,Y,it),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Rr(C,Y,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new mi(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Ms:pi,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let Ct=p.state.transmissionRenderTarget[st.id],Ft=st.viewport||D;Ct.setSize(Ft.z,Ft.w);let te=A.getRenderTarget();A.setRenderTarget(Ct),A.getClearColor(nt),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),yt&&ce.render(it);let ie=A.toneMapping;A.toneMapping=Yi;let ge=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),wt===!0&&bt.setGlobalState(A.clippingPlanes,st),Ke(C,it,st),P.updateMultisampleRenderTarget(Ct),P.updateRenderTargetMipmap(Ct),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let re=0,Xe=Y.length;re<Xe;re++){let Ze=Y[re],Ee=Ze.object,He=Ze.geometry,Ue=Ze.material,ee=Ze.group;if(Ue.side===Rn&&Ee.layers.test(st.layers)){let en=Ue.side;Ue.side=Bn,Ue.needsUpdate=!0,le(Ee,it,st,He,Ue,ee),Ue.side=en,Ue.needsUpdate=!0,Pe=!0}}Pe===!0&&(P.updateMultisampleRenderTarget(Ct),P.updateRenderTargetMipmap(Ct))}A.setRenderTarget(te),A.setClearColor(nt,ut),ge!==void 0&&(st.viewport=ge),A.toneMapping=ie}function Ke(C,Y,it){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Ct=C.length;q<Ct;q++){let Ft=C[q],te=Ft.object,ie=Ft.geometry,ge=st===null?Ft.material:st,Pe=Ft.group;te.layers.test(it.layers)&&le(te,Y,it,ie,ge,Pe)}}function le(C,Y,it,st,q,Ct){C.onBeforeRender(A,Y,it,st,q,Ct),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(A,Y,it,st,C,Ct),q.transparent===!0&&q.side===Rn&&q.forceSinglePass===!1?(q.side=Bn,q.needsUpdate=!0,A.renderBufferDirect(it,Y,st,q,C,Ct),q.side=Zi,q.needsUpdate=!0,A.renderBufferDirect(it,Y,st,q,C,Ct),q.side=Rn):A.renderBufferDirect(it,Y,st,q,C,Ct),C.onAfterRender(A,Y,it,st,q,Ct)}function me(C,Y,it){Y.isScene!==!0&&(Y=pe);let st=Yt.get(C),q=p.state.lights,Ct=p.state.shadowsArray,Ft=q.state.version,te=Zt.getParameters(C,q.state,Ct,Y,it),ie=Zt.getProgramCacheKey(te),ge=st.programs;st.environment=C.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(C.isMeshStandardMaterial?Q:T).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,ge===void 0&&(C.addEventListener("dispose",we),ge=new Map,st.programs=ge);let Pe=ge.get(ie);if(Pe!==void 0){if(st.currentProgram===Pe&&st.lightsStateVersion===Ft)return ze(C,te),Pe}else te.uniforms=Zt.getUniforms(C),C.onBeforeCompile(te,A),Pe=Zt.acquireProgram(te,ie),ge.set(ie,Pe),st.uniforms=te.uniforms;let re=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(re.clippingPlanes=bt.uniform),ze(C,te),st.needsLights=Pr(C),st.lightsStateVersion=Ft,st.needsLights&&(re.ambientLightColor.value=q.state.ambient,re.lightProbe.value=q.state.probe,re.directionalLights.value=q.state.directional,re.directionalLightShadows.value=q.state.directionalShadow,re.spotLights.value=q.state.spot,re.spotLightShadows.value=q.state.spotShadow,re.rectAreaLights.value=q.state.rectArea,re.ltc_1.value=q.state.rectAreaLTC1,re.ltc_2.value=q.state.rectAreaLTC2,re.pointLights.value=q.state.point,re.pointLightShadows.value=q.state.pointShadow,re.hemisphereLights.value=q.state.hemi,re.directionalShadowMap.value=q.state.directionalShadowMap,re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,re.spotShadowMap.value=q.state.spotShadowMap,re.spotLightMatrix.value=q.state.spotLightMatrix,re.spotLightMap.value=q.state.spotLightMap,re.pointShadowMap.value=q.state.pointShadowMap,re.pointShadowMatrix.value=q.state.pointShadowMatrix),st.currentProgram=Pe,st.uniformsList=null,Pe}function rr(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Xs.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function ze(C,Y){let it=Yt.get(C);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function wn(C,Y,it,st,q){Y.isScene!==!0&&(Y=pe),P.resetTextureUnits();let Ct=Y.fog,Ft=st.isMeshStandardMaterial?Y.environment:null,te=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tr,ie=(st.isMeshStandardMaterial?Q:T).get(st.envMap||Ft),ge=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Pe=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),re=!!it.morphAttributes.position,Xe=!!it.morphAttributes.normal,Ze=!!it.morphAttributes.color,Ee=Yi;st.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let He=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ue=He!==void 0?He.length:0,ee=Yt.get(st),en=p.state.lights;if(wt===!0&&(se===!0||C!==S)){let Tn=C===S&&st.id===w;bt.setState(st,C,Tn)}let Jt=!1;st.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==en.state.version||ee.outputColorSpace!==te||q.isBatchedMesh&&ee.batching===!1||!q.isBatchedMesh&&ee.batching===!0||q.isBatchedMesh&&ee.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ee.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ee.instancing===!1||!q.isInstancedMesh&&ee.instancing===!0||q.isSkinnedMesh&&ee.skinning===!1||!q.isSkinnedMesh&&ee.skinning===!0||q.isInstancedMesh&&ee.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ee.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ee.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ee.instancingMorph===!1&&q.morphTexture!==null||ee.envMap!==ie||st.fog===!0&&ee.fog!==Ct||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==bt.numPlanes||ee.numIntersection!==bt.numIntersection)||ee.vertexAlphas!==ge||ee.vertexTangents!==Pe||ee.morphTargets!==re||ee.morphNormals!==Xe||ee.morphColors!==Ze||ee.toneMapping!==Ee||ee.morphTargetsCount!==Ue)&&(Jt=!0):(Jt=!0,ee.__version=st.version);let zn=ee.currentProgram;Jt===!0&&(zn=me(st,Y,q));let kn=!1,En=!1,$e=!1,je=zn.getUniforms(),yn=ee.uniforms;if(Ut.useProgram(zn.program)&&(kn=!0,En=!0,$e=!0),st.id!==w&&(w=st.id,En=!0),kn||S!==C){Ut.buffers.depth.getReversed()?(Dt.copy(C.projectionMatrix),ku(Dt),Vu(Dt),je.setValue(O,"projectionMatrix",Dt)):je.setValue(O,"projectionMatrix",C.projectionMatrix),je.setValue(O,"viewMatrix",C.matrixWorldInverse);let ni=je.map.cameraPosition;ni!==void 0&&ni.setValue(O,Ae.setFromMatrixPosition(C.matrixWorld)),$t.logarithmicDepthBuffer&&je.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&je.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,En=!0,$e=!0)}if(q.isSkinnedMesh){je.setOptional(O,q,"bindMatrix"),je.setOptional(O,q,"bindMatrixInverse");let Tn=q.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),je.setValue(O,"boneTexture",Tn.boneTexture,P))}q.isBatchedMesh&&(je.setOptional(O,q,"batchingTexture"),je.setValue(O,"batchingTexture",q._matricesTexture,P),je.setOptional(O,q,"batchingIdTexture"),je.setValue(O,"batchingIdTexture",q._indirectTexture,P),je.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&je.setValue(O,"batchingColorTexture",q._colorsTexture,P));let Wn=it.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ue.update(q,it,zn),(En||ee.receiveShadow!==q.receiveShadow)&&(ee.receiveShadow=q.receiveShadow,je.setValue(O,"receiveShadow",q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(yn.envMap.value=ie,yn.flipEnvMap.value=ie.isCubeTexture&&ie.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Y.environment!==null&&(yn.envMapIntensity.value=Y.environmentIntensity),En&&(je.setValue(O,"toneMappingExposure",A.toneMappingExposure),ee.needsLights&&Ir(yn,$e),Ct&&st.fog===!0&&kt.refreshFogUniforms(yn,Ct),kt.refreshMaterialUniforms(yn,st,at,mt,p.state.transmissionRenderTarget[C.id]),Xs.upload(O,rr(ee),yn,P)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Xs.upload(O,rr(ee),yn,P),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&je.setValue(O,"center",q.center),je.setValue(O,"modelViewMatrix",q.modelViewMatrix),je.setValue(O,"normalMatrix",q.normalMatrix),je.setValue(O,"modelMatrix",q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Tn=st.uniformsGroups;for(let ni=0,ci=Tn.length;ni<ci;ni++){let Es=Tn[ni];X.update(Es,zn),X.bind(Es,zn)}}return zn}function Ir(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Pr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,Y,it){Yt.get(C.texture).__webglTexture=Y,Yt.get(C.depthTexture).__webglTexture=it;let st=Yt.get(C);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){let it=Yt.get(C);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,it=0){W=C,B=Y,k=it;let st=!0,q=null,Ct=!1,Ft=!1;if(C){let ie=Yt.get(C);if(ie.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(O.FRAMEBUFFER,null),st=!1;else if(ie.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(ie.__hasExternalTextures)P.rebindTextures(C,Yt.get(C.texture).__webglTexture,Yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let re=C.depthTexture;if(ie.__boundDepthTexture!==re){if(re!==null&&Yt.has(re)&&(C.width!==re.image.width||C.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let ge=C.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(Ft=!0);let Pe=Yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pe[Y])?q=Pe[Y][it]:q=Pe[Y],Ct=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?q=Yt.get(C).__webglMultisampledFramebuffer:Array.isArray(Pe)?q=Pe[it]:q=Pe,D.copy(C.viewport),j.copy(C.scissor),K=C.scissorTest}else D.copy(xt).multiplyScalar(at).floor(),j.copy(Se).multiplyScalar(at).floor(),K=Ge;if(Ut.bindFramebuffer(O.FRAMEBUFFER,q)&&st&&Ut.drawBuffers(C,q),Ut.viewport(D),Ut.scissor(j),Ut.setScissorTest(K),Ct){let ie=Yt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ie.__webglTexture,it)}else if(Ft){let ie=Yt.get(C.texture),ge=Y||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.__webglTexture,it||0,ge)}w=-1},this.readRenderTargetPixels=function(C,Y,it,st,q,Ct,Ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(te=te[Ft]),te){Ut.bindFramebuffer(O.FRAMEBUFFER,te);try{let ie=C.texture,ge=ie.format,Pe=ie.type;if(!$t.textureFormatReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-st&&it>=0&&it<=C.height-q&&O.readPixels(Y,it,st,q,De.convert(ge),De.convert(Pe),Ct)}finally{let ie=W!==null?Yt.get(W).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(C,Y,it,st,q,Ct,Ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(te=te[Ft]),te){let ie=C.texture,ge=ie.format,Pe=ie.type;if(!$t.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-st&&it>=0&&it<=C.height-q){Ut.bindFramebuffer(O.FRAMEBUFFER,te);let re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.bufferData(O.PIXEL_PACK_BUFFER,Ct.byteLength,O.STREAM_READ),O.readPixels(Y,it,st,q,De.convert(ge),De.convert(Pe),0);let Xe=W!==null?Yt.get(W).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,Xe);let Ze=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zu(O,Ze,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ct),O.deleteBuffer(re),O.deleteSync(Ze),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,it=0){C.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);let st=Math.pow(2,-it),q=Math.floor(C.image.width*st),Ct=Math.floor(C.image.height*st),Ft=Y!==null?Y.x:0,te=Y!==null?Y.y:0;P.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,it,0,0,Ft,te,q,Ct),Ut.unbindTexture()},this.copyTextureToTexture=function(C,Y,it=null,st=null,q=0){C.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,C=arguments[1],Y=arguments[2],q=arguments[3]||0,it=null);let Ct,Ft,te,ie,ge,Pe,re,Xe,Ze,Ee=C.isCompressedTexture?C.mipmaps[q]:C.image;it!==null?(Ct=it.max.x-it.min.x,Ft=it.max.y-it.min.y,te=it.isBox3?it.max.z-it.min.z:1,ie=it.min.x,ge=it.min.y,Pe=it.isBox3?it.min.z:0):(Ct=Ee.width,Ft=Ee.height,te=Ee.depth||1,ie=0,ge=0,Pe=0),st!==null?(re=st.x,Xe=st.y,Ze=st.z):(re=0,Xe=0,Ze=0);let He=De.convert(Y.format),Ue=De.convert(Y.type),ee;Y.isData3DTexture?(P.setTexture3D(Y,0),ee=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(P.setTexture2DArray(Y,0),ee=O.TEXTURE_2D_ARRAY):(P.setTexture2D(Y,0),ee=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let en=O.getParameter(O.UNPACK_ROW_LENGTH),Jt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),zn=O.getParameter(O.UNPACK_SKIP_PIXELS),kn=O.getParameter(O.UNPACK_SKIP_ROWS),En=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ee.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ee.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ie),O.pixelStorei(O.UNPACK_SKIP_ROWS,ge),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Pe);let $e=C.isDataArrayTexture||C.isData3DTexture,je=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let yn=Yt.get(C),Wn=Yt.get(Y),Tn=Yt.get(yn.__renderTarget),ni=Yt.get(Wn.__renderTarget);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ci=0;ci<te;ci++)$e&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(C).__webglTexture,q,Pe+ci),C.isDepthTexture?(je&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(Y).__webglTexture,q,Ze+ci),O.blitFramebuffer(ie,ge,Ct,Ft,re,Xe,Ct,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST)):je?O.copyTexSubImage3D(ee,q,re,Xe,Ze+ci,ie,ge,Ct,Ft):O.copyTexSubImage2D(ee,q,re,Xe,Ze+ci,ie,ge,Ct,Ft);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else je?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(ee,q,re,Xe,Ze,Ct,Ft,te,He,Ue,Ee.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(ee,q,re,Xe,Ze,Ct,Ft,te,He,Ee.data):O.texSubImage3D(ee,q,re,Xe,Ze,Ct,Ft,te,He,Ue,Ee):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,q,re,Xe,Ct,Ft,He,Ue,Ee.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,q,re,Xe,Ee.width,Ee.height,He,Ee.data):O.texSubImage2D(O.TEXTURE_2D,q,re,Xe,Ct,Ft,He,Ue,Ee);O.pixelStorei(O.UNPACK_ROW_LENGTH,en),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Jt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zn),O.pixelStorei(O.UNPACK_SKIP_ROWS,kn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,En),q===0&&Y.generateMipmaps&&O.generateMipmap(ee),Ut.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,it=null,st=null,q=0){return C.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,C=arguments[2],Y=arguments[3],q=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,it,st,q)},this.initRenderTarget=function(C){Yt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){B=0,k=0,W=null,Ut.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}};var ps=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Eo=class extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let c=0,h=r-1,u;for(;c<=h;)if(s=Math.floor(c+(h-c)/2),u=n[s]-o,u<0)c=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let a=n[s],g=n[s+1]-a,d=(o-a)/g;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),h=e||(o.isVector2?new Nt:new H);return h.copy(c).sub(o).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],c=new H,h=new on;for(let d=0;d<=t;d++){let f=d/t;s[d]=this.getTangentAt(f,new H)}r[0]=new H,o[0]=new H;let u=Number.MAX_VALUE,a=Math.abs(s[0].x),m=Math.abs(s[0].y),g=Math.abs(s[0].z);a<=u&&(u=a,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),g<=u&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),c.crossVectors(s[d-1],s[d]),c.length()>Number.EPSILON){c.normalize();let f=Math.acos(Cn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(c,f))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Cn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(h.makeRotationAxis(s[f],d*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,c=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=h}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let a=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=h-this.aX,d=u-this.aY;h=g*a-d*m+this.aX,u=g*m+d*a+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends Mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sl(){let i=0,t=0,e=0,n=0;function s(r,o,c,h){i=r,t=c,e=-3*r+3*o-2*c-h,n=2*r-2*o+c+h}return{initCatmullRom:function(r,o,c,h,u){s(o,c,u*(c-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,c,h,u,a,m){let g=(o-r)/u-(c-r)/(u+a)+(c-o)/a,d=(c-o)/a-(h-o)/(a+m)+(h-c)/m;g*=a,d*=a,s(o,c,g,d)},calc:function(r){let o=r*r,c=o*r;return i+t*r+e*o+n*c}}}var eo=new H,ba=new sl,Sa=new sl,wa=new sl,ms=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1);let u,a;this.closed||c>0?u=s[(c-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),u=eo);let m=s[c%r],g=s[(c+1)%r];if(this.closed||c+2<r?a=s[(c+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),a=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(u.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(g),d),x=Math.pow(g.distanceToSquared(a),d);_<1e-4&&(_=1),f<1e-4&&(f=_),x<1e-4&&(x=_),ba.initNonuniformCatmullRom(u.x,m.x,g.x,a.x,f,_,x),Sa.initNonuniformCatmullRom(u.y,m.y,g.y,a.y,f,_,x),wa.initNonuniformCatmullRom(u.z,m.z,g.z,a.z,f,_,x)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(u.x,m.x,g.x,a.x,this.tension),Sa.initCatmullRom(u.y,m.y,g.y,a.y,this.tension),wa.initCatmullRom(u.z,m.z,g.z,a.z,this.tension));return n.set(ba.calc(h),Sa.calc(h),wa.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,c=i*i,h=i*c;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*c+r*i+e}function Fm(i,t){let e=1-i;return e*e*t}function Om(i,t){return 2*(1-i)*i*t}function Bm(i,t){return i*i*t}function mr(i,t,e,n){return Fm(i,t)+Om(i,e)+Bm(i,n)}function zm(i,t){let e=1-i;return e*e*e*t}function km(i,t){let e=1-i;return 3*e*e*i*t}function Vm(i,t){return 3*(1-i)*i*i*t}function Hm(i,t){return i*i*i*t}function gr(i,t,e,n,s){return zm(i,t)+km(i,e)+Vm(i,n)+Hm(i,s)}var To=class extends ri{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(gr(t,s.x,r.x,o.x,c.x),gr(t,s.y,r.y,o.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends ri{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(gr(t,s.x,r.x,o.x,c.x),gr(t,s.y,r.y,o.y,c.y),gr(t,s.z,r.z,o.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends ri{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends ri{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends ri{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends ri{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),c=r-o,h=s[o===0?o:o-1],u=s[o],a=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(gh(c,h.x,u.x,a.x,m.x),gh(c,h.y,u.y,a.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},Po=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:ms,CubicBezierCurve:To,CubicBezierCurve3:Lc,EllipseCurve:Mr,LineCurve:Ao,LineCurve3:Dc,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Ro,SplineCurve:Io}),Uc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,c=this.curves[r],h=c.getLength(),u=h===0?0:1-o/h;return c.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],c=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,h=o.getPoints(c);for(let u=0;u<h.length;u++){let a=h[u];n&&n.equals(a)||(e.push(a),n=a)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Po[s.type]().fromJSON(s))}return this}},Lo=class extends Uc{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ao(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Co(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let c=new To(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,e+h,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,c,h){let u=this.currentPoint.x,a=this.currentPoint.y;return this.absellipse(t+u,e+a,n,s,r,o,c,h),this}absellipse(t,e,n,s,r,o,c,h){let u=new Mr(t,e,n,s,r,o,c,h);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let a=u.getPoint(1);return this.currentPoint.copy(a),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class i extends Ln{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Cn(s,0,Math.PI*2);let r=[],o=[],c=[],h=[],u=[],a=1/e,m=new H,g=new Nt,d=new H,f=new H,_=new H,x=0,p=0;for(let U=0;U<=t.length-1;U++)switch(U){case 0:x=t[U+1].x-t[U].x,p=t[U+1].y-t[U].y,d.x=p*1,d.y=-x,d.z=p*0,_.copy(d),d.normalize(),h.push(d.x,d.y,d.z);break;case t.length-1:h.push(_.x,_.y,_.z);break;default:x=t[U+1].x-t[U].x,p=t[U+1].y-t[U].y,d.x=p*1,d.y=-x,d.z=p*0,f.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),h.push(d.x,d.y,d.z),_.copy(f)}for(let U=0;U<=e;U++){let R=n+U*a*s,A=Math.sin(R),$=Math.cos(R);for(let B=0;B<=t.length-1;B++){m.x=t[B].x*A,m.y=t[B].y,m.z=t[B].x*$,o.push(m.x,m.y,m.z),g.x=U/e,g.y=B/(t.length-1),c.push(g.x,g.y);let k=h[3*B+0]*A,W=h[3*B+1],w=h[3*B+0]*$;u.push(k,W,w)}}for(let U=0;U<e;U++)for(let R=0;R<t.length-1;R++){let A=R+U*t.length,$=A,B=A+t.length,k=A+t.length+1,W=A+1;r.push($,B,W),r.push(k,W,B)}this.setIndex(r),this.setAttribute("position",new an(o,3)),this.setAttribute("uv",new an(c,2)),this.setAttribute("normal",new an(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Si=class i extends Ln{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let a=[],m=[],g=[],d=[],f=0,_=[],x=n/2,p=0;U(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(a),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(g,3)),this.setAttribute("uv",new an(d,2));function U(){let A=new H,$=new H,B=0,k=(e-t)/n;for(let W=0;W<=r;W++){let w=[],S=W/r,D=S*(e-t)+t;for(let j=0;j<=s;j++){let K=j/s,nt=K*h+c,ut=Math.sin(nt),rt=Math.cos(nt);$.x=D*ut,$.y=-S*n+x,$.z=D*rt,m.push($.x,$.y,$.z),A.set(ut,k,rt).normalize(),g.push(A.x,A.y,A.z),d.push(K,1-S),w.push(f++)}_.push(w)}for(let W=0;W<s;W++)for(let w=0;w<r;w++){let S=_[w][W],D=_[w+1][W],j=_[w+1][W+1],K=_[w][W+1];(t>0||w!==0)&&(a.push(S,D,K),B+=3),(e>0||w!==r-1)&&(a.push(D,j,K),B+=3)}u.addGroup(p,B,0),p+=B}function R(A){let $=f,B=new Nt,k=new H,W=0,w=A===!0?t:e,S=A===!0?1:-1;for(let j=1;j<=s;j++)m.push(0,x*S,0),g.push(0,S,0),d.push(.5,.5),f++;let D=f;for(let j=0;j<=s;j++){let nt=j/s*h+c,ut=Math.cos(nt),rt=Math.sin(nt);k.x=w*rt,k.y=x*S,k.z=w*ut,m.push(k.x,k.y,k.z),g.push(0,S,0),B.x=ut*.5+.5,B.y=rt*.5*S+.5,d.push(B.x,B.y),f++}for(let j=0;j<s;j++){let K=$+j,nt=D+j;A===!0?a.push(nt,nt+1,K):a.push(nt+1,nt,K),W+=3}u.addGroup(p,W,A===!0?1:2),p+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class i extends Si{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,c=Math.PI*2){super(0,t,e,n,s,r,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class extends Lo{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Lo().fromJSON(s))}return this}},Gm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let c,h,u,a,m,g,d;if(n&&(r=Zm(i,t,r,e)),i.length>80*e){c=u=i[0],h=a=i[1];for(let f=e;f<s;f+=e)m=i[f],g=i[f+1],m<c&&(c=m),g<h&&(h=g),m>u&&(u=m),g>a&&(a=g);d=Math.max(u-c,a-h),d=d!==0?32767/d:0}return Sr(r,o,e,c,h,d,0),o}};function qh(i,t,e,n,s){let r,o;if(s===rg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=xh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=xh(r,i[r],i[r+1],o);return o&&ko(o,o.next)&&(Er(o),o=o.next),o}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ko(e,e.next)||fn(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&jm(i,n,s,r);let c=i,h,u;for(;i.prev!==i.next;){if(h=i.prev,u=i.next,r?Xm(i,n,s,r):Wm(i)){t.push(h.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Er(i),i=u.next,c=u.next;continue}if(i=u,i===c){o?o===1?(i=qm(gs(i),t,e),Sr(i,t,e,n,s,r,2)):o===2&&Ym(i,t,e,n,s,r):Sr(gs(i),t,e,n,s,r,1);break}}}function Wm(i){let t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,c=t.y,h=e.y,u=n.y,a=s<r?s<o?s:o:r<o?r:o,m=c<h?c<u?c:u:h<u?h:u,g=s>r?s>o?s:o:r>o?r:o,d=c>h?c>u?c:u:h>u?h:u,f=n.next;for(;f!==t;){if(f.x>=a&&f.x<=g&&f.y>=m&&f.y<=d&&Vs(s,c,r,h,o,u,f.x,f.y)&&fn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Xm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(fn(s,r,o)>=0)return!1;let c=s.x,h=r.x,u=o.x,a=s.y,m=r.y,g=o.y,d=c<h?c<u?c:u:h<u?h:u,f=a<m?a<g?a:g:m<g?m:g,_=c>h?c>u?c:u:h>u?h:u,x=a>m?a>g?a:g:m>g?m:g,p=Nc(d,f,t,e,n),U=Nc(_,x,t,e,n),R=i.prevZ,A=i.nextZ;for(;R&&R.z>=p&&A&&A.z<=U;){if(R.x>=d&&R.x<=_&&R.y>=f&&R.y<=x&&R!==s&&R!==o&&Vs(c,a,h,m,u,g,R.x,R.y)&&fn(R.prev,R,R.next)>=0||(R=R.prevZ,A.x>=d&&A.x<=_&&A.y>=f&&A.y<=x&&A!==s&&A!==o&&Vs(c,a,h,m,u,g,A.x,A.y)&&fn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;R&&R.z>=p;){if(R.x>=d&&R.x<=_&&R.y>=f&&R.y<=x&&R!==s&&R!==o&&Vs(c,a,h,m,u,g,R.x,R.y)&&fn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;A&&A.z<=U;){if(A.x>=d&&A.x<=_&&A.y>=f&&A.y<=x&&A!==s&&A!==o&&Vs(c,a,h,m,u,g,A.x,A.y)&&fn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function qm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ko(s,r)&&Yh(s,n,n.next,r)&&wr(s,r)&&wr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Er(n),Er(n.next),n=i=r),n=n.next}while(n!==i);return gs(n)}function Ym(i,t,e,n,s,r){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&ng(o,c)){let h=Zh(o,c);o=gs(o,o.next),h=gs(h,h.next),Sr(o,t,e,n,s,r,0),Sr(h,t,e,n,s,r,0);return}c=c.next}o=o.next}while(o!==i)}function Zm(i,t,e,n){let s=[],r,o,c,h,u;for(r=0,o=t.length;r<o;r++)c=t[r]*n,h=r<o-1?t[r+1]*n:i.length,u=qh(i,c,h,n,!1),u===u.next&&(u.steiner=!0),s.push(eg(u));for(s.sort($m),r=0;r<s.length;r++)e=Jm(s[r],e);return e}function $m(i,t){return i.x-t.x}function Jm(i,t){let e=Km(i,t);if(!e)return t;let n=Zh(e,i);return gs(n,n.next),gs(e,e.next)}function Km(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let g=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=r&&g>n&&(n=g,s=e.x<e.next.x?e:e.next,g===r))return s}e=e.next}while(e!==t);if(!s)return null;let c=s,h=s.x,u=s.y,a=1/0,m;e=s;do r>=e.x&&e.x>=h&&r!==e.x&&Vs(o<u?r:n,o,h,u,o<u?n:r,o,e.x,e.y)&&(m=Math.abs(o-e.y)/(r-e.x),wr(e,i)&&(m<a||m===a&&(e.x>s.x||e.x===s.x&&Qm(s,e)))&&(s=e,a=m)),e=e.next;while(e!==c);return s}function Qm(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function jm(i,t,e,n){let s=i;do s.z===0&&(s.z=Nc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(i){let t,e,n,s,r,o,c,h,u=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,c=0,t=0;t<u&&(c++,n=n.nextZ,!!n);t++);for(h=u;c>0||h>0&&n;)c!==0&&(h===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,c--):(s=n,n=n.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,u*=2}while(o>1);return i}function Nc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vs(i,t,e,n,s,r,o,c){return(s-o)*(t-c)>=(i-o)*(r-c)&&(i-o)*(n-c)>=(e-o)*(t-c)&&(e-o)*(r-c)>=(s-o)*(n-c)}function ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ig(i,t)&&(wr(i,t)&&wr(t,i)&&sg(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||ko(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ko(i,t){return i.x===t.x&&i.y===t.y}function Yh(i,t,e,n){let s=io(fn(i,t,e)),r=io(fn(i,t,n)),o=io(fn(e,n,i)),c=io(fn(e,n,t));return!!(s!==r&&o!==c||s===0&&no(i,e,t)||r===0&&no(i,n,t)||o===0&&no(e,i,n)||c===0&&no(e,t,n))}function no(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function io(i){return i>0?1:i<0?-1:0}function ig(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function sg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zh(i,t){let e=new Fc(i.i,i.x,i.y),n=new Fc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xh(i,t,e,n){let s=new Fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_h(t),vh(n,t);let o=t.length;e.forEach(_h);for(let h=0;h<e.length;h++)s.push(o),o+=e[h].length,vh(n,e[h]);let c=Gm.triangulate(n,s);for(let h=0;h<c.length;h+=3)r.push(c.slice(h,h+3));return r}};function _h(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var oi=class i extends Ln{constructor(t=new ei([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];o(u)}this.setAttribute("position",new an(s,3)),this.setAttribute("uv",new an(r,2)),this.computeVertexNormals();function o(c){let h=[],u=e.curveSegments!==void 0?e.curveSegments:12,a=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,U=e.UVGenerator!==void 0?e.UVGenerator:og,R,A=!1,$,B,k,W;p&&(R=p.getSpacedPoints(a),A=!0,g=!1,$=p.computeFrenetFrames(a,!1),B=new H,k=new H,W=new H),g||(x=0,d=0,f=0,_=0);let w=c.extractPoints(u),S=w.shape,D=w.holes;if(!xr.isClockWise(S)){S=S.reverse();for(let yt=0,It=D.length;yt<It;yt++){let O=D[yt];xr.isClockWise(O)&&(D[yt]=O.reverse())}}let K=xr.triangulateShape(S,D),nt=S;for(let yt=0,It=D.length;yt<It;yt++){let O=D[yt];S=S.concat(O)}function ut(yt,It,O){return It||console.error("THREE.ExtrudeGeometry: vec does not exist"),yt.clone().addScaledVector(It,O)}let rt=S.length,mt=K.length;function at(yt,It,O){let ne,Et,$t,Ut=yt.x-It.x,ve=yt.y-It.y,Yt=O.x-yt.x,P=O.y-yt.y,T=Ut*Ut+ve*ve,Q=Ut*P-ve*Yt;if(Math.abs(Q)>Number.EPSILON){let ht=Math.sqrt(T),Mt=Math.sqrt(Yt*Yt+P*P),dt=It.x-ve/ht,Zt=It.y+Ut/ht,kt=O.x-P/Mt,ot=O.y+Yt/Mt,he=((kt-dt)*P-(ot-Zt)*Yt)/(Ut*P-ve*Yt);ne=dt+Ut*he-yt.x,Et=Zt+ve*he-yt.y;let bt=ne*ne+Et*Et;if(bt<=2)return new Nt(ne,Et);$t=Math.sqrt(bt/2)}else{let ht=!1;Ut>Number.EPSILON?Yt>Number.EPSILON&&(ht=!0):Ut<-Number.EPSILON?Yt<-Number.EPSILON&&(ht=!0):Math.sign(ve)===Math.sign(P)&&(ht=!0),ht?(ne=-ve,Et=Ut,$t=Math.sqrt(T)):(ne=Ut,Et=ve,$t=Math.sqrt(T/2))}return new Nt(ne/$t,Et/$t)}let Rt=[];for(let yt=0,It=nt.length,O=It-1,ne=yt+1;yt<It;yt++,O++,ne++)O===It&&(O=0),ne===It&&(ne=0),Rt[yt]=at(nt[yt],nt[O],nt[ne]);let Lt=[],xt,Se=Rt.concat();for(let yt=0,It=D.length;yt<It;yt++){let O=D[yt];xt=[];for(let ne=0,Et=O.length,$t=Et-1,Ut=ne+1;ne<Et;ne++,$t++,Ut++)$t===Et&&($t=0),Ut===Et&&(Ut=0),xt[ne]=at(O[ne],O[$t],O[Ut]);Lt.push(xt),Se=Se.concat(xt)}for(let yt=0;yt<x;yt++){let It=yt/x,O=d*Math.cos(It*Math.PI/2),ne=f*Math.sin(It*Math.PI/2)+_;for(let Et=0,$t=nt.length;Et<$t;Et++){let Ut=ut(nt[Et],Rt[Et],ne);Dt(Ut.x,Ut.y,-O)}for(let Et=0,$t=D.length;Et<$t;Et++){let Ut=D[Et];xt=Lt[Et];for(let ve=0,Yt=Ut.length;ve<Yt;ve++){let P=ut(Ut[ve],xt[ve],ne);Dt(P.x,P.y,-O)}}}let Ge=f+_;for(let yt=0;yt<rt;yt++){let It=g?ut(S[yt],Se[yt],Ge):S[yt];A?(k.copy($.normals[0]).multiplyScalar(It.x),B.copy($.binormals[0]).multiplyScalar(It.y),W.copy(R[0]).add(k).add(B),Dt(W.x,W.y,W.z)):Dt(It.x,It.y,0)}for(let yt=1;yt<=a;yt++)for(let It=0;It<rt;It++){let O=g?ut(S[It],Se[It],Ge):S[It];A?(k.copy($.normals[yt]).multiplyScalar(O.x),B.copy($.binormals[yt]).multiplyScalar(O.y),W.copy(R[yt]).add(k).add(B),Dt(W.x,W.y,W.z)):Dt(O.x,O.y,m/a*yt)}for(let yt=x-1;yt>=0;yt--){let It=yt/x,O=d*Math.cos(It*Math.PI/2),ne=f*Math.sin(It*Math.PI/2)+_;for(let Et=0,$t=nt.length;Et<$t;Et++){let Ut=ut(nt[Et],Rt[Et],ne);Dt(Ut.x,Ut.y,m+O)}for(let Et=0,$t=D.length;Et<$t;Et++){let Ut=D[Et];xt=Lt[Et];for(let ve=0,Yt=Ut.length;ve<Yt;ve++){let P=ut(Ut[ve],xt[ve],ne);A?Dt(P.x,P.y+R[a-1].y,R[a-1].x+O):Dt(P.x,P.y,m+O)}}}gt(),wt();function gt(){let yt=s.length/3;if(g){let It=0,O=rt*It;for(let ne=0;ne<mt;ne++){let Et=K[ne];ae(Et[2]+O,Et[1]+O,Et[0]+O)}It=a+x*2,O=rt*It;for(let ne=0;ne<mt;ne++){let Et=K[ne];ae(Et[0]+O,Et[1]+O,Et[2]+O)}}else{for(let It=0;It<mt;It++){let O=K[It];ae(O[2],O[1],O[0])}for(let It=0;It<mt;It++){let O=K[It];ae(O[0]+rt*a,O[1]+rt*a,O[2]+rt*a)}}n.addGroup(yt,s.length/3-yt,0)}function wt(){let yt=s.length/3,It=0;se(nt,It),It+=nt.length;for(let O=0,ne=D.length;O<ne;O++){let Et=D[O];se(Et,It),It+=Et.length}n.addGroup(yt,s.length/3-yt,1)}function se(yt,It){let O=yt.length;for(;--O>=0;){let ne=O,Et=O-1;Et<0&&(Et=yt.length-1);for(let $t=0,Ut=a+x*2;$t<Ut;$t++){let ve=rt*$t,Yt=rt*($t+1),P=It+ne+ve,T=It+Et+ve,Q=It+Et+Yt,ht=It+ne+Yt;Ae(P,T,Q,ht)}}}function Dt(yt,It,O){h.push(yt),h.push(It),h.push(O)}function ae(yt,It,O){fe(yt),fe(It),fe(O);let ne=s.length/3,Et=U.generateTopUV(n,s,ne-3,ne-2,ne-1);pe(Et[0]),pe(Et[1]),pe(Et[2])}function Ae(yt,It,O,ne){fe(yt),fe(It),fe(ne),fe(It),fe(O),fe(ne);let Et=s.length/3,$t=U.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);pe($t[0]),pe($t[1]),pe($t[3]),pe($t[1]),pe($t[2]),pe($t[3])}function fe(yt){s.push(h[yt*3+0]),s.push(h[yt*3+1]),s.push(h[yt*3+2])}function pe(yt){r.push(yt.x),r.push(yt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ag(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let c=e[t.shapes[r]];n.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Po[s.type]().fromJSON(s)),new i(n,t.options)}},og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],c=t[n*3],h=t[n*3+1],u=t[s*3],a=t[s*3+1];return[new Nt(r,o),new Nt(c,h),new Nt(u,a)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],c=t[e*3+1],h=t[e*3+2],u=t[n*3],a=t[n*3+1],m=t[n*3+2],g=t[s*3],d=t[s*3+1],f=t[s*3+2],_=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(c-a)<Math.abs(o-u)?[new Nt(o,1-h),new Nt(u,1-m),new Nt(g,1-f),new Nt(_,1-p)]:[new Nt(c,1-h),new Nt(a,1-m),new Nt(d,1-f),new Nt(x,1-p)]}};function ag(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ki=class i extends Ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+c,Math.PI),u=0,a=[],m=new H,g=new H,d=[],f=[],_=[],x=[];for(let p=0;p<=n;p++){let U=[],R=p/n,A=0;p===0&&o===0?A=.5/e:p===n&&h===Math.PI&&(A=-.5/e);for(let $=0;$<=e;$++){let B=$/e;m.x=-t*Math.cos(s+B*r)*Math.sin(o+R*c),m.y=t*Math.cos(o+R*c),m.z=t*Math.sin(s+B*r)*Math.sin(o+R*c),f.push(m.x,m.y,m.z),g.copy(m).normalize(),_.push(g.x,g.y,g.z),x.push(B+A,1-R),U.push(u++)}a.push(U)}for(let p=0;p<n;p++)for(let U=0;U<e;U++){let R=a[p][U+1],A=a[p][U],$=a[p+1][U],B=a[p+1][U+1];(p!==0||o>0)&&d.push(R,A,B),(p!==n-1||h<Math.PI)&&d.push(A,$,B)}this.setIndex(d),this.setAttribute("position",new an(f,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends Ln{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],u=[],a=new H,m=new H,g=new H;for(let d=0;d<=n;d++)for(let f=0;f<=s;f++){let _=f/s*r,x=d/n*Math.PI*2;m.x=(t+e*Math.cos(x))*Math.cos(_),m.y=(t+e*Math.cos(x))*Math.sin(_),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),a.x=t*Math.cos(_),a.y=t*Math.sin(_),g.subVectors(m,a).normalize(),h.push(g.x,g.y,g.z),u.push(f/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=s;f++){let _=(s+1)*d+f-1,x=(s+1)*(d-1)+f-1,p=(s+1)*(d-1)+f,U=(s+1)*d+f;o.push(_,x,U),o.push(x,p,U)}this.setIndex(o),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Do=class i extends Ln{constructor(t=new Ro(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new H,h=new H,u=new Nt,a=new H,m=[],g=[],d=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(g,3)),this.setAttribute("uv",new an(d,2));function _(){for(let R=0;R<e;R++)x(R);x(r===!1?e:0),U(),p()}function x(R){a=t.getPointAt(R/e,a);let A=o.normals[R],$=o.binormals[R];for(let B=0;B<=s;B++){let k=B/s*Math.PI*2,W=Math.sin(k),w=-Math.cos(k);h.x=w*A.x+W*$.x,h.y=w*A.y+W*$.y,h.z=w*A.z+W*$.z,h.normalize(),g.push(h.x,h.y,h.z),c.x=a.x+n*h.x,c.y=a.y+n*h.y,c.z=a.z+n*h.z,m.push(c.x,c.y,c.z)}}function p(){for(let R=1;R<=e;R++)for(let A=1;A<=s;A++){let $=(s+1)*(R-1)+(A-1),B=(s+1)*R+(A-1),k=(s+1)*R+A,W=(s+1)*(R-1)+A;f.push($,B,W),f.push(B,k,W)}}function U(){for(let R=0;R<=e;R++)for(let A=0;A<=s;A++)u.x=R/e,u.y=A/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var hn=class extends fs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xs=class extends hn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function so(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],h=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Ml:r=t,c=2*e-n;break;case bl:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ml:o=t,h=2*n-e;break;case bl:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let u=(n-e)*.5,a=this.valueSize;this._weightPrev=u/(e-c),this._weightNext=u/(h-n),this._offsetPrev=r*a,this._offsetNext=o*a}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,a=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,d=this._weightNext,f=(n-e)/(s-e),_=f*f,x=_*f,p=-g*x+2*g*_-g*f,U=(1+g)*x+(-1.5-2*g)*_+(-.5+g)*f+1,R=(-1-d)*x+(1.5+d)*_+.5*f,A=d*x-d*_;for(let $=0;$!==c;++$)r[$]=p*o[a+$]+U*o[u+$]+R*o[h+$]+A*o[m+$];return r}},Bc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,a=(n-e)/(s-e),m=1-a;for(let g=0;g!==c;++g)r[g]=o[u+g]*m+o[h+g]*a;return r}},zc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=so(e,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:so(t.times,Array),values:so(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case dc:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let h=n[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,o),t=!1;break}o=h}if(s!==void 0&&cg(s))for(let c=0,h=s.length;c!==h;++c){let u=s[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,o=1;for(let c=1;c<r;++c){let h=!1,u=t[c],a=t[c+1];if(u!==a&&(c!==1||u!==t[0]))if(s)h=!0;else{let m=c*n,g=m-n,d=m+n;for(let f=0;f!==n;++f){let _=e[m+f];if(_!==e[g+f]||_!==e[d+f]){h=!0;break}}}if(h){if(c!==o){t[o]=t[c];let m=c*n,g=o*n;for(let d=0;d!==n;++d)e[g+d]=e[m+d]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,h=o*n,u=0;u!==n;++u)e[h+u]=e[c+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=dc;var _s=class extends gi{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ho;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends gi{};kc.prototype.ValueTypeName="color";var Vc=class extends gi{};Vc.prototype.ValueTypeName="number";var Hc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(n-e)/(s-e),u=t*c;for(let a=u+c;u!==a;u+=4)Ji.slerpFlat(r,0,o,u-c,o,u,h);return r}},Uo=class extends gi{InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends gi{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ho;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends gi{};Gc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,o=0,c=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(a){c++,r===!1&&s.onStart!==void 0&&s.onStart(a,o,c),r=!0},this.itemEnd=function(a){o++,s.onProgress!==void 0&&s.onProgress(a,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(a){s.onError!==void 0&&s.onError(a)},this.resolveURL=function(a){return h?h(a):a},this.setURLModifier=function(a){return h=a,this},this.addHandler=function(a,m){return u.push(a,m),this},this.removeHandler=function(a){let m=u.indexOf(a);return m!==-1&&u.splice(m,2),this},this.getHandler=function(a){for(let m=0,g=u.length;m<g;m+=2){let d=u[m],f=u[m+1];if(d.global&&(d.lastIndex=0),d.test(a))return f}return null}}},lg=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends Gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ar=class extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ea=new on,yh=new H,Mh=new H,No=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(yh),Mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mh),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bh=new on,ur=new H,Ta=new H,qc=class extends No{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new rn(2,1,1,1),new rn(0,1,1,1),new rn(3,1,1,1),new rn(1,1,1,1),new rn(3,0,1,1),new rn(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),Ta.copy(n.position),Ta.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ta),n.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh)}},wi=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Yc=class extends No{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fo=class extends Ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rl="\\[\\]\\.:\\/",hg=new RegExp("["+rl+"]","g"),ol="[^"+rl+"]",ug="[^"+rl.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",ol),fg=/(WCOD+)?/.source.replace("WCOD",ug),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),gg=new RegExp("^"+dg+fg+pg+mg+"$"),xg=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let s=n||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(t){let e=gg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let h=n(c.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===u){u=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Zc;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Vo=class extends ps{constructor(){super();let t=new ti;t.deleteAttribute("uv");let e=new hn({side:Bn}),n=new hn,s=new wi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new At(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new At(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let c=new At(t,n);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new At(t,n);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new At(t,n);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let a=new At(t,n);a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),this.add(a);let m=new At(t,n);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let g=new At(t,ir(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let d=new At(t,ir(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let f=new At(t,ir(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let _=new At(t,ir(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let x=new At(t,ir(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let p=new At(t,ir(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ir(i){let t=new Zn;return t.color.setScalar(i),t}var Me=(i,t,e)=>i+(t-i)*e,ai=(i,t,e)=>Math.min(e,Math.max(t,i)),Fe=(i,t,e)=>{let n=ai((e-i)/(t-i),0,1);return n*n*(3-2*n)},Dn=Math.hypot,$h=(i,t,e,n,s,r)=>{let o=Dn(i/n,t/s,e/r),c=Dn(i/n/n,t/s/s,e/r/r);return c<1e-6?-Math.min(n,s,r):o*(o-1)/c},Jh=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Qi=(i,t=.12)=>{let e=i.map(n=>n[0]==="e"?{e:1,p:n.slice(1,7),k:n[7]??t}:{p:n.slice(1,9),k:n[9]??t});return(n,s,r)=>{let o=9;for(let c of e){let h=c.p,u;if(c.e)u=$h(n-h[0],s-h[1],r-h[2],h[3],h[4],h[5]);else{let a=h[4]-h[0],m=h[5]-h[1],g=h[6]-h[2],d=ai(((n-h[0])*a+(s-h[1])*m+(r-h[2])*g)/(a*a+m*m+g*g),0,1);u=Dn(n-h[0]-a*d,s-h[1]-m*d,r-h[2]-g*d)-Me(h[3],h[7],d)}o=o>8?u:Jh(o,u,c.k)}return o}};function bs(i,t,e){let n=[0,1,2].map(o=>Math.ceil((t[o+3]-t[o])/e)+1),s=new Float32Array(n[0]*n[1]*n[2]),r=0;for(let o=0;o<n[2];o++)for(let c=0;c<n[1];c++)for(let h=0;h<n[0];h++)s[r++]=i(t[0]+h*e,t[1]+c*e,t[2]+o*e);return{f:i,b:t,h:e,n,v:s}}function gn(i,t,e){let{f:n,b:s,h:r,n:o,v:c}=i,[h,u,a]=o,m=new Int32Array(c.length).fill(-1),g=[],d=[],f=(w,S,D)=>w+h*(S+u*D),_=[];for(let w=0;w<8;w++)_.push([w&1,w>>1&1,w>>2&1]);let x=[];for(let w=0;w<8;w++)for(let S of[1,2,4])w&S||x.push([w,w|S]);let p=new Float32Array(8);for(let w=0;w<a-1;w++)for(let S=0;S<u-1;S++)for(let D=0;D<h-1;D++){let j=0;for(let mt=0;mt<8;mt++)p[mt]=c[f(D+_[mt][0],S+_[mt][1],w+_[mt][2])]-t,p[mt]<0&&(j|=1<<mt);if(!j||j===255)continue;let K=0,nt=0,ut=0,rt=0;for(let[mt,at]of x)if(p[mt]<0!=p[at]<0){let Rt=p[mt]/(p[mt]-p[at]);K+=Me(_[mt][0],_[at][0],Rt),nt+=Me(_[mt][1],_[at][1],Rt),ut+=Me(_[mt][2],_[at][2],Rt),rt++}m[f(D,S,w)]=g.length/3,g.push(s[0]+(D+K/rt)*r,s[1]+(S+nt/rt)*r,s[2]+(w+ut/rt)*r)}let U=(w,S,D,j,K)=>{w<0||S<0||D<0||j<0||(K?d.push(w,D,S,w,j,D):d.push(w,S,D,w,D,j))};for(let w=1;w<a-1;w++)for(let S=1;S<u-1;S++)for(let D=1;D<h-1;D++){let j=c[f(D,S,w)]<t;j!==c[f(D+1,S,w)]<t&&U(m[f(D,S-1,w-1)],m[f(D,S,w-1)],m[f(D,S,w)],m[f(D,S-1,w)],!j),j!==c[f(D,S+1,w)]<t&&U(m[f(D-1,S,w-1)],m[f(D-1,S,w)],m[f(D,S,w)],m[f(D,S,w-1)],!j),j!==c[f(D,S,w+1)]<t&&U(m[f(D-1,S-1,w)],m[f(D,S-1,w)],m[f(D,S,w)],m[f(D-1,S,w)],!j)}let R=g.length/3,A=new Float32Array(R*3),$=new Float32Array(R),B=new Float32Array(R*3),k=r*.6;for(let w=0;w<R;w++){let S=g[w*3],D=g[w*3+1],j=g[w*3+2],K=n(S+k,D,j)-n(S-k,D,j),nt=n(S,D+k,j)-n(S,D-k,j),ut=n(S,D,j+k)-n(S,D,j-k),rt=Dn(K,nt,ut)||1;K/=rt,nt/=rt,ut/=rt,A.set([K,nt,ut],w*3);let mt=e(S,D,j,K,nt,ut);$[w]=mt[0],B.set(mt[1]||[1,1,1],w*3),mt[2]&&(g[w*3]+=K*mt[2],g[w*3+1]+=nt*mt[2],g[w*3+2]+=ut*mt[2])}let W=new Ln;return W.setAttribute("position",new _n(new Float32Array(g),3)),W.setAttribute("normal",new _n(A,3)),W.setAttribute("aLen",new _n($,1)),W.setAttribute("color",new _n(B,3)),W.setIndex(d),W}var _g=[1,.56,.55],vg=[.2,.03,.04],yg="float paw(vec2 q){float d=length((q-vec2(0.,-.30))/vec2(.50,.40))-1.;d=min(d,length((q-vec2(-.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(-.23,.50))/vec2(.20,.29))-1.);d=min(d,length((q-vec2(.23,.50))/vec2(.20,.29))-1.);return d;}";function Ag(i,t={}){let e=new wo({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!!t.keep});e.outputColorSpace=Yn,e.toneMapping=Jc,e.toneMappingExposure=.92,e.shadowMap.enabled=!0,e.shadowMap.type=$c;let n=new ps,s=new Qs(e);n.environment=s.fromScene(new Vo,.05).texture,n.environmentIntensity=.5,s.dispose();let r=new On(26,1,.1,40),o=new ys(16773604,2.3);o.position.set(-2.2,5.2,5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=7,o.shadow.bias=-.001,o.shadow.normalBias=.04,Object.assign(o.shadow.camera,{left:-2,right:2,top:3,bottom:-1.4,near:1,far:12});let c=new ys(16730698,1.7);c.position.set(3.4,2.2,-3.4);let h=new ys(16765136,.8);h.position.set(-3.5,2.4,-3),n.add(o,c,h,new Ar(16777215,5913148,.55));let u=(l,v=.5,b={})=>new xs({color:l,roughness:v,...b}),a={red:u(11013138,.6),gloss:u(11799828,.3,{clearcoat:.6}),black:u(526346,.16,{clearcoat:1}),nose:u(854796,.34,{clearcoat:.6}),eye:u(787716,.3),iris:u(4858898,.25),tongue:u(14831708,.42,{clearcoat:.4}),pad:u(15765394,.6),white:u(16250354,.35,{clearcoat:.4}),glint:new Zn({color:16777215}),line:new hn({color:2757906,roughness:.6}),gold:new hn({color:15906354,metalness:.85,roughness:.25}),steel:new hn({color:10133674,metalness:.8,roughness:.3}),mat:u(2895155,.85),leaf:u(4168228,.55),leaf2:u(6797619,.55),carrot:u(15624732,.5),fry:u(16037164,.5),bun:u(14255407,.42,{clearcoat:.3}),crisp:u(12148763,.5,{clearcoat:.35}),meat:u(5909014,.7),cheese:u(16762414,.4),tom:u(13181464,.4),wood:u(11035182,.6),box:u(14863270,.75),cream:u(16773350,.45),cake:u(10820898,.6),tea:u(13208149,.25,{clearcoat:.6}),pearl:u(2298380,.25),clear:u(16777215,.1,{transparent:!0,opacity:.25,depthWrite:!1}),spark:new Zn({color:16766474}),heart:new hn({color:12584976,emissive:10487308,emissiveIntensity:.35,roughness:.35}),dash:new Zn({color:16756768}),speed:new Zn({color:15263982})},m=new Ki(1,28,20),g=new Set([m]),d=(l,v,b,y,M,E,I,L,N)=>{let V=new At(m,l);return V.position.set(v,b,y),V.scale.set(M,E,I),N&&V.rotation.set(...N),V.castShadow=!0,V.receiveShadow=!l.isMeshBasicMaterial,L.add(V),V},f=(l,v,b,y,M,E,I,L,N,V=32)=>{let z=new At(new Si(M,E,I,V),l);return z.position.set(v,b,y),N&&z.rotation.set(...N),z.castShadow=z.receiveShadow=!0,L.add(z),z},_=(l,v,b,y,M,E,I,L,N)=>{let V=new At(new ti(M,E,I),l);return V.position.set(v,b,y),N&&V.rotation.set(...N),V.castShadow=V.receiveShadow=!0,L.add(V),V},x=(l,v,b,y)=>{let M=new At(new Do(new ms(v.map(E=>new H(...E))),Math.max(20,v.length*4),b,v.length>30?6:10),l);return M.castShadow=!0,y.add(M),M},p=(l,v,b,y,M,E,I)=>{let L=new pt;for(let[N,V,z,J]of[[0,-.3,.5,.4],[-.6,.1,.19,.27],[.6,.1,.19,.27],[-.23,.5,.2,.29],[.23,.5,.2,.29]])d(l,N*M,V*M,0,z*M,J*M,.05*M,L);return L.position.set(v,b,y),I&&L.rotation.set(...I),E.add(L),L},U="attribute float aLen;attribute float aShell;varying float vH;varying vec3 vB;varying float vL;uniform vec3 uComb;uniform float uT;",R="float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}",A={value:0},$=(l,v,b)=>{let y=new hn({color:16775925,roughness:.86,vertexColors:!0}),M={value:new H(...v)};return y.onBeforeCompile=E=>{E.uniforms.uComb=M,E.uniforms.uT=A,E.vertexShader=(l?U:U.replace("attribute float aShell;",""))+R+`
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vB=position;vL=aLen;${l?"vH=aShell;float cl=.62+.55*ns(position*9.);vec3 cb=uComb+.35*(vec3(ns(position*6.+3.),ns(position*6.+9.),ns(position*6.+15.))-.5)*2.;transformed+=(normal*vH+cb*vH*vH+vec3(.05,0.,.02)*sin(uT*1.6+position.y*4.)*vH*vH)*aLen*cl;":"vH=0.;transformed-=normal*.004;"}`),E.fragmentShader="varying float vH;varying vec3 vB;varying float vL;"+R+`
`+E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float fl=smoothstep(.0,.07,vL);${l?`vec3 q=vB*${b.toFixed(1)};vec3 c=floor(q);float r=hs(c),r2=hs(c+7.3);vec3 o=vec3(.32)+.36*vec3(r,r2,hs(c+3.1));float d=length(fract(q)-o),tip=.45+.55*r2;float rad=.74*(1.-pow(vH/tip,2.2));if(vH>tip||d>rad)discard;`:""}
        vec3 root=mix(vec3(1.),vec3(.97,.87,.84),fl);diffuseColor.rgb*=mix(root,vec3(1.04),pow(vH,.5));`)},y.customProgramCacheKey=()=>"fur"+(l?1:0)+b,y},B={n:16},k=[];function W(l,v,b,y,M=30){let E=new pt,I=new At(l,$(0,b,M));if(I.castShadow=I.receiveShadow=!0,E.add(I),v){let L=new Fo,N=l.attributes.aLen.array,V=l.index.array,z=[];for(let Ot of["position","normal","aLen","color"])L.setAttribute(Ot,l.attributes[Ot]);for(let Ot=0;Ot<V.length;Ot+=3)N[V[Ot]]+N[V[Ot+1]]+N[V[Ot+2]]>.02&&z.push(V[Ot],V[Ot+1],V[Ot+2]);L.setIndex(z);let J=new Eo(new Float32Array(v),1);L.setAttribute("aShell",J);let lt=new At(L,$(1,b,M));lt.receiveShadow=!0,lt.frustumCulled=!1,E.add(lt);let Pt={n:v,lod(Ot){let Xt=Math.max(4,Math.round(v*Ot));for(let Kt=0;Kt<Xt;Kt++)J.array[Kt]=(Kt+1)/Xt;J.needsUpdate=!0,L.instanceCount=Xt}};Pt.lod(B.k||1),k.push(Pt)}return y.add(E),E}let w=(l,v,b,y,M,E,I={})=>{let L=new xs({color:16777215,roughness:.7,sheen:.2,sheenRoughness:.5,sheenColor:new Be(5592412),side:Rn,...I.mat||{}});L.onBeforeCompile=V=>{V.vertexShader=`attribute float aLen;varying float vE;varying vec3 vB;varying vec3 vO;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aLen;vB=position;vO=normal;`);let z=J=>{let lt=new Be(J);return`vec3(${lt.r.toFixed(4)},${lt.g.toFixed(4)},${lt.b.toFixed(4)})`};V.fragmentShader=`varying float vE;varying vec3 vB;varying vec3 vO;${yg}
`+V.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vE<0.)discard;vec3 bc=${z(v)};${M.map(({c:J,r:lt,u:Pt,s:Ot})=>`{vec3 w=vB-vec3(${J.map(Xt=>Xt.toFixed(3))});vec3 R=vec3(${lt.map(Xt=>Xt.toFixed(3))}),U=vec3(${Pt.map(Xt=>Xt.toFixed(3))});float d=paw(vec2(dot(w,R),dot(w,U))/${Ot.toFixed(3)});if(dot(vO,cross(R,U))>.1)bc=mix(vec3(.9),bc,smoothstep(-.06,.06,d));}`).join("")}${I.pat||""}diffuseColor.rgb=mix(${z(b)},bc,smoothstep(${(y-.006).toFixed(4)},${(y+.006).toFixed(4)},vE));`)},L.customProgramCacheKey=()=>"cl"+v+b+y+JSON.stringify(M)+(I.pat||"");let N=new At(l,L);return N.castShadow=N.receiveShadow=!0,E.add(N),N},S=(l,v)=>.268+.1*v-.06*Math.abs(l),D={},j=(l,v,b)=>Math.min((Dn(l/.42,(v+.05)/.4)-1)*.4+Fe(.16,-.06,b)*.5,v+.6);function K(l,v,b,y,M){let E=1+.16*v,I=Qi([["e",0,.05,-.02,.46,.43,.43],["e",.17,-.13,.03,.34*E,.31,.33,.2],["e",-.17,-.13,.03,.34*E,.31,.33,.2],["e",0,-.4,-.02,.36*M,.32*M,.34*M,.25],["e",0,-.055,.37,.175,.125,.19,.12],["e",.075,-.095,.505,.1,.08,.09,.05],["e",-.075,-.095,.505,.1,.08,.09,.05],["e",0,-.285,.39,.125,.055,.15,.07]],.15),L=Qi([["c",.275,.34,-.06,.17,.34,.545,-.07,.07],["c",-.275,.34,-.06,.17,-.34,.545,-.07,.07]],.01),N=(Z,et,St)=>L(Z,et,St<-.07?St:-.07+(St+.07)*1.5),V=(Z,et,St)=>{let F=et-Math.abs(Z)*.42+.005;return $h(Z,F+.205,St-.5,.165,.082,.19)},J=bs((Z,et,St)=>{let F=Jh(I(Z,et,St),N(Z,et,St),.07),G=-V(Z,et,St),tt=Math.max(.03-Math.abs(F-G),0)/.03;return Math.max(F,G)+tt*tt*.0075},[-.84,-.84,-.62,.84,.8,.72],.034),lt=gn(J,0,(Z,et,St,F,G,tt)=>{let Tt=Math.abs(Z),ft=V(Z,et,St),de=N(Z,et,St)<.02&&et>.36;if(ft<.016&&St>.28&&ft>-.05)return[0,vg];if(de){let tn=Tt-Me(.275,.355,(et-.34)/.27),oe=tt>.45&&Math.abs(tn)<.1*(1-(et-.34)/.32)&&et>.36;return[D.hood?0:oe?.012:.06,oe?_g:null]}let Ce=Fe(.2,.44,St)*Fe(.42,.22,Tt)*Fe(-.36,-.18,et),Ne=Fe(.36,.48,St)*Fe(-.42,-.3,et),Re=Me(.165,.05,Ce);Re=Me(Re,.016,Ne),Re*=Me(1,.45,Fe(.12,.32,et)),et<-.28&&(Re=Me(.165,.2,Fe(-.28,-.6,et))*(Ne>.5?.1:1)),Math.abs(et-S(Z,St))<.1&&D.band!==null&&(Re=0),D.hood&&j(Z,et,St)>-.03&&(Re=0);let pn=Fe(.3,.05,Dn(Tt-.175,(et-.06)*1.1,St>.1?0:1));return[Re*Me(1,.55,pn)]}),Pt=W(lt,20,[0,-.62,-.1],l,28);D.hood&&w(gn(J,.04,(Z,et,St)=>{let F=j(Z,et,St);return[F,null,.03*Fe(.1,0,F)]}),D.hood,D.rim??D.hood,.03,[],l,D.o);let Ot=D.band===null?null:gn(J,.012,(Z,et,St)=>{let G=Math.abs(et-S(Z,St)),tt=.084-G;return[N(Z,et,St)<0&&et>.33?-.1:tt,null,.012+.04*Math.sqrt(Math.max(0,1-(G/.084)**2))]});Ot&&w(Ot,D.band??10225164,D.band??9045258,.006,[],l),d(a.nose,0,.012,.6,.078,.055,.052,l,[-.2,0,0]),d(a.glint,-.022,.045,.64,.016,.007,.005,l),x(a.line,[[0,-.03,.598],[0,-.075,.6],[0,-.1,.59]],.006,l);let Xt=new pt;Xt.position.set(0,-.225,.38),l.add(Xt),d(a.tongue,0,.006,.08,.082,.026,.13,Xt,[.12,0,0]),d(a.tongue,0,-.035,.18,.07,.07,.022,Xt,[-.25,0,0]);for(let Z of[1,-1]){let et=new At(new $n(.009,.024,8),a.white);et.position.set(Z*.088,-.138,.565),et.rotation.x=Math.PI,l.add(et)}let Kt=[];for(let Z of[1,-1]){let et=new pt;if(et.position.set(Z*.182,.078,.385),et.rotation.set(-.12,Z*.38,0),b||et.scale.setScalar(.84),l.add(et),b){let St=[];for(let F=0;F<=8;F++){let G=F/8*2-1;St.push([G*.085,(b==="sleep"?-.03:.038)*(1-G*G),.045-.02*G*G])}x(a.line,St,.0135,et)}else y||(d(a.line,0,.004,0,.092,.104,.034,et),d(a.eye,0,0,.008,.082,.094,.04,et),d(a.iris,0,-.044,.014,.046,.034,.032,et),d(a.glint,.022,.036,.042,.019,.021,.007,et),d(a.glint,-.026,-.032,.043,.008,.009,.005,et),Kt.push(et));x(a.line,[[-.03,0,0],[0,.012,.006],[.03,.004,0]],.0055,l).position.set(Z*.17,.182+(b?-.01:0),.425)}return{eyes:Kt,jaw:Xt,hair:Pt,S:J}}let nt=(l,v,b)=>{let y=new pt;l.add(y);for(let M of[1,-1]){let E=new ei,I=.125,L=.082;E.moveTo(-I,L*.8),E.quadraticCurveTo(-I,L,-I+.03,L),E.lineTo(I-.03,L),E.quadraticCurveTo(I,L,I,L*.7),E.quadraticCurveTo(I*.95,-L,I*.25,-L),E.lineTo(-I*.35,-L),E.quadraticCurveTo(-I*.95,-L*.9,-I,L*.8);let N=new At(new oi(E,{depth:.02,bevelSize:.01,bevelThickness:.01,bevelSegments:3,curveSegments:14}),v);N.position.set(M*.165,.085,.475),N.scale.x=M,M<0&&(N.material=v),N.rotation.set(-.05,M*.3,0),N.castShadow=!0,y.add(N),x(b,[[M*.275,.135,.46],[M*.42,.15,.25],[M*.5,.14,0]],.013,y),_(a.glint,M*.165-.035,.118,.516,.055,.01,.002,y,[0,M*.3,.5])}return x(b,[[-.06,.13,.512],[0,.145,.535],[.06,.13,.512]],.012,y),y},ut=(l,v,b,y,M={})=>{let E=new pt;E.position.set(...v),l.add(E);let I=[];for(let et=0;et<b.length-1;et++)I.push(["c",...b[et],...b[et+1],.08]);let[L,N,V,z,J,lt]=y;I.push(["e",...y,.09]);let Pt=M.toe||[0,0,1],Ot=M.side||[1,0,0];for(let et of[-1,0,1])I.push(["e",L+Pt[0]*lt*.62+Ot[0]*et*z*.52,N+Pt[1]*lt*.62-J*(M.sit?-.1:.18)+Ot[1]*et*z*.52,V+Pt[2]*lt*.62+Ot[2]*et*z*.52,z*.36,z*.38,z*.42,.025]);M.more&&I.push(...M.more);let Xt=Qi(I,.08),Kt=[9,9,9,-9,-9,-9];for(let et of I){let St=(F,G)=>{for(let tt=0;tt<3;tt++)Kt[tt]=Math.min(Kt[tt],F[tt]-G-.08),Kt[tt+3]=Math.max(Kt[tt+3],F[tt]+G+.08)};et[0]==="e"?St(et.slice(1,4),Math.max(et[4],et[5],et[6])):(St(et.slice(1,4),et[4]),St(et.slice(5,8),et[8]))}let Z=bs(Xt,Kt,M.h||.03);return W(gn(Z,0,(et,St,F)=>{let G=Dn(et-L,St-N,F-V);return[Me(.022,M.len||.06,Fe(z,z+.35,G))]}),8,[0,-.5,0],E,34),E},rt=(l,v,b,y,M,E)=>{let I=new pt;I.position.set(v,b,y),I.rotation.set(...E),l.add(I),d(a.pad,0,-.05*M,0,.095*M,.075*M,.03*M,I);for(let[L,N]of[[-.1,.055],[-.036,.105],[.036,.105],[.1,.055]])d(a.pad,L*M,N*M,0,.03*M,.037*M,.022*M,I);return I},mt=(l,v,b,y)=>{let M=new pt;M.position.set(...v),l.add(M);let E=Qi([["c",0,0,0,.1,0,b*.8,-b*.55,b*.6],["e",0,b*1.05,-b*.35,b*.62,b*.66,b*.62]],.15),I=bs(E,[-b,-.2,-b*1.5,b,b*1.95,b*.6],.05);return W(gn(I,0,(L,N)=>[y*Fe(-.05,b*.6,N)+.03]),18,[0,.05,-.15],M,24),M},at=new pt,Rt=new pt,Lt=new pt;n.add(at,Lt),at.add(Rt);let xt=null,Se={bow:0,medal:0,glasses:0,phones:0,cape:0,crown:0},Ge=[],gt={hi:[[.34,.46,.22],[.3,-.02,.14],[.1,-.52,.5],[-.12,-.3,.2]],flag:[[.3,.26,.34],[.26,-.14,.22],[.1,-.52,.5],[-.12,-.3,.2]],sit:[[-.16,-.6,.74],[.12,-.4,.34],[.16,-.6,.74],[-.12,-.4,.34]],lift:[[.1,-.02,.56],[.2,-.26,.26],[-.1,-.02,.56],[-.2,-.26,.26]],work:[[.26,-.1,.44],[.24,-.28,.22],[.1,-.52,.5],[-.12,-.3,.2]]},wt=gt[t.pose],se={none:.2,cheer:.15,hungry:.22,full:.25,eat:.25,sleep:.22,doze:.25,ready:.2,gym:.22,hiit:.15,yoga:.25,bike:.95,row:1,ellip:.85,swim:.95,pilates:1,run:.75,walk:.6,hike:.6,stairs:1,golf:.2,dance:.1,muay:.55,other:.1},Dt=[.62,.68,.42,.72,.3,.22];function ae(l){l.traverse(v=>{v.geometry&&!g.has(v.geometry)&&v.geometry.dispose(),v.material?.customProgramCacheKey&&/fur|cl/.test(v.material.customProgramCacheKey())&&v.material.dispose()}),l.clear()}function Ae(l,v,b,y,M){ae(Rt),ae(Lt);for(let F of[...at.children])F!==Rt&&(ae(F),at.remove(F));if(k.length=0,Ge=[],D={},!y&&we[fe]&&!wt&&(y="fit"),y){yt(l,v,y,M),Cr(y);return}let E=new pt,I=new pt,L=new pt;Rt.add(E),at.add(I);let N={form:l,body:E,props:I,headG:L,limbs:[],fat:v};xt=N,E.add(L);let V=l>=4,z=[],J,lt,Pt=[],Ot,Xt;if(V){let F=l===5,G=F?1.2+.22*v:wt?.76:.9+.14*v,tt=.66*G,Tt=F?.74+.03*v:.66,ft=.6*G;z.push(["e",0,Tt-.02,0,tt,Tt,ft],["e",0,1.22,0,.46*(F?1.34+.1*v:wt?.92:1.05),.42,.42*(F?1.2:1),.25]);let de=[0,F?2.04:1.94,.1];L.position.set(...de),N.head=K(L,F?1.5+.5*v:wt?.35:.8+.4*v,!wt,!1,F?1.16:1.05),L.scale.setScalar(F?1.08:1.02),L.rotation.set(-.08,.05,.05),J=[-tt-.12,-.06,-ft-.1,tt+.12,1.72,ft+.14];let Ce=(F?.56:.42)+.04*v,Ne=1.28;Ot=F?.86:.4,lt=(oe,Qt,ye)=>{let Te=Math.abs(oe),jt=Dn(Qt-Ne+.02,ye-.06)-.2,xe=Dn(oe*.9,Qt-1.84,ye-.16)-.44;return Math.min(Qt-Ot-.1*(oe/tt)**2+(F?.06*ye:0),Te>.25?jt:1,xe)},Xt=()=>.06,Pt=[{c:[F?0:.22,F?1.13:.72,ft],r:[1,0,0],u:[0,.97,F?-.24:.1],s:F?.125:.1},{c:[0,1.02,-ft],r:[-1,0,0],u:[0,1,0],s:.12}];let Re=F?.165:.135,Qe=ft*(F?.86:.8);for(let oe of[1,-1]){let Qt=F?[oe*.02,.1,Qe+.1]:oe>0?[.04,.06,Qe+.02]:[.2,-.36,Qe+.08],ye=wt?wt[oe>0?1:3]:[oe*.2,F?-.22:-.28,Qe*.45];wt&&Qt.splice(0,3,...wt[oe>0?0:2]);let Te=ut(E,[oe*Ce,Ne,.04],[[0,0,0,Re*1.25],[...ye,Re*1.05],[Qt[0],Qt[1]-.03,Qt[2]-.06,Re*.86]],[...Qt,Re*.98,Re*.92,Re*.95],{len:.06,toe:[oe*-.25,.25,.9],sit:1});Te.userData={k:oe,arm:1},N.limbs.push(Te);let jt=new pt;jt.position.set(...Qt),Te.add(jt),Te.userData.hand=jt}for(let oe of[1,-1]){let Qt=tt*.58,ye=oe*(F?.22:.2),Te=ft*.62+(F?.3:.34),jt=ut(E,[oe*Qt,.26,ft*.35],[[0,.02,0,F?.25:.215],[ye*.7,0,Te*.55,F?.2:.175],[ye,0,Te,.13]],[ye,.05,Te+.02,.175,.205,.115],{len:.05,toe:[0,.86,.3],sit:1});jt.userData={k:oe,foot:1},N.limbs.push(jt),rt(jt,ye,.045,Te+.125,1.25,[-.1,oe*.12,0])}N.tail=mt(E,[0,.32,-ft*.82],.42,.25),N.tail.rotation.x=-.5;let pn=N.limbs[0].userData.hand,tn=N.limbs[1].userData.hand;if(wt){let oe=t.pose;if(oe==="hi"&&(pn.rotation.set(-.2,.1,-.25),rt(pn,0,0,.125,.85,[0,0,0])),oe==="flag"){let Qt=new pt;Qt.position.set(0,0,.09),Qt.rotation.z=-.1,pn.add(Qt),f(a.steel,0,.38,0,.022,.022,1.5,Qt),d(a.gold,0,1.15,0,.05,.05,.05,Qt);let ye=new ei;ye.moveTo(0,0),ye.quadraticCurveTo(.3,.1,.62,0),ye.lineTo(.52,-.22),ye.lineTo(.62,-.44),ye.quadraticCurveTo(.3,-.34,0,-.44);let Te=new At(new oi(ye,{depth:.02,bevelEnabled:!1}),a.gloss);Te.position.set(.02,1.1,-.01),Te.castShadow=!0,Qt.add(Te),p(a.white,.29,.9,.016,.12,Qt)}if(oe==="sit"){let Qt=new pt;Qt.position.set(0,.5,.92),I.add(Qt),_(a.steel,0,0,0,.8,.035,.46,Qt),_(a.steel,0,.25,.26,.8,.5,.03,Qt,[.22,0,0]),p(a.white,0,.25,.28,.1,Qt,[.22,0,0])}if(oe==="lift"){let Qt=new pt;Qt.position.set(0,1.28,.68),E.add(Qt),f(a.steel,0,0,0,.028,.028,2.5,Qt,[0,0,Math.PI/2]);for(let ye of[1,-1])f(a.gloss,ye*.92,0,0,.32,.32,.09,Qt,[0,0,Math.PI/2]),f(a.black,ye*1.02,0,0,.25,.25,.08,Qt,[0,0,Math.PI/2]),f(a.steel,ye*1.1,0,0,.06,.06,.06,Qt,[0,0,Math.PI/2])}if(oe==="work"){let Qt=new pt;Qt.position.set(.02,0,.09),pn.add(Qt),f(a.wood,0,-.05,0,.03,.03,1.55,Qt),f(a.wood,0,.74,0,.032,.032,.26,Qt,[0,0,Math.PI/2]);let ye=new ei;ye.moveTo(-.17,.16),ye.lineTo(.17,.16),ye.lineTo(.17,-.06),ye.quadraticCurveTo(.12,-.24,0,-.3),ye.quadraticCurveTo(-.12,-.24,-.17,-.06);let Te=new At(new oi(ye,{depth:.03,bevelSize:.01,bevelThickness:.01}),a.steel);Te.position.set(0,-.86,-.015),Te.castShadow=!0,Qt.add(Te);let jt=new pt;jt.position.set(0,.27,-.03),jt.rotation.x=-.04,L.add(jt);let xe=new At(new Ki(.53,40,20,0,Math.PI*2,0,Math.PI/2),a.cheese);xe.scale.set(1,.78,.98),xe.castShadow=!0,jt.add(xe),f(a.cheese,0,.01,.05,.6,.6,.035,jt);let _e=new At(new ln(.5,.045,12,40,Math.PI),a.fry);_e.rotation.y=Math.PI/2,_e.scale.y=.8,jt.add(_e)}}else if(F){let oe=new pt;oe.position.set(-.02,.06,.1),oe.rotation.set(.1,0,.3),tn.add(oe),f(a.cream,0,-.05,0,.03,.03,.26,oe);for(let qt of[1,-1])d(a.cream,qt*.025,-.18,0,.036,.036,.036,oe);d(a.crisp,0,.22,0,.15,.185,.135,oe),d(a.crisp,.01,.08,0,.085,.12,.08,oe);for(let qt=0;qt<16;qt++){let Ie=qt*2.4,nn=-.8+1.6*qt/15,Xn=Math.sqrt(1-nn*nn);d(qt%3?a.crisp:a.bun,Math.cos(Ie)*Xn*.137,.22+nn*.165,Math.sin(Ie)*Xn*.123,.038,.034,.034,oe)}let Qt=new pt;Qt.position.set(0,.1,.13),Qt.rotation.set(.25,0,-.06),Qt.scale.setScalar(1.1),pn.add(Qt),d(a.bun,0,.075,0,.165,.1,.165,Qt),f(a.leaf2,0,.05,0,.178,.172,.024,Qt,null,9),f(a.cheese,0,.025,0,.168,.168,.018,Qt,null,4),f(a.tom,0,.004,0,.158,.158,.02,Qt),f(a.meat,0,-.03,0,.165,.165,.045,Qt),f(a.bun,0,-.08,0,.16,.14,.055,Qt);for(let qt=0;qt<14;qt++){let Ie=qt*2.4,nn=.115*Math.sqrt(qt/14);d(a.cream,Math.cos(Ie)*nn,.075+.1*Math.sqrt(1-(nn/.165)**2),Math.sin(Ie)*nn,.01,.005,.007,Qt)}let ye=new pt;ye.position.set(-1.02,0,.78),ye.rotation.y=-.25,I.add(ye);let Te=f(a.gloss,0,.2,0,.215,.165,.4,ye);p(a.white,0,.2,.205,.095,ye,[.12,0,0]);let jt=new At(new ln(.213,.012,8,40),a.white);jt.rotation.x=Math.PI/2,jt.position.y=.4,ye.add(jt);for(let qt=0;qt<19;qt++){let Ie=qt*2.4,nn=.165*Math.sqrt(qt/19);_(a.fry,Math.cos(Ie)*nn,.45+.07*(qt*7%5/5),Math.sin(Ie)*nn,.046,.32,.046,ye,[Math.sin(Ie)*nn*.9,Ie,-Math.cos(Ie)*nn*.9])}let xe=new pt;xe.position.set(-.4,0,1.28),xe.rotation.y=.08,I.add(xe),_(a.box,0,.035,0,.6,.07,.36,xe);let _e=new At(new Si(.25,.25,.035,40),a.bun);_e.scale.z=.6,_e.position.y=.088,xe.add(_e);let cn=new At(new Si(.215,.215,.02,40),a.cheese);cn.scale.z=.58,cn.position.y=.108,xe.add(cn);for(let[qt,Ie]of[[0,0],[.12,.03],[-.12,.02],[.05,-.07],[-.06,.075],[-.05,-.065]])d(a.tom,qt,.118,Ie,.034,.008,.026,xe);let We=new pt;We.position.set(.42,0,1.24),I.add(We),f(a.wood,0,.025,0,.24,.24,.045,We),f(a.cake,0,.125,0,.165,.165,.15,We),f(a.cream,0,.125,0,.169,.169,.028,We);for(let qt=0;qt<9;qt++){let Ie=qt/9*Math.PI*2;d(a.cream,Math.cos(Ie)*.13,.205,Math.sin(Ie)*.13,.042,.034,.042,We)}d(a.cream,0,.215,0,.09,.05,.09,We);let In=new At(new $n(.052,.1,16),a.gloss);In.position.y=.28,In.rotation.x=Math.PI,We.add(In),d(a.leaf,0,.335,0,.035,.01,.035,We);let Vn=new pt;Vn.position.set(1.04,0,.8),I.add(Vn),f(a.tea,0,.22,0,.165,.125,.4,Vn),f(a.clear,0,.26,0,.185,.132,.5,Vn).castShadow=!1;for(let qt=0;qt<16;qt++){let Ie=qt*2.4;d(a.pearl,Math.cos(Ie)*(.128+.0015*qt),.05+.012*qt,Math.sin(Ie)*(.128+.0015*qt),.028,.028,.028,Vn)}let vt=new At(new ln(.185,.014,8,40),a.white);vt.rotation.x=Math.PI/2,vt.position.y=.51,Vn.add(vt),f(a.cream,0,.44,0,.172,.166,.06,Vn),f(a.gloss,.05,.52,0,.02,.02,.46,Vn,[0,0,-.16])}else{let oe=new pt;oe.rotation.set(.1,0,.38),oe.position.set(0,.02,.1),pn.add(oe),f(a.steel,0,.1,0,.013,.016,.44,oe),_(a.steel,0,.34,0,.085,.035,.014,oe);for(let Te=0;Te<4;Te++)_(a.steel,-.033+Te*.022,.395,0,.01,.09,.012,oe);f(a.leaf2,0,.44,0,.028,.035,.12,oe);for(let[Te,jt,xe,_e]of[[0,.54,0,.075],[.07,.5,.01,.06],[-.07,.5,0,.06],[0,.5,.06,.06],[.03,.56,-.03,.05]])d(a.leaf,Te,jt,xe,_e,_e*.85,_e,oe);let Qt=new pt;Qt.position.set(.18,.07,.2),tn.add(Qt),N.bowl=Qt;let ye=new At(new br([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(Te=>new Nt(...Te)),48),a.white.clone());ye.material.side=Rn,ye.castShadow=ye.receiveShadow=!0,Qt.add(ye);for(let Te=0;Te<22;Te++){let jt=Te*2.4,xe=.235*Math.sqrt(Te/22);d([a.leaf,a.leaf2,a.carrot,a.leaf,a.tom,a.leaf2,a.carrot][Te%7],Math.cos(jt)*xe,.115+.05*(1-Te/22),Math.sin(jt)*xe,.06,.038,.05,Qt,[jt,jt*2,0])}}N.neck=[0,1.44,.46+(F?.12:0)],N.back=1}else{let F=l===2,G=l===3,tt=[.86,.98,1.14,1.06][l]+[.08,.07,.05,.1][l]*v,Tt=[.92,.94,.96,.56][l],ft=[.082,.102,.145,.125][l],de=[.2,.225,.37,.29][l],Ce=[.05,.07,.2,.06][l],Ne=Tt+Ce,Re=Tt-Ce*.4,Qe=.36,pn=G?-.62:-.5;if(z.push(["e",0,Ne,Qe-.05,.32*tt*(F?1.22:1),.36*tt*(F?1.1:1),.36],["e",0,(Ne+Re)/2-.02*v,-.1,.285*tt,(.28+.05*v)*tt,.48,.2],["e",0,Re,pn+.02,.28*tt,.29*tt,.32,.2]),F)for(let jt of[1,-1]){z.push(["e",jt*.145,Ne+.02,Qe+.27,.155,.125,.09,.05]);for(let[xe,_e,cn]of[[-.175,.245,.07],[-.285,.185,.066],[-.385,.11,.06]])z.push(["e",jt*.072,Ne+xe,Qe+_e,cn,.052,.055,.022])}let tn=[0,[1.78,1.82,1.98,1.34][l],[.6,.64,.5,.66][l]];z.push(["c",0,Ne+.12,Qe+.02,.27*tt,0,tn[1]-.42,tn[2]-.12,.27*tt,.2]),L.position.set(...tn),N.head=K(L,l===3?.35+.3*v:l*.18+.1*v,!1,F,l===0?.92:F?.86:1),L.scale.setScalar([1,1.05,1.08,1.05][l]),F&&(N.shades=nt(L,a.black,a.black)),J=[-.7,Tt-.56,-1.08,.7,tn[1]-.22,.92],Ot=G?-.46:-.4;let oe=Ne-.1;lt=(jt,xe,_e)=>{let cn=Math.abs(jt),We=Dn(xe-oe+.02,(_e-Qe)*1.08)-(F?.17:.165+.03*tt),In=Dn(jt,(xe-(Ne+.42))*.92,(_e-(Qe+.22))*.95)-(F?.36:.4),Vn=_e>Qe&&!F?Dn(cn,(xe-Ne-.1)*.72)-.15:1,vt=Math.min(_e-Ot+.12*(xe-Tt),cn>.1?We:1,In,Vn);return F&&_e>.05&&(vt=Math.min(vt,cn-.215-.12*Fe(Ne-.1,Ne+.3,xe))),Math.min(vt,tn[1]-.42-xe+(_e<.2?.1:0))};let Qt=(jt,xe,_e)=>{if(!F||_e<.15)return null;let cn=Math.abs(jt);if(cn>.3||xe>Ne+.16)return null;let We=Math.exp(-((cn/.02)**2))*Fe(Ne+.14,Ne+.02,xe);for(let In of[-.115,-.232,-.337,-.44])We=Math.max(We,Math.exp(-(((xe-Ne-In-.25*cn*(In>-.2?1:.2))/.02)**2))*Fe(.19,.12,cn));return We*=.42,[1-We*.7,1-We,1-We]};N.ab=Qt,Xt=(jt,xe,_e)=>F&&_e>Qe+.02&&Math.abs(jt)<.28&&xe<Ne+.08?.012:_e<Ot?.075:.06,Pt=F?[]:[{c:[.1,Ne-.26,Qe+.3],r:[1,0,0],u:[0,.88,.47],s:.066}],Pt.push({c:[0,Tt+.3,-.2],r:[-1,0,0],u:[0,0,1],s:.085});let ye=[0,0,0,ft*1.55],Te=G?oe:oe-.02;for(let jt of[1,-1]){let xe=jt*de,_e=l===1,cn=G?jt*.1:F?jt*.05:0,We=[[0,0,0,ft*1.5],[cn*.5,-Te*.48,G?-.03:-.04,ft*(F?1.28:1.06)],[cn,-Te+.15,0,ft*.98]],In=ut(E,[xe,Te,Qe-.02],We,[cn,-Te+.092,.045,ft*1.32,.088,ft*1.55],{len:F?.03:.035,more:F?[["e",jt*.05,-.16,-.01,.17,.17,.16,.1]]:null});In.userData={k:jt,front:1,ph:_e?jt>0?0:Math.PI:0},N.limbs.push(In)}for(let jt of[1,-1]){let xe=jt*de*.98,_e=G?[[0,0,0,ft*1.65],[jt*.04,-.14,-.28,ft*1.2],[jt*.05,-Re+.17,-.56,ft*.9]]:[[0,0,.02,ft*1.9],[0,-Re*.44,.06,ft*1.35],[0,-Re*.62,-.13,ft*.92],[0,-Re+.15,-.1,ft*.88]],cn=G?-.55:-.06,We=ut(E,[xe,Re-.04,pn],_e,[G?jt*.05:0,-Re+.13,cn,ft*1.25,.085,ft*1.5],{len:.045});We.userData={k:jt,ph:l===1&&jt>0?Math.PI:0},N.limbs.push(We)}if(N.tail=mt(E,[0,Re+.22*tt,pn-.22],G?.4:.44+.03*l,G?.24:.27),G){let jt=_(a.mat,0,.022,-.12,1.28,.045,2.25,I);jt.castShadow=!1,E.position.y=.045;let xe=new pt;xe.position.set(.6,.245,.78),xe.rotation.set(0,-.35,0),I.add(xe);for(let _e of[1,-1])f(a.gloss,0,0,_e*.15,.2,.2,.11,xe,[Math.PI/2,0,0],8),f(a.gloss,0,0,_e*.21,.15,.18,.03,xe,[_e*Math.PI/2,0,0],8),p(a.white,0,-.005,_e*.228,.095,xe,[0,_e<0?Math.PI:0,0]);f(a.steel,0,0,0,.05,.05,.24,xe,[Math.PI/2,0,0])}N.neck=[0,Ne+.16,Qe+.4],N.back=Tt}let Kt=bs(Qi(z,.16),J,.04);N.S=Kt,N.box=J,W(gn(Kt,0,(F,G,tt)=>[lt(F,G,tt)>-.03?0:Xt(F,G,tt),N.ab?.(F,G,tt)]),9,[0,-.45,-.25],E,32),w(gn(Kt,.016,(F,G,tt)=>{let Tt=lt(F,G,tt);return[Tt,null,.014*Fe(.055,.03,Tt)]}),789519,11012110,.04,Pt,E),N.vest=lt;let Z=(F,G,tt)=>{let Tt=new ei;for(let de=0;de<8;de++){let Ce=de*Math.PI/4,Ne=de%2?.3:1;Tt[de?"quadraticCurveTo":"moveTo"](...de?[Math.sin(Ce-Math.PI/8)*.3,Math.cos(Ce-Math.PI/8)*.3,Math.sin(Ce)*Ne,Math.cos(Ce)*Ne]:[0,1])}Tt.quadraticCurveTo(-.115,.277,0,1);let ft=new At(new oi(Tt,{depth:.1,bevelEnabled:!1}),a.spark);ft.position.set(F,G,.2),ft.scale.setScalar(tt),ft.userData.s=tt,Lt.add(ft)},et=(F,G,tt)=>{let Tt=new ei;Tt.moveTo(0,-.9),Tt.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45),Tt.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);let ft=new At(new oi(Tt,{depth:.25,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:16}),a.heart);ft.position.set(F,G,.2),ft.scale.setScalar(tt),ft.rotation.z=-.2,ft.userData.s=tt,Lt.add(ft)},St=(F,G,tt,Tt,ft)=>{let de=new At(new ti(ft,.035,.02),F);de.position.set(G,tt,.2),de.rotation.z=Tt,de.userData.s=1,Lt.add(de)};if(wt||l===2&&(Z(1.22,1.84,.18),Z(1.44,1.56,.11)),!wt&&l===5&&(et(1.3,1.9,.125),et(1.5,1.64,.08)),l===0&&(St(a.dash,1.14,1.96,1.2,.16),St(a.dash,1.29,1.82,.62,.17),St(a.dash,1.32,1.64,.05,.14)),!wt&&l===4&&(St(a.dash,1.12,1.98,1.2,.16),St(a.dash,1.27,1.84,.62,.17),St(a.dash,1.3,1.66,.05,.14)),l===1)for(let[F,G,tt]of[[-1.22,.95,.26],[-1.34,.8,.32],[-1.2,.64,.22]])St(a.speed,F,G,-.08,tt);qe()}let fe=null,pe=(l=0,v=0,b=0)=>new H(l,v,b);function yt(l,v,b,y){let M=b==="swim"?null:we[fe]||null,E=b==="sleep";D=M?M.head(E):{},b==="full"&&(y*=2.2);let I=new pt,L=new pt,N=new pt,V=new pt;V.rotation.order="YXZ",Rt.add(V),V.add(I),at.add(L),I.add(N);let z=b==="sleep"||b==="doze"||b==="full",J=l===2,lt=l===5,Pt=v-.5,Ot=[.295,.325,.43,.37,.44,.56][l]+.03*Pt,Xt=[.265,.3,.345,.365,.55,.78][l]+[.03,.03,.02,.05,.1,.14][l]*Pt+.05*y,Kt=[.235,.265,.3,.33,.5,.7][l]+[.03,.03,.02,.05,.1,.14][l]*Pt+.07*y,Z=[.072,.084,.125,.098,.12,.15][l],et=[.092,.108,.145,.125,.155,.195][l],St=.33,F=.31,G=.3+.04*(l>=4),tt=.28+.04*(l>=4),Tt={form:l,fat:v,act:b,full:y,body:I,props:L,headG:N,rig:V,limbs:[],sw:Ot+.02,hw:Math.max(.15,Xt*.48),bw:Xt,bd:Kt,A:St,B:F,la:G,lb:tt,up:1,sy:.8,cape:[-.16,.98]};xt=Tt;let ft=[["e",0,.03,0,Math.max(.24,Xt*.86),.24,Math.max(.22,Kt*.84)],["e",0,.3,Kt*.1,Xt,.36,Kt,.2],["e",0,.68,0,Ot,.3,Math.max(.26,Ot*.78),.22]];if(J)for(let be of[1,-1]){ft.push(["e",be*.15,.72,.235,.16,.12,.1,.05]);for(let[Ve,mn]of[[.5,.262],[.385,.262],[.27,.252]])ft.push(["e",be*.075,Ve,mn,.07,.054,.06,.022])}ft.push(["c",0,.76,0,.24,0,1.02,.02,.25,.2]),N.position.set(0,1.26,.07);let de=J&&!z&&b!=="swim"&&!M?.noShades;Tt.head=K(N,[0,.15,.2,.35,.9,1.6][l]+.3*Pt,z?"sleep":l>=4||b==="yoga",de,J?.86:l===0?.92:1),N.scale.setScalar(lt?1.06:1),de&&(Tt.shades=nt(N,a.black,a.black));let Ce=[-Math.max(Ot,Xt)-.14,-.3,-Math.max(Kt,.36)-.12,Math.max(Ot,Xt)+.14,1.08,Kt+.24],Ne=bs(Qi(ft,.16),Ce,.038);Tt.S=Ne;let Re=lt?.3:.02,Qe=.78,pn=Tt.vest=(be,Ve,mn)=>{let Pn=Math.abs(be),Un=Dn(Ve-Qe+.03,mn)-(.15+Z*.35),_i=Dn(be*.95,Ve-1.22,mn-.12)-.36,Oi=Math.min(Ve-Re-.05*(be/Xt)**2,Pn>Ot*.55?Un:1,_i);return J&&mn>.05&&(Oi=Math.min(Oi,Pn-.2-.1*Fe(.55,.9,Ve))),Oi},tn=(be,Ve,mn)=>{if(!J||mn<.12)return null;let Pn=Math.abs(be);if(Pn>.28||Ve>.88||Ve<.2)return null;let Un=Math.exp(-((Pn/.02)**2))*Fe(.86,.74,Ve);for(let _i of[.585,.445,.33])Un=Math.max(Un,Math.exp(-(((Ve-_i-.25*Pn*(_i>.5?1:.2))/.02)**2))*Fe(.2,.12,Pn));return Un*=.42,[1-Un*.7,1-Un,1-Un]},oe=M?(be,Ve,mn)=>M.top&&Ve>M.hem(Tt)-.02||M.pl&&Ve<(M.wt?.(Tt)??.13):(be,Ve,mn)=>pn(be,Ve,mn)>-.03;W(gn(Ne,0,(be,Ve,mn)=>[...M&&oe(be,Ve,mn)?[0,null,-.016]:[oe(be,Ve,mn)?0:J&&mn>.1&&Math.abs(be)<.28&&Ve>.2?.012:.055,tn(be,Ve,mn)]]),9,[0,-.45,-.15],I,32);let Qt=be=>({c:[lt?0:Xt*.42,lt?.62:.24,be],r:[1,0,0],u:[0,1,0],s:lt?.12:.085});M||w(gn(Ne,.016,(be,Ve,mn)=>{let Pn=pn(be,Ve,mn);return[Pn,null,.014*Fe(.055,.03,Pn)]}),789519,11012110,.036,[...J?[]:[Qt(Kt)],{c:[0,.62,-Ot],r:[-1,0,0],u:[0,1,0],s:.115}],I);let ye=(be,Ve,mn=8)=>{let Pn=Qi(be,.08),Un=[9,9,9,-9,-9,-9];for(let Kn of be){let Xo=(pl,ml)=>{for(let Bi=0;Bi<3;Bi++)Un[Bi]=Math.min(Un[Bi],pl[Bi]-ml-.07),Un[Bi+3]=Math.max(Un[Bi+3],pl[Bi]+ml+.07)};Kn[0]==="e"?Xo(Kn.slice(1,4),Math.max(Kn[4],Kn[5],Kn[6])):(Xo(Kn.slice(1,4),Kn[4]),Xo(Kn.slice(5,8),Kn[8]))}let _i=bs(Pn,Un,.03),Oi=gn(_i,0,Ve),Dr=()=>{let Kn=new pt;return V.add(Kn),W(Oi,mn,[0,-.4,0],Kn,34),Kn};return Dr.S=_i,Dr},Te=M?.sl||0,jt=M?.pl||0,xe=Math.min(1,Te),_e=Math.max(0,Te-1),cn=Math.min(1,jt),We=Math.max(0,jt-1),In=(be,Ve,mn,Pn,Un,_i,Oi)=>[-1,0,1].map(Dr=>["e",be+Dr*Pn*.52,Ve+Oi[1]*_i*.62-Un*.1,mn+Oi[2]*_i*.62,Pn*.36,Pn*.38,Pn*.42,.025]),Vn=J?[["e",0,-G*.5,.035,Z*1.18,.12,Z*1.12,.06]]:[],vt=J?[["e",0,-St*.45,.03,et*1.12,.15,et*1.1,.07]]:[],qt=ye([["c",0,.02,0,Z*1.22,0,-G,0,Z],...Vn],(be,Ve)=>xe&&(_e||Ve>-G*xe)?[0,null,-.014]:[.04]),Ie=ye([["c",0,0,0,Z,0,-tt+.02,0,Z*.88],["e",0,-tt-.03,.01,Z*1.12,Z*1.12,Z*1.05],...In(0,-tt-.05,.01,Z*1.12,Z,Z*1.1,[0,-.75,.55])],(be,Ve)=>_e&&Ve>-(tt-.04)*_e?[0,null,-.012]:[Me(.018,.042,Fe(-tt+.02,-tt+.16,Ve))]),nn=ye([["c",0,.03,0,et*1.35,0,-St,0,et*.98],...vt],(be,Ve)=>jt&&(We||Ve>-St*cn)?[0,null,-.014]:[.045]),Xn=ye([["c",0,0,0,et*.98,0,-F+.03,0,et*.74]],(be,Ve)=>We&&Ve>-(F-.03)*We?[0,null,-.012]:[.038]),xi=ye([["e",0,-.015,.065,et*1,.072,et*1.45],["c",0,.05,0,et*.74,0,0,.02,et*.7],...In(0,-.02,.065,et,.05,et*1.45,[0,0,1])],()=>[.018]);for(let be of[1,-1])Tt.limbs.push({s:be,arm:1,u:qt(),w:Ie(),a:G,b:tt,hand:new pt},{s:be,leg:1,u:nn(),w:Xn(),f:xi(),a:St,b:F});for(let be of Tt.limbs)if(be.hand)be.hand.position.set(0,-tt-.05,.02),be.w.add(be.hand);else{let Ve=rt(be.f,0,-.082,.07,.9,[Math.PI/2,0,0]);Ve.scale.z=.5}Tt.tail=mt(I,[0,.06,-Kt*.84-.02],l>=4?.4:.36,.23),Tt.tail.rotation.x=-.35,Tt.neck=[0,.92,.34+(lt?.06:0)],Tt.back=.5,M&&(Tt.P={uA:qt,lA:Ie,uL:nn,lL:Xn,ft:xi,la:G,lb:tt,A:St,B:F,ra:Z,rl:et,cw:Ot,sU:xe,sW:_e,pU:cn,pW:We},Tt.S=Ne,Tt.nap=z,un(Tt,M,b,E)),Tt.pose=(M&&b==="fit"?M.pose:vn[b])(Tt),qe()}let It=new on,O=pe(),ne=pe(),Et=pe(),$t=(l,v,b,y)=>{ne.copy(v).sub(b).normalize(),Et.copy(y).addScaledVector(ne,-y.dot(ne)),Et.lengthSq()<1e-5&&Et.set(1,0,0),Et.normalize(),O.crossVectors(ne,Et),It.makeBasis(O,ne,Et),l.quaternion.setFromRotationMatrix(It),l.position.copy(v)};function Ut(l,v,b,y,M){let E=pe().copy(b).sub(v),I=ai(E.length(),.12,(l.a+l.b)*.995);E.normalize();let L=(l.a*l.a+I*I-l.b*l.b)/(2*I),N=Math.sqrt(Math.max(0,l.a*l.a-L*L)),V=pe().copy(y).addScaledVector(E,-y.dot(E));V.lengthSq()<1e-5&&V.set(0,0,1),V.normalize();let z=pe().copy(v).addScaledVector(E,L).addScaledVector(V,N),J=pe().copy(v).addScaledVector(E,I);return $t(l.u,v,z,M),$t(l.w,z,J,M),J}function ve(l,v,b){let y=xt,M=y.pose(l,b),E=y.rig,[I=0,L=.7,N=0]=M.at||[];E.position.set(I,L,N),E.rotation.set(...M.R||[0,0,0]),y.body.rotation.set(...M.b||[0,0,0]),y.body.updateMatrix(),E.updateMatrix();let V=new on().copy(E.matrix).invert();for(let z of y.limbs){let J=z.s,lt=J>0?0:1;if(z.arm){let Pt=pe(J*y.sw*.88,y.sy,0).applyMatrix4(y.body.matrix),Ot=M.ha?.[lt],Xt=Ot?pe(...Ot).applyMatrix4(V):pe(...M.h[lt]).add(Pt);Ut(z,Pt,Xt,pe(...M.ep?.[lt]||[J*.6,-.5,-.7]),pe(...M.hf||[0,0,1]))}else{let Pt=pe(J*y.hw,0,0),Ot=M.fa?.[lt],Xt=Ot?pe(...Ot).applyMatrix4(V):pe(...M.f[lt]),Kt=Ut(z,Pt,Xt,pe(...M.kp?.[lt]||[J*.15,.1,1]),pe(0,0,1));z.f.position.copy(Kt),z.f.rotation.set(M.fp?.[lt]||0,J*(M.fy??.16),0)}}return y.hold&&y.hold.quaternion.copy(y.limbs[0].w.quaternion).invert(),M}let Yt=(l,v,b,y)=>{let M=new pt;if(b.add(M),d(l,0,0,0,v,v,v,M),y)for(let E of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){let I=new At(new ln(v*1.002,v*.035,8,40),y);I.rotation.set(...E),M.add(I)}return M},P=(l,v=.95,b=2.3)=>{let y=_(a.mat,0,.018,0,v,.036,b,l.props);return y.castShadow=!1,y},T=(l,v,b)=>{let y=new pt;l.limbs[0].hand.add(y),y.rotation.x=Math.PI/2+.75,f(a.black,0,0,0,.024,.024,.24,y),f(a.gloss,0,.24,0,.014,.014,.28,y);let M=new At(new ln(.17,.016,10,40),a.gloss);M.scale.y=v,M.position.y=.37+.17*v,M.castShadow=!0,y.add(M);for(let E=-3;E<=3;E++){let I=Math.sqrt(1-(E/4)**2);_(a.white,E*.042,.37+.17*v,0,.004,.33*v*I,.004,y),_(a.white,0,.37+.17*v+E*.042*v,0,.33*I,.004,.004,y)}return y},Q=(l,v,b,y,M)=>[0,Math.PI].map((E,I)=>{let L=v+E;return[(I?-1:1)*l.hw*.9,-M+.09+y*Math.max(0,Math.cos(L)),b*Math.sin(L)-y*.35*Math.max(0,Math.cos(L))]}),ht=(l,v,b,y=-.34)=>[Math.PI,0].map((M,E)=>{let I=E?-1:1,L=Math.sin(v+M);return[I*(Math.max(.03,l.bw-l.sw+.1)+.02),y+.22*Math.max(0,L)*b*2.2,.1+b*L]}),Mt=(l,v)=>{let b=new pt;l.add(b);let y=new At(new br([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(M=>new Nt(...M)),48),v?a.white.clone():a.gloss.clone());if(y.material.side=Rn,y.castShadow=y.receiveShadow=!0,b.add(y),p(v?a.gloss:a.white,0,.02,.262,.055,b,[-.55,0,0]),v)for(let M=0;M<20;M++){let E=M*2.4,I=.22*Math.sqrt(M/20);d([a.leaf,a.leaf2,a.carrot,a.cream,a.tom,a.leaf2][M%6],Math.cos(E)*I,.105+.05*(1-M/20),Math.sin(E)*I,.058,.038,.05,b,[E,E*2,0])}return b},dt=(l,v=.2)=>({f:[1,-1].map(b=>[b*(l.hw+v),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35}),Zt=(l,v)=>u(l,.65,v),kt=(l,v=1.1)=>new hn({color:l,emissive:l,emissiveIntensity:v,roughness:.4}),ot={ink:Zt(1315864),red:Zt(11538458),cream:Zt(15853266),white:u(16052974,.45),gold:a.gold,lime:kt(11989018,.55),sole:u(15921388,.5),brown:Zt(5977120),denim:Zt(2902900),stitch:Zt(14721098),matcha:u(9417562,.35,{clearcoat:.5}),coco:Zt(5212725),straw:Zt(14727018),pan:u(1842465,.35,{clearcoat:.5}),yolk:u(16758044,.3,{clearcoat:.7}),skin:Zt(8013092),sage:Zt(8824938),pearl:u(16774890,.25,{clearcoat:.8})},he=(l,v,b,y=.03,M=1)=>{let E=l.S.f,I=1.1*M;for(let L=0;L<40;L++){let N=E(v,b,I);if(N<.002||(I-=N*.8*M,I*M<-.6))break}return I+y*M},bt=(l,v,b,y,M=.03,E=1)=>{let I=[];for(let N=0;N<y.length-1;N++)for(let V=0;V<5;V++){let z=V/5,J=Me(y[N][0],y[N+1][0],z),lt=Me(y[N][1],y[N+1][1],z);I.push([J,lt,he(l,J,lt,M,E)])}let L=y[y.length-1];return I.push([L[0],L[1],he(l,L[0],L[1],M,E)]),x(v,I,b,l.body)},Bt=(l,v,b,y,M=0,E=1)=>{let I=new At(new ln(v,b,12,48),l);return I.rotation.x=Math.PI/2,I.position.y=M,I.scale.y=E,I.castShadow=!0,y.add(I),I},ce=(l,v,b,y,M={})=>{let E=M.hem??.02,I=(L,N,V)=>Dn(L*.95,N-1.24,V-.1)-.34;return w(gn(l.S,M.iso||.022,(L,N,V)=>{let z=Math.min(N-E,I(L,N,V),M.cut?M.cut(L,N,V):1);return[z,null,.014*Fe(.055,.03,z)+(M.bump?M.bump(L,N,V):0)]}),v,b,y,M.marks||[],l.body,M.o)},ue=(l,v,b,y,M={})=>{let E=M.waist??.12;w(gn(l.S,M.iso||.016,(z,J,lt)=>[E-J]),v,M.belt??v,.03,[],l.body,M.o);let I=l.P,L=M.loose||.016,N=gn(I.uL.S,L,(z,J)=>[J+I.A*I.pU+(I.pW?.06:0)]),V=I.pW?gn(I.lL.S,L+(M.flare||0),(z,J)=>[J+(I.B-.03)*I.pW]):null;for(let z of l.limbs)z.leg&&(w(N,v,I.pW?v:b,y,[],z.u,M.o),V&&w(V,v,b,y,[],z.w,M.o))},Gt=(l,v,b,y,M={})=>{let E=l.P,I=M.iso||.02,L=gn(E.uA.S,I,(V,z)=>[z+E.la*E.sU+(E.sW?.06:0)]),N=E.sW?gn(E.lA.S,I,(V,z)=>[z+(E.lb-.04)*E.sW]):null;for(let V of l.limbs)V.arm&&(w(L,v,E.sW?v:b,y,[],V.u,M.o),N&&w(N,M.c2??v,b,y,[],V.w,M.o))},Le=(l,v,b={})=>{let y=l.P.rl,M=b.hi||.05,E=Qi([["e",0,-.012,.07,y*1.1,.078,y*1.6],["c",0,M+.03,-.005,y*.92,0,0,0,y*.92]],.08),I=gn(bs(E,[-y*1.5,-.14,-y*1.5,y*1.5,M+.2,y*2.4],.028),0,(L,N)=>[M-N]);for(let L of l.limbs)if(L.leg){for(let N of L.f.children)N.visible=!1;if(w(I,v,b.trim??v,.02,[],L.f,b.o),d(b.sole||ot.sole,0,-.07,.072,y*1.24,.04,y*1.76,L.f),b.lace)for(let N=0;N<3;N++)x(ot.white,[[-.05,.06-N*.016,.07+N*.052],[0,.072-N*.016,.075+N*.052],[.05,.06-N*.016,.07+N*.052]],.009,L.f);b.tip&&d(ot.sole,0,-.02,.07+y*1.15,y*.72,.042,y*.48,L.f)}},De=(l,v)=>{for(let b of l.limbs)b.arm&&v(b.hand,b.s,b)},Je=(l,v)=>{for(let b of l.limbs)b.leg&&v(b)},X=l=>{let v=new pt;return l.headG.add(v),v},zt=(l,v,b,y,M,E,I,L)=>{let N=new pt;N.position.set(b,y,M),L&&N.rotation.set(...L),I.add(N);for(let V=0;V<5;V++){let z=V/5*6.283;d(l,Math.cos(z)*E*.6,Math.sin(z)*E*.6,0,E*.48,E*.48,E*.16,N)}return d(v,0,0,E*.12,E*.26,E*.26,E*.18,N),N},ct=(l,v,b={})=>(y,M)=>{let E=Math.sin(y*2.2)*M;return{at:[.012*E,.69+.01*E,0],f:[1,-1].map(I=>[I*(l.hw+.05),-.6,0]),h:v(y,M,E),ep:b.ep||[[.8,-.8,-.1],[-.8,-.5,-.4]],b:[0,.03+.03*E,.015*E],hr:[-.04,-.08+.04*Math.sin(y*.9)*M,.05+.03*E],mo:b.mo??.08}},_t=l=>-Math.max(.04,l.bw-l.sw+.08),Vt=l=>Math.max(0,l.bd-.34),Wt=(l,v,b={})=>{let y=new pt;return l.add(y),f(v,0,0,0,.088,.07,.2,y),f(a.clear,0,.03,0,.098,.072,.27,y).castShadow=!1,b.foam&&f(ot.cream,0,.105,0,.09,.088,.035,y),Bt(ot.white,.098,.008,y,.165),b.straw&&f(b.straw,.02,.2,0,.012,.012,.3,y,[0,0,-.15]),y},we={hoodie:{top:1,sl:2,pl:2,hem:()=>-.06,no:"crown phones cape glasses",noShades:1,head:l=>l?{}:{band:null,hood:1513243,rim:2434347},wear(l){let v=(b,y,M)=>M>0?.02*Fe(.03,0,Math.max(Math.abs(b)-.21+.25*Math.max(0,y-.15),Math.abs(y-.17)-.11)):0;ue(l,6974323,4868946,.04,{loose:.03}),ce(l,1513243,789519,.05,{hem:-.06,iso:.032,bump:v,marks:[{c:[0,.43,l.bd],r:[1,0,0],u:[0,1,0],s:.075},{c:[0,.56,-l.P.cw],r:[-1,0,0],u:[0,1,0],s:.14}]}),Gt(l,1513243,789519,.045,{iso:.03});for(let b of[1,-1]){bt(l,ot.red,.011,[[b*.07,.86],[b*.095,.7],[b*.105,.52]],.05);let y=.5;d(ot.red,b*.105,y,he(l,b*.105,y,.05),.016,.026,.016,l.body)}Je(l,b=>x(ot.red,[[b.s*(l.P.rl*1.34+.02),-.02,0],[b.s*(l.P.rl*1.16+.03),-l.P.A*.5,0],[b.s*(l.P.rl*.98+.03),-l.P.A,0]],.012,b.u)),Le(l,11538458,{lace:1,hi:.06})},pose:l=>ct(l,(v,b,y)=>[[.27+.05*Math.sin(v*7)*b,.34,.16],[_t(l),-.36,.18+Vt(l)]])},matcha:{top:1,sl:.55,pl:2,hem:l=>l.form>3?.22:.4,wt:l=>l.form>3?.24:.3,no:"",head:()=>({band:15853266}),wear(l){let v=l.form>3,b=v?.22:.4;ue(l,8166750,6982222,.03,{waist:v?.24:.3,belt:6982222}),ce(l,10139774,15853266,.02,{hem:b}),Gt(l,10139774,15853266,.022),Le(l,16052196,{trim:8824938,hi:.09,sole:ot.cream}),bt(l,ot.cream,.01,[[-.18,.62],[0,.55],[.18,.62]],.035),p(ot.cream,0,.68,he(l,0,.68,.032),.045,l.body),zt(ot.pearl,ot.yolk,-.4,.36,.22,.075,X(l),[0,-.7,0])},prop(l){let v=Wt(l.hold,ot.matcha,{foam:1,straw:ot.sage});v.position.set(0,.03,.12),p(ot.cream,0,.02,.094,.032,v);let b=new pt;b.position.set(-l.sw-.42,.22,-.15),l.props.add(b),f(ot.sage,0,0,0,.17,.17,.8,b,[0,0,Math.PI/2]).position.y=-.05;for(let y of[1,-1])f(ot.cream,y*.22,-.05,0,.176,.176,.05,b,[0,0,Math.PI/2]);b.scale.setScalar(.7),b.position.y=.155},pose:l=>ct(l,(v,b,y)=>[[.16,.02+.03*y,.34+Vt(l)*.8],[_t(l),-.38,.16]],{ep:[[.9,-.8,-.2],[-.9,-.3,-.5]]})},cafe:{top:1,sl:2,pl:2,hem:()=>0,no:"crown phones",head:()=>({band:null}),wear(l,v){let b=l.P;ue(l,3877410,2891545,.03),ce(l,15787992,14273461,.012,{hem:0,o:{pat:"bc=mix(bc,vec3(.45,.05,.06),step(.62,sin(vB.y*62.))*step(vE,9.));"}}),Gt(l,15787992,14273461,.02,{o:{pat:"bc=mix(bc,vec3(.45,.05,.06),step(.62,sin(vB.y*62.)));"}});let y=l.bw*.82+.03;w(gn(l.S,.046,(E,I,L)=>[Math.min(L-.02,I+.16,Me(y,.17,Fe(.52,.66,I))-Math.abs(E),.8-I)]),2902900,2375786,.016,[{c:[0,.66,l.bd*.9],r:[1,0,0],u:[0,1,0],s:.062}],l.body,{pat:"bc*=.90+.16*fract(sin(dot(floor(vB.xy*130.),vec2(12.9,78.2)))*43758.5);"}),bt(l,ot.stitch,.0045,[[-l.bw*.42,.34],[l.bw*.42,.34]],.056);for(let E of[1,0,-1])bt(l,ot.stitch,.0045,[[E*l.bw*.42,.34],[E*l.bw*.4,.1]],.056);for(let E of[1,-1])bt(l,ot.brown,.02,[[E*.15,.79],[E*.19,.9]],.045),d(a.gold,E*.145,.765,he(l,E*.145,.765,.055),.02,.02,.012,l.body);if(!v){let E=X(l);E.position.set(.1,.47,-.03),E.rotation.z=-.2,d(ot.red,0,.03,0,.4,.11,.39,E),d(ot.red,.06,.06,0,.33,.1,.33,E),f(ot.red,.03,.17,0,.014,.02,.07,E)}let M=X(l);Bt(ot.red,.43,.075,M,-.53,.96).rotation.x=Math.PI/2+.14,_(ot.red,.17,-.72,.45,.15,.3,.045,M,[-.12,.25,.18]),_(ot.red,.05,-.7,.48,.13,.24,.045,M,[-.12,.1,-.16]),Le(l,5977120,{hi:.05,trim:3874832})},prop(l){let v=l.hold,b=new pt;b.position.set(0,.03,.13),v.add(b),f(ot.white,0,.02,0,.105,.072,.12,b);let y=new At(new ln(.045,.012,8,24),ot.white);y.position.set(.11,.02,0),b.add(y),f(ot.white,0,-.05,0,.15,.12,.018,b),f(ot.brown,0,.078,0,.098,.098,.008,b),p(ot.cream,0,.086,0,.055,b,[-Math.PI/2,0,0])},pose:l=>ct(l,(v,b,y)=>[[.17,.06+.02*y,.36+Vt(l)*.8],[_t(l),-.38,.16]],{ep:[[.9,-.8,-.2],[-.9,-.3,-.5]]})},avo:{top:1,sl:2,pl:2,hem:()=>-.2,no:"crown phones cape bow medal",noShades:1,head:l=>l?{}:{band:null,hood:4156194,rim:13229178},wear(l,v){let y=l.bw,M="bc*=.86+.24*ns2(vB*16.);",E={mat:{roughness:.8}};ue(l,4156194,4156194,0,{loose:.03});let I=.36,L=y*.8;ce(l,4156194,4156194,0,{hem:-.19,iso:.04,o:{pat:`if(vO.z>.02){float q=length(vec2(vB.x/${L.toFixed(3)},(vB.y-${I})/${.44}));bc=mix(vec3(.80,.84,.34),bc,smoothstep(.97,1.0,q));bc=mix(vec3(.93,.90,.55),bc,smoothstep(.70,.95,q));}`}}),Gt(l,4156194,3035158,.03,{iso:.03}),Le(l,3035158,{sole:ot.brown,hi:.07});let V=.15+.1*(y-.26),z=.3;if(d(ot.skin,0,z,he(l,0,z,.01),V,V*1.12,.1,l.body),d(a.glint,-V*.35,z+V*.45,he(l,0,z,.098),.022,.034,.006,l.body,[0,0,.5]),!v){let J=X(l);f(ot.brown,0,.54,-.02,.026,.034,.13,J),d(a.leaf2,.11,.62,-.02,.13,.028,.065,J,[0,.2,.35])}},pose:l=>ct(l,(v,b,y)=>[[.34,.3+.05*Math.sin(v*6)*b,.08],[-.34,.3-.05*Math.sin(v*6)*b,.08]],{ep:[[1,-.6,-.2],[-1,-.6,-.2]],mo:.12})},sea:{top:1,sl:.8,pl:1.7,hem:()=>.06,no:"glasses phones crown",noShades:1,head:()=>({band:null}),wear(l,v){let b=(M,E,I)=>`{vec2 q=vec2(vB.x+vB.z*.6,vB.y)*${I};vec2 c=floor(q);vec2 f=fract(q)-.5-(.22*(vec2(fract(sin(dot(c,vec2(12.9,78.2)))*43758.5),fract(sin(dot(c,vec2(39.3,11.1)))*24634.6))-.5));float an=atan(f.y,f.x),R=length(f),pt=.27+.09*cos(an*5.);bc=mix(${M},bc,smoothstep(pt-.03,pt+.02,R));bc=mix(${E},bc,smoothstep(.075,.095,R));}`;ue(l,1006179,14921802,.035,{loose:.065,flare:.01,waist:.14,belt:14921802,o:{pat:"{float y=vB.y*11.;float b=fract(y),n=mod(floor(y),3.);float a=atan(vB.x,vB.z)*4.;if(n<.5)bc=mix(vec3(.80,.48,.10),bc,smoothstep(.10,.16,abs(b-.5-.22*abs(fract(a)*2.-1.)+.11)));else if(n<1.5)bc=mix(vec3(.90,.82,.62),bc,smoothstep(.16,.20,length(vec2(fract(a)-.5,(b-.5)*.9))));else bc=mix(vec3(.80,.48,.10),bc,step(.08,abs(b-.5)));}"}}),ce(l,12986930,10229280,.012,{hem:.06,iso:.036,cut:(M,E,I)=>I>.05?Math.abs(M)+.3*(.58-E)+(E<.58?.5:0)-0:1,o:{pat:b("vec3(.96,.88,.70)","vec3(.93,.60,.12)","5.6")}}),Gt(l,12986930,10229280,.02,{iso:.036,o:{pat:b("vec3(.96,.88,.70)","vec3(.93,.60,.12)","5.6")}}),bt(l,ot.red,.007,[[0,.58],[0,.08]],.048);for(let M of[.48,.34,.2])d(ot.pearl,.012,M,he(l,0,M,.055),.018,.018,.009,l.body);let y=X(l);l.nap||nt(y,a.black,a.gold),zt(ot.pearl,ot.yolk,.36,.4,.17,.11,y,[-.1,.55,0]),zt(a.heart,ot.yolk,.47,.26,.12,.07,y,[0,.8,0])},prop(l){let v=l.hold,b=new pt;b.position.set(0,.05,.13),v.add(b),d(ot.coco,0,0,0,.15,.165,.15,b),f(ot.cream,0,.125,0,.088,.11,.05,b),f(a.clear,0,.153,0,.07,.07,.004,b),f(a.gloss,.03,.24,0,.012,.012,.22,b,[0,0,-.2]),zt(ot.pearl,ot.yolk,-.07,.16,.05,.055,b,[-.8,0,0])},pose:l=>ct(l,(v,b,y)=>[[.2,.04+.02*y,.34+Vt(l)*.8],[-.34,.3+.04*Math.sin(v*5)*b,.1]],{ep:[[.9,-.8,-.2],[-1,-.5,-.2]],mo:.12})},chef:{top:1,sl:2,pl:2,hem:()=>-.06,no:"crown phones",head:()=>({band:16052974}),wear(l,v){ue(l,1776416,1776416,0,{loose:.028,o:{pat:"{float a=atan(vB.x,vB.z)*.12;vec2 q=floor(vec2(a*52.,vB.y*34.));bc=mix(bc,vec3(.62),.55*mod(q.x+q.y,2.));}"}}),ce(l,16052974,11538458,.02,{hem:-.06,iso:.032}),Gt(l,16052974,11538458,.03,{iso:.026}),bt(l,ot.red,.009,[[.15,.8],[.16,.55],[.17,0]],.044);for(let y of[.6,.46,.32,.18])for(let M of[-.05,.1])d(a.black,M,y,he(l,M,y,.044),.02,.02,.012,l.body);p(ot.red,-.17,.62,he(l,-.17,.62,.038),.035,l.body,[0,-.3,0]);let b=X(l);Bt(ot.red,.42,.062,b,-.53,.96).rotation.x=Math.PI/2+.14;for(let y of[1,-1]){let M=new At(new $n(.075,.21,14),ot.red);M.position.set(y*.09,-.66,.47),M.rotation.z=y*.45,M.castShadow=!0,b.add(M)}if(d(ot.red,0,-.58,.48,.06,.055,.05,b),!v){let y=X(l);y.position.set(0,.42,-.05),y.rotation.set(-.08,0,.05),f(ot.white,0,.07,0,.285,.275,.2,y,null,40),d(ot.white,0,.25,0,.35,.15,.34,y);for(let M=0;M<7;M++){let E=M/7*6.283;d(ot.white,Math.cos(E)*.22,.24,Math.sin(E)*.21,.17,.16,.17,y)}Bt(ot.red,.283,.012,y,.02)}Le(l,1776416,{hi:.04})},prop(l){let v=l.hold,b=new pt;b.position.set(0,.02,.05),b.rotation.set(.1,0,0),v.add(b),f(ot.pan,0,0,.13,.02,.024,.3,b,[Math.PI/2,0,0]),f(ot.pan,0,.01,.46,.2,.17,.05,b,null,40),Bt(ot.pan,.2,.012,b,.035).position.z=.46;let y=new pt;y.position.set(0,.05,.46),b.add(y),d(ot.pearl,0,0,0,.13,.014,.115,y),d(ot.pearl,.07,0,.05,.07,.012,.06,y),d(ot.yolk,-.01,.018,0,.05,.034,.05,y),l.egg=y},pose:l=>{let v=ct(l,(b,y,M)=>{let E=b*.55%1;return[[.24,-.02+.1*(y*Fe(0,.12,E)*Fe(.34,.16,E)),.26+Vt(l)*.8],[_t(l),-.38,.16]]},{ep:[[.9,-.8,-.3],[-.9,-.3,-.5]]});return(b,y)=>{let M=b*.55%1,E=ai((M-.12)/.42,0,1)*y;return l.egg&&(l.egg.position.y=.05+2*E*(1-E),l.egg.rotation.x=E*Math.PI*2),v(b,y)}}},muay:{top:0,sl:0,pl:.72,hem:()=>9,wt:()=>.19,no:"crown phones cape",head:()=>({band:null}),wear(l,v,b){ue(l,11799832,15774760,.05,{loose:.06,waist:.17,belt:15774760,iso:.03,o:{mat:{roughness:.32,sheen:.6,clearcoat:.25}}}),p(a.gold,0,0,he(l,0,0,.035),.085,l.body),Je(l,I=>{x(a.gold,[[I.s*(l.P.rl*1.36+.05),.02,0],[I.s*(l.P.rl*1.28+.065),-l.P.A*.35,0],[I.s*(l.P.rl*1.16+.07),-l.P.A*.66,0]],.016,I.u);for(let L=0;L<4;L++)Bt(ot.white,l.P.rl*.86+.03,.02,I.w,-l.P.B+.06+L*.03)});for(let I of l.limbs)I.arm&&(Bt(ot.red,l.P.ra*1.12+.035,.024,I.u,-l.P.la*.48),Bt(a.gold,l.P.ra*1.12+.036,.01,I.u,-l.P.la*.48+.03));let M=X(l),E=[];for(let I=0;I<=40;I++){let L=I/40*6.283,N=Math.sin(L)*.49,V=Math.cos(L)*.46;E.push([N,.268+.1*V-.06*Math.abs(N),V])}if(!v){let I=E.map(([L,N,V])=>[L*.99,N+.045,V*.99]);x(ot.red,E,.036,M),x(a.gold,I,.016,M),x(a.gold,E.map(([L,N,V])=>[L*1.02,N-.042,V*1.02]),.012,M),x(ot.red,[[0,.22,-.47],[.03,.18,-.62],[.05,0,-.68],[.03,-.16,-.66]],.03,M),d(a.gold,.03,-.2,-.66,.035,.06,.035,M);for(let L of[-1,0,1])d(a.gold,L*.11,.3+(L?0:.012),.475-Math.abs(L)*.02,.03,.038,.016,M)}["fit","ready","cheer","hiit","run","other","dance"].includes(b)&&De(l,(I,L)=>{d(a.gloss,0,-.03,.02,.155,.165,.165,I),d(a.gloss,L*-.1,0,.1,.06,.09,.06,I),f(ot.white,0,.12,0,.105,.115,.08,I),p(a.gold,0,-.03,.183,.055,I)})},pose:l=>(v,b)=>{let y=Math.abs(Math.sin(v*4.5))*b,M=Math.sin(v*4.5)*b,E=.32+Vt(l);return{at:[.02*M,.67+.035*y,0],f:[[l.hw+.08,-.58,.14],[-l.hw-.08,-.58,-.12]],h:[[0,.1+.02*M,E],[.02,.04-.02*M,E-.02]],ep:[[.95,-.7,-.3],[-.95,-.7,-.3]],b:[.06,.1*M,0],hr:[0,-.06,.03*M],mo:.05}}},night:{top:1,sl:2,pl:2,hem:()=>0,no:"glasses crown",noShades:1,head:()=>({band:2105639}),wear(l,v){let b=l.P;ue(l,1052950,1052950,0,{loose:.014}),ce(l,2369070,11989018,.014,{hem:0,iso:.03,o:{mat:{roughness:.38,sheen:.5},pat:"{float d=vB.y-.44-.30*abs(vB.x);bc=mix(bc,vec3(.47,.86,.03),smoothstep(-.008,.008,d));}"}}),Gt(l,2369070,11989018,.02,{iso:.024,o:{mat:{roughness:.38}}});for(let M of[1,-1])bt(l,a.glint,.012,[[-l.bw*.8,.3],[0,.3],[l.bw*.8,.3]],.04,M);bt(l,a.steel,.008,[[0,.84],[0,.02]],.04),p(a.glint,-.17,.38,he(l,-.17,.4,.04),.038,l.body,[0,-.3,0]),Je(l,M=>{x(ot.lime,[[M.s*(b.rl*1.34+.014),0,0],[M.s*(b.rl*1.16+.018),-b.A*.5,0],[M.s*(b.rl*.98+.018),-b.A,0]],.01,M.u),x(ot.lime,[[M.s*(b.rl*.98+.018),0,0],[M.s*(b.rl*.74+.022),-b.B+.05,0]],.01,M.w)});let y=l.limbs[2];if(Bt(ot.lime,b.ra*1.1+.05,.022,y.u,-b.la*.5),De(l,(M,E,I)=>{E>0&&(Bt(a.black,b.ra*.92+.045,.02,I.w,-b.lb+.05),_(kt(3725823,.9),0,-b.lb+.05,b.ra*.92+.07,.07,.06,.012,I.w))}),!l.nap){let M=X(l),E=new At(new Ki(.475,40,14,Math.PI*.5-.95,1.9,Math.PI*.5-.3,.36),u(16734751,.08,{clearcoat:1,metalness:.55,side:Rn}));E.position.set(0,-.015,.065),E.scale.set(1,1,1.02),E.castShadow=!0,M.add(E);let I=[];for(let L=-9;L<=9;L++){let N=L/9*.95;I.push([Math.sin(N)*.478*Math.cos(.3),-.015+.475*Math.sin(.3),.065+Math.cos(N)*.485*Math.cos(.3)])}x(a.black,I,.016,M)}Le(l,11989018,{trim:1315864,lace:1,hi:.05})},pose:l=>(v,b)=>{let y=v*6*b+.6;return{at:[0,.7+.035*Math.abs(Math.sin(y)),0],f:Q(l,y,.1,.17,.7),h:ht(l,y,.2,-.22),b:[.05,.07*Math.sin(y),0],hr:[-.03,-.06,.02*Math.sin(y)],mo:.09}}},racer:{top:1,sl:2,pl:2,hem:()=>-.2,no:"",noShades:0,head:()=>({band:1315864}),wear(l,v){let b=l.P,y={mat:{roughness:.42,sheen:.4,clearcoat:.2},pat:`{float a=abs(vB.x);float s=${(l.bw*.62).toFixed(3)}+.10*sin(vB.y*3.);bc=mix(bc,vec3(.012,.012,.016),smoothstep(s-.006,s+.006,a));bc=mix(bc,vec3(.88),smoothstep(.022,.016,abs(a-s)));float h=vB.y-.60;bc=mix(bc,vec3(.88),smoothstep(.044,.038,abs(h))*step(a,s));}`};ue(l,11799832,1315864,.03,{loose:.02,o:{mat:{roughness:.42,clearcoat:.2}}}),ce(l,11799832,11799832,0,{hem:-.19,iso:.026,o:y}),Gt(l,11799832,1315864,.03,{iso:.02,o:{mat:{roughness:.42,clearcoat:.2}}}),w(gn(l.S,.04,(E,I)=>[.042-Math.abs(I-.17)]),1315864,1315864,0,[],l.body),_(a.steel,0,.17,he(l,0,.17,.05),.11,.075,.025,l.body),bt(l,a.steel,.007,[[0,.88],[0,.24]],.034),p(a.gold,.14,.44,he(l,.14,.44,.032),.05,l.body,[0,.2,0]),_(ot.white,-.14,.44,he(l,-.14,.44,.03),.13,.055,.01,l.body,[0,-.25,0]),_(ot.red,-.14,.44,he(l,-.14,.44,.036),.09,.016,.008,l.body,[0,-.25,0]),Je(l,E=>x(ot.white,[[E.s*(b.rl*1.34+.014),0,0],[E.s*(b.rl*1.16+.02),-b.A*.5,0],[E.s*(b.rl*.98+.02),-b.A,0]],.018,E.u));for(let E of l.limbs)E.arm&&(x(ot.white,[[E.s*(b.ra*1.22+.012),0,0],[E.s*(b.ra+.02),-b.la,0]],.015,E.u),Bt(ot.ink,b.ra*.9+.03,.026,E.w,-b.lb+.05));let M=X(l);Bt(ot.ink,.41,.055,M,-.55,.95),Le(l,1315864,{hi:.11,trim:11538458,sole:ot.ink})},prop(l){let v=new pt,b=1;v.position.set(-Math.max(l.bw,l.sw)-.2,.24,.2),v.rotation.set(-.15,-.45,.1),v.scale.setScalar(.88),l.body.add(v),d(a.gloss,0,0,0,.25,.25,.28,v),d(a.gloss,0,-.1,.08,.22,.16,.24,v),d(u(1381916,.05,{clearcoat:1,metalness:.6}),0,.03,.07,.235,.095,.235,v),x(ot.white,[[0,.252,.12],[0,.256,0],[0,.2,-.2]],.022,v);for(let y of[1,-1])x(a.gold,[[y*.06,.238,.14],[y*.06,.246,0],[y*.06,.19,-.2]],.01,v),f(a.steel,y*.245,.03,.04,.035,.035,.02,v,[0,0,Math.PI/2]);p(ot.white,0,-.13,.318,.055,v)},pose:l=>ct(l,(v,b,y)=>[[.25,.38+.03*y,.16],[-Math.max(l.bw-l.sw,0)-.26,-.3,.26]],{ep:[[.9,-.7,-.1],[-1,.2,-.4]]})},champ:{top:1,sl:2,pl:2,hem:()=>.04,no:"phones cape medal crown",noShades:0,head:()=>({band:14721056}),wear(l,v,b){let y=l.P,M={mat:{roughness:.25,sheen:.8,clearcoat:.35}};ue(l,16052974,14721056,.03,{loose:.03}),ce(l,11799832,15774760,.046,{hem:.04,iso:.036,marks:[],o:{...M,pat:"{float a=abs(vB.x);bc=mix(vec3(.80,.46,.04),bc,smoothstep(.0,.008,abs(vB.y-.62-.5*a)-.030));}"}}),Gt(l,14721056,11799832,.04,{iso:.03,o:M}),bt(l,a.gold,.009,[[0,.88],[0,.22]],.046),p(a.gold,0,.58,he(l,0,.58,-.05,-1),.13,l.body,[0,Math.PI,0]),w(gn(l.S,.05,(L,N)=>[.068-Math.abs(N-.13)]),1315864,15774760,.01,[],l.body);let E=he(l,0,.13,.055),I=new pt;I.position.set(0,.13,E),l.body.add(I),f(a.gold,0,0,0,.165,.175,.035,I,[Math.PI/2,0,0],48),Bt(a.gold,.15,.014,I).rotation.x=0,f(a.gloss,0,0,.016,.125,.125,.012,I,[Math.PI/2,0,0],48),p(a.gold,0,0,.026,.082,I);for(let L of[1,-1]){let N=L*Math.min(.3,l.bw*.78),V=he(l,N,.13,.05);f(a.gold,N,.13,V,.075,.082,.03,l.body,[Math.PI/2,0,-L*.5]),d(a.heart,N+L*.008,.13,V+.02,.03,.03,.014,l.body)}if(!v){let L=X(l);for(let N of[1,-1])for(let V=0;V<8;V++){let z=.3+V*.26,J=Math.sin(z)*.5,lt=Math.cos(z)*.47,Pt=.3+.1*lt-.05*J;d(a.gold,N*J,Pt+.03,lt,.028,.07,.016,L,[-.5,N*z,N*-.75]),d(a.gold,N*J*1.01,Pt-.035,lt*1.01,.026,.058,.015,L,[.5,N*z,N*-2.1])}d(a.heart,0,.33,.49,.04,.046,.022,L)}if(Le(l,14721056,{lace:1,hi:.08,o:M}),b==="fit")for(let L=0;L<9;L++){let N=new ei;for(let z=0;z<8;z++){let J=z*Math.PI/4,lt=z%2?.28:1;N[z?"lineTo":"moveTo"](Math.sin(J)*lt,Math.cos(J)*lt)}let V=new At(new oi(N,{depth:.1,bevelEnabled:!1}),a.spark);V.userData={orb:L/9,s:.055+.03*(L%3)},Lt.add(V)}},pose:l=>ct(l,(v,b,y)=>[[.34,.32+.04*Math.sin(v*3)*b,.06],[_t(l)-.04,-.34,.2]],{ep:[[1,-.4,-.3],[-1,.1,-.5]],mo:.11})}};function un(l,v,b,y){v.wear(l,y,b),b==="fit"&&v.prop&&(l.hold=new pt,l.limbs[0].hand.add(l.hold),v.prop(l))}let vn={cheer:l=>(v,b)=>{let y=v*5.4,M=Math.abs(Math.sin(y))*b,E=l.la+l.lb,I=.1*Math.sin(y*2)*b;return{at:[0,.69+.15*M,0],f:[1,-1].map(L=>[L*(l.hw+.06+.06*M),-.6+.05*M,-.06*M]),fp:[.5*M,.5*M],h:[1,-1].map(L=>[L*(.36+I*L),E*.74,.1]),ep:[[1,-.3,-.2],[-1,-.3,-.2]],b:[-.05,.08*Math.sin(y/2)*b,0],hr:[-.1,-.04,.08*Math.sin(y/2)*b],mo:.14}},hungry:l=>{P(l,1.5,1.5);let v=Mt(l.props),b=.5+.78*l.bd,y=.74;return(M,E)=>{let I=Math.sin(M*1.3)*E,L=Math.max(0,Math.sin(M*.7))**4*E;return v.position.set(0,y+.05*L,b),v.rotation.set(.34,0,.05*I),{at:[0,.24,-.16],...dt(l),h:[],ha:[1,-1].map(N=>[N*.25,y+.01+.05*L,b-.06]),ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,0,.03*I],hr:[-.06-.08*L,0,.17],slow:1,mo:-.02}}},full:l=>{P(l,1.5,1.5);let v=l.props,b=new pt;b.position.set(-.98,0,.74),b.rotation.y=.3,v.add(b),f(a.gloss,0,.17,0,.18,.14,.34,b),p(a.white,0,.17,.172,.08,b,[.12,0,0]);for(let E=0;E<6;E++)_(a.fry,Math.cos(E*2.4)*.09,.36,Math.sin(E*2.4)*.09,.042,.26,.042,b,[.15*Math.sin(E),E,.15*Math.cos(E)]);let y=f(a.white,.96,.025,.76,.25,.19,.04,v);d(a.cream,.92,.06,.76,.13,.02,.03,v,[0,.5,0]),d(a.crisp,1.02,.07,.72,.06,.045,.05,v);let M=new pt;return M.position.set(.62,0,1.12),v.add(M),f(a.tea,0,.1,0,.12,.105,.16,M),f(a.clear,0,.22,0,.145,.105,.42,M).castShadow=!1,f(a.gloss,.04,.42,0,.016,.016,.38,M,[0,0,-.2]),(E,I)=>{let L=Math.sin(E*1.5)*I;return{at:[0,.25,-.1],R:[-.2,0,0],...dt(l,.24),h:[1,-1].map((N,V)=>[-N*(l.sw*.88-.2),-.42+.02*(V?L:-L),l.bd+.1+.03*L]),ep:[[1,.1,-.1],[-1,.1,-.1]],hr:[.06,.05,-.07+.03*L],slow:1,mo:.02+.05*Math.max(0,L),breathe:.03*L,tail:.2}}},eat:l=>{P(l,1.5,1.5);let v=Mt(l.props,1),b=.46+.8*l.bd,y=.66,M=new pt;l.props.add(M),f(a.steel,0,.1,0,.012,.015,.36,M),_(a.steel,0,.3,0,.075,.035,.013,M);for(let E=0;E<3;E++)_(a.steel,-.026+E*.026,.35,0,.011,.08,.011,M);return d(a.leaf,0,.41,0,.06,.05,.055,M),d(a.leaf2,.03,.44,.01,.04,.035,.04,M),(E,I)=>{let L=I?Fe(-.2,.7,Math.sin(E*1.9)):.6;v.position.set(-.12,y,b),v.rotation.set(.26,0,0);let N=[Me(.3,.24,L),Me(y+.12,1.02,L),Me(b+.02,.62+.3*l.bd,L)];return M.position.set(N[0]-.03,N[1],N[2]+.06),M.rotation.set(Me(.5,-.1,L),0,Me(.9,.42,L)),{at:[0,.24,-.16],...dt(l),h:[],ha:[N,[-.34,y-.02,b-.04]],ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,.04*L,0],hr:[-.02+.05*L,-.04,.05*Math.sin(E*1.9)*I],mo:L>.8?.1*Math.abs(Math.sin(E*11)):.03}}},run:l=>(v,b)=>{let y=v*9.5*b+.6,M=Q(l,y,.34,.3,.7);return{at:[0,.7+.07*Math.abs(Math.sin(y))*1,0],f:M,fp:[0,Math.PI].map(E=>.7*Math.max(0,-Math.sin(y+E))-.2),h:ht(l,y,.3,-.26),b:[.15,.1*Math.sin(y),0],hr:[-.08,-.1,0],mo:.1,lines:1}},walk:l=>{let v=new pt;return l.limbs[2].hand.add(v),f(a.gloss,0,-.02,.03,.055,.055,.22,v),f(a.white,0,.11,.03,.035,.045,.05,v),(b,y)=>{let M=b*4.6*y+.6;return{at:[0,.7+.025*Math.abs(Math.sin(M)),0],f:Q(l,M,.22,.13,.7),h:ht(l,M,.16,-.42),b:[.03,.07*Math.sin(M),.02*Math.sin(M)],hr:[0,-.1,.04*Math.sin(M)]}}},hike:l=>{let v=new pt;v.position.set(0,.52,-Math.max(l.bd,.32)*.9-.1),l.body.add(v),d(a.gloss,0,0,0,.3,.36,.18,v),d(a.red,0,-.1,-.13,.2,.16,.09,v);let b=f(a.fry,0,.38,0,.09,.09,.58,v,[0,0,Math.PI/2]);for(let E of[1,-1])x(a.red,[[E*.2,.22,.02],[E*.24,.36,.3],[E*.25,.18,.52+(l.form===5?.1:0)]],.022,v);let y=new pt;l.props.add(y),f(a.wood,0,0,0,.02,.024,1.35,y),d(a.wood,0,.68,0,.035,.035,.035,y);let M=d(a.steel,-.95,.07,.55,.2,.13,.16,l.props);return d(a.leaf,.95,.1,-.55,.16,.16,.16,l.props),d(a.leaf2,1.1,.07,-.45,.11,.11,.11,l.props),(E,I)=>{let L=E*4.2*I+.6,N=l.sw+.3,V=.28+.12*Math.sin(L+Math.PI);return y.position.set(N,.66,V),y.rotation.x=-.14*Math.sin(L),{at:[0,.7+.03*Math.abs(Math.sin(L)),0],f:Q(l,L,.22,.22,.7),h:[[0,0,0],ht(l,L,.16,-.4)[1]],ha:[[N,1.08,V+.02],null],b:[.1,.06*Math.sin(L),0],hr:[-.06,-.1,0]}}},stairs:l=>{for(let v=0;v<3;v++){let b=_(v%2?a.mat:a.gloss,0,.07+.14*v,.3+.34*v,1.1,.14*(v*2+1)*0+.14,.34,l.props);v&&_(a.mat,0,.07*v,.3+.34*v,1.1,.14*v,.34,l.props),b.castShadow=!0}return(v,b)=>{let y=v*5*b+.9,M=[0,Math.PI].map((E,I)=>{let L=.5+.5*Math.sin(y+E);return[(I?-1:1)*l.hw*.9,.09+.3*Fe(.25,.7,L),-.14+.48*L]});return{at:[0,.78+.05*Math.sin(y*2),.04],f:[],fa:M,h:ht(l,y,.24,-.28),b:[.14,.07*Math.sin(y),0],hr:[-.05,-.1,0],mo:.08}}},ellip:l=>{let v=l.props,b=l.bd;_(a.mat,0,.05,.05,.9,.08,1.9,v),f(a.gloss,0,.34,.78,.3,.3,.14,v,[0,0,Math.PI/2]),f(a.black,0,.34,.78,.18,.18,.17,v,[0,0,Math.PI/2]),f(a.steel,0,.9,.82,.035,.035,1.05,v),_(a.black,0,1.45,.8,.32,.2,.04,v,[-.4,0,0]);let y=[1,-1].map(E=>{let I=new pt;return I.position.set(E*(l.sw+.16),.35,.74),v.add(I),f(a.steel,0,.55,0,.024,.024,1.1,I),f(a.black,0,1.06,0,.034,.034,.22,I),I}),M=[1,-1].map(()=>_(a.black,0,0,0,.22,.05,.42,v));return(E,I)=>{let L=E*5*I+.6,N=[0,Math.PI].map((z,J)=>{let lt=L+z;return[(J?-1:1)*l.hw*.95,.3+.1*Math.sin(lt),.02+.26*Math.cos(lt)]});N.forEach((z,J)=>M[J].position.set(z[0],z[1]-.11,z[2]+.05));let V=y.map((z,J)=>{let lt=.2*Math.cos(L+(J?0:Math.PI))-.22-.1*b;return z.rotation.x=lt,[z.position.x,.35+1.05*Math.cos(lt),.74+1.05*Math.sin(lt)]});return{at:[0,.9+.02*Math.sin(L*2),0],f:[],fa:N,h:[],ha:V,b:[.06,.08*Math.cos(L),0],hr:[0,-.1,0]}}},bike:l=>{let v=l.props,b=.46+.4*l.bd,y=.2+.36*l.bw;for(let N of[-.72,.8]){let V=new pt;V.position.set(0,.34,N),v.add(V);let z=new At(new ln(.31,.03,12,48),a.black);z.rotation.y=Math.PI/2,z.castShadow=!0,V.add(z);for(let J=0;J<6;J++)f(a.steel,0,0,0,.006,.006,.6,V,[J*Math.PI/6,0,0],6);l.w=[...l.w||[],V]}let M=(N,V,z=.028,J=a.gloss)=>x(J,[N,[(N[0]+V[0])/2,(N[1]+V[1])/2,(N[2]+V[2])/2],V],z,v);M([0,.34,.1],[0,.84,-.14]),M([0,.34,.1],[0,.34,-.72]),M([0,.34,-.72],[0,.74,-.1],.02),M([0,.34,.1],[0,.9,.58]),M([0,.78,-.11],[0,.94,.56]),M([0,.34,.8],[0,1.12,.55],.024),M([-y,1.16,b],[y,1.16,b],.022,a.black),M([0,1.12,.55],[0,1.16,b],.022,a.black),d(a.black,0,.86,-.12,.17,.05,.22,v);let E=new pt;E.position.set(0,.34,.1),v.add(E);let I=new At(new ln(.1,.018,8,28),a.steel);I.rotation.y=Math.PI/2,E.add(I);let L=[1,-1].map(N=>_(a.black,N*(l.hw+.02),0,0,.18,.035,.14,v));return(N,V)=>{let z=N*6*V+.4;for(let lt of l.w)lt.rotation.x=z*1.6;E.rotation.x=z;let J=[0,Math.PI].map((lt,Pt)=>{let Ot=z+lt,Xt=.34+.13*Math.cos(Ot),Kt=.1+.13*Math.sin(Ot);return L[Pt].position.y=Xt,L[Pt].position.z=Kt,[L[Pt].position.x,Xt+.1,Kt-.05]});return{at:[0,.95,-.13],f:[],fa:J,fy:0,fp:[.1,.1],h:[],ha:[[y-.04,1.22,b-.03],[-y+.04,1.22,b-.03]],b:[.26,0,.03*Math.sin(z)],hr:[-.2,-.14,0],mo:.09}}},gym:l=>{let v=new pt;l.props.add(v),f(a.steel,0,0,0,.024,.024,2.2,v,[0,0,Math.PI/2]);for(let b of[1,-1])f(a.gloss,b*.9,0,0,.28,.28,.08,v,[0,0,Math.PI/2]),f(a.black,b*.98,0,0,.21,.21,.07,v,[0,0,Math.PI/2]);return(b,y)=>{let M=y?Fe(-.45,.45,Math.sin(b*2.1)):.6,E=y*(1-M)*.04,I=Me(.98,1.34,M),L=Me(.5,.5,M)+.06*Math.sin(M*Math.PI)+.75*Math.max(0,l.bd-.36);v.position.set(0,I,L);let N=l.sw+.18;return{at:[0,.7-E,0],f:[[l.hw+.08,-.61+E,0],[-l.hw-.08,-.61+E,0]],h:[],ha:[[N,I-.02,L-.02],[-N,I-.02,L-.02]],ep:[[.5,-.9,-.2],[-.5,-.9,-.2]],b:[-.04,0,0],hr:[-.04,-.08,0],mo:.05+.06*M,pump:M}}},hiit:l=>(v,b)=>{let y=b?.5-.5*Math.cos(v*7.5):.8,M=Me(-1.25,1.05,y),E=l.la+l.lb;return{at:[0,.68+.16*Math.abs(Math.sin(v*7.5*b)),0],f:[1,-1].map(I=>[I*(l.hw+.24*y),-.6,0]),h:[1,-1].map(I=>[I*(Math.cos(M)*E*.95+.06),Math.sin(M)*E*.95,.04]),ep:[[0,0,-1],[0,0,-1]],hr:[-.05,-.08,0],mo:.14,fp:[.1,.1]}},swim:l=>{let v=new xs({color:2068420,roughness:.12,transparent:!0,opacity:.62,clearcoat:1,depthWrite:!1}),b=f(v,0,.3,0,1.46,1.46,.5,l.props,null,72);b.castShadow=!1;let y=[0,1,2].map(()=>{let I=new At(new ln(1,.012,8,60),a.white);return I.rotation.x=Math.PI/2,I.position.y=.56,l.props.add(I),I}),M=[...Array(12)].map(()=>d(a.white,0,0,0,.03,.03,.03,l.props)),E=new pt;l.headG.add(E);for(let I of[1,-1])d(a.black,I*.17,.08,.43,.115,.085,.055,E,[-.08,I*.34,0]),d(a.glint,I*.17-.035,.115,.487,.022,.01,.004,E,[0,I*.3,.4]);return x(a.gloss,[[-.06,.09,.48],[0,.1,.5],[.06,.09,.48]],.016,E),x(a.gloss,[[.28,.09,.4],[.46,.1,.1],[.4,.1,-.25],[0,.1,-.47],[-.4,.1,-.25],[-.46,.1,.1],[-.28,.09,.4]],.022,E),(I,L)=>{let N=I*4.2*L+1;y.forEach((z,J)=>{let lt=(I*.45*L+J/3)%1;z.scale.set(.55+.88*lt,.55+.88*lt,1),z.visible=lt<.97}),M.forEach((z,J)=>{let lt=(I*1.5*L+J/12)%1,Pt=J*2.4;z.position.set(Math.cos(Pt)*(.12+.3*lt),.56+1.1*lt*(1-lt),-1.05-Math.sin(Pt)*.16*lt),z.scale.setScalar(.032*(1-lt))});let V=l.la+l.lb;return{at:[0,.6+.02*Math.sin(N*2),-.46],R:[1.28,0,0],f:[1,-1].map((z,J)=>[z*l.hw*.8,-.58,.1*Math.sin(I*13*L+J*Math.PI)]),fp:[1.1,1.1],h:[0,Math.PI].map((z,J)=>{let lt=N+z;return[(J?-1:1)*(.1+.1*Math.max(0,-Math.sin(lt))),Math.cos(lt)*V*.95,-Math.sin(lt)*V*.85]}),ep:[[1,0,-.4],[-1,0,-.4]],b:[0,.22*Math.sin(N),0],hr:[-1.18,-.06,.1*Math.sin(N)],mo:.1,tail:1}}},yoga:l=>(P(l),(v,b)=>{let y=.025*Math.sin(v*1.2)*b,M=l.la+l.lb;return{at:[.03+y,.715,0],R:[0,0,0],f:[[l.hw*.55,-.625,0],[-l.hw*.15+.02,-.34,.11]],kp:[[.1,0,1],[-1,.1,.35]],fp:[0,.5],h:[1,-1].map(E=>[-E*(l.sw*.88-.05),M*.86,.24+.3*0]),ep:[[1,0,-.1],[-1,0,-.1]],b:[0,0,-y],hr:[0,-.05,y],mo:-.02}}),pilates:l=>(P(l,1,2.5),(v,b)=>{let y=.06*Math.sin(v*1.6)*b;return{at:[0,.24+.06*l.bd,-.4],R:[-.55+y,0,0],f:[1,-1].map(M=>[M*l.hw*.7,.06+0*y-0,.62]),kp:[[.2,1,0],[-.2,1,0]],fp:[.9,.9],h:[1,-1].map(M=>[M*(.06+Math.max(0,l.bw-l.sw)*.8),-.3,.5]),ep:[[1,-.3,0],[-1,-.3,0]],hr:[.3,-.05,0]}}),row:l=>{let v=l.props;_(a.steel,0,.2,-.1,.1,.06,2.1,v),_(a.mat,0,.1,-1.05,.5,.2,.1,v),f(a.gloss,0,.4,.98,.3,.3,.16,v,[0,0,Math.PI/2]),f(a.black,0,.4,.98,.2,.2,.19,v,[0,0,Math.PI/2]);let b=_(a.black,0,.27,0,.42,.07,.3,v),y=f(a.black,0,0,0,.02,.02,.62,v,[0,0,Math.PI/2]),M=f(a.steel,0,0,0,.008,.008,1,v);for(let E of[1,-1])_(a.black,E*(l.hw+.02),.3,.62,.2,.3,.05,v,[-.6,0,0]);return(E,I)=>{let L=I?.5-.5*Math.cos(E*3.4):.5,N=Me(.16,-.14,L)-.25*Math.max(0,l.bd-.35),V=Me(.28,-.24,Fe(.3,1,L));b.position.z=N;let z=Me(.78,.36,L)+.7*Math.max(0,l.bd-.36),J=.86;return y.position.set(0,J,z),M.position.set(0,(J+.55)/2,(z+.95)/2),M.rotation.x=Math.atan2(.95-z,.55-J),M.scale.y=Dn(.95-z,.55-J),{at:[0,.44,N],f:[],fa:[1,-1].map(lt=>[lt*(l.hw+.02),.38,.56]),kp:[[.35,1,.1],[-.35,1,.1]],fp:[-.7,-.7],fy:0,h:[],ha:[1,-1].map(lt=>[lt*.24,J+.02,z-.02]),ep:[[1,-.4,-.4],[-1,-.4,-.4]],b:[V,0,0],hr:[-V*.6,-.1,0],mo:.08}}},dance:l=>(v,b)=>{let y=v*5.2*b+.6,M=Math.sin(y);return{at:[.1*M,.68+.05*Math.abs(Math.cos(y)),0],R:[0,.25*Math.sin(y/2),0],f:[1,-1].map((E,I)=>[E*(l.hw+.07)-.1*M,-.6+.12*Math.max(0,E*M),.03]),h:[[.3,.42+.14*M,.1],[-.36-.04*M,-.02+.3*Math.max(0,-M)-.12,.24]],b:[0,.14*M,-.13*M],hr:[-.05,-.05,.14*M],mo:.13,notes:1}},badm:l=>{let v=T(l,1.25),b=new pt;l.props.add(b),d(a.gloss,0,0,0,.035,.035,.035,b);let y=new At(new $n(.075,.14,14,1,!0),a.white);return y.rotation.x=Math.PI,y.position.y=.09,b.add(y),(M,E)=>{let I=(M*.8*E+.35)%1,L=Fe(.3,.52,I)*Fe(1,.7,I),N=Me(.75,.42,I);return b.position.set(.62+.35*Math.sin(I*Math.PI*2),2.05+.55*Math.abs(Math.sin(I*Math.PI)),.55+.25*Math.cos(I*Math.PI*2)),b.rotation.z=Math.sin(I*6.28)*.8,{at:[0,.68+.08*L,0],f:[[l.hw+.1,-.6,.18],[-l.hw-.1,-.6+.05*L,-.16]],h:[[Me(.3,.16,L),Me(.18,.5,L),Me(-.06,.3,L)],[-.34,.12,.3]],ep:[[.8,-.2,-.6],[-.8,-.5,-.2]],hf:[0,.2,1],b:[.1*L,Me(-.28,.22,L),0],hr:[-.16,.05,0],mo:.08}}},tennis:l=>{T(l,1.15);let v=Yt(u(13229086,.7),.065,l.props,a.white);return(b,y)=>{let M=(b*.7*y+.3)%1,E=Fe(.15,.45,M)*Fe(1,.75,M);return v.position.set(Me(1.25,.75,Math.abs(1-2*M)),.3+.75*Math.abs(Math.sin(M*Math.PI*2)),Me(.25,.95,M)),{at:[0,.64,0],f:[[l.hw+.14,-.55,.1],[-l.hw-.14,-.55,0]],h:[[Me(.48,.2,E),Me(-.16,.1,E),Me(-.1,.46,E)],[-.3,-.06,.34]],ep:[[.5,-.8,-.5],[-.8,-.5,-.2]],b:[.1,Me(-.42,.42,E),0],hr:[-.05,Me(.15,-.25,E),0],mo:.06}}},football:l=>{let v=new pt;l.props.add(v),d(a.white,0,0,0,.17,.17,.17,v);for(let b=0;b<12;b++){let y=1-2*(b+.5)/12,M=b*2.4,E=Math.sqrt(1-y*y);d(a.black,Math.cos(M)*E*.145,y*.145,Math.sin(M)*E*.145,.05,.05,.05,v)}return(b,y)=>{let M=(b*1.15*y+.2)%1,E=Math.exp(-(((M<.5?M:M-1)/.16)**2));return v.position.set(l.hw+.05,.42+2.3*M*(1-M),.62),v.rotation.set(b*4*y,0,b*2*y),{at:[-.04,.7,0],f:[[l.hw+.03,Me(-.6,-.38,E),Me(-.05,.44,E)],[-l.hw,-.61,0]],fp:[Me(.1,-.5,E),0],h:[[.34,-.12,-.1-.1*E],[-.36,-.02,.18+.12*E]],b:[-.08*E,.1*E,.05],hr:[.12,-.05,0],mo:.08}}},basket:l=>{let v=Yt(u(14180378,.7),.2,l.props,a.line);return(b,y)=>{let M=(b*1.7*y+.1)%1,E=1-(2*M-1)**2,I=l.sw+.3,L=.22+.62*(1-E);return v.position.set(I,L,.36),v.rotation.x=b*5*y,{at:[0,.62+.02*E,0],f:[[l.hw+.14,-.53,.12],[-l.hw-.14,-.53,-.06]],h:[[0,0,0],[-.34,-.06,.34]],ha:[[I,Math.max(.98,Math.min(1.16,L+.27)),.34],null],b:[.2,.12,-.06],hr:[-.14,.06,0],mo:.09}}},muay:l=>{for(let v of[0,2]){let b=l.limbs[v].hand;d(a.gloss,0,-.03,.02,.155,.165,.165,b),d(a.gloss,l.limbs[v].s*-.1,0,.1,.06,.09,.06,b),f(a.white,0,.12,0,.105,.115,.08,b)}return(v,b)=>{let y=v*1.3*b+.12,M=y%1,E=Math.floor(y)%2,I=Math.exp(-(((M-.35)/.13)**2)),L=.3+.35*Math.max(0,l.bd-.35);return{at:[0,.67+.03*Math.abs(Math.sin(v*7*b)),0],f:[[l.hw+.07,-.58,.16],[-l.hw-.07,-.58,-.16]],h:[0,1].map(N=>{let V=N?-1:1,z=N===E?I:0;return[Me(-V*.05,-V*.2,z),Me(.02,.12,z),Me(L,.62,z)]}),ep:[[.9,-.7,-.3],[-.9,-.7,-.3]],b:[.1,(E?.42:-.42)*I,0],hr:[0,(E?-.3:.3)*I,0],mo:.03+.1*I}}},golf:l=>{let v=new pt;l.props.add(v),f(a.steel,0,-.42,0,.012,.012,.9,v),f(a.black,0,0,0,.022,.022,.22,v),_(a.steel,.05,-.87,0,.15,.07,.04,v);let b=d(a.white,0,.05,0,.05,.05,.05,l.props);return f(u(1920278,.9),0,.005,0,1.38,1.38,.012,l.props,null,60),(y,M)=>{let E=(y*.42*M+.05)%1,I=Fe(0,.38,E),L=Fe(.42,.56,E),N=Fe(.85,1,E),V=(-1.9*I+3.7*L)*(1-N),z=l.bd+.22;v.position.set(Math.sin(V)*.42,.98-.1+.3*(1-Math.cos(V)),z),v.rotation.set(-.28,0,V);let J=ai((E-.49)/.3,0,1);return b.position.set(.05+2.4*J,.05+1.6*J*(1-.3*J),z+.28),b.visible=J<.6,{at:[0,.67,0],f:[[l.hw+.13,-.58,0],[-l.hw-.13,-.58,0]],h:[],ha:[[v.position.x+.03,v.position.y+.05,z],[v.position.x-.03,v.position.y-.03,z+.01]],ep:[[.9,-.3,-.3],[-.9,-.3,-.3]],b:[.2,V*.22,0],hr:[.14,-V*.14,0],mo:.02}}},other:l=>(P(l,1.5,1.5),(v,b)=>{let y=Math.sin(v*1.5)*b+(b?0:.7),M=l.la+l.lb;return{at:[-.06*y,.69,0],f:[1,-1].map(E=>[E*(l.hw+.1)+.06*y,-.6,0]),h:[1,-1].map(E=>{let I=ai(.5-.5*E*y*1.3,0,1);return[Me(E*(.16+Math.max(0,l.bw-l.sw)),-E*.05,I),Me(-.38,M*.93,I),.08]}),ep:[[1,0,-.2],[-1,0,-.2]],b:[0,0,-.26*y],hr:[0,-.05,-.06*y]}}),ready:l=>(v,b)=>{let y=Math.sin(v*8)*b;return{at:[0,.69+.012*Math.sin(v*2.2)*b,0],f:[1,-1].map(M=>[M*(l.hw+.04),-.6,0]),h:[[.3+.07*y,.36,.14],[-Math.max(.04,l.bw-l.sw+.06),-.4,.16]],ep:[[.8,-.8,0],[-.8,-.4,-.5]],b:[0,.03,.02],hr:[-.04,-.08,.06],mo:.08}},none:l=>(P(l,1.5,1.5),(v,b)=>({at:[0,.24,-.16],f:[1,-1].map(y=>[y*(l.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[[-.02,-.06,.4+.3*Math.max(0,l.bd-.36)],[-Math.max(0,l.bw-l.sw-.06),-.44,.3+.3*Math.max(0,l.bd-.36)]],ep:[[.9,-.8,-.2],[-1,-.2,-.4]],b:[0,.05*Math.sin(v*.8)*b,0],hr:[-.1,.22*Math.sin(v*.8)*b,.16],slow:1})),doze:l=>(P(l,1.5,1.5),(v,b)=>{let y=Fe(-.2,1,Math.sin(v*.9))*b;return{at:[0,.24,-.16],f:[1,-1].map(M=>[M*(l.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[1,-1].map(M=>[M*Math.max(0,l.bw-l.sw-.06),-.44,.3+.3*Math.max(0,l.bd-.36)]),ep:[[1,-.2,-.4],[-1,-.2,-.4]],b:[.05+.05*y,0,.05*Math.sin(v*.45)*b],hr:[.1+.22*y,0,.1*Math.sin(v*.45)*b],mo:-.05,slow:1,zz:1}}),sleep:l=>{let v=l.props,b=Math.max(l.bd*.84,.32),y=.12+b,M=new pt;v.add(M),d(a.mat,0,.075,0,1.46,.11,.78,M);let E=d(a.white,-.86+.34,.2,0,.4,.16,.5,M);E.position.x=-.8;let I=new pt;I.position.set(.02,.3,-.05),I.rotation.set(-.1,0,-.12),l.headG.add(I);let L=[[0,0,0],[.02,.22,-.02],[.14,.4,-.05],[.34,.44,-.04],[.48,.3,0]];x(a.red,L.slice(0,3),.001,I);let N=new ms(L.map(z=>pe(...z)));for(let z=0;z<=34;z++){let J=z/34,lt=N.getPoint(J),Pt=Me(.47,.05,J**.7);d(a.red,lt.x,lt.y,lt.z,Pt,Pt*.3+.03,Pt*.97,I)}d(a.white,.5,.25,.01,.085,.085,.085,I);let V=new At(new ln(.45,.075,14,48),a.white);if(V.rotation.x=Math.PI/2,V.scale.y=.96,V.position.y=-.02,I.add(V),l.full>.3){let z=new pt;z.position.set(1.02,0,.92),v.add(z),f(a.tea,0,.2,0,.135,.105,.34,z),f(a.clear,0,.23,0,.15,.11,.42,z).castShadow=!1,f(a.gloss,.04,.44,0,.016,.016,.36,z,[0,0,-.16])}if(l.full>.6){let z=new pt;z.position.set(.42,.1,1.12),z.rotation.set(0,.3,Math.PI/2-.05),v.add(z),f(a.gloss,0,0,0,.17,.13,.34,z);for(let J=0;J<6;J++)_(a.fry,(J%3-1)*.07,.24+.05*(J%2),(J%2-.5)*.1,.04,.22,.04,z,[0,J,.1*(J-3)])}return(z,J)=>{let lt=Math.sin(z*1.5)*J;return{at:[.42,y,0],R:[-Math.PI/2,Math.PI/2,0],f:[[l.hw+.22,-.5,-b*.35],[-l.hw-.18,-.42,.06]],kp:[[.7,.2,1],[-.8,.2,.9]],fp:[.5,.5],fy:.5,h:[[.34,-.2,-b*.3],[.06-l.sw*.1,-.34,l.bd+.05+.02*lt]],ep:[[.6,0,-.8],[-1,.1,.1]],b:[0,0,0],hr:[.06,-.98,-.1+.06*Math.sin(z*.5)*J],mo:-.02+.05*Math.max(0,lt),slow:1,breathe:.035*lt,zz:1+Math.round(l.full*2),tail:.2}}}};function qe(){for(let N of Ge)ae(N),N.removeFromParent();if(Ge=[],!xt)return;let l=xt.headG,v=xt.body,b=N=>{let V=new pt;return N.add(V),Ge.push(V),V},[y,M,E]=xt.neck,I=xt.act&&xt.act!=="swim"&&we[fe]?.no||"",L=Se;{let N=Object.fromEntries(Object.entries(L).map(([V,z])=>[V,I.includes(V)?0:z]));if(xt.shades&&(xt.shades.visible=!N.glasses),N.bow){let V=b(l);V.position.set(0,-.5,.47),V.rotation.x=.25;for(let z of[1,-1]){let J=new At(new $n(.115,.2,20),a.gloss);J.scale.z=.5,J.position.x=z*.1,J.rotation.z=z*Math.PI/2,J.castShadow=!0,V.add(J)}d(a.gloss,0,0,.02,.045,.05,.045,V)}if(N.medal){let V=b(v);V.position.set(y,M-.17,E+(xt.up?0:xt.form===2?.04:xt.form>=4?.1:-.02)),f(a.gold,0,0,0,.105,.105,.03,V,[Math.PI/2,0,0]),p(a.gloss,0,0,.018,.06,V);for(let z of[1,-1])_(a.gloss,z*.07,.17,-.03,.045,.26,.012,V,[-.2,0,-z*.42])}if(N.glasses){let V=b(l);for(let z of[1,-1]){let J=new At(new ln(.115,.014,12,40),a.gold);J.position.set(z*.175,.075,.475),J.rotation.y=z*.3,V.add(J),x(a.gold,[[z*.29,.09,.44],[z*.43,.12,.24],[z*.5,.12,0]],.012,V)}x(a.gold,[[-.065,.095,.505],[0,.115,.53],[.065,.095,.505]],.012,V)}if(N.phones){let V=b(l),z=[];for(let J=0;J<=12;J++){let lt=J/12*Math.PI;z.push([Math.cos(lt)*.6,.06+Math.sin(lt)*.56,.02])}x(a.black,z,.03,V);for(let J of[1,-1])f(a.gloss,J*.62,.02,.02,.17,.17,.11,V,[0,0,Math.PI/2]),f(a.black,J*.55,.02,.02,.18,.18,.07,V,[0,0,Math.PI/2]),p(a.white,J*.68,.02,.02,.085,V,[0,J*Math.PI/2,0])}if(N.cape){let V=b(v),z=xt.up,J=z||xt.form>=4,lt=xt.vest,Pt=J?.07:.06,Ot=gn(xt.S,Pt,(Xt,Kt,Z)=>[z?Math.min(-.02-Z,xt.cape[1]-Kt,Kt-xt.cape[0]):J?Math.min(-.02-Z,1.44-Kt,Kt-.12):Math.min(Kt-xt.back+.1+.1*Math.sin(Z*9)*.3,.3-Z,Z+.92),null,J?.1*(z?Fe(.9,-.1,Kt):Fe(1.3,.2,Kt)):.05*Fe(.2,-.8,Z)]);w(Ot,9373453,14719520,.035,J?[]:[{c:[0,xt.back+.4,-.25],r:[-1,0,0],u:[0,0,1],s:.15}],V)}if(N.crown){let V=b(l);V.position.set(0,.5,-.03),V.scale.setScalar(.92);let z=f(a.gold,0,0,0,.19,.165,.1,V);z.material=a.gold;for(let J=0;J<6;J++){let lt=J/6*Math.PI*2,Pt=new At(new $n(.058,.15,16),a.gold);Pt.position.set(Math.sin(lt)*.165,.11,Math.cos(lt)*.165),Pt.castShadow=!0,V.add(Pt),d(J%2?a.gloss:a.white,Math.sin(lt)*.17,.2,Math.cos(lt)*.17,.024,.024,.024,V)}}}}let Sn=new pt;n.add(Sn);let Jn=new At(new Si(1.5,1.56,.1,96),new hn({color:1776158,roughness:.5,metalness:.3}));Jn.position.y=-.055,Jn.receiveShadow=!0,Sn.add(Jn);let Ss=new At(new ln(1.5,.02,12,140),new hn({color:9437190,emissive:16713744,emissiveIntensity:1}));Ss.rotation.x=Math.PI/2,Ss.position.y=-.004,Sn.add(Ss);let sr=new hn({color:4868174,roughness:.5}),Ei=new hn({color:9437190,emissive:16713744,emissiveIntensity:.9,roughness:.4}),ws=[];for(let l=0;l<60;l++){let v=l/60*Math.PI*2,b=l%5?.06:.11,y=new At(new ti(l%5?.014:.028,.01,b),sr);y.position.set(Math.sin(v)*(1.43-b/2),.001,Math.cos(v)*(1.43-b/2)),y.rotation.y=v,Sn.add(y),ws.push(y)}t.bare&&(Sn.visible=!1);function Cr(l){let v=(y,M)=>{let E=new ei;return y.forEach(([I,L],N)=>E[N?"lineTo":"moveTo"](I,L)),new At(new oi(E,{depth:.12,bevelEnabled:!1}),M)},b=l==="sleep"?1+Math.round(xt.full*2)+1:l==="doze"?1:0;for(let y=0;y<b;y++){let M=v([[-.5,.5],[.5,.5],[.5,.28],[-.16,-.26],[.5,-.26],[.5,-.5],[-.5,-.5],[-.5,-.28],[.16,.26],[-.5,.26]],a.speed);M.userData={z:y/b,s:.2},Lt.add(M)}if(l==="none"){let y=new pt;x(a.spark,[[-.5,.45,0],[-.3,.85,0],[.15,.92,0],[.48,.58,0],[.28,.15,0],[0,-.1,0],[0,-.38,0]],.11,y),d(a.spark,0,-.78,0,.14,.14,.14,y),y.position.set(.78,1.95,.2),y.scale.setScalar(.19),y.userData={s:.19},Lt.add(y)}if(l==="cheer")for(let[y,M,E]of[[1.2,1.98,.17],[1.44,1.66,.1],[-1.26,1.86,.13]]){let I=new ei;for(let N=0;N<8;N++){let V=N*Math.PI/4,z=N%2?.3:1;I[N?"lineTo":"moveTo"](Math.sin(V)*z,Math.cos(V)*z)}let L=new At(new oi(I,{depth:.1,bevelEnabled:!1}),a.spark);L.position.set(y,M,.2),L.userData={s:E},Lt.add(L)}if(l==="hungry"){let y=new pt;for(let[E,I,L]of[[0,0,.3],[-.3,-.34,.075],[-.42,-.5,.042]])d(a.white,E,I,-.05,L*1.12,L,.02,y).castShadow=!1;let M=new pt;M.rotation.z=-.6,M.position.set(-.02,.02,.03),y.add(M),d(a.crisp,0,.05,0,.1,.125,.05,M),f(a.cream,0,-.12,0,.022,.022,.14,M);for(let E of[1,-1])d(a.cream,E*.02,-.19,0,.027,.027,.027,M);y.position.set(1.12,1.98,.2),y.userData={s:1},Lt.add(y)}if(l==="dance")for(let y=0;y<4;y++){let M=new pt;d(a.heart,0,0,0,.075,.055,.03,M,[0,0,.4]),_(a.heart,.06,.15,0,.022,.3,.022,M),_(a.heart,.11,.28,0,.12,.05,.022,M,[0,0,-.35]),M.userData={note:y/4,s:1},Lt.add(M)}if(l==="run")for(let[y,M]of[[1.25,.26],[1.02,.34],[.8,.22]]){let E=new At(new ti(M,.035,.02),a.speed);E.position.set(-1.2,y,.2),E.userData={line:y},Lt.add(E)}}let Rr=l=>l>=6&&l<17?"day":l>=17&&l<19?"dusk":"night",Ke=(l,v=1)=>new hn({color:0,emissive:l,emissiveIntensity:v}),le=(l,v=.8,b)=>u(l,v,b),me=-.11,rr=(l,v,b,y=5.4)=>{let M=b.length-1,E=[],I=[],L=[];b.forEach((V,z)=>{let J=new Be(V),lt=me-.4+(y-me+.4)*z/M;E.push(-17,lt,v,17,lt,v),I.push(J.r,J.g,J.b,J.r,J.g,J.b),z<M&&L.push(z*2,z*2+1,z*2+2,z*2+1,z*2+3,z*2+2)});let N=new Ln;N.setAttribute("position",new _n(new Float32Array(E),3)),N.setAttribute("color",new _n(new Float32Array(I),3)),N.setIndex(L),l.add(new At(N,new Zn({vertexColors:!0})))},ze=l=>(l.castShadow=!1,l),wn=l=>(Math.sin(l*127.1+3.7)*43758.5453%1+1)%1,Ir=(l,v,b=46)=>{for(let y=0;y<b;y++){let M=.012+.014*wn(y+90);ze(d(Ke(16777215,1.4),-11+22*wn(y),1.5+2.6*wn(y+40),v+.05,M,M,.004,l))}},Pr=(l,v,b,y,M,E,I=1)=>{for(let[L,N,V]of[[0,0,.34],[.36,-.05,.25],[-.36,-.06,.24],[.14,.16,.24],[-.16,.12,.2]])ze(d(Ke(E,I),v+L*M,b+N*M,y,V*M*1.25,V*M*.72,.02,l))},C=(l,v=1.68)=>ze(f(new Zn({color:787718,transparent:!0,opacity:.5}),0,me+.03,0,v,v,.004,l,null,64)),Y=(l,v,b)=>{let[y,M,E]=b[v];l.hemi.intensity=y,l.key.intensity=M,l.key.color.set(E)},it=(l,v,b)=>{x(a.black,v,.01,l);let y=new ms(v.map(E=>new H(...E))),M=Math.round(y.getLength()/.42);for(let E=1;E<M;E++){let I=y.getPoint(E/M);ze(d(Ke([16764794,16747114,16773320][E%3],b?2.4:.7),I.x,I.y-.07,I.z,.036,.05,.036,l))}},st={beach(l,v,b){let y=v==="night",M=v==="dusk",E=-8.6;rr(l,E,{day:[12577271,9425906,5222630,3117014],dusk:[16765066,16751196,14180474,6965900],night:[2570094,1515855,725557,461604]}[v]),y&&Ir(l,E),ze(d(Ke(y?16774095:M?16769946:16774863,1.5),y?2.35:M?-1:2.5,y?3:M?.62:3.05,E+.04,M?.52:.38,M?.52:.38,.01,l));for(let[G,tt,Tt]of[[-2.7,2.7,1.3],[1,3.3,1],[5.6,2.6,1.5],[-6.6,3,1.4]])Pr(l,G,tt,E+.08,Tt,y?2371676:M?16762528:16777215,y?.7:1);for(let[G,tt,Tt]of[[3.6,1.5,.55],[4.9,1.1,.38],[-7.5,2,.7]])ze(d(Ke(y?1055539:M?8014428:4165510,.8),G,me+.05,E+.12,tt,Tt,.05,l));({day:[1937344,2598351,4571352,8379360],dusk:[9067136,11561592,13665396,15247496],night:[793152,1057358,1454174,2048112]})[v].forEach((G,tt)=>ze(_(Ke(G,.95),0,me-.03+tt*.004,E+.7+tt*1.35,34,.03,1.4,l)));for(let[G,tt]of[[-3.28,.09],[-3.75,.05],[-4.9,.03],[-6.3,.02]]){let Tt=[];for(let de=0;de<=40;de++)Tt.push([-15+de*.75,me+.02,G+.1*Math.sin(de*1.7)+.06*Math.sin(de*.6)]);let ft=x(Ke(y?10466528:16777215,y?.7:1),Tt,tt*.5,l);ft.castShadow=!1,ft.scale.y=.4,ft.position.y=(me+.02)*.6}if(y||M)for(let G=0;G<12;G++)ze(_(Ke(y?15265023:16769184,.9),(y?2.2:-1)+(wn(G)-.5)*.5,me+.005,E+.5+G*.36,.22+.5*wn(G+9),.006,.03,l));let L=le(13081190,.95),N=le(11107406,.95);ze(_(N,0,me-.05,-3.02,34,.08,.34,l)),ze(_(L,0,me-.04,1.2,34,.08,8.2,l));for(let G=0;G<46;G++)ze(d(G%3?N:L,-7+14*wn(G),me,-2.7+3.4*wn(G+50),.16+.2*wn(G+7),.018,.06,l));ze(f(le(9398852,.95),0,me+.006,0,1.92,1.96,.03,l,null,64)),C(l);let V=(G,tt,Tt,ft,de=1)=>{let Ce=new pt;Ce.position.set(G,me,tt),Ce.scale.setScalar(de),l.add(Ce);let Ne=[0,.25,.5,.75,1].map(Re=>[ft*Re*Re,Tt*Re,0]);x(le(9069112,.9),Ne,.085,Ce);for(let Re=1;Re<12;Re++){let Qe=Re/12;f(le(7162408,.9),ft*Qe*Qe,Tt*Qe,0,.098,.088,.035,Ce)}for(let Re=0;Re<9;Re++){let Qe=Re/9*Math.PI*2+.3,pn=Re%2?le(3115578,.6):le(4629828,.6);for(let tn=0;tn<4;tn++){let oe=d(pn,ft+Math.cos(Qe)*(.2+tn*.25),Tt+.1-tn*tn*.07,Math.sin(Qe)*(.2+tn*.25),.22,.03,.115-tn*.02,Ce);oe.rotation.order="YZX",oe.rotation.set(0,-Qe,-.08-tn*.22)}}for(let Re of[0,2.1,4.2])d(le(5913116,.7),ft+Math.cos(Re)*.12,Tt-.08,Math.sin(Re)*.12,.085,.095,.085,Ce)};V(2.55,-2.5,2.95,-.42),V(-4.6,-2.7,3.1,.6,1.05),V(6.4,-2.9,2.8,-.5),V(5.5,-3,2.3,.4,.9);let z=(G,tt,Tt,ft)=>{let de=new pt;de.position.set(G,me,tt),de.rotation.z=.12,l.add(de),f(le(15789026),0,1.05,0,.028,.028,2.1,de);for(let Ce=0;Ce<10;Ce++){let Ne=new At(new Ki(1,8,8,Ce/10*Math.PI*2,Math.PI/5,0,.98),new hn({color:Ce%2?Tt:ft,roughness:.8,side:Rn}));Ne.scale.y=.72,Ne.position.y=1.4,Ne.castShadow=!0,de.add(Ne)}d(a.gold,0,2.14,0,.045,.06,.045,de)};z(-1.95,-2.15,10820128,15920354),z(4.1,-2.2,2060175,15920354);let J=(G,tt,Tt)=>{let ft=new pt;ft.position.set(G,me,tt),ft.rotation.y=.22,l.add(ft);let de=le(10119740,.7);_(de,0,.24,.1,.62,.05,1,ft),_(le(Tt,.9),0,.29,.1,.56,.06,.98,ft),_(de,0,.46,-.55,.62,.05,.56,ft,[.85,0,0]),_(le(Tt,.9),0,.5,-.53,.56,.06,.54,ft,[.85,0,0]);for(let Ce of[-.26,.26])for(let Ne of[-.3,.52])_(de,Ce,.11,Ne,.05,.24,.05,ft);d(a.white,0,.67,-.66,.17,.06,.09,ft,[.85,0,0])};J(-1.98,-1.95,10820128),J(4.2,-1.9,2784668);let lt=new pt;lt.position.set(1.72,me+.92,-2.35),lt.rotation.set(-.1,-.12,-.13),l.add(lt),d(a.gloss,0,0,0,.29,1.05,.055,lt),d(a.white,0,0,.012,.2,.93,.052,lt),d(a.gloss,0,0,.02,.05,.9,.05,lt),p(a.gloss,0,.36,.066,.13,lt);let Pt=new pt;Pt.position.set(2.02,me,-.98),l.add(Pt);let Ot=le(14199666,.95);f(Ot,0,.05,0,.34,.38,.12,Pt),f(Ot,0,.2,0,.15,.17,.24,Pt);for(let G of[.6,2.5,4.4]){f(Ot,Math.cos(G)*.24,.17,Math.sin(G)*.24,.075,.085,.18,Pt);let tt=new At(new $n(.09,.11,16),a.red);tt.position.set(Math.cos(G)*.24,.31,Math.sin(G)*.24),Pt.add(tt)}let Xt=new At(new $n(.18,.18,20),a.red);Xt.position.y=.41,Pt.add(Xt),f(a.steel,0,.55,0,.006,.006,.16,Pt),_(a.white,.05,.6,0,.09,.05,.006,Pt);let Kt=new pt;Kt.position.set(-2.05,me+.21,-.72),Kt.rotation.set(.4,.3,.3),l.add(Kt);for(let G=0;G<6;G++){let tt=new At(new Ki(.21,8,16,G/6*Math.PI*2,Math.PI/3),le([13115434,16052456,15776044,16052456,2785200,16052456][G],.45));tt.castShadow=!0,Kt.add(tt)}for(let[G,tt,Tt]of[[1.62,-.55,.09],[-1.55,-1.25,.07],[3.1,-.8,.1],[-3.2,-.9,.1]])for(let ft=0;ft<5;ft++){let de=ft/5*Math.PI*2;d(le(14709050,.8),G+Math.cos(de)*Tt*.7,me+.022,tt+Math.sin(de)*Tt*.7,Tt*.75,.022,Tt*.32,l,[0,-de,0])}let Z=new pt;Z.position.set(-6.1,me,-2.9),l.add(Z);for(let G of[-.6,.6])for(let tt of[-.4,.4])f(le(9067060),G,.5,tt,.05,.06,1,Z);_(le(10119740),0,1.02,0,1.6,.07,1.2,Z),_(le(10820128,.8),0,1.55,-.1,1.15,1,.8,Z),_(le(15920354),0,1.6,.31,.62,.46,.03,Z),_(Ke(y?16762992:7320784,y?1.4:.7),0,1.6,.33,.52,.36,.02,Z);let et=new At(new $n(1.15,.5,4),le(15920354));et.rotation.y=Math.PI/4,et.position.set(0,2.3,-.1),Z.add(et);let St=new pt;St.position.set(-3,me+.1,-7),l.add(St),ze(d(a.white,0,0,0,.48,.15,.16,St)),ze(f(le(9067060),0,.55,0,.018,.018,1.1,St));let F=new ei;if(F.moveTo(.04,.15),F.lineTo(.04,1.1),F.lineTo(.62,.18),St.add(new At(new oi(F,{depth:.01,bevelEnabled:!1}),le(13115434,.9))),!y)for(let[G,tt]of[[-.9,3.1],[-.35,3.32],[3.4,2.5]])x(Ke(2829107,.6),[[G-.16,tt+.05,E+.2],[G-.07,tt+.09,E+.2],[G,tt,E+.2],[G+.07,tt+.09,E+.2],[G+.16,tt+.05,E+.2]],.012,l);if(it(l,[[-4.1,3,-2.5],[-2.9,2.55,-2.4],[-1.6,2.72,-2.4],[.2,2.48,-2.45],[2.1,2.85,-2.5],[4,2.5,-2.6],[6,2.7,-2.8]],v!=="day"),Y(b,v,{day:[1.15,1.9,16774104],dusk:[.7,1.4,16751714],night:[.45,.6,10467071]}),v!=="day"){let G=new wi(16756832,5,7,1.6);G.position.set(-1,2.2,-1.6);let tt=G.clone();tt.position.set(2.6,2.2,-1.5),l.add(G,tt)}},gym(l,v,b){let y=v==="night",M=-2.7,E=le(6052192,.95),I=le(2302503,.9),L=le(10489880,.7),N=new hn({color:6119528,metalness:.75,roughness:.35}),V=Ke(16717344,1.7),z=le(1907744,.95);ze(_(E,0,2.6,M-.05,16,5.6,.1,l));for(let F=0;F<15;F++)for(let G=-20;G<20;G++)wn(G*31+F*7)>.55&&ze(_(le([6907245,5591642,6380388][(G+F+60)%3],.95),G*.4+F%2*.2,me+.12+F*.24,M+.004,.37,.21,.014,l));ze(_(I,0,me+.1,M+.04,16,.24,.08,l));for(let F of[2.98,3.03])ze(_(V,0,F,M+.06,16,.025,.03,l));ze(_(V,0,me+.24,M+.07,16,.02,.02,l));for(let F=0;F<11;F++)for(let G=-8;G<8;G++)ze(_(le((F+G)%2?3815487:4473161,.9),G*.98+.49,me-.03,M+.5+F*.66,.965,.06,.645,l));for(let F=0;F<90;F++)ze(d(F%3?a.red:N,-7.6+15.2*wn(F),me+.003,M+.3+3.2*wn(F+33),.014,.002,.012,l));let J=new At(new ln(2,.03,8,90),L);J.rotation.x=Math.PI/2,J.position.y=me+.005,l.add(J),ze(f(z,0,me+.004,0,1.96,1.96,.01,l,null,64)),C(l);let lt=new pt;lt.position.set(1.42,2.28,M+.06),l.add(lt),f(I,0,0,0,.56,.56,.06,lt,[Math.PI/2,0,0],48);let Pt=new At(new ln(.56,.022,10,60),V);Pt.position.z=.04,lt.add(Pt),p(Ke(16777215,1.2),0,-.02,.05,.31,lt);let Ot={day:[10475250,14217467],dusk:[15766362,16764822],night:[791604,1845848]}[v];for(let F of[-1.55,-5.2,5.2]){let G=new pt;G.position.set(F,2.22,M+.03),l.add(G),ze(_(Ke(Ot[0],1),0,.24,0,1.5,.5,.02,G)),ze(_(Ke(Ot[1],1),0,-.22,0,1.5,.46,.02,G));for(let tt=0;tt<9;tt++){let Tt=.16+.36*wn(tt+F*3+40);if(ze(_(Ke(y?658976:v==="dusk"?6964816:8363440,.8),-.66+tt*.165,-.45+Tt/2,.015,.15,Tt,.01,G)),y)for(let ft=0;ft<3;ft++)ze(_(Ke(16765562,1.4),-.69+tt*.165+ft%2*.06,-.4+ft*.1*Tt*2.4,.024,.025,.03,.004,G))}for(let tt of[-.77,-.26,.26,.77])_(I,tt,0,.04,.05,1.04,.07,G);for(let tt of[-.49,.03,.51])_(I,0,tt,.04,1.58,.05,.07,G)}(F=>{let G=new pt;G.position.set(F,me,-2.15),l.add(G);for(let tt of[-.98,.98])_(N,tt,.58,0,.07,1.16,.5,G);for(let[tt,Tt]of[[.26,.125],[.62,.105],[.98,.088]]){_(I,0,tt,.02,1.96,.05,.36,G,[.22,0,0]);for(let ft=0;ft<5;ft++){let de=-.76+ft*.38;f(N,de,tt+.03+Tt,.03,.026,.026,.2,G,[0,0,Math.PI/2]);for(let Ce of[-.1,.1])f(ft%2?a.gloss:z,de+Ce,tt+.03+Tt,.03,Tt,Tt,.09,G,[0,0,Math.PI/2],8)}}})(2.12),(F=>{let G=new pt;G.position.set(F,me,-2.05),l.add(G);for(let tt of[-.55,.55])for(let Tt of[-.35,.3])_(L,tt,1.12,Tt,.07,2.24,.07,G);for(let tt of[-.35,.3])_(L,0,2.22,tt,1.17,.07,.07,G);for(let tt of[-.55,.55])_(L,tt,2.22,0,.07,.07,.68,G),_(L,tt,.05,0,.07,.07,.9,G),_(N,tt,1.24,.38,.06,.05,.12,G);f(N,0,1.31,.4,.022,.022,2.2,G,[0,0,Math.PI/2]);for(let tt of[1,-1])f(z,tt*.78,1.31,.4,.29,.29,.07,G,[0,0,Math.PI/2]),f(a.gloss,tt*.86,1.31,.4,.22,.22,.06,G,[0,0,Math.PI/2]),f(N,tt*.78,1.31,.4,.05,.05,.2,G,[0,0,Math.PI/2])})(-2);let Z=new pt;Z.position.set(-3.55,0,-1.9),l.add(Z),f(a.gloss,0,1.45,0,.25,.25,1.15,Z),f(a.black,0,1.96,0,.255,.255,.1,Z),f(a.black,0,.96,0,.255,.255,.1,Z),f(N,0,2.7,0,.015,.015,1.3,Z),p(a.white,0,1.46,.25,.13,Z);for(let[F,G,tt,Tt]of[[1.84,-.98,1,a.gloss],[2.2,-.8,.85,z],[-2,-.75,.9,z]]){let ft=new pt;ft.position.set(F,me,G),ft.scale.setScalar(tt),l.add(ft),d(Tt,0,.15,0,.16,.15,.16,ft);let de=new At(new ln(.085,.024,10,30),N);de.position.y=.33,de.scale.y=1.15,de.castShadow=!0,ft.add(de)}d(le(10820128,.5),3.55,me+.4,-1.7,.4,.4,.4,l);let et=new pt;et.position.set(4.9,me,-1.75),et.rotation.y=-.25,l.add(et),_(a.black,0,.48,.1,.4,.1,1.5,et);for(let F of[-.5,.7])_(L,0,.22,F,.32,.44,.07,et);for(let F of[-.42,.42])_(L,F,.62,-.5,.06,1.24,.06,et);f(N,0,1.16,-.46,.02,.02,1.9,et,[0,0,Math.PI/2]);for(let F of[1,-1])f(z,F*.74,1.16,-.46,.25,.25,.1,et,[0,0,Math.PI/2]);let St=new pt;St.position.set(-5.4,me,-1.8),St.rotation.y=.5,l.add(St),_(a.black,0,.14,.1,.72,.16,1.7,St),_(z,0,.23,.15,.54,.02,1.5,St);for(let F of[-.34,.34])_(N,F,.72,-.62,.05,1.1,.06,St,[-.1,0,0]);_(a.black,0,1.28,-.66,.74,.34,.06,St,[-.4,0,0]),_(Ke(16722480,1.1),0,1.29,-.62,.44,.2,.02,St,[-.4,0,0]);for(let F=0;F<3;F++)_(le(3025971,.6),6.6+F*.5,1,M+.24,.48,2.2,.44,l),_(a.red,6.6+F*.5+.15,1.1,M+.47,.04,.16,.02,l);for(let F of[-4.2,0,4.2])ze(_(I,F,3.42,-1.2,2.3,.06,.3,l)),ze(_(Ke(16774112,1.8),F,3.385,-1.2,2.2,.02,.22,l));Y(b,v,{day:[1.5,2,16774892],dusk:[1.25,1.7,16769736],night:[1.05,1.4,15790335]});for(let F of[-1.6,1.8]){let G=new wi(16730688,y?4:2,6,1.6);G.position.set(F,2.7,-1.9),l.add(G)}},park(l,v,b){let y=v==="night",M=v!=="day",E=-8.8,I=M?2:.55;rr(l,E,{day:[14086395,10870006,6733292,4168927],dusk:[16764564,16092778,11819134,5717888],night:[3811938,2169420,1052467,526368]}[v]),y&&Ir(l,E),ze(d(Ke(y?16774095:16774080,1.5),3.3,y?3.2:M?1.1:3.2,E+.04,.3,.3,.01,l));for(let[Z,et,St]of[[1.2,3.2,1.1],[-4.6,2.9,1.4],[6.2,2.9,1.3]])Pr(l,Z,et,E+.08,St,y?3813988:M?16760736:16777215,y?.7:1);for(let Z=0;Z<26;Z++)ze(d(Ke(y?1054762:M?6112344:5216862,.8),-9.6+Z*.78,me+.05,E+.25,.55,.42+.3*wn(Z),.05,l));let L=le(9273465,.9);ze(_(le(6130250,.95),0,me-.06,-6.2,34,.08,5.2,l)),ze(_(L,0,me-.04,.6,34,.08,8.6,l));for(let Z=1;Z<5;Z++){let et=new At(new ln(1.75+Z*.52,.012,6,90),le(6971227,.9));et.rotation.x=Math.PI/2,et.position.y=me+.003,l.add(et)}for(let Z=0;Z<24;Z++){let et=Z/24*Math.PI*2;ze(_(le(6971227,.9),Math.cos(et)*2.9,me+.002,Math.sin(et)*2.9,1.9,.006,.014,l,[0,-et,0]))}ze(f(le(9244694,.9),0,me+.008,0,1.92,1.92,.02,l,null,64)),C(l);let N=new pt;N.position.set(-1.72,1.66,-5.6),l.add(N);let V=le(15789028,.5);for(let Z of[-.16,.16])for(let et of[1.62,1.2]){let St=new At(new ln(et,.032,8,72),et>1.5?le(11867164,.5):V);St.position.z=Z,N.add(St)}for(let Z=0;Z<12;Z++){let et=Z/12*Math.PI*2,St=Math.cos(et),F=Math.sin(et);f(V,St*.8,F*.8,0,.016,.016,1.6,N,[0,0,et+Math.PI/2],8),ze(d(Ke([16765562,16738922,9099519][Z%3],I*1.2),St*1.62,F*1.62,.2,.055,.055,.03,N));let G=new pt;G.position.set(St*1.62,F*1.62-.22,0),N.add(G);let tt=le([13115434,15773740,2918072,3971672,15233068,9064360][Z%6],.5);d(tt,0,.05,0,.17,.09,.15,G),_(tt,0,-.09,0,.3,.14,.26,G),_(Ke(M?16769696:12575474,M?1.2:.6),0,0,0,.27,.07,.24,G)}f(a.gold,0,0,0,.17,.17,.44,N,[Math.PI/2,0,0]),p(a.gloss,0,0,.23,.11,N);for(let Z of[1,-1])for(let et of[-.28,.28])x(le(11867164,.5),[[0,0,et],[Z*.42,-.9,et],[Z*.86,-1.8,et]],.05,N);let z=new pt;z.position.set(2.15,me,-3.35),l.add(z),f(le(11867164,.5),0,.1,0,1.22,1.28,.18,z,null,48),f(a.gold,0,.2,0,1.2,1.2,.03,z,null,48),f(le(15722202),0,.95,0,.26,.26,1.5,z);for(let Z=0;Z<14;Z++){let et=new At(new $n(1.32,.62,4,1,!0,Z/14*Math.PI*2,Math.PI/7),new hn({color:Z%2?10820128:15920354,roughness:.7,side:Rn}));et.position.y=2.06,et.castShadow=!0,z.add(et),ze(d(Ke([16765562,16773320][Z%2],I*1.2),Math.sin(Z/14*6.283)*1.29,1.7,Math.cos(Z/14*6.283)*1.29,.05,.05,.05,z))}f(a.gold,0,1.73,0,1.3,1.3,.1,z,null,48),d(a.gold,0,2.42,0,.09,.11,.09,z);for(let Z=0;Z<7;Z++){let et=Z/7*Math.PI*2+.35,St=new pt;St.position.set(Math.cos(et)*.86,.74+.1*Math.sin(Z*2.2),Math.sin(et)*.86),St.rotation.y=-et,z.add(St),f(a.gold,0,.2-.1*Math.sin(Z*2.2),0,.018,.018,1.55,St);let F=[a.white,le(9067060,.6),le(3814969,.6)][Z%3];d(F,0,0,0,.11,.12,.24,St),d(F,0,.17,.22,.065,.14,.08,St,[.5,0,0]),d(F,0,.28,.31,.055,.06,.11,St,[.35,0,0]),d(a.gloss,0,.11,-.02,.1,.05,.11,St);for(let G of[1,-1])for(let tt of[-.14,.15])f(F,G*.06,-.19,tt+.03,.025,.02,.22,St,[G*0+(tt>0?-.5:.4),0,0],8)}let J=Z=>.55+1.15*Math.max(0,Math.sin(Z*.78+1.1))**1.3+.35*Math.sin(Z*1.7),lt=[];for(let Z=0;Z<=44;Z++){let et=-9.5+Z*.45;lt.push([et,1+J(et),-7.7])}for(let Z of[0,.07])x(le(13115434,.5),lt.map(([et,St,F])=>[et,St+Z,F]),.022,l);for(let Z=0;Z<=44;Z+=2)f(V,lt[Z][0],(lt[Z][1]+me)/2,-7.72,.016,.016,lt[Z][1]-me,l,null,6);for(let Z=0;Z<4;Z++){let et=lt[36+Z]||lt[40];_(le(15773740,.5),et[0],et[1]+.16,-7.66,.36,.17,.16,l,[0,0,.2])}let Pt=(Z,et,St)=>{let F=new pt;F.position.set(Z,me,et),l.add(F),[[0,0],[.2,-.12],[-.2,-.1],[.1,.22],[-.13,.2],[.28,.12],[-.3,.13]].forEach(([G,tt],Tt)=>{let ft=u([13115434,15773740,2918072,15920354,14160923,3971672,15233068][Tt],.25,{clearcoat:.7});d(ft,G,St+tt,Tt%3*.08,.135,.165,.135,F),x(a.line,[[G,St+tt-.16,Tt%3*.08],[G*.5,St*.62,.03],[0,.3,0]],.004,F)}),_(a.gloss,0,.15,0,.22,.3,.22,F)};Pt(-2.06,-1.15,1.55),Pt(5,-1.4,1.7);let Ot=new pt;Ot.position.set(-3.55,me,-2.1),l.add(Ot),_(le(11867164,.5),0,.62,0,1,.56,.62,Ot);for(let Z=0;Z<6;Z++)_(le(15920354),-.42+Z*.17,.62,.312,.07,.56,.01,Ot);_(new xs({color:16777215,transparent:!0,opacity:.22,roughness:.1}),0,1.2,0,.92,.6,.54,Ot);for(let Z=0;Z<46;Z++)d(Z%3?le(16774088):le(16768906),-.38+.76*wn(Z),.95+.22*wn(Z+20),-.2+.44*wn(Z+60),.055,.05,.055,Ot);_(a.gold,0,1.53,0,1.04,.05,.66,Ot),_(le(11867164,.5),0,1.66,0,.9,.2,.5,Ot),p(a.white,0,1.66,.26,.075,Ot);for(let Z of[1,-1]){let et=new At(new ln(.24,.028,8,36),a.gold);et.position.set(Z*.36,.24,.36),Ot.add(et);for(let St=0;St<4;St++)f(a.gold,Z*.36,.24,.36,.01,.01,.46,Ot,[0,0,St*Math.PI/4],6)}let Xt=new pt;Xt.position.set(5.9,me,-4.6),l.add(Xt);for(let Z=0;Z<16;Z++){let et=Z/16*Math.PI*2,St=new hn({color:Z%2?10820128:15920354,roughness:.8,side:Rn}),F=new At(new Si(1.7,1.75,1.4,4,1,!0,et,Math.PI/8),St),G=new At(new $n(1.95,1.3,4,1,!0,et,Math.PI/8),St);F.position.y=.7,G.position.y=2.02,Xt.add(F,G)}f(a.gold,0,2.85,0,.02,.02,.5,Xt),_(a.gloss,.18,3,0,.34,.18,.01,Xt);let Kt=new pt;Kt.position.set(-6,me,-2.6),l.add(Kt),_(le(11867164,.6),0,.55,0,1.3,1.1,.8,Kt),_(Ke(M?16767120:9418952,M?1.3:.6),0,1.42,0,1.1,.62,.6,Kt);for(let Z of[1,-1])_(le(15920354),Z*.62,1.42,.36,.07,.66,.07,Kt);for(let Z=0;Z<8;Z++)_(Z%2?le(15920354):le(10820128),-.63+Z*.18,1.86,.34,.18,.05,.52,Kt,[.45,0,0]);_(le(11867164,.6),0,1.98,0,1.44,.3,.8,Kt),p(a.gold,0,1.98,.41,.11,Kt);for(let Z of[-2.75,3.95])f(a.black,Z,1.1,-2.35,.035,.05,2.3,l),d(Ke(16769184,M?2.4:.7),Z,2.34,-2.35,.14,.16,.14,l),f(a.black,Z,2.5,-2.35,.05,.12,.07,l);if(it(l,[[-6.5,3.1,-2.4],[-4.6,2.72,-2.4],[-2.7,3.05,-2.4],[-.9,2.74,-2.45],[.9,3.05,-2.5],[2.6,2.78,-2.45],[4.2,3.05,-2.4],[6.6,2.8,-2.4]],M),y)for(let[Z,et,St,F]of[[.55,2.75,16765562,.55],[-3.6,3.15,16738936,.45],[4.6,3,9099519,.5]])for(let G=0;G<16;G++){let tt=G/16*Math.PI*2;for(let Tt=1;Tt<5;Tt++)ze(d(Ke(St,2.2-Tt*.3),Z+Math.cos(tt)*F*Tt*.22,et+Math.sin(tt)*F*Tt*.22-Tt*Tt*.006,E+.5,.02,.02,.006,l))}if(Y(b,v,{day:[1.1,1.8,16774366],dusk:[.75,1.3,16752748],night:[.5,.6,11577599]}),M)for(let Z of[-2.4,2.4]){let et=new wi(16756832,6,7,1.6);et.position.set(Z,2.1,-1.7),l.add(et)}},bedroom(l,v,b){let y=(vt,qt=.8,Ie)=>u(vt,qt,Ie),M=v==="night",E=v==="dusk",I=-.11,L=-2.7,N=(vt,qt=1)=>new hn({color:0,emissive:vt,emissiveIntensity:qt}),V=y(8014640,.6),z=y(4926752,.65),J=y(15327187,.85),lt=y(9244694,.9),Pt=y(10820128,.9),Ot=y(3814969,.9),Xt=y(15920872,.8),Kt=_(y(6968919,.95),0,2.6,L-.05,16,5.6,.1,l);Kt.castShadow=!1,_(y(4404794,.9),0,.42,L+.02,16,1.06,.05,l),_(z,0,.97,L+.05,16,.07,.09,l),_(z,0,I+.09,L+.05,16,.18,.08,l);for(let vt=-10;vt<=10;vt++)_(y(3747121,.9),vt*.78,.44,L+.055,.03,.92,.02,l);for(let vt=0;vt<17;vt++){let qt=L+.2+vt*.4,Ie=_(y([7161137,7686965,6504493,7358515][vt%4],.55),0,I-.03,qt,16,.06,.394,l);Ie.castShadow=!1;for(let nn=-3;nn<=3;nn++)_(z,nn*2.3+vt%3*.77,I+.001,qt,.012,.004,.39,l).castShadow=!1}let Z=y(3813942,.95),et=f(Z,0,I+.012,-.05,2.25,2.25,.024,l,null,72);et.castShadow=!1;for(let[vt,qt]of[[2.12,J],[1.9,lt]]){let Ie=new At(new ln(vt,.022,8,90),qt);Ie.rotation.x=Math.PI/2,Ie.position.set(0,I+.026,-.05),Ie.scale.z=.3,Ie.receiveShadow=!0,l.add(Ie)}let St=f(new Zn({color:787718,transparent:!0,opacity:.55}),0,I+.03,0,1.68,1.68,.004,l,null,64);St.castShadow=!1;let F=new pt;F.position.set(-1.38,2.02,L+.03),l.add(F);let G={day:[9425141,14151935],dusk:[15764043,16763274],night:[726068,1911900]}[v];_(N(G[0],M?.8:1),0,.33,0,1.36,.7,.02,F),_(N(G[1],M?.8:1),0,-.33,0,1.36,.64,.02,F);let tt=d(N(M?16774088:E?16769162:16773808,1.5),M?.34:-.34,M?.36:E?-.2:.34,.02,.135,.135,.01,F);if(tt.castShadow=!1,M){d(N(726068,.8),.41,.4,.035,.115,.115,.01,F);for(let vt=0;vt<16;vt++)d(N(16777215,1.3),-.62+(Math.sin(vt*12.99)*43758.5%1+1)%1*1.24,-.12+(Math.sin(vt*78.23)*12345.6%1+1)%1*.74,.022,.009+vt%3*.004,.009+vt%3*.004,.004,F)}else for(let[vt,qt,Ie]of[[.28,.3,.15],[.44,.26,.11],[.13,.25,.1],[-.3,-.02,.1],[-.17,-.05,.08]])d(N(E?16767408:16777215,1.1),vt,qt,.022,Ie*1.5,Ie*.7,.01,F);for(let[vt,qt,Ie]of[[-.46,-.52,.22],[-.12,-.55,.2],[.22,-.52,.24],[.52,-.54,.19]])d(N(M?793116:E?7031344:6265426,.8),vt,qt,.03,Ie,Ie*.62,.01,F);_(Xt,0,.71,.05,1.56,.09,.12,F),_(Xt,0,-.7,.07,1.62,.1,.2,F);for(let vt of[-.73,0,.73])_(Xt,vt,0,.05,vt?.09:.05,1.4,.1,F);_(Xt,0,.02,.05,1.4,.05,.08,F);let Tt=f(z,0,.9,.14,.025,.025,2.1,F,[0,0,Math.PI/2]);for(let vt of[1,-1]){d(z,vt*1.06,.9,.14,.05,.05,.05,F);for(let qt=0;qt<5;qt++)f(lt,vt*(.66+qt*.085),.09,.14+qt%2*.05,.062,.072,1.62,F,null,14);_(a.gold,vt*.84,-.18,.21,.42,.05,.05,F)}let ft=new pt;ft.position.set(2.05,I,-1.78),l.add(ft),_(V,0,.24,0,2.9,.26,1.42,ft);for(let vt of[-1.38,1.38])for(let qt of[-.62,.62])f(z,vt,.06,qt,.05,.04,.12,ft);_(V,1.46,.72,0,.12,1.25,1.46,ft),_(V,-1.46,.4,0,.1,.55,1.46,ft),_(Xt,0,.47,0,2.76,.22,1.34,ft),d(Xt,1.02,.66,.06,.3,.14,.5,ft),d(J,.84,.72,.22,.22,.13,.32,ft,[0,0,.5]);let de=_(lt,-.42,.52,.01,1.92,.22,1.42,ft);for(let vt=0;vt<6;vt++)d(Pt,-1.25+vt*.33,.62,.02,.2,.045,.7,ft);_(J,.5,.6,.01,.2,.09,1.43,ft),p(Xt,-.35,.47,.73,.15,ft),p(Xt,-1,.47,.73,.1,ft,[0,0,.4]),p(Xt,.22,.47,.73,.1,ft,[0,0,-.4]);let Ce=new pt;Ce.position.set(-2.02,I,-2.1),l.add(Ce),_(V,0,.36,0,.74,.62,.56,Ce),_(z,0,.69,0,.82,.05,.62,Ce);for(let vt of[.5,.24])_(y(9066296,.6),0,vt,.285,.64,.21,.02,Ce),d(a.gold,0,vt,.31,.03,.03,.03,Ce);f(a.gold,-.12,.74,0,.11,.13,.04,Ce),f(a.gold,-.12,.9,0,.018,.018,.3,Ce);let Ne=new At(new Si(.15,.26,.3,28,1,!0),new hn({color:16768942,emissive:16757850,emissiveIntensity:v==="day"?.25:1.5,side:Rn}));Ne.position.set(-.12,1.14,0),Ce.add(Ne),d(N(16769704,v==="day"?.6:2.5),-.12,1.1,0,.06,.06,.06,Ce),d(a.gloss,.22,.8,.1,.095,.095,.05,Ce),d(Xt,.22,.8,.135,.075,.075,.025,Ce),_(a.black,.22,.815,.162,.008,.045,.004,Ce),_(a.black,.237,.8,.162,.038,.008,.004,Ce);for(let vt of[1,-1])d(a.gold,.22+vt*.06,.895,.1,.035,.028,.03,Ce);let Re=(vt,qt,Ie,nn,Xn,xi)=>{let be=new pt;return be.position.set(vt,qt,L+.05),l.add(be),_(Xn,0,0,0,Ie,nn,.05,be),_(xi,0,0,.02,Ie-.1,nn-.1,.03,be),be},Qe=Re(1.28,2.1,.78,1,z,y(15721686));p(a.gloss,0,.12,.04,.27,Qe),_(a.black,0,-.3,.04,.44,.045,.01,Qe),_(Ot,0,-.38,.04,.3,.03,.01,Qe);let pn=Re(2.06,2.38,.5,.5,a.gold,y(9244694));d(Xt,0,-.02,.03,.15,.14,.01,pn);for(let vt of[1,-1])d(Xt,vt*.1,.12,.03,.05,.08,.01,pn,[0,0,-vt*.3]);for(let vt of[1,-1])d(a.black,vt*.05,.01,.045,.018,.022,.006,pn);d(a.black,0,-.05,.045,.025,.018,.006,pn);let tn=new pt;tn.position.set(2.12,1.72,L+.18),l.add(tn),_(V,0,0,0,.86,.05,.28,tn),f(a.gold,-.24,.1,0,.07,.05,.05,tn),f(a.gold,-.24,.17,0,.018,.018,.12,tn),f(a.gold,-.24,.28,0,.095,.045,.14,tn);for(let vt of[1,-1]){let qt=new At(new ln(.042,.01,8,20),a.gold);qt.position.set(-.24+vt*.1,.28,0),tn.add(qt)}for(let vt=0;vt<4;vt++)_([Pt,J,Ot,y(10254908)][vt],.06+vt*.062,.15-vt%2*.02,0,.05,.25-vt%2*.04,.18,tn,vt===3?[0,0,-.16]:null);let oe=[];for(let vt=0;vt<=26;vt++){let qt=-6.5+vt*.5;oe.push([qt,3.02-.16*Math.abs(Math.sin(vt*Math.PI/4)),L+.1])}x(a.black,oe,.01,l);for(let vt=1;vt<26;vt++)d(N([16764794,16747114][vt%2],v==="day"?.7:2.2),oe[vt][0],oe[vt][1]-.07,L+.11,.036,.05,.036,l).castShadow=!1;let Qt=new pt;Qt.position.set(1.98,I+.07,-.62),Qt.rotation.y=.5,l.add(Qt),f(J,0,0,0,.045,.045,.3,Qt,[0,0,Math.PI/2]);for(let vt of[1,-1])for(let qt of[1,-1])d(J,vt*.16,0,qt*.05,.065,.06,.06,Qt);let ye=d(y(13229086,.8),-2.16,I+.15,-.72,.15,.15,.15,l),Te=new At(new ln(.151,.01,8,40),Xt);Te.position.copy(ye.position),Te.rotation.set(.6,.5,0),l.add(Te);let jt=new pt;jt.position.set(-3.75,I,-2.35),l.add(jt),_(z,0,1.15,-.16,1.5,2.3,.05,jt);for(let vt of[-.75,.75])_(V,vt,1.15,0,.06,2.3,.42,jt);for(let vt=0;vt<5;vt++)if(_(V,0,.04+vt*.56,0,1.5,.05,.42,jt),vt<4)for(let qt=0;qt<9-vt;qt++){let Ie=.3+(qt*7+vt*3)%5*.028;_([lt,J,Ot,y(9071162),y(3559531),Pt][(qt+vt*2)%6],-.62+qt*.105,.07+vt*.56+Ie/2,.02,.085,Ie,.28,jt)}d(a.gloss,.48,.07+3*.56+.13,.05,.13,.13,.13,jt),Yt(y(14180378),.14,(()=>{let vt=new pt;return vt.position.set(.5,.07+2*.56+.15,.05),jt.add(vt),vt})(),a.line);let xe=(vt,qt,Ie)=>{let nn=new pt;nn.position.set(vt,I,qt),nn.scale.setScalar(Ie),l.add(nn),f(y(14275272),0,.22,0,.26,.19,.44,nn),f(z,0,.44,0,.23,.23,.02,nn);for(let Xn=0;Xn<11;Xn++){let xi=Xn*2.4,be=.3+Xn%4*.11;d(Xn%2?y(3107628,.6):y(4162872,.6),Math.cos(xi)*be*.62,.7+be*.9+Xn%3*.1,Math.sin(xi)*be*.5,.1,.3,.035,nn,[Math.sin(xi)*.7,-xi,-Math.cos(xi)*.8])}};xe(-2.78,-2.25,.95),xe(6.1,-2.1,1.15);let _e=new pt;_e.position.set(4.75,I,-2.15),l.add(_e),_(V,0,.92,0,1.7,.07,.72,_e);for(let vt of[-.76,.76])_(z,vt,.45,0,.08,.9,.64,_e);_(a.black,0,1.36,-.16,.82,.5,.04,_e),_(N(8000024,.8),0,1.36,-.135,.76,.44,.01,_e),p(Xt,0,1.35,-.125,.11,_e),f(a.black,0,1.03,-.16,.03,.03,.18,_e),_(Ot,0,.97,.14,.56,.02,.18,_e),f(a.gloss,.56,1.03,.1,.055,.045,.13,_e);let cn=Re(4.75,2.45,1.1,.62,z,Ot);for(let vt=0;vt<3;vt++)d(vt===1?a.gold:J,-.32+vt*.32,0,.03,.11,.11,.012,cn);let We=new pt;We.position.set(-5.6,I,L+.06),l.add(We),_(z,0,1.45,0,1.3,2.95,.08,We),_(y(9066296,.6),0,1.43,.03,1.1,2.78,.07,We);for(let vt of[2.05,.8])_(V,0,vt,.07,.8,vt>1?1:.95,.03,We);d(a.gold,.44,1.38,.12,.05,.05,.05,We),b.hemi.intensity={day:.95,dusk:.6,night:.42}[v],b.key.intensity={day:1.5,dusk:1.1,night:.55}[v],b.key.color.set({day:16774370,dusk:16757370,night:10335487}[v]);let In=new wi(16756832,v==="day"?1.2:7,6,1.6);In.position.set(-2.05,1.25,-1.75),l.add(In);let Vn=new wi(16751200,v==="day"?.6:3.2,8,1.6);Vn.position.set(1.6,2.7,-1.6),l.add(Vn)}},q=new ps,Ct=new pt;q.add(Ct),q.environment=n.environment,q.environmentIntensity=.28;let Ft={hemi:new Ar(16771548,4861738,.8),key:new ys(16777215,1.2)};Ft.key.position.set(-2.4,5.5,5.5),Ft.key.castShadow=!0,Ft.key.shadow.mapSize.set(1024,1024),Ft.key.shadow.radius=6,Ft.key.shadow.bias=-.001,Ft.key.shadow.normalBias=.03,Object.assign(Ft.key.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:.5,far:16}),q.add(Ft.hemi,Ft.key);let te=null,ie="",ge=null,Pe=null,re=()=>te?`${te}|${Rr(Pe??new Date().getHours())}|${i.width}x${i.height}`:"";function Xe(){let l=re();if(l===ie)return;let v=ie.split("|"),b=l.split("|");if(ie=l,!l){n.background=null,ge?.dispose(),ge=null;return}(v[0]!==b[0]||v[1]!==b[1]||!Ct.children.length)&&(ae(Ct),st[te](Ct,b[1],Ft)),ge?.dispose(),ge=new mi(i.width,i.height,{type:e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")?Ms:pi,samples:4}),e.setRenderTarget(ge),e.render(q,r),e.setRenderTarget(null),n.background=ge.texture}let Ze=[];for(let l=0;l<46;l++){let v=new At(new ti(.05,.008,.03),new hn({color:[14426920,16119286,15778666,9276820][l%4],roughness:.5}));v.visible=!1,n.add(v),Ze.push({c:v,v:new H,r:new H,t:0})}let Ee={wear:null,form:3,fat:.5,m:.4,act:null,full:0},He=null,Ue=t.yaw??null,ee=0,en=null,Jt=0,zn=0,kn=0,En=!1,$e=null,je=2,yn=!1,Wn=0,Tn=0,ni=t.dpr||2,ci=!0,Es=!1,Ho=()=>{let l=i.clientWidth,v=i.clientHeight;if(!l||!v)return;let b=Math.min(ni,devicePixelRatio||1);e.setPixelRatio(b),e.setSize(l,v,!1),r.aspect=l/v,r.updateProjectionMatrix(),Wn=0},al=l=>l<.5?2*l*l:1-(-2*l+2)**2/2,Go={jump:.95,flex:1.9,dance:2.6,spin:1.2,wave:1.9,grow:1.5,morph:1.3,eat:2.6};function cl(l=Ze.length){for(let v of Ze.slice(0,l))v.c.visible=!0,v.t=1.6+Math.random()*.9,v.c.position.set((Math.random()-.5)*.5,2.3,(Math.random()-.5)*.5),v.v.set((Math.random()-.5)*3,2+Math.random()*2.2,(Math.random()-.5)*3),v.r.set(Math.random()*9,Math.random()*9,Math.random()*9)}function Kh(l){yn||$e?.k==="morph"||(["sleep","doze","full"].includes(xt?.act)?l="grow":xt?.act?l=l==="morph"?l:"jump":l==="flex"&&xt?.form>=4&&(l="eat"),$e={k:l,t:0,d:Go[l]||1},Fi())}let Lr=()=>{let l=He?.form!==Ee.form,v=He&&(He.act!==Ee.act||!!He.wear!=!!Ee.wear);fe=Ee.wear,He={wear:Ee.wear,form:Ee.form,fat:Ee.fat,act:Ee.act,full:Ee.full},Ae(He.form,He.fat,Ee.m,He.act,He.full),(l||v)&&!Es&&(Ue=t.yaw??(!He.act&&we[He.wear]?.22:He.act?se[He.act]??.42:Dt[He.form])),(!yn||l)&&(Wn=Wn||0)},ll=()=>!He||He.wear!==Ee.wear||He.form!==Ee.form||Math.abs(He.fat-Ee.fat)>.02||He.act!==Ee.act||Math.abs(He.full-Ee.full)>.1;function hl(l){Jt+=l,A.value=yn?0:Jt;let v=yn?0:1;He||Lr(),ll()&&!$e&&(yn?Lr():$e={k:"morph",t:0,d:Go.morph});let b=0,y=0,M=0,E=0,I=0,L=0,N=.03+.03*Math.sin(Jt*(xt.form===1?9:3.4))*v,V=1,z=xt.form>=4&&!xt.act?Math.max(0,Math.sin(Jt*.55))**6*v:0,J=1,lt=0;if($e){$e.t+=l;let F=ai($e.t/$e.d,0,1),G=Math.sin(F*Math.PI);if($e.k==="jump"){let tt=ai((F-.2)/.55,0,1);b=.42*4*tt*(1-tt),y=F<.2?-.1*Math.sin(F/.2*Math.PI):F>.75?-.12*Math.sin((F-.75)/.25*Math.PI):.04,E=-.12*Math.sin(tt*Math.PI*2),N=.2,V=3}if($e.k==="flex"&&(lt=G,y=.03*Math.sin($e.t*11)*G),$e.k==="dance"){let tt=$e.t*8.5;M=.09*Math.sin(tt)*G,b=.09*Math.abs(Math.sin(tt))*G,I=.4*Math.sin(tt/2)*G,N=.15,V=3}$e.k==="spin"&&(I=al(F)*Math.PI*2,b=.12*G),$e.k==="wave"&&(L=G,N=.14,V=2.5),$e.k==="eat"&&(z=Math.max(z,Fe(0,.2,F)*Fe(1,.8,F))),$e.k==="grow"&&(y=.05*Math.sin($e.t*16)*(1-F)),$e.k==="morph"&&(I=al(F)*Math.PI*4,J=1-.3*Math.exp(-(((F-.5)/.16)**2)),b=.25*G,F>=.5&&!$e.l&&($e.l=1,Lr(),cl(22))),F>=1&&($e=null)}let Pt=xt.act?9:xt.form,Ot=Math.sin(Jt*(xt.act==="sleep"?1.5:2.1))*v,Xt=xt.body;Rt.position.y=b,Rt.rotation.set(E,I,M),Rt.scale.setScalar(J),xt.props.scale.setScalar(J<.99?Math.max(.01,2*J-1):1),Xt.scale.set(1+.006*Ot-y*.4,1+.008*Ot+y,1+.008*Ot-y*.4);let Kt=[0,0,0],Z=null;if(xt.act&&(Z=ve(Jt,l,v),Kt=Z.hr||Kt,N=(Z.mo??.04)+(v&&!Z.slow?.02*Math.sin(Jt*5):0),Z.breathe&&Xt.scale.set(1+Z.breathe*.6,1,1+Z.breathe*1.6),(Z.slow||Z.tail)&&(V=.25),L)){let F=xt.limbs[0];F.w.rotation.z+=.3*Math.sin(Jt*10)*L}if(Pt===1){let F=Jt*8.5*v+.9;Xt.position.y=.07+.05*Math.abs(Math.sin(F)),Xt.rotation.x=.025*Math.sin(F*2);for(let G of xt.limbs)G.rotation.x=.62*Math.sin(F+G.userData.ph)*(G.userData.front?1:-1)*(G.userData.front?1:.85);Kt=[.03*Math.sin(F*2),0,0]}if(Pt===3){let F=v*.5*(1-Math.cos(Jt*1.9));Xt.position.y=.045-.15*F,Xt.rotation.x=-.02*F;for(let G of xt.limbs)G.position.y0??=G.position.y,G.scale.y=1-.15*F/(G.userData.front?.68:.63);Kt=[-.07*F,0,0]}if(Pt===0&&(Kt=[.02*Ot,.16*Math.sin(Jt*.7)*v,.05*Math.sin(Jt*1.1)*v]),Pt===2&&(Xt.scale.x+=.035*lt+.01*Ot,Xt.scale.z+=.03*lt,Kt=[-.05*lt,.06*Math.sin(Jt*.8)*v,0]),Pt===4||Pt===5){Kt=[-.05+.05*z,.03*Math.sin(Jt)*v,.05*Math.sin(Jt*1.7)*v];let[F,G]=xt.limbs;F.rotation.set(-.55*z-.25*L,-.35*z*(Pt===5?1:.9),.25*L*Math.sin(Jt*9)),Pt===5&&(G.rotation.x=-.06*Math.sin(Jt*1.7)*v),z>.5&&(N=.1*Math.abs(Math.sin(Jt*12))),xt.limbs[2].rotation.x=.05*Math.sin(Jt*2.3)*v,xt.limbs[3].rotation.x=.05*Math.sin(Jt*2.3+1.5)*v}else if(Pt!==9)if(L&&Pt!==3){let F=xt.limbs[0];F.rotation.x=-1.25*L+0,F.rotation.z=.25*Math.sin(Jt*10)*L}else Pt!==1&&(xt.limbs[0].rotation.x=0,xt.limbs[0].rotation.z=0);Z?xt.headG.rotation.set(...Kt):xt.headG.rotation.set(Kt[0]+(Pt>=4?-.06:0),Kt[1]+[-.28,-.24,-.16,-.34,-.04,-.02][Pt],Kt[2]+(Pt<4?.05:.02)),xt.head.jaw.rotation.x=N,xt.tail.rotation.z=.16*Math.sin(Jt*5*(V>1?2:1))*v*Math.min(2,V),xt.tail.rotation.y=.12*Math.sin(Jt*3.1)*v,je-=l,je<-.13&&(je=2+Math.random()*3.5);for(let F of xt.head.eyes)F.scale.y=je<0&&v?.1:.84;Lt.children.forEach((F,G)=>{let tt=F.userData,Tt=tt.s;if(tt.orb!=null){let ft=Jt*.9*v+tt.orb*6.283;F.position.set(Math.cos(ft)*1.05,1.15+.5*Math.sin(ft*1.7+tt.orb*9),Math.sin(ft)*.8),F.scale.setScalar(Tt*(.7+.5*Math.sin(Jt*4+G*2)*v));return}if(tt.z!=null){let ft=(Jt*.28*v+tt.z+.15)%1,de=xt.act==="sleep";F.position.set((de?-.55:.42)+.42*ft+.05*Math.sin(Jt*2+G),(de?1.25:1.75)+.85*ft,.3),F.scale.setScalar(.09+.15*ft),F.rotation.z=.25*Math.sin(Jt*1.4+G*2),F.visible=ft>.05&&ft<.96;return}if(tt.note!=null){let ft=(Jt*.4*v+tt.note+.1)%1;F.position.set((G%2?1:-1)*(.95+.25*ft)+.06*Math.sin(Jt*4+G),.9+1*ft,.3),F.scale.setScalar(Math.sin(ft*Math.PI)*.95+.05),F.rotation.z=.2*Math.sin(Jt*5+G);return}if(tt.line){F.visible=Math.abs(Math.sin(Ue))>.25,F.position.x=-Math.sign(Math.sin(Ue)||1)*(1.15+.18*((Jt*2.4+G*.33)%1));return}F.scale.setScalar(Tt*(1+(Tt===1&&Pt===9?.03:.14)*Math.sin(Jt*3.2+G*1.7)*v)),Pt===1&&(F.visible=Math.abs(Math.sin(Ue))>.25,F.position.x=-Math.sign(Math.sin(Ue)||1)*(1.26+.1*((Jt*2.2+G*.33)%1)))}),Lt.visible=J>.97,en||(ee*=Math.exp(-l*2.3),Ue+=ee*l),at.rotation.y=Ue,Sn.rotation.y=Ue;for(let F of Ze)F.c.visible&&(F.t-=l,F.v.y-=5.5*l,F.v.multiplyScalar(1-l*.9),F.c.position.addScaledVector(F.v,l),F.c.rotation.set(F.r.x*Jt,F.r.y*Jt,F.r.z),(F.t<0||F.c.position.y<0)&&(F.c.visible=!1));let et=Math.tan(r.fov*Math.PI/360),St=Math.max(1.72/et,1.6/(et*r.aspect))*(t.zoom||1);Wn=Wn?Me(Wn,St,1-Math.exp(-l*4)):St,r.position.set(0,1.2+Wn*.13,Wn),r.lookAt(0,1.2,0),(te||ie)&&(r.updateMatrixWorld(),Xe()),e.render(n,r),ci&&(ci=!1,t.onReady?.())}let ul=()=>$e||en||Math.abs(ee)>.02||ll()||Ze.some(l=>l.c.visible);function Wo(l){if(kn=0,!En)return;let v=l-zn;if(v<(ul()?14:31)){kn=requestAnimationFrame(Wo);return}if(zn=l,Tn=v>42&&v<400?Tn+1:Math.max(0,Tn-2),Tn>20)if(Tn=0,B.k)ni>1.25&&(ni=1.25,o.shadow.mapSize.set(512,512),o.shadow.map?.dispose(),o.shadow.map=null,Ho());else{B.k=.6;for(let b of k)b.lod(.6)}hl(Math.min($e?.14:.05,v/1e3)),(!yn||ul())&&(kn=requestAnimationFrame(Wo))}function Fi(){En&&!kn&&(kn=requestAnimationFrame(Wo))}i.style.touchAction="pan-y",i.addEventListener("pointerdown",l=>{en={x:l.clientX,y:l.clientY,yaw:Ue,t:performance.now(),m:0,px:l.clientX,pt:performance.now()},ee=0,i.setPointerCapture(l.pointerId),Fi()}),i.addEventListener("pointermove",l=>{if(!en)return;let v=l.clientX-en.x,b=performance.now();en.m=Math.max(en.m,Dn(v,l.clientY-en.y)),en.m>8&&(Es=!0),Ue=en.yaw+v*.011;let y=(l.clientX-en.px)*.011/Math.max(.008,(b-en.pt)/1e3);ee=Me(ee,ai(y,-14,14),.5),en.px=l.clientX,en.pt=b,Fi()});let dl=l=>{if(!en)return;let v=l.type==="pointerup"&&en.m<8&&performance.now()-en.t<450;(performance.now()-en.pt>90||yn)&&(ee=0),en=null,v&&t.onTap?.(),Fi()};i.addEventListener("pointerup",dl),i.addEventListener("pointercancel",dl),i.addEventListener("keydown",l=>{(l.key==="ArrowLeft"||l.key==="ArrowRight")&&(l.preventDefault(),Es=!0,Ue+=l.key==="ArrowLeft"?-.3:.3,Fi()),(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),t.onTap?.())});let fl=new ResizeObserver(()=>{Ho(),Fi()});return fl.observe(i),Ho(),{play:Kh,party:cl,show(l){En=l,zn=performance.now(),l?Fi():kn&&(cancelAnimationFrame(kn),kn=0)},set(l){if(l.form!=null&&(Ee.form=ai(Math.round(l.form),0,5)),l.fat!=null&&(Ee.fat=ai(l.fat,0,1)),l.m!=null&&(Ee.m=l.m),l.act!==void 0&&(Ee.act=vn[l.act]?l.act:null),l.fit!==void 0&&(Ee.wear=we[l.fit]?l.fit:null),l.full!=null&&(Ee.full=ai(l.full,0,1)),l.room!==void 0&&(te=st[l.room]?l.room:null),l.hour!==void 0&&(Pe=l.hour),l.still!=null&&(yn=l.still),l.now&&($e=null,Lr()),l.acc){let v=!1;for(let b in Se){let y=l.acc.includes(b)?1:0;Se[b]!==y&&(Se[b]=y,v=!0)}v&&qe()}l.part!=null&&ws.forEach((v,b)=>{v.material=b<Math.round(l.part*60)?Ei:sr}),Fi()},info:()=>({...e.info.render}),frame(l={}){return l.yaw!=null&&(Ue=l.yaw),l.t!=null&&(Jt=l.t),l.move&&($e={k:l.move,t:l.at,d:Go[l.move]}),hl(1e-4),He.form},dispose(){En=!1,ge?.dispose(),fl.disconnect(),e.dispose()}}}export{Ag as createAvatar};
