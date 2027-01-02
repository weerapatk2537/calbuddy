/* CalBuddy avatar. Source: src/avatar.src.js. Includes three.js r170, MIT License, see src/THREE-LICENSE.txt */
var oh=0,Tc=1,ch=2;var Dl=1,pc=2,ei=3,vi=0,fn=1,yn=2,_i=0,us=1,Ac=2,Cc=3,Rc=4,lh=5,Pi=100,hh=101,uh=102,dh=103,fh=104,ph=200,mh=201,gh=202,_h=203,Xa=204,qa=205,xh=206,vh=207,yh=208,Mh=209,Sh=210,bh=211,wh=212,Eh=213,Th=214,Ya=0,Za=1,$a=2,ms=3,Ja=4,Ka=5,Qa=6,ja=7,Ul=0,Ah=1,Ch=2,xi=0,Rh=1,Ih=2,Ph=3,mc=4,Lh=5,Dh=6,Uh=7;var Nl=300,gs=301,_s=302,to=303,eo=304,ra=306,no=1e3,Ui=1001,io=1002,On=1003,Nh=1004;var ir=1005;var Xn=1006,ha=1007;var Ni=1008;var Bn=1009,Fl=1010,Ol=1011,Xs=1012,gc=1013,Fi=1014,ii=1015,Xi=1016,_c=1017,xc=1018,xs=1020,Bl=35902,zl=1021,kl=1022,Fn=1023,Vl=1024,Hl=1025,ds=1026,vs=1027,Gl=1028,vc=1029,Wl=1030,yc=1031;var Mc=1033,Cr=33776,Rr=33777,Ir=33778,Pr=33779,so=35840,ro=35841,ao=35842,oo=35843,co=36196,lo=37492,ho=37496,uo=37808,fo=37809,po=37810,mo=37811,go=37812,_o=37813,xo=37814,vo=37815,yo=37816,Mo=37817,So=37818,bo=37819,wo=37820,Eo=37821,Lr=36492,To=36494,Ao=36495,Xl=36283,Co=36284,Ro=36285,Io=36286;var Dr=2300,Po=2301,ua=2302,Ic=2400,Pc=2401,Lc=2402;var Fh=3200,Oh=3201;var ql=0,Bh=1,gi="",vn="srgb",Es="srgb-linear",aa="linear",Ge="srgb";var $i=7680;var Dc=519,zh=512,kh=513,Vh=514,Yl=515,Hh=516,Gh=517,Wh=518,Xh=519,Uc=35044;var Nc="300 es",si=2e3,Ur=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var da=Math.PI/180,Lo=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function qh(i,t){return(i%t+t)%t}function fa(i,t,e){return(1-e)*i+e*t}function Ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],p=n[2],u=n[5],m=n[8],x=s[0],_=s[3],f=s[6],P=s[1],E=s[4],b=s[7],W=s[2],F=s[5],O=s[8];return r[0]=a*x+o*P+l*W,r[3]=a*_+o*E+l*F,r[6]=a*f+o*b+l*O,r[1]=h*x+c*P+d*W,r[4]=h*_+c*E+d*F,r[7]=h*f+c*b+d*O,r[2]=p*x+u*P+m*W,r[5]=p*_+u*E+m*F,r[8]=p*f+u*b+m*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,p=o*l-c*r,u=h*r-a*l,m=e*d+n*p+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*h-c*n)*x,t[2]=(o*n-s*a)*x,t[3]=p*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pa=new we;function Zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){let i=Nr("canvas");return i.style.display="block",i}var Fc={};function zs(i){i in Fc||(Fc[i]=!0,console.warn(i))}function Zh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $h(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ue={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ge&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ge&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oc=[.64,.33,.3,.6,.15,.06],Bc=[.2126,.7152,.0722],zc=[.3127,.329],kc=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ue.define({[Es]:{primaries:Oc,whitePoint:zc,transfer:aa,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:Bc,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Oc,whitePoint:zc,transfer:Ge,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:Bc,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var Ji,Do=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=Nr("canvas")),Ji.width=t.width,Ji.height=t.height;let n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kh=0,Fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ma(s[a].image)):r.push(ma(s[a]))}else r=ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qh=0,Cn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=Xn,a=Ni,o=Fn,l=Bn,h=i.DEFAULT_ANISOTROPY,c=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ts(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Nl;Cn.DEFAULT_ANISOTROPY=1;var We=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],p=l[1],u=l[5],m=l[9],x=l[2],_=l[6],f=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+x)<.1&&Math.abs(m+_)<.1&&Math.abs(h+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,b=(u+1)/2,W=(f+1)/2,F=(c+p)/4,O=(d+x)/4,z=(m+_)/4;return E>b&&E>W?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=F/n,r=O/n):b>W?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=F/s,r=z/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=O/r,s=z/r),this.set(n,s,r,e),this}let P=Math.sqrt((_-m)*(_-m)+(d-x)*(d-x)+(p-c)*(p-c));return Math.abs(P)<.001&&(P=1),this.x=(_-m)/P,this.y=(d-x)/P,this.z=(p-c)/P,this.w=Math.acos((h+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],p=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==p||h!==u||c!==m){let _=1-o,f=l*p+h*u+c*m+d*x,P=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let W=Math.sqrt(E),F=Math.atan2(W,f*P);_=Math.sin(_*F)/W,o=Math.sin(o*F)/W}let b=o*P;if(l=l*_+p*b,h=h*_+u*b,c=c*_+m*b,d=d*_+x*b,_===1-o){let W=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=W,h*=W,c*=W,d*=W}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],p=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+c*d+l*u-h*p,t[e+1]=l*m+c*p+h*d-o*u,t[e+2]=h*m+c*u+o*p-l*d,t[e+3]=c*m-o*d-l*p-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),p=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=p*c*d+h*u*m,this._y=h*u*d-p*c*m,this._z=h*c*m+p*u*d,this._w=h*c*d-p*u*m;break;case"YXZ":this._x=p*c*d+h*u*m,this._y=h*u*d-p*c*m,this._z=h*c*m-p*u*d,this._w=h*c*d+p*u*m;break;case"ZXY":this._x=p*c*d-h*u*m,this._y=h*u*d+p*c*m,this._z=h*c*m+p*u*d,this._w=h*c*d-p*u*m;break;case"ZYX":this._x=p*c*d-h*u*m,this._y=h*u*d+p*c*m,this._z=h*c*m-p*u*d,this._w=h*c*d+p*u*m;break;case"YZX":this._x=p*c*d+h*u*m,this._y=h*u*d+p*c*m,this._z=h*c*m-p*u*d,this._w=h*c*d-p*u*m;break;case"XZY":this._x=p*c*d-h*u*m,this._y=h*u*d-p*c*m,this._z=h*c*m+p*u*d,this._w=h*c*d+p*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],p=n+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new B,Hc=new Mi,Oi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),rr.subVectors(this.max,Us),Ki.subVectors(t.a,Us),Qi.subVectors(t.b,Us),ji.subVectors(t.c,Us),hi.subVectors(Qi,Ki),ui.subVectors(ji,Qi),wi.subVectors(Ki,ji);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-wi.z,wi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,wi.z,0,-wi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-wi.y,wi.x,0];return!_a(e,Ki,Qi,ji,rr)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Ki,Qi,ji,rr))?!1:(ar.crossVectors(hi,ui),e=[ar.x,ar.y,ar.z],_a(e,Ki,Qi,ji,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new B,new B,new B,new B,new B,new B,new B,new B],Dn=new B,sr=new Oi,Ki=new B,Qi=new B,ji=new B,hi=new B,ui=new B,wi=new B,Us=new B,rr=new B,ar=new B,Ei=new B;function _a(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),h=e.dot(Ei),c=n.dot(Ei);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var jh=new Oi,Ns=new B,xa=new B,qs=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(xa)),this.expandByPoint(Ns.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new B,va=new B,or=new B,di=new B,ya=new B,cr=new B,Ma=new B,Fo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),di.copy(this.origin).sub(va);let r=t.distanceTo(e)*.5,a=-this.direction.dot(or),o=di.dot(this.direction),l=-di.dot(or),h=di.lengthSq(),c=Math.abs(1-a*a),d,p,u,m;if(c>0)if(d=a*l-o,p=a*o-l,m=r*c,d>=0)if(p>=-m)if(p<=m){let x=1/c;d*=x,p*=x,u=d*(d+a*p+2*o)+p*(a*d+p+2*l)+h}else p=r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+h;else p=-r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+h;else p<=-m?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+h):p<=m?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+h):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+h);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(va).addScaledVector(or,p),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){ya.subVectors(e,t),cr.subVectors(n,t),Ma.crossVectors(ya,cr);let a=this.direction.dot(Ma),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);let l=o*this.direction.dot(cr.crossVectors(di,cr));if(l<0)return null;let h=o*this.direction.dot(ya.cross(di));if(h<0||l+h>a)return null;let c=-o*di.dot(Ma);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(t,e,n,s,r,a,o,l,h,c,d,p,u,m,x,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,d,p,u,m,x,_)}set(t,e,n,s,r,a,o,l,h,c,d,p,u,m,x,_){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=p,f[3]=u,f[7]=m,f[11]=x,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*c,u=a*d,m=o*c,x=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=u+m*h,e[5]=p-x*h,e[9]=-o*l,e[2]=x-p*h,e[6]=m+u*h,e[10]=a*l}else if(t.order==="YXZ"){let p=l*c,u=l*d,m=h*c,x=h*d;e[0]=p+x*o,e[4]=m*o-u,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=u*o-m,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*c,u=l*d,m=h*c,x=h*d;e[0]=p-x*o,e[4]=-a*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*c,e[9]=x-p*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*c,u=a*d,m=o*c,x=o*d;e[0]=l*c,e[4]=m*h-u,e[8]=p*h+x,e[1]=l*d,e[5]=x*h+p,e[9]=u*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*h,m=o*l,x=o*h;e[0]=l*c,e[4]=x-p*d,e[8]=m*d+u,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*d+m,e[10]=p-x*d}else if(t.order==="XZY"){let p=a*l,u=a*h,m=o*l,x=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=p*d+x,e[5]=a*c,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*c,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tu,t,eu)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),fi.crossVectors(n,Sn),fi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),fi.crossVectors(n,Sn)),fi.normalize(),lr.crossVectors(Sn,fi),s[0]=fi.x,s[4]=lr.x,s[8]=Sn.x,s[1]=fi.y,s[5]=lr.y,s[9]=Sn.y,s[2]=fi.z,s[6]=lr.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],p=n[9],u=n[13],m=n[2],x=n[6],_=n[10],f=n[14],P=n[3],E=n[7],b=n[11],W=n[15],F=s[0],O=s[4],z=s[8],S=s[12],v=s[1],D=s[5],$=s[9],q=s[13],tt=s[2],ot=s[6],K=s[10],at=s[14],Q=s[3],nt=s[7],Rt=s[11],Xt=s[15];return r[0]=a*F+o*v+l*tt+h*Q,r[4]=a*O+o*D+l*ot+h*nt,r[8]=a*z+o*$+l*K+h*Rt,r[12]=a*S+o*q+l*at+h*Xt,r[1]=c*F+d*v+p*tt+u*Q,r[5]=c*O+d*D+p*ot+u*nt,r[9]=c*z+d*$+p*K+u*Rt,r[13]=c*S+d*q+p*at+u*Xt,r[2]=m*F+x*v+_*tt+f*Q,r[6]=m*O+x*D+_*ot+f*nt,r[10]=m*z+x*$+_*K+f*Rt,r[14]=m*S+x*q+_*at+f*Xt,r[3]=P*F+E*v+b*tt+W*Q,r[7]=P*O+E*D+b*ot+W*nt,r[11]=P*z+E*$+b*K+W*Rt,r[15]=P*S+E*q+b*at+W*Xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],p=t[10],u=t[14],m=t[3],x=t[7],_=t[11],f=t[15];return m*(+r*l*d-s*h*d-r*o*p+n*h*p+s*o*u-n*l*u)+x*(+e*l*u-e*h*p+r*a*p-s*a*u+s*h*c-r*l*c)+_*(+e*h*d-e*o*u-r*a*d+n*a*u+r*o*c-n*h*c)+f*(-s*o*c-e*l*d+e*o*p+s*a*d-n*a*p+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],p=t[10],u=t[11],m=t[12],x=t[13],_=t[14],f=t[15],P=d*_*h-x*p*h+x*l*u-o*_*u-d*l*f+o*p*f,E=m*p*h-c*_*h-m*l*u+a*_*u+c*l*f-a*p*f,b=c*x*h-m*d*h+m*o*u-a*x*u-c*o*f+a*d*f,W=m*d*l-c*x*l-m*o*p+a*x*p+c*o*_-a*d*_,F=e*P+n*E+s*b+r*W;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=P*O,t[1]=(x*p*r-d*_*r-x*s*u+n*_*u+d*s*f-n*p*f)*O,t[2]=(o*_*r-x*l*r+x*s*h-n*_*h-o*s*f+n*l*f)*O,t[3]=(d*l*r-o*p*r-d*s*h+n*p*h+o*s*u-n*l*u)*O,t[4]=E*O,t[5]=(c*_*r-m*p*r+m*s*u-e*_*u-c*s*f+e*p*f)*O,t[6]=(m*l*r-a*_*r-m*s*h+e*_*h+a*s*f-e*l*f)*O,t[7]=(a*p*r-c*l*r+c*s*h-e*p*h-a*s*u+e*l*u)*O,t[8]=b*O,t[9]=(m*d*r-c*x*r-m*n*u+e*x*u+c*n*f-e*d*f)*O,t[10]=(a*x*r-m*o*r+m*n*h-e*x*h-a*n*f+e*o*f)*O,t[11]=(c*o*r-a*d*r-c*n*h+e*d*h+a*n*u-e*o*u)*O,t[12]=W*O,t[13]=(c*x*s-m*d*s+m*n*p-e*x*p-c*n*_+e*d*_)*O,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*_-e*o*_)*O,t[15]=(a*d*s-c*o*s+c*n*l-e*d*l-a*n*p+e*o*p)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,p=r*h,u=r*c,m=r*d,x=a*c,_=a*d,f=o*d,P=l*h,E=l*c,b=l*d,W=n.x,F=n.y,O=n.z;return s[0]=(1-(x+f))*W,s[1]=(u+b)*W,s[2]=(m-E)*W,s[3]=0,s[4]=(u-b)*F,s[5]=(1-(p+f))*F,s[6]=(_+P)*F,s[7]=0,s[8]=(m+E)*O,s[9]=(_-P)*O,s[10]=(1-(p+x))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let h=1/r,c=1/a,d=1/o;return Un.elements[0]*=h,Un.elements[1]*=h,Un.elements[2]*=h,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=si){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),u,m;if(o===si)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ur)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si){let l=this.elements,h=1/(e-t),c=1/(n-s),d=1/(a-r),p=(e+t)*h,u=(n+s)*c,m,x;if(o===si)m=(a+r)*d,x=-2*d;else if(o===Ur)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new B,Un=new qe,tu=new B(0,0,0),eu=new B(1,1,1),fi=new B,lr=new B,Sn=new B,Gc=new qe,Wc=new Mi,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nu=0,Xc=new B,es=new Mi,Qn=new qe,hr=new B,Fs=new B,iu=new B,su=new Mi,qc=new B(1,0,0),Yc=new B(0,1,0),Zc=new B(0,0,1),$c={type:"added"},ru={type:"removed"},ns={type:"childadded",child:null},Sa={type:"childremoved",child:null},gn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new qn,n=new Mi,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new we}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Fs,hr,this.up):Qn.lookAt(hr,Fs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Qn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ru),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new B(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new B,jn=new B,ba=new B,ti=new B,is=new B,ss=new B,Jc=new B,wa=new B,Ea=new B,Ta=new B,Aa=new We,Ca=new We,Ra=new We,Li=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),jn.subVectors(n,e),ba.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(jn),l=Nn.dot(ba),h=jn.dot(jn),c=jn.dot(ba),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(h*l-o*c)*p,m=(a*c-o*l)*p;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Aa.setScalar(0),Ca.setScalar(0),Ra.setScalar(0),Aa.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ca,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),jn.subVectors(t,e),Nn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Nn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,n),ss.subVectors(r,n),wa.subVectors(t,n);let l=is.dot(wa),h=ss.dot(wa);if(l<=0&&h<=0)return e.copy(n);Ea.subVectors(t,s);let c=is.dot(Ea),d=ss.dot(Ea);if(c>=0&&d<=c)return e.copy(s);let p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(is,a);Ta.subVectors(t,r);let u=is.dot(Ta),m=ss.dot(Ta);if(m>=0&&u<=m)return e.copy(r);let x=u*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(ss,o);let _=c*m-u*d;if(_<=0&&d-c>=0&&u-m>=0)return Jc.subVectors(r,s),o=(d-c)/(d-c+(u-m)),e.copy(s).addScaledVector(Jc,o);let f=1/(_+x+p);return a=x*f,o=p*f,e.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=qh(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ia(a,r,t+1/3),this.g=Ia(a,r,t),this.b=Ia(a,r,t-1/3)}return Ue.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=$l[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Ue.fromWorkingColorSpace(un.copy(this),t),Math.round(an(un.r*255,0,255))*65536+Math.round(an(un.g*255,0,255))*256+Math.round(an(un.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.fromWorkingColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=vn){Ue.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(ur);let n=fa(pi.h,ur.h,e),s=fa(pi.s,ur.s,e),r=fa(pi.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ae;Ae.NAMES=$l;var au=0,Bi=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Ts(),this.name="",this.blending=us,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rn=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new B,dr=new Tt,on=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uc&&(t.usage=this.usage),t}};var zr=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kr=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ye=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},ou=0,An=new qe,Pa=new gn,rs=new B,bn=new Oi,Os=new Oi,rn=new B,pn=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?kr:zr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(bn.min,Os.min),bn.expandByPoint(rn),rn.addVectors(bn.max,Os.max),bn.expandByPoint(rn)):(bn.expandByPoint(Os.min),bn.expandByPoint(Os.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)rn.fromBufferAttribute(o,h),l&&(rs.fromBufferAttribute(t,h),rn.add(rs)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new B,l[z]=new B;let h=new B,c=new B,d=new B,p=new Tt,u=new Tt,m=new Tt,x=new B,_=new B;function f(z,S,v){h.fromBufferAttribute(n,z),c.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),p.fromBufferAttribute(r,z),u.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),c.sub(h),d.sub(h),u.sub(p),m.sub(p);let D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(D),_.copy(d).multiplyScalar(u.x).addScaledVector(c,-m.x).multiplyScalar(D),o[z].add(x),o[S].add(x),o[v].add(x),l[z].add(_),l[S].add(_),l[v].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let z=0,S=P.length;z<S;++z){let v=P[z],D=v.start,$=v.count;for(let q=D,tt=D+$;q<tt;q+=3)f(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let E=new B,b=new B,W=new B,F=new B;function O(z){W.fromBufferAttribute(s,z),F.copy(W);let S=o[z];E.copy(S),E.sub(W.multiplyScalar(W.dot(S))).normalize(),b.crossVectors(F,S);let D=b.dot(l[z])<0?-1:1;a.setXYZW(z,E.x,E.y,E.z,D)}for(let z=0,S=P.length;z<S;++z){let v=P[z],D=v.start,$=v.count;for(let q=D,tt=D+$;q<tt;q+=3)O(t.getX(q+0)),O(t.getX(q+1)),O(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,h=new B,c=new B,d=new B;if(t)for(let p=0,u=t.count;p<u;p+=3){let m=t.getX(p+0),x=t.getX(p+1),_=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,_),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,p=new h.constructor(l.length*c),u=0,m=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*c;for(let f=0;f<c;f++)p[m++]=h[u++]}return new on(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let p=h[c],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){let u=h[d];c.push(u.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let p=0,u=d.length;p<u;p++)c.push(d[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new qe,Ti=new Fo,fr=new qs,Qc=new B,pr=new B,mr=new B,gr=new B,La=new B,_r=new B,jc=new B,xr=new B,kt=class extends gn{constructor(t=new pn,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(La.fromBufferAttribute(d,t),a?_r.addScaledVector(La,c):_r.addScaledVector(La.sub(e),c))}e.add(_r)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(fr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(fr,Qc)===null||Ti.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(Kc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=p.length;m<x;m++){let _=p[m],f=a[_.materialIndex],P=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=P,W=E;b<W;b+=3){let F=o.getX(b),O=o.getX(b+1),z=o.getX(b+2);s=vr(this,f,t,n,h,c,d,F,O,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let _=m,f=x;_<f;_+=3){let P=o.getX(_),E=o.getX(_+1),b=o.getX(_+2);s=vr(this,a,t,n,h,c,d,P,E,b),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=p.length;m<x;m++){let _=p[m],f=a[_.materialIndex],P=Math.max(_.start,u.start),E=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let b=P,W=E;b<W;b+=3){let F=b,O=b+1,z=b+2;s=vr(this,f,t,n,h,c,d,F,O,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let _=m,f=x;_<f;_+=3){let P=_,E=_+1,b=_+2;s=vr(this,a,t,n,h,c,d,P,E,b),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function cu(i,t,e,n,s,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vi,o),l===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(xr);return h<e.near||h>e.far?null:{distance:h,point:xr.clone(),object:i}}function vr(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,pr),i.getVertexPosition(l,mr),i.getVertexPosition(h,gr);let c=cu(i,t,e,n,pr,mr,gr,jc);if(c){let d=new B;Li.getBarycoord(jc,pr,mr,gr,d),s&&(c.uv=Li.getInterpolatedAttribute(s,o,l,h,d,new Tt)),r&&(c.uv1=Li.getInterpolatedAttribute(r,o,l,h,d,new Tt)),a&&(c.normal=Li.getInterpolatedAttribute(a,o,l,h,d,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new B,materialIndex:0};Li.getNormal(pr,mr,gr,p.normal),c.face=p,c.barycoord=d}return c}var wn=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],p=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(d,2));function m(x,_,f,P,E,b,W,F,O,z,S){let v=b/O,D=W/z,$=b/2,q=W/2,tt=F/2,ot=O+1,K=z+1,at=0,Q=0,nt=new B;for(let Rt=0;Rt<K;Rt++){let Xt=Rt*D-q;for(let Me=0;Me<ot;Me++){let Se=Me*v-$;nt[x]=Se*P,nt[_]=Xt*E,nt[f]=tt,h.push(nt.x,nt.y,nt.z),nt[x]=0,nt[_]=0,nt[f]=F>0?1:-1,c.push(nt.x,nt.y,nt.z),d.push(Me/O),d.push(1-Rt/z),at+=1}}for(let Rt=0;Rt<z;Rt++)for(let Xt=0;Xt<O;Xt++){let Me=p+Xt+ot*Rt,Se=p+Xt+ot*(Rt+1),lt=p+(Xt+1)+ot*(Rt+1),St=p+(Xt+1)+ot*Rt;l.push(Me,Se,St),l.push(Se,lt,St),Q+=6}o.addGroup(u,Q,S),u+=Q,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function lu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var hu={clone:ys,merge:mn},uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new B,tl=new Tt,el=new Tt,dn=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,tl,el),e.subVectors(el,tl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(da*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},as=-90,os=1,Oo=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(as,os,t,e);s.layers=this.layers,this.add(s);let r=new dn(as,os,t,e);r.layers=this.layers,this.add(r);let a=new dn(as,os,t,e);a.layers=this.layers,this.add(a);let o=new dn(as,os,t,e);o.layers=this.layers,this.add(o);let l=new dn(as,os,t,e);l.layers=this.layers,this.add(l);let h=new dn(as,os,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,p,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hr=class extends Cn{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:_i});r.uniforms.tEquirect.value=e;let a=new kt(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Xn),new Oo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Da=new B,fu=new B,pu=new we,ni=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Da.subVectors(n,e).cross(fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pu.getNormalMatrix(t),s=this.coplanarPoint(Da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new qs,yr=new B,Ys=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],p=s[7],u=s[8],m=s[9],x=s[10],_=s[11],f=s[12],P=s[13],E=s[14],b=s[15];if(n[0].setComponents(l-r,p-h,_-u,b-f).normalize(),n[1].setComponents(l+r,p+h,_+u,b+f).normalize(),n[2].setComponents(l+a,p+c,_+m,b+P).normalize(),n[3].setComponents(l-a,p-c,_-m,b-P).normalize(),n[4].setComponents(l-o,p-d,_-x,b-E).normalize(),e===si)n[5].setComponents(l+o,p+d,_+x,b+E).normalize();else if(e===Ur)n[5].setComponents(o,d,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mu(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),o.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<d.length;u++){let m=d[p],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,d[p]=x)}d.length=p+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Gr=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=t/o,p=e/l,u=[],m=[],x=[],_=[];for(let f=0;f<c;f++){let P=f*p-a;for(let E=0;E<h;E++){let b=E*d-r;m.push(b,-P,0),x.push(0,0,1),_.push(E/o),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let P=0;P<o;P++){let E=P+h*f,b=P+h*(f+1),W=P+1+h*(f+1),F=P+1+h*f;u.push(E,b,F),u.push(b,W,F)}this.setIndex(u),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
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
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ru=`#ifdef USE_IRIDESCENCE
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
#endif`,Iu=`#ifdef USE_BUMPMAP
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zu=`#define PI 3.141592653589793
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
} // validated`,ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vu=`vec3 transformedNormal = objectNormal;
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
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_FOG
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
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,od=`uniform bool receiveShadow;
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
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fd=`PhysicalMaterial material;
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xd=`#if defined( USE_LOGDEPTHBUF )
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
#endif`,Sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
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
#endif`,tf=`float getShadowMask() {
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
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,bf=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Ef=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`uniform float scale;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Lf=`#define LAMBERT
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
}`,Df=`#define LAMBERT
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
}`,Uf=`#define MATCAP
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
}`,Nf=`#define MATCAP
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
}`,Ff=`#define NORMAL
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define PHONG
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
}`,zf=`#define PHONG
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
}`,kf=`#define STANDARD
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
}`,Vf=`#define STANDARD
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
}`,Hf=`#define TOON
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
}`,Gf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 color;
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
}`,Zf=`uniform float rotation;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:gu,alphahash_pars_fragment:_u,alphamap_fragment:xu,alphamap_pars_fragment:vu,alphatest_fragment:yu,alphatest_pars_fragment:Mu,aomap_fragment:Su,aomap_pars_fragment:bu,batching_pars_vertex:wu,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:Cu,iridescence_fragment:Ru,bumpmap_pars_fragment:Iu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Fu,color_pars_vertex:Ou,color_vertex:Bu,common:zu,cube_uv_reflection_fragment:ku,defaultnormal_vertex:Vu,displacementmap_pars_vertex:Hu,displacementmap_vertex:Gu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:qu,colorspace_pars_fragment:Yu,envmap_fragment:Zu,envmap_common_pars_fragment:$u,envmap_pars_fragment:Ju,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:cd,envmap_vertex:Qu,fog_vertex:ju,fog_pars_vertex:td,fog_fragment:ed,fog_pars_fragment:nd,gradientmap_pars_fragment:id,lightmap_pars_fragment:sd,lights_lambert_fragment:rd,lights_lambert_pars_fragment:ad,lights_pars_begin:od,lights_toon_fragment:ld,lights_toon_pars_fragment:hd,lights_phong_fragment:ud,lights_phong_pars_fragment:dd,lights_physical_fragment:fd,lights_physical_pars_fragment:pd,lights_fragment_begin:md,lights_fragment_maps:gd,lights_fragment_end:_d,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Md,map_fragment:Sd,map_pars_fragment:bd,map_particle_fragment:wd,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:Ad,morphinstance_vertex:Cd,morphcolor_vertex:Rd,morphnormal_vertex:Id,morphtarget_pars_vertex:Pd,morphtarget_vertex:Ld,normal_fragment_begin:Dd,normal_fragment_maps:Ud,normal_pars_fragment:Nd,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:Vd,iridescence_pars_fragment:Hd,opaque_fragment:Gd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:Zd,roughnessmap_fragment:$d,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Qd,shadowmap_vertex:jd,shadowmask_pars_fragment:tf,skinbase_vertex:ef,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:af,specularmap_pars_fragment:of,tonemapping_fragment:cf,tonemapping_pars_fragment:lf,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:_f,backgroundCube_vert:xf,backgroundCube_frag:vf,cube_vert:yf,cube_frag:Mf,depth_vert:Sf,depth_frag:bf,distanceRGBA_vert:wf,distanceRGBA_frag:Ef,equirect_vert:Tf,equirect_frag:Af,linedashed_vert:Cf,linedashed_frag:Rf,meshbasic_vert:If,meshbasic_frag:Pf,meshlambert_vert:Lf,meshlambert_frag:Df,meshmatcap_vert:Uf,meshmatcap_frag:Nf,meshnormal_vert:Ff,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:zf,meshphysical_vert:kf,meshphysical_frag:Vf,meshtoon_vert:Hf,meshtoon_frag:Gf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:Yf,sprite_vert:Zf,sprite_frag:$f},Dt={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Wn={basic:{uniforms:mn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:mn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:mn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:mn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:mn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:mn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:mn([Dt.points,Dt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:mn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:mn([Dt.common,Dt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:mn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:mn([Dt.sprite,Dt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:mn([Dt.common,Dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:mn([Dt.lights,Dt.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Wn.physical={uniforms:mn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Mr={r:0,b:0,g:0},Ci=new qn,Jf=new qe;function Kf(i,t,e,n,s,r,a){let o=new Ae(0),l=r===!0?0:1,h,c,d=null,p=0,u=null;function m(P){let E=P.isScene===!0?P.background:null;return E&&E.isTexture&&(E=(P.backgroundBlurriness>0?e:t).get(E)),E}function x(P){let E=!1,b=m(P);b===null?f(o,l):b&&b.isColor&&(f(b,1),E=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(P,E){let b=m(E);b&&(b.isCubeTexture||b.mapping===ra)?(c===void 0&&(c=new kt(new wn(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ys(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(W,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ci.copy(E.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(Ci)),c.material.toneMapped=Ue.getTransfer(b.colorSpace)!==Ge,(d!==b||p!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,p=b.version,u=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new kt(new Gr(2,2),new Yn({name:"BackgroundMaterial",uniforms:ys(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Ue.getTransfer(b.colorSpace)!==Ge,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,p=b.version,u=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function f(P,E){P.getRGB(Mr,Jl(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(P,E=1){o.set(P),l=E,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,f(o,l)},render:x,addToRenderList:_}}function Qf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(v,D,$,q,tt){let ot=!1,K=d(q,$,D);r!==K&&(r=K,h(r.object)),ot=u(v,q,$,tt),ot&&m(v,q,$,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,b(v,D,$,q),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function h(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function d(v,D,$){let q=$.wireframe===!0,tt=n[v.id];tt===void 0&&(tt={},n[v.id]=tt);let ot=tt[D.id];ot===void 0&&(ot={},tt[D.id]=ot);let K=ot[q];return K===void 0&&(K=p(l()),ot[q]=K),K}function p(v){let D=[],$=[],q=[];for(let tt=0;tt<e;tt++)D[tt]=0,$[tt]=0,q[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:$,attributeDivisors:q,object:v,attributes:{},index:null}}function u(v,D,$,q){let tt=r.attributes,ot=D.attributes,K=0,at=$.getAttributes();for(let Q in at)if(at[Q].location>=0){let Rt=tt[Q],Xt=ot[Q];if(Xt===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(Xt=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(Xt=v.instanceColor)),Rt===void 0||Rt.attribute!==Xt||Xt&&Rt.data!==Xt.data)return!0;K++}return r.attributesNum!==K||r.index!==q}function m(v,D,$,q){let tt={},ot=D.attributes,K=0,at=$.getAttributes();for(let Q in at)if(at[Q].location>=0){let Rt=ot[Q];Rt===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(Rt=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(Rt=v.instanceColor));let Xt={};Xt.attribute=Rt,Rt&&Rt.data&&(Xt.data=Rt.data),tt[Q]=Xt,K++}r.attributes=tt,r.attributesNum=K,r.index=q}function x(){let v=r.newAttributes;for(let D=0,$=v.length;D<$;D++)v[D]=0}function _(v){f(v,0)}function f(v,D){let $=r.newAttributes,q=r.enabledAttributes,tt=r.attributeDivisors;$[v]=1,q[v]===0&&(i.enableVertexAttribArray(v),q[v]=1),tt[v]!==D&&(i.vertexAttribDivisor(v,D),tt[v]=D)}function P(){let v=r.newAttributes,D=r.enabledAttributes;for(let $=0,q=D.length;$<q;$++)D[$]!==v[$]&&(i.disableVertexAttribArray($),D[$]=0)}function E(v,D,$,q,tt,ot,K){K===!0?i.vertexAttribIPointer(v,D,$,tt,ot):i.vertexAttribPointer(v,D,$,q,tt,ot)}function b(v,D,$,q){x();let tt=q.attributes,ot=$.getAttributes(),K=D.defaultAttributeValues;for(let at in ot){let Q=ot[at];if(Q.location>=0){let nt=tt[at];if(nt===void 0&&(at==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),at==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),nt!==void 0){let Rt=nt.normalized,Xt=nt.itemSize,Me=t.get(nt);if(Me===void 0)continue;let Se=Me.buffer,lt=Me.type,St=Me.bytesPerElement,Zt=lt===i.INT||lt===i.UNSIGNED_INT||nt.gpuType===gc;if(nt.isInterleavedBufferAttribute){let wt=nt.data,Nt=wt.stride,ge=nt.offset;if(wt.isInstancedInterleavedBuffer){for(let le=0;le<Q.locationSize;le++)f(Q.location+le,wt.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let le=0;le<Q.locationSize;le++)_(Q.location+le);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let le=0;le<Q.locationSize;le++)E(Q.location+le,Xt/Q.locationSize,lt,Rt,Nt*St,(ge+Xt/Q.locationSize*le)*St,Zt)}else{if(nt.isInstancedBufferAttribute){for(let wt=0;wt<Q.locationSize;wt++)f(Q.location+wt,nt.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<Q.locationSize;wt++)_(Q.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let wt=0;wt<Q.locationSize;wt++)E(Q.location+wt,Xt/Q.locationSize,lt,Rt,Xt*St,Xt/Q.locationSize*wt*St,Zt)}}else if(K!==void 0){let Rt=K[at];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(Q.location,Rt);break;case 3:i.vertexAttrib3fv(Q.location,Rt);break;case 4:i.vertexAttrib4fv(Q.location,Rt);break;default:i.vertexAttrib1fv(Q.location,Rt)}}}}P()}function W(){z();for(let v in n){let D=n[v];for(let $ in D){let q=D[$];for(let tt in q)c(q[tt].object),delete q[tt];delete D[$]}delete n[v]}}function F(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let $ in D){let q=D[$];for(let tt in q)c(q[tt].object),delete q[tt];delete D[$]}delete n[v.id]}function O(v){for(let D in n){let $=n[D];if($[v.id]===void 0)continue;let q=$[v.id];for(let tt in q)c(q[tt].object),delete q[tt];delete $[v.id]}}function z(){S(),a=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:S,dispose:W,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:_,disableUnusedAttributes:P}}function jf(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let u=0;for(let m=0;m<d;m++)u+=c[m];e.update(u,n,1)}function l(h,c,d,p){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<h.length;m++)a(h[m],c[m],p[m]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,d);let m=0;for(let x=0;x<d;x++)m+=c[x]*p[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(O){return!(O!==Fn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(O){let z=O===Xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==Bn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ii&&!z)}function l(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),W=m>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:P,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:W,maxSamples:F}}function ep(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=c(d,p,0)},this.setState=function(d,p,u){let m=d.clippingPlanes,x=d.clipIntersection,_=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||r&&!_)r?c(null):h();else{let P=r?0:n,E=P*4,b=f.clippingState||null;l.value=b,b=c(m,p,E,u);for(let W=0;W!==E;++W)b[W]=e[W];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=P}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,p,u,m){let x=d!==null?d.length:0,_=null;if(x!==0){if(_=l.value,m!==!0||_===null){let f=u+x*4,P=p.matrixWorldInverse;o.getNormalMatrix(P),(_===null||_.length<f)&&(_=new Float32Array(f));for(let E=0,b=u;E!==x;++E,b+=4)a.copy(d[E]).applyMatrix4(P,o),a.normal.toArray(_,b),_[b+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}function np(i){let t=new WeakMap;function e(a,o){return o===to?a.mapping=gs:o===eo&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===to||o===eo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Bo(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wr=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,nl=[.125,.215,.35,.446,.526,.582],Di=20,Ua=new Wr,il=new Ae,Na=null,Fa=0,Oa=0,Ba=!1,Ii=(1+Math.sqrt(5))/2,cs=1/Ii,sl=[new B(-Ii,cs,0),new B(Ii,cs,0),new B(-cs,0,Ii),new B(cs,0,Ii),new B(0,Ii,-cs),new B(0,Ii,cs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ms=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,Fa,Oa),this._renderer.xr.enabled=Ba,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Xi,format:Fn,colorSpace:Es,depthBuffer:!1},s=rl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ip(r)),this._blurMaterial=sp(r,t,e)}return s}_compileMaterial(t){let e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,n,s){let o=new dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,p=c.toneMapping;c.getClearColor(il),c.toneMapping=xi,c.autoClear=!1;let u=new Rn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new kt(new wn,u),x=!1,_=t.background;_?_.isColor&&(u.color.copy(_),t.background=null,x=!0):(u.color.copy(il),x=!0);for(let f=0;f<6;f++){let P=f%3;P===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):P===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));let E=this._cubeSize;Sr(s,P*E,f>2?E:0,E,E),c.setRenderTarget(s),x&&c.render(m,o),c.render(t,o)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=p,c.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sl[(s-r-1)%sl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new kt(this._lodPlanes[s],h),p=h.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Di-1),x=r/m,_=isFinite(r)?1+Math.floor(c*x):Di;_>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Di}`);let f=[],P=0;for(let O=0;O<Di;++O){let z=O/x,S=Math.exp(-z*z/2);f.push(S),O===0?P+=S:O<_&&(P+=2*S)}for(let O=0;O<f.length;O++)f[O]=f[O]/P;p.envMap.value=t.texture,p.samples.value=_,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:E}=this;p.dTheta.value=m,p.mipInt.value=E-n;let b=this._sizeLods[s],W=3*b*(s>E-ls?s-E+ls:0),F=4*(this._cubeSize-b);Sr(e,W,F,3*b,2*b),l.setRenderTarget(e),l.render(d,Ua)}};function ip(i){let t=[],e=[],n=[],s=i,r=i-ls+1+nl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ls?l=nl[a-i+ls-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,m=6,x=3,_=2,f=1,P=new Float32Array(x*m*u),E=new Float32Array(_*m*u),b=new Float32Array(f*m*u);for(let F=0;F<u;F++){let O=F%3*2/3-1,z=F>2?0:-1,S=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];P.set(S,x*m*F),E.set(p,_*m*F);let v=[F,F,F,F,F,F];b.set(v,f*m*F)}let W=new pn;W.setAttribute("position",new on(P,x)),W.setAttribute("uv",new on(E,_)),W.setAttribute("faceIndex",new on(b,f)),t.push(W),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rl(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function sp(i,t,e){let n=new Float32Array(Di),s=new B(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function al(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ol(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function rp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===to||l===eo,c=l===gs||l===_s;if(h||c){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ms(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return h&&u&&u.height>0||c&&u&&s(u)?(e===null&&(e=new Ms(i)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ap(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function op(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);for(let m in p.morphAttributes){let x=p.morphAttributes[m];for(let _=0,f=x.length;_<f;_++)t.remove(x[_])}p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let m in u){let x=u[m];for(let _=0,f=x.length;_<f;_++)t.update(x[_],i.ARRAY_BUFFER)}}function h(d){let p=[],u=d.index,m=d.attributes.position,x=0;if(u!==null){let P=u.array;x=u.version;for(let E=0,b=P.length;E<b;E+=3){let W=P[E+0],F=P[E+1],O=P[E+2];p.push(W,F,F,O,O,W)}}else if(m!==void 0){let P=m.array;x=m.version;for(let E=0,b=P.length/3-1;E<b;E+=3){let W=E+0,F=E+1,O=E+2;p.push(W,F,F,O,O,W)}}else return;let _=new(Zl(p)?kr:zr)(p,1);_.version=x;let f=r.get(d);f&&t.remove(f),r.set(d,_)}function c(d){let p=r.get(d);if(p){let u=d.index;u!==null&&p.version<u.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function cp(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function h(p,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,p*a,m),e.update(u,n,m))}function c(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,m);let _=0;for(let f=0;f<m;f++)_+=u[f];e.update(_,n,1)}function d(p,u,m,x){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<p.length;f++)h(p[f]/a,u[f],x[f]);else{_.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,x,0,m);let f=0;for(let P=0;P<m;P++)f+=u[P]*x[P];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function lp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hp(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,p=n.get(o);if(p===void 0||p.count!==d){let S=function(){O.dispose(),n.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],E=0;u===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let b=o.attributes.position.count*E,W=1;b>t.maxTextureSize&&(W=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let F=new Float32Array(b*W*4*d),O=new Or(F,b,W,d);O.type=ii,O.needsUpdate=!0;let z=E*4;for(let v=0;v<d;v++){let D=_[v],$=f[v],q=P[v],tt=b*W*4*v;for(let ot=0;ot<D.count;ot++){let K=ot*z;u===!0&&(s.fromBufferAttribute(D,ot),F[tt+K+0]=s.x,F[tt+K+1]=s.y,F[tt+K+2]=s.z,F[tt+K+3]=0),m===!0&&(s.fromBufferAttribute($,ot),F[tt+K+4]=s.x,F[tt+K+5]=s.y,F[tt+K+6]=s.z,F[tt+K+7]=0),x===!0&&(s.fromBufferAttribute(q,ot),F[tt+K+8]=s.x,F[tt+K+9]=s.y,F[tt+K+10]=s.z,F[tt+K+11]=q.itemSize===4?s.w:1)}}p={count:d,texture:O,size:new Tt(b,W)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<h.length;x++)u+=h[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function up(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Xr=class extends Cn{constructor(t,e,n,s,r,a,o,l,h,c=ds){if(c!==ds&&c!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ds&&(n=Fi),n===void 0&&c===vs&&(n=xs),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ql=new Cn,cl=new Xr(1,1),jl=new Or,th=new No,eh=new Hr,ll=[],hl=[],ul=new Float32Array(16),dl=new Float32Array(9),fl=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ll[s];if(r===void 0&&(r=new Float32Array(s),ll[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=hl[t];e===void 0&&(e=new Int32Array(t),hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function gp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;fl.set(n),i.uniformMatrix2fv(this.addr,!1,fl),nn(e,n)}}function _p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),nn(e,n)}}function xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ul.set(n),i.uniformMatrix4fv(this.addr,!1,ul),nn(e,n)}}function vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Ap(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cl.compareFunction=Yl,r=cl):r=Ql,e.setTexture2D(t||r,s)}function Cp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||th,s)}function Rp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||eh,s)}function Ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jl,s)}function Pp(i){switch(i){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return gp;case 35675:return _p;case 35676:return xp;case 5124:case 35670:return vp;case 35667:case 35671:return yp;case 35668:case 35672:return Mp;case 35669:case 35673:return Sp;case 5125:return bp;case 36294:return wp;case 36295:return Ep;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return Ip}}function Lp(i,t){i.uniform1fv(this.addr,t)}function Dp(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function Up(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function Np(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function Fp(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Op(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bp(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zp(i,t){i.uniform1iv(this.addr,t)}function kp(i,t){i.uniform2iv(this.addr,t)}function Vp(i,t){i.uniform3iv(this.addr,t)}function Hp(i,t){i.uniform4iv(this.addr,t)}function Gp(i,t){i.uniform1uiv(this.addr,t)}function Wp(i,t){i.uniform2uiv(this.addr,t)}function Xp(i,t){i.uniform3uiv(this.addr,t)}function qp(i,t){i.uniform4uiv(this.addr,t)}function Yp(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ql,r[a])}function Zp(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||th,r[a])}function $p(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||eh,r[a])}function Jp(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jl,r[a])}function Kp(i){switch(i){case 5126:return Lp;case 35664:return Dp;case 35665:return Up;case 35666:return Np;case 35674:return Fp;case 35675:return Op;case 35676:return Bp;case 5124:case 35670:return zp;case 35667:case 35671:return kp;case 35668:case 35672:return Vp;case 35669:case 35673:return Hp;case 5125:return Gp;case 36294:return Wp;case 36295:return Xp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Jp}}var zo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pp(e.type)}},ko=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kp(e.type)}},Vo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},za=/(\w+)(\])?(\[|\.)?/g;function pl(i,t){i.seq.push(t),i.map[t.id]=t}function Qp(i,t,e){let n=i.name,s=n.length;for(za.lastIndex=0;;){let r=za.exec(n),a=za.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){pl(e,h===void 0?new zo(o,i,t):new ko(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Vo(o),pl(e,d)),e=d}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Qp(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ml(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jp=37297,tm=0;function em(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gl=new we;function nm(i){Ue._getMatrix(gl,Ue.workingColorSpace,i);let t=`mat3( ${gl.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _l(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+em(i.getShaderSource(t),a)}else return s}function im(i,t){let e=nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sm(i,t){let e;switch(t){case Rh:e="Linear";break;case Ih:e="Reinhard";break;case Ph:e="Cineon";break;case mc:e="ACESFilmic";break;case Dh:e="AgX";break;case Uh:e="Neutral";break;case Lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var br=new B;function rm(){Ue.getLuminanceCoefficients(br);let i=br.x.toFixed(4),t=br.y.toFixed(4),e=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function om(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ks(i){return i!==""}function xl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(i){return i.replace(lm,um)}var hm=new Map;function um(i,t){let e=Te[t];if(e===void 0){let n=hm.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ho(e)}var dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(i){return i.replace(dm,fm)}function fm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ml(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function pm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function mm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function _m(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ul:t="ENVMAP_BLENDING_MULTIPLY";break;case Ah:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function xm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=pm(e),h=mm(e),c=gm(e),d=_m(e),p=xm(e),u=am(e),m=om(r),x=s.createProgram(),_,f,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ks).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ks).join(`
`),f.length>0&&(f+=`
`)):(_=[Ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),f=[Ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Te.tonemapping_pars_fragment:"",e.toneMapping!==xi?sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,im("linearToOutputTexel",e.outputColorSpace),rm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=Ho(a),a=xl(a,e),a=vl(a,e),o=Ho(o),o=xl(o,e),o=vl(o,e),a=yl(a),o=yl(o),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=P+_+a,b=P+f+o,W=ml(s,s.VERTEX_SHADER,E),F=ml(s,s.FRAGMENT_SHADER,b);s.attachShader(x,W),s.attachShader(x,F),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function O(D){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(x).trim(),q=s.getShaderInfoLog(W).trim(),tt=s.getShaderInfoLog(F).trim(),ot=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,W,F);else{let at=_l(s,W,"vertex"),Q=_l(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+at+`
`+Q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(q===""||tt==="")&&(K=!1);K&&(D.diagnostics={runnable:ot,programLog:$,vertexShader:{log:q,prefix:_},fragmentShader:{log:tt,prefix:f}})}s.deleteShader(W),s.deleteShader(F),z=new ps(s,x),S=cm(s,x)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let S;this.getAttributes=function(){return S===void 0&&O(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,jp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=W,this.fragmentShader=F,this}var ym=0,Go=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wo(t),e.set(t,n)),n}},Wo=class{constructor(t){this.id=ym++,this.code=t,this.usedTimes=0}};function Mm(i,t,e,n,s,r,a){let o=new Br,l=new Go,h=new Set,c=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function _(S,v,D,$,q){let tt=$.fog,ot=q.geometry,K=S.isMeshStandardMaterial?$.environment:null,at=(S.isMeshStandardMaterial?e:t).get(S.envMap||K),Q=at&&at.mapping===ra?at.image.height:null,nt=m[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let Rt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Xt=Rt!==void 0?Rt.length:0,Me=0;ot.morphAttributes.position!==void 0&&(Me=1),ot.morphAttributes.normal!==void 0&&(Me=2),ot.morphAttributes.color!==void 0&&(Me=3);let Se,lt,St,Zt;if(nt){let Ie=Wn[nt];Se=Ie.vertexShader,lt=Ie.fragmentShader}else Se=S.vertexShader,lt=S.fragmentShader,l.update(S),St=l.getVertexShaderID(S),Zt=l.getFragmentShaderID(S);let wt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),ge=q.isInstancedMesh===!0,le=q.isBatchedMesh===!0,Pe=!!S.map,ht=!!S.matcap,_t=!!at,U=!!S.aoMap,te=!!S.lightMap,mt=!!S.bumpMap,Vt=!!S.normalMap,yt=!!S.displacementMap,oe=!!S.emissiveMap,Bt=!!S.metalnessMap,A=!!S.roughnessMap,M=S.anisotropy>0,Y=S.clearcoat>0,ct=S.dispersion>0,ft=S.iridescence>0,rt=S.sheen>0,Kt=S.transmission>0,Pt=M&&!!S.anisotropyMap,Ht=Y&&!!S.clearcoatMap,Re=Y&&!!S.clearcoatNormalMap,vt=Y&&!!S.clearcoatRoughnessMap,$t=ft&&!!S.iridescenceMap,he=ft&&!!S.iridescenceThicknessMap,de=rt&&!!S.sheenColorMap,Gt=rt&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,ce=!!S.specularColorMap,Ne=!!S.specularIntensityMap,k=Kt&&!!S.transmissionMap,Ct=Kt&&!!S.thicknessMap,it=!!S.gradientMap,dt=!!S.alphaMap,Ft=S.alphaTest>0,Lt=!!S.alphaHash,ee=!!S.extensions,be=xi;S.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(be=i.toneMapping);let Ve={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Se,fragmentShader:lt,defines:S.defines,customVertexShaderID:St,customFragmentShaderID:Zt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:le,batchingColor:le&&q._colorsTexture!==null,instancing:ge,instancingColor:ge&&q.instanceColor!==null,instancingMorph:ge&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Es,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:ht,envMap:_t,envMapMode:_t&&at.mapping,envMapCubeUVHeight:Q,aoMap:U,lightMap:te,bumpMap:mt,normalMap:Vt,displacementMap:p&&yt,emissiveMap:oe,normalMapObjectSpace:Vt&&S.normalMapType===Bh,normalMapTangentSpace:Vt&&S.normalMapType===ql,metalnessMap:Bt,roughnessMap:A,anisotropy:M,anisotropyMap:Pt,clearcoat:Y,clearcoatMap:Ht,clearcoatNormalMap:Re,clearcoatRoughnessMap:vt,dispersion:ct,iridescence:ft,iridescenceMap:$t,iridescenceThicknessMap:he,sheen:rt,sheenColorMap:de,sheenRoughnessMap:Gt,specularMap:Ce,specularColorMap:ce,specularIntensityMap:Ne,transmission:Kt,transmissionMap:k,thicknessMap:Ct,gradientMap:it,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:dt,alphaTest:Ft,alphaHash:Lt,combine:S.combine,mapUv:Pe&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:te&&x(S.lightMap.channel),bumpMapUv:mt&&x(S.bumpMap.channel),normalMapUv:Vt&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:oe&&x(S.emissiveMap.channel),metalnessMapUv:Bt&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:Pt&&x(S.anisotropyMap.channel),clearcoatMapUv:Ht&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(S.sheenRoughnessMap.channel),specularMapUv:Ce&&x(S.specularMap.channel),specularColorMapUv:ce&&x(S.specularColorMap.channel),specularIntensityMapUv:Ne&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:Ct&&x(S.thicknessMap.channel),alphaMapUv:dt&&x(S.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Vt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ot.attributes.uv&&(Pe||dt),fog:!!tt,useFog:S.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Nt,skinning:q.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:Me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&Ue.getTransfer(S.map.colorSpace)===Ge,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(S.emissiveMap.colorSpace)===Ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yn,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ve.vertexUv1s=h.has(1),Ve.vertexUv2s=h.has(2),Ve.vertexUv3s=h.has(3),h.clear(),Ve}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)v.push(D),v.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(P(v,S),E(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function P(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function E(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let v=m[S.type],D;if(v){let $=Wn[v];D=hu.clone($.uniforms)}else D=S.uniforms;return D}function W(S,v){let D;for(let $=0,q=c.length;$<q;$++){let tt=c[$];if(tt.cacheKey===v){D=tt,++D.usedTimes;break}}return D===void 0&&(D=new vm(i,v,S,r),c.push(D)),D}function F(S){if(--S.usedTimes===0){let v=c.indexOf(S);c[v]=c[c.length-1],c.pop(),S.destroy()}}function O(S){l.remove(S)}function z(){l.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:b,acquireProgram:W,releaseProgram:F,releaseShaderCache:O,programs:c,dispose:z}}function Sm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,u,m,x,_){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:m,renderOrder:d.renderOrder,z:x,group:_},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=x,f.group=_),t++,f}function o(d,p,u,m,x,_){let f=a(d,p,u,m,x,_);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function l(d,p,u,m,x,_){let f=a(d,p,u,m,x,_);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function h(d,p){e.length>1&&e.sort(d||bm),n.length>1&&n.sort(p||Sl),s.length>1&&s.sort(p||Sl)}function c(){for(let d=t,p=i.length;d<p;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function wm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new bl,i.set(n,[a])):s>=r.length?(a=new bl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Em(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Ae};break;case"SpotLight":e={position:new B,direction:new B,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":e={color:new Ae,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Tm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Am=0;function Cm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rm(i){let t=new Em,e=Tm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new B);let s=new B,r=new qe,a=new qe;function o(h){let c=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,x=0,_=0,f=0,P=0,E=0,b=0,W=0,F=0,O=0;h.sort(Cm);for(let S=0,v=h.length;S<v;S++){let D=h[S],$=D.color,q=D.intensity,tt=D.distance,ot=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=$.r*q,d+=$.g*q,p+=$.b*q;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],q);O++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let at=D.shadow,Q=e.get(D);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=ot,n.directionalShadowMatrix[u]=D.shadow.matrix,P++}n.directional[u]=K,u++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy($).multiplyScalar(q),K.distance=tt,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[x]=K;let at=D.shadow;if(D.map&&(n.spotLightMap[W]=D.map,W++,at.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[x]=at.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=ot,b++}x++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy($).multiplyScalar(q),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=K,_++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let at=D.shadow,Q=e.get(D);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,Q.shadowCameraNear=at.camera.near,Q.shadowCameraFar=at.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=ot,n.pointShadowMatrix[m]=D.shadow.matrix,E++}n.point[m]=K,m++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(q),K.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[f]=K,f++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=p;let z=n.hash;(z.directionalLength!==u||z.pointLength!==m||z.spotLength!==x||z.rectAreaLength!==_||z.hemiLength!==f||z.numDirectionalShadows!==P||z.numPointShadows!==E||z.numSpotShadows!==b||z.numSpotMaps!==W||z.numLightProbes!==O)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=_,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+W-F,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=O,z.directionalLength=u,z.pointLength=m,z.spotLength=x,z.rectAreaLength=_,z.hemiLength=f,z.numDirectionalShadows=P,z.numPointShadows=E,z.numSpotShadows=b,z.numSpotMaps=W,z.numLightProbes=O,n.version=Am++)}function l(h,c){let d=0,p=0,u=0,m=0,x=0,_=c.matrixWorldInverse;for(let f=0,P=h.length;f<P;f++){let E=h[f];if(E.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),d++}else if(E.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),u++}else if(E.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(_),a.identity(),r.copy(E.matrixWorld),r.premultiply(_),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(_),p++}else if(E.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function wl(i){let t=new Rm(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Im(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wl(i),t.set(s,[o])):r>=a.length?(o=new wl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xo=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lm=`uniform sampler2D shadow_pass;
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
}`;function Dm(i,t,e){let n=new Ys,s=new Tt,r=new Tt,a=new We,o=new Xo({depthPacking:Oh}),l=new qo,h={},c=e.maxTextureSize,d={[vi]:fn,[fn]:vi,[yn]:yn},p=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Pm,fragmentShader:Lm}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let m=new pn;m.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(m,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let f=this.type;this.render=function(F,O,z){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||F.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),$=i.state;$.setBlending(_i),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let q=f!==ei&&this.type===ei,tt=f===ei&&this.type!==ei;for(let ot=0,K=F.length;ot<K;ot++){let at=F[ot],Q=at.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let nt=Q.getFrameExtents();if(s.multiply(nt),r.copy(Q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/nt.x),s.x=r.x*nt.x,Q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/nt.y),s.y=r.y*nt.y,Q.mapSize.y=r.y)),Q.map===null||q===!0||tt===!0){let Xt=this.type!==ei?{minFilter:On,magFilter:On}:{};Q.map!==null&&Q.map.dispose(),Q.map=new zn(s.x,s.y,Xt),Q.map.texture.name=at.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let Rt=Q.getViewportCount();for(let Xt=0;Xt<Rt;Xt++){let Me=Q.getViewport(Xt);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),$.viewport(a),Q.updateMatrices(at,Xt),n=Q.getFrustum(),b(O,z,Q.camera,at,this.type)}Q.isPointLightShadow!==!0&&this.type===ei&&P(Q,z),Q.needsUpdate=!1}f=this.type,_.needsUpdate=!1,i.setRenderTarget(S,v,D)};function P(F,O){let z=t.update(x);p.defines.VSM_SAMPLES!==F.blurSamples&&(p.defines.VSM_SAMPLES=F.blurSamples,u.defines.VSM_SAMPLES=F.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new zn(s.x,s.y)),p.uniforms.shadow_pass.value=F.map.texture,p.uniforms.resolution.value=F.mapSize,p.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(O,null,z,p,x,null),u.uniforms.shadow_pass.value=F.mapPass.texture,u.uniforms.resolution.value=F.mapSize,u.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(O,null,z,u,x,null)}function E(F,O,z,S){let v=null,D=z.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(D!==void 0)v=D;else if(v=z.isPointLight===!0?l:o,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let $=v.uuid,q=O.uuid,tt=h[$];tt===void 0&&(tt={},h[$]=tt);let ot=tt[q];ot===void 0&&(ot=v.clone(),tt[q]=ot,O.addEventListener("dispose",W)),v=ot}if(v.visible=O.visible,v.wireframe=O.wireframe,S===ei?v.side=O.shadowSide!==null?O.shadowSide:O.side:v.side=O.shadowSide!==null?O.shadowSide:d[O.side],v.alphaMap=O.alphaMap,v.alphaTest=O.alphaTest,v.map=O.map,v.clipShadows=O.clipShadows,v.clippingPlanes=O.clippingPlanes,v.clipIntersection=O.clipIntersection,v.displacementMap=O.displacementMap,v.displacementScale=O.displacementScale,v.displacementBias=O.displacementBias,v.wireframeLinewidth=O.wireframeLinewidth,v.linewidth=O.linewidth,z.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let $=i.properties.get(v);$.light=z}return v}function b(F,O,z,S,v){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&v===ei)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,F.matrixWorld);let q=t.update(F),tt=F.material;if(Array.isArray(tt)){let ot=q.groups;for(let K=0,at=ot.length;K<at;K++){let Q=ot[K],nt=tt[Q.materialIndex];if(nt&&nt.visible){let Rt=E(F,nt,S,v);F.onBeforeShadow(i,F,O,z,q,Rt,Q),i.renderBufferDirect(z,null,q,Rt,F,Q),F.onAfterShadow(i,F,O,z,q,Rt,Q)}}}else if(tt.visible){let ot=E(F,tt,S,v);F.onBeforeShadow(i,F,O,z,q,ot,null),i.renderBufferDirect(z,null,q,ot,F,null),F.onAfterShadow(i,F,O,z,q,ot,null)}}let $=F.children;for(let q=0,tt=$.length;q<tt;q++)b($[q],O,z,S,v)}function W(F){F.target.removeEventListener("dispose",W);for(let z in h){let S=h[z],v=F.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var Um={[Ya]:Za,[$a]:Qa,[Ja]:ja,[ms]:Ka,[Za]:Ya,[Qa]:$a,[ja]:Ja,[Ka]:ms};function Nm(i,t){function e(){let k=!1,Ct=new We,it=null,dt=new We(0,0,0,0);return{setMask:function(Ft){it!==Ft&&!k&&(i.colorMask(Ft,Ft,Ft,Ft),it=Ft)},setLocked:function(Ft){k=Ft},setClear:function(Ft,Lt,ee,be,Ve){Ve===!0&&(Ft*=be,Lt*=be,ee*=be),Ct.set(Ft,Lt,ee,be),dt.equals(Ct)===!1&&(i.clearColor(Ft,Lt,ee,be),dt.copy(Ct))},reset:function(){k=!1,it=null,dt.set(-1,0,0,0)}}}function n(){let k=!1,Ct=!1,it=null,dt=null,Ft=null;return{setReversed:function(Lt){if(Ct!==Lt){let ee=t.get("EXT_clip_control");Ct?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let be=Ft;Ft=null,this.setClear(be)}Ct=Lt},getReversed:function(){return Ct},setTest:function(Lt){Lt?wt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(Lt){it!==Lt&&!k&&(i.depthMask(Lt),it=Lt)},setFunc:function(Lt){if(Ct&&(Lt=Um[Lt]),dt!==Lt){switch(Lt){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Lt}},setLocked:function(Lt){k=Lt},setClear:function(Lt){Ft!==Lt&&(Ct&&(Lt=1-Lt),i.clearDepth(Lt),Ft=Lt)},reset:function(){k=!1,it=null,dt=null,Ft=null,Ct=!1}}}function s(){let k=!1,Ct=null,it=null,dt=null,Ft=null,Lt=null,ee=null,be=null,Ve=null;return{setTest:function(Ie){k||(Ie?wt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Ie){Ct!==Ie&&!k&&(i.stencilMask(Ie),Ct=Ie)},setFunc:function(Ie,Fe,ye){(it!==Ie||dt!==Fe||Ft!==ye)&&(i.stencilFunc(Ie,Fe,ye),it=Ie,dt=Fe,Ft=ye)},setOp:function(Ie,Fe,ye){(Lt!==Ie||ee!==Fe||be!==ye)&&(i.stencilOp(Ie,Fe,ye),Lt=Ie,ee=Fe,be=ye)},setLocked:function(Ie){k=Ie},setClear:function(Ie){Ve!==Ie&&(i.clearStencil(Ie),Ve=Ie)},reset:function(){k=!1,Ct=null,it=null,dt=null,Ft=null,Lt=null,ee=null,be=null,Ve=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},p=new WeakMap,u=[],m=null,x=!1,_=null,f=null,P=null,E=null,b=null,W=null,F=null,O=new Ae(0,0,0),z=0,S=!1,v=null,D=null,$=null,q=null,tt=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,at=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=at>=2);let nt=null,Rt={},Xt=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Se=new We().fromArray(Xt),lt=new We().fromArray(Me);function St(k,Ct,it,dt){let Ft=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(k,Lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<it;ee++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(Ct+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Lt}let Zt={};Zt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(ms),mt(!1),Vt(Tc),wt(i.CULL_FACE),U(_i);function wt(k){c[k]!==!0&&(i.enable(k),c[k]=!0)}function Nt(k){c[k]!==!1&&(i.disable(k),c[k]=!1)}function ge(k,Ct){return d[k]!==Ct?(i.bindFramebuffer(k,Ct),d[k]=Ct,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ct),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function le(k,Ct){let it=u,dt=!1;if(k){it=p.get(Ct),it===void 0&&(it=[],p.set(Ct,it));let Ft=k.textures;if(it.length!==Ft.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ee=Ft.length;Lt<ee;Lt++)it[Lt]=i.COLOR_ATTACHMENT0+Lt;it.length=Ft.length,dt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,dt=!0);dt&&i.drawBuffers(it)}function Pe(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let ht={[Pi]:i.FUNC_ADD,[hh]:i.FUNC_SUBTRACT,[uh]:i.FUNC_REVERSE_SUBTRACT};ht[dh]=i.MIN,ht[fh]=i.MAX;let _t={[ph]:i.ZERO,[mh]:i.ONE,[gh]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[Sh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[xh]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[Mh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Eh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function U(k,Ct,it,dt,Ft,Lt,ee,be,Ve,Ie){if(k===_i){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(wt(i.BLEND),x=!0),k!==lh){if(k!==_||Ie!==S){if((f!==Pi||b!==Pi)&&(i.blendEquation(i.FUNC_ADD),f=Pi,b=Pi),Ie)switch(k){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}P=null,E=null,W=null,F=null,O.set(0,0,0),z=0,_=k,S=Ie}return}Ft=Ft||Ct,Lt=Lt||it,ee=ee||dt,(Ct!==f||Ft!==b)&&(i.blendEquationSeparate(ht[Ct],ht[Ft]),f=Ct,b=Ft),(it!==P||dt!==E||Lt!==W||ee!==F)&&(i.blendFuncSeparate(_t[it],_t[dt],_t[Lt],_t[ee]),P=it,E=dt,W=Lt,F=ee),(be.equals(O)===!1||Ve!==z)&&(i.blendColor(be.r,be.g,be.b,Ve),O.copy(be),z=Ve),_=k,S=!1}function te(k,Ct){k.side===yn?Nt(i.CULL_FACE):wt(i.CULL_FACE);let it=k.side===fn;Ct&&(it=!it),mt(it),k.blending===us&&k.transparent===!1?U(_i):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let dt=k.stencilWrite;o.setTest(dt),dt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),oe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function Vt(k){k!==oh?(wt(i.CULL_FACE),k!==D&&(k===Tc?i.cullFace(i.BACK):k===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),D=k}function yt(k){k!==$&&(K&&i.lineWidth(k),$=k)}function oe(k,Ct,it){k?(wt(i.POLYGON_OFFSET_FILL),(q!==Ct||tt!==it)&&(i.polygonOffset(Ct,it),q=Ct,tt=it)):Nt(i.POLYGON_OFFSET_FILL)}function Bt(k){k?wt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function A(k){k===void 0&&(k=i.TEXTURE0+ot-1),nt!==k&&(i.activeTexture(k),nt=k)}function M(k,Ct,it){it===void 0&&(nt===null?it=i.TEXTURE0+ot-1:it=nt);let dt=Rt[it];dt===void 0&&(dt={type:void 0,texture:void 0},Rt[it]=dt),(dt.type!==k||dt.texture!==Ct)&&(nt!==it&&(i.activeTexture(it),nt=it),i.bindTexture(k,Ct||Zt[k]),dt.type=k,dt.texture=Ct)}function Y(){let k=Rt[nt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(k){Se.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Se.copy(k))}function Gt(k){lt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),lt.copy(k))}function Ce(k,Ct){let it=h.get(Ct);it===void 0&&(it=new WeakMap,h.set(Ct,it));let dt=it.get(k);dt===void 0&&(dt=i.getUniformBlockIndex(Ct,k.name),it.set(k,dt))}function ce(k,Ct){let dt=h.get(Ct).get(k);l.get(Ct)!==dt&&(i.uniformBlockBinding(Ct,dt,k.__bindingPointIndex),l.set(Ct,dt))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},nt=null,Rt={},d={},p=new WeakMap,u=[],m=null,x=!1,_=null,f=null,P=null,E=null,b=null,W=null,F=null,O=new Ae(0,0,0),z=0,S=!1,v=null,D=null,$=null,q=null,tt=null,Se.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Nt,bindFramebuffer:ge,drawBuffers:le,useProgram:Pe,setBlending:U,setMaterial:te,setFlipSided:mt,setCullFace:Vt,setLineWidth:yt,setPolygonOffset:oe,setScissorTest:Bt,activeTexture:A,bindTexture:M,unbindTexture:Y,compressedTexImage2D:ct,compressedTexImage3D:ft,texImage2D:$t,texImage3D:he,updateUBOMapping:Ce,uniformBlockBinding:ce,texStorage2D:Re,texStorage3D:vt,texSubImage2D:rt,texSubImage3D:Kt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ht,scissor:de,viewport:Gt,reset:Ne}}function El(i,t,e,n){let s=Fm(n);switch(e){case zl:return i*t;case Vl:return i*t;case Hl:return i*t*2;case Gl:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case yc:return i*t*2/s.components*s.byteLength;case kl:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Mc:return i*t*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(t,8)/4;case so:case ao:return Math.max(i,8)*Math.max(t,8)/2;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lr:case To:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(i){switch(i){case Bn:case Fl:return{byteLength:1,components:1};case Xs:case Ol:case Xi:return{byteLength:2,components:1};case _c:case xc:return{byteLength:2,components:4};case Fi:case gc:case ii:return{byteLength:4,components:1};case Bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Om(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,c=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return u?new OffscreenCanvas(A,M):Nr("canvas")}function x(A,M,Y){let ct=1,ft=Bt(A);if((ft.width>Y||ft.height>Y)&&(ct=Y/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(ct*ft.width),Kt=Math.floor(ct*ft.height);d===void 0&&(d=m(rt,Kt));let Pt=M?m(rt,Kt):d;return Pt.width=rt,Pt.height=Kt,Pt.getContext("2d").drawImage(A,0,0,rt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+rt+"x"+Kt+")."),Pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),A;return A}function _(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function P(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,M,Y,ct,ft=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let rt=M;if(M===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8)),M===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),M===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),M===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),M===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),M===i.RGBA){let Kt=ft?aa:Ue.getTransfer(ct);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=Kt===Ge?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function b(A,M){let Y;return A?M===null||M===Fi||M===xs?Y=i.DEPTH24_STENCIL8:M===ii?Y=i.DEPTH32F_STENCIL8:M===Xs&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fi||M===xs?Y=i.DEPTH_COMPONENT24:M===ii?Y=i.DEPTH_COMPONENT32F:M===Xs&&(Y=i.DEPTH_COMPONENT16),Y}function W(A,M){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==On&&A.minFilter!==Xn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function F(A){let M=A.target;M.removeEventListener("dispose",F),z(M),M.isVideoTexture&&c.delete(M)}function O(A){let M=A.target;M.removeEventListener("dispose",O),v(M)}function z(A){let M=n.get(A);if(M.__webglInit===void 0)return;let Y=A.source,ct=p.get(Y);if(ct){let ft=ct[M.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(A),Object.keys(ct).length===0&&p.delete(Y)}n.remove(A)}function S(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let Y=A.source,ct=p.get(Y);delete ct[M.__cacheKey],a.memory.textures--}function v(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(M.__webglFramebuffer[ct]))for(let ft=0;ft<M.__webglFramebuffer[ct].length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[ct][ft]);else i.deleteFramebuffer(M.__webglFramebuffer[ct]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ct])}else{if(Array.isArray(M.__webglFramebuffer))for(let ct=0;ct<M.__webglFramebuffer.length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[ct]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ct=0;ct<M.__webglColorRenderbuffer.length;ct++)M.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ct]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=A.textures;for(let ct=0,ft=Y.length;ct<ft;ct++){let rt=n.get(Y[ct]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(Y[ct])}n.remove(A)}let D=0;function $(){D=0}function q(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function tt(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ot(A,M){let Y=n.get(A);if(A.isVideoTexture&&yt(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let ct=A.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(Y,A,M);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function K(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){lt(Y,A,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function at(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){lt(Y,A,M);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function Q(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){St(Y,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let nt={[no]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Rt={[On]:i.NEAREST,[Nh]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},Xt={[zh]:i.NEVER,[Xh]:i.ALWAYS,[kh]:i.LESS,[Yl]:i.LEQUAL,[Vh]:i.EQUAL,[Wh]:i.GEQUAL,[Hh]:i.GREATER,[Gh]:i.NOTEQUAL};function Me(A,M){if(M.type===ii&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Xn||M.magFilter===ha||M.magFilter===ir||M.magFilter===Ni||M.minFilter===Xn||M.minFilter===ha||M.minFilter===ir||M.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,nt[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,nt[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,nt[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Rt[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Rt[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===On||M.minFilter!==ir&&M.minFilter!==Ni||M.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Se(A,M){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",F));let ct=M.source,ft=p.get(ct);ft===void 0&&(ft={},p.set(ct,ft));let rt=tt(M);if(rt!==A.__cacheKey){ft[rt]===void 0&&(ft[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ft[rt].usedTimes++;let Kt=ft[A.__cacheKey];Kt!==void 0&&(ft[A.__cacheKey].usedTimes--,Kt.usedTimes===0&&S(M)),A.__cacheKey=rt,A.__webglTexture=ft[rt].texture}return Y}function lt(A,M,Y){let ct=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ct=i.TEXTURE_3D);let ft=Se(A,M),rt=M.source;e.bindTexture(ct,A.__webglTexture,i.TEXTURE0+Y);let Kt=n.get(rt);if(rt.version!==Kt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Y);let Pt=Ue.getPrimaries(Ue.workingColorSpace),Ht=M.colorSpace===gi?null:Ue.getPrimaries(M.colorSpace),Re=M.colorSpace===gi||Pt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let vt=x(M.image,!1,s.maxTextureSize);vt=oe(M,vt);let $t=r.convert(M.format,M.colorSpace),he=r.convert(M.type),de=E(M.internalFormat,$t,he,M.colorSpace,M.isVideoTexture);Me(ct,M);let Gt,Ce=M.mipmaps,ce=M.isVideoTexture!==!0,Ne=Kt.__version===void 0||ft===!0,k=rt.dataReady,Ct=W(M,vt);if(M.isDepthTexture)de=b(M.format===vs,M.type),Ne&&(ce?e.texStorage2D(i.TEXTURE_2D,1,de,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,de,vt.width,vt.height,0,$t,he,null));else if(M.isDataTexture)if(Ce.length>0){ce&&Ne&&e.texStorage2D(i.TEXTURE_2D,Ct,de,Ce[0].width,Ce[0].height);for(let it=0,dt=Ce.length;it<dt;it++)Gt=Ce[it],ce?k&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Gt.width,Gt.height,$t,he,Gt.data):e.texImage2D(i.TEXTURE_2D,it,de,Gt.width,Gt.height,0,$t,he,Gt.data);M.generateMipmaps=!1}else ce?(Ne&&e.texStorage2D(i.TEXTURE_2D,Ct,de,vt.width,vt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,$t,he,vt.data)):e.texImage2D(i.TEXTURE_2D,0,de,vt.width,vt.height,0,$t,he,vt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ce&&Ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,de,Ce[0].width,Ce[0].height,vt.depth);for(let it=0,dt=Ce.length;it<dt;it++)if(Gt=Ce[it],M.format!==Fn)if($t!==null)if(ce){if(k)if(M.layerUpdates.size>0){let Ft=El(Gt.width,Gt.height,M.format,M.type);for(let Lt of M.layerUpdates){let ee=Gt.data.subarray(Lt*Ft/Gt.data.BYTES_PER_ELEMENT,(Lt+1)*Ft/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Lt,Gt.width,Gt.height,1,$t,ee)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Gt.width,Gt.height,vt.depth,$t,Gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,de,Gt.width,Gt.height,vt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Gt.width,Gt.height,vt.depth,$t,he,Gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,de,Gt.width,Gt.height,vt.depth,0,$t,he,Gt.data)}else{ce&&Ne&&e.texStorage2D(i.TEXTURE_2D,Ct,de,Ce[0].width,Ce[0].height);for(let it=0,dt=Ce.length;it<dt;it++)Gt=Ce[it],M.format!==Fn?$t!==null?ce?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Gt.width,Gt.height,$t,Gt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,de,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?k&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Gt.width,Gt.height,$t,he,Gt.data):e.texImage2D(i.TEXTURE_2D,it,de,Gt.width,Gt.height,0,$t,he,Gt.data)}else if(M.isDataArrayTexture)if(ce){if(Ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,de,vt.width,vt.height,vt.depth),k)if(M.layerUpdates.size>0){let it=El(vt.width,vt.height,M.format,M.type);for(let dt of M.layerUpdates){let Ft=vt.data.subarray(dt*it/vt.data.BYTES_PER_ELEMENT,(dt+1)*it/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,vt.width,vt.height,1,$t,he,Ft)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,$t,he,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,de,vt.width,vt.height,vt.depth,0,$t,he,vt.data);else if(M.isData3DTexture)ce?(Ne&&e.texStorage3D(i.TEXTURE_3D,Ct,de,vt.width,vt.height,vt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,$t,he,vt.data)):e.texImage3D(i.TEXTURE_3D,0,de,vt.width,vt.height,vt.depth,0,$t,he,vt.data);else if(M.isFramebufferTexture){if(Ne)if(ce)e.texStorage2D(i.TEXTURE_2D,Ct,de,vt.width,vt.height);else{let it=vt.width,dt=vt.height;for(let Ft=0;Ft<Ct;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,de,it,dt,0,$t,he,null),it>>=1,dt>>=1}}else if(Ce.length>0){if(ce&&Ne){let it=Bt(Ce[0]);e.texStorage2D(i.TEXTURE_2D,Ct,de,it.width,it.height)}for(let it=0,dt=Ce.length;it<dt;it++)Gt=Ce[it],ce?k&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$t,he,Gt):e.texImage2D(i.TEXTURE_2D,it,de,$t,he,Gt);M.generateMipmaps=!1}else if(ce){if(Ne){let it=Bt(vt);e.texStorage2D(i.TEXTURE_2D,Ct,de,it.width,it.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,he,vt)}else e.texImage2D(i.TEXTURE_2D,0,de,$t,he,vt);_(M)&&f(ct),Kt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function St(A,M,Y){if(M.image.length!==6)return;let ct=Se(A,M),ft=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);let rt=n.get(ft);if(ft.version!==rt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let Kt=Ue.getPrimaries(Ue.workingColorSpace),Pt=M.colorSpace===gi?null:Ue.getPrimaries(M.colorSpace),Ht=M.colorSpace===gi||Kt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,vt=M.image[0]&&M.image[0].isDataTexture,$t=[];for(let dt=0;dt<6;dt++)!Re&&!vt?$t[dt]=x(M.image[dt],!0,s.maxCubemapSize):$t[dt]=vt?M.image[dt].image:M.image[dt],$t[dt]=oe(M,$t[dt]);let he=$t[0],de=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),Ce=E(M.internalFormat,de,Gt,M.colorSpace),ce=M.isVideoTexture!==!0,Ne=rt.__version===void 0||ct===!0,k=ft.dataReady,Ct=W(M,he);Me(i.TEXTURE_CUBE_MAP,M);let it;if(Re){ce&&Ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ce,he.width,he.height);for(let dt=0;dt<6;dt++){it=$t[dt].mipmaps;for(let Ft=0;Ft<it.length;Ft++){let Lt=it[Ft];M.format!==Fn?de!==null?ce?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,0,0,Lt.width,Lt.height,de,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,Ce,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,0,0,Lt.width,Lt.height,de,Gt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,Ce,Lt.width,Lt.height,0,de,Gt,Lt.data)}}}else{if(it=M.mipmaps,ce&&Ne){it.length>0&&Ct++;let dt=Bt($t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ce,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(vt){ce?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$t[dt].width,$t[dt].height,de,Gt,$t[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Ce,$t[dt].width,$t[dt].height,0,de,Gt,$t[dt].data);for(let Ft=0;Ft<it.length;Ft++){let ee=it[Ft].image[dt].image;ce?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,0,0,ee.width,ee.height,de,Gt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,Ce,ee.width,ee.height,0,de,Gt,ee.data)}}else{ce?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,de,Gt,$t[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Ce,de,Gt,$t[dt]);for(let Ft=0;Ft<it.length;Ft++){let Lt=it[Ft];ce?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,0,0,de,Gt,Lt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,Ce,de,Gt,Lt.image[dt])}}}_(M)&&f(i.TEXTURE_CUBE_MAP),rt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Zt(A,M,Y,ct,ft,rt){let Kt=r.convert(Y.format,Y.colorSpace),Pt=r.convert(Y.type),Ht=E(Y.internalFormat,Kt,Pt,Y.colorSpace),Re=n.get(M),vt=n.get(Y);if(vt.__renderTarget=M,!Re.__hasExternalTextures){let $t=Math.max(1,M.width>>rt),he=Math.max(1,M.height>>rt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,rt,Ht,$t,he,M.depth,0,Kt,Pt,null):e.texImage2D(ft,rt,Ht,$t,he,0,Kt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Vt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ft,vt.__webglTexture,0,mt(M)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ft,vt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(A,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let ct=M.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,rt=b(M.stencilBuffer,ft),Kt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=mt(M);Vt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,rt,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,rt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,A)}else{let ct=M.textures;for(let ft=0;ft<ct.length;ft++){let rt=ct[ft],Kt=r.convert(rt.format,rt.colorSpace),Pt=r.convert(rt.type),Ht=E(rt.internalFormat,Kt,Pt,rt.colorSpace),Re=mt(M);Y&&Vt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ht,M.width,M.height):Vt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(M.depthTexture);ct.__renderTarget=M,(!ct.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ot(M.depthTexture,0);let ft=ct.__webglTexture,rt=mt(M);if(M.depthTexture.format===ds)Vt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(M.depthTexture.format===vs)Vt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function ge(A){let M=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ct){let ft=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),M.__depthDisposeCallback=ft}M.__boundDepthTexture=ct}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Nt(M.__webglFramebuffer,A)}else if(Y){M.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ct]),M.__webglDepthbuffer[ct]===void 0)M.__webglDepthbuffer[ct]=i.createRenderbuffer(),wt(M.__webglDepthbuffer[ct],A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),wt(M.__webglDepthbuffer,A,!1);else{let ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(A,M,Y){let ct=n.get(A);M!==void 0&&Zt(ct.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ge(A)}function Pe(A){let M=A.texture,Y=n.get(A),ct=n.get(M);A.addEventListener("dispose",O);let ft=A.textures,rt=A.isWebGLCubeRenderTarget===!0,Kt=ft.length>1;if(Kt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=M.version,a.memory.textures++),rt){Y.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[Pt]=[];for(let Ht=0;Ht<M.mipmaps.length;Ht++)Y.__webglFramebuffer[Pt][Ht]=i.createFramebuffer()}else Y.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Pt=0;Pt<M.mipmaps.length;Pt++)Y.__webglFramebuffer[Pt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let Pt=0,Ht=ft.length;Pt<Ht;Pt++){let Re=n.get(ft[Pt]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Vt(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Pt=0;Pt<ft.length;Pt++){let Ht=ft[Pt];Y.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Pt]);let Re=r.convert(Ht.format,Ht.colorSpace),vt=r.convert(Ht.type),$t=E(Ht.internalFormat,Re,vt,Ht.colorSpace,A.isXRRenderTarget===!0),he=mt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,$t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Me(i.TEXTURE_CUBE_MAP,M);for(let Pt=0;Pt<6;Pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ht=0;Ht<M.mipmaps.length;Ht++)Zt(Y.__webglFramebuffer[Pt][Ht],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht);else Zt(Y.__webglFramebuffer[Pt],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);_(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let Pt=0,Ht=ft.length;Pt<Ht;Pt++){let Re=ft[Pt],vt=n.get(Re);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),Me(i.TEXTURE_2D,Re),Zt(Y.__webglFramebuffer,A,Re,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),_(Re)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Pt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,ct.__webglTexture),Me(Pt,M),M.mipmaps&&M.mipmaps.length>0)for(let Ht=0;Ht<M.mipmaps.length;Ht++)Zt(Y.__webglFramebuffer[Ht],A,M,i.COLOR_ATTACHMENT0,Pt,Ht);else Zt(Y.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Pt,0);_(M)&&f(Pt),e.unbindTexture()}A.depthBuffer&&ge(A)}function ht(A){let M=A.textures;for(let Y=0,ct=M.length;Y<ct;Y++){let ft=M[Y];if(_(ft)){let rt=P(A),Kt=n.get(ft).__webglTexture;e.bindTexture(rt,Kt),f(rt),e.unbindTexture()}}}let _t=[],U=[];function te(A){if(A.samples>0){if(Vt(A)===!1){let M=A.textures,Y=A.width,ct=A.height,ft=i.COLOR_BUFFER_BIT,rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(A),Pt=M.length>1;if(Pt)for(let Ht=0;Ht<M.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Ht=0;Ht<M.length;Ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Ht]);let Re=n.get(M[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,Y,ct,0,0,Y,ct,ft,i.NEAREST),l===!0&&(_t.length=0,U.length=0,_t.push(i.COLOR_ATTACHMENT0+Ht),A.depthBuffer&&A.resolveDepthBuffer===!1&&(_t.push(rt),U.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Ht=0;Ht<M.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Ht]);let Re=n.get(M[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,Re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function mt(A){return Math.min(s.maxSamples,A.samples)}function Vt(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(A){let M=a.render.frame;c.get(A)!==M&&(c.set(A,M),A.update())}function oe(A,M){let Y=A.colorSpace,ct=A.format,ft=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Es&&Y!==gi&&(Ue.getTransfer(Y)===Ge?(ct!==Fn||ft!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=$,this.setTexture2D=ot,this.setTexture2DArray=K,this.setTexture3D=at,this.setTextureCube=Q,this.rebindTextures=le,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=Vt}function Bm(i,t){function e(n,s=gi){let r,a=Ue.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Xi)return i.HALF_FLOAT;if(n===zl)return i.ALPHA;if(n===kl)return i.RGB;if(n===Fn)return i.RGBA;if(n===Vl)return i.LUMINANCE;if(n===Hl)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===Wl)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===Cr||n===Rr||n===Ir||n===Pr)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===lo||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===lo)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lr||n===To||n===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lr)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===Co||n===Ro||n===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yo=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},At=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,n),f=this._getHandJoint(h,x);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),u=.02,m=.005;h.inputState.pinching&&p>u+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=u-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vm=`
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

}`,Zo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Yn({vertexShader:km,fragmentShader:Vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$o=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,p=null,u=null,m=null,x=new Zo,_=e.getContextAttributes(),f=null,P=null,E=[],b=[],W=new Tt,F=null,O=new dn;O.viewport=new We;let z=new dn;z.viewport=new We;let S=[O,z],v=new Yo,D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let St=E[lt];return St===void 0&&(St=new Vs,E[lt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(lt){let St=E[lt];return St===void 0&&(St=new Vs,E[lt]=St),St.getGripSpace()},this.getHand=function(lt){let St=E[lt];return St===void 0&&(St=new Vs,E[lt]=St),St.getHandSpace()};function q(lt){let St=b.indexOf(lt.inputSource);if(St===-1)return;let Zt=E[St];Zt!==void 0&&(Zt.update(lt.inputSource,lt.frame,h||a),Zt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function tt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ot);for(let lt=0;lt<E.length;lt++){let St=b[lt];St!==null&&(b[lt]=null,E[lt].disconnect(St))}D=null,$=null,x.reset(),t.setRenderTarget(f),u=null,p=null,d=null,s=null,P=null,Se.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(lt){h=lt},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(W),s.renderState.layers===void 0){let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),P=new zn(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let St=null,Zt=null,wt=null;_.depth&&(wt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?vs:ds,Zt=_.stencil?xs:Fi);let Nt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Nt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),P=new zn(p.textureWidth,p.textureHeight,{format:Fn,type:Bn,depthTexture:new Xr(p.textureWidth,p.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ot(lt){for(let St=0;St<lt.removed.length;St++){let Zt=lt.removed[St],wt=b.indexOf(Zt);wt>=0&&(b[wt]=null,E[wt].disconnect(Zt))}for(let St=0;St<lt.added.length;St++){let Zt=lt.added[St],wt=b.indexOf(Zt);if(wt===-1){for(let ge=0;ge<E.length;ge++)if(ge>=b.length){b.push(Zt),wt=ge;break}else if(b[ge]===null){b[ge]=Zt,wt=ge;break}if(wt===-1)break}let Nt=E[wt];Nt&&Nt.connect(Zt)}}let K=new B,at=new B;function Q(lt,St,Zt){K.setFromMatrixPosition(St.matrixWorld),at.setFromMatrixPosition(Zt.matrixWorld);let wt=K.distanceTo(at),Nt=St.projectionMatrix.elements,ge=Zt.projectionMatrix.elements,le=Nt[14]/(Nt[10]-1),Pe=Nt[14]/(Nt[10]+1),ht=(Nt[9]+1)/Nt[5],_t=(Nt[9]-1)/Nt[5],U=(Nt[8]-1)/Nt[0],te=(ge[8]+1)/ge[0],mt=le*U,Vt=le*te,yt=wt/(-U+te),oe=yt*-U;if(St.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(oe),lt.translateZ(yt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Nt[10]===-1)lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{let Bt=le+yt,A=Pe+yt,M=mt-oe,Y=Vt+(wt-oe),ct=ht*Pe/A*Bt,ft=_t*Pe/A*Bt;lt.projectionMatrix.makePerspective(M,Y,ct,ft,Bt,A),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function nt(lt,St){St===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(St.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let St=lt.near,Zt=lt.far;x.texture!==null&&(x.depthNear>0&&(St=x.depthNear),x.depthFar>0&&(Zt=x.depthFar)),v.near=z.near=O.near=St,v.far=z.far=O.far=Zt,(D!==v.near||$!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,$=v.far),O.layers.mask=lt.layers.mask|2,z.layers.mask=lt.layers.mask|4,v.layers.mask=O.layers.mask|z.layers.mask;let wt=lt.parent,Nt=v.cameras;nt(v,wt);for(let ge=0;ge<Nt.length;ge++)nt(Nt[ge],wt);Nt.length===2?Q(v,O,z):v.projectionMatrix.copy(O.projectionMatrix),Rt(lt,v,wt)};function Rt(lt,St,Zt){Zt===null?lt.matrix.copy(St.matrixWorld):(lt.matrix.copy(Zt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(St.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Lo*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(lt){l=lt,p!==null&&(p.fixedFoveation=lt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Xt=null;function Me(lt,St){if(c=St.getViewerPose(h||a),m=St,c!==null){let Zt=c.views;u!==null&&(t.setRenderTargetFramebuffer(P,u.framebuffer),t.setRenderTarget(P));let wt=!1;Zt.length!==v.cameras.length&&(v.cameras.length=0,wt=!0);for(let ge=0;ge<Zt.length;ge++){let le=Zt[ge],Pe=null;if(u!==null)Pe=u.getViewport(le);else{let _t=d.getViewSubImage(p,le);Pe=_t.viewport,ge===0&&(t.setRenderTargetTextures(P,_t.colorTexture,p.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(P))}let ht=S[ge];ht===void 0&&(ht=new dn,ht.layers.enable(ge),ht.viewport=new We,S[ge]=ht),ht.matrix.fromArray(le.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(le.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),ge===0&&(v.matrix.copy(ht.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),wt===!0&&v.cameras.push(ht)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let ge=d.getDepthInformation(Zt[0]);ge&&ge.isValid&&ge.texture&&x.init(t,ge,s.renderState)}}for(let Zt=0;Zt<E.length;Zt++){let wt=b[Zt],Nt=E[Zt];wt!==null&&Nt!==void 0&&Nt.update(wt,St,h||a)}Xt&&Xt(lt,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let Se=new Kl;Se.setAnimationLoop(Me),this.setAnimationLoop=function(lt){Xt=lt},this.dispose=function(){}}},Ri=new qn,Hm=new qe;function Gm(i,t){function e(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function n(_,f){f.color.getRGB(_.fogColor.value,Jl(i)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,P,E,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(_,f):f.isMeshToonMaterial?(r(_,f),d(_,f)):f.isMeshPhongMaterial?(r(_,f),c(_,f)):f.isMeshStandardMaterial?(r(_,f),p(_,f),f.isMeshPhysicalMaterial&&u(_,f,b)):f.isMeshMatcapMaterial?(r(_,f),m(_,f)):f.isMeshDepthMaterial?r(_,f):f.isMeshDistanceMaterial?(r(_,f),x(_,f)):f.isMeshNormalMaterial?r(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?l(_,f,P,E):f.isSpriteMaterial?h(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,e(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===fn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,e(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===fn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,e(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,e(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let P=t.get(f),E=P.envMap,b=P.envMapRotation;E&&(_.envMap.value=E,Ri.copy(b),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),_.envMapRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(Ri)),_.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,P,E){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*P,_.scale.value=E*.5,f.map&&(_.map.value=f.map,e(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function d(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function p(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function u(_,f,P){_.ior.value=f.ior,f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=P.texture,_.transmissionSamplerSize.value.set(P.width,P.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,f){f.matcap&&(_.matcap.value=f.matcap)}function x(_,f){let P=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(P.matrixWorld),_.nearDistance.value=P.shadow.camera.near,_.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,E){let b=E.program;n.uniformBlockBinding(P,b)}function h(P,E){let b=s[P.id];b===void 0&&(m(P),b=c(P),s[P.id]=b,P.addEventListener("dispose",_));let W=E.program;n.updateUBOMapping(P,W);let F=t.render.frame;r[P.id]!==F&&(p(P),r[P.id]=F)}function c(P){let E=d();P.__bindingPointIndex=E;let b=i.createBuffer(),W=P.__size,F=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,W,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function d(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(P){let E=s[P.id],b=P.uniforms,W=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let F=0,O=b.length;F<O;F++){let z=Array.isArray(b[F])?b[F]:[b[F]];for(let S=0,v=z.length;S<v;S++){let D=z[S];if(u(D,F,S,W)===!0){let $=D.__offset,q=Array.isArray(D.value)?D.value:[D.value],tt=0;for(let ot=0;ot<q.length;ot++){let K=q[ot],at=x(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,$+tt,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,tt),tt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(P,E,b,W){let F=P.value,O=E+"_"+b;if(W[O]===void 0)return typeof F=="number"||typeof F=="boolean"?W[O]=F:W[O]=F.clone(),!0;{let z=W[O];if(typeof F=="number"||typeof F=="boolean"){if(z!==F)return W[O]=F,!0}else if(z.equals(F)===!1)return z.copy(F),!0}return!1}function m(P){let E=P.uniforms,b=0,W=16;for(let O=0,z=E.length;O<z;O++){let S=Array.isArray(E[O])?E[O]:[E[O]];for(let v=0,D=S.length;v<D;v++){let $=S[v],q=Array.isArray($.value)?$.value:[$.value];for(let tt=0,ot=q.length;tt<ot;tt++){let K=q[tt],at=x(K),Q=b%W,nt=Q%at.boundary,Rt=Q+nt;b+=nt,Rt!==0&&W-Rt<at.storage&&(b+=W-Rt),$.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=b,b+=at.storage}}}let F=b%W;return F>0&&(b+=W-F),P.__size=b,P.__cache={},this}function x(P){let E={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(E.boundary=4,E.storage=4):P.isVector2?(E.boundary=8,E.storage=8):P.isVector3||P.isColor?(E.boundary=16,E.storage=12):P.isVector4?(E.boundary=16,E.storage=16):P.isMatrix3?(E.boundary=48,E.storage=48):P.isMatrix4?(E.boundary=64,E.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),E}function _(P){let E=P.target;E.removeEventListener("dispose",_);let b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let P in s)i.deleteBuffer(s[P]);a=[],s={},r={}}return{bind:l,update:h,dispose:f}}var qr=class{constructor(t={}){let{canvas:e=Yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),x=new Int32Array(4),_=null,f=null,P=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=xi,this.toneMappingExposure=1;let b=this,W=!1,F=0,O=0,z=null,S=-1,v=null,D=new We,$=new We,q=null,tt=new Ae(0),ot=0,K=e.width,at=e.height,Q=1,nt=null,Rt=null,Xt=new We(0,0,K,at),Me=new We(0,0,K,at),Se=!1,lt=new Ys,St=!1,Zt=!1,wt=new qe,Nt=new qe,ge=new B,le=new We,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function _t(){return z===null?Q:1}let U=n;function te(w,H){return e.getContext(w,H)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),U===null){let H="webgl2";if(U=te(H,w),U===null)throw te(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let mt,Vt,yt,oe,Bt,A,M,Y,ct,ft,rt,Kt,Pt,Ht,Re,vt,$t,he,de,Gt,Ce,ce,Ne,k;function Ct(){mt=new ap(U),mt.init(),ce=new Bm(U,mt),Vt=new tp(U,mt,t,ce),yt=new Nm(U,mt),Vt.reverseDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),oe=new lp(U),Bt=new Sm,A=new Om(U,mt,yt,Bt,Vt,ce,oe),M=new np(b),Y=new rp(b),ct=new mu(U),Ne=new Qf(U,ct),ft=new op(U,ct,oe,Ne),rt=new up(U,ft,ct,oe),de=new hp(U,Vt,A),vt=new ep(Bt),Kt=new Mm(b,M,Y,mt,Vt,Ne,vt),Pt=new Gm(b,Bt),Ht=new wm,Re=new Im(mt),he=new Kf(b,M,Y,yt,rt,u,l),$t=new Dm(b,rt,Vt),k=new Wm(U,oe,Vt,yt),Gt=new jf(U,mt,oe),Ce=new cp(U,mt,oe),oe.programs=Kt.programs,b.capabilities=Vt,b.extensions=mt,b.properties=Bt,b.renderLists=Ht,b.shadowMap=$t,b.state=yt,b.info=oe}Ct();let it=new $o(b,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(K,at,!1))},this.getSize=function(w){return w.set(K,at)},this.setSize=function(w,H,j=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=w,at=H,e.width=Math.floor(w*Q),e.height=Math.floor(H*Q),j===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(K*Q,at*Q).floor()},this.setDrawingBufferSize=function(w,H,j){K=w,at=H,Q=j,e.width=Math.floor(w*j),e.height=Math.floor(H*j),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Xt)},this.setViewport=function(w,H,j,et){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,H,j,et),yt.viewport(D.copy(Xt).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Me)},this.setScissor=function(w,H,j,et){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,H,j,et),yt.scissor($.copy(Me).multiplyScalar(Q).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){yt.setScissorTest(Se=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){Rt=w},this.getClearColor=function(w){return w.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(w=!0,H=!0,j=!0){let et=0;if(w){let G=!1;if(z!==null){let Mt=z.texture.format;G=Mt===Mc||Mt===yc||Mt===vc}if(G){let Mt=z.texture.type,Ut=Mt===Bn||Mt===Fi||Mt===Xs||Mt===xs||Mt===_c||Mt===xc,qt=he.getClearColor(),jt=he.getClearAlpha(),pe=qt.r,g=qt.g,y=qt.b;Ut?(m[0]=pe,m[1]=g,m[2]=y,m[3]=jt,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=pe,x[1]=g,x[2]=y,x[3]=jt,U.clearBufferiv(U.COLOR,0,x))}else et|=U.COLOR_BUFFER_BIT}H&&(et|=U.DEPTH_BUFFER_BIT),j&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Ht.dispose(),Re.dispose(),Bt.dispose(),M.dispose(),Y.dispose(),rt.dispose(),Ne.dispose(),k.dispose(),Kt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Yi),it.removeEventListener("sessionend",Pn),En.stop()};function dt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;let w=oe.autoReset,H=$t.enabled,j=$t.autoUpdate,et=$t.needsUpdate,G=$t.type;Ct(),oe.autoReset=w,$t.enabled=H,$t.autoUpdate=j,$t.needsUpdate=et,$t.type=G}function Lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let H=w.target;H.removeEventListener("dispose",ee),be(H)}function be(w){Ve(w),Bt.remove(w)}function Ve(w){let H=Bt.get(w).programs;H!==void 0&&(H.forEach(function(j){Kt.releaseProgram(j)}),w.isShaderMaterial&&Kt.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,j,et,G,Mt){H===null&&(H=Pe);let Ut=G.isMesh&&G.matrixWorld.determinant()<0,qt=Ps(w,H,j,et,G);yt.setMaterial(et,Ut);let jt=j.index,pe=1;if(et.wireframe===!0){if(jt=ft.getWireframeAttribute(j),jt===void 0)return;pe=2}let g=j.drawRange,y=j.attributes.position,I=g.start*pe,C=(g.start+g.count)*pe;Mt!==null&&(I=Math.max(I,Mt.start*pe),C=Math.min(C,(Mt.start+Mt.count)*pe)),jt!==null?(I=Math.max(I,0),C=Math.min(C,jt.count)):y!=null&&(I=Math.max(I,0),C=Math.min(C,y.count));let T=C-I;if(T<0||T===1/0)return;Ne.setup(G,et,qt,j,jt);let N,L=Gt;if(jt!==null&&(N=ct.get(jt),L=Ce,L.setIndex(N)),G.isMesh)et.wireframe===!0?(yt.setLineWidth(et.wireframeLinewidth*_t()),L.setMode(U.LINES)):L.setMode(U.TRIANGLES);else if(G.isLine){let R=et.linewidth;R===void 0&&(R=1),yt.setLineWidth(R*_t()),G.isLineSegments?L.setMode(U.LINES):G.isLineLoop?L.setMode(U.LINE_LOOP):L.setMode(U.LINE_STRIP)}else G.isPoints?L.setMode(U.POINTS):G.isSprite&&L.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)L.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))L.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let R=G._multiDrawStarts,V=G._multiDrawCounts,J=G._multiDrawCount,Z=jt?ct.get(jt).bytesPerElement:1,ut=Bt.get(et).currentProgram.getUniforms();for(let pt=0;pt<J;pt++)ut.setValue(U,"_gl_DrawID",pt),L.render(R[pt]/Z,V[pt])}else if(G.isInstancedMesh)L.renderInstances(I,T,G.count);else if(j.isInstancedBufferGeometry){let R=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,V=Math.min(j.instanceCount,R);L.renderInstances(I,T,V)}else L.render(I,T)};function Ie(w,H,j){w.transparent===!0&&w.side===yn&&w.forceSinglePass===!1?(w.side=fn,w.needsUpdate=!0,ci(w,H,j),w.side=vi,w.needsUpdate=!0,ci(w,H,j),w.side=yn):ci(w,H,j)}this.compile=function(w,H,j=null){j===null&&(j=w),f=Re.get(j),f.init(H),E.push(f),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),w!==j&&w.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let et=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){let qt=Mt[Ut];Ie(qt,j,G),et.add(qt)}else Ie(Mt,j,G),et.add(Mt)}),E.pop(),f=null,et},this.compileAsync=function(w,H,j=null){let et=this.compile(w,H,j);return new Promise(G=>{function Mt(){if(et.forEach(function(Ut){Bt.get(Ut).currentProgram.isReady()&&et.delete(Ut)}),et.size===0){G(w);return}setTimeout(Mt,10)}mt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Fe=null;function ye(w){Fe&&Fe(w)}function Yi(){En.stop()}function Pn(){En.start()}let En=new Kl;En.setAnimationLoop(ye),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(w){Fe=w,it.setAnimationLoop(w),w===null?En.stop():En.start()},it.addEventListener("sessionstart",Yi),it.addEventListener("sessionend",Pn),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(H),H=it.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,H,z),f=Re.get(w,E.length),f.init(H),E.push(f),Nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),lt.setFromProjectionMatrix(Nt),Zt=this.localClippingEnabled,St=vt.init(this.clippingPlanes,Zt),_=Ht.get(w,P.length),_.init(),P.push(_),it.enabled===!0&&it.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&ze(Mt,H,-1/0,b.sortObjects)}ze(w,H,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(nt,Rt),ht=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ht&&he.addToRenderList(_,w),this.info.render.frame++,St===!0&&vt.beginShadows();let j=f.state.shadowsArray;$t.render(j,w,H),St===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=_.opaque,G=_.transmissive;if(f.setupLights(),H.isArrayCamera){let Mt=H.cameras;if(G.length>0)for(let Ut=0,qt=Mt.length;Ut<qt;Ut++){let jt=Mt[Ut];Ln(et,G,w,jt)}ht&&he.render(w);for(let Ut=0,qt=Mt.length;Ut<qt;Ut++){let jt=Mt[Ut];bi(_,w,jt,jt.viewport)}}else G.length>0&&Ln(et,G,w,H),ht&&he.render(w),bi(_,w,H);z!==null&&(A.updateMultisampleRenderTarget(z),A.updateRenderTargetMipmap(z)),w.isScene===!0&&w.onAfterRender(b,w,H),Ne.resetDefaultState(),S=-1,v=null,E.pop(),E.length>0?(f=E[E.length-1],St===!0&&vt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,P.pop(),P.length>0?_=P[P.length-1]:_=null};function ze(w,H,j,et){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||lt.intersectsSprite(w)){et&&le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);let Ut=rt.update(w),qt=w.material;qt.visible&&_.push(w,Ut,qt,j,le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||lt.intersectsObject(w))){let Ut=rt.update(w),qt=w.material;if(et&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),le.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),le.copy(Ut.boundingSphere.center)),le.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(qt)){let jt=Ut.groups;for(let pe=0,g=jt.length;pe<g;pe++){let y=jt[pe],I=qt[y.materialIndex];I&&I.visible&&_.push(w,Ut,I,j,le.z,y)}}else qt.visible&&_.push(w,Ut,qt,j,le.z,null)}}let Mt=w.children;for(let Ut=0,qt=Mt.length;Ut<qt;Ut++)ze(Mt[Ut],H,j,et)}function bi(w,H,j,et){let G=w.opaque,Mt=w.transmissive,Ut=w.transparent;f.setupLightsView(j),St===!0&&vt.setGlobalState(b.clippingPlanes,j),et&&yt.viewport(D.copy(et)),G.length>0&&Mn(G,H,j),Mt.length>0&&Mn(Mt,H,j),Ut.length>0&&Mn(Ut,H,j),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ln(w,H,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[et.id]===void 0&&(f.state.transmissionRenderTarget[et.id]=new zn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Xi:Bn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let Mt=f.state.transmissionRenderTarget[et.id],Ut=et.viewport||D;Mt.setSize(Ut.z,Ut.w);let qt=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(tt),ot=b.getClearAlpha(),ot<1&&b.setClearColor(16777215,.5),b.clear(),ht&&he.render(j);let jt=b.toneMapping;b.toneMapping=xi;let pe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),f.setupLightsView(et),St===!0&&vt.setGlobalState(b.clippingPlanes,et),Mn(w,j,et),A.updateMultisampleRenderTarget(Mt),A.updateRenderTargetMipmap(Mt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let g=!1;for(let y=0,I=H.length;y<I;y++){let C=H[y],T=C.object,N=C.geometry,L=C.material,R=C.group;if(L.side===yn&&T.layers.test(et.layers)){let V=L.side;L.side=fn,L.needsUpdate=!0,oi(T,j,et,N,L,R),L.side=V,L.needsUpdate=!0,g=!0}}g===!0&&(A.updateMultisampleRenderTarget(Mt),A.updateRenderTargetMipmap(Mt))}b.setRenderTarget(qt),b.setClearColor(tt,ot),pe!==void 0&&(et.viewport=pe),b.toneMapping=jt}function Mn(w,H,j){let et=H.isScene===!0?H.overrideMaterial:null;for(let G=0,Mt=w.length;G<Mt;G++){let Ut=w[G],qt=Ut.object,jt=Ut.geometry,pe=et===null?Ut.material:et,g=Ut.group;qt.layers.test(j.layers)&&oi(qt,H,j,jt,pe,g)}}function oi(w,H,j,et,G,Mt){w.onBeforeRender(b,H,j,et,G,Mt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(b,H,j,et,w,Mt),G.transparent===!0&&G.side===yn&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,b.renderBufferDirect(j,H,et,G,w,Mt),G.side=vi,G.needsUpdate=!0,b.renderBufferDirect(j,H,et,G,w,Mt),G.side=yn):b.renderBufferDirect(j,H,et,G,w,Mt),w.onAfterRender(b,H,j,et,G,Mt)}function ci(w,H,j){H.isScene!==!0&&(H=Pe);let et=Bt.get(w),G=f.state.lights,Mt=f.state.shadowsArray,Ut=G.state.version,qt=Kt.getParameters(w,G.state,Mt,H,j),jt=Kt.getProgramCacheKey(qt),pe=et.programs;et.environment=w.isMeshStandardMaterial?H.environment:null,et.fog=H.fog,et.envMap=(w.isMeshStandardMaterial?Y:M).get(w.envMap||et.environment),et.envMapRotation=et.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,pe===void 0&&(w.addEventListener("dispose",ee),pe=new Map,et.programs=pe);let g=pe.get(jt);if(g!==void 0){if(et.currentProgram===g&&et.lightsStateVersion===Ut)return Zi(w,qt),g}else qt.uniforms=Kt.getUniforms(w),w.onBeforeCompile(qt,b),g=Kt.acquireProgram(qt,jt),pe.set(jt,g),et.uniforms=qt.uniforms;let y=et.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(y.clippingPlanes=vt.uniform),Zi(w,qt),et.needsLights=Ls(w),et.lightsStateVersion=Ut,et.needsLights&&(y.ambientLightColor.value=G.state.ambient,y.lightProbe.value=G.state.probe,y.directionalLights.value=G.state.directional,y.directionalLightShadows.value=G.state.directionalShadow,y.spotLights.value=G.state.spot,y.spotLightShadows.value=G.state.spotShadow,y.rectAreaLights.value=G.state.rectArea,y.ltc_1.value=G.state.rectAreaLTC1,y.ltc_2.value=G.state.rectAreaLTC2,y.pointLights.value=G.state.point,y.pointLightShadows.value=G.state.pointShadow,y.hemisphereLights.value=G.state.hemi,y.directionalShadowMap.value=G.state.directionalShadowMap,y.directionalShadowMatrix.value=G.state.directionalShadowMatrix,y.spotShadowMap.value=G.state.spotShadowMap,y.spotLightMatrix.value=G.state.spotLightMatrix,y.spotLightMap.value=G.state.spotLightMap,y.pointShadowMap.value=G.state.pointShadowMap,y.pointShadowMatrix.value=G.state.pointShadowMatrix),et.currentProgram=g,et.uniformsList=null,g}function Is(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=ps.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Zi(w,H){let j=Bt.get(w);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Ps(w,H,j,et,G){H.isScene!==!0&&(H=Pe),A.resetTextureUnits();let Mt=H.fog,Ut=et.isMeshStandardMaterial?H.environment:null,qt=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Es,jt=(et.isMeshStandardMaterial?Y:M).get(et.envMap||Ut),pe=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,g=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),y=!!j.morphAttributes.position,I=!!j.morphAttributes.normal,C=!!j.morphAttributes.color,T=xi;et.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(T=b.toneMapping);let N=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,L=N!==void 0?N.length:0,R=Bt.get(et),V=f.state.lights;if(St===!0&&(Zt===!0||w!==v)){let ne=w===v&&et.id===S;vt.setState(et,w,ne)}let J=!1;et.version===R.__version?(R.needsLights&&R.lightsStateVersion!==V.state.version||R.outputColorSpace!==qt||G.isBatchedMesh&&R.batching===!1||!G.isBatchedMesh&&R.batching===!0||G.isBatchedMesh&&R.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&R.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&R.instancing===!1||!G.isInstancedMesh&&R.instancing===!0||G.isSkinnedMesh&&R.skinning===!1||!G.isSkinnedMesh&&R.skinning===!0||G.isInstancedMesh&&R.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&R.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&R.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&R.instancingMorph===!1&&G.morphTexture!==null||R.envMap!==jt||et.fog===!0&&R.fog!==Mt||R.numClippingPlanes!==void 0&&(R.numClippingPlanes!==vt.numPlanes||R.numIntersection!==vt.numIntersection)||R.vertexAlphas!==pe||R.vertexTangents!==g||R.morphTargets!==y||R.morphNormals!==I||R.morphColors!==C||R.toneMapping!==T||R.morphTargetsCount!==L)&&(J=!0):(J=!0,R.__version=et.version);let Z=R.currentProgram;J===!0&&(Z=ci(et,H,G));let ut=!1,pt=!1,It=!1,gt=Z.getUniforms(),Ot=R.uniforms;if(yt.useProgram(Z.program)&&(ut=!0,pt=!0,It=!0),et.id!==S&&(S=et.id,pt=!0),ut||v!==w){yt.buffers.depth.getReversed()?(wt.copy(w.projectionMatrix),$h(wt),Jh(wt),gt.setValue(U,"projectionMatrix",wt)):gt.setValue(U,"projectionMatrix",w.projectionMatrix),gt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Et=gt.map.cameraPosition;Et!==void 0&&Et.setValue(U,ge.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&gt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,pt=!0,It=!0)}if(G.isSkinnedMesh){gt.setOptional(U,G,"bindMatrix"),gt.setOptional(U,G,"bindMatrixInverse");let ne=G.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),gt.setValue(U,"boneTexture",ne.boneTexture,A))}G.isBatchedMesh&&(gt.setOptional(U,G,"batchingTexture"),gt.setValue(U,"batchingTexture",G._matricesTexture,A),gt.setOptional(U,G,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",G._indirectTexture,A),gt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",G._colorsTexture,A));let re=j.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&de.update(G,j,Z),(pt||R.receiveShadow!==G.receiveShadow)&&(R.receiveShadow=G.receiveShadow,gt.setValue(U,"receiveShadow",G.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ot.envMap.value=jt,Ot.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&H.environment!==null&&(Ot.envMapIntensity.value=H.environmentIntensity),pt&&(gt.setValue(U,"toneMappingExposure",b.toneMappingExposure),R.needsLights&&nr(Ot,It),Mt&&et.fog===!0&&Pt.refreshFogUniforms(Ot,Mt),Pt.refreshMaterialUniforms(Ot,et,Q,at,f.state.transmissionRenderTarget[w.id]),ps.upload(U,Is(R),Ot,A)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ps.upload(U,Is(R),Ot,A),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&gt.setValue(U,"center",G.center),gt.setValue(U,"modelViewMatrix",G.modelViewMatrix),gt.setValue(U,"normalMatrix",G.normalMatrix),gt.setValue(U,"modelMatrix",G.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let ne=et.uniformsGroups;for(let Et=0,ie=ne.length;Et<ie;Et++){let X=ne[Et];k.update(X,Z),k.bind(X,Z)}}return Z}function nr(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Ls(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,H,j){Bt.get(w.texture).__webglTexture=H,Bt.get(w.depthTexture).__webglTexture=j;let et=Bt.get(w);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=j===void 0,et.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,H){let j=Bt.get(w);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,j=0){z=w,F=H,O=j;let et=!0,G=null,Mt=!1,Ut=!1;if(w){let jt=Bt.get(w);if(jt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(U.FRAMEBUFFER,null),et=!1;else if(jt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(jt.__hasExternalTextures)A.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let y=w.depthTexture;if(jt.__boundDepthTexture!==y){if(y!==null&&Bt.has(y)&&(w.width!==y.image.width||w.height!==y.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let pe=w.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(Ut=!0);let g=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(g[H])?G=g[H][j]:G=g[H],Mt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?G=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(g)?G=g[j]:G=g,D.copy(w.viewport),$.copy(w.scissor),q=w.scissorTest}else D.copy(Xt).multiplyScalar(Q).floor(),$.copy(Me).multiplyScalar(Q).floor(),q=Se;if(yt.bindFramebuffer(U.FRAMEBUFFER,G)&&et&&yt.drawBuffers(w,G),yt.viewport(D),yt.scissor($),yt.setScissorTest(q),Mt){let jt=Bt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,jt.__webglTexture,j)}else if(Ut){let jt=Bt.get(w.texture),pe=H||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,j||0,pe)}S=-1},this.readRenderTargetPixels=function(w,H,j,et,G,Mt,Ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(qt=qt[Ut]),qt){yt.bindFramebuffer(U.FRAMEBUFFER,qt);try{let jt=w.texture,pe=jt.format,g=jt.type;if(!Vt.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(g)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-et&&j>=0&&j<=w.height-G&&U.readPixels(H,j,et,G,ce.convert(pe),ce.convert(g),Mt)}finally{let jt=z!==null?Bt.get(z).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(w,H,j,et,G,Mt,Ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(qt=qt[Ut]),qt){let jt=w.texture,pe=jt.format,g=jt.type;if(!Vt.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(g))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=w.width-et&&j>=0&&j<=w.height-G){yt.bindFramebuffer(U.FRAMEBUFFER,qt);let y=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,y),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(H,j,et,G,ce.convert(pe),ce.convert(g),0);let I=z!==null?Bt.get(z).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,I);let C=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Zh(U,C,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,y),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.deleteBuffer(y),U.deleteSync(C),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,j=0){w.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1]);let et=Math.pow(2,-j),G=Math.floor(w.image.width*et),Mt=Math.floor(w.image.height*et),Ut=H!==null?H.x:0,qt=H!==null?H.y:0;A.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Ut,qt,G,Mt),yt.unbindTexture()},this.copyTextureToTexture=function(w,H,j=null,et=null,G=0){w.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,w=arguments[1],H=arguments[2],G=arguments[3]||0,j=null);let Mt,Ut,qt,jt,pe,g,y,I,C,T=w.isCompressedTexture?w.mipmaps[G]:w.image;j!==null?(Mt=j.max.x-j.min.x,Ut=j.max.y-j.min.y,qt=j.isBox3?j.max.z-j.min.z:1,jt=j.min.x,pe=j.min.y,g=j.isBox3?j.min.z:0):(Mt=T.width,Ut=T.height,qt=T.depth||1,jt=0,pe=0,g=0),et!==null?(y=et.x,I=et.y,C=et.z):(y=0,I=0,C=0);let N=ce.convert(H.format),L=ce.convert(H.type),R;H.isData3DTexture?(A.setTexture3D(H,0),R=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(A.setTexture2DArray(H,0),R=U.TEXTURE_2D_ARRAY):(A.setTexture2D(H,0),R=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let V=U.getParameter(U.UNPACK_ROW_LENGTH),J=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Z=U.getParameter(U.UNPACK_SKIP_PIXELS),ut=U.getParameter(U.UNPACK_SKIP_ROWS),pt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,T.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,T.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,pe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,g);let It=w.isDataArrayTexture||w.isData3DTexture,gt=H.isDataArrayTexture||H.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Ot=Bt.get(w),re=Bt.get(H),ne=Bt.get(Ot.__renderTarget),Et=Bt.get(re.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,ne.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let ie=0;ie<qt;ie++)It&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,G,g+ie),w.isDepthTexture?(gt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(H).__webglTexture,G,C+ie),U.blitFramebuffer(jt,pe,Mt,Ut,y,I,Mt,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST)):gt?U.copyTexSubImage3D(R,G,y,I,C+ie,jt,pe,Mt,Ut):U.copyTexSubImage2D(R,G,y,I,C+ie,jt,pe,Mt,Ut);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(R,G,y,I,C,Mt,Ut,qt,N,L,T.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(R,G,y,I,C,Mt,Ut,qt,N,T.data):U.texSubImage3D(R,G,y,I,C,Mt,Ut,qt,N,L,T):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,G,y,I,Mt,Ut,N,L,T.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,G,y,I,T.width,T.height,N,T.data):U.texSubImage2D(U.TEXTURE_2D,G,y,I,Mt,Ut,N,L,T);U.pixelStorei(U.UNPACK_ROW_LENGTH,V),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,J),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Z),U.pixelStorei(U.UNPACK_SKIP_ROWS,ut),U.pixelStorei(U.UNPACK_SKIP_IMAGES,pt),G===0&&H.generateMipmaps&&U.generateMipmap(R),yt.unbindTexture()},this.copyTextureToTexture3D=function(w,H,j=null,et=null,G=0){return w.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,et=arguments[1]||null,w=arguments[2],H=arguments[3],G=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,H,j,et,G)},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){F=0,O=0,z=null,yt.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var zi=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yr=class extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],p=n[s+1]-c,u=(a-c)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],a=[],o=new B,l=new qe;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(an(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(an(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zs=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=h-this.aY;l=p*c-u*d+this.aX,h=p*d+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jo=class extends Zs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,d){let p=(a-r)/h-(o-r)/(h+c)+(o-a)/c,u=(o-a)/c-(l-a)/(c+d)+(l-o)/d;p*=c,u*=c,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var wr=new B,ka=new bc,Va=new bc,Ha=new bc,Ss=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(wr.subVectors(s[0],s[1]).add(s[0]),h=wr);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=wr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(p),u),_=Math.pow(p.distanceToSquared(c),u);x<1e-4&&(x=1),m<1e-4&&(m=x),_<1e-4&&(_=x),ka.initNonuniformCatmullRom(h.x,d.x,p.x,c.x,m,x,_),Va.initNonuniformCatmullRom(h.y,d.y,p.y,c.y,m,x,_),Ha.initNonuniformCatmullRom(h.z,d.z,p.z,c.z,m,x,_)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(h.x,d.x,p.x,c.x,this.tension),Va.initCatmullRom(h.y,d.y,p.y,c.y,this.tension),Ha.initCatmullRom(h.z,d.z,p.z,c.z,this.tension));return n.set(ka.calc(l),Va.calc(l),Ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Xm(i,t){let e=1-i;return e*e*t}function qm(i,t){return 2*(1-i)*i*t}function Ym(i,t){return i*i*t}function Hs(i,t,e,n){return Xm(i,t)+qm(i,e)+Ym(i,n)}function Zm(i,t){let e=1-i;return e*e*e*t}function $m(i,t){let e=1-i;return 3*e*e*i*t}function Jm(i,t){return 3*(1-i)*i*i*t}function Km(i,t){return i*i*i*t}function Gs(i,t,e,n,s){return Zm(i,t)+$m(i,e)+Jm(i,n)+Km(i,s)}var Zr=class extends In{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gs(t,s.x,r.x,a.x,o.x),Gs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends In{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gs(t,s.x,r.x,a.x,o.x),Gs(t,s.y,r.y,a.y,o.y),Gs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends In{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends In{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends In{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends In{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y),Hs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Tl(o,l.x,h.x,c.x,d.x),Tl(o,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},jr=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Ss,CubicBezierCurve:Zr,CubicBezierCurve3:Ko,EllipseCurve:Zs,LineCurve:$r,LineCurve3:Qo,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Kr,SplineCurve:Qr}),jo=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jr[s.type]().fromJSON(s))}return this}},ta=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new Zs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$s=class i extends pn{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,d=new B,p=new Tt,u=new B,m=new B,x=new B,_=0,f=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:_=t[P+1].x-t[P].x,f=t[P+1].y-t[P].y,u.x=f*1,u.y=-_,u.z=f*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:_=t[P+1].x-t[P].x,f=t[P+1].y-t[P].y,u.x=f*1,u.y=-_,u.z=f*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let P=0;P<=e;P++){let E=n+P*c*s,b=Math.sin(E),W=Math.cos(E);for(let F=0;F<=t.length-1;F++){d.x=t[F].x*b,d.y=t[F].y,d.z=t[F].x*W,a.push(d.x,d.y,d.z),p.x=P/e,p.y=F/(t.length-1),o.push(p.x,p.y);let O=l[3*F+0]*b,z=l[3*F+1],S=l[3*F+0]*W;h.push(O,z,S)}}for(let P=0;P<e;P++)for(let E=0;E<t.length-1;E++){let b=E+P*t.length,W=b,F=b+t.length,O=b+t.length+1,z=b+1;r.push(W,F,z),r.push(O,z,F)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ai=class i extends pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],p=[],u=[],m=0,x=[],_=n/2,f=0;P(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(u,2));function P(){let b=new B,W=new B,F=0,O=(e-t)/n;for(let z=0;z<=r;z++){let S=[],v=z/r,D=v*(e-t)+t;for(let $=0;$<=s;$++){let q=$/s,tt=q*l+o,ot=Math.sin(tt),K=Math.cos(tt);W.x=D*ot,W.y=-v*n+_,W.z=D*K,d.push(W.x,W.y,W.z),b.set(ot,O,K).normalize(),p.push(b.x,b.y,b.z),u.push(q,1-v),S.push(m++)}x.push(S)}for(let z=0;z<s;z++)for(let S=0;S<r;S++){let v=x[S][z],D=x[S+1][z],$=x[S+1][z+1],q=x[S][z+1];(t>0||S!==0)&&(c.push(v,D,q),F+=3),(e>0||S!==r-1)&&(c.push(D,$,q),F+=3)}h.addGroup(f,F,0),f+=F}function E(b){let W=m,F=new Tt,O=new B,z=0,S=b===!0?t:e,v=b===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,_*v,0),p.push(0,v,0),u.push(.5,.5),m++;let D=m;for(let $=0;$<=s;$++){let tt=$/s*l+o,ot=Math.cos(tt),K=Math.sin(tt);O.x=S*K,O.y=_*v,O.z=S*ot,d.push(O.x,O.y,O.z),p.push(0,v,0),F.x=ot*.5+.5,F.y=K*.5*v+.5,u.push(F.x,F.y),m++}for(let $=0;$<s;$++){let q=W+$,tt=D+$;b===!0?c.push(tt,tt+1,q):c.push(tt+1,tt,q),z+=3}h.addGroup(f,z,b===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Si=class i extends ai{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kn=class extends ta{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}},Qm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,d,p,u;if(n&&(r=i0(i,t,r,e)),i.length>80*e){o=h=i[0],l=c=i[1];for(let m=e;m<s;m+=e)d=i[m],p=i[m+1],d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>c&&(c=p);u=Math.max(h-o,c-l),u=u!==0?32767/u:0}return Js(r,a,e,o,l,u,0),a}};function nh(i,t,e,n,s){let r,a;if(s===p0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Al(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Al(r,i[r],i[r+1],a);return a&&ca(a,a.next)&&(Qs(a),a=a.next),a}function ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ca(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Js(i,t,e,n,s,r,a){if(!i)return;!a&&r&&c0(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?t0(i,n,s,r):jm(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Qs(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=e0(ki(i),t,e),Js(i,t,e,n,s,r,2)):a===2&&n0(i,t,e,n,s,r):Js(ki(i),t,e,n,s,r,1);break}}}function jm(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=s<r?s<a?s:a:r<a?r:a,d=o<l?o<h?o:h:l<h?l:h,p=s>r?s>a?s:a:r>a?r:a,u=o>l?o>h?o:h:l>h?l:h,m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=p&&m.y>=d&&m.y<=u&&hs(s,o,r,l,a,h,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function t0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,d=r.y,p=a.y,u=o<l?o<h?o:h:l<h?l:h,m=c<d?c<p?c:p:d<p?d:p,x=o>l?o>h?o:h:l>h?l:h,_=c>d?c>p?c:p:d>p?d:p,f=tc(u,m,t,e,n),P=tc(x,_,t,e,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=f&&b&&b.z<=P;){if(E.x>=u&&E.x<=x&&E.y>=m&&E.y<=_&&E!==s&&E!==a&&hs(o,c,l,d,h,p,E.x,E.y)&&Qe(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=u&&b.x<=x&&b.y>=m&&b.y<=_&&b!==s&&b!==a&&hs(o,c,l,d,h,p,b.x,b.y)&&Qe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=f;){if(E.x>=u&&E.x<=x&&E.y>=m&&E.y<=_&&E!==s&&E!==a&&hs(o,c,l,d,h,p,E.x,E.y)&&Qe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=P;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=_&&b!==s&&b!==a&&hs(o,c,l,d,h,p,b.x,b.y)&&Qe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function e0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ca(s,r)&&ih(s,n,n.next,r)&&Ks(s,r)&&Ks(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Qs(n),Qs(n.next),n=i=r),n=n.next}while(n!==i);return ki(n)}function n0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let l=sh(a,o);a=ki(a,a.next),l=ki(l,l.next),Js(a,t,e,n,s,r,0),Js(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function i0(i,t,e,n){let s=[],r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=nh(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(h0(h));for(s.sort(s0),r=0;r<s.length;r++)e=r0(s[r],e);return e}function s0(i,t){return i.x-t.x}function r0(i,t){let e=a0(i,t);if(!e)return t;let n=sh(e,i);return ki(n,n.next),ki(e,e.next)}function a0(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&hs(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Ks(e,i)&&(d<c||d===c&&(e.x>s.x||e.x===s.x&&o0(s,e)))&&(s=e,c=d)),e=e.next;while(e!==o);return s}function o0(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function c0(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l0(s)}function l0(i){let t,e,n,s,r,a,o,l,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function h0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function u0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!d0(i,t)&&(Ks(i,t)&&Ks(t,i)&&f0(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||ca(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ca(i,t){return i.x===t.x&&i.y===t.y}function ih(i,t,e,n){let s=Tr(Qe(i,t,e)),r=Tr(Qe(i,t,n)),a=Tr(Qe(e,n,i)),o=Tr(Qe(e,n,t));return!!(s!==r&&a!==o||s===0&&Er(i,e,t)||r===0&&Er(i,n,t)||a===0&&Er(e,i,n)||o===0&&Er(e,t,n))}function Er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tr(i){return i>0?1:i<0?-1:0}function d0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ks(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function f0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sh(i,t){let e=new ec(i.i,i.x,i.y),n=new ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Al(i,t,e,n){let s=new ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function p0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ws=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cl(t),Rl(n,t);let a=t.length;e.forEach(Cl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Rl(n,e[l]);let o=Qm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zn=class i extends pn{constructor(t=new kn([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:m0,E,b=!1,W,F,O,z;f&&(E=f.getSpacedPoints(c),b=!0,p=!1,W=f.computeFrenetFrames(c,!1),F=new B,O=new B,z=new B),p||(_=0,u=0,m=0,x=0);let S=o.extractPoints(h),v=S.shape,D=S.holes;if(!Ws.isClockWise(v)){v=v.reverse();for(let ht=0,_t=D.length;ht<_t;ht++){let U=D[ht];Ws.isClockWise(U)&&(D[ht]=U.reverse())}}let q=Ws.triangulateShape(v,D),tt=v;for(let ht=0,_t=D.length;ht<_t;ht++){let U=D[ht];v=v.concat(U)}function ot(ht,_t,U){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(_t,U)}let K=v.length,at=q.length;function Q(ht,_t,U){let te,mt,Vt,yt=ht.x-_t.x,oe=ht.y-_t.y,Bt=U.x-ht.x,A=U.y-ht.y,M=yt*yt+oe*oe,Y=yt*A-oe*Bt;if(Math.abs(Y)>Number.EPSILON){let ct=Math.sqrt(M),ft=Math.sqrt(Bt*Bt+A*A),rt=_t.x-oe/ct,Kt=_t.y+yt/ct,Pt=U.x-A/ft,Ht=U.y+Bt/ft,Re=((Pt-rt)*A-(Ht-Kt)*Bt)/(yt*A-oe*Bt);te=rt+yt*Re-ht.x,mt=Kt+oe*Re-ht.y;let vt=te*te+mt*mt;if(vt<=2)return new Tt(te,mt);Vt=Math.sqrt(vt/2)}else{let ct=!1;yt>Number.EPSILON?Bt>Number.EPSILON&&(ct=!0):yt<-Number.EPSILON?Bt<-Number.EPSILON&&(ct=!0):Math.sign(oe)===Math.sign(A)&&(ct=!0),ct?(te=-oe,mt=yt,Vt=Math.sqrt(M)):(te=yt,mt=oe,Vt=Math.sqrt(M/2))}return new Tt(te/Vt,mt/Vt)}let nt=[];for(let ht=0,_t=tt.length,U=_t-1,te=ht+1;ht<_t;ht++,U++,te++)U===_t&&(U=0),te===_t&&(te=0),nt[ht]=Q(tt[ht],tt[U],tt[te]);let Rt=[],Xt,Me=nt.concat();for(let ht=0,_t=D.length;ht<_t;ht++){let U=D[ht];Xt=[];for(let te=0,mt=U.length,Vt=mt-1,yt=te+1;te<mt;te++,Vt++,yt++)Vt===mt&&(Vt=0),yt===mt&&(yt=0),Xt[te]=Q(U[te],U[Vt],U[yt]);Rt.push(Xt),Me=Me.concat(Xt)}for(let ht=0;ht<_;ht++){let _t=ht/_,U=u*Math.cos(_t*Math.PI/2),te=m*Math.sin(_t*Math.PI/2)+x;for(let mt=0,Vt=tt.length;mt<Vt;mt++){let yt=ot(tt[mt],nt[mt],te);wt(yt.x,yt.y,-U)}for(let mt=0,Vt=D.length;mt<Vt;mt++){let yt=D[mt];Xt=Rt[mt];for(let oe=0,Bt=yt.length;oe<Bt;oe++){let A=ot(yt[oe],Xt[oe],te);wt(A.x,A.y,-U)}}}let Se=m+x;for(let ht=0;ht<K;ht++){let _t=p?ot(v[ht],Me[ht],Se):v[ht];b?(O.copy(W.normals[0]).multiplyScalar(_t.x),F.copy(W.binormals[0]).multiplyScalar(_t.y),z.copy(E[0]).add(O).add(F),wt(z.x,z.y,z.z)):wt(_t.x,_t.y,0)}for(let ht=1;ht<=c;ht++)for(let _t=0;_t<K;_t++){let U=p?ot(v[_t],Me[_t],Se):v[_t];b?(O.copy(W.normals[ht]).multiplyScalar(U.x),F.copy(W.binormals[ht]).multiplyScalar(U.y),z.copy(E[ht]).add(O).add(F),wt(z.x,z.y,z.z)):wt(U.x,U.y,d/c*ht)}for(let ht=_-1;ht>=0;ht--){let _t=ht/_,U=u*Math.cos(_t*Math.PI/2),te=m*Math.sin(_t*Math.PI/2)+x;for(let mt=0,Vt=tt.length;mt<Vt;mt++){let yt=ot(tt[mt],nt[mt],te);wt(yt.x,yt.y,d+U)}for(let mt=0,Vt=D.length;mt<Vt;mt++){let yt=D[mt];Xt=Rt[mt];for(let oe=0,Bt=yt.length;oe<Bt;oe++){let A=ot(yt[oe],Xt[oe],te);b?wt(A.x,A.y+E[c-1].y,E[c-1].x+U):wt(A.x,A.y,d+U)}}}lt(),St();function lt(){let ht=s.length/3;if(p){let _t=0,U=K*_t;for(let te=0;te<at;te++){let mt=q[te];Nt(mt[2]+U,mt[1]+U,mt[0]+U)}_t=c+_*2,U=K*_t;for(let te=0;te<at;te++){let mt=q[te];Nt(mt[0]+U,mt[1]+U,mt[2]+U)}}else{for(let _t=0;_t<at;_t++){let U=q[_t];Nt(U[2],U[1],U[0])}for(let _t=0;_t<at;_t++){let U=q[_t];Nt(U[0]+K*c,U[1]+K*c,U[2]+K*c)}}n.addGroup(ht,s.length/3-ht,0)}function St(){let ht=s.length/3,_t=0;Zt(tt,_t),_t+=tt.length;for(let U=0,te=D.length;U<te;U++){let mt=D[U];Zt(mt,_t),_t+=mt.length}n.addGroup(ht,s.length/3-ht,1)}function Zt(ht,_t){let U=ht.length;for(;--U>=0;){let te=U,mt=U-1;mt<0&&(mt=ht.length-1);for(let Vt=0,yt=c+_*2;Vt<yt;Vt++){let oe=K*Vt,Bt=K*(Vt+1),A=_t+te+oe,M=_t+mt+oe,Y=_t+mt+Bt,ct=_t+te+Bt;ge(A,M,Y,ct)}}}function wt(ht,_t,U){l.push(ht),l.push(_t),l.push(U)}function Nt(ht,_t,U){le(ht),le(_t),le(U);let te=s.length/3,mt=P.generateTopUV(n,s,te-3,te-2,te-1);Pe(mt[0]),Pe(mt[1]),Pe(mt[2])}function ge(ht,_t,U,te){le(ht),le(_t),le(te),le(_t),le(U),le(te);let mt=s.length/3,Vt=P.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);Pe(Vt[0]),Pe(Vt[1]),Pe(Vt[3]),Pe(Vt[1]),Pe(Vt[2]),Pe(Vt[3])}function le(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function Pe(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return g0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jr[s.type]().fromJSON(s)),new i(n,t.options)}},m0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],_=t[r*3+1],f=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new Tt(a,1-l),new Tt(h,1-d),new Tt(p,1-m),new Tt(x,1-f)]:[new Tt(o,1-l),new Tt(c,1-d),new Tt(u,1-m),new Tt(_,1-f)]}};function g0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var js=class i extends pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new B,p=new B,u=[],m=[],x=[],_=[];for(let f=0;f<=n;f++){let P=[],E=f/n,b=0;f===0&&a===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let W=0;W<=e;W++){let F=W/e;d.x=-t*Math.cos(s+F*r)*Math.sin(a+E*o),d.y=t*Math.cos(a+E*o),d.z=t*Math.sin(s+F*r)*Math.sin(a+E*o),m.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),_.push(F+b,1-E),P.push(h++)}c.push(P)}for(let f=0;f<n;f++)for(let P=0;P<e;P++){let E=c[f][P+1],b=c[f][P],W=c[f+1][P],F=c[f+1][P+1];(f!==0||a>0)&&u.push(E,b,F),(f!==n-1||l<Math.PI)&&u.push(b,W,F)}this.setIndex(u),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends pn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new B,d=new B,p=new B;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let x=m/s*r,_=u/n*Math.PI*2;d.x=(t+e*Math.cos(_))*Math.cos(x),d.y=(t+e*Math.cos(_))*Math.sin(x),d.z=e*Math.sin(_),o.push(d.x,d.y,d.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),p.subVectors(d,c).normalize(),l.push(p.x,p.y,p.z),h.push(m/s),h.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,_=(s+1)*(u-1)+m-1,f=(s+1)*(u-1)+m,P=(s+1)*u+m;a.push(x,_,P),a.push(_,f,P)}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ea=class i extends pn{constructor(t=new Kr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,h=new Tt,c=new B,d=[],p=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(u,2));function x(){for(let E=0;E<e;E++)_(E);_(r===!1?e:0),P(),f()}function _(E){c=t.getPointAt(E/e,c);let b=a.normals[E],W=a.binormals[E];for(let F=0;F<=s;F++){let O=F/s*Math.PI*2,z=Math.sin(O),S=-Math.cos(O);l.x=S*b.x+z*W.x,l.y=S*b.y+z*W.y,l.z=S*b.z+z*W.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let E=1;E<=e;E++)for(let b=1;b<=s;b++){let W=(s+1)*(E-1)+(b-1),F=(s+1)*E+(b-1),O=(s+1)*E+b,z=(s+1)*(E-1)+b;m.push(W,F,z),m.push(F,O,z)}}function P(){for(let E=0;E<=e;E++)for(let b=0;b<=s;b++)h.x=E/e,h.y=b/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sn=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bs=class extends sn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ar(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-n;break;case Lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,l=2*n-e;break;case Lc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,_=x*m,f=-p*_+2*p*x-p*m,P=(1+p)*_+(-1.5-2*p)*x+(-.5+p)*m+1,E=(-1-u)*_+(1.5+u)*x+.5*m,b=u*_-u*x;for(let W=0;W!==o;++W)r[W]=f*a[c+W]+P*a[h+W]+E*a[l+W]+b*a[d+W];return r}},ic=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),d=1-c;for(let p=0;p!==o;++p)r[p]=a[h+p]*d+a[l+p]*c;return r}},sc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*n,p=d-n,u=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[p+m]||x!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Po;var Vi=class extends Vn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Dr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Vn{};rc.prototype.ValueTypeName="color";var ac=class extends Vn{};ac.prototype.ValueTypeName="number";var oc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Mi.slerpFlat(r,0,a,h-o,a,h,l);return r}},na=class extends Vn{InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Vn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Dr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Vn{};cc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=h.length;d<p;d+=2){let u=h[d],m=h[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return m}return null}}},x0=new lc,hc=class{constructor(t){this.manager=t!==void 0?t:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},er=class extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ga=new qe,Il=new B,Pl=new B,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Il.setFromMatrixPosition(t.matrixWorld),e.position.copy(Il),Pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pl),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ll=new qe,Bs=new B,Wa=new B,uc=class extends ia{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bs),Wa.copy(n.position),Wa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wa),n.updateMatrixWorld(),s.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Ll.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll)}},Gi=class extends tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},dc=class extends ia{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sa=class extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var wc="\\[\\]\\.:\\/",v0=new RegExp("["+wc+"]","g"),Ec="[^"+wc+"]",y0="[^"+wc.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",Ec),S0=/(WCOD+)?/.source.replace("WCOD",y0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),E0=new RegExp("^"+M0+S0+b0+w0+"$"),T0=["material","materials","bones","map"],fc=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=fc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var la=class extends zi{constructor(){super();let t=new wn;t.deleteAttribute("uv");let e=new sn({side:fn}),n=new sn,s=new Gi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new kt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new kt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new kt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new kt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new kt(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new kt(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let d=new kt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let p=new kt(t,Cs(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let u=new kt(t,Cs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let m=new kt(t,Cs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new kt(t,Cs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let _=new kt(t,Cs(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let f=new kt(t,Cs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Cs(i){let t=new Rn;return t.color.setScalar(i),t}var ve=(i,t,e)=>i+(t-i)*e,Hn=(i,t,e)=>Math.min(e,Math.max(t,i)),Le=(i,t,e)=>{let n=Hn((e-i)/(t-i),0,1);return n*n*(3-2*n)},_n=Math.hypot,rh=(i,t,e,n,s,r)=>{let a=_n(i/n,t/s,e/r),o=_n(i/n/n,t/s/s,e/r/r);return o<1e-6?-Math.min(n,s,r):a*(a-1)/o},ah=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},qi=(i,t=.12)=>{let e=i.map(n=>n[0]==="e"?{e:1,p:n.slice(1,7),k:n[7]??t}:{p:n.slice(1,9),k:n[9]??t});return(n,s,r)=>{let a=9;for(let o of e){let l=o.p,h;if(o.e)h=rh(n-l[0],s-l[1],r-l[2],l[3],l[4],l[5]);else{let c=l[4]-l[0],d=l[5]-l[1],p=l[6]-l[2],u=Hn(((n-l[0])*c+(s-l[1])*d+(r-l[2])*p)/(c*c+d*d+p*p),0,1);h=_n(n-l[0]-c*u,s-l[1]-d*u,r-l[2]-p*u)-ve(l[3],l[7],u)}a=a>8?h:ah(a,h,o.k)}return a}};function Rs(i,t,e){let n=[0,1,2].map(a=>Math.ceil((t[a+3]-t[a])/e)+1),s=new Float32Array(n[0]*n[1]*n[2]),r=0;for(let a=0;a<n[2];a++)for(let o=0;o<n[1];o++)for(let l=0;l<n[0];l++)s[r++]=i(t[0]+l*e,t[1]+o*e,t[2]+a*e);return{f:i,b:t,h:e,n,v:s}}function $n(i,t,e){let{f:n,b:s,h:r,n:a,v:o}=i,[l,h,c]=a,d=new Int32Array(o.length).fill(-1),p=[],u=[],m=(S,v,D)=>S+l*(v+h*D),x=[];for(let S=0;S<8;S++)x.push([S&1,S>>1&1,S>>2&1]);let _=[];for(let S=0;S<8;S++)for(let v of[1,2,4])S&v||_.push([S,S|v]);let f=new Float32Array(8);for(let S=0;S<c-1;S++)for(let v=0;v<h-1;v++)for(let D=0;D<l-1;D++){let $=0;for(let at=0;at<8;at++)f[at]=o[m(D+x[at][0],v+x[at][1],S+x[at][2])]-t,f[at]<0&&($|=1<<at);if(!$||$===255)continue;let q=0,tt=0,ot=0,K=0;for(let[at,Q]of _)if(f[at]<0!=f[Q]<0){let nt=f[at]/(f[at]-f[Q]);q+=ve(x[at][0],x[Q][0],nt),tt+=ve(x[at][1],x[Q][1],nt),ot+=ve(x[at][2],x[Q][2],nt),K++}d[m(D,v,S)]=p.length/3,p.push(s[0]+(D+q/K)*r,s[1]+(v+tt/K)*r,s[2]+(S+ot/K)*r)}let P=(S,v,D,$,q)=>{S<0||v<0||D<0||$<0||(q?u.push(S,D,v,S,$,D):u.push(S,v,D,S,D,$))};for(let S=1;S<c-1;S++)for(let v=1;v<h-1;v++)for(let D=1;D<l-1;D++){let $=o[m(D,v,S)]<t;$!==o[m(D+1,v,S)]<t&&P(d[m(D,v-1,S-1)],d[m(D,v,S-1)],d[m(D,v,S)],d[m(D,v-1,S)],!$),$!==o[m(D,v+1,S)]<t&&P(d[m(D-1,v,S-1)],d[m(D-1,v,S)],d[m(D,v,S)],d[m(D,v,S-1)],!$),$!==o[m(D,v,S+1)]<t&&P(d[m(D-1,v-1,S)],d[m(D,v-1,S)],d[m(D,v,S)],d[m(D-1,v,S)],!$)}let E=p.length/3,b=new Float32Array(E*3),W=new Float32Array(E),F=new Float32Array(E*3),O=r*.6;for(let S=0;S<E;S++){let v=p[S*3],D=p[S*3+1],$=p[S*3+2],q=n(v+O,D,$)-n(v-O,D,$),tt=n(v,D+O,$)-n(v,D-O,$),ot=n(v,D,$+O)-n(v,D,$-O),K=_n(q,tt,ot)||1;q/=K,tt/=K,ot/=K,b.set([q,tt,ot],S*3);let at=e(v,D,$,q,tt,ot);W[S]=at[0],F.set(at[1]||[1,1,1],S*3),at[2]&&(p[S*3]+=q*at[2],p[S*3+1]+=tt*at[2],p[S*3+2]+=ot*at[2])}let z=new pn;return z.setAttribute("position",new on(new Float32Array(p),3)),z.setAttribute("normal",new on(b,3)),z.setAttribute("aLen",new on(W,1)),z.setAttribute("color",new on(F,3)),z.setIndex(u),z}var A0=[1,.56,.55],C0=[.2,.03,.04],R0="float paw(vec2 q){float d=length((q-vec2(0.,-.30))/vec2(.50,.40))-1.;d=min(d,length((q-vec2(-.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(-.23,.50))/vec2(.20,.29))-1.);d=min(d,length((q-vec2(.23,.50))/vec2(.20,.29))-1.);return d;}";function F0(i,t={}){let e=new qr({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!!t.keep});e.outputColorSpace=vn,e.toneMapping=mc,e.toneMappingExposure=.92,e.shadowMap.enabled=!0,e.shadowMap.type=pc;let n=new zi,s=new Ms(e);n.environment=s.fromScene(new la,.05).texture,n.environmentIntensity=.5,s.dispose();let r=new dn(26,1,.1,40),a=new Wi(16773604,2.3);a.position.set(-2.2,5.2,5),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=7,a.shadow.bias=-.001,a.shadow.normalBias=.04,Object.assign(a.shadow.camera,{left:-2,right:2,top:3,bottom:-1.4,near:1,far:12});let o=new Wi(16730698,1.7);o.position.set(3.4,2.2,-3.4);let l=new Wi(16765136,.8);l.position.set(-3.5,2.4,-3),n.add(a,o,l,new er(16777215,5913148,.55));let h=(g,y=.5,I={})=>new bs({color:g,roughness:y,...I}),c={red:h(11013138,.6),gloss:h(11799828,.3,{clearcoat:.6}),black:h(526346,.16,{clearcoat:1}),nose:h(854796,.34,{clearcoat:.6}),eye:h(787716,.3),iris:h(4858898,.25),tongue:h(14831708,.42,{clearcoat:.4}),pad:h(15765394,.6),white:h(16250354,.35,{clearcoat:.4}),glint:new Rn({color:16777215}),line:new sn({color:2757906,roughness:.6}),gold:new sn({color:15906354,metalness:.85,roughness:.25}),steel:new sn({color:10133674,metalness:.8,roughness:.3}),mat:h(2895155,.85),leaf:h(4168228,.55),leaf2:h(6797619,.55),carrot:h(15624732,.5),fry:h(16037164,.5),bun:h(14255407,.42,{clearcoat:.3}),crisp:h(12148763,.5,{clearcoat:.35}),meat:h(5909014,.7),cheese:h(16762414,.4),tom:h(13181464,.4),wood:h(11035182,.6),box:h(14863270,.75),cream:h(16773350,.45),cake:h(10820898,.6),tea:h(13208149,.25,{clearcoat:.6}),pearl:h(2298380,.25),clear:h(16777215,.1,{transparent:!0,opacity:.25,depthWrite:!1}),spark:new Rn({color:16766474}),heart:new sn({color:12584976,emissive:10487308,emissiveIntensity:.35,roughness:.35}),dash:new Rn({color:16756768}),speed:new Rn({color:15263982})},d=new js(1,28,20),p=new Set([d]),u=(g,y,I,C,T,N,L,R,V)=>{let J=new kt(d,g);return J.position.set(y,I,C),J.scale.set(T,N,L),V&&J.rotation.set(...V),J.castShadow=!0,J.receiveShadow=!g.isMeshBasicMaterial,R.add(J),J},m=(g,y,I,C,T,N,L,R,V,J=32)=>{let Z=new kt(new ai(T,N,L,J),g);return Z.position.set(y,I,C),V&&Z.rotation.set(...V),Z.castShadow=Z.receiveShadow=!0,R.add(Z),Z},x=(g,y,I,C,T,N,L,R,V)=>{let J=new kt(new wn(T,N,L),g);return J.position.set(y,I,C),V&&J.rotation.set(...V),J.castShadow=J.receiveShadow=!0,R.add(J),J},_=(g,y,I,C)=>{let T=new kt(new ea(new Ss(y.map(N=>new B(...N))),20,I,10),g);return T.castShadow=!0,C.add(T),T},f=(g,y,I,C,T,N,L)=>{let R=new At;for(let[V,J,Z,ut]of[[0,-.3,.5,.4],[-.6,.1,.19,.27],[.6,.1,.19,.27],[-.23,.5,.2,.29],[.23,.5,.2,.29]])u(g,V*T,J*T,0,Z*T,ut*T,.05*T,R);return R.position.set(y,I,C),L&&R.rotation.set(...L),N.add(R),R},P="attribute float aLen;attribute float aShell;varying float vH;varying vec3 vB;varying float vL;uniform vec3 uComb;uniform float uT;",E="float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}",b={value:0},W=(g,y,I)=>{let C=new sn({color:16775925,roughness:.86,vertexColors:!0}),T={value:new B(...y)};return C.onBeforeCompile=N=>{N.uniforms.uComb=T,N.uniforms.uT=b,N.vertexShader=(g?P:P.replace("attribute float aShell;",""))+E+`
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vB=position;vL=aLen;${g?"vH=aShell;float cl=.62+.55*ns(position*9.);vec3 cb=uComb+.35*(vec3(ns(position*6.+3.),ns(position*6.+9.),ns(position*6.+15.))-.5)*2.;transformed+=(normal*vH+cb*vH*vH+vec3(.05,0.,.02)*sin(uT*1.6+position.y*4.)*vH*vH)*aLen*cl;":"vH=0.;transformed-=normal*.004;"}`),N.fragmentShader="varying float vH;varying vec3 vB;varying float vL;"+E+`
`+N.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float fl=smoothstep(.0,.07,vL);${g?`vec3 q=vB*${I.toFixed(1)};vec3 c=floor(q);float r=hs(c),r2=hs(c+7.3);vec3 o=vec3(.32)+.36*vec3(r,r2,hs(c+3.1));float d=length(fract(q)-o),tip=.45+.55*r2;float rad=.74*(1.-pow(vH/tip,2.2));if(vH>tip||d>rad)discard;`:""}
        vec3 root=mix(vec3(1.),vec3(.97,.87,.84),fl);diffuseColor.rgb*=mix(root,vec3(1.04),pow(vH,.5));`)},C.customProgramCacheKey=()=>"fur"+(g?1:0)+I,C},F={n:16},O=[];function z(g,y,I,C,T=30){let N=new At,L=new kt(g,W(0,I,T));if(L.castShadow=L.receiveShadow=!0,N.add(L),y){let R=new sa,V=g.attributes.aLen.array,J=g.index.array,Z=[];for(let gt of["position","normal","aLen","color"])R.setAttribute(gt,g.attributes[gt]);for(let gt=0;gt<J.length;gt+=3)V[J[gt]]+V[J[gt+1]]+V[J[gt+2]]>.02&&Z.push(J[gt],J[gt+1],J[gt+2]);R.setIndex(Z);let ut=new Yr(new Float32Array(y),1);R.setAttribute("aShell",ut);let pt=new kt(R,W(1,I,T));pt.receiveShadow=!0,pt.frustumCulled=!1,N.add(pt);let It={n:y,lod(gt){let Ot=Math.max(4,Math.round(y*gt));for(let re=0;re<Ot;re++)ut.array[re]=(re+1)/Ot;ut.needsUpdate=!0,R.instanceCount=Ot}};It.lod(F.k||1),O.push(It)}return C.add(N),N}let S=(g,y,I,C,T,N)=>{let L=new bs({color:16777215,roughness:.7,sheen:.2,sheenRoughness:.5,sheenColor:new Ae(5592412),side:yn});L.onBeforeCompile=V=>{V.vertexShader=`attribute float aLen;varying float vE;varying vec3 vB;varying vec3 vO;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aLen;vB=position;vO=normal;`);let J=Z=>{let ut=new Ae(Z);return`vec3(${ut.r.toFixed(4)},${ut.g.toFixed(4)},${ut.b.toFixed(4)})`};V.fragmentShader=`varying float vE;varying vec3 vB;varying vec3 vO;${R0}
`+V.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vE<0.)discard;vec3 bc=${J(y)};${T.map(({c:Z,r:ut,u:pt,s:It})=>`{vec3 w=vB-vec3(${Z.map(gt=>gt.toFixed(3))});vec3 R=vec3(${ut.map(gt=>gt.toFixed(3))}),U=vec3(${pt.map(gt=>gt.toFixed(3))});float d=paw(vec2(dot(w,R),dot(w,U))/${It.toFixed(3)});if(dot(vO,cross(R,U))>.1)bc=mix(vec3(.9),bc,smoothstep(-.06,.06,d));}`).join("")}diffuseColor.rgb=mix(${J(I)},bc,smoothstep(${(C-.006).toFixed(4)},${(C+.006).toFixed(4)},vE));`)},L.customProgramCacheKey=()=>"cl"+y+I+C+JSON.stringify(T);let R=new kt(g,L);return R.castShadow=R.receiveShadow=!0,N.add(R),R},v=(g,y)=>.268+.1*y-.06*Math.abs(g);function D(g,y,I,C,T){let N=1+.16*y,L=qi([["e",0,.05,-.02,.46,.43,.43],["e",.17,-.13,.03,.34*N,.31,.33,.2],["e",-.17,-.13,.03,.34*N,.31,.33,.2],["e",0,-.4,-.02,.36*T,.32*T,.34*T,.25],["e",0,-.055,.37,.175,.125,.19,.12],["e",.075,-.095,.505,.1,.08,.09,.05],["e",-.075,-.095,.505,.1,.08,.09,.05],["e",0,-.285,.39,.125,.055,.15,.07]],.15),R=qi([["c",.275,.34,-.06,.17,.34,.545,-.07,.07],["c",-.275,.34,-.06,.17,-.34,.545,-.07,.07]],.01),V=(ne,Et,ie)=>R(ne,Et,ie<-.07?ie:-.07+(ie+.07)*1.5),J=(ne,Et,ie)=>{let X=Et-Math.abs(ne)*.42+.005;return rh(ne,X+.205,ie-.5,.165,.082,.19)},ut=Rs((ne,Et,ie)=>{let X=ah(L(ne,Et,ie),V(ne,Et,ie),.07),xt=-J(ne,Et,ie),zt=Math.max(.03-Math.abs(X-xt),0)/.03;return Math.max(X,xt)+zt*zt*.0075},[-.84,-.84,-.62,.84,.8,.72],.034),pt=$n(ut,0,(ne,Et,ie,X,xt,zt)=>{let De=Math.abs(ne),Wt=J(ne,Et,ie),Xe=V(ne,Et,ie)<.02&&Et>.36;if(Wt<.016&&ie>.28&&Wt>-.05)return[0,C0];if(Xe){let Ze=De-ve(.275,.355,(Et-.34)/.27),se=zt>.45&&Math.abs(Ze)<.1*(1-(Et-.34)/.32)&&Et>.36;return[se?.012:.06,se?A0:null]}let He=Le(.2,.44,ie)*Le(.42,.22,De)*Le(-.36,-.18,Et),Oe=Le(.36,.48,ie)*Le(-.42,-.3,Et),ke=ve(.165,.05,He);ke=ve(ke,.016,Oe),ke*=ve(1,.45,Le(.12,.32,Et)),Et<-.28&&(ke=ve(.165,.2,Le(-.28,-.6,Et))*(Oe>.5?.1:1)),Math.abs(Et-v(ne,ie))<.1&&(ke=0);let tn=Le(.3,.05,_n(De-.175,(Et-.06)*1.1,ie>.1?0:1));return[ke*ve(1,.55,tn)]}),It=z(pt,20,[0,-.62,-.1],g,28),gt=$n(ut,.012,(ne,Et,ie)=>{let xt=Math.abs(Et-v(ne,ie)),zt=.084-xt;return[V(ne,Et,ie)<0&&Et>.33?-.1:zt,null,.012+.04*Math.sqrt(Math.max(0,1-(xt/.084)**2))]});S(gt,10225164,9045258,.006,[],g),u(c.nose,0,.012,.6,.078,.055,.052,g,[-.2,0,0]),u(c.glint,-.022,.045,.64,.016,.007,.005,g),_(c.line,[[0,-.03,.598],[0,-.075,.6],[0,-.1,.59]],.006,g);let Ot=new At;Ot.position.set(0,-.225,.38),g.add(Ot),u(c.tongue,0,.006,.08,.082,.026,.13,Ot,[.12,0,0]),u(c.tongue,0,-.035,.18,.07,.07,.022,Ot,[-.25,0,0]);for(let ne of[1,-1]){let Et=new kt(new Si(.009,.024,8),c.white);Et.position.set(ne*.088,-.138,.565),Et.rotation.x=Math.PI,g.add(Et)}let re=[];for(let ne of[1,-1]){let Et=new At;if(Et.position.set(ne*.182,.078,.385),Et.rotation.set(-.12,ne*.38,0),I||Et.scale.setScalar(.84),g.add(Et),I){let ie=[];for(let X=0;X<=8;X++){let xt=X/8*2-1;ie.push([xt*.085,(I==="sleep"?-.03:.038)*(1-xt*xt),.045-.02*xt*xt])}_(c.line,ie,.0135,Et)}else C||(u(c.line,0,.004,0,.092,.104,.034,Et),u(c.eye,0,0,.008,.082,.094,.04,Et),u(c.iris,0,-.044,.014,.046,.034,.032,Et),u(c.glint,.022,.036,.042,.019,.021,.007,Et),u(c.glint,-.026,-.032,.043,.008,.009,.005,Et),re.push(Et));_(c.line,[[-.03,0,0],[0,.012,.006],[.03,.004,0]],.0055,g).position.set(ne*.17,.182+(I?-.01:0),.425)}return{eyes:re,jaw:Ot,hair:It,S:ut}}let $=(g,y,I)=>{let C=new At;g.add(C);for(let T of[1,-1]){let N=new kn,L=.125,R=.082;N.moveTo(-L,R*.8),N.quadraticCurveTo(-L,R,-L+.03,R),N.lineTo(L-.03,R),N.quadraticCurveTo(L,R,L,R*.7),N.quadraticCurveTo(L*.95,-R,L*.25,-R),N.lineTo(-L*.35,-R),N.quadraticCurveTo(-L*.95,-R*.9,-L,R*.8);let V=new kt(new Zn(N,{depth:.02,bevelSize:.01,bevelThickness:.01,bevelSegments:3,curveSegments:14}),y);V.position.set(T*.165,.085,.475),V.scale.x=T,T<0&&(V.material=y),V.rotation.set(-.05,T*.3,0),V.castShadow=!0,C.add(V),_(I,[[T*.275,.135,.46],[T*.42,.15,.25],[T*.5,.14,0]],.013,C),x(c.glint,T*.165-.035,.118,.516,.055,.01,.002,C,[0,T*.3,.5])}return _(I,[[-.06,.13,.512],[0,.145,.535],[.06,.13,.512]],.012,C),C},q=(g,y,I,C,T={})=>{let N=new At;N.position.set(...y),g.add(N);let L=[];for(let Et=0;Et<I.length-1;Et++)L.push(["c",...I[Et],...I[Et+1],.08]);let[R,V,J,Z,ut,pt]=C;L.push(["e",...C,.09]);let It=T.toe||[0,0,1],gt=T.side||[1,0,0];for(let Et of[-1,0,1])L.push(["e",R+It[0]*pt*.62+gt[0]*Et*Z*.52,V+It[1]*pt*.62-ut*(T.sit?-.1:.18)+gt[1]*Et*Z*.52,J+It[2]*pt*.62+gt[2]*Et*Z*.52,Z*.36,Z*.38,Z*.42,.025]);T.more&&L.push(...T.more);let Ot=qi(L,.08),re=[9,9,9,-9,-9,-9];for(let Et of L){let ie=(X,xt)=>{for(let zt=0;zt<3;zt++)re[zt]=Math.min(re[zt],X[zt]-xt-.08),re[zt+3]=Math.max(re[zt+3],X[zt]+xt+.08)};Et[0]==="e"?ie(Et.slice(1,4),Math.max(Et[4],Et[5],Et[6])):(ie(Et.slice(1,4),Et[4]),ie(Et.slice(5,8),Et[8]))}let ne=Rs(Ot,re,T.h||.03);return z($n(ne,0,(Et,ie,X)=>{let xt=_n(Et-R,ie-V,X-J);return[ve(.022,T.len||.06,Le(Z,Z+.35,xt))]}),8,[0,-.5,0],N,34),N},tt=(g,y,I,C,T,N)=>{let L=new At;L.position.set(y,I,C),L.rotation.set(...N),g.add(L),u(c.pad,0,-.05*T,0,.095*T,.075*T,.03*T,L);for(let[R,V]of[[-.1,.055],[-.036,.105],[.036,.105],[.1,.055]])u(c.pad,R*T,V*T,0,.03*T,.037*T,.022*T,L);return L},ot=(g,y,I,C)=>{let T=new At;T.position.set(...y),g.add(T);let N=qi([["c",0,0,0,.1,0,I*.8,-I*.55,I*.6],["e",0,I*1.05,-I*.35,I*.62,I*.66,I*.62]],.15),L=Rs(N,[-I,-.2,-I*1.5,I,I*1.95,I*.6],.05);return z($n(L,0,(R,V)=>[C*Le(-.05,I*.6,V)+.03]),18,[0,.05,-.15],T,24),T},K=new At,at=new At,Q=new At;n.add(K,Q),K.add(at);let nt=null,Rt={bow:0,medal:0,glasses:0,phones:0,cape:0,crown:0},Xt=[],Me={hi:[[.34,.46,.22],[.3,-.02,.14],[.1,-.52,.5],[-.12,-.3,.2]],flag:[[.3,.26,.34],[.26,-.14,.22],[.1,-.52,.5],[-.12,-.3,.2]],sit:[[-.16,-.6,.74],[.12,-.4,.34],[.16,-.6,.74],[-.12,-.4,.34]],lift:[[.1,-.02,.56],[.2,-.26,.26],[-.1,-.02,.56],[-.2,-.26,.26]],work:[[.26,-.1,.44],[.24,-.28,.22],[.1,-.52,.5],[-.12,-.3,.2]]},Se=Me[t.pose],lt={none:.2,cheer:.15,hungry:.22,full:.25,eat:.25,sleep:.22,doze:.25,ready:.2,gym:.22,hiit:.15,yoga:.25,bike:.95,row:1,ellip:.85,swim:.95,pilates:1,run:.75,walk:.6,hike:.6,stairs:1,golf:.2,dance:.1,muay:.55,other:.1},St=[.62,.68,.42,.72,.3,.22];function Zt(g){g.traverse(y=>{y.geometry&&!p.has(y.geometry)&&y.geometry.dispose(),y.material?.customProgramCacheKey&&/fur|cl/.test(y.material.customProgramCacheKey())&&y.material.dispose()}),g.clear()}function wt(g,y,I,C,T){Zt(at),Zt(Q);for(let X of[...K.children])X!==at&&(Zt(X),K.remove(X));if(O.length=0,Xt=[],C){ge(g,y,C,T),$t(C);return}let N=new At,L=new At,R=new At;at.add(N),K.add(L);let V={form:g,body:N,props:L,headG:R,limbs:[],fat:y};nt=V,N.add(R);let J=g>=4,Z=[],ut,pt,It=[],gt,Ot;if(J){let X=g===5,xt=X?1.2+.22*y:Se?.76:.9+.14*y,zt=.66*xt,De=X?.74+.03*y:.66,Wt=.6*xt;Z.push(["e",0,De-.02,0,zt,De,Wt],["e",0,1.22,0,.46*(X?1.34+.1*y:Se?.92:1.05),.42,.42*(X?1.2:1),.25]);let Xe=[0,X?2.04:1.94,.1];R.position.set(...Xe),V.head=D(R,X?1.5+.5*y:Se?.35:.8+.4*y,!Se,!1,X?1.16:1.05),R.scale.setScalar(X?1.08:1.02),R.rotation.set(-.08,.05,.05),ut=[-zt-.12,-.06,-Wt-.1,zt+.12,1.72,Wt+.14];let He=(X?.56:.42)+.04*y,Oe=1.28;gt=X?.86:.4,pt=(se,Yt,_e)=>{let xe=Math.abs(se),Jt=_n(Yt-Oe+.02,_e-.06)-.2,ue=_n(se*.9,Yt-1.84,_e-.16)-.44;return Math.min(Yt-gt-.1*(se/zt)**2+(X?.06*_e:0),xe>.25?Jt:1,ue)},Ot=()=>.06,It=[{c:[X?0:.22,X?1.13:.72,Wt],r:[1,0,0],u:[0,.97,X?-.24:.1],s:X?.125:.1},{c:[0,1.02,-Wt],r:[-1,0,0],u:[0,1,0],s:.12}];let ke=X?.165:.135,Ke=Wt*(X?.86:.8);for(let se of[1,-1]){let Yt=X?[se*.02,.1,Ke+.1]:se>0?[.04,.06,Ke+.02]:[.2,-.36,Ke+.08],_e=Se?Se[se>0?1:3]:[se*.2,X?-.22:-.28,Ke*.45];Se&&Yt.splice(0,3,...Se[se>0?0:2]);let xe=q(N,[se*He,Oe,.04],[[0,0,0,ke*1.25],[..._e,ke*1.05],[Yt[0],Yt[1]-.03,Yt[2]-.06,ke*.86]],[...Yt,ke*.98,ke*.92,ke*.95],{len:.06,toe:[se*-.25,.25,.9],sit:1});xe.userData={k:se,arm:1},V.limbs.push(xe);let Jt=new At;Jt.position.set(...Yt),xe.add(Jt),xe.userData.hand=Jt}for(let se of[1,-1]){let Yt=zt*.58,_e=se*(X?.22:.2),xe=Wt*.62+(X?.3:.34),Jt=q(N,[se*Yt,.26,Wt*.35],[[0,.02,0,X?.25:.215],[_e*.7,0,xe*.55,X?.2:.175],[_e,0,xe,.13]],[_e,.05,xe+.02,.175,.205,.115],{len:.05,toe:[0,.86,.3],sit:1});Jt.userData={k:se,foot:1},V.limbs.push(Jt),tt(Jt,_e,.045,xe+.125,1.25,[-.1,se*.12,0])}V.tail=ot(N,[0,.32,-Wt*.82],.42,.25),V.tail.rotation.x=-.5;let tn=V.limbs[0].userData.hand,Ze=V.limbs[1].userData.hand;if(Se){let se=t.pose;if(se==="hi"&&(tn.rotation.set(-.2,.1,-.25),tt(tn,0,0,.125,.85,[0,0,0])),se==="flag"){let Yt=new At;Yt.position.set(0,0,.09),Yt.rotation.z=-.1,tn.add(Yt),m(c.steel,0,.38,0,.022,.022,1.5,Yt),u(c.gold,0,1.15,0,.05,.05,.05,Yt);let _e=new kn;_e.moveTo(0,0),_e.quadraticCurveTo(.3,.1,.62,0),_e.lineTo(.52,-.22),_e.lineTo(.62,-.44),_e.quadraticCurveTo(.3,-.34,0,-.44);let xe=new kt(new Zn(_e,{depth:.02,bevelEnabled:!1}),c.gloss);xe.position.set(.02,1.1,-.01),xe.castShadow=!0,Yt.add(xe),f(c.white,.29,.9,.016,.12,Yt)}if(se==="sit"){let Yt=new At;Yt.position.set(0,.5,.92),L.add(Yt),x(c.steel,0,0,0,.8,.035,.46,Yt),x(c.steel,0,.25,.26,.8,.5,.03,Yt,[.22,0,0]),f(c.white,0,.25,.28,.1,Yt,[.22,0,0])}if(se==="lift"){let Yt=new At;Yt.position.set(0,1.28,.68),N.add(Yt),m(c.steel,0,0,0,.028,.028,2.5,Yt,[0,0,Math.PI/2]);for(let _e of[1,-1])m(c.gloss,_e*.92,0,0,.32,.32,.09,Yt,[0,0,Math.PI/2]),m(c.black,_e*1.02,0,0,.25,.25,.08,Yt,[0,0,Math.PI/2]),m(c.steel,_e*1.1,0,0,.06,.06,.06,Yt,[0,0,Math.PI/2])}if(se==="work"){let Yt=new At;Yt.position.set(.02,0,.09),tn.add(Yt),m(c.wood,0,-.05,0,.03,.03,1.55,Yt),m(c.wood,0,.74,0,.032,.032,.26,Yt,[0,0,Math.PI/2]);let _e=new kn;_e.moveTo(-.17,.16),_e.lineTo(.17,.16),_e.lineTo(.17,-.06),_e.quadraticCurveTo(.12,-.24,0,-.3),_e.quadraticCurveTo(-.12,-.24,-.17,-.06);let xe=new kt(new Zn(_e,{depth:.03,bevelSize:.01,bevelThickness:.01}),c.steel);xe.position.set(0,-.86,-.015),xe.castShadow=!0,Yt.add(xe);let Jt=new At;Jt.position.set(0,.27,-.03),Jt.rotation.x=-.04,R.add(Jt);let ue=new kt(new js(.53,40,20,0,Math.PI*2,0,Math.PI/2),c.cheese);ue.scale.set(1,.78,.98),ue.castShadow=!0,Jt.add(ue),m(c.cheese,0,.01,.05,.6,.6,.035,Jt);let fe=new kt(new ln(.5,.045,12,40,Math.PI),c.fry);fe.rotation.y=Math.PI/2,fe.scale.y=.8,Jt.add(fe)}}else if(X){let se=new At;se.position.set(-.02,.06,.1),se.rotation.set(.1,0,.3),Ze.add(se),m(c.cream,0,-.05,0,.03,.03,.26,se);for(let bt of[1,-1])u(c.cream,bt*.025,-.18,0,.036,.036,.036,se);u(c.crisp,0,.22,0,.15,.185,.135,se),u(c.crisp,.01,.08,0,.085,.12,.08,se);for(let bt=0;bt<16;bt++){let ae=bt*2.4,me=-.8+1.6*bt/15,cn=Math.sqrt(1-me*me);u(bt%3?c.crisp:c.bun,Math.cos(ae)*cn*.137,.22+me*.165,Math.sin(ae)*cn*.123,.038,.034,.034,se)}let Yt=new At;Yt.position.set(0,.1,.13),Yt.rotation.set(.25,0,-.06),Yt.scale.setScalar(1.1),tn.add(Yt),u(c.bun,0,.075,0,.165,.1,.165,Yt),m(c.leaf2,0,.05,0,.178,.172,.024,Yt,null,9),m(c.cheese,0,.025,0,.168,.168,.018,Yt,null,4),m(c.tom,0,.004,0,.158,.158,.02,Yt),m(c.meat,0,-.03,0,.165,.165,.045,Yt),m(c.bun,0,-.08,0,.16,.14,.055,Yt);for(let bt=0;bt<14;bt++){let ae=bt*2.4,me=.115*Math.sqrt(bt/14);u(c.cream,Math.cos(ae)*me,.075+.1*Math.sqrt(1-(me/.165)**2),Math.sin(ae)*me,.01,.005,.007,Yt)}let _e=new At;_e.position.set(-1.02,0,.78),_e.rotation.y=-.25,L.add(_e);let xe=m(c.gloss,0,.2,0,.215,.165,.4,_e);f(c.white,0,.2,.205,.095,_e,[.12,0,0]);let Jt=new kt(new ln(.213,.012,8,40),c.white);Jt.rotation.x=Math.PI/2,Jt.position.y=.4,_e.add(Jt);for(let bt=0;bt<19;bt++){let ae=bt*2.4,me=.165*Math.sqrt(bt/19);x(c.fry,Math.cos(ae)*me,.45+.07*(bt*7%5/5),Math.sin(ae)*me,.046,.32,.046,_e,[Math.sin(ae)*me*.9,ae,-Math.cos(ae)*me*.9])}let ue=new At;ue.position.set(-.4,0,1.28),ue.rotation.y=.08,L.add(ue),x(c.box,0,.035,0,.6,.07,.36,ue);let fe=new kt(new ai(.25,.25,.035,40),c.bun);fe.scale.z=.6,fe.position.y=.088,ue.add(fe);let $e=new kt(new ai(.215,.215,.02,40),c.cheese);$e.scale.z=.58,$e.position.y=.108,ue.add($e);for(let[bt,ae]of[[0,0],[.12,.03],[-.12,.02],[.05,-.07],[-.06,.075],[-.05,-.065]])u(c.tom,bt,.118,ae,.034,.008,.026,ue);let Qt=new At;Qt.position.set(.42,0,1.24),L.add(Qt),m(c.wood,0,.025,0,.24,.24,.045,Qt),m(c.cake,0,.125,0,.165,.165,.15,Qt),m(c.cream,0,.125,0,.169,.169,.028,Qt);for(let bt=0;bt<9;bt++){let ae=bt/9*Math.PI*2;u(c.cream,Math.cos(ae)*.13,.205,Math.sin(ae)*.13,.042,.034,.042,Qt)}u(c.cream,0,.215,0,.09,.05,.09,Qt);let Ee=new kt(new Si(.052,.1,16),c.gloss);Ee.position.y=.28,Ee.rotation.x=Math.PI,Qt.add(Ee),u(c.leaf,0,.335,0,.035,.01,.035,Qt);let Be=new At;Be.position.set(1.04,0,.8),L.add(Be),m(c.tea,0,.22,0,.165,.125,.4,Be),m(c.clear,0,.26,0,.185,.132,.5,Be).castShadow=!1;for(let bt=0;bt<16;bt++){let ae=bt*2.4;u(c.pearl,Math.cos(ae)*(.128+.0015*bt),.05+.012*bt,Math.sin(ae)*(.128+.0015*bt),.028,.028,.028,Be)}let st=new kt(new ln(.185,.014,8,40),c.white);st.rotation.x=Math.PI/2,st.position.y=.51,Be.add(st),m(c.cream,0,.44,0,.172,.166,.06,Be),m(c.gloss,.05,.52,0,.02,.02,.46,Be,[0,0,-.16])}else{let se=new At;se.rotation.set(.1,0,.38),se.position.set(0,.02,.1),tn.add(se),m(c.steel,0,.1,0,.013,.016,.44,se),x(c.steel,0,.34,0,.085,.035,.014,se);for(let xe=0;xe<4;xe++)x(c.steel,-.033+xe*.022,.395,0,.01,.09,.012,se);m(c.leaf2,0,.44,0,.028,.035,.12,se);for(let[xe,Jt,ue,fe]of[[0,.54,0,.075],[.07,.5,.01,.06],[-.07,.5,0,.06],[0,.5,.06,.06],[.03,.56,-.03,.05]])u(c.leaf,xe,Jt,ue,fe,fe*.85,fe,se);let Yt=new At;Yt.position.set(.18,.07,.2),Ze.add(Yt),V.bowl=Yt;let _e=new kt(new $s([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(xe=>new Tt(...xe)),48),c.white.clone());_e.material.side=yn,_e.castShadow=_e.receiveShadow=!0,Yt.add(_e);for(let xe=0;xe<22;xe++){let Jt=xe*2.4,ue=.235*Math.sqrt(xe/22);u([c.leaf,c.leaf2,c.carrot,c.leaf,c.tom,c.leaf2,c.carrot][xe%7],Math.cos(Jt)*ue,.115+.05*(1-xe/22),Math.sin(Jt)*ue,.06,.038,.05,Yt,[Jt,Jt*2,0])}}V.neck=[0,1.44,.46+(X?.12:0)],V.back=1}else{let X=g===2,xt=g===3,zt=[.86,.98,1.14,1.06][g]+[.08,.07,.05,.1][g]*y,De=[.92,.94,.96,.56][g],Wt=[.082,.102,.145,.125][g],Xe=[.2,.225,.37,.29][g],He=[.05,.07,.2,.06][g],Oe=De+He,ke=De-He*.4,Ke=.36,tn=xt?-.62:-.5;if(Z.push(["e",0,Oe,Ke-.05,.32*zt*(X?1.22:1),.36*zt*(X?1.1:1),.36],["e",0,(Oe+ke)/2-.02*y,-.1,.285*zt,(.28+.05*y)*zt,.48,.2],["e",0,ke,tn+.02,.28*zt,.29*zt,.32,.2]),X)for(let Jt of[1,-1]){Z.push(["e",Jt*.145,Oe+.02,Ke+.27,.155,.125,.09,.05]);for(let[ue,fe,$e]of[[-.175,.245,.07],[-.285,.185,.066],[-.385,.11,.06]])Z.push(["e",Jt*.072,Oe+ue,Ke+fe,$e,.052,.055,.022])}let Ze=[0,[1.78,1.82,1.98,1.34][g],[.6,.64,.5,.66][g]];Z.push(["c",0,Oe+.12,Ke+.02,.27*zt,0,Ze[1]-.42,Ze[2]-.12,.27*zt,.2]),R.position.set(...Ze),V.head=D(R,g===3?.35+.3*y:g*.18+.1*y,!1,X,g===0?.92:X?.86:1),R.scale.setScalar([1,1.05,1.08,1.05][g]),X&&(V.shades=$(R,c.black,c.black)),ut=[-.7,De-.56,-1.08,.7,Ze[1]-.22,.92],gt=xt?-.46:-.4;let se=Oe-.1;pt=(Jt,ue,fe)=>{let $e=Math.abs(Jt),Qt=_n(ue-se+.02,(fe-Ke)*1.08)-(X?.17:.165+.03*zt),Ee=_n(Jt,(ue-(Oe+.42))*.92,(fe-(Ke+.22))*.95)-(X?.36:.4),Be=fe>Ke&&!X?_n($e,(ue-Oe-.1)*.72)-.15:1,st=Math.min(fe-gt+.12*(ue-De),$e>.1?Qt:1,Ee,Be);return X&&fe>.05&&(st=Math.min(st,$e-.215-.12*Le(Oe-.1,Oe+.3,ue))),Math.min(st,Ze[1]-.42-ue+(fe<.2?.1:0))};let Yt=(Jt,ue,fe)=>{if(!X||fe<.15)return null;let $e=Math.abs(Jt);if($e>.3||ue>Oe+.16)return null;let Qt=Math.exp(-(($e/.02)**2))*Le(Oe+.14,Oe+.02,ue);for(let Ee of[-.115,-.232,-.337,-.44])Qt=Math.max(Qt,Math.exp(-(((ue-Oe-Ee-.25*$e*(Ee>-.2?1:.2))/.02)**2))*Le(.19,.12,$e));return Qt*=.42,[1-Qt*.7,1-Qt,1-Qt]};V.ab=Yt,Ot=(Jt,ue,fe)=>X&&fe>Ke+.02&&Math.abs(Jt)<.28&&ue<Oe+.08?.012:fe<gt?.075:.06,It=X?[]:[{c:[.1,Oe-.26,Ke+.3],r:[1,0,0],u:[0,.88,.47],s:.066}],It.push({c:[0,De+.3,-.2],r:[-1,0,0],u:[0,0,1],s:.085});let _e=[0,0,0,Wt*1.55],xe=xt?se:se-.02;for(let Jt of[1,-1]){let ue=Jt*Xe,fe=g===1,$e=xt?Jt*.1:X?Jt*.05:0,Qt=[[0,0,0,Wt*1.5],[$e*.5,-xe*.48,xt?-.03:-.04,Wt*(X?1.28:1.06)],[$e,-xe+.15,0,Wt*.98]],Ee=q(N,[ue,xe,Ke-.02],Qt,[$e,-xe+.092,.045,Wt*1.32,.088,Wt*1.55],{len:X?.03:.035,more:X?[["e",Jt*.05,-.16,-.01,.17,.17,.16,.1]]:null});Ee.userData={k:Jt,front:1,ph:fe?Jt>0?0:Math.PI:0},V.limbs.push(Ee)}for(let Jt of[1,-1]){let ue=Jt*Xe*.98,fe=xt?[[0,0,0,Wt*1.65],[Jt*.04,-.14,-.28,Wt*1.2],[Jt*.05,-ke+.17,-.56,Wt*.9]]:[[0,0,.02,Wt*1.9],[0,-ke*.44,.06,Wt*1.35],[0,-ke*.62,-.13,Wt*.92],[0,-ke+.15,-.1,Wt*.88]],$e=xt?-.55:-.06,Qt=q(N,[ue,ke-.04,tn],fe,[xt?Jt*.05:0,-ke+.13,$e,Wt*1.25,.085,Wt*1.5],{len:.045});Qt.userData={k:Jt,ph:g===1&&Jt>0?Math.PI:0},V.limbs.push(Qt)}if(V.tail=ot(N,[0,ke+.22*zt,tn-.22],xt?.4:.44+.03*g,xt?.24:.27),xt){let Jt=x(c.mat,0,.022,-.12,1.28,.045,2.25,L);Jt.castShadow=!1,N.position.y=.045;let ue=new At;ue.position.set(.6,.245,.78),ue.rotation.set(0,-.35,0),L.add(ue);for(let fe of[1,-1])m(c.gloss,0,0,fe*.15,.2,.2,.11,ue,[Math.PI/2,0,0],8),m(c.gloss,0,0,fe*.21,.15,.18,.03,ue,[fe*Math.PI/2,0,0],8),f(c.white,0,-.005,fe*.228,.095,ue,[0,fe<0?Math.PI:0,0]);m(c.steel,0,0,0,.05,.05,.24,ue,[Math.PI/2,0,0])}V.neck=[0,Oe+.16,Ke+.4],V.back=De}let re=Rs(qi(Z,.16),ut,.04);V.S=re,V.box=ut,z($n(re,0,(X,xt,zt)=>[pt(X,xt,zt)>-.03?0:Ot(X,xt,zt),V.ab?.(X,xt,zt)]),9,[0,-.45,-.25],N,32),S($n(re,.016,(X,xt,zt)=>{let De=pt(X,xt,zt);return[De,null,.014*Le(.055,.03,De)]}),789519,11012110,.04,It,N),V.vest=pt;let ne=(X,xt,zt)=>{let De=new kn;for(let Xe=0;Xe<8;Xe++){let He=Xe*Math.PI/4,Oe=Xe%2?.3:1;De[Xe?"quadraticCurveTo":"moveTo"](...Xe?[Math.sin(He-Math.PI/8)*.3,Math.cos(He-Math.PI/8)*.3,Math.sin(He)*Oe,Math.cos(He)*Oe]:[0,1])}De.quadraticCurveTo(-.115,.277,0,1);let Wt=new kt(new Zn(De,{depth:.1,bevelEnabled:!1}),c.spark);Wt.position.set(X,xt,.2),Wt.scale.setScalar(zt),Wt.userData.s=zt,Q.add(Wt)},Et=(X,xt,zt)=>{let De=new kn;De.moveTo(0,-.9),De.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45),De.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);let Wt=new kt(new Zn(De,{depth:.25,bevelSize:.12,bevelThickness:.12,bevelSegments:4,curveSegments:16}),c.heart);Wt.position.set(X,xt,.2),Wt.scale.setScalar(zt),Wt.rotation.z=-.2,Wt.userData.s=zt,Q.add(Wt)},ie=(X,xt,zt,De,Wt)=>{let Xe=new kt(new wn(Wt,.035,.02),X);Xe.position.set(xt,zt,.2),Xe.rotation.z=De,Xe.userData.s=1,Q.add(Xe)};if(Se||g===2&&(ne(1.22,1.84,.18),ne(1.44,1.56,.11)),!Se&&g===5&&(Et(1.3,1.9,.125),Et(1.5,1.64,.08)),g===0&&(ie(c.dash,1.14,1.96,1.2,.16),ie(c.dash,1.29,1.82,.62,.17),ie(c.dash,1.32,1.64,.05,.14)),!Se&&g===4&&(ie(c.dash,1.12,1.98,1.2,.16),ie(c.dash,1.27,1.84,.62,.17),ie(c.dash,1.3,1.66,.05,.14)),g===1)for(let[X,xt,zt]of[[-1.22,.95,.26],[-1.34,.8,.32],[-1.2,.64,.22]])ie(c.speed,X,xt,-.08,zt);ft()}let Nt=(g=0,y=0,I=0)=>new B(g,y,I);function ge(g,y,I,C){I==="full"&&(C*=2.2);let T=new At,N=new At,L=new At,R=new At;R.rotation.order="YXZ",at.add(R),R.add(T),K.add(N),T.add(L);let V=I==="sleep"||I==="doze"||I==="full",J=g===2,Z=g===5,ut=y-.5,pt=[.295,.325,.43,.37,.44,.56][g]+.03*ut,It=[.265,.3,.345,.365,.55,.78][g]+[.03,.03,.02,.05,.1,.14][g]*ut+.05*C,gt=[.235,.265,.3,.33,.5,.7][g]+[.03,.03,.02,.05,.1,.14][g]*ut+.07*C,Ot=[.072,.084,.125,.098,.12,.15][g],re=[.092,.108,.145,.125,.155,.195][g],ne=.33,Et=.31,ie=.3+.04*(g>=4),X=.28+.04*(g>=4),xt={form:g,fat:y,act:I,full:C,body:T,props:N,headG:L,rig:R,limbs:[],sw:pt+.02,hw:Math.max(.15,It*.48),bw:It,bd:gt,A:ne,B:Et,la:ie,lb:X,up:1,sy:.8,cape:[-.16,.98]};nt=xt;let zt=[["e",0,.03,0,Math.max(.24,It*.86),.24,Math.max(.22,gt*.84)],["e",0,.3,gt*.1,It,.36,gt,.2],["e",0,.68,0,pt,.3,Math.max(.26,pt*.78),.22]];if(J)for(let Qt of[1,-1]){zt.push(["e",Qt*.15,.72,.235,.16,.12,.1,.05]);for(let[Ee,Be]of[[.5,.262],[.385,.262],[.27,.252]])zt.push(["e",Qt*.075,Ee,Be,.07,.054,.06,.022])}zt.push(["c",0,.76,0,.24,0,1.02,.02,.25,.2]),L.position.set(0,1.26,.07);let De=J&&!V&&I!=="swim";xt.head=D(L,[0,.15,.2,.35,.9,1.6][g]+.3*ut,V?"sleep":g>=4||I==="yoga",De,J?.86:g===0?.92:1),L.scale.setScalar(Z?1.06:1),De&&(xt.shades=$(L,c.black,c.black));let Wt=[-Math.max(pt,It)-.14,-.3,-Math.max(gt,.36)-.12,Math.max(pt,It)+.14,1.08,gt+.24],Xe=Rs(qi(zt,.16),Wt,.038);xt.S=Xe;let He=Z?.3:.02,Oe=.78,ke=xt.vest=(Qt,Ee,Be)=>{let st=Math.abs(Qt),bt=_n(Ee-Oe+.03,Be)-(.15+Ot*.35),ae=_n(Qt*.95,Ee-1.22,Be-.12)-.36,me=Math.min(Ee-He-.05*(Qt/It)**2,st>pt*.55?bt:1,ae);return J&&Be>.05&&(me=Math.min(me,st-.2-.1*Le(.55,.9,Ee))),me},Ke=(Qt,Ee,Be)=>{if(!J||Be<.12)return null;let st=Math.abs(Qt);if(st>.28||Ee>.88||Ee<.2)return null;let bt=Math.exp(-((st/.02)**2))*Le(.86,.74,Ee);for(let ae of[.585,.445,.33])bt=Math.max(bt,Math.exp(-(((Ee-ae-.25*st*(ae>.5?1:.2))/.02)**2))*Le(.2,.12,st));return bt*=.42,[1-bt*.7,1-bt,1-bt]};z($n(Xe,0,(Qt,Ee,Be)=>[ke(Qt,Ee,Be)>-.03?0:J&&Be>.1&&Math.abs(Qt)<.28&&Ee>.2?.012:.055,Ke(Qt,Ee,Be)]),9,[0,-.45,-.15],T,32);let tn=Qt=>({c:[Z?0:It*.42,Z?.62:.24,Qt],r:[1,0,0],u:[0,1,0],s:Z?.12:.085});S($n(Xe,.016,(Qt,Ee,Be)=>{let st=ke(Qt,Ee,Be);return[st,null,.014*Le(.055,.03,st)]}),789519,11012110,.036,[...J?[]:[tn(gt)],{c:[0,.62,-pt],r:[-1,0,0],u:[0,1,0],s:.115}],T);let Ze=(Qt,Ee,Be=8)=>{let st=qi(Qt,.08),bt=[9,9,9,-9,-9,-9];for(let me of Qt){let cn=(Gn,Tn)=>{for(let li=0;li<3;li++)bt[li]=Math.min(bt[li],Gn[li]-Tn-.07),bt[li+3]=Math.max(bt[li+3],Gn[li]+Tn+.07)};me[0]==="e"?cn(me.slice(1,4),Math.max(me[4],me[5],me[6])):(cn(me.slice(1,4),me[4]),cn(me.slice(5,8),me[8]))}let ae=$n(Rs(st,bt,.03),0,Ee);return()=>{let me=new At;return R.add(me),z(ae,Be,[0,-.4,0],me,34),me}},se=(Qt,Ee,Be,st,bt,ae,me)=>[-1,0,1].map(cn=>["e",Qt+cn*st*.52,Ee+me[1]*ae*.62-bt*.1,Be+me[2]*ae*.62,st*.36,st*.38,st*.42,.025]),Yt=J?[["e",0,-ie*.5,.035,Ot*1.18,.12,Ot*1.12,.06]]:[],_e=J?[["e",0,-ne*.45,.03,re*1.12,.15,re*1.1,.07]]:[],xe=Ze([["c",0,.02,0,Ot*1.22,0,-ie,0,Ot],...Yt],()=>[.04]),Jt=Ze([["c",0,0,0,Ot,0,-X+.02,0,Ot*.88],["e",0,-X-.03,.01,Ot*1.12,Ot*1.12,Ot*1.05],...se(0,-X-.05,.01,Ot*1.12,Ot,Ot*1.1,[0,-.75,.55])],(Qt,Ee)=>[ve(.018,.042,Le(-X+.02,-X+.16,Ee))]),ue=Ze([["c",0,.03,0,re*1.35,0,-ne,0,re*.98],..._e],()=>[.045]),fe=Ze([["c",0,0,0,re*.98,0,-Et+.03,0,re*.74]],()=>[.038]),$e=Ze([["e",0,-.015,.065,re*1,.072,re*1.45],["c",0,.05,0,re*.74,0,0,.02,re*.7],...se(0,-.02,.065,re,.05,re*1.45,[0,0,1])],()=>[.018]);for(let Qt of[1,-1])xt.limbs.push({s:Qt,arm:1,u:xe(),w:Jt(),a:ie,b:X,hand:new At},{s:Qt,leg:1,u:ue(),w:fe(),f:$e(),a:ne,b:Et});for(let Qt of xt.limbs)if(Qt.hand)Qt.hand.position.set(0,-X-.05,.02),Qt.w.add(Qt.hand);else{let Ee=tt(Qt.f,0,-.082,.07,.9,[Math.PI/2,0,0]);Ee.scale.z=.5}xt.tail=ot(T,[0,.06,-gt*.84-.02],g>=4?.4:.36,.23),xt.tail.rotation.x=-.35,xt.neck=[0,.92,.34+(Z?.06:0)],xt.back=.5,xt.pose=ct[I](xt),ft()}let le=new qe,Pe=Nt(),ht=Nt(),_t=Nt(),U=(g,y,I,C)=>{ht.copy(y).sub(I).normalize(),_t.copy(C).addScaledVector(ht,-C.dot(ht)),_t.lengthSq()<1e-5&&_t.set(1,0,0),_t.normalize(),Pe.crossVectors(ht,_t),le.makeBasis(Pe,ht,_t),g.quaternion.setFromRotationMatrix(le),g.position.copy(y)};function te(g,y,I,C,T){let N=Nt().copy(I).sub(y),L=Hn(N.length(),.12,(g.a+g.b)*.995);N.normalize();let R=(g.a*g.a+L*L-g.b*g.b)/(2*L),V=Math.sqrt(Math.max(0,g.a*g.a-R*R)),J=Nt().copy(C).addScaledVector(N,-C.dot(N));J.lengthSq()<1e-5&&J.set(0,0,1),J.normalize();let Z=Nt().copy(y).addScaledVector(N,R).addScaledVector(J,V),ut=Nt().copy(y).addScaledVector(N,L);return U(g.u,y,Z,T),U(g.w,Z,ut,T),ut}function mt(g,y,I){let C=nt,T=C.pose(g,I),N=C.rig,[L=0,R=.7,V=0]=T.at||[];N.position.set(L,R,V),N.rotation.set(...T.R||[0,0,0]),C.body.rotation.set(...T.b||[0,0,0]),C.body.updateMatrix(),N.updateMatrix();let J=new qe().copy(N.matrix).invert();for(let Z of C.limbs){let ut=Z.s,pt=ut>0?0:1;if(Z.arm){let It=Nt(ut*C.sw*.88,C.sy,0).applyMatrix4(C.body.matrix),gt=T.ha?.[pt],Ot=gt?Nt(...gt).applyMatrix4(J):Nt(...T.h[pt]).add(It);te(Z,It,Ot,Nt(...T.ep?.[pt]||[ut*.6,-.5,-.7]),Nt(...T.hf||[0,0,1]))}else{let It=Nt(ut*C.hw,0,0),gt=T.fa?.[pt],Ot=gt?Nt(...gt).applyMatrix4(J):Nt(...T.f[pt]),re=te(Z,It,Ot,Nt(...T.kp?.[pt]||[ut*.15,.1,1]),Nt(0,0,1));Z.f.position.copy(re),Z.f.rotation.set(T.fp?.[pt]||0,ut*(T.fy??.16),0)}}return T}let Vt=(g,y,I,C)=>{let T=new At;if(I.add(T),u(g,0,0,0,y,y,y,T),C)for(let N of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){let L=new kt(new ln(y*1.002,y*.035,8,40),C);L.rotation.set(...N),T.add(L)}return T},yt=(g,y=.95,I=2.3)=>{let C=x(c.mat,0,.018,0,y,.036,I,g.props);return C.castShadow=!1,C},oe=(g,y,I)=>{let C=new At;g.limbs[0].hand.add(C),C.rotation.x=Math.PI/2+.75,m(c.black,0,0,0,.024,.024,.24,C),m(c.gloss,0,.24,0,.014,.014,.28,C);let T=new kt(new ln(.17,.016,10,40),c.gloss);T.scale.y=y,T.position.y=.37+.17*y,T.castShadow=!0,C.add(T);for(let N=-3;N<=3;N++){let L=Math.sqrt(1-(N/4)**2);x(c.white,N*.042,.37+.17*y,0,.004,.33*y*L,.004,C),x(c.white,0,.37+.17*y+N*.042*y,0,.33*L,.004,.004,C)}return C},Bt=(g,y,I,C,T)=>[0,Math.PI].map((N,L)=>{let R=y+N;return[(L?-1:1)*g.hw*.9,-T+.09+C*Math.max(0,Math.cos(R)),I*Math.sin(R)-C*.35*Math.max(0,Math.cos(R))]}),A=(g,y,I,C=-.34)=>[Math.PI,0].map((T,N)=>{let L=N?-1:1,R=Math.sin(y+T);return[L*(Math.max(.03,g.bw-g.sw+.1)+.02),C+.22*Math.max(0,R)*I*2.2,.1+I*R]}),M=(g,y)=>{let I=new At;g.add(I);let C=new kt(new $s([[0,-.13],[.11,-.13],[.13,-.11],[.23,-.02],[.285,.11],[.27,.115],[.2,0],[0,-.05]].map(T=>new Tt(...T)),48),y?c.white.clone():c.gloss.clone());if(C.material.side=yn,C.castShadow=C.receiveShadow=!0,I.add(C),f(y?c.gloss:c.white,0,.02,.262,.055,I,[-.55,0,0]),y)for(let T=0;T<20;T++){let N=T*2.4,L=.22*Math.sqrt(T/20);u([c.leaf,c.leaf2,c.carrot,c.cream,c.tom,c.leaf2][T%6],Math.cos(N)*L,.105+.05*(1-T/20),Math.sin(N)*L,.058,.038,.05,I,[N,N*2,0])}return I},Y=(g,y=.2)=>({f:[1,-1].map(I=>[I*(g.hw+y),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35}),ct={cheer:g=>(y,I)=>{let C=y*5.4,T=Math.abs(Math.sin(C))*I,N=g.la+g.lb,L=.1*Math.sin(C*2)*I;return{at:[0,.69+.15*T,0],f:[1,-1].map(R=>[R*(g.hw+.06+.06*T),-.6+.05*T,-.06*T]),fp:[.5*T,.5*T],h:[1,-1].map(R=>[R*(.36+L*R),N*.74,.1]),ep:[[1,-.3,-.2],[-1,-.3,-.2]],b:[-.05,.08*Math.sin(C/2)*I,0],hr:[-.1,-.04,.08*Math.sin(C/2)*I],mo:.14}},hungry:g=>{yt(g,1.5,1.5);let y=M(g.props),I=.5+.78*g.bd,C=.74;return(T,N)=>{let L=Math.sin(T*1.3)*N,R=Math.max(0,Math.sin(T*.7))**4*N;return y.position.set(0,C+.05*R,I),y.rotation.set(.34,0,.05*L),{at:[0,.24,-.16],...Y(g),h:[],ha:[1,-1].map(V=>[V*.25,C+.01+.05*R,I-.06]),ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,0,.03*L],hr:[-.06-.08*R,0,.17],slow:1,mo:-.02}}},full:g=>{yt(g,1.5,1.5);let y=g.props,I=new At;I.position.set(-.98,0,.74),I.rotation.y=.3,y.add(I),m(c.gloss,0,.17,0,.18,.14,.34,I),f(c.white,0,.17,.172,.08,I,[.12,0,0]);for(let N=0;N<6;N++)x(c.fry,Math.cos(N*2.4)*.09,.36,Math.sin(N*2.4)*.09,.042,.26,.042,I,[.15*Math.sin(N),N,.15*Math.cos(N)]);let C=m(c.white,.96,.025,.76,.25,.19,.04,y);u(c.cream,.92,.06,.76,.13,.02,.03,y,[0,.5,0]),u(c.crisp,1.02,.07,.72,.06,.045,.05,y);let T=new At;return T.position.set(.62,0,1.12),y.add(T),m(c.tea,0,.1,0,.12,.105,.16,T),m(c.clear,0,.22,0,.145,.105,.42,T).castShadow=!1,m(c.gloss,.04,.42,0,.016,.016,.38,T,[0,0,-.2]),(N,L)=>{let R=Math.sin(N*1.5)*L;return{at:[0,.25,-.1],R:[-.2,0,0],...Y(g,.24),h:[1,-1].map((V,J)=>[-V*(g.sw*.88-.2),-.42+.02*(J?R:-R),g.bd+.1+.03*R]),ep:[[1,.1,-.1],[-1,.1,-.1]],hr:[.06,.05,-.07+.03*R],slow:1,mo:.02+.05*Math.max(0,R),breathe:.03*R,tail:.2}}},eat:g=>{yt(g,1.5,1.5);let y=M(g.props,1),I=.46+.8*g.bd,C=.66,T=new At;g.props.add(T),m(c.steel,0,.1,0,.012,.015,.36,T),x(c.steel,0,.3,0,.075,.035,.013,T);for(let N=0;N<3;N++)x(c.steel,-.026+N*.026,.35,0,.011,.08,.011,T);return u(c.leaf,0,.41,0,.06,.05,.055,T),u(c.leaf2,.03,.44,.01,.04,.035,.04,T),(N,L)=>{let R=L?Le(-.2,.7,Math.sin(N*1.9)):.6;y.position.set(-.12,C,I),y.rotation.set(.26,0,0);let V=[ve(.3,.24,R),ve(C+.12,1.02,R),ve(I+.02,.62+.3*g.bd,R)];return T.position.set(V[0]-.03,V[1],V[2]+.06),T.rotation.set(ve(.5,-.1,R),0,ve(.9,.42,R)),{at:[0,.24,-.16],...Y(g),h:[],ha:[V,[-.34,C-.02,I-.04]],ep:[[1,-.5,-.3],[-1,-.5,-.3]],b:[.02,.04*R,0],hr:[-.02+.05*R,-.04,.05*Math.sin(N*1.9)*L],mo:R>.8?.1*Math.abs(Math.sin(N*11)):.03}}},run:g=>(y,I)=>{let C=y*9.5*I+.6,T=Bt(g,C,.34,.3,.7);return{at:[0,.7+.07*Math.abs(Math.sin(C))*1,0],f:T,fp:[0,Math.PI].map(N=>.7*Math.max(0,-Math.sin(C+N))-.2),h:A(g,C,.3,-.26),b:[.15,.1*Math.sin(C),0],hr:[-.08,-.1,0],mo:.1,lines:1}},walk:g=>{let y=new At;return g.limbs[2].hand.add(y),m(c.gloss,0,-.02,.03,.055,.055,.22,y),m(c.white,0,.11,.03,.035,.045,.05,y),(I,C)=>{let T=I*4.6*C+.6;return{at:[0,.7+.025*Math.abs(Math.sin(T)),0],f:Bt(g,T,.22,.13,.7),h:A(g,T,.16,-.42),b:[.03,.07*Math.sin(T),.02*Math.sin(T)],hr:[0,-.1,.04*Math.sin(T)]}}},hike:g=>{let y=new At;y.position.set(0,.52,-Math.max(g.bd,.32)*.9-.1),g.body.add(y),u(c.gloss,0,0,0,.3,.36,.18,y),u(c.red,0,-.1,-.13,.2,.16,.09,y);let I=m(c.fry,0,.38,0,.09,.09,.58,y,[0,0,Math.PI/2]);for(let N of[1,-1])_(c.red,[[N*.2,.22,.02],[N*.24,.36,.3],[N*.25,.18,.52+(g.form===5?.1:0)]],.022,y);let C=new At;g.props.add(C),m(c.wood,0,0,0,.02,.024,1.35,C),u(c.wood,0,.68,0,.035,.035,.035,C);let T=u(c.steel,-.95,.07,.55,.2,.13,.16,g.props);return u(c.leaf,.95,.1,-.55,.16,.16,.16,g.props),u(c.leaf2,1.1,.07,-.45,.11,.11,.11,g.props),(N,L)=>{let R=N*4.2*L+.6,V=g.sw+.3,J=.28+.12*Math.sin(R+Math.PI);return C.position.set(V,.66,J),C.rotation.x=-.14*Math.sin(R),{at:[0,.7+.03*Math.abs(Math.sin(R)),0],f:Bt(g,R,.22,.22,.7),h:[[0,0,0],A(g,R,.16,-.4)[1]],ha:[[V,1.08,J+.02],null],b:[.1,.06*Math.sin(R),0],hr:[-.06,-.1,0]}}},stairs:g=>{for(let y=0;y<3;y++){let I=x(y%2?c.mat:c.gloss,0,.07+.14*y,.3+.34*y,1.1,.14*(y*2+1)*0+.14,.34,g.props);y&&x(c.mat,0,.07*y,.3+.34*y,1.1,.14*y,.34,g.props),I.castShadow=!0}return(y,I)=>{let C=y*5*I+.9,T=[0,Math.PI].map((N,L)=>{let R=.5+.5*Math.sin(C+N);return[(L?-1:1)*g.hw*.9,.09+.3*Le(.25,.7,R),-.14+.48*R]});return{at:[0,.78+.05*Math.sin(C*2),.04],f:[],fa:T,h:A(g,C,.24,-.28),b:[.14,.07*Math.sin(C),0],hr:[-.05,-.1,0],mo:.08}}},ellip:g=>{let y=g.props,I=g.bd;x(c.mat,0,.05,.05,.9,.08,1.9,y),m(c.gloss,0,.34,.78,.3,.3,.14,y,[0,0,Math.PI/2]),m(c.black,0,.34,.78,.18,.18,.17,y,[0,0,Math.PI/2]),m(c.steel,0,.9,.82,.035,.035,1.05,y),x(c.black,0,1.45,.8,.32,.2,.04,y,[-.4,0,0]);let C=[1,-1].map(N=>{let L=new At;return L.position.set(N*(g.sw+.16),.35,.74),y.add(L),m(c.steel,0,.55,0,.024,.024,1.1,L),m(c.black,0,1.06,0,.034,.034,.22,L),L}),T=[1,-1].map(()=>x(c.black,0,0,0,.22,.05,.42,y));return(N,L)=>{let R=N*5*L+.6,V=[0,Math.PI].map((Z,ut)=>{let pt=R+Z;return[(ut?-1:1)*g.hw*.95,.3+.1*Math.sin(pt),.02+.26*Math.cos(pt)]});V.forEach((Z,ut)=>T[ut].position.set(Z[0],Z[1]-.11,Z[2]+.05));let J=C.map((Z,ut)=>{let pt=.2*Math.cos(R+(ut?0:Math.PI))-.22-.1*I;return Z.rotation.x=pt,[Z.position.x,.35+1.05*Math.cos(pt),.74+1.05*Math.sin(pt)]});return{at:[0,.9+.02*Math.sin(R*2),0],f:[],fa:V,h:[],ha:J,b:[.06,.08*Math.cos(R),0],hr:[0,-.1,0]}}},bike:g=>{let y=g.props,I=.46+.4*g.bd,C=.2+.36*g.bw;for(let V of[-.72,.8]){let J=new At;J.position.set(0,.34,V),y.add(J);let Z=new kt(new ln(.31,.03,12,48),c.black);Z.rotation.y=Math.PI/2,Z.castShadow=!0,J.add(Z);for(let ut=0;ut<6;ut++)m(c.steel,0,0,0,.006,.006,.6,J,[ut*Math.PI/6,0,0],6);g.w=[...g.w||[],J]}let T=(V,J,Z=.028,ut=c.gloss)=>_(ut,[V,[(V[0]+J[0])/2,(V[1]+J[1])/2,(V[2]+J[2])/2],J],Z,y);T([0,.34,.1],[0,.84,-.14]),T([0,.34,.1],[0,.34,-.72]),T([0,.34,-.72],[0,.74,-.1],.02),T([0,.34,.1],[0,.9,.58]),T([0,.78,-.11],[0,.94,.56]),T([0,.34,.8],[0,1.12,.55],.024),T([-C,1.16,I],[C,1.16,I],.022,c.black),T([0,1.12,.55],[0,1.16,I],.022,c.black),u(c.black,0,.86,-.12,.17,.05,.22,y);let N=new At;N.position.set(0,.34,.1),y.add(N);let L=new kt(new ln(.1,.018,8,28),c.steel);L.rotation.y=Math.PI/2,N.add(L);let R=[1,-1].map(V=>x(c.black,V*(g.hw+.02),0,0,.18,.035,.14,y));return(V,J)=>{let Z=V*6*J+.4;for(let pt of g.w)pt.rotation.x=Z*1.6;N.rotation.x=Z;let ut=[0,Math.PI].map((pt,It)=>{let gt=Z+pt,Ot=.34+.13*Math.cos(gt),re=.1+.13*Math.sin(gt);return R[It].position.y=Ot,R[It].position.z=re,[R[It].position.x,Ot+.1,re-.05]});return{at:[0,.95,-.13],f:[],fa:ut,fy:0,fp:[.1,.1],h:[],ha:[[C-.04,1.22,I-.03],[-C+.04,1.22,I-.03]],b:[.26,0,.03*Math.sin(Z)],hr:[-.2,-.14,0],mo:.09}}},gym:g=>{let y=new At;g.props.add(y),m(c.steel,0,0,0,.024,.024,2.2,y,[0,0,Math.PI/2]);for(let I of[1,-1])m(c.gloss,I*.9,0,0,.28,.28,.08,y,[0,0,Math.PI/2]),m(c.black,I*.98,0,0,.21,.21,.07,y,[0,0,Math.PI/2]);return(I,C)=>{let T=C?Le(-.45,.45,Math.sin(I*2.1)):.6,N=C*(1-T)*.04,L=ve(.98,1.34,T),R=ve(.5,.5,T)+.06*Math.sin(T*Math.PI)+.75*Math.max(0,g.bd-.36);y.position.set(0,L,R);let V=g.sw+.18;return{at:[0,.7-N,0],f:[[g.hw+.08,-.61+N,0],[-g.hw-.08,-.61+N,0]],h:[],ha:[[V,L-.02,R-.02],[-V,L-.02,R-.02]],ep:[[.5,-.9,-.2],[-.5,-.9,-.2]],b:[-.04,0,0],hr:[-.04,-.08,0],mo:.05+.06*T,pump:T}}},hiit:g=>(y,I)=>{let C=I?.5-.5*Math.cos(y*7.5):.8,T=ve(-1.25,1.05,C),N=g.la+g.lb;return{at:[0,.68+.16*Math.abs(Math.sin(y*7.5*I)),0],f:[1,-1].map(L=>[L*(g.hw+.24*C),-.6,0]),h:[1,-1].map(L=>[L*(Math.cos(T)*N*.95+.06),Math.sin(T)*N*.95,.04]),ep:[[0,0,-1],[0,0,-1]],hr:[-.05,-.08,0],mo:.14,fp:[.1,.1]}},swim:g=>{let y=new bs({color:2068420,roughness:.12,transparent:!0,opacity:.62,clearcoat:1,depthWrite:!1}),I=m(y,0,.3,0,1.46,1.46,.5,g.props,null,72);I.castShadow=!1;let C=[0,1,2].map(()=>{let L=new kt(new ln(1,.012,8,60),c.white);return L.rotation.x=Math.PI/2,L.position.y=.56,g.props.add(L),L}),T=[...Array(12)].map(()=>u(c.white,0,0,0,.03,.03,.03,g.props)),N=new At;g.headG.add(N);for(let L of[1,-1])u(c.black,L*.17,.08,.43,.115,.085,.055,N,[-.08,L*.34,0]),u(c.glint,L*.17-.035,.115,.487,.022,.01,.004,N,[0,L*.3,.4]);return _(c.gloss,[[-.06,.09,.48],[0,.1,.5],[.06,.09,.48]],.016,N),_(c.gloss,[[.28,.09,.4],[.46,.1,.1],[.4,.1,-.25],[0,.1,-.47],[-.4,.1,-.25],[-.46,.1,.1],[-.28,.09,.4]],.022,N),(L,R)=>{let V=L*4.2*R+1;C.forEach((Z,ut)=>{let pt=(L*.45*R+ut/3)%1;Z.scale.set(.55+.88*pt,.55+.88*pt,1),Z.visible=pt<.97}),T.forEach((Z,ut)=>{let pt=(L*1.5*R+ut/12)%1,It=ut*2.4;Z.position.set(Math.cos(It)*(.12+.3*pt),.56+1.1*pt*(1-pt),-1.05-Math.sin(It)*.16*pt),Z.scale.setScalar(.032*(1-pt))});let J=g.la+g.lb;return{at:[0,.6+.02*Math.sin(V*2),-.46],R:[1.28,0,0],f:[1,-1].map((Z,ut)=>[Z*g.hw*.8,-.58,.1*Math.sin(L*13*R+ut*Math.PI)]),fp:[1.1,1.1],h:[0,Math.PI].map((Z,ut)=>{let pt=V+Z;return[(ut?-1:1)*(.1+.1*Math.max(0,-Math.sin(pt))),Math.cos(pt)*J*.95,-Math.sin(pt)*J*.85]}),ep:[[1,0,-.4],[-1,0,-.4]],b:[0,.22*Math.sin(V),0],hr:[-1.18,-.06,.1*Math.sin(V)],mo:.1,tail:1}}},yoga:g=>(yt(g),(y,I)=>{let C=.025*Math.sin(y*1.2)*I,T=g.la+g.lb;return{at:[.03+C,.715,0],R:[0,0,0],f:[[g.hw*.55,-.625,0],[-g.hw*.15+.02,-.34,.11]],kp:[[.1,0,1],[-1,.1,.35]],fp:[0,.5],h:[1,-1].map(N=>[-N*(g.sw*.88-.05),T*.86,.24+.3*0]),ep:[[1,0,-.1],[-1,0,-.1]],b:[0,0,-C],hr:[0,-.05,C],mo:-.02}}),pilates:g=>(yt(g,1,2.5),(y,I)=>{let C=.06*Math.sin(y*1.6)*I;return{at:[0,.24+.06*g.bd,-.4],R:[-.55+C,0,0],f:[1,-1].map(T=>[T*g.hw*.7,.06+0*C-0,.62]),kp:[[.2,1,0],[-.2,1,0]],fp:[.9,.9],h:[1,-1].map(T=>[T*(.06+Math.max(0,g.bw-g.sw)*.8),-.3,.5]),ep:[[1,-.3,0],[-1,-.3,0]],hr:[.3,-.05,0]}}),row:g=>{let y=g.props;x(c.steel,0,.2,-.1,.1,.06,2.1,y),x(c.mat,0,.1,-1.05,.5,.2,.1,y),m(c.gloss,0,.4,.98,.3,.3,.16,y,[0,0,Math.PI/2]),m(c.black,0,.4,.98,.2,.2,.19,y,[0,0,Math.PI/2]);let I=x(c.black,0,.27,0,.42,.07,.3,y),C=m(c.black,0,0,0,.02,.02,.62,y,[0,0,Math.PI/2]),T=m(c.steel,0,0,0,.008,.008,1,y);for(let N of[1,-1])x(c.black,N*(g.hw+.02),.3,.62,.2,.3,.05,y,[-.6,0,0]);return(N,L)=>{let R=L?.5-.5*Math.cos(N*3.4):.5,V=ve(.16,-.14,R)-.25*Math.max(0,g.bd-.35),J=ve(.28,-.24,Le(.3,1,R));I.position.z=V;let Z=ve(.78,.36,R)+.7*Math.max(0,g.bd-.36),ut=.86;return C.position.set(0,ut,Z),T.position.set(0,(ut+.55)/2,(Z+.95)/2),T.rotation.x=Math.atan2(.95-Z,.55-ut),T.scale.y=_n(.95-Z,.55-ut),{at:[0,.44,V],f:[],fa:[1,-1].map(pt=>[pt*(g.hw+.02),.38,.56]),kp:[[.35,1,.1],[-.35,1,.1]],fp:[-.7,-.7],fy:0,h:[],ha:[1,-1].map(pt=>[pt*.24,ut+.02,Z-.02]),ep:[[1,-.4,-.4],[-1,-.4,-.4]],b:[J,0,0],hr:[-J*.6,-.1,0],mo:.08}}},dance:g=>(y,I)=>{let C=y*5.2*I+.6,T=Math.sin(C);return{at:[.1*T,.68+.05*Math.abs(Math.cos(C)),0],R:[0,.25*Math.sin(C/2),0],f:[1,-1].map((N,L)=>[N*(g.hw+.07)-.1*T,-.6+.12*Math.max(0,N*T),.03]),h:[[.3,.42+.14*T,.1],[-.36-.04*T,-.02+.3*Math.max(0,-T)-.12,.24]],b:[0,.14*T,-.13*T],hr:[-.05,-.05,.14*T],mo:.13,notes:1}},badm:g=>{let y=oe(g,1.25),I=new At;g.props.add(I),u(c.gloss,0,0,0,.035,.035,.035,I);let C=new kt(new Si(.075,.14,14,1,!0),c.white);return C.rotation.x=Math.PI,C.position.y=.09,I.add(C),(T,N)=>{let L=(T*.8*N+.35)%1,R=Le(.3,.52,L)*Le(1,.7,L),V=ve(.75,.42,L);return I.position.set(.62+.35*Math.sin(L*Math.PI*2),2.05+.55*Math.abs(Math.sin(L*Math.PI)),.55+.25*Math.cos(L*Math.PI*2)),I.rotation.z=Math.sin(L*6.28)*.8,{at:[0,.68+.08*R,0],f:[[g.hw+.1,-.6,.18],[-g.hw-.1,-.6+.05*R,-.16]],h:[[ve(.3,.16,R),ve(.18,.5,R),ve(-.06,.3,R)],[-.34,.12,.3]],ep:[[.8,-.2,-.6],[-.8,-.5,-.2]],hf:[0,.2,1],b:[.1*R,ve(-.28,.22,R),0],hr:[-.16,.05,0],mo:.08}}},tennis:g=>{oe(g,1.15);let y=Vt(h(13229086,.7),.065,g.props,c.white);return(I,C)=>{let T=(I*.7*C+.3)%1,N=Le(.15,.45,T)*Le(1,.75,T);return y.position.set(ve(1.25,.75,Math.abs(1-2*T)),.3+.75*Math.abs(Math.sin(T*Math.PI*2)),ve(.25,.95,T)),{at:[0,.64,0],f:[[g.hw+.14,-.55,.1],[-g.hw-.14,-.55,0]],h:[[ve(.48,.2,N),ve(-.16,.1,N),ve(-.1,.46,N)],[-.3,-.06,.34]],ep:[[.5,-.8,-.5],[-.8,-.5,-.2]],b:[.1,ve(-.42,.42,N),0],hr:[-.05,ve(.15,-.25,N),0],mo:.06}}},football:g=>{let y=new At;g.props.add(y),u(c.white,0,0,0,.17,.17,.17,y);for(let I=0;I<12;I++){let C=1-2*(I+.5)/12,T=I*2.4,N=Math.sqrt(1-C*C);u(c.black,Math.cos(T)*N*.145,C*.145,Math.sin(T)*N*.145,.05,.05,.05,y)}return(I,C)=>{let T=(I*1.15*C+.2)%1,N=Math.exp(-(((T<.5?T:T-1)/.16)**2));return y.position.set(g.hw+.05,.42+2.3*T*(1-T),.62),y.rotation.set(I*4*C,0,I*2*C),{at:[-.04,.7,0],f:[[g.hw+.03,ve(-.6,-.38,N),ve(-.05,.44,N)],[-g.hw,-.61,0]],fp:[ve(.1,-.5,N),0],h:[[.34,-.12,-.1-.1*N],[-.36,-.02,.18+.12*N]],b:[-.08*N,.1*N,.05],hr:[.12,-.05,0],mo:.08}}},basket:g=>{let y=Vt(h(14180378,.7),.2,g.props,c.line);return(I,C)=>{let T=(I*1.7*C+.1)%1,N=1-(2*T-1)**2,L=g.sw+.3,R=.22+.62*(1-N);return y.position.set(L,R,.36),y.rotation.x=I*5*C,{at:[0,.62+.02*N,0],f:[[g.hw+.14,-.53,.12],[-g.hw-.14,-.53,-.06]],h:[[0,0,0],[-.34,-.06,.34]],ha:[[L,Math.max(.98,Math.min(1.16,R+.27)),.34],null],b:[.2,.12,-.06],hr:[-.14,.06,0],mo:.09}}},muay:g=>{for(let y of[0,2]){let I=g.limbs[y].hand;u(c.gloss,0,-.03,.02,.155,.165,.165,I),u(c.gloss,g.limbs[y].s*-.1,0,.1,.06,.09,.06,I),m(c.white,0,.12,0,.105,.115,.08,I)}return(y,I)=>{let C=y*1.3*I+.12,T=C%1,N=Math.floor(C)%2,L=Math.exp(-(((T-.35)/.13)**2)),R=.3+.35*Math.max(0,g.bd-.35);return{at:[0,.67+.03*Math.abs(Math.sin(y*7*I)),0],f:[[g.hw+.07,-.58,.16],[-g.hw-.07,-.58,-.16]],h:[0,1].map(V=>{let J=V?-1:1,Z=V===N?L:0;return[ve(-J*.05,-J*.2,Z),ve(.02,.12,Z),ve(R,.62,Z)]}),ep:[[.9,-.7,-.3],[-.9,-.7,-.3]],b:[.1,(N?.42:-.42)*L,0],hr:[0,(N?-.3:.3)*L,0],mo:.03+.1*L}}},golf:g=>{let y=new At;g.props.add(y),m(c.steel,0,-.42,0,.012,.012,.9,y),m(c.black,0,0,0,.022,.022,.22,y),x(c.steel,.05,-.87,0,.15,.07,.04,y);let I=u(c.white,0,.05,0,.05,.05,.05,g.props);return m(h(1920278,.9),0,.005,0,1.38,1.38,.012,g.props,null,60),(C,T)=>{let N=(C*.42*T+.05)%1,L=Le(0,.38,N),R=Le(.42,.56,N),V=Le(.85,1,N),J=(-1.9*L+3.7*R)*(1-V),Z=g.bd+.22;y.position.set(Math.sin(J)*.42,.98-.1+.3*(1-Math.cos(J)),Z),y.rotation.set(-.28,0,J);let ut=Hn((N-.49)/.3,0,1);return I.position.set(.05+2.4*ut,.05+1.6*ut*(1-.3*ut),Z+.28),I.visible=ut<.6,{at:[0,.67,0],f:[[g.hw+.13,-.58,0],[-g.hw-.13,-.58,0]],h:[],ha:[[y.position.x+.03,y.position.y+.05,Z],[y.position.x-.03,y.position.y-.03,Z+.01]],ep:[[.9,-.3,-.3],[-.9,-.3,-.3]],b:[.2,J*.22,0],hr:[.14,-J*.14,0],mo:.02}}},other:g=>(yt(g,1.5,1.5),(y,I)=>{let C=Math.sin(y*1.5)*I+(I?0:.7),T=g.la+g.lb;return{at:[-.06*C,.69,0],f:[1,-1].map(N=>[N*(g.hw+.1)+.06*C,-.6,0]),h:[1,-1].map(N=>{let L=Hn(.5-.5*N*C*1.3,0,1);return[ve(N*(.16+Math.max(0,g.bw-g.sw)),-N*.05,L),ve(-.38,T*.93,L),.08]}),ep:[[1,0,-.2],[-1,0,-.2]],b:[0,0,-.26*C],hr:[0,-.05,-.06*C]}}),ready:g=>(y,I)=>{let C=Math.sin(y*8)*I;return{at:[0,.69+.012*Math.sin(y*2.2)*I,0],f:[1,-1].map(T=>[T*(g.hw+.04),-.6,0]),h:[[.3+.07*C,.36,.14],[-Math.max(.04,g.bw-g.sw+.06),-.4,.16]],ep:[[.8,-.8,0],[-.8,-.4,-.5]],b:[0,.03,.02],hr:[-.04,-.08,.06],mo:.08}},none:g=>(yt(g,1.5,1.5),(y,I)=>({at:[0,.24,-.16],f:[1,-1].map(C=>[C*(g.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[[-.02,-.06,.4+.3*Math.max(0,g.bd-.36)],[-Math.max(0,g.bw-g.sw-.06),-.44,.3+.3*Math.max(0,g.bd-.36)]],ep:[[.9,-.8,-.2],[-1,-.2,-.4]],b:[0,.05*Math.sin(y*.8)*I,0],hr:[-.1,.22*Math.sin(y*.8)*I,.16],slow:1})),doze:g=>(yt(g,1.5,1.5),(y,I)=>{let C=Le(-.2,1,Math.sin(y*.9))*I;return{at:[0,.24,-.16],f:[1,-1].map(T=>[T*(g.hw+.2),-.1,.52]),kp:[[.5,1,.1],[-.5,1,.1]],fp:[-1.2,-1.2],fy:.35,h:[1,-1].map(T=>[T*Math.max(0,g.bw-g.sw-.06),-.44,.3+.3*Math.max(0,g.bd-.36)]),ep:[[1,-.2,-.4],[-1,-.2,-.4]],b:[.05+.05*C,0,.05*Math.sin(y*.45)*I],hr:[.1+.22*C,0,.1*Math.sin(y*.45)*I],mo:-.05,slow:1,zz:1}}),sleep:g=>{let y=g.props,I=Math.max(g.bd*.84,.32),C=.12+I,T=new At;y.add(T),u(c.mat,0,.075,0,1.46,.11,.78,T);let N=u(c.white,-.86+.34,.2,0,.4,.16,.5,T);N.position.x=-.8;let L=new At;L.position.set(.02,.3,-.05),L.rotation.set(-.1,0,-.12),g.headG.add(L);let R=[[0,0,0],[.02,.22,-.02],[.14,.4,-.05],[.34,.44,-.04],[.48,.3,0]];_(c.red,R.slice(0,3),.001,L);let V=new Ss(R.map(Z=>Nt(...Z)));for(let Z=0;Z<=34;Z++){let ut=Z/34,pt=V.getPoint(ut),It=ve(.47,.05,ut**.7);u(c.red,pt.x,pt.y,pt.z,It,It*.3+.03,It*.97,L)}u(c.white,.5,.25,.01,.085,.085,.085,L);let J=new kt(new ln(.45,.075,14,48),c.white);if(J.rotation.x=Math.PI/2,J.scale.y=.96,J.position.y=-.02,L.add(J),g.full>.3){let Z=new At;Z.position.set(1.02,0,.92),y.add(Z),m(c.tea,0,.2,0,.135,.105,.34,Z),m(c.clear,0,.23,0,.15,.11,.42,Z).castShadow=!1,m(c.gloss,.04,.44,0,.016,.016,.36,Z,[0,0,-.16])}if(g.full>.6){let Z=new At;Z.position.set(.42,.1,1.12),Z.rotation.set(0,.3,Math.PI/2-.05),y.add(Z),m(c.gloss,0,0,0,.17,.13,.34,Z);for(let ut=0;ut<6;ut++)x(c.fry,(ut%3-1)*.07,.24+.05*(ut%2),(ut%2-.5)*.1,.04,.22,.04,Z,[0,ut,.1*(ut-3)])}return(Z,ut)=>{let pt=Math.sin(Z*1.5)*ut;return{at:[.42,C,0],R:[-Math.PI/2,Math.PI/2,0],f:[[g.hw+.22,-.5,-I*.35],[-g.hw-.18,-.42,.06]],kp:[[.7,.2,1],[-.8,.2,.9]],fp:[.5,.5],fy:.5,h:[[.34,-.2,-I*.3],[.06-g.sw*.1,-.34,g.bd+.05+.02*pt]],ep:[[.6,0,-.8],[-1,.1,.1]],b:[0,0,0],hr:[.06,-.98,-.1+.06*Math.sin(Z*.5)*ut],mo:-.02+.05*Math.max(0,pt),slow:1,breathe:.035*pt,zz:1+Math.round(g.full*2),tail:.2}}}};function ft(){for(let L of Xt)Zt(L),L.removeFromParent();if(Xt=[],!nt)return;let g=nt.headG,y=nt.body,I=L=>{let R=new At;return L.add(R),Xt.push(R),R},[C,T,N]=nt.neck;if(nt.shades&&(nt.shades.visible=!Rt.glasses),Rt.bow){let L=I(g);L.position.set(0,-.5,.47),L.rotation.x=.25;for(let R of[1,-1]){let V=new kt(new Si(.115,.2,20),c.gloss);V.scale.z=.5,V.position.x=R*.1,V.rotation.z=R*Math.PI/2,V.castShadow=!0,L.add(V)}u(c.gloss,0,0,.02,.045,.05,.045,L)}if(Rt.medal){let L=I(y);L.position.set(C,T-.17,N+(nt.up?0:nt.form===2?.04:nt.form>=4?.1:-.02)),m(c.gold,0,0,0,.105,.105,.03,L,[Math.PI/2,0,0]),f(c.gloss,0,0,.018,.06,L);for(let R of[1,-1])x(c.gloss,R*.07,.17,-.03,.045,.26,.012,L,[-.2,0,-R*.42])}if(Rt.glasses){let L=I(g);for(let R of[1,-1]){let V=new kt(new ln(.115,.014,12,40),c.gold);V.position.set(R*.175,.075,.475),V.rotation.y=R*.3,L.add(V),_(c.gold,[[R*.29,.09,.44],[R*.43,.12,.24],[R*.5,.12,0]],.012,L)}_(c.gold,[[-.065,.095,.505],[0,.115,.53],[.065,.095,.505]],.012,L)}if(Rt.phones){let L=I(g),R=[];for(let V=0;V<=12;V++){let J=V/12*Math.PI;R.push([Math.cos(J)*.6,.06+Math.sin(J)*.56,.02])}_(c.black,R,.03,L);for(let V of[1,-1])m(c.gloss,V*.62,.02,.02,.17,.17,.11,L,[0,0,Math.PI/2]),m(c.black,V*.55,.02,.02,.18,.18,.07,L,[0,0,Math.PI/2]),f(c.white,V*.68,.02,.02,.085,L,[0,V*Math.PI/2,0])}if(Rt.cape){let L=I(y),R=nt.up,V=R||nt.form>=4,J=nt.vest,Z=V?.07:.06,ut=$n(nt.S,Z,(pt,It,gt)=>[R?Math.min(-.02-gt,nt.cape[1]-It,It-nt.cape[0]):V?Math.min(-.02-gt,1.44-It,It-.12):Math.min(It-nt.back+.1+.1*Math.sin(gt*9)*.3,.3-gt,gt+.92),null,V?.1*(R?Le(.9,-.1,It):Le(1.3,.2,It)):.05*Le(.2,-.8,gt)]);S(ut,9373453,14719520,.035,V?[]:[{c:[0,nt.back+.4,-.25],r:[-1,0,0],u:[0,0,1],s:.15}],L)}if(Rt.crown){let L=I(g);L.position.set(0,.5,-.03),L.scale.setScalar(.92);let R=m(c.gold,0,0,0,.19,.165,.1,L);R.material=c.gold;for(let V=0;V<6;V++){let J=V/6*Math.PI*2,Z=new kt(new Si(.058,.15,16),c.gold);Z.position.set(Math.sin(J)*.165,.11,Math.cos(J)*.165),Z.castShadow=!0,L.add(Z),u(V%2?c.gloss:c.white,Math.sin(J)*.17,.2,Math.cos(J)*.17,.024,.024,.024,L)}}}let rt=new At;n.add(rt);let Kt=new kt(new ai(1.5,1.56,.1,96),new sn({color:1776158,roughness:.5,metalness:.3}));Kt.position.y=-.055,Kt.receiveShadow=!0,rt.add(Kt);let Pt=new kt(new ln(1.5,.02,12,140),new sn({color:9437190,emissive:16713744,emissiveIntensity:1}));Pt.rotation.x=Math.PI/2,Pt.position.y=-.004,rt.add(Pt);let Ht=new sn({color:4868174,roughness:.5}),Re=new sn({color:9437190,emissive:16713744,emissiveIntensity:.9,roughness:.4}),vt=[];for(let g=0;g<60;g++){let y=g/60*Math.PI*2,I=g%5?.06:.11,C=new kt(new wn(g%5?.014:.028,.01,I),Ht);C.position.set(Math.sin(y)*(1.43-I/2),.001,Math.cos(y)*(1.43-I/2)),C.rotation.y=y,rt.add(C),vt.push(C)}t.bare&&(rt.visible=!1);function $t(g){let y=(C,T)=>{let N=new kn;return C.forEach(([L,R],V)=>N[V?"lineTo":"moveTo"](L,R)),new kt(new Zn(N,{depth:.12,bevelEnabled:!1}),T)},I=g==="sleep"?1+Math.round(nt.full*2)+1:g==="doze"?1:0;for(let C=0;C<I;C++){let T=y([[-.5,.5],[.5,.5],[.5,.28],[-.16,-.26],[.5,-.26],[.5,-.5],[-.5,-.5],[-.5,-.28],[.16,.26],[-.5,.26]],c.speed);T.userData={z:C/I,s:.2},Q.add(T)}if(g==="none"){let C=new At;_(c.spark,[[-.5,.45,0],[-.3,.85,0],[.15,.92,0],[.48,.58,0],[.28,.15,0],[0,-.1,0],[0,-.38,0]],.11,C),u(c.spark,0,-.78,0,.14,.14,.14,C),C.position.set(.78,1.95,.2),C.scale.setScalar(.19),C.userData={s:.19},Q.add(C)}if(g==="cheer")for(let[C,T,N]of[[1.2,1.98,.17],[1.44,1.66,.1],[-1.26,1.86,.13]]){let L=new kn;for(let V=0;V<8;V++){let J=V*Math.PI/4,Z=V%2?.3:1;L[V?"lineTo":"moveTo"](Math.sin(J)*Z,Math.cos(J)*Z)}let R=new kt(new Zn(L,{depth:.1,bevelEnabled:!1}),c.spark);R.position.set(C,T,.2),R.userData={s:N},Q.add(R)}if(g==="hungry"){let C=new At;for(let[N,L,R]of[[0,0,.3],[-.3,-.34,.075],[-.42,-.5,.042]])u(c.white,N,L,-.05,R*1.12,R,.02,C).castShadow=!1;let T=new At;T.rotation.z=-.6,T.position.set(-.02,.02,.03),C.add(T),u(c.crisp,0,.05,0,.1,.125,.05,T),m(c.cream,0,-.12,0,.022,.022,.14,T);for(let N of[1,-1])u(c.cream,N*.02,-.19,0,.027,.027,.027,T);C.position.set(1.12,1.98,.2),C.userData={s:1},Q.add(C)}if(g==="dance")for(let C=0;C<4;C++){let T=new At;u(c.heart,0,0,0,.075,.055,.03,T,[0,0,.4]),x(c.heart,.06,.15,0,.022,.3,.022,T),x(c.heart,.11,.28,0,.12,.05,.022,T,[0,0,-.35]),T.userData={note:C/4,s:1},Q.add(T)}if(g==="run")for(let[C,T]of[[1.25,.26],[1.02,.34],[.8,.22]]){let N=new kt(new wn(T,.035,.02),c.speed);N.position.set(-1.2,C,.2),N.userData={line:C},Q.add(N)}}let he=g=>g>=6&&g<17?"day":g>=17&&g<19?"dusk":"night",de={bedroom(g,y,I){let C=(st,bt=.8,ae)=>h(st,bt,ae),T=y==="night",N=y==="dusk",L=-.11,R=-2.7,V=(st,bt=1)=>new sn({color:0,emissive:st,emissiveIntensity:bt}),J=C(8014640,.6),Z=C(4926752,.65),ut=C(15327187,.85),pt=C(9244694,.9),It=C(10820128,.9),gt=C(3814969,.9),Ot=C(15920872,.8),re=x(C(6968919,.95),0,2.6,R-.05,16,5.6,.1,g);re.castShadow=!1,x(C(4404794,.9),0,.42,R+.02,16,1.06,.05,g),x(Z,0,.97,R+.05,16,.07,.09,g),x(Z,0,L+.09,R+.05,16,.18,.08,g);for(let st=-10;st<=10;st++)x(C(3747121,.9),st*.78,.44,R+.055,.03,.92,.02,g);for(let st=0;st<17;st++){let bt=R+.2+st*.4,ae=x(C([7161137,7686965,6504493,7358515][st%4],.55),0,L-.03,bt,16,.06,.394,g);ae.castShadow=!1;for(let me=-3;me<=3;me++)x(Z,me*2.3+st%3*.77,L+.001,bt,.012,.004,.39,g).castShadow=!1}let ne=C(3813942,.95),Et=m(ne,0,L+.012,-.05,2.25,2.25,.024,g,null,72);Et.castShadow=!1;for(let[st,bt]of[[2.12,ut],[1.9,pt]]){let ae=new kt(new ln(st,.022,8,90),bt);ae.rotation.x=Math.PI/2,ae.position.set(0,L+.026,-.05),ae.scale.z=.3,ae.receiveShadow=!0,g.add(ae)}let ie=m(new Rn({color:787718,transparent:!0,opacity:.55}),0,L+.03,0,1.68,1.68,.004,g,null,64);ie.castShadow=!1;let X=new At;X.position.set(-1.38,2.02,R+.03),g.add(X);let xt={day:[9425141,14151935],dusk:[15764043,16763274],night:[726068,1911900]}[y];x(V(xt[0],T?.8:1),0,.33,0,1.36,.7,.02,X),x(V(xt[1],T?.8:1),0,-.33,0,1.36,.64,.02,X);let zt=u(V(T?16774088:N?16769162:16773808,1.5),T?.34:-.34,T?.36:N?-.2:.34,.02,.135,.135,.01,X);if(zt.castShadow=!1,T){u(V(726068,.8),.41,.4,.035,.115,.115,.01,X);for(let st=0;st<16;st++)u(V(16777215,1.3),-.62+(Math.sin(st*12.99)*43758.5%1+1)%1*1.24,-.12+(Math.sin(st*78.23)*12345.6%1+1)%1*.74,.022,.009+st%3*.004,.009+st%3*.004,.004,X)}else for(let[st,bt,ae]of[[.28,.3,.15],[.44,.26,.11],[.13,.25,.1],[-.3,-.02,.1],[-.17,-.05,.08]])u(V(N?16767408:16777215,1.1),st,bt,.022,ae*1.5,ae*.7,.01,X);for(let[st,bt,ae]of[[-.46,-.52,.22],[-.12,-.55,.2],[.22,-.52,.24],[.52,-.54,.19]])u(V(T?793116:N?7031344:6265426,.8),st,bt,.03,ae,ae*.62,.01,X);x(Ot,0,.71,.05,1.56,.09,.12,X),x(Ot,0,-.7,.07,1.62,.1,.2,X);for(let st of[-.73,0,.73])x(Ot,st,0,.05,st?.09:.05,1.4,.1,X);x(Ot,0,.02,.05,1.4,.05,.08,X);let De=m(Z,0,.9,.14,.025,.025,2.1,X,[0,0,Math.PI/2]);for(let st of[1,-1]){u(Z,st*1.06,.9,.14,.05,.05,.05,X);for(let bt=0;bt<5;bt++)m(pt,st*(.66+bt*.085),.09,.14+bt%2*.05,.062,.072,1.62,X,null,14);x(c.gold,st*.84,-.18,.21,.42,.05,.05,X)}let Wt=new At;Wt.position.set(2.05,L,-1.78),g.add(Wt),x(J,0,.24,0,2.9,.26,1.42,Wt);for(let st of[-1.38,1.38])for(let bt of[-.62,.62])m(Z,st,.06,bt,.05,.04,.12,Wt);x(J,1.46,.72,0,.12,1.25,1.46,Wt),x(J,-1.46,.4,0,.1,.55,1.46,Wt),x(Ot,0,.47,0,2.76,.22,1.34,Wt),u(Ot,1.02,.66,.06,.3,.14,.5,Wt),u(ut,.84,.72,.22,.22,.13,.32,Wt,[0,0,.5]);let Xe=x(pt,-.42,.52,.01,1.92,.22,1.42,Wt);for(let st=0;st<6;st++)u(It,-1.25+st*.33,.62,.02,.2,.045,.7,Wt);x(ut,.5,.6,.01,.2,.09,1.43,Wt),f(Ot,-.35,.47,.73,.15,Wt),f(Ot,-1,.47,.73,.1,Wt,[0,0,.4]),f(Ot,.22,.47,.73,.1,Wt,[0,0,-.4]);let He=new At;He.position.set(-2.02,L,-2.1),g.add(He),x(J,0,.36,0,.74,.62,.56,He),x(Z,0,.69,0,.82,.05,.62,He);for(let st of[.5,.24])x(C(9066296,.6),0,st,.285,.64,.21,.02,He),u(c.gold,0,st,.31,.03,.03,.03,He);m(c.gold,-.12,.74,0,.11,.13,.04,He),m(c.gold,-.12,.9,0,.018,.018,.3,He);let Oe=new kt(new ai(.15,.26,.3,28,1,!0),new sn({color:16768942,emissive:16757850,emissiveIntensity:y==="day"?.25:1.5,side:yn}));Oe.position.set(-.12,1.14,0),He.add(Oe),u(V(16769704,y==="day"?.6:2.5),-.12,1.1,0,.06,.06,.06,He),u(c.gloss,.22,.8,.1,.095,.095,.05,He),u(Ot,.22,.8,.135,.075,.075,.025,He),x(c.black,.22,.815,.162,.008,.045,.004,He),x(c.black,.237,.8,.162,.038,.008,.004,He);for(let st of[1,-1])u(c.gold,.22+st*.06,.895,.1,.035,.028,.03,He);let ke=(st,bt,ae,me,cn,Gn)=>{let Tn=new At;return Tn.position.set(st,bt,R+.05),g.add(Tn),x(cn,0,0,0,ae,me,.05,Tn),x(Gn,0,0,.02,ae-.1,me-.1,.03,Tn),Tn},Ke=ke(1.28,2.1,.78,1,Z,C(15721686));f(c.gloss,0,.12,.04,.27,Ke),x(c.black,0,-.3,.04,.44,.045,.01,Ke),x(gt,0,-.38,.04,.3,.03,.01,Ke);let tn=ke(2.06,2.38,.5,.5,c.gold,C(9244694));u(Ot,0,-.02,.03,.15,.14,.01,tn);for(let st of[1,-1])u(Ot,st*.1,.12,.03,.05,.08,.01,tn,[0,0,-st*.3]);for(let st of[1,-1])u(c.black,st*.05,.01,.045,.018,.022,.006,tn);u(c.black,0,-.05,.045,.025,.018,.006,tn);let Ze=new At;Ze.position.set(2.12,1.72,R+.18),g.add(Ze),x(J,0,0,0,.86,.05,.28,Ze),m(c.gold,-.24,.1,0,.07,.05,.05,Ze),m(c.gold,-.24,.17,0,.018,.018,.12,Ze),m(c.gold,-.24,.28,0,.095,.045,.14,Ze);for(let st of[1,-1]){let bt=new kt(new ln(.042,.01,8,20),c.gold);bt.position.set(-.24+st*.1,.28,0),Ze.add(bt)}for(let st=0;st<4;st++)x([It,ut,gt,C(10254908)][st],.06+st*.062,.15-st%2*.02,0,.05,.25-st%2*.04,.18,Ze,st===3?[0,0,-.16]:null);let se=[];for(let st=0;st<=26;st++){let bt=-6.5+st*.5;se.push([bt,3.02-.16*Math.abs(Math.sin(st*Math.PI/4)),R+.1])}_(c.black,se,.01,g);for(let st=1;st<26;st++)u(V([16764794,16747114][st%2],y==="day"?.7:2.2),se[st][0],se[st][1]-.07,R+.11,.036,.05,.036,g).castShadow=!1;let Yt=new At;Yt.position.set(1.98,L+.07,-.62),Yt.rotation.y=.5,g.add(Yt),m(ut,0,0,0,.045,.045,.3,Yt,[0,0,Math.PI/2]);for(let st of[1,-1])for(let bt of[1,-1])u(ut,st*.16,0,bt*.05,.065,.06,.06,Yt);let _e=u(C(13229086,.8),-2.16,L+.15,-.72,.15,.15,.15,g),xe=new kt(new ln(.151,.01,8,40),Ot);xe.position.copy(_e.position),xe.rotation.set(.6,.5,0),g.add(xe);let Jt=new At;Jt.position.set(-3.75,L,-2.35),g.add(Jt),x(Z,0,1.15,-.16,1.5,2.3,.05,Jt);for(let st of[-.75,.75])x(J,st,1.15,0,.06,2.3,.42,Jt);for(let st=0;st<5;st++)if(x(J,0,.04+st*.56,0,1.5,.05,.42,Jt),st<4)for(let bt=0;bt<9-st;bt++){let ae=.3+(bt*7+st*3)%5*.028;x([pt,ut,gt,C(9071162),C(3559531),It][(bt+st*2)%6],-.62+bt*.105,.07+st*.56+ae/2,.02,.085,ae,.28,Jt)}u(c.gloss,.48,.07+3*.56+.13,.05,.13,.13,.13,Jt),Vt(C(14180378),.14,(()=>{let st=new At;return st.position.set(.5,.07+2*.56+.15,.05),Jt.add(st),st})(),c.line);let ue=(st,bt,ae)=>{let me=new At;me.position.set(st,L,bt),me.scale.setScalar(ae),g.add(me),m(C(14275272),0,.22,0,.26,.19,.44,me),m(Z,0,.44,0,.23,.23,.02,me);for(let cn=0;cn<11;cn++){let Gn=cn*2.4,Tn=.3+cn%4*.11;u(cn%2?C(3107628,.6):C(4162872,.6),Math.cos(Gn)*Tn*.62,.7+Tn*.9+cn%3*.1,Math.sin(Gn)*Tn*.5,.1,.3,.035,me,[Math.sin(Gn)*.7,-Gn,-Math.cos(Gn)*.8])}};ue(-2.78,-2.25,.95),ue(6.1,-2.1,1.15);let fe=new At;fe.position.set(4.75,L,-2.15),g.add(fe),x(J,0,.92,0,1.7,.07,.72,fe);for(let st of[-.76,.76])x(Z,st,.45,0,.08,.9,.64,fe);x(c.black,0,1.36,-.16,.82,.5,.04,fe),x(V(8000024,.8),0,1.36,-.135,.76,.44,.01,fe),f(Ot,0,1.35,-.125,.11,fe),m(c.black,0,1.03,-.16,.03,.03,.18,fe),x(gt,0,.97,.14,.56,.02,.18,fe),m(c.gloss,.56,1.03,.1,.055,.045,.13,fe);let $e=ke(4.75,2.45,1.1,.62,Z,gt);for(let st=0;st<3;st++)u(st===1?c.gold:ut,-.32+st*.32,0,.03,.11,.11,.012,$e);let Qt=new At;Qt.position.set(-5.6,L,R+.06),g.add(Qt),x(Z,0,1.45,0,1.3,2.95,.08,Qt),x(C(9066296,.6),0,1.43,.03,1.1,2.78,.07,Qt);for(let st of[2.05,.8])x(J,0,st,.07,.8,st>1?1:.95,.03,Qt);u(c.gold,.44,1.38,.12,.05,.05,.05,Qt),I.hemi.intensity={day:.95,dusk:.6,night:.42}[y],I.key.intensity={day:1.5,dusk:1.1,night:.55}[y],I.key.color.set({day:16774370,dusk:16757370,night:10335487}[y]);let Ee=new Gi(16756832,y==="day"?1.2:7,6,1.6);Ee.position.set(-2.05,1.25,-1.75),g.add(Ee);let Be=new Gi(16751200,y==="day"?.6:3.2,8,1.6);Be.position.set(1.6,2.7,-1.6),g.add(Be)}},Gt=new zi,Ce=new At;Gt.add(Ce),Gt.environment=n.environment,Gt.environmentIntensity=.28;let ce={hemi:new er(16771548,4861738,.8),key:new Wi(16777215,1.2)};ce.key.position.set(-2.4,5.5,5.5),ce.key.castShadow=!0,ce.key.shadow.mapSize.set(1024,1024),ce.key.shadow.radius=6,ce.key.shadow.bias=-.001,ce.key.shadow.normalBias=.03,Object.assign(ce.key.shadow.camera,{left:-7,right:7,top:5,bottom:-4,near:.5,far:16}),Gt.add(ce.hemi,ce.key);let Ne=null,k="",Ct=null,it=null,dt=()=>Ne?`${Ne}|${he(it??new Date().getHours())}|${i.width}x${i.height}`:"";function Ft(){let g=dt();if(g===k)return;let y=k.split("|"),I=g.split("|");if(k=g,!g){n.background=null,Ct?.dispose(),Ct=null;return}(y[0]!==I[0]||y[1]!==I[1]||!Ce.children.length)&&(Zt(Ce),de[Ne](Ce,I[1],ce)),Ct?.dispose(),Ct=new zn(i.width,i.height,{type:e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")?Xi:Bn,samples:4}),e.setRenderTarget(Ct),e.render(Gt,r),e.setRenderTarget(null),n.background=Ct.texture}let Lt=[];for(let g=0;g<46;g++){let y=new kt(new wn(.05,.008,.03),new sn({color:[14426920,16119286,15778666,9276820][g%4],roughness:.5}));y.visible=!1,n.add(y),Lt.push({c:y,v:new B,r:new B,t:0})}let ee={form:3,fat:.5,m:.4,act:null,full:0},be=null,Ve=t.yaw??null,Ie=0,Fe=null,ye=0,Yi=0,Pn=0,En=!1,ze=null,bi=2,Ln=!1,Mn=0,oi=0,ci=t.dpr||2,Is=!0,Zi=!1,Ps=()=>{let g=i.clientWidth,y=i.clientHeight;if(!g||!y)return;let I=Math.min(ci,devicePixelRatio||1);e.setPixelRatio(I),e.setSize(g,y,!1),r.aspect=g/y,r.updateProjectionMatrix(),Mn=0},nr=g=>g<.5?2*g*g:1-(-2*g+2)**2/2,Ls={jump:.95,flex:1.9,dance:2.6,spin:1.2,wave:1.9,grow:1.5,morph:1.3,eat:2.6};function w(g=Lt.length){for(let y of Lt.slice(0,g))y.c.visible=!0,y.t=1.6+Math.random()*.9,y.c.position.set((Math.random()-.5)*.5,2.3,(Math.random()-.5)*.5),y.v.set((Math.random()-.5)*3,2+Math.random()*2.2,(Math.random()-.5)*3),y.r.set(Math.random()*9,Math.random()*9,Math.random()*9)}function H(g){Ln||ze?.k==="morph"||(["sleep","doze","full"].includes(nt?.act)?g="grow":nt?.act?g=g==="morph"?g:"jump":g==="flex"&&nt?.form>=4&&(g="eat"),ze={k:g,t:0,d:Ls[g]||1},qt())}let j=()=>{let g=be?.form!==ee.form,y=be&&be.act!==ee.act;be={form:ee.form,fat:ee.fat,act:ee.act,full:ee.full},wt(be.form,be.fat,ee.m,be.act,be.full),(g||y)&&!Zi&&(Ve=t.yaw??(be.act?lt[be.act]??.42:St[be.form])),(!Ln||g)&&(Mn=Mn||0)},et=()=>!be||be.form!==ee.form||Math.abs(be.fat-ee.fat)>.02||be.act!==ee.act||Math.abs(be.full-ee.full)>.1;function G(g){ye+=g,b.value=Ln?0:ye;let y=Ln?0:1;be||j(),et()&&!ze&&(Ln?j():ze={k:"morph",t:0,d:Ls.morph});let I=0,C=0,T=0,N=0,L=0,R=0,V=.03+.03*Math.sin(ye*(nt.form===1?9:3.4))*y,J=1,Z=nt.form>=4&&!nt.act?Math.max(0,Math.sin(ye*.55))**6*y:0,ut=1,pt=0;if(ze){ze.t+=g;let X=Hn(ze.t/ze.d,0,1),xt=Math.sin(X*Math.PI);if(ze.k==="jump"){let zt=Hn((X-.2)/.55,0,1);I=.42*4*zt*(1-zt),C=X<.2?-.1*Math.sin(X/.2*Math.PI):X>.75?-.12*Math.sin((X-.75)/.25*Math.PI):.04,N=-.12*Math.sin(zt*Math.PI*2),V=.2,J=3}if(ze.k==="flex"&&(pt=xt,C=.03*Math.sin(ze.t*11)*xt),ze.k==="dance"){let zt=ze.t*8.5;T=.09*Math.sin(zt)*xt,I=.09*Math.abs(Math.sin(zt))*xt,L=.4*Math.sin(zt/2)*xt,V=.15,J=3}ze.k==="spin"&&(L=nr(X)*Math.PI*2,I=.12*xt),ze.k==="wave"&&(R=xt,V=.14,J=2.5),ze.k==="eat"&&(Z=Math.max(Z,Le(0,.2,X)*Le(1,.8,X))),ze.k==="grow"&&(C=.05*Math.sin(ze.t*16)*(1-X)),ze.k==="morph"&&(L=nr(X)*Math.PI*4,ut=1-.3*Math.exp(-(((X-.5)/.16)**2)),I=.25*xt,X>=.5&&!ze.l&&(ze.l=1,j(),w(22))),X>=1&&(ze=null)}let It=nt.act?9:nt.form,gt=Math.sin(ye*(nt.act==="sleep"?1.5:2.1))*y,Ot=nt.body;at.position.y=I,at.rotation.set(N,L,T),at.scale.setScalar(ut),nt.props.scale.setScalar(ut<.99?Math.max(.01,2*ut-1):1),Ot.scale.set(1+.006*gt-C*.4,1+.008*gt+C,1+.008*gt-C*.4);let re=[0,0,0],ne=null;if(nt.act&&(ne=mt(ye,g,y),re=ne.hr||re,V=(ne.mo??.04)+(y&&!ne.slow?.02*Math.sin(ye*5):0),ne.breathe&&Ot.scale.set(1+ne.breathe*.6,1,1+ne.breathe*1.6),(ne.slow||ne.tail)&&(J=.25),R)){let X=nt.limbs[0];X.w.rotation.z+=.3*Math.sin(ye*10)*R}if(It===1){let X=ye*8.5*y+.9;Ot.position.y=.07+.05*Math.abs(Math.sin(X)),Ot.rotation.x=.025*Math.sin(X*2);for(let xt of nt.limbs)xt.rotation.x=.62*Math.sin(X+xt.userData.ph)*(xt.userData.front?1:-1)*(xt.userData.front?1:.85);re=[.03*Math.sin(X*2),0,0]}if(It===3){let X=y*.5*(1-Math.cos(ye*1.9));Ot.position.y=.045-.15*X,Ot.rotation.x=-.02*X;for(let xt of nt.limbs)xt.position.y0??=xt.position.y,xt.scale.y=1-.15*X/(xt.userData.front?.68:.63);re=[-.07*X,0,0]}if(It===0&&(re=[.02*gt,.16*Math.sin(ye*.7)*y,.05*Math.sin(ye*1.1)*y]),It===2&&(Ot.scale.x+=.035*pt+.01*gt,Ot.scale.z+=.03*pt,re=[-.05*pt,.06*Math.sin(ye*.8)*y,0]),It===4||It===5){re=[-.05+.05*Z,.03*Math.sin(ye)*y,.05*Math.sin(ye*1.7)*y];let[X,xt]=nt.limbs;X.rotation.set(-.55*Z-.25*R,-.35*Z*(It===5?1:.9),.25*R*Math.sin(ye*9)),It===5&&(xt.rotation.x=-.06*Math.sin(ye*1.7)*y),Z>.5&&(V=.1*Math.abs(Math.sin(ye*12))),nt.limbs[2].rotation.x=.05*Math.sin(ye*2.3)*y,nt.limbs[3].rotation.x=.05*Math.sin(ye*2.3+1.5)*y}else if(It!==9)if(R&&It!==3){let X=nt.limbs[0];X.rotation.x=-1.25*R+0,X.rotation.z=.25*Math.sin(ye*10)*R}else It!==1&&(nt.limbs[0].rotation.x=0,nt.limbs[0].rotation.z=0);ne?nt.headG.rotation.set(...re):nt.headG.rotation.set(re[0]+(It>=4?-.06:0),re[1]+[-.28,-.24,-.16,-.34,-.04,-.02][It],re[2]+(It<4?.05:.02)),nt.head.jaw.rotation.x=V,nt.tail.rotation.z=.16*Math.sin(ye*5*(J>1?2:1))*y*Math.min(2,J),nt.tail.rotation.y=.12*Math.sin(ye*3.1)*y,bi-=g,bi<-.13&&(bi=2+Math.random()*3.5);for(let X of nt.head.eyes)X.scale.y=bi<0&&y?.1:.84;Q.children.forEach((X,xt)=>{let zt=X.userData,De=zt.s;if(zt.z!=null){let Wt=(ye*.28*y+zt.z+.15)%1,Xe=nt.act==="sleep";X.position.set((Xe?-.55:.42)+.42*Wt+.05*Math.sin(ye*2+xt),(Xe?1.25:1.75)+.85*Wt,.3),X.scale.setScalar(.09+.15*Wt),X.rotation.z=.25*Math.sin(ye*1.4+xt*2),X.visible=Wt>.05&&Wt<.96;return}if(zt.note!=null){let Wt=(ye*.4*y+zt.note+.1)%1;X.position.set((xt%2?1:-1)*(.95+.25*Wt)+.06*Math.sin(ye*4+xt),.9+1*Wt,.3),X.scale.setScalar(Math.sin(Wt*Math.PI)*.95+.05),X.rotation.z=.2*Math.sin(ye*5+xt);return}if(zt.line){X.visible=Math.abs(Math.sin(Ve))>.25,X.position.x=-Math.sign(Math.sin(Ve)||1)*(1.15+.18*((ye*2.4+xt*.33)%1));return}X.scale.setScalar(De*(1+(De===1&&It===9?.03:.14)*Math.sin(ye*3.2+xt*1.7)*y)),It===1&&(X.visible=Math.abs(Math.sin(Ve))>.25,X.position.x=-Math.sign(Math.sin(Ve)||1)*(1.26+.1*((ye*2.2+xt*.33)%1)))}),Q.visible=ut>.97,Fe||(Ie*=Math.exp(-g*2.3),Ve+=Ie*g),K.rotation.y=Ve,rt.rotation.y=Ve;for(let X of Lt)X.c.visible&&(X.t-=g,X.v.y-=5.5*g,X.v.multiplyScalar(1-g*.9),X.c.position.addScaledVector(X.v,g),X.c.rotation.set(X.r.x*ye,X.r.y*ye,X.r.z),(X.t<0||X.c.position.y<0)&&(X.c.visible=!1));let Et=Math.tan(r.fov*Math.PI/360),ie=Math.max(1.72/Et,1.6/(Et*r.aspect))*(t.zoom||1);Mn=Mn?ve(Mn,ie,1-Math.exp(-g*4)):ie,r.position.set(0,1.2+Mn*.13,Mn),r.lookAt(0,1.2,0),(Ne||k)&&(r.updateMatrixWorld(),Ft()),e.render(n,r),Is&&(Is=!1,t.onReady?.())}let Mt=()=>ze||Fe||Math.abs(Ie)>.02||et()||Lt.some(g=>g.c.visible);function Ut(g){if(Pn=0,!En)return;let y=g-Yi;if(y<(Mt()?14:31)){Pn=requestAnimationFrame(Ut);return}if(Yi=g,oi=y>42&&y<400?oi+1:Math.max(0,oi-2),oi>20)if(oi=0,F.k)ci>1.25&&(ci=1.25,a.shadow.mapSize.set(512,512),a.shadow.map?.dispose(),a.shadow.map=null,Ps());else{F.k=.6;for(let I of O)I.lod(.6)}G(Math.min(ze?.14:.05,y/1e3)),(!Ln||Mt())&&(Pn=requestAnimationFrame(Ut))}function qt(){En&&!Pn&&(Pn=requestAnimationFrame(Ut))}i.style.touchAction="pan-y",i.addEventListener("pointerdown",g=>{Fe={x:g.clientX,y:g.clientY,yaw:Ve,t:performance.now(),m:0,px:g.clientX,pt:performance.now()},Ie=0,i.setPointerCapture(g.pointerId),qt()}),i.addEventListener("pointermove",g=>{if(!Fe)return;let y=g.clientX-Fe.x,I=performance.now();Fe.m=Math.max(Fe.m,_n(y,g.clientY-Fe.y)),Fe.m>8&&(Zi=!0),Ve=Fe.yaw+y*.011;let C=(g.clientX-Fe.px)*.011/Math.max(.008,(I-Fe.pt)/1e3);Ie=ve(Ie,Hn(C,-14,14),.5),Fe.px=g.clientX,Fe.pt=I,qt()});let jt=g=>{if(!Fe)return;let y=g.type==="pointerup"&&Fe.m<8&&performance.now()-Fe.t<450;(performance.now()-Fe.pt>90||Ln)&&(Ie=0),Fe=null,y&&t.onTap?.(),qt()};i.addEventListener("pointerup",jt),i.addEventListener("pointercancel",jt),i.addEventListener("keydown",g=>{(g.key==="ArrowLeft"||g.key==="ArrowRight")&&(g.preventDefault(),Zi=!0,Ve+=g.key==="ArrowLeft"?-.3:.3,qt()),(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),t.onTap?.())});let pe=new ResizeObserver(()=>{Ps(),qt()});return pe.observe(i),Ps(),{play:H,party:w,show(g){En=g,Yi=performance.now(),g?qt():Pn&&(cancelAnimationFrame(Pn),Pn=0)},set(g){if(g.form!=null&&(ee.form=Hn(Math.round(g.form),0,5)),g.fat!=null&&(ee.fat=Hn(g.fat,0,1)),g.m!=null&&(ee.m=g.m),g.act!==void 0&&(ee.act=ct[g.act]?g.act:null),g.full!=null&&(ee.full=Hn(g.full,0,1)),g.room!==void 0&&(Ne=de[g.room]?g.room:null),g.hour!==void 0&&(it=g.hour),g.still!=null&&(Ln=g.still),g.now&&(ze=null,j()),g.acc){let y=!1;for(let I in Rt){let C=g.acc.includes(I)?1:0;Rt[I]!==C&&(Rt[I]=C,y=!0)}y&&ft()}g.part!=null&&vt.forEach((y,I)=>{y.material=I<Math.round(g.part*60)?Re:Ht}),qt()},info:()=>({...e.info.render}),frame(g={}){return g.yaw!=null&&(Ve=g.yaw),g.t!=null&&(ye=g.t),g.move&&(ze={k:g.move,t:g.at,d:Ls[g.move]}),G(1e-4),be.form},dispose(){En=!1,Ct?.dispose(),pe.disconnect(),e.dispose()}}}export{F0 as createAvatar};
