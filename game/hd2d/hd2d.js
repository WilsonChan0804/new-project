var Yu=0,Jc=1,Zu=2;var ps=1,Ju=2,or=3,Ki=0,En=1,rn=2,Ii=0,ar=1,Zn=2,$c=3,Kc=4,$u=5;var ms=100,Ku=101,Qu=102,ju=103,ef=104,tf=200,nf=201,sf=202,rf=203,Qc=204,jc=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,ya=0,va=1,Ma=2,Ws=3,Sa=4,ba=5,Ea=6,Ta=7,eh=0,mf=1,gf=2,hi=0,fo=1,po=2,mo=3,gs=4,go=5,_o=6,xo=7;var th=300,_s=301,lr=302,el=303,tl=304,Xs=1e3,si=1001,wa=1002,kt=1003,_f=1004;var yo=1005;var bn=1006,nl=1007;var Li=1008;var wn=1009,nh=1010,ih=1011,cr=1012,il=1013,Jn=1014,$n=1015,hn=1016,sl=1017,rl=1018,xs=1020,sh=35902,rh=35899,oh=1021,ah=1022,Kn=1023,Ai=1026,Di=1027,lh=1028,ol=1029,Qi=1030,al=1031;var ll=1033,vo=33776,Mo=33777,So=33778,bo=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,_l=37489,Eo=37490,xl=37491,yl=37808,vl=37809,Ml=37810,Sl=37811,bl=37812,El=37813,Tl=37814,wl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,To=36285,Bl=36286;var Dr=2300,Aa=2301,ga=2302,Oc=2303,Bc=2400,zc=2401,kc=2402;var xf=3200;var zl=0,yf=1,Ni="",zt="srgb",Nr="srgb-linear",Ur="linear",gt="srgb";var _a=7680;var vf=519,Mf=512,Sf=513,bf=514,ch=515,Ef=516,Tf=517,hh=518,uh=519,fh=35044;var dh="300 es",Fn=2e3,qs=2001;function np(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ip(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){let n=Ys("canvas");return n.style.display="block",n}var hu={},Zs=null;function Fr(...n){let e="THREE."+n.shift();Zs?Zs("log",e,...n):console.log(e,...n)}function Af(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Af(n);let e="THREE."+n.shift();if(Zs)Zs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Af(n);let e="THREE."+n.shift();if(Zs)Zs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Rr(...n){let e=n.join(" ");e in hu||(hu[e]=!0,Je(...n))}function Rf(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Cf={[ya]:ya,[Ma]:Ea,[Sa]:Sa,[Ws]:ba,[va]:va,[Ea]:Ma,[Ta]:Ta,[ba]:Ws},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Cr=Math.PI/180,Js=180/Math.PI;function Ui(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function sp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function rp(n,e,t){return n!==e?(t-n)/(e-n):0}function Pr(n,e,t){return(1-t)*n+t*e}function op(n,e,t,i){return Pr(n,e,1-Math.exp(-t*i))}function ap(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function lp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function up(n,e){return n+Math.random()*(e-n)}function fp(n){return n*(.5-Math.random())}function dp(n){n!==void 0&&(uu=n);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pp(n){return n*Cr}function mp(n){return n*Js}function gp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function _p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xp(n,e,t,i,s){let o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+i)/2),h=r((e+i)/2),f=o((e-i)/2),u=r((e-i)/2),d=o((i-e)/2),p=r((i-e)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gh(n,e){if(e.constructor===Float32Array)return n;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _h(n,e){if(e.constructor===Float32Array)return n;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var xh={DEG2RAD:Cr,RAD2DEG:Js,generateUUID:Ui,clamp:ht,euclideanModulo:ph,mapLinear:sp,inverseLerp:rp,lerp:Pr,damp:op,pingpong:ap,smoothstep:lp,smootherstep:cp,randInt:hp,randFloat:up,randFloatSpread:fp,seededRandom:dp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:_p,floorPowerOfTwo:mh,setQuaternionFromProperEuler:xp,normalize:_h,denormalize:gh},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=o[r+0],d=o[r+1],p=o[r+2],g=o[r+3];if(f!==g||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*g;m<0&&(u=-u,d=-d,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);_=Math.sin(_*v)/w,a=Math.sin(a*v)/w,l=l*_+u*a,c=c*_+d*a,h=h*_+p*a,f=f*_+g*a}else{l=l*_+u*a,c=c*_+d*a,h=h*_+p*a,f=f*_+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=o[r],u=o[r+1],d=o[r+2],p=o[r+3];return e[t]=a*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-a*d,e[t+2]=c*p+h*d+a*u-l*f,e[t+3]=h*p-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(o/2),u=l(i/2),d=l(s/2),p=l(o/2);switch(r){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(r-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(o-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(r-s)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*i),h=2*(a*t-o*s),f=2*(o*i-r*t);return this.x=t+l*c+r*f-a*h,this.y=i+l*h+a*c-o*f,this.z=s+l*f+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new O,fu=new oi,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c)}set(e,t,i,s,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],g=s[0],m=s[3],_=s[6],v=s[1],w=s[4],M=s[7],A=s[2],x=s[5],y=s[8];return o[0]=r*g+a*v+l*A,o[3]=r*m+a*w+l*x,o[6]=r*_+a*M+l*y,o[1]=c*g+h*v+f*A,o[4]=c*m+h*w+f*x,o[7]=c*_+h*M+f*y,o[2]=u*g+d*v+p*A,o[5]=u*m+d*w+p*x,o[8]=u*_+d*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*r-a*c,u=a*l-h*o,d=c*o-r*l,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*r)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*o-a*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(r*t-i*o)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Ke,du=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===gt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===gt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Ur,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var ct=yp();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Es,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Es===void 0&&(Es=Ys("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=wi(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vp=0,$s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(mc(s[r].image)):o.push(mc(s[r]))}else o=mc(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Mp=0,gc=new O,gn=class n extends ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,o=bn,r=Li,a=Kn,l=wn,c=n.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ui(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=th;gn.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(d+1)/2,A=(_+1)/2,x=(h+u)/4,y=(f+g)/4,S=(p+m)/4;return w>M&&w>A?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=x/i,o=y/i):M>A?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=x/s,o=S/s):A<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),i=y/o,s=S/o),this.set(i,s,o,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-g)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new gn({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Ca{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Or=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,o,r,a,l,c,h,f,u,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c,h,f,u,d,p,g,m)}set(e,t,i,s,o,r,a,l,c,h,f,u,d,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=o,_[5]=r,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=u,_[3]=d,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),o=1/Ts.setFromMatrixColumn(e,1).length(),r=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let u=r*h,d=r*f,p=a*h,g=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-g*c,t[9]=-a*l,t[2]=g-u*c,t[6]=p+d*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;t[0]=u+g*a,t[4]=p*a-d,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=d*a-p,t[6]=g+u*a,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;t[0]=u-g*a,t[4]=-r*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*h,t[9]=g-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,d=r*f,p=a*h,g=a*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+g,t[1]=l*f,t[5]=g*c+u,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,d=r*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-u*f,t[8]=p*f+d,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-g*f}else if(e.order==="XZY"){let u=r*l,d=r*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+g,t[5]=r*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,bp)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ki.crossVectors(i,Rn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ki.crossVectors(i,Rn)),ki.normalize(),Vo.crossVectors(Rn,ki),s[0]=ki.x,s[4]=Vo.x,s[8]=Rn.x,s[1]=ki.y,s[5]=Vo.y,s[9]=Rn.y,s[2]=ki.z,s[6]=Vo.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],g=i[6],m=i[10],_=i[14],v=i[3],w=i[7],M=i[11],A=i[15],x=s[0],y=s[4],S=s[8],N=s[12],R=s[1],F=s[5],X=s[9],K=s[13],I=s[2],P=s[6],D=s[10],T=s[14],V=s[3],W=s[7],B=s[11],ee=s[15];return o[0]=r*x+a*R+l*I+c*V,o[4]=r*y+a*F+l*P+c*W,o[8]=r*S+a*X+l*D+c*B,o[12]=r*N+a*K+l*T+c*ee,o[1]=h*x+f*R+u*I+d*V,o[5]=h*y+f*F+u*P+d*W,o[9]=h*S+f*X+u*D+d*B,o[13]=h*N+f*K+u*T+d*ee,o[2]=p*x+g*R+m*I+_*V,o[6]=p*y+g*F+m*P+_*W,o[10]=p*S+g*X+m*D+_*B,o[14]=p*N+g*K+m*T+_*ee,o[3]=v*x+w*R+M*I+A*V,o[7]=v*y+w*F+M*P+A*W,o[11]=v*S+w*X+M*D+A*B,o[15]=v*N+w*K+M*T+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],g=e[7],m=e[11],_=e[15],v=l*d-c*u,w=a*d-c*f,M=a*u-l*f,A=r*d-c*h,x=r*u-l*h,y=r*f-a*h;return t*(g*v-m*w+_*M)-i*(p*v-m*A+_*x)+s*(p*w-g*A+_*y)-o*(p*M-g*x+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-a*c)-i*(o*h-a*l)+s*(o*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],g=e[13],m=e[14],_=e[15],v=t*a-i*r,w=t*l-s*r,M=t*c-o*r,A=i*l-s*a,x=i*c-o*a,y=s*c-o*l,S=h*g-f*p,N=h*m-u*p,R=h*_-d*p,F=f*m-u*g,X=f*_-d*g,K=u*_-d*m,I=v*K-w*X+M*F+A*R-x*N+y*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return e[0]=(a*K-l*X+c*F)*P,e[1]=(s*X-i*K-o*F)*P,e[2]=(g*y-m*x+_*A)*P,e[3]=(u*x-f*y-d*A)*P,e[4]=(l*R-r*K-c*N)*P,e[5]=(t*K-s*R+o*N)*P,e[6]=(m*M-p*y-_*w)*P,e[7]=(h*y-u*M+d*w)*P,e[8]=(r*X-a*R+c*S)*P,e[9]=(i*R-t*X-o*S)*P,e[10]=(p*x-g*M+_*v)*P,e[11]=(f*M-h*x-d*v)*P,e[12]=(a*N-r*F-l*S)*P,e[13]=(t*F-i*N+s*S)*P,e[14]=(g*w-p*A-m*v)*P,e[15]=(h*A-f*w+u*v)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,f=a+a,u=o*c,d=o*h,p=o*f,g=r*h,m=r*f,_=a*f,v=l*c,w=l*h,M=l*f,A=i.x,x=i.y,y=i.z;return s[0]=(1-(g+_))*A,s[1]=(d+M)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(d-M)*x,s[5]=(1-(u+_))*x,s[6]=(m+v)*x,s[7]=0,s[8]=(p+w)*y,s[9]=(m-v)*y,s[10]=(1-(u+g))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Gn.copy(this);let c=1/r,h=1/a,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,t.setFromRotationMatrix(Gn),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=Fn,l=!1){let c=this.elements,h=2*o/(t-e),f=2*o/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(l)p=o/(r-o),g=r*o/(r-o);else if(a===Fn)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===qs)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Fn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),p,g;if(l)p=1/(r-o),g=r/(r-o);else if(a===Fn)p=-2/(r-o),g=-(r+o)/(r-o);else if(a===qs)p=-1/(r-o),g=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ts=new O,Gn=new Tt,Sp=new O(0,0,0),bp=new O(1,1,1),ki=new O,Vo=new O,Rn=new O,mu=new Tt,gu=new oi,Ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ep=0,_u=new O,ws=new oi,vi=new Tt,Wo=new O,vr=new O,Tp=new O,wp=new oi,xu=new O(1,0,0),yu=new O(0,1,0),vu=new O(0,0,1),Mu={type:"added"},Ap={type:"removed"},As={type:"childadded",child:null},_c={type:"childremoved",child:null},en=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Ri,i=new oi,s=new O(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ke}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(vu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wo.copy(e):Wo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(vr,Wo,this.up):vi.lookAt(Wo,vr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(vi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),As.child=e,this.dispatchEvent(As),As.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new O(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=ph(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=xc(r,o,e+1/3),this.g=xc(r,o,e),this.b=xc(r,o,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(o){o!==void 0&&parseFloat(o)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Pf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ct.workingToColorSpace(pn.copy(this),e),Math.round(ht(pn.r*255,0,255))*65536+Math.round(ht(pn.g*255,0,255))*256+Math.round(ht(pn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,o=pn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case i:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-i)/f+2;break;case o:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=zt){ct.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Xo);let i=Pr(Hi.h,Xo.h,t),s=Pr(Hi.s,Xo.s,t),o=Pr(Hi.l,Xo.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new qe;qe.NAMES=Pf;var zr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new O,Mi=new O,yc=new O,Si=new O,Rs=new O,Cs=new O,Su=new O,vc=new O,Mc=new O,Sc=new O,bc=new Lt,Ec=new Lt,Tc=new Lt,Ti=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Vn.subVectors(s,t),Mi.subVectors(i,t),yc.subVectors(e,t);let r=Vn.dot(Vn),a=Vn.dot(Mi),l=Vn.dot(yc),c=Mi.dot(Mi),h=Mi.dot(yc),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(r*h-a*l)*u;return o.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Si.x),l.addScaledVector(r,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return bc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),bc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Tc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(bc,o.x),r.addScaledVector(Ec,o.y),r.addScaledVector(Tc,o.z),r}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),Mi.subVectors(e,t),Vn.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Vn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;Rs.subVectors(s,i),Cs.subVectors(o,i),vc.subVectors(e,i);let l=Rs.dot(vc),c=Cs.dot(vc);if(l<=0&&c<=0)return t.copy(i);Mc.subVectors(e,s);let h=Rs.dot(Mc),f=Cs.dot(Mc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(Rs,r);Sc.subVectors(e,o);let d=Rs.dot(Sc),p=Cs.dot(Sc);if(p>=0&&d<=p)return t.copy(o);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Cs,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Su.subVectors(o,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Su,a);let _=1/(m+g+u);return r=g*_,a=u*_,t.copy(i).addScaledVector(Rs,r).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Wn):Wn.fromBufferAttribute(o,r),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Yo.subVectors(this.max,Mr),Ps.subVectors(e.a,Mr),Is.subVectors(e.b,Mr),Ls.subVectors(e.c,Mr),Gi.subVectors(Is,Ps),Vi.subVectors(Ls,Is),as.subVectors(Ps,Ls);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-as.z,as.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,as.z,0,-as.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-as.y,as.x,0];return!wc(t,Ps,Is,Ls,Yo)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,Ps,Is,Ls,Yo))?!1:(Zo.crossVectors(Gi,Vi),t=[Zo.x,Zo.y,Zo.z],wc(t,Ps,Is,Ls,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new O,new O,new O,new O,new O,new O,new O,new O],Wn=new O,qo=new Xi,Ps=new O,Is=new O,Ls=new O,Gi=new O,Vi=new O,as=new O,Mr=new O,Yo=new O,Zo=new O,ls=new O;function wc(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ls.fromArray(n,o);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wt=new O,Jo=new me,Cp=0,jt=class extends ri{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fh,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_h(e,this.array)}};var Hr=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gr=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pp=new Xi,Sr=new O,Ac=new O,us=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pp.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Ac)),this.expandByPoint(Sr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ip=0,Un=new Tt,Rc=new en,Ds=new O,Cn=new Xi,br=new Xi,Qt=new O,Ct=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?Gr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Ke().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Cn.min,br.min),Cn.expandByPoint(Qt),Qt.addVectors(Cn.max,br.max),Cn.expandByPoint(Qt)):(Cn.expandByPoint(br.min),Cn.expandByPoint(br.max))}Cn.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Qt.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qt.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(e,c),Qt.add(Ds)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new O,l[N]=new O;let h=new O,f=new O,u=new O,d=new me,p=new me,g=new me,m=new O,_=new O;function v(N,R,F){c[N]=c[R]=c[F]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,F),d.fromBufferAttribute(o,N),p.fromBufferAttribute(o,R),g.fromBufferAttribute(o,F),f.sub(h),u.sub(h),p.sub(d),g.sub(d);let X=1/(p.x*g.y-g.x*p.y);isFinite(X)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(X),_.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(X),a[N].add(m),a[R].add(m),a[F].add(m),l[N].add(_),l[R].add(_),l[F].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,R=w.length;N<R;++N){let F=w[N],X=F.start,K=F.count;for(let I=X,P=X+K;I<P;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new O,A=new O,x=new O,y=new O;function S(N){x.fromBufferAttribute(s,N),y.copy(x);let R=a[N];M.copy(R),M.sub(x.multiplyScalar(x.dot(R))).normalize(),A.crossVectors(y,R);let X=A.dot(l[N])<0?-1:1;r.setXYZW(N,M.x,M.y,M.z,X)}for(let N=0,R=i.count;N<R;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new O,o=new O,r=new O,a=new O,l=new O,c=new O,h=new O,f=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let _=0;_<h;_++)u[p++]=c[d++]}return new jt(u,h,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],f=o[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ia=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function bu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ui()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Sn=new O,Vr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_h(e,this.data.array)}},Cc=new O,Lp=new O,Dp=new Ke,Xn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Cc.subVectors(i,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Cc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dp.getNormalMatrix(e),s=this.coplanarPoint(Cc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Np=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=ar,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=jc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Xn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qs=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ns,Er=new O,Us=new O,Fs=new O,Os=new me,Tr=new me,If=new Tt,$o=new O,wr=new O,Ko=new O,Eu=new me,Pc=new me,Tu=new me,Wr=class extends en{constructor(e=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ia(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Vr(i,3,0,!1)),Ns.setAttribute("uv",new Vr(i,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),If.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;Qo($o.set(-.5,-.5,0),Fs,r,Us,s,o),Qo(wr.set(.5,-.5,0),Fs,r,Us,s,o),Qo(Ko.set(.5,.5,0),Fs,r,Us,s,o),Eu.set(0,0),Pc.set(1,0),Tu.set(1,1);let a=e.ray.intersectTriangle($o,wr,Ko,!1,Er);if(a===null&&(Qo(wr.set(-.5,.5,0),Fs,r,Us,s,o),Pc.set(0,1),a=e.ray.intersectTriangle($o,Ko,wr,!1,Er),a===null))return;let l=e.ray.origin.distanceTo(Er);l<e.near||l>e.far||t.push({distance:l,point:Er.clone(),uv:Ti.getInterpolation(Er,$o,wr,Ko,Eu,Pc,Tu,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qo(n,e,t,i,s,o){Os.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Tr.x=o*Os.x-s*Os.y,Tr.y=s*Os.x+o*Os.y):Tr.copy(Os),n.copy(e),n.x+=Tr.x,n.y+=Tr.y,n.applyMatrix4(If)}var Ei=new O,Ic=new O,jo=new O,ea=new O,Xr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ic.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),ea.copy(this.origin).sub(Ic);let o=e.distanceTo(t)*.5,r=-this.direction.dot(jo),a=ea.dot(this.direction),l=-ea.dot(jo),c=ea.lengthSq(),h=Math.abs(1-r*r),f,u,d,p;if(h>0)if(f=r*l-a,u=r*a-l,p=o*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+r*u+2*a)+u*(r*f+u+2*l)+c}else u=o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;else u=-o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-l),o),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-o,-l),o),d=u*(u+2*l)+c):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-l),o),d=-f*f+u*(u+2*l)+c);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ic).addScaledVector(jo,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,o){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-r.x,u=e.y-r.y,d=e.z-r.z,p=t.x-r.x,g=t.y-r.y,m=t.z-r.z,_=i.x-r.x,v=i.y-r.y,w=i.z-r.z,M=Math.abs(l),A=Math.abs(c),x=Math.abs(h),y,S,N,R,F,X,K,I,P,D,T,V;if(M>=A&&M>=x?(N=l,X=f,P=p,V=_,l>=0?(y=c,S=h,R=u,F=d,K=g,I=m,D=v,T=w):(y=h,S=c,R=d,F=u,K=m,I=g,D=w,T=v)):A>=x?(N=c,X=u,P=g,V=v,c>=0?(y=h,S=l,R=d,F=f,K=m,I=p,D=w,T=_):(y=l,S=h,R=f,F=d,K=p,I=m,D=_,T=w)):(N=h,X=d,P=m,V=w,h>=0?(y=l,S=c,R=f,F=u,K=p,I=g,D=_,T=v):(y=c,S=l,R=u,F=f,K=g,I=p,D=v,T=_)),N===0)return null;let W=y/N,B=S/N,ee=1/N,ae=R-W*X,Fe=F-B*X,j=K-W*P,fe=I-B*P,Pe=D-W*V,We=T-B*V,Te=Pe*fe-We*j,Qe=ae*We-Fe*Pe,Bt=j*Fe-fe*ae;if(s){if(Te<0||Qe<0||Bt<0)return null}else if((Te<0||Qe<0||Bt<0)&&(Te>0||Qe>0||Bt>0))return null;let Ye=Te+Qe+Bt;if(Ye===0)return null;let _t=ee*(Te*X+Qe*P+Bt*V);return(Ye>0?_t<0:_t>0)?null:this.at(_t/Ye,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new Tt,cs=new Xr,ta=new us,Au=new O,na=new O,ia=new O,sa=new O,Lc=new O,ra=new O,Ru=new O,oa=new O,Ie=class extends en{constructor(e=new Ct,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){ra.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],f=o[l];h!==0&&(Lc.fromBufferAttribute(f,e),r?ra.addScaledVector(Lc,h):ra.addScaledVector(Lc.sub(t),h))}t.add(ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(o),cs.copy(e.ray).recast(e.near),!(ta.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ta,Au)===null||cs.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(wu.copy(o).invert(),cs.copy(e.ray).applyMatrix4(wu),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=r[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=w;M<A;M+=3){let x=a.getX(M),y=a.getX(M+1),S=a.getX(M+2);s=aa(this,_,e,i,c,h,f,x,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let v=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=aa(this,r,e,i,c,h,f,v,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=r[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=w;M<A;M+=3){let x=M,y=M+1,S=M+2;s=aa(this,_,e,i,c,h,f,x,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let v=m,w=m+1,M=m+2;s=aa(this,r,e,i,c,h,f,v,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Up(n,e,t,i,s,o,r,a){let l;if(e.side===En?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Ki,a),l===null)return null;oa.copy(a),oa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:n}}function aa(n,e,t,i,s,o,r,a,l,c){n.getVertexPosition(a,na),n.getVertexPosition(l,ia),n.getVertexPosition(c,sa);let h=Up(n,e,t,i,na,ia,sa,Ru);if(h){let f=new O;Ti.getBarycoord(Ru,na,ia,sa,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,f,new me)),o&&(h.uv1=Ti.getInterpolatedAttribute(o,a,l,c,f,new me)),r&&(h.normal=Ti.getInterpolatedAttribute(r,a,l,c,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};Ti.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=f}return h}var La=class extends gn{constructor(e=null,t=1,i=1,s,o,r,a,l,c=kt,h=kt,f,u){super(null,r,a,l,c,h,s,o,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=new us,Fp=new me(.5,.5),la=new O,qi=class{constructor(e=new Xn,t=new Xn,i=new Xn,s=new Xn,o=new Xn,r=new Xn){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],f=o[5],u=o[6],d=o[7],p=o[8],g=o[9],m=o[10],_=o[11],v=o[12],w=o[13],M=o[14],A=o[15];if(s[0].setComponents(c-r,d-h,_-p,A-v).normalize(),s[1].setComponents(c+r,d+h,_+p,A+v).normalize(),s[2].setComponents(c+a,d+f,_+g,A+w).normalize(),s[3].setComponents(c-a,d-f,_-g,A-w).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,_-m,A-M).normalize();else if(s[4].setComponents(c-l,d-u,_-m,A-M).normalize(),t===Fn)s[5].setComponents(c+l,d+u,_+m,A+M).normalize();else if(t===qs)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=Fp.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new Tt,Da=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];Cu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix(Cu,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var li=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pu=new Tt,Hc=new Xr,ca=new us,ha=new O,Ci=class extends en{constructor(e=new Ct,t=new li){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=o,e.ray.intersectsSphere(ca)===!1)return;Pu.copy(s).invert(),Hc.copy(e.ray).applyMatrix4(Pu);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let p=u,g=d;p<g;p++){let m=c.getX(p);ha.fromBufferAttribute(f,m),Iu(ha,m,l,s,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let p=u,g=d;p<g;p++)ha.fromBufferAttribute(f,p),Iu(ha,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Iu(n,e,t,i,s,o,r){let a=Hc.distanceSqToPoint(n);if(a<t){let l=new O;Hc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var qr=class extends gn{constructor(e=[],t=_s,i,s,o,r,a,l,c,h){super(e,t,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qn=class extends gn{constructor(e,t,i,s,o,r,a,l,c){super(e,t,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends gn{constructor(e,t,i=Jn,s,o,r,a=kt,l=kt,c,h=Ai,f=1){if(h!==Ai&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yr=class extends Pi{constructor(e,t=Jn,i=_s,s,o,r=kt,a=kt,l,c=Ai){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,o,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ot=class n extends Ct{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,r,o,0),p("z","y","x",1,-1,i,t,-e,r,o,1),p("x","z","y",1,1,e,i,t,s,r,2),p("x","z","y",1,-1,e,i,-t,s,r,3),p("x","y","z",1,-1,e,t,i,s,o,4),p("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function p(g,m,_,v,w,M,A,x,y,S,N){let R=M/y,F=A/S,X=M/2,K=A/2,I=x/2,P=y+1,D=S+1,T=0,V=0,W=new O;for(let B=0;B<D;B++){let ee=B*F-K;for(let ae=0;ae<P;ae++){let Fe=ae*R-X;W[g]=Fe*v,W[m]=ee*w,W[_]=I,c.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[_]=x>0?1:-1,h.push(W.x,W.y,W.z),f.push(ae/y),f.push(1-B/S),T+=1}}for(let B=0;B<S;B++)for(let ee=0;ee<y;ee++){let ae=u+ee+P*B,Fe=u+ee+P*(B+1),j=u+(ee+1)+P*(B+1),fe=u+(ee+1)+P*B;l.push(ae,Fe,fe),l.push(Fe,j,fe),V+=6}a.addGroup(d,V,N),d+=V,u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ci=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],l=[],c=new O,h=new me;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pn=class n extends Ct{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],u=[],d=[],p=0,g=[],m=i/2,_=0;v(),r===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(d,2));function v(){let M=new O,A=new O,x=0,y=(t-e)/i;for(let S=0;S<=o;S++){let N=[],R=S/o,F=R*(t-e)+e;for(let X=0;X<=s;X++){let K=X/s,I=K*l+a,P=Math.sin(I),D=Math.cos(I);A.x=F*P,A.y=-R*i+m,A.z=F*D,f.push(A.x,A.y,A.z),M.set(P,y,D).normalize(),u.push(M.x,M.y,M.z),d.push(K,1-R),N.push(p++)}g.push(N)}for(let S=0;S<s;S++)for(let N=0;N<o;N++){let R=g[N][S],F=g[N+1][S],X=g[N+1][S+1],K=g[N][S+1];(e>0||N!==0)&&(h.push(R,F,K),x+=3),(t>0||N!==o-1)&&(h.push(F,X,K),x+=3)}c.addGroup(_,x,0),_+=x}function w(M){let A=p,x=new me,y=new O,S=0,N=M===!0?e:t,R=M===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let X=0;X<=s;X++){let I=X/s*l+a,P=Math.cos(I),D=Math.sin(I);y.x=N*D,y.y=m*R,y.z=N*P,f.push(y.x,y.y,y.z),u.push(0,R,0),x.x=P*.5+.5,x.y=D*.5*R+.5,d.push(x.x,x.y),p++}for(let X=0;X<s;X++){let K=A+X,I=F+X;M===!0?h.push(I,I+1,K):h.push(I+1,I,K),S+=3}c.addGroup(_,S,M===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class n extends Pn{constructor(e=1,t=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class n extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(o.slice(),3)),this.setAttribute("uv",new pt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new O,M=new O,A=new O;for(let x=0;x<t.length;x+=3)d(t[x+0],w),d(t[x+1],M),d(t[x+2],A),l(w,M,A,v)}function l(v,w,M,A){let x=A+1,y=[];for(let S=0;S<=x;S++){y[S]=[];let N=v.clone().lerp(M,S/x),R=w.clone().lerp(M,S/x),F=x-S;for(let X=0;X<=F;X++)X===0&&S===x?y[S][X]=N:y[S][X]=N.clone().lerp(R,X/F)}for(let S=0;S<x;S++)for(let N=0;N<2*(x-S)-1;N++){let R=Math.floor(N/2);N%2===0?(u(y[S][R+1]),u(y[S+1][R]),u(y[S][R])):(u(y[S][R+1]),u(y[S+1][R+1]),u(y[S+1][R]))}}function c(v){let w=new O;for(let M=0;M<o.length;M+=3)w.x=o[M+0],w.y=o[M+1],w.z=o[M+2],w.normalize().multiplyScalar(v),o[M+0]=w.x,o[M+1]=w.y,o[M+2]=w.z}function h(){let v=new O;for(let w=0;w<o.length;w+=3){v.x=o[w+0],v.y=o[w+1],v.z=o[w+2];let M=m(v)/2/Math.PI+.5,A=_(v)/Math.PI+.5;r.push(M,1-A)}p(),f()}function f(){for(let v=0;v<r.length;v+=6){let w=r[v+0],M=r[v+2],A=r[v+4],x=Math.max(w,M,A),y=Math.min(w,M,A);x>.9&&y<.1&&(w<.2&&(r[v+0]+=1),M<.2&&(r[v+2]+=1),A<.2&&(r[v+4]+=1))}}function u(v){o.push(v.x,v.y,v.z)}function d(v,w){let M=v*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function p(){let v=new O,w=new O,M=new O,A=new O,x=new me,y=new me,S=new me;for(let N=0,R=0;N<o.length;N+=9,R+=6){v.set(o[N+0],o[N+1],o[N+2]),w.set(o[N+3],o[N+4],o[N+5]),M.set(o[N+6],o[N+7],o[N+8]),x.set(r[R+0],r[R+1]),y.set(r[R+2],r[R+3]),S.set(r[R+4],r[R+5]),A.copy(v).add(w).add(M).divideScalar(3);let F=m(A);g(x,R+0,v,F),g(y,R+2,w,F),g(S,R+4,M,F)}}function g(v,w,M,A){A<0&&v.x===1&&(r[w]=v.x-1),M.x===0&&M.z===0&&(r[w]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let h=i[s],u=i[s+1]-h,d=(r-h)/u;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new me:new O);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],o=[],r=[],a=new O,l=new Tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}o[0]=new O,r[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ht(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,p))}r[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(ht(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let p=1;p<=e;p++)o[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends In{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ua=class extends js{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let n=0,e=0,t=0,i=0;function s(o,r,a,l){n=o,e=a,t=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+f)+(l-a)/f;u*=h,d*=h,s(r,a,u,d)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var Lu=new O,Du=new O,Dc=new yh,Nc=new yh,Uc=new yh,Fa=class extends In{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Du.subVectors(s[0],s[1]).add(s[0]),c=Du);let f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Lu.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Dc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,g,m),Nc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,g,m),Uc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Nc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Uc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Dc.calc(l),Nc.calc(l),Uc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nu(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+r)*l+(-3*t+3*i-2*o-r)*a+o*n+t}function Op(n,e){let t=1-n;return t*t*e}function Bp(n,e){return 2*(1-n)*n*e}function zp(n,e){return n*n*e}function Ir(n,e,t,i){return Op(n,e)+Bp(n,t)+zp(n,i)}function kp(n,e){let t=1-n;return t*t*t*e}function Hp(n,e){let t=1-n;return 3*t*t*n*e}function Gp(n,e){return 3*(1-n)*n*n*e}function Vp(n,e){return n*n*n*e}function Lr(n,e,t,i,s){return kp(n,e)+Hp(n,t)+Gp(n,i)+Vp(n,s)}var Jr=class extends In{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Lr(e,s.x,o.x,r.x,a.x),Lr(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends In{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Lr(e,s.x,o.x,r.x,a.x),Lr(e,s.y,o.y,r.y,a.y),Lr(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$r=class extends In{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends In{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends In{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Ir(e,s.x,o.x,r.x),Ir(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends In{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Ir(e,s.x,o.x,r.x),Ir(e,s.y,o.y,r.y),Ir(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(Nu(a,l.x,c.x,h.x,f.x),Nu(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Uu=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Fa,CubicBezierCurve:Jr,CubicBezierCurve3:Oa,EllipseCurve:js,LineCurve:$r,LineCurve3:Ba,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:za,SplineCurve:Qr}),ka=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jr=class extends ka{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $r(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new Kr(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new Jr(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,o,r,a,l),this}absellipse(e,t,i,s,o,r,a,l){let c=new js(e,t,i,s,o,r,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},er=class extends jr{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new jr().fromJSON(s))}return this}};function Wp(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=Lf(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(i&&(o=Jp(n,e,o,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return eo(o,r,t,a,l,c,0),r}function Lf(n,e,t,i,s){let o;if(s===om(n,e,t,i)>0)for(let r=e;r<t;r+=i)o=Fu(r/i|0,n[r],n[r+1],o);else for(let r=t-i;r>=e;r-=i)o=Fu(r/i|0,n[r],n[r+1],o);return o&&tr(o,o.next)&&(no(o),o=o.next),o}function fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(tr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function eo(n,e,t,i,s,o,r){if(!n)return;!r&&o&&em(n,i,s,o);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(o?qp(n,i,s,o):Xp(n)){e.push(l.i,n.i,c.i),no(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=Yp(fs(n),e),eo(n,e,t,i,s,o,2)):r===2&&Zp(n,e,t,i,s,o):eo(fs(n),e,t,i,s,o,1);break}}}function Xp(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,o,r),f=Math.min(a,l,c),u=Math.max(s,o,r),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ar(s,a,o,l,r,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qp(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Ft(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,f=o.y,u=r.y,d=Math.min(a,l,c),p=Math.min(h,f,u),g=Math.max(a,l,c),m=Math.max(h,f,u),_=Gc(d,p,e,t,i),v=Gc(g,m,e,t,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=_&&M&&M.z<=v;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=m&&w!==s&&w!==r&&Ar(a,h,l,f,c,u,w.x,w.y)&&Ft(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==r&&Ar(a,h,l,f,c,u,M.x,M.y)&&Ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=_;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=m&&w!==s&&w!==r&&Ar(a,h,l,f,c,u,w.x,w.y)&&Ft(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==r&&Ar(a,h,l,f,c,u,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yp(n,e){let t=n;do{let i=t.prev,s=t.next.next;!tr(i,s)&&Nf(i,t,t.next,s)&&to(i,s)&&to(s,i)&&(e.push(i.i,t.i,s.i),no(t),no(t.next),t=n=s),t=t.next}while(t!==n);return fs(t)}function Zp(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&im(r,a)){let l=Uf(r,a);r=fs(r,r.next),l=fs(l,l.next),eo(r,e,t,i,s,o,0),eo(l,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Jp(n,e,t,i){let s=[];for(let o=0,r=e.length;o<r;o++){let a=e[o]*i,l=o<r-1?e[o+1]*i:n.length,c=Lf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(nm(c))}s.sort($p);for(let o=0;o<s.length;o++)t=Kp(s[o],t);return t}function $p(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Kp(n,e){let t=Qp(n,e);if(!t)return e;let i=Uf(t,n);return fs(i,i.next),fs(t,t.next)}function Qp(n,e){let t=e,i=n.x,s=n.y,o=-1/0,r;if(tr(n,t))return t;do{if(tr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>o&&(o=f,r=t.x<t.next.x?t:t.next,f===i))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Df(s<c?i:o,s,l,c,s<c?o:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);to(t,n)&&(f<h||f===h&&(t.x>r.x||t.x===r.x&&jp(r,t)))&&(r=t,h=f)}t=t.next}while(t!==a);return r}function jp(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function em(n,e,t,i){let s=n;do s.z===0&&(s.z=Gc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(n){let e,t=1;do{let i=n,s;n=null;let o=null;for(e=0;i;){e++;let r=i,a=0;for(let c=0;c<t&&(a++,r=r.nextZ,!!r);c++);let l=t;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,t*=2}while(e>1);return n}function Gc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Df(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function Ar(n,e,t,i,s,o,r,a){return!(n===r&&e===a)&&Df(n,e,t,i,s,o,r,a)}function im(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!sm(n,e)&&(to(n,e)&&to(e,n)&&rm(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||tr(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function tr(n,e){return n.x===e.x&&n.y===e.y}function Nf(n,e,t,i){let s=fa(Ft(n,e,t)),o=fa(Ft(n,e,i)),r=fa(Ft(t,i,n)),a=fa(Ft(t,i,e));return!!(s!==o&&r!==a||s===0&&ua(n,t,e)||o===0&&ua(n,i,e)||r===0&&ua(t,n,i)||a===0&&ua(t,e,i))}function ua(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function fa(n){return n>0?1:n<0?-1:0}function sm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function to(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function rm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Uf(n,e){let t=Vc(n.i,n.x,n.y),i=Vc(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Fu(n,e,t,i){let s=Vc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function om(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var Wc=class{static triangulate(e,t,i=2){return Wp(e,t,i)}},Vs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];Ou(e),Bu(i,e);let r=e.length;t.forEach(Ou);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Bu(i,t[l]);let a=Wc.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function Ou(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Yi=class n extends Na{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pt=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let v=_*u-r;for(let w=0;w<c;w++){let M=w*f-o;p.push(M,-v,0),g.push(0,0,1),m.push(w/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let w=v+c*_,M=v+c*(_+1),A=v+1+c*(_+1),x=v+1+c*_;d.push(w,M,x),d.push(M,A,x)}this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class n extends Ct{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new O,p=new me;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let _=o+m/i*r;d.x=f*Math.cos(_),d.y=f*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let g=0;g<s;g++){let m=g*(i+1);for(let _=0;_<i;_++){let v=_+m,w=v,M=v+i+1,A=v+i+2,x=v+1;a.push(w,M,x),a.push(M,A,x)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},so=class n extends Ct{constructor(e=new er([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(r,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Vs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,_=p.length;m<_;m++){let v=p[m];Vs.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=Vs.triangulateShape(d,p);for(let m=0,_=p.length;m<_;m++){let v=p[m];d=d.concat(v)}for(let m=0,_=d.length;m<_;m++){let v=d[m];s.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let m=0,_=g.length;m<_;m++){let v=g[m],w=v[0]+f,M=v[1]+f,A=v[2]+f;i.push(w,M,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return am(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function am(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ln=class n extends Ct{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,h=[],f=new O,u=new O,d=[],p=[],g=[],m=[];for(let _=0;_<=i;_++){let v=[],w=_/i,M=r+w*a,A=e*Math.cos(M),x=Math.sqrt(e*e-A*A),y=0;_===0&&r===0?y=.5/t:_===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let N=S/t,R=s+N*o;f.x=-x*Math.cos(R),f.y=A,f.z=x*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(N+y,1-w),v.push(c++)}h.push(v)}for(let _=0;_<i;_++)for(let v=0;v<t;v++){let w=h[_][v+1],M=h[_][v],A=h[_+1][v],x=h[_+1][v+1];(_!==0||r>0)&&d.push(w,M,x),(_!==i-1||l<Math.PI)&&d.push(M,A,x)}this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tn=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new O,d=new O,p=new O;for(let g=0;g<=i;g++){let m=r+g/i*a;for(let _=0;_<=s;_++){let v=_/s*o;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(_/s),f.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){let _=(s+1)*g+m-1,v=(s+1)*(g-1)+m-1,w=(s+1)*(g-1)+m,M=(s+1)*g+m;l.push(_,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(zu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let s in i)e[s]=i[s]}return e}function zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Fi={clone:ys,merge:_n},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nr=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ha=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function da(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Va=class extends Zi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case zc:o=e,a=2*t-i;break;case kc:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:r=e,l=2*i-t;break;case kc:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),g=p*p,m=g*p,_=-u*m+2*u*g-u*p,v=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,w=(-1-d)*m+(1.5+d)*g+.5*p,M=d*m-d*g;for(let A=0;A!==a;++A)o[A]=_*r[h+A]+v*r[c+A]+w*r[l+A]+M*r[f+A];return o}},Wa=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*f+r[l+u]*h;return o}},Xa=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qa=class extends Zi{interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),g=1-p;for(let m=0;m!==a;++m)o[m]=r[c+m]*g+r[l+m]*p;return o}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let g=r[c+p],m=r[l+p],_=d*u+p*2,v=f[_],w=f[_+1],M=e*u+p*2,A=h[M],x=h[M+1],y=fm(i,t,v,A,s);o[p]=Ff(y,g,w,x,m)}return o}};function Ff(n,e,t,i,s){let o=1-n;return o*o*o*e+3*o*o*n*t+3*o*n*n*i+n*n*n*s}function um(n,e,t,i,s){let o=1-n;return 3*o*o*(t-e)+6*o*n*(i-t)+3*n*n*(s-i)}function fm(n,e,t,i,s){let o=(n-e)/(s-e);for(let r=0;r<8;r++){let a=Ff(o,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=um(o,e,t,i,s);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),da(e.settings)&&(i.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break;case Oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;da(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;da(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){$e("KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&ip(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ga,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let g=t[f+p];if(g!==t[u+p]||g!==t[d+p]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let f=a*i,u=r*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Hu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Aa;var Ji=class extends Dn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Dr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Za.prototype.ValueTypeName="number";var Ja=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)oi.slerpFlat(o,0,r,c-a,r,c,l);return o}},ro=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Dn{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Dr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};$a.prototype.ValueTypeName="vector";var xa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Gu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Gu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Gu(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ka=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Ka,ir=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,Qa=class extends ir{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=xa.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);else{let f=zs.get(r);f===void 0&&(f=[],zs.set(r,f)),f.push({onLoad:t,onError:s})}return r}let a=Ys("img");function l(){h(),t&&t(this);let f=zs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}zs.delete(this),o.manager.itemEnd(e)}function c(f){h(),s&&s(f),xa.remove(`image:${e}`);let u=zs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}zs.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xa.add(`image:${e}`,a),o.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var oo=class extends ir{constructor(e){super(e)}load(e,t,i,s){let o=new gn,r=new Qa(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,s),o}},sr=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ao=class extends sr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fc=new Tt,Vu=new O,Wu=new O,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pa=new O,ma=new oi,ii=new O,co=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pa,ma,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new O,Xu=new me,qu=new me,mn=class extends co{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,qu),t.subVectors(qu,Xu)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xc=class extends lo{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},On=class extends sr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ds=class extends co{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends lo{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ks=-90,Hs=1,rr=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(ks,Hs,e,t);s.layers=this.layers,this.add(s);let o=new mn(ks,Hs,e,t);o.layers=this.layers,this.add(o);let r=new mn(ks,Hs,e,t);r.layers=this.layers,this.add(r);let a=new mn(ks,Hs,e,t);a.layers=this.layers,this.add(a);let l=new mn(ks,Hs,e,t);l.layers=this.layers,this.add(l);let c=new mn(ks,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ja=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=dm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function dm(){this._document.hidden===!1&&this.reset()}var Mh="\\[\\]\\.:\\/",pm=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",mm="[^"+Mh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),_m=/(WCOD+)?/.source.replace("WCOD",mm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),vm=new RegExp("^"+gm+_m+xm+ym+"$"),Mm=["material","materials","bones","map"],Yc=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Mm.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Yc;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var Zc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}};function bh(n,e,t,i){let s=Sm(i);switch(t){case oh:return n*e;case lh:return n*e/s.components*s.byteLength;case ol:return n*e/s.components*s.byteLength;case Qi:return n*e*2/s.components*s.byteLength;case al:return n*e*2/s.components*s.byteLength;case ah:return n*e*3/s.components*s.byteLength;case Kn:return n*e*4/s.components*s.byteLength;case ll:return n*e*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case So:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:case fl:return Math.max(n,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(n,8)*Math.max(e,8)/2;case dl:case pl:case gl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ml:case Eo:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case To:case Bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(n){switch(n){case wn:case nh:return{byteLength:1,components:1};case cr:case ih:case hn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Jn:case il:case $n:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rd(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Em(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,S0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,b0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,$g=`#define TOON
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
}`,Kg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Qg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Tm,alphahash_pars_fragment:wm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:$m,displacementmap_vertex:Km,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:_0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:b0,lights_fragment_maps:E0,lights_fragment_end:T0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:I0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:k0,morphtarget_vertex:H0,normal_fragment_begin:G0,normal_fragment_maps:V0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:K0,opaque_fragment:Q0,packing:j0,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:_g,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:bg,background_vert:Eg,background_frag:Tg,backgroundCube_vert:wg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:kg,meshlambert_frag:Hg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:$g,meshtoon_frag:Kg,points_vert:Qg,points_frag:jg,shadow_vert:e_,shadow_frag:t_,sprite_vert:n_,sprite_frag:i_},Ae={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},fi={basic:{uniforms:_n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:_n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:_n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:_n([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:_n([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new qe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:_n([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:_n([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:_n([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:_n([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:_n([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:_n([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:_n([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:_n([Ae.lights,Ae.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};fi.physical={uniforms:_n([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Hl={r:0,b:0,g:0},s_=new Tt,od=new Ke;od.set(-1,0,0,0,1,0,0,0,1);function r_(n,e,t,i,s,o){let r=new qe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let M=v.backgroundBlurriness>0;w=e.get(w,M)}return w}function p(v){let w=!1,M=d(v);M===null?m(r,a):M&&M.isColor&&(m(M,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,w){let M=d(w);M&&M.isCubeTexture?(c===void 0&&(c=new Ie(new Ot(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ys(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,x,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=ct.getTransfer(M.colorSpace)!==gt,(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ie(new Pt(2,2),new nn({name:"BackgroundMaterial",uniforms:ys(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,w){v.getRGB(Hl,vh(n)),t.buffers.color.setClear(Hl.r,Hl.g,Hl.b,w,o)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,w=1){r.set(v),a=w,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(r,a)},render:p,addToRenderList:g,dispose:_}}function o_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),o=s,r=!1;function a(F,X,K,I,P){let D=!1,T=f(F,I,K,X);o!==T&&(o=T,c(o.object)),D=d(F,I,K,P),D&&p(F,I,K,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,M(F,X,K,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function f(F,X,K,I){let P=I.wireframe===!0,D=i[X.id];D===void 0&&(D={},i[X.id]=D);let T=F.isInstancedMesh===!0?F.id:0,V=D[T];V===void 0&&(V={},D[T]=V);let W=V[K.id];W===void 0&&(W={},V[K.id]=W);let B=W[P];return B===void 0&&(B=u(l()),W[P]=B),B}function u(F){let X=[],K=[],I=[];for(let P=0;P<t;P++)X[P]=0,K[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:K,attributeDivisors:I,object:F,attributes:{},index:null}}function d(F,X,K,I){let P=o.attributes,D=X.attributes,T=0,V=K.getAttributes();for(let W in V)if(V[W].location>=0){let ee=P[W],ae=D[W];if(ae===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(ae=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(ae=F.instanceColor)),ee===void 0||ee.attribute!==ae||ae&&ee.data!==ae.data)return!0;T++}return o.attributesNum!==T||o.index!==I}function p(F,X,K,I){let P={},D=X.attributes,T=0,V=K.getAttributes();for(let W in V)if(V[W].location>=0){let ee=D[W];ee===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor));let ae={};ae.attribute=ee,ee&&ee.data&&(ae.data=ee.data),P[W]=ae,T++}o.attributes=P,o.attributesNum=T,o.index=I}function g(){let F=o.newAttributes;for(let X=0,K=F.length;X<K;X++)F[X]=0}function m(F){_(F,0)}function _(F,X){let K=o.newAttributes,I=o.enabledAttributes,P=o.attributeDivisors;K[F]=1,I[F]===0&&(n.enableVertexAttribArray(F),I[F]=1),P[F]!==X&&(n.vertexAttribDivisor(F,X),P[F]=X)}function v(){let F=o.newAttributes,X=o.enabledAttributes;for(let K=0,I=X.length;K<I;K++)X[K]!==F[K]&&(n.disableVertexAttribArray(K),X[K]=0)}function w(F,X,K,I,P,D,T){T===!0?n.vertexAttribIPointer(F,X,K,P,D):n.vertexAttribPointer(F,X,K,I,P,D)}function M(F,X,K,I){g();let P=I.attributes,D=K.getAttributes(),T=X.defaultAttributeValues;for(let V in D){let W=D[V];if(W.location>=0){let B=P[V];if(B===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(B=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(B=F.instanceColor)),B!==void 0){let ee=B.normalized,ae=B.itemSize,Fe=e.get(B);if(Fe===void 0)continue;let j=Fe.buffer,fe=Fe.type,Pe=Fe.bytesPerElement,We=fe===n.INT||fe===n.UNSIGNED_INT||B.gpuType===il;if(B.isInterleavedBufferAttribute){let Te=B.data,Qe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Bt=B.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ye=0;Ye<W.locationSize;Ye++)_(W.location+Ye,Te.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ye=0;Ye<W.locationSize;Ye++)m(W.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ye=0;Ye<W.locationSize;Ye++)w(W.location+Ye,ae/W.locationSize,fe,ee,Qe*Pe,(Bt+ae/W.locationSize*Ye)*Pe,We)}else{if(B.isInstancedBufferAttribute){for(let Te=0;Te<W.locationSize;Te++)_(W.location+Te,B.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Te=0;Te<W.locationSize;Te++)m(W.location+Te);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Te=0;Te<W.locationSize;Te++)w(W.location+Te,ae/W.locationSize,fe,ee,ae*Pe,ae/W.locationSize*Te*Pe,We)}}else if(T!==void 0){let ee=T[V];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(W.location,ee);break;case 3:n.vertexAttrib3fv(W.location,ee);break;case 4:n.vertexAttrib4fv(W.location,ee);break;default:n.vertexAttrib1fv(W.location,ee)}}}}v()}function A(){N();for(let F in i){let X=i[F];for(let K in X){let I=X[K];for(let P in I){let D=I[P];for(let T in D)h(D[T].object),delete D[T];delete I[P]}}delete i[F]}}function x(F){if(i[F.id]===void 0)return;let X=i[F.id];for(let K in X){let I=X[K];for(let P in I){let D=I[P];for(let T in D)h(D[T].object),delete D[T];delete I[P]}}delete i[F.id]}function y(F){for(let X in i){let K=i[X];for(let I in K){let P=K[I];if(P[F.id]===void 0)continue;let D=P[F.id];for(let T in D)h(D[T].object),delete D[T];delete P[F.id]}}}function S(F){for(let X in i){let K=i[X],I=F.isInstancedMesh===!0?F.id:0,P=K[I];if(P!==void 0){for(let D in P){let T=P[D];for(let V in T)h(T[V].object),delete T[V];delete P[D]}delete K[I],Object.keys(K).length===0&&delete i[X]}}}function N(){R(),r=!0,o!==s&&(o=s,c(o.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:x,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function a_(n,e,t){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function l_(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==Kn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==wn&&y!==$n&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:x}}function c_(n){let e=this,t=null,i=0,s=!1,o=!1,r=new Xn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,_=n.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):c();else{let v=o?0:i,w=v*4,M=_.clippingState||null;l.value=M,M=h(p,u,w,d);for(let A=0;A!==w;++A)M[A]=t[A];_.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=d+g*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let w=0,M=d;w!==g;++w,M+=4)r.copy(f[w]).applyMatrix4(v,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Ro=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),o=new nn({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Ii});o.uniforms.tEquirect.value=t;let r=new Ie(s,o),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=bn),new rr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},Bf=256,h_=3,u_=20,ad=256,ld=16,f_=3,d_=new O,p_=new qe,Vl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Ie(new Ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){let{size:r=256,position:a=d_}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(p_));let m=new rr(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,mh(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===lr?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=zf(e,!1,!1),i=Math.log2(e)-h_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_s||e.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m_(),this._integrationMaterial=g_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/ld);for(let r=0;r<=i;r++){let a=n.lodToRoughness(r,i);if(r>i-f_)o.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ad*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=__());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(o,0,i)}};function zf(n,e,t){return new Ro(n,{minFilter:Li,generateMipmaps:e,type:hn,colorSpace:Nr,depthBuffer:t})}function Co(n,e,t){return new nn({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:En,blending:Ii,depthTest:!1,depthWrite:!1})}function m_(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g_(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function __(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kf(){return Co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hf(){return Co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function x_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):o(u)}function o(u){if(u&&u.isTexture){let d=u.mapping;if(d===el||d===tl)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Ro(p.height);return g.fromEquirectangularTexture(n,u),e.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===el||d===tl,g=d===_s||d===lr;if(p||g){let m=t.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new Vl(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new Vl(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===el?u.mapping=_s:d===tl&&(u.mapping=lr),u}function l(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function y_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Rr("WebGLRenderer: "+i+" extension not supported."),s}}}function v_(n,e,t,i){let s={},o=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],r.unregister(p);let g=o.get(p);g&&(e.remove(g),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),r.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],n.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,w=m.count>=65535?Gr:Hr,M=new w(Math.ceil(v/3)*6,1),A=M.array;if(g!==null){let y=g.array;_=g.version;for(let S=0,N=0;S<v;S+=3){let R=y[S+0],F=y[S+1],X=y[S+2];A[N++]=R,A[N++]=F,A[N++]=F,A[N++]=X,A[N++]=X,A[N++]=R}}else{_=m.version;for(let y=0,S=0;y<v;y+=3){let N=y+0,R=y+1,F=y+2;A[S++]=N,A[S++]=R,A[S++]=R,A[S++]=F,A[S++]=F,A[S++]=N}}M.version=_;let x=o.get(p);x&&e.remove(x),o.set(p,M)}function u(p){let g=o.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return o.get(p)}function d(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function M_(n,e,t){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,u){n.drawElements(i,u,o,f*r),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,o,f*r,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,f,0,d);let g=0;for(let m=0;m<d;m++)g+=u[m];t.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:$e("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b_(n,e,t){let i=new WeakMap,s=new Lt;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let N=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let M=a.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let x=new Float32Array(M*A*4*f),y=new Or(x,M,A,f);y.type=$n,y.needsUpdate=!0;let S=w*4;for(let R=0;R<f;R++){let F=m[R],X=_[R],K=v[R],I=M*A*4*R;for(let P=0;P<F.count;P++){let D=P*S;d===!0&&(s.fromBufferAttribute(F,P),x[I+D+0]=s.x,x[I+D+1]=s.y,x[I+D+2]=s.z,x[I+D+3]=0),p===!0&&(s.fromBufferAttribute(X,P),x[I+D+4]=s.x,x[I+D+5]=s.y,x[I+D+6]=s.z,x[I+D+7]=0),g===!0&&(s.fromBufferAttribute(K,P),x[I+D+8]=s.x,x[I+D+9]=s.y,x[I+D+10]=s.z,x[I+D+11]=K.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new me(M,A)},i.set(a,u),a.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function E_(n,e,t,i,s){let o=new WeakMap;function r(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(o.get(u)!==h&&(e.update(u),o.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;o.get(d)!==h&&(d.update(),o.set(d,h))}return u}function a(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var T_={[fo]:"LINEAR_TONE_MAPPING",[po]:"REINHARD_TONE_MAPPING",[mo]:"CINEON_TONE_MAPPING",[gs]:"ACES_FILMIC_TONE_MAPPING",[_o]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function w_(n,e,t,i,s,o){let r=new qt(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let f=new nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,f),d=new ds(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,w=[],M=!1;this.setSize=function(A,x){r.setSize(A,x),a!==null&&a.setSize(A,x),l!==null&&l.setSize(A,x);for(let y=0;y<w.length;y++){let S=w[y];S.setSize&&S.setSize(A,x)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let x=r.width,y=r.height;w.length>0&&a===null&&(a=new qt(x,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new qt(x,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(N=>N.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new Pi(x,y),o===!0&&(c.format=Di,c.type=xs)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let N=0;N<w.length;N++){let R=w[N];R.setSize&&R.setSize(x,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,x){if(m||A.toneMapping===hi&&w.length===0)return!1;if(v=x,x!==null){let y=x.width,S=x.height;(r.width!==y||r.height!==S)&&this.setSize(y,S)}return M===!1&&A.setRenderTarget(r),_=A.toneMapping,A.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(A,x){A.toneMapping=_,m=!0;let y=r,S=a;for(let N=0;N<w.length;N++){let R=w[N];R.enabled!==!1&&(R.render(A,S,y,x),R.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(p!==A.outputColorSpace||g!==A.toneMapping){p=A.outputColorSpace,g=A.toneMapping,f.defines={},ct.getTransfer(p)===gt&&(f.defines.SRGB_TRANSFER="");let N=T_[g];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(v),A.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var cd=new gn,hd=new Pi(1,1),ud=new Yr(1),fd=new Or,dd=new Pa,pd=new qr,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=Gf[s];if(o===void 0&&(o=new Float32Array(s),Gf[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xl(n,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function I_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),Zt(t,i)}}function L_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,!1,Xf),Zt(t,i)}}function D_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Wf.set(i),n.uniformMatrix4fv(this.addr,!1,Wf),Zt(t,i)}}function N_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function B_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function ql(n){return n.version===0&&(n.compareFunction=uh,n.needsUpdate=!0),n}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=ql(hd):o=cd,t.setTexture2D(e||o,s)}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||dd,s)}function W_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ql(ud):o=pd,t.setTextureCube(e||o,s)}function X_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fd,s)}function q_(n){switch(n){case 5126:return A_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function Y_(n,e){n.uniform1fv(this.addr,e)}function Z_(n,e){let t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function J_(n,e){let t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function $_(n,e){let t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function K_(n,e){let t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q_(n,e){let t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function j_(n,e){let t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ex(n,e){n.uniform1iv(this.addr,e)}function tx(n,e){n.uniform2iv(this.addr,e)}function nx(n,e){n.uniform3iv(this.addr,e)}function ix(n,e){n.uniform4iv(this.addr,e)}function sx(n,e){n.uniform1uiv(this.addr,e)}function rx(n,e){n.uniform2uiv(this.addr,e)}function ox(n,e){n.uniform3uiv(this.addr,e)}function ax(n,e){n.uniform4uiv(this.addr,e)}function lx(n,e,t){let i=this.cache,s=e.length,o=Xl(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=ql(hd):r=cd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function cx(n,e,t){let i=this.cache,s=e.length,o=Xl(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||dd,o[r])}function hx(n,e,t){let i=this.cache,s=e.length,o=Xl(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ql(ud):r=pd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||r,o[a])}function ux(n,e,t){let i=this.cache,s=e.length,o=Xl(t,s);Yt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||fd,o[r])}function fx(n){switch(n){case 5126:return Y_;case 35664:return Z_;case 35665:return J_;case 35666:return $_;case 35674:return K_;case 35675:return Q_;case 35676:return j_;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q_(t.type)}},Ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Yf(n,e){n.seq.push(e),n.map[e.id]=e}function dx(n,e,t){let i=n.name,s=i.length;for(Eh.lastIndex=0;;){let o=Eh.exec(i),r=Eh.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Yf(t,c===void 0?new wh(a,n,e):new Ah(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Rh(a),Yf(t,f)),t=f}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);dx(a,l,this)}let s=[],o=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Zf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var px=37297,mx=0;function gx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var Jf=new Ke;function _x(n){ct._getMatrix(Jf,ct.workingColorSpace,n);let e=`mat3( ${Jf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Ur:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $f(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+gx(n.getShaderSource(e),a)}else return o}function xx(n,e){let t=_x(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[fo]:"Linear",[po]:"Reinhard",[mo]:"Cineon",[gs]:"ACESFilmic",[_o]:"AgX",[xo]:"Neutral",[go]:"Custom"};function vx(n,e){let t=yx[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gl=new O;function Mx(){ct.getLuminanceCoefficients(Gl);let n=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function bx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ex(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Ao(n){return n!==""}function Kf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(n){return n.replace(Tx,wx)}function wx(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ch(t)}var Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(Ax,Rx)}function Rx(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ed(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cx={[ps]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Px(n){return Cx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ix={[lr]:"ENVMAP_MODE_REFRACTION"};function Lx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[eh]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function Nx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ux(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=Px(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lx(t),f=Nx(t),u=Sx(t),d=bx(o),p=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ao).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ao).join(`
`),m.length>0&&(m+=`
`)):(g=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),m=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?ot.tonemapping_pars_fragment:"",t.toneMapping!==hi?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,xx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),r=Ch(r),r=Kf(r,t),r=Qf(r,t),a=Ch(a),a=Kf(a,t),a=Qf(a,t),r=jf(r),a=jf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+r,w=_+m+a,M=Zf(s,s.VERTEX_SHADER,v),A=Zf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function x(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(M)||"",K=s.getShaderInfoLog(A)||"",I=F.trim(),P=X.trim(),D=K.trim(),T=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(T=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,A);else{let W=$f(s,M,"vertex"),B=$f(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+W+`
`+B)}else I!==""?Je("WebGLProgram: Program Info Log:",I):(P===""||D==="")&&(V=!1);V&&(R.diagnostics={runnable:T,programLog:I,vertexShader:{log:P,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(M),s.deleteShader(A),y=new hr(s,p),S=Ex(s,p)}let y;this.getUniforms=function(){return y===void 0&&x(this),y};let S;this.getAttributes=function(){return S===void 0&&x(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,px)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var Fx=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ih(e),t.set(e,i)),i}},Ih=class{constructor(e){this.id=Fx++,this.code=e,this.usedTimes=0}};function Ox(n){return n===Qi||n===Eo||n===To}function Bx(n,e,t,i,s,o){let r=new Br,a=new Ph,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,N,R,F,X){let K=R.fog,I=F.geometry,P=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,T=e.get(y.envMap||P,D),V=u[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&Je("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=B!==void 0?B.length:0,ae=0;I.morphAttributes.position!==void 0&&(ae=1),I.morphAttributes.normal!==void 0&&(ae=2),I.morphAttributes.color!==void 0&&(ae=3);let Fe,j,fe,Pe;if(V){let we=fi[V];Fe=we.vertexShader,j=we.fragmentShader}else{Fe=y.vertexShader,j=y.fragmentShader;let we=a.getVertexShaderStage(y),vt=a.getFragmentShaderStage(y);a.update(y,we,vt),fe=we.id,Pe=vt.id}let We=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Qe=F.isInstancedMesh===!0,Bt=F.isBatchedMesh===!0,Ye=!!y.map,_t=!!y.matcap,yt=!!T,ut=yt&&T.isPMREMTexture===!0,L=!!y.aoMap,k=!!y.lightMap,Y=!!y.bumpMap&&y.wireframe===!1,ne=!!y.normalMap,G=!!y.displacementMap,q=!!y.emissiveMap,_e=!!y.metalnessMap,Xe=!!y.roughnessMap,Mt=y.anisotropy>0,H=y.clearcoat>0,he=y.diffuseRoughness>0,Re=y.dispersion>0,Ze=y.retroreflectivity>0,de=y.iridescence>0,Nt=y.sheen>0,ze=y.transmission>0,je=Mt&&!!y.anisotropyMap,C=H&&!!y.clearcoatMap,b=H&&!!y.clearcoatNormalMap,J=H&&!!y.clearcoatRoughnessMap,ue=he&&!!y.diffuseRoughnessMap,oe=de&&!!y.iridescenceMap,xe=de&&!!y.iridescenceThicknessMap,be=Nt&&!!y.sheenColorMap,ie=Nt&&!!y.sheenRoughnessMap,se=!!y.specularMap,ve=!!y.specularColorMap,U=!!y.specularIntensityMap,re=ze&&!!y.transmissionMap,te=ze&&!!y.thicknessMap,Me=!!y.gradientMap,ge=!!y.alphaMap,ye=y.alphaTest>0,Be=!!y.alphaHash,rt=!!y.extensions,pe=hi;y.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(pe=n.toneMapping);let Ge=ut?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,it={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Fe,fragmentShader:j,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:Pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Bt,batchingColor:Bt&&F._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&F.instanceColor!==null,instancingMorph:Qe&&F.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:_t,envMap:yt,envMapMode:yt&&T.mapping,envMapPMREM:ut,envMapMaxLod:ut?Ge.length-1:null,envMapSize:ut?Ge[0].width:null,aoMap:L,lightMap:k,bumpMap:Y,normalMap:ne,displacementMap:G,emissiveMap:q,normalMapObjectSpace:ne&&y.normalMapType===yf,normalMapTangentSpace:ne&&y.normalMapType===zl,packedNormalMap:ne&&y.normalMapType===zl&&Ox(y.normalMap.format),metalnessMap:_e,roughnessMap:Xe,anisotropy:Mt,anisotropyMap:je,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:he,diffuseRoughnessMap:ue,dispersion:Re,retroreflection:Ze,iridescence:de,iridescenceMap:oe,iridescenceThicknessMap:xe,sheen:Nt,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ve,specularIntensityMap:U,transmission:ze,transmissionMap:re,thicknessMap:te,gradientMap:Me,opaque:y.transparent===!1&&y.blending===ar&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ye,alphaHash:Be,combine:y.combine,mapUv:Ye&&d(y.map.channel),aoMapUv:L&&d(y.aoMap.channel),lightMapUv:k&&d(y.lightMap.channel),bumpMapUv:Y&&d(y.bumpMap.channel),normalMapUv:ne&&d(y.normalMap.channel),displacementMapUv:G&&d(y.displacementMap.channel),emissiveMapUv:q&&d(y.emissiveMap.channel),metalnessMapUv:_e&&d(y.metalnessMap.channel),roughnessMapUv:Xe&&d(y.roughnessMap.channel),anisotropyMapUv:je&&d(y.anisotropyMap.channel),clearcoatMapUv:C&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(y.sheenRoughnessMap.channel),specularMapUv:se&&d(y.specularMap.channel),specularColorMapUv:ve&&d(y.specularColorMap.channel),specularIntensityMapUv:U&&d(y.specularIntensityMap.channel),transmissionMapUv:re&&d(y.transmissionMap.channel),thicknessMapUv:te&&d(y.thicknessMap.channel),alphaMapUv:ge&&d(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ne||Mt),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Ye||ge),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&ne===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:X.filter(we=>we.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:q&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===rn,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function g(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(S,y),_(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function v(y){let S=u[y.type],N;if(S){let R=fi[S];N=Fi.clone(R.uniforms)}else N=y.uniforms;return N}function w(y,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new Ux(n,S,y,s),c.push(N),h.set(S,N)),N}function M(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){a.remove(y)}function x(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:x}}function zx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function kx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function td(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nd(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,g,m,_){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:r(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:_},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=r(u),v.groupOrder=g,v.renderOrder=u.renderOrder,v.z=m,v.group=_),e++,v}function l(u,d,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let w=a(u,d,p,g,m,_);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(u,d,p,g,m,_){let v=a(u,d,p,g,m,_);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||kx),i.length>1&&i.sort(d||td),s.length>1&&s.sort(d||td)}function f(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:f,sort:h}}function Hx(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new nd,n.set(i,[r])):s>=o.length?(r=new nd,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new qe};break;case"SpotLight":t={position:new O,direction:new O,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Vx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Wx=0;function Xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qx(n){let e=new Gx,t=Vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,o=new Tt,r=new Tt;function a(c){let h=0,f=0,u=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let d=0,p=0,g=0,m=0,_=0,v=0,w=0,M=0,A=0,x=0,y=0,S=0,N=0,R=0;c.sort(Xx);for(let X=0,K=c.length;X<K;X++){let I=c[X],P=I.color,D=I.intensity,T=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Qi?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=P.r*D,f+=P.g*D,u+=P.b*D;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],D);R++}else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,ee=t.get(I);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=ee,i.sunShadowMap[p]=V;let ae=B.getViewportCount();for(let Fe=0;Fe<ae;Fe++)i.sunShadowMatrix[g+Fe]=B.getMatrix(Fe),i.sunShadowCascade[g+Fe]=B._cascadeData[Fe];g+=ae,p++}i.sun[d]=W,d++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,ee=t.get(I);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize=B.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=I.shadow.matrix,A++}i.directional[m]=W,m++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(P).multiplyScalar(D),W.distance=T,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[v]=W;let B=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,B.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[v]=B.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize=B.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=V,y++}v++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(P).multiplyScalar(D),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=W,w++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let B=I.shadow,ee=t.get(I);ee.shadowIntensity=B.intensity,ee.shadowBias=B.bias,ee.shadowNormalBias=B.normalBias,ee.shadowRadius=B.radius,ee.shadowMapSize=B.mapSize,ee.shadowCameraNear=B.camera.near,ee.shadowCameraFar=B.camera.far,i.pointShadow[_]=ee,i.pointShadowMap[_]=V,i.pointShadowMatrix[_]=I.shadow.matrix,x++}i.point[_]=W,_++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(D),W.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[M]=W,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let F=i.hash;(F.sunLength!==d||F.directionalLength!==m||F.pointLength!==_||F.spotLength!==v||F.rectAreaLength!==w||F.hemiLength!==M||F.numSunShadows!==p||F.numDirectionalShadows!==A||F.numPointShadows!==x||F.numSpotShadows!==y||F.numSpotMaps!==S||F.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=w,i.point.length=_,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,F.sunLength=d,F.directionalLength=m,F.pointLength=_,F.spotLength=v,F.rectAreaLength=w,F.hemiLength=M,F.numSunShadows=p,F.numDirectionalShadows=A,F.numPointShadows=x,F.numSpotShadows=y,F.numSpotMaps=S,F.numLightProbes=R,i.version=Wx++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),f++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),u++}else if(M.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),p++}else if(M.isRectAreaLight){let A=i.rectArea[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),r.identity(),o.copy(M.matrixWorld),o.premultiply(_),r.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),d++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function id(n){let e=new qx(n),t=[],i=[],s=[];function o(f){h.camera=f,t.length=0,i.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function Yx(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new id(n),e.set(s,[a])):o>=r.length?(a=new id(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$x=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Kx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],sd=new Tt,wo=new O,Th=new O;function Qx(n,e,t){let i=new qi,s=new me,o=new me,r=new Lt,a=new Ha,l=new Ga,c={},h=t.maxTextureSize,f={[Ki]:En,[En]:Ki,[rn]:rn},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let _=this.type;this.render=function(x,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===Ju&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Ii),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let K=_!==this.type;K&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(P=>P.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,P=x.length;I<P;I++){let D=x[I],T=D.shadow;if(T===void 0){Je("WebGLShadowMap:",D,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let V=T.getFrameExtents();s.multiply(V),o.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/V.x),s.x=o.x*V.x,T.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/V.y),s.y=o.y*V.y,T.mapSize.y=o.y));let W=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=W,T.map===null||K===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===or){if(D.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new qt(s.x,s.y,{format:Qi,type:hn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),T.map.texture.name=D.name+".shadowMap",T.map.depthTexture=new Pi(s.x,s.y,$n),T.map.depthTexture.name=D.name+".shadowMapDepth",T.map.depthTexture.format=Ai,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=kt,T.map.depthTexture.magFilter=kt}else D.isPointLight?(T.map=new Ro(s.x),T.map.depthTexture=new Yr(s.x,Jn)):(T.map=new qt(s.x,s.y),T.map.depthTexture=new Pi(s.x,s.y,Jn)),T.map.depthTexture.name=D.name+".shadowMap",T.map.depthTexture.format=Ai,this.type===ps?(T.map.depthTexture.compareFunction=W?hh:ch,T.map.depthTexture.minFilter=bn,T.map.depthTexture.magFilter=bn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=kt,T.map.depthTexture.magFilter=kt);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);let B=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();D.isPointLight!==!0&&T.updateMatrices(D,S);let ee=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:S.layers;for(let ae=0;ae<B;ae++){let Fe=T.getCamera(ae);if(D.isPointLight){let j=T.camera,fe=T.matrix,Pe=D.distance||j.far;Pe!==j.far&&(j.far=Pe,j.updateProjectionMatrix()),wo.setFromMatrixPosition(D.matrixWorld),j.position.copy(wo),Th.copy(j.position),Th.add($x[ae]),j.up.copy(Kx[ae]),j.lookAt(Th),j.updateMatrixWorld(),fe.makeTranslation(-wo.x,-wo.y,-wo.z),sd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),T._frustum.setFromProjectionMatrix(sd,j.coordinateSystem,j.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(T.map),n.clear());let j=T.getViewport(ae);r.set(o.x*j.x,o.y*j.y,o.x*j.z,o.y*j.w),X.viewport(r)}i=T.getFrustum(ae),M(y,S,Fe,D,ee,this.type)}T.isPointLightShadow!==!0&&this.type===or&&v(T,S),T.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(N,R,F)};function v(x,y){let S=e.update(g);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null?x.mapPass=new qt(s.x,s.y,{format:Qi,type:hn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(y,null,S,u,g,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(y,null,S,d,g,null)}function w(x,y,S,N){let R=null,F=S.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(F!==void 0)R=F;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let X=R.uuid,K=y.uuid,I=c[X];I===void 0&&(I={},c[X]=I);let P=I[K];P===void 0&&(P=R.clone(),I[K]=P,y.addEventListener("dispose",A)),R=P}if(R.visible=y.visible,R.wireframe=y.wireframe,N===or?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let X=n.properties.get(R);X.light=S}return R}function M(x,y,S,N,R,F){if(x.visible===!1)return;if(x.layers.test(R)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&F===or)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,x.matrixWorld);let I=e.update(x),P=x.material;if(Array.isArray(P)){let D=I.groups;for(let T=0,V=D.length;T<V;T++){let W=D[T],B=P[W.materialIndex];if(B&&B.visible){let ee=w(x,B,N,F);x.onBeforeShadow(n,x,y,S,I,ee,W),n.renderBufferDirect(S,null,I,ee,x,W),x.onAfterShadow(n,x,y,S,I,ee,W)}}}else if(P.visible){let D=w(x,P,N,F);x.onBeforeShadow(n,x,y,S,I,D,null),n.renderBufferDirect(S,null,I,D,x,null),x.onAfterShadow(n,x,y,S,I,D,null)}}let K=x.children;for(let I=0,P=K.length;I<P;I++)M(K[I],y,S,N,R,F)}function A(x){x.target.removeEventListener("dispose",A);for(let S in c){let N=c[S],R=x.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function jx(n,e){function t(){let U=!1,re=new Lt,te=null,Me=new Lt(0,0,0,0);return{setMask:function(ge){te!==ge&&!U&&(n.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){U=ge},setClear:function(ge,ye,Be,rt,pe){pe===!0&&(ge*=rt,ye*=rt,Be*=rt),re.set(ge,ye,Be,rt),Me.equals(re)===!1&&(n.clearColor(ge,ye,Be,rt),Me.copy(re))},reset:function(){U=!1,te=null,Me.set(-1,0,0,0)}}}function i(){let U=!1,re=!1,te=null,Me=null,ge=null;return{setReversed:function(ye){if(re!==ye){let Be=e.get("EXT_clip_control");ye?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),re=ye;let rt=ge;ge=null,this.setClear(rt)}},getReversed:function(){return re},setTest:function(ye){ye?Te(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(ye){te!==ye&&!U&&(n.depthMask(ye),te=ye)},setFunc:function(ye){if(re&&(ye=Cf[ye]),Me!==ye){switch(ye){case ya:n.depthFunc(n.NEVER);break;case va:n.depthFunc(n.ALWAYS);break;case Ma:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Sa:n.depthFunc(n.EQUAL);break;case ba:n.depthFunc(n.GEQUAL);break;case Ea:n.depthFunc(n.GREATER);break;case Ta:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ye}},setLocked:function(ye){U=ye},setClear:function(ye){ge!==ye&&(ge=ye,re&&(ye=1-ye),n.clearDepth(ye))},reset:function(){U=!1,te=null,Me=null,ge=null,re=!1}}}function s(){let U=!1,re=null,te=null,Me=null,ge=null,ye=null,Be=null,rt=null,pe=null;return{setTest:function(Ge){U||(Ge?Te(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(Ge){re!==Ge&&!U&&(n.stencilMask(Ge),re=Ge)},setFunc:function(Ge,it,we){(te!==Ge||Me!==it||ge!==we)&&(n.stencilFunc(Ge,it,we),te=Ge,Me=it,ge=we)},setOp:function(Ge,it,we){(ye!==Ge||Be!==it||rt!==we)&&(n.stencilOp(Ge,it,we),ye=Ge,Be=it,rt=we)},setLocked:function(Ge){U=Ge},setClear:function(Ge){pe!==Ge&&(n.clearStencil(Ge),pe=Ge)},reset:function(){U=!1,re=null,te=null,Me=null,ge=null,ye=null,Be=null,rt=null,pe=null}}}let o=new t,r=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],g=null,m=!1,_=null,v=null,w=null,M=null,A=null,x=null,y=null,S=new qe(0,0,0),N=0,R=!1,F=null,X=null,K=null,I=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,V=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),T=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),T=V>=2);let B=null,ee={},ae=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),j=new Lt().fromArray(ae),fe=new Lt().fromArray(Fe);function Pe(U,re,te,Me){let ge=new Uint8Array(4),ye=n.createTexture();n.bindTexture(U,ye),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<te;Be++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(re+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ye}let We={};We[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Te(n.DEPTH_TEST),r.setFunc(Ws),Y(!1),ne(Jc),Te(n.CULL_FACE),L(Ii);function Te(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Qe(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Bt(U,re){return u[U]!==re?(n.bindFramebuffer(U,re),u[U]=re,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=re),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Ye(U,re){let te=p,Me=!1;if(U){te=d.get(re),te===void 0&&(te=[],d.set(re,te));let ge=U.textures;if(te.length!==ge.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Be=ge.length;ye<Be;ye++)te[ye]=n.COLOR_ATTACHMENT0+ye;te.length=ge.length,Me=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,Me=!0);Me&&n.drawBuffers(te)}function _t(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let yt={[ms]:n.FUNC_ADD,[Ku]:n.FUNC_SUBTRACT,[Qu]:n.FUNC_REVERSE_SUBTRACT};yt[ju]=n.MIN,yt[ef]=n.MAX;let ut={[tf]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[jc]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[df]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function L(U,re,te,Me,ge,ye,Be,rt,pe,Ge){if(U===Ii){m===!0&&(Qe(n.BLEND),m=!1);return}if(m===!1&&(Te(n.BLEND),m=!0),U!==$u){if(U!==_||Ge!==R){if((v!==ms||A!==ms)&&(n.blendEquation(n.FUNC_ADD),v=ms,A=ms),Ge)switch(U){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",U);break}else switch(U){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",U);break}w=null,M=null,x=null,y=null,S.set(0,0,0),N=0,_=U,R=Ge}return}ge=ge||re,ye=ye||te,Be=Be||Me,(re!==v||ge!==A)&&(n.blendEquationSeparate(yt[re],yt[ge]),v=re,A=ge),(te!==w||Me!==M||ye!==x||Be!==y)&&(n.blendFuncSeparate(ut[te],ut[Me],ut[ye],ut[Be]),w=te,M=Me,x=ye,y=Be),(rt.equals(S)===!1||pe!==N)&&(n.blendColor(rt.r,rt.g,rt.b,pe),S.copy(rt),N=pe),_=U,R=!1}function k(U,re){U.side===rn?Qe(n.CULL_FACE):Te(n.CULL_FACE);let te=U.side===En;re&&(te=!te),Y(te),U.blending===ar&&U.transparent===!1?L(Ii):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);let Me=U.stencilWrite;a.setTest(Me),Me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(U){F!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),F=U)}function ne(U){U!==Yu?(Te(n.CULL_FACE),U!==X&&(U===Jc?n.cullFace(n.BACK):U===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),X=U}function G(U){U!==K&&(T&&n.lineWidth(U),K=U)}function q(U,re,te){U?(Te(n.POLYGON_OFFSET_FILL),(I!==re||P!==te)&&(I=re,P=te,r.getReversed()&&(re=-re,te=-te),n.polygonOffset(re,te))):Qe(n.POLYGON_OFFSET_FILL)}function _e(U){U?Te(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function Xe(U){U===void 0&&(U=n.TEXTURE0+D-1),B!==U&&(n.activeTexture(U),B=U)}function Mt(U,re,te){te===void 0&&(B===null?te=n.TEXTURE0+D-1:te=B);let Me=ee[te];Me===void 0&&(Me={type:void 0,texture:void 0},ee[te]=Me),(Me.type!==U||Me.texture!==re)&&(B!==te&&(n.activeTexture(te),B=te),n.bindTexture(U,re||We[U]),Me.type=U,Me.texture=re)}function H(){let U=ee[B];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function Re(){try{n.compressedTexImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function Ze(){try{n.texSubImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function de(){try{n.texSubImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function je(){try{n.texStorage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function b(){try{n.texImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function J(){try{n.texImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function ue(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function oe(U,re){f[U]!==re&&(n.pixelStorei(U,re),f[U]=re)}function xe(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function be(U){fe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function ie(U,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let Me=te.get(U);Me===void 0&&(Me=n.getUniformBlockIndex(re,U.name),n.uniformBlockBinding(re,Me,Me),te.set(U,Me))}function se(U,re,te){let ge=c.get(re).get(U);l[ge]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,te),l[ge]=te)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,ee={},u={},l={},d=new WeakMap,p=[],g=null,m=!1,_=null,v=null,w=null,M=null,A=null,x=null,y=null,S=new qe(0,0,0),N=0,R=!1,F=null,X=null,K=null,I=null,P=null,j.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Te,disable:Qe,bindFramebuffer:Bt,drawBuffers:Ye,useProgram:_t,setBlending:L,setMaterial:k,setFlipSided:Y,setCullFace:ne,setLineWidth:G,setPolygonOffset:q,setScissorTest:_e,activeTexture:Xe,bindTexture:Mt,unbindTexture:H,compressedTexImage2D:he,compressedTexImage3D:Re,texImage2D:b,texImage3D:J,pixelStorei:oe,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:je,texStorage3D:C,texSubImage2D:Ze,texSubImage3D:de,compressedTexSubImage2D:Nt,compressedTexSubImage3D:ze,scissor:xe,viewport:be,reset:ve}}function ey(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,g=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,b){return m?new OffscreenCanvas(C,b):Ys("canvas")}function v(C,b,J){let ue=1,oe=je(C);if((oe.width>J||oe.height>J)&&(ue=J/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xe=Math.floor(ue*oe.width),be=Math.floor(ue*oe.height);u===void 0&&(u=_(xe,be));let ie=b?_(xe,be):u;return ie.width=xe,ie.height=be,ie.getContext("2d").drawImage(C,0,0,xe,be),Je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+xe+"x"+be+")."),ie}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function w(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,b,J,ue,oe,xe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;ue&&(be=e.get("EXT_texture_norm16"),be||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===n.RED&&(J===n.FLOAT&&(ie=n.R32F),J===n.HALF_FLOAT&&(ie=n.R16F),J===n.UNSIGNED_BYTE&&(ie=n.R8),J===n.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),J===n.SHORT&&be&&(ie=be.R16_SNORM_EXT)),b===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.R8UI),J===n.UNSIGNED_SHORT&&(ie=n.R16UI),J===n.UNSIGNED_INT&&(ie=n.R32UI),J===n.BYTE&&(ie=n.R8I),J===n.SHORT&&(ie=n.R16I),J===n.INT&&(ie=n.R32I)),b===n.RG&&(J===n.FLOAT&&(ie=n.RG32F),J===n.HALF_FLOAT&&(ie=n.RG16F),J===n.UNSIGNED_BYTE&&(ie=n.RG8),J===n.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),J===n.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RG8UI),J===n.UNSIGNED_SHORT&&(ie=n.RG16UI),J===n.UNSIGNED_INT&&(ie=n.RG32UI),J===n.BYTE&&(ie=n.RG8I),J===n.SHORT&&(ie=n.RG16I),J===n.INT&&(ie=n.RG32I)),b===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),J===n.UNSIGNED_INT&&(ie=n.RGB32UI),J===n.BYTE&&(ie=n.RGB8I),J===n.SHORT&&(ie=n.RGB16I),J===n.INT&&(ie=n.RGB32I)),b===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),J===n.UNSIGNED_INT&&(ie=n.RGBA32UI),J===n.BYTE&&(ie=n.RGBA8I),J===n.SHORT&&(ie=n.RGBA16I),J===n.INT&&(ie=n.RGBA32I)),b===n.RGB&&(J===n.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),J===n.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),b===n.RGBA){let se=xe?Ur:ct.getTransfer(oe);J===n.FLOAT&&(ie=n.RGBA32F),J===n.HALF_FLOAT&&(ie=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ie=se===gt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),J===n.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(C,b){let J;return C?b===null||b===Jn||b===xs?J=n.DEPTH24_STENCIL8:b===$n?J=n.DEPTH32F_STENCIL8:b===cr&&(J=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jn||b===xs?J=n.DEPTH_COMPONENT24:b===$n?J=n.DEPTH_COMPONENT32F:b===cr&&(J=n.DEPTH_COMPONENT16),J}function S(C,b){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==kt&&C.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function N(C){let b=new WeakRef(C);i.get(C).__ref=b,p.add(b),g.register(C,b,b)}function R(C){let b=i.get(C).__ref;b!==void 0&&(p.delete(b),g.unregister(b))}function F(C){K(C.target)}function X(C){I(C.target)}function K(C){C.removeEventListener("dispose",F),R(C),D(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function I(C){C.removeEventListener("dispose",X),R(C),V(C)}function P(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):K(b))}p.clear(),f.clear()}function D(C){let b=i.get(C);if(b.__webglInit===void 0)return;let J=C.source,ue=d.get(J);if(ue){let oe=ue[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(C),Object.keys(ue).length===0&&d.delete(J)}i.remove(C)}function T(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let J=C.source,ue=d.get(J);delete ue[b.__cacheKey],r.memory.textures--}function V(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&K(J),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let xe=0;xe<b.__webglFramebuffer[oe].length;xe++)n.deleteFramebuffer(b.__webglFramebuffer[oe][xe]);else n.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)n.deleteFramebuffer(b.__webglFramebuffer[oe]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ue=C.textures;for(let oe=0,xe=ue.length;oe<xe;oe++){let be=i.get(ue[oe]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),r.memory.textures--),i.remove(ue[oe])}i.remove(C)}let W=0;function B(){W=0}function ee(){return W}function ae(C){W=C}function Fe(){let C=W;return C>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function j(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function fe(C,b){let J=i.get(C);if(C.isVideoTexture&&Nt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let ue=C.image;if(ue===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{k(J,C,b);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+b)}function Pe(C,b){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){k(J,C,b);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+b)}function We(C,b){let J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){k(J,C,b);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+b)}function Te(C,b){let J=i.get(C);if(C.version>0&&J.__version!==C.version){Y(J,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+b)}let Qe={[Xs]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},Bt={[kt]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},Ye={[Mf]:n.NEVER,[uh]:n.ALWAYS,[Sf]:n.LESS,[ch]:n.LEQUAL,[bf]:n.EQUAL,[hh]:n.GEQUAL,[Ef]:n.GREATER,[Tf]:n.NOTEQUAL};function _t(C,b){if(b.type===$n&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===bn||b.magFilter===nl||b.magFilter===yo||b.magFilter===Li||b.minFilter===bn||b.minFilter===nl||b.minFilter===yo||b.minFilter===Li)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Qe[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Qe[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Qe[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Bt[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Bt[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==yo&&b.minFilter!==Li||b.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function yt(C,b){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",F),N(b));let ue=b.source,oe=d.get(ue);oe===void 0&&(oe={},d.set(ue,oe));let xe=j(b);if(xe!==C.__cacheKey){oe[xe]===void 0&&(oe[xe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,J=!0),oe[xe].usedTimes++;let be=oe[C.__cacheKey];be!==void 0&&(oe[C.__cacheKey].usedTimes--,be.usedTimes===0&&T(b)),C.__cacheKey=xe,C.__webglTexture=oe[xe].texture}return J}function ut(C,b,J){return Math.floor(Math.floor(C/J)/b)}function L(C,b,J,ue){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,J,ue,b.data);else{xe.sort((U,re)=>U.start-re.start);let be=0;for(let U=1;U<xe.length;U++){let re=xe[be],te=xe[U],Me=re.start+re.count,ge=ut(te.start,b.width,4),ye=ut(re.start,b.width,4);te.start<=Me+1&&ge===ye&&ut(te.start+te.count-1,b.width,4)===ge?re.count=Math.max(re.count,te.start+te.count-re.start):(++be,xe[be]=te)}xe.length=be+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let U=0,re=xe.length;U<re;U++){let te=xe[U],Me=Math.floor(te.start/4),ge=Math.ceil(te.count/4),ye=Me%b.width,Be=Math.floor(Me/b.width),rt=ge,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,ye,Be,rt,pe,J,ue,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function k(C,b,J){let ue=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=n.TEXTURE_3D);let oe=yt(C,b),xe=b.source;t.bindTexture(ue,C.__webglTexture,n.TEXTURE0+J);let be=i.get(xe);if(xe.version!==be.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pe=ct.getPrimaries(ct.workingColorSpace),Ge=b.colorSpace===Ni?null:ct.getPrimaries(b.colorSpace),it=b.colorSpace===Ni||pe===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let se=v(b.image,!1,s.maxTextureSize);se=ze(b,se);let ve=o.convert(b.format,b.colorSpace),U=o.convert(b.type),re=x(b.internalFormat,ve,U,b.normalized,b.colorSpace,b.isVideoTexture);_t(ue,b);let te,Me=b.mipmaps,ge=b.isVideoTexture!==!0,ye=be.__version===void 0||oe===!0,Be=xe.dataReady,rt=S(b,se);if(b.isDepthTexture)re=y(b.format===Di,b.type),ye&&(ge?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,ve,U,null));else if(b.isDataTexture)if(Me.length>0){ge&&ye&&t.texStorage2D(n.TEXTURE_2D,rt,re,Me[0].width,Me[0].height);for(let pe=0,Ge=Me.length;pe<Ge;pe++)te=Me[pe],ge?Be&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,te.width,te.height,ve,U,te.data):t.texImage2D(n.TEXTURE_2D,pe,re,te.width,te.height,0,ve,U,te.data);b.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(n.TEXTURE_2D,rt,re,se.width,se.height),Be&&L(b,se,ve,U)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,ve,U,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,re,Me[0].width,Me[0].height,se.depth);for(let pe=0,Ge=Me.length;pe<Ge;pe++)if(te=Me[pe],b.format!==Kn)if(ve!==null)if(ge){if(Be)if(b.layerUpdates.size>0){let it=bh(te.width,te.height,b.format,b.type);for(let we of b.layerUpdates){let vt=te.data.subarray(we*it/te.data.BYTES_PER_ELEMENT,(we+1)*it/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,we,te.width,te.height,1,ve,vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,se.depth,ve,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,re,te.width,te.height,se.depth,0,te.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,se.depth,ve,U,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,re,te.width,te.height,se.depth,0,ve,U,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ge&&ye&&t.texStorage2D(n.TEXTURE_2D,rt,re,Me[0].width,Me[0].height);for(let pe=0,Ge=Me.length;pe<Ge;pe++)te=Me[pe],b.format!==Kn?ve!==null?ge?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,re,te.width,te.height,0,te.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Be&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,te.width,te.height,ve,U,te.data):t.texImage2D(n.TEXTURE_2D,pe,re,te.width,te.height,0,ve,U,te.data)}else if(b.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,re,se.width,se.height,se.depth),Be)if(b.layerUpdates.size>0){let pe=bh(se.width,se.height,b.format,b.type);for(let Ge of b.layerUpdates){let it=se.data.subarray(Ge*pe/se.data.BYTES_PER_ELEMENT,(Ge+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,se.width,se.height,1,ve,U,it)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,U,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,ve,U,se.data);else if(b.isData3DTexture)ge?(ye&&t.texStorage3D(n.TEXTURE_3D,rt,re,se.width,se.height,se.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,U,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,ve,U,se.data);else if(b.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(n.TEXTURE_2D,rt,re,se.width,se.height);else{let pe=se.width,Ge=se.height;for(let it=0;it<rt;it++)t.texImage2D(n.TEXTURE_2D,it,re,pe,Ge,0,ve,U,null),pe>>=1,Ge>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),f.add(b),pe.onpaint=Ge=>{let it=Ge.changedElements;for(let we of f)it.includes(we.image)&&(we.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let it=n.RGBA,we=n.RGBA,vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,it,we,vt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Me.length>0){if(ge&&ye){let pe=je(Me[0]);t.texStorage2D(n.TEXTURE_2D,rt,re,pe.width,pe.height)}for(let pe=0,Ge=Me.length;pe<Ge;pe++)te=Me[pe],ge?Be&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ve,U,te):t.texImage2D(n.TEXTURE_2D,pe,re,ve,U,te);b.generateMipmaps=!1}else if(ge){if(ye){let pe=je(se);t.texStorage2D(n.TEXTURE_2D,rt,re,pe.width,pe.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,U,se)}else t.texImage2D(n.TEXTURE_2D,0,re,ve,U,se);w(b)&&b.mipmapsAutoUpdate===!0&&M(ue),be.__version=xe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Y(C,b,J){if(b.image.length!==6)return;let ue=yt(C,b),oe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+J);let xe=i.get(oe);if(oe.version!==xe.__version||ue===!0){t.activeTexture(n.TEXTURE0+J);let be=ct.getPrimaries(ct.workingColorSpace),ie=b.colorSpace===Ni?null:ct.getPrimaries(b.colorSpace),se=b.colorSpace===Ni||be===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,re=[];for(let we=0;we<6;we++)!ve&&!U?re[we]=v(b.image[we],!0,s.maxCubemapSize):re[we]=U?b.image[we].image:b.image[we],re[we]=ze(b,re[we]);let te=re[0],Me=o.convert(b.format,b.colorSpace),ge=o.convert(b.type),ye=x(b.internalFormat,Me,ge,b.normalized,b.colorSpace),Be=b.isVideoTexture!==!0,rt=xe.__version===void 0||ue===!0,pe=oe.dataReady,Ge=S(b,te);_t(n.TEXTURE_CUBE_MAP,b);let it;if(b.isDepthTexture){if(ye=y(b.format===Di,b.type),rt)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,te.width,te.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,te.width,te.height,0,Me,ge,null)}else if(ve){Be&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ye,te.width,te.height);for(let we=0;we<6;we++){it=re[we].mipmaps;for(let vt=0;vt<it.length;vt++){let $t=it[vt];b.format!==Kn?Me!==null?Be?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,$t.width,$t.height,Me,$t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,ye,$t.width,$t.height,0,$t.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,$t.width,$t.height,Me,ge,$t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,ye,$t.width,$t.height,0,Me,ge,$t.data)}}}else{if(it=b.mipmaps,Be&&rt){it.length>0&&Ge++;let we=je(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ye,we.width,we.height)}for(let we=0;we<6;we++)if(U){Be?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re[we].width,re[we].height,Me,ge,re[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,re[we].width,re[we].height,0,Me,ge,re[we].data);for(let vt=0;vt<it.length;vt++){let Bi=it[vt].image[we].image;Be?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,Bi.width,Bi.height,Me,ge,Bi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,ye,Bi.width,Bi.height,0,Me,ge,Bi.data)}}else{Be?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Me,ge,re[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,Me,ge,re[we]);for(let vt=0;vt<it.length;vt++){let $t=it[vt];Be?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,Me,ge,$t.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,ye,Me,ge,$t.image[we])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),xe.__version=oe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ne(C,b,J,ue,oe,xe){let be=o.convert(J.format,J.colorSpace),ie=o.convert(J.type),se=x(J.internalFormat,be,ie,J.normalized,J.colorSpace),ve=i.get(b),U=i.get(J);if(U.__renderTarget=b,!ve.__hasExternalTextures){let re=Math.max(1,b.width>>xe),te=Math.max(1,b.height>>xe);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,xe,se,re,te,b.depth,0,be,ie,null):t.texImage2D(oe,xe,se,re,te,0,be,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),de(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,U.__webglTexture,0,Ze(b)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,U.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(C,b,J){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let ue=b.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,xe=y(b.stencilBuffer,oe),be=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(b),xe,b.width,b.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(b),xe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,xe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,C)}else{let ue=b.textures;for(let oe=0;oe<ue.length;oe++){let xe=ue[oe],be=o.convert(xe.format,xe.colorSpace),ie=o.convert(xe.type),se=x(xe.internalFormat,be,ie,xe.normalized,xe.colorSpace);de(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(b),se,b.width,b.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(b),se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,se,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(C,b,J){let ue=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(b.depthTexture);oe.__renderTarget=b;let xe=ue?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),ue?Te(b.depthTexture,0):fe(b.depthTexture,0);let be=oe.__webglTexture,ie=Ze(b),se=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,ve=b.depthTexture.format===Di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ai)de(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,se,be,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ve,se,be,0);else if(b.depthTexture.format===Di)de(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,se,be,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ve,se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(C){let b=i.get(C),J=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ue=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ue){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=ue}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let ue=0;ue<6;ue++)q(b.__webglFramebuffer[ue],C,ue);else C.texture.mipmaps.length>0?q(b.__webglFramebuffer[0],C,0):q(b.__webglFramebuffer,C,0);else if(J){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]===void 0)b.__webglDepthbuffer[ue]=n.createRenderbuffer(),G(b.__webglDepthbuffer[ue],C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),G(b.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(C,b,J){let ue=i.get(C);b!==void 0&&ne(ue.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&_e(C)}function Mt(C){let b=C.texture,J=i.get(C),ue=i.get(b);C.addEventListener("dispose",X),N(C);let oe=C.textures,xe=C.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=b.version,r.memory.textures++),xe){J.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0){J.__webglFramebuffer[ie]=[];for(let se=0;se<b.mipmaps.length;se++)J.__webglFramebuffer[ie][se]=n.createFramebuffer()}else J.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)J.__webglFramebuffer[ie]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(be)for(let ie=0,se=oe.length;ie<se;ie++){let ve=i.get(oe[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&de(C)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let se=oe[ie];J.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ie]);let ve=o.convert(se.format,se.colorSpace),U=o.convert(se.type),re=x(se.internalFormat,ve,U,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),te=Ze(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,re,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,J.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),G(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),_t(n.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)ne(J.__webglFramebuffer[ie][se],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else ne(J.__webglFramebuffer[ie],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);w(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ie=0,se=oe.length;ie<se;ie++){let ve=oe[ie],U=i.get(ve),re=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,U.__webglTexture),_t(re,ve),ne(J.__webglFramebuffer,C,ve,n.COLOR_ATTACHMENT0+ie,re,0),w(ve)&&M(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),_t(ie,b),b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)ne(J.__webglFramebuffer[se],C,b,n.COLOR_ATTACHMENT0,ie,se);else ne(J.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,ie,0);w(b)?M(ie):b.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_e(C)}function H(C){let b=C.textures;for(let J=0,ue=b.length;J<ue;J++){let oe=b[J];if(w(oe)&&oe.mipmapsAutoUpdate===!0){let xe=A(C),be=i.get(oe).__webglTexture;t.bindTexture(xe,be),M(xe),t.unbindTexture()}}}let he=[];function Re(C){if(C.samples>0){if(de(C)===!1){let b=C.textures,J=C.width,ue=C.height,oe=n.COLOR_BUFFER_BIT,xe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(C),ie=b.length>1;if(ie)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let U=i.get(b[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,J,ue,0,0,J,ue,oe,n.NEAREST),l===!0&&(he.length=0,he.push(n.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&he.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let U=i.get(b[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ze(C){return Math.min(s.maxSamples,C.samples)}function de(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Nt(C){let b=r.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function ze(C,b){let J=C.colorSpace,ue=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Nr&&J!==Ni&&(ct.getTransfer(J)===gt?(ue!==Kn||oe!==wn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",J)),b}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=B,this.getTextureUnits=ee,this.setTextureUnits=ae,this.setTexture2D=fe,this.setTexture2DArray=Pe,this.setTexture3D=We,this.setTextureCube=Te,this.rebindTextures=Xe,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=de,this.dispose=P}function ty(n,e){function t(i,s=Ni){let o,r=ct.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===hn)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===ah)return n.RGB;if(i===Kn)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Di)return n.DEPTH_STENCIL;if(i===lh)return n.RED;if(i===ol)return n.RED_INTEGER;if(i===Qi)return n.RG;if(i===al)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===vo||i===Mo||i===So||i===bo)if(r===gt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===vo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===vo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===hl||i===ul||i===fl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===cl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===pl||i===ml||i===gl||i===_l||i===Eo||i===xl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===dl||i===pl)return r===gt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ml)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===gl)return o.COMPRESSED_R11_EAC;if(i===_l)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return o.COMPRESSED_RG11_EAC;if(i===xl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yl||i===vl||i===Ml||i===Sl||i===bl||i===El||i===Tl||i===wl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===yl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dl||i===Nl||i===Ul)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Dl)return r===gt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===Ol||i===To||i===Bl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Fl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Ol)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new Pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends ri{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new Lh,_={},v=t.getContextAttributes(),w=null,M=null,A=[],x=[],y=new me,S=null,N=null,R=new mn;R.viewport=new Lt;let F=new mn;F.viewport=new Lt;let X=[R,F],K=new ja,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=A[j];return fe===void 0&&(fe=new Ks,A[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=A[j];return fe===void 0&&(fe=new Ks,A[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=A[j];return fe===void 0&&(fe=new Ks,A[j]=fe),fe.getHandSpace()};function D(j){let fe=x.indexOf(j.inputSource);if(fe===-1)return;let Pe=A[fe];Pe!==void 0&&(Pe.update(j.inputSource,j.frame,c||r),Pe.dispatchEvent({type:j.type,data:j.inputSource}))}function T(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",V);for(let j=0;j<A.length;j++){let fe=x[j];fe!==null&&(x[j]=null,A[j].disconnect(fe))}I=null,P=null,m.reset();for(let j in _)delete _[j];if(e.setRenderTarget(w),d=null,u=null,f=null,s=null,M=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",T),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,We=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=v.stencil?Di:Ai,We=v.stencil?xs:Jn);let Qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:o};f=this.getBinding(),u=f.createProjectionLayer(Qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new qt(u.textureWidth,u.textureHeight,{format:Kn,type:wn,depthTexture:new Pi(u.textureWidth,u.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new qt(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(j){for(let fe=0;fe<j.removed.length;fe++){let Pe=j.removed[fe],We=x.indexOf(Pe);We>=0&&(x[We]=null,A[We].disconnect(Pe))}for(let fe=0;fe<j.added.length;fe++){let Pe=j.added[fe],We=x.indexOf(Pe);if(We===-1){for(let Qe=0;Qe<A.length;Qe++)if(Qe>=x.length){x.push(Pe),We=Qe;break}else if(x[Qe]===null){x[Qe]=Pe,We=Qe;break}if(We===-1)break}let Te=A[We];Te&&Te.connect(Pe)}}function W(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let fe=j.near,Pe=j.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),K.near=F.near=R.near=fe,K.far=F.far=R.far=Pe,(I!==K.near||P!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),I=K.near,P=K.far),K.layers.mask=j.layers.mask|6,R.layers.mask=K.layers.mask&-5,F.layers.mask=K.layers.mask&-3;let We=j.parent,Te=K.cameras;W(K,We);for(let Qe=0;Qe<Te.length;Qe++)W(Te[Qe],We);K.projectionMatrix.copy(R.projectionMatrix),K.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),B(j,K,We)};function B(j,fe,Pe){Pe===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(Pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Js*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(j){return _[j]};let ee=null;function ae(j,fe){if(h=fe.getViewerPose(c||r),p=fe,h!==null){let Pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let We=!1;Pe.length!==K.cameras.length&&(K.cameras.length=0,We=!0);for(let Ye=0;Ye<Pe.length;Ye++){let _t=Pe[Ye],yt=null;if(d!==null)yt=d.getViewport(_t);else{let L=f.getViewSubImage(u,_t);yt=L.viewport,Ye===0&&(e.setRenderTargetTextures(M,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(M))}let ut=X[Ye];ut===void 0&&(ut=new mn,ut.layers.enable(Ye),ut.viewport=new Lt,X[Ye]=ut),ut.matrix.fromArray(_t.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(_t.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(yt.x,yt.y,yt.width,yt.height),Ye===0&&(K.matrix.copy(ut.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),We===!0&&K.cameras.push(ut)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let Ye=f.getDepthInformation(Pe[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(Te&&Te.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let Ye=0;Ye<Pe.length;Ye++){let _t=Pe[Ye].camera;if(_t){let yt=_[_t];yt||(yt=new Zr,_[_t]=yt);let ut=f.getCameraImage(_t);yt.sourceTexture=ut}}}}for(let Pe=0;Pe<A.length;Pe++){let We=x[Pe],Te=A[Pe];We!==null&&Te!==void 0&&Te.update(We,fe,c||r)}ee&&ee(j,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Fe=new rd;Fe.setAnimationLoop(ae),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},sy=new Tt,md=new Ke;md.set(-1,0,0,0,1,0,0,0,1);function ry(n,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,vh(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,v,w,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(m,_):_.isMeshLambertMaterial?(o(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(m,_),f(m,_)):_.isMeshPhongMaterial?(o(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(m,_),u(m,_),_.isMeshPhysicalMaterial&&d(m,_,M)):_.isMeshMatcapMaterial?(o(m,_),p(m,_)):_.isMeshDepthMaterial?o(m,_):_.isMeshDistanceMaterial?(o(m,_),g(m,_)):_.isMeshNormalMaterial?o(m,_):_.isLineBasicMaterial?(r(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,w):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===En&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===En&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(md),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function r(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,w){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=w*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===En&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oy(n,e,t,i){let s={},o={};function r(v,w){let M=w.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,w){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(v,A);let x=e.render.frame;o[v.id]!==x&&(c(v),o[v.id]=x)}function l(v){let w=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let x=0,y=M.length;x<y;x++){let S=M[x];if(Array.isArray(S))for(let N=0,R=S.length;N<R;N++)h(S[N],x,N,A);else h(S,x,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,M,A){if(u(v,w,M,A)===!0){let x=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let N=0;N<y.length;N++){let R=y[N],F=g(R,!0);f(R,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,v.__data)}}function f(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function u(v,w,M,A){let x=v.value,y=w+"_"+M;if(Array.isArray(x)){A[y]===void 0&&(A[y]=[]);let S=A[y],N=!1;for(let R=0;R<x.length;R++)d(x[R],S,R)===!0&&(N=!0);return N}return d(x,A,y)}function d(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let A=w[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let w=v.uniforms,M=0,A=16;for(let y=0,S=w.length;y<S;y++){let N=Array.isArray(w[y])?w[y]:[w[y]];for(let R=0,F=N.length;R<F;R++){let X=N[R],K=Array.isArray(X.value)?X.value:[X.value],I=Array.isArray(w[y])||Array.isArray(X.value),P=M;for(let T=0,V=K.length;T<V;T++){let W=K[T],B=g(W,I),ee=M%A,ae=ee%B.boundary,Fe=ee+ae;M+=ae,Fe!==0&&A-Fe<B.storage&&(M+=A-Fe),T===0&&(P=M),M+=B.storage}let D=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new D((M-P)/Float32Array.BYTES_PER_ELEMENT),X.__offset=P}}let x=M%A;return x>0&&(M+=A-x),v.__size=M,v.__cache={},this}function g(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let w=v.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function _(){for(let v in s)n.deleteBuffer(s[v]);s={},o={}}return{bind:r,update:a,dispose:_}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function ly(){return ui===null&&(ui=new La(ay,16,16,Qi,hn),ui.name="DFG_LUT",ui.minFilter=bn,ui.magFilter=bn,ui.wrapS=si,ui.wrapT=si,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Wl=class{constructor(e={}){let{canvas:t=wf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=wn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=d,m=new Set([ll,al,ol]),_=new Set([wn,Jn,cr,xs,sl,rl]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,x=null,y=[],S=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,X=null,K=null,I=null,P=null;this._outputColorSpace=zt;let D=0,T=0,V=null,W=-1,B=null,ee=new Lt,ae=new Lt,Fe=null,j=new qe(0),fe=0,Pe=t.width,We=t.height,Te=1,Qe=null,Bt=null,Ye=new Lt(0,0,Pe,We),_t=new Lt(0,0,Pe,We),yt=!1,ut=new qi,L=new Da,k=!1,Y=!1,ne=new Tt,G=new O,q=new Lt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Mt(){return V===null?Te:1}let H=i;function he(E,z){return t.getContext(E,z)}let Re,Ze,de,Nt,ze,je,C,b,J,ue,oe,xe,be,ie,se,ve,U,re,te,Me,ge,ye,Be;try{let E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",we,!1),H===null){let z="webgl2";if(H=he(z,E),H===null)throw he(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(E){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",we,!1),$e("WebGLRenderer: "+E.message),E}function rt(){Re=new y_(H),Re.init(),ge=new ty(H,Re),Ze=new l_(H,Re,e,ge),de=new jx(H,Re),Ze.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),K=H.createFramebuffer(),I=H.createFramebuffer(),P=H.createFramebuffer(),Nt=new S_(H),ze=new zx,je=new ey(H,Re,de,ze,Ze,ge,Nt),C=new x_(R),b=new Em(H),ye=new o_(H,b),J=new v_(H,b,Nt,ye),ue=new E_(H,J,b,ye,Nt),re=new b_(H,Ze,je),se=new c_(ze),oe=new Bx(R,C,Re,Ze,ye,se),xe=new ry(R,ze),be=new Hx,ie=new Yx(Re),U=new r_(R,C,de,ue,p,l),ve=new Qx(R,ue,Ze),Be=new oy(H,Nt,Ze,de),te=new a_(H,Re,Nt),Me=new M_(H,Re,Nt),Nt.programs=oe.programs,R.capabilities=Ze,R.extensions=Re,R.properties=ze,R.renderLists=be,R.shadowMap=ve,R.state=de,R.info=Nt}g!==wn&&(N=new w_(g,t.width,t.height,a,s,o));let pe=new Dh(R,H);this.xr=pe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(E){E!==void 0&&(Te=E,this.setSize(Pe,We,!1))},this.getSize=function(E){return E.set(Pe,We)},this.setSize=function(E,z,Q=!0){if(pe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=E,We=z,t.width=Math.floor(E*Te),t.height=Math.floor(z*Te),Q===!0&&(t.style.width=E+"px",t.style.height=z+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Pe*Te,We*Te).floor()},this.setDrawingBufferSize=function(E,z,Q){Pe=E,We=z,Te=Q,t.width=Math.floor(E*Q),t.height=Math.floor(z*Q),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(g===wn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(Ye)},this.setViewport=function(E,z,Q,Z){E.isVector4?Ye.set(E.x,E.y,E.z,E.w):Ye.set(E,z,Q,Z),de.viewport(ee.copy(Ye).multiplyScalar(Mt()).round())},this.getScissor=function(E){return E.copy(_t)},this.setScissor=function(E,z,Q,Z){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,z,Q,Z),de.scissor(ae.copy(_t).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){de.setScissorTest(yt=E)},this.setOpaqueSort=function(E){Qe=E},this.setTransparentSort=function(E){Bt=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Q=!0){let Z=0;if(E){let $=!1;if(V!==null){let Ee=V.texture.format;$=m.has(Ee)}if($){let Ee=V.texture.type,Le=_.has(Ee),Se=U.getClearColor(),Ce=U.getClearAlpha(),Oe=Se.r,et=Se.g,ft=Se.b;Le?(v[0]=Oe,v[1]=et,v[2]=ft,v[3]=Ce,H.clearBufferuiv(H.COLOR,0,v)):(w[0]=Oe,w[1]=et,w[2]=ft,w[3]=Ce,H.clearBufferiv(H.COLOR,0,w))}else Z|=H.COLOR_BUFFER_BIT}z&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",we,!1),U.dispose(),be.dispose(),ie.dispose(),je.dispose(),ze.dispose(),C.dispose(),ue.dispose(),J.dispose(),ye.dispose(),Be.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",eu),pe.removeEventListener("sessionend",tu),ss.stop()};function Ge(E){E.preventDefault(),Fr("WebGLRenderer: Context Lost."),F=!0}function it(){Fr("WebGLRenderer: Context Restored."),F=!1;let E=Nt.autoReset,z=ve.enabled,Q=ve.autoUpdate,Z=ve.needsUpdate,$=ve.type;rt(),Nt.autoReset=E,ve.enabled=z,ve.autoUpdate=Q,ve.needsUpdate=Z,ve.type=$}function we(E){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function vt(E){let z=E.target;z.removeEventListener("dispose",vt),$t(z)}function $t(E){Bi(E),ze.remove(E)}function Bi(E){let z=ze.get(E).programs;z!==void 0&&(z.forEach(function(Q){oe.releaseProgram(Q)}),E.isShaderMaterial&&oe.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Q,Z,$,Ee){z===null&&(z=_e);let Le=$.isMesh&&$.matrixWorld.determinantAffine()<0,Se=jd(E,z,Q,Z,$);de.setMaterial(Z,Le);let Ce=Q.index,Oe=1;if(Z.wireframe===!0){if(Ce=J.getWireframeAttribute(Q),Ce===void 0)return;Oe=2}let et=Q.drawRange,ft=Q.attributes.position,De=et.start*Oe,dt=(et.start+et.count)*Oe;Ee!==null&&(De=Math.max(De,Ee.start*Oe),dt=Math.min(dt,(Ee.start+Ee.count)*Oe)),Ce!==null?(De=Math.max(De,0),dt=Math.min(dt,Ce.count)):ft!=null&&(De=Math.max(De,0),dt=Math.min(dt,ft.count));let Vt=dt-De;if(Vt<0||Vt===1/0)return;ye.setup($,Z,Se,Q,Ce);let At,bt=te;if(Ce!==null&&(At=b.get(Ce),bt=Me,bt.setIndex(At)),$.isMesh)Z.wireframe===!0?(de.setLineWidth(Z.wireframeLinewidth*Mt()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if($.isLine){let un=Z.linewidth;un===void 0&&(un=1),de.setLineWidth(un*Mt()),$.isLineSegments?bt.setMode(H.LINES):$.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else $.isPoints?bt.setMode(H.POINTS):$.isSprite&&bt.setMode(H.TRIANGLES);if($.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))bt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let un=$._multiDrawStarts,Ne=$._multiDrawCounts,Mn=$._multiDrawCount,xt=Ce?b.get(Ce).bytesPerElement:1,rs=ze.get(Z).currentProgram.getUniforms();for(let fn=0;fn<Mn;fn++)rs.setValue(H,"_gl_DrawID",fn),bt.render(un[fn]/xt,Ne[fn])}else if($.isInstancedMesh)bt.renderInstances(De,Vt,$.count);else if(Q.isInstancedBufferGeometry){let un=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,un);bt.renderInstances(De,Vt,Ne)}else bt.render(De,Vt)};function jh(E,z,Q,Z){X!==null&&E.isNodeMaterial&&X.setObject(Z,E),k===!0&&se.setState(E,Q,!1),E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,yr(E,z,Z),E.side=Ki,E.needsUpdate=!0,yr(E,z,Z),E.side=rn):yr(E,z,Z)}this.compile=function(E,z,Q=null){Q===null&&(Q=E),X!==null&&X.renderStart(E,z,Q),x=ie.get(Q),x.init(z),S.push(x),Q.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),E!==Q&&E.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights(),X!==null&&X.updateLights(x.state.lightsArray),Y=this.localClippingEnabled,k=se.init(this.clippingPlanes,Y),k===!0&&se.setGlobalState(this.clippingPlanes,z),X!==null&&ve.render(x.state.shadowsArray,Q,z);let Z=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ee=$.material;if(Ee)if(Array.isArray(Ee))for(let Le=0;Le<Ee.length;Le++){let Se=Ee[Le];jh(Se,Q,z,$),Z.add(Se)}else jh(Ee,Q,z,$),Z.add(Ee)}),x=S.pop(),X!==null&&X.renderEnd(),Z},this.compileAsync=function(E,z,Q=null){let Z=this.compile(E,z,Q);return new Promise($=>{function Ee(){if(Z.forEach(function(Le){let Ce=ze.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&Z.delete(Le)}),Z.size===0){$(E);return}setTimeout(Ee,10)}Re.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let uc=null;function Kd(E){uc&&uc(E)}function eu(){ss.stop()}function tu(){ss.start()}let ss=new rd;ss.setAnimationLoop(Kd),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(E){uc=E,pe.setAnimationLoop(E),E===null?ss.stop():ss.start()},pe.addEventListener("sessionstart",eu),pe.addEventListener("sessionend",tu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(E,z);let Q=pe.enabled===!0&&pe.isPresenting===!0,Z=N!==null&&(V===null||Q)&&N.begin(R,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(z),z=pe.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,V),x=ie.get(E,S.length),x.init(z),x.state.textureUnits=je.getTextureUnits(),S.push(x),ne.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?L.setFromArrayCamera(z):ut.setFromProjectionMatrix(ne,Fn,z.reversedDepth),Y=this.localClippingEnabled,k=se.init(this.clippingPlanes,Y),A=be.get(E,y.length),A.init(),y.push(A),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&fc(Le,z,-1/0,R.sortObjects)}fc(E,z,0,R.sortObjects),A.finish(),X!==null&&X.updateLights(x.state.lightsArray),R.sortObjects===!0&&A.sort(Qe,Bt),Xe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Xe&&U.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),k===!0&&se.beginShadows();let $=x.state.shadowsArray;if(ve.render($,E,z),k===!0&&se.endShadows(),(Z&&N.hasRenderPass())===!1){let Le=A.opaque,Se=A.transmissive;if(x.setupLights(),z.isArrayCamera){let Ce=z.cameras;if(Se.length>0)for(let Oe=0,et=Ce.length;Oe<et;Oe++){let ft=Ce[Oe];iu(Le,Se,E,ft)}Xe&&U.render(E);for(let Oe=0,et=Ce.length;Oe<et;Oe++){let ft=Ce[Oe];nu(A,E,ft,ft.viewport)}}else Se.length>0&&iu(Le,Se,E,z),Xe&&U.render(E),nu(A,E,z)}V!==null&&T===0&&(je.updateMultisampleRenderTarget(V),je.updateRenderTargetMipmap(V)),Z&&N.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),ye.resetDefaultState(),W=-1,B=null,S.pop(),S.length>0?(x=S[S.length-1],je.setTextureUnits(x.state.textureUnits),k===!0&&se.setGlobalState(R.clippingPlanes,x.state.camera)):x=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,X!==null&&X.renderEnd()};function fc(E,z,Q,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)x.pushLight(E),E.castShadow&&x.pushShadow(E);else if(E.isSprite){let Le=z.isArrayCamera?L:ut;if(!E.frustumCulled||E.intersectsFrustum(Le)){Z&&q.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);let Se=ue.update(E),Ce=E.material;Ce.visible&&A.push(E,Se,Ce,Q,q.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Le=z.isArrayCamera?L:ut;if(!E.frustumCulled||E.intersectsFrustum(Le)){let Se=ue.update(E),Ce=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),q.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),q.copy(Se.boundingSphere.center)),q.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Ce)){let Oe=Se.groups;for(let et=0,ft=Oe.length;et<ft;et++){let De=Oe[et],dt=Ce[De.materialIndex];dt&&dt.visible&&A.push(E,Se,dt,Q,q.z,De,z)}}else Ce.visible&&A.push(E,Se,Ce,Q,q.z,null,z)}}}let Ee=E.children;for(let Le=0,Se=Ee.length;Le<Se;Le++)fc(Ee[Le],z,Q,Z)}function nu(E,z,Q,Z){let{opaque:$,transmissive:Ee,transparent:Le}=E;x.setupLightsView(Q),k===!0&&se.setGlobalState(R.clippingPlanes,Q),Z&&de.viewport(ee.copy(Z)),$.length>0&&Ho($,z,Q),Ee.length>0&&Ho(Ee,z,Q),Le.length>0&&Ho(Le,z,Q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function iu(E,z,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[Z.id]===void 0){let De=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[Z.id]=new qt(1,1,{generateMipmaps:!0,type:De?hn:wn,minFilter:Li,samples:Math.max(4,Ze.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ee=x.state.transmissionRenderTarget[Z.id],Le=Z.viewport||ee;Ee.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(j),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),Xe&&U.render(Q);let et=R.toneMapping;R.toneMapping=hi;let ft=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),x.setupLightsView(Z),k===!0&&se.setGlobalState(R.clippingPlanes,Z),Ho(E,Q,Z),je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee),Re.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let dt=0,Vt=z.length;dt<Vt;dt++){let At=z[dt],{object:bt,geometry:un,material:Ne,group:Mn}=At;if(Ne.side===rn&&bt.layers.test(Z.layers)){let xt=Ne.side;Ne.side=En,Ne.needsUpdate=!0,su(bt,Q,Z,un,Ne,Mn),Ne.side=xt,Ne.needsUpdate=!0,De=!0}}De===!0&&(je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Se,Ce,Oe),R.setClearColor(j,fe),ft!==void 0&&(Z.viewport=ft),R.toneMapping=et}function Ho(E,z,Q){let Z=z.isScene===!0?z.overrideMaterial:null;for(let $=0,Ee=E.length;$<Ee;$++){let Le=E[$],{object:Se,geometry:Ce,group:Oe}=Le,et=Le.material;et.allowOverride===!0&&Z!==null&&(et=Z),Se.layers.test(Q.layers)&&su(Se,z,Q,Ce,et,Oe)}}function su(E,z,Q,Z,$,Ee){X!==null&&$.isNodeMaterial&&X.setObject(E,$),E.onBeforeRender(R,z,Q,Z,$,Ee),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(R,z,Q,Z,E,Ee),$.transparent===!0&&$.side===rn&&$.forceSinglePass===!1?($.side=En,$.needsUpdate=!0,R.renderBufferDirect(Q,z,Z,$,E,Ee),$.side=Ki,$.needsUpdate=!0,R.renderBufferDirect(Q,z,Z,$,E,Ee),$.side=rn):R.renderBufferDirect(Q,z,Z,$,E,Ee),E.onAfterRender(R,z,Q,Z,$,Ee)}function ru(E){let z=0;for(let Q of E)Q.texture!==null&&z++;return z}function yr(E,z,Q){z.isScene!==!0&&(z=_e);let Z=ze.get(E),$=x.state.lights,Ee=x.state.shadowsArray,Le=$.state.version,Se=oe.getParameters(E,$.state,Ee,z,Q,x.state.lightProbeGridArray),Ce=oe.getProgramCacheKey(Se),Oe=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let et=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=C.get(E.envMap||Z.environment,et),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",vt),Oe=new Map,Z.programs=Oe,Z.programVariants=new Map);let ft=Oe.get(Ce);if(ft!==void 0){if(Z.currentProgram===ft&&Z.lightsStateVersion===Le)return au(E,Se),ft}else Se.uniforms=oe.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,Q,Se),E.onBeforeCompile(Se,R),ft=oe.acquireProgram(Se,Ce),Oe.set(Ce,ft),Z.uniforms=Se.uniforms;let De=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=se.uniform),au(E,Se),Z.needsLights=tp(E),Z.lightsStateVersion=Le,Z.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.lightProbe.value=$.state.probe,De.sunLights.value=$.state.sun,De.sunLightShadows.value=$.state.sunShadow,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.sunShadowMatrix.value=$.state.sunShadowMatrix,De.sunShadowCascade.value=$.state.sunShadowCascade,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=ru(x.state.lightProbeGridArray),Z.currentProgram=ft,Z.uniformsList=null,ft}function Qd(E,z,Q,Z,$){let Ee=ze.get(E),Le=Ee.currentProgram.id+","+Z+","+$,Se=Ee.programVariants.get(Le);return Se===void 0?(Se=yr(E,z,Q),Ee.programVariants.set(Le,Se)):(Ee.currentProgram=Se,Ee.uniformsList=null,Ee.outputColorSpace=Z,Ee.toneMapping=$),Se}function ou(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=hr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function au(E,z){let Q=ze.get(E);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function jd(E,z,Q,Z,$){z.isScene!==!0&&(z=_e),je.resetTextureUnits();let Ee=z.fog,Le=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Se=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ct.workingColorSpace,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Oe=C.get(Z.envMap||Le,Ce),et=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ft=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),De=!!Q.morphAttributes.position,dt=!!Q.morphAttributes.normal,Vt=!!Q.morphAttributes.color,At=hi;Z.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(At=R.toneMapping);let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,un=bt!==void 0?bt.length:0,Ne=ze.get(Z),Mn=x.state.lights;if(k===!0&&(Y===!0||E!==B)){let Ut=E===B&&Z.id===W;se.setState(Z,E,Ut)}let xt=!1,rs=!1;Z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Mn.state.version||$.isBatchedMesh&&Ne.batching===!1||!$.isBatchedMesh&&Ne.batching===!0||$.isBatchedMesh&&Ne.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ne.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ne.instancing===!1||!$.isInstancedMesh&&Ne.instancing===!0||$.isSkinnedMesh&&Ne.skinning===!1||!$.isSkinnedMesh&&Ne.skinning===!0||$.isInstancedMesh&&Ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ne.instancingMorph===!1&&$.morphTexture!==null||Ne.envMap!==Oe||Z.fog===!0&&Ne.fog!==Ee||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==se.numPlanes||Ne.numIntersection!==se.numIntersection)||Ne.vertexAlphas!==et||Ne.vertexTangents!==ft||Ne.morphTargets!==De||Ne.morphNormals!==dt||Ne.morphColors!==Vt||Ne.morphTargetsCount!==un||Ne.numLightProbeGrids!==ru(x.state.lightProbeGridArray)?xt=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==At)&&(rs=!0):(xt=!0,Ne.__version=Z.version);let fn=Ne.currentProgram;(xt===!0||rs===!0)&&(fn=rs===!0?Qd(Z,z,$,Se,At):yr(Z,z,$),X&&Z.isNodeMaterial&&X.onUpdateProgram(Z,fn,Ne));let Go=!1,zi=!1,os=!1,mt=fn.getUniforms(),cn=Ne.uniforms;if(de.useProgram(fn.program)&&(Go=!0,zi=!0,os=!0),Z.id!==W&&(W=Z.id,zi=!0),Go||B!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(H,"projectionMatrix",E.projectionMatrix),mt.setValue(H,"viewMatrix",E.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(H,G.setFromMatrixPosition(E.matrixWorld)),Ze.logarithmicDepthBuffer&&mt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&mt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,zi=!0,os=!0)}if(Ne.needsLights&&(Mn.state.sunShadowMap.length>0&&mt.setValue(H,"sunShadowMap",Mn.state.sunShadowMap,je),Mn.state.directionalShadowMap.length>0&&mt.setValue(H,"directionalShadowMap",Mn.state.directionalShadowMap,je),Mn.state.spotShadowMap.length>0&&mt.setValue(H,"spotShadowMap",Mn.state.spotShadowMap,je),Mn.state.pointShadowMap.length>0&&mt.setValue(H,"pointShadowMap",Mn.state.pointShadowMap,je)),$.isSkinnedMesh){mt.setOptional(H,$,"bindMatrix"),mt.setOptional(H,$,"bindMatrixInverse");let Ut=$.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),mt.setValue(H,"boneTexture",Ut.boneTexture,je))}$.isBatchedMesh&&(mt.setOptional(H,$,"batchingTexture"),mt.setValue(H,"batchingTexture",$._matricesTexture,je),mt.setOptional(H,$,"batchingIdTexture"),mt.setValue(H,"batchingIdTexture",$._indirectTexture,je),mt.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&mt.setValue(H,"batchingColorTexture",$._colorsTexture,je));let Hn=Q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&re.update($,Q,fn),(zi||Ne.receiveShadow!==$.receiveShadow)&&(Ne.receiveShadow=$.receiveShadow,mt.setValue(H,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=ly()),zi){if(mt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&ep(cn,os),Ee&&Z.fog===!0&&xe.refreshFogUniforms(cn,Ee),xe.refreshMaterialUniforms(cn,Z,Te,We,x.state.transmissionRenderTarget[E.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Ut=M,Kt=0;for(let yi of x.state.lightProbeGridArray)yi.texture!==null&&(Ut.textures[Kt]=yi.texture,Ut.min[Kt]=yi.boundingBox.min,Ut.max[Kt]=yi.boundingBox.max,Ut.resolution[Kt]=yi.resolution,Kt++);for(let yi in Ut)Ut[yi].length=Kt;cn.probesSH.value=Ut.textures,cn.probesMin.value=Ut.min,cn.probesMax.value=Ut.max,cn.probesResolution.value=Ut.resolution}hr.upload(H,ou(Ne),cn,je)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(hr.upload(H,ou(Ne),cn,je),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&mt.setValue(H,"center",$.center),mt.setValue(H,"modelViewMatrix",$.modelViewMatrix),mt.setValue(H,"normalMatrix",$.normalMatrix),mt.setValue(H,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let Ut=Z.uniformsGroups;for(let Kt=0,yi=Ut.length;Kt<yi;Kt++){let cu=Ut[Kt];Be.update(cu,fn),Be.bind(cu,fn)}}return fn}function ep(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function tp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,z,Q){let Z=ze.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=z,ze.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Q=ze.get(E);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Q=0){V=E,D=z,T=Q;let Z=null,$=!1,Ee=!1;if(E){let Se=ze.get(E);if(Se.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(H.FRAMEBUFFER,Se.__webglFramebuffer),ee.copy(E.viewport),ae.copy(E.scissor),Fe=E.scissorTest,de.viewport(ee),de.scissor(ae),de.setScissorTest(Fe),W=-1;return}else if(Se.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(Se.__hasExternalTextures)je.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let et=E.depthTexture;if(Se.__boundDepthTexture!==et){if(et!==null&&ze.has(et)&&(E.width!==et.image.width||E.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ee=!0);let Oe=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[z])?Z=Oe[z][Q]:Z=Oe[z],$=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?Z=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?Z=Oe[Q]:Z=Oe,ee.copy(E.viewport),ae.copy(E.scissor),Fe=E.scissorTest}else ee.copy(Ye).multiplyScalar(Te).floor(),ae.copy(_t).multiplyScalar(Te).floor(),Fe=yt;if(Q!==0&&(Z=K),de.bindFramebuffer(H.FRAMEBUFFER,Z)&&de.drawBuffers(E,Z),de.viewport(ee),de.scissor(ae),de.setScissorTest(Fe),$){let Se=ze.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,Q)}else if(Ee){let Se=z;for(let Ce=0;Ce<E.textures.length;Ce++){let Oe=ze.get(E.textures[Ce]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ce,Oe.__webglTexture,Q,Se)}}else if(E!==null&&Q!==0){let Se=ze.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Se.__webglTexture,Q)}W=-1};function lu(E){let z=ze.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Ze.textureFormatReadable(E.format),z.__typeReadable=Ze.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Q,Z,$,Ee,Le,Se=0){if(!(E&&E.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){de.bindFramebuffer(H.FRAMEBUFFER,Ce);try{let Oe=E.textures[Se],et=Oe.format,ft=Oe.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Se);let De=lu(Oe);if(De.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&Q>=0&&Q<=E.height-$&&H.readPixels(z,Q,Z,$,ge.convert(et),ge.convert(ft),Ee)}finally{let Oe=V!==null?ze.get(V).__webglFramebuffer:null;de.bindFramebuffer(H.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,z,Q,Z,$,Ee,Le,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(z>=0&&z<=E.width-Z&&Q>=0&&Q<=E.height-$){de.bindFramebuffer(H.FRAMEBUFFER,Ce);let Oe=E.textures[Se],et=Oe.format,ft=Oe.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Se);let De=lu(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.bufferData(H.PIXEL_PACK_BUFFER,Ee.byteLength,H.STREAM_READ),H.readPixels(z,Q,Z,$,ge.convert(et),ge.convert(ft),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Vt=V!==null?ze.get(V).__webglFramebuffer:null;de.bindFramebuffer(H.FRAMEBUFFER,Vt);let At=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Rf(H,At,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ee),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(dt),H.deleteSync(At),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Q=0){let Z=Math.pow(2,-Q),$=Math.floor(E.image.width*Z),Ee=Math.floor(E.image.height*Z),Le=z!==null?z.x:0,Se=z!==null?z.y:0;je.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Le,Se,$,Ee),de.unbindTexture()},this.copyTextureToTexture=function(E,z,Q=null,Z=null,$=0,Ee=0){let Le,Se,Ce,Oe,et,ft,De,dt,Vt,At=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(Q!==null)Le=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,et=Q.min.y,ft=Q.isBox3?Q.min.z:0;else{let mt=Math.pow(2,-$);Le=Math.floor(At.width*mt),Se=Math.floor(At.height*mt),E.isDataArrayTexture?Ce=At.depth:E.isData3DTexture?Ce=Math.floor(At.depth*mt):Ce=1,Oe=0,et=0,ft=0}Z!==null?(De=Z.x,dt=Z.y,Vt=Z.z):(De=0,dt=0,Vt=0);let bt=ge.convert(z.format),un=ge.convert(z.type),Ne;z.isData3DTexture?(je.setTexture3D(z,0),Ne=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(je.setTexture2DArray(z,0),Ne=H.TEXTURE_2D_ARRAY):(je.setTexture2D(z,0),Ne=H.TEXTURE_2D),de.activeTexture(H.TEXTURE0),de.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),de.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),de.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Mn=de.getParameter(H.UNPACK_ROW_LENGTH),xt=de.getParameter(H.UNPACK_IMAGE_HEIGHT),rs=de.getParameter(H.UNPACK_SKIP_PIXELS),fn=de.getParameter(H.UNPACK_SKIP_ROWS),Go=de.getParameter(H.UNPACK_SKIP_IMAGES);de.pixelStorei(H.UNPACK_ROW_LENGTH,At.width),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,At.height),de.pixelStorei(H.UNPACK_SKIP_PIXELS,Oe),de.pixelStorei(H.UNPACK_SKIP_ROWS,et),de.pixelStorei(H.UNPACK_SKIP_IMAGES,ft);let zi=E.isDataArrayTexture||E.isData3DTexture,os=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let mt=ze.get(E),cn=ze.get(z),Hn=ze.get(mt.__renderTarget),Ut=ze.get(cn.__renderTarget);de.bindFramebuffer(H.READ_FRAMEBUFFER,Hn.__webglFramebuffer),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Kt=0;Kt<Ce;Kt++)zi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,$,ft+Kt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(z).__webglTexture,Ee,Vt+Kt)),H.blitFramebuffer(Oe,et,Oe+Le,et+Se,De,dt,De+Le,dt+Se,H.DEPTH_BUFFER_BIT,H.NEAREST);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||ze.has(E)){let mt=ze.get(E),cn=ze.get(z);de.bindFramebuffer(H.READ_FRAMEBUFFER,I),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let Hn=0;Hn<Ce;Hn++)zi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.__webglTexture,$,ft+Hn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,$),os?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,cn.__webglTexture,Ee,Vt+Hn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,cn.__webglTexture,Ee),$!==0?H.blitFramebuffer(Oe,et,Oe+Le,et+Se,De,dt,De+Le,dt+Se,H.COLOR_BUFFER_BIT,H.NEAREST):os?H.copyTexSubImage3D(Ne,Ee,De,dt,Vt+Hn,Oe,et,Le,Se):H.copyTexSubImage2D(Ne,Ee,De,dt,Oe,et,Le,Se);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else os?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Ne,Ee,De,dt,Vt,Le,Se,Ce,bt,un,At.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Ne,Ee,De,dt,Vt,Le,Se,Ce,bt,At.data):H.texSubImage3D(Ne,Ee,De,dt,Vt,Le,Se,Ce,bt,un,At):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ee,De,dt,Le,Se,bt,un,At.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ee,De,dt,At.width,At.height,bt,At.data):H.texSubImage2D(H.TEXTURE_2D,Ee,De,dt,Le,Se,bt,un,At);de.pixelStorei(H.UNPACK_ROW_LENGTH,Mn),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt),de.pixelStorei(H.UNPACK_SKIP_PIXELS,rs),de.pixelStorei(H.UNPACK_SKIP_ROWS,fn),de.pixelStorei(H.UNPACK_SKIP_IMAGES,Go),Ee===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Ne),de.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){D=0,T=0,V=null,de.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var fr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cy=new ds(-1,1,1,-1,0,1),Nh=class extends Ct{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},hy=new Nh,ji=class{constructor(e){this._mesh=new Ie(hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var es=class extends Nn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fi.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ji(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Po=class extends Nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Zl=class extends Nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Jl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new es(fr),this.copyPass.material.blending=Ii,this.timer=new uo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(r instanceof Po?i=!0:r instanceof Zl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $l=class extends Nn{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var gd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var dr=class n extends Nn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(o,r,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new qt(o,r,{type:hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new qt(o,r,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}let a=gd;this.highPassUniforms=Fi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new me(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fi.clone(fr.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,premultipliedAlpha:!0,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Tn,this._fsQuad=new ji(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new me(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);let s=[],o=[];for(let r=1;r<e;r+=2){let a=t[r],l=r+1<e?t[r+1]:0,c=a+l;s.push((r*a+(r+1)*l)/c),o.push(c)}return new nn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};dr.BlurDirectionX=new me(1,0);dr.BlurDirectionY=new me(0,1);var Io={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Kl=class extends Nn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fi.clone(Io.uniforms),this.material=new nr({name:Io.name,uniforms:this.uniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this._fsQuad=new ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===po?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _d={name:"HorizontalTiltShiftShader",uniforms:{tDiffuse:{value:null},h:{value:.001953125},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float hh = h * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * hh, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * hh, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`};var xd={name:"VerticalTiltShiftShader",uniforms:{tDiffuse:{value:null},v:{value:.001953125},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float vv = v * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * vv ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * vv ) ) * 0.051;

			gl_FragColor = sum;

		}`};var yd={name:"VignetteShader",uniforms:{tDiffuse:{value:null},offset:{value:1},darkness:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float offset;
		uniform float darkness;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			// Eskil's vignette

			vec4 texel = texture2D( tDiffuse, vUv );
			vec2 uv = ( vUv - vec2( 0.5 ) ) * vec2( offset );
			gl_FragColor = vec4( mix( texel.rgb, vec3( 1.0 - darkness ), dot( uv, uv ) ), texel.a );

		}`};var Lo=new O;function Bn(n,e,t,i,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Lo.copy(e),Lo[i]=0,Lo.normalize();let c=.5*r/(r+a),h=1-Lo.angleTo(n)/l;return Math.sign(Lo[t])===1?h*c:a/(r+a)+c+c*(1-h)}var di=class n extends Ot{constructor(e=1,t=1,i=1,s=2,o=.1){let r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(e,t,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,g=new O,m=.5/r;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*o,f[_+1]=h.y*Math.sign(l.y)+c.y*o,f[_+2]=h.z*Math.sign(l.z)+c.z*o,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/p)){case 0:g.set(1,0,0),d[v+0]=Bn(g,c,"z","y",o,i),d[v+1]=1-Bn(g,c,"y","z",o,t);break;case 1:g.set(-1,0,0),d[v+0]=1-Bn(g,c,"z","y",o,i),d[v+1]=1-Bn(g,c,"y","z",o,t);break;case 2:g.set(0,1,0),d[v+0]=1-Bn(g,c,"x","z",o,e),d[v+1]=Bn(g,c,"z","x",o,i);break;case 3:g.set(0,-1,0),d[v+0]=1-Bn(g,c,"x","z",o,e),d[v+1]=1-Bn(g,c,"z","x",o,i);break;case 4:g.set(0,0,1),d[v+0]=1-Bn(g,c,"x","y",o,e),d[v+1]=1-Bn(g,c,"y","x",o,t);break;case 5:g.set(0,0,-1),d[v+0]=Bn(g,c,"x","y",o,e),d[v+1]=1-Bn(g,c,"y","x",o,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function vd(n){let{X:e,Z:t,L:i,S:s,add:o,box:r,boxAt:a,cyl:l,solid:c,block:h,fade:f,fades:u,occluder:d,M:p,std:g,rnd:m,canvasTex:_,noise:v,shadowy:w,world:M}=n,A=uy(_,v,m);M.items=M.items||[];let x=(L,k,Y,ne,G,q,_e=!0)=>{let Xe=new Ie(L,k);return Xe.position.set(Y,ne,G),Xe.castShadow=_e,Xe.receiveShadow=!0,q.add(Xe),Xe},y=(L,k,Y=0,ne=0,G)=>{let q=new Et;return q.position.set(e(L),Y,t(k)),q.rotation.y=ne,o(q,G),q},S=(L,k,Y)=>new Ot(L,k,Y),N=(L,k,Y,ne)=>new di(L,k,Y,2,Math.min(ne,L/2,k/2,Y/2)),R=(L,k,Y,ne=14)=>new Pn(L,k,Y,ne),F=(L,k=12)=>new Ln(L,k,Math.max(6,k*.7|0)),X={s:0,e:Math.PI/2,n:Math.PI,w:-Math.PI/2},K=(L,k,Y,ne,G,q,_e)=>{let Xe=new Ie(new Pt(ne,G),_e);return Xe.position.set(e(L),q,t(k)),Xe.rotation.y=X[Y],Xe.receiveShadow=!0,o(Xe),Xe},I=(L,k,Y,ne,G,q,_e,Xe={})=>{let Mt=y(Y,ne,G);_e(Mt),w(Mt);let H={id:L,name:k,g:Mt,px:Y,py:ne,y:G,kind:q,...Xe};return M.items.push(H),H},P={oak:g({map:A.oak,roughness:.65}),oakDoor:g({map:A.oakDoor,roughness:.65}),oakPale:g({color:"#e4c48f",roughness:.6}),oakDark:g({color:"#8a6440",roughness:.7}),white:g({color:"#f6f4ef",roughness:.45}),black:g({color:"#1d1c21",roughness:.35}),matt:g({color:"#2a2a2e",roughness:.8}),steel:g({color:"#cfd3d7",metalness:.75,roughness:.28}),gold:g({color:"#d6ad55",metalness:.8,roughness:.3}),navy:g({map:A.velvet,roughness:1}),pink:g({map:A.boucle,roughness:1}),mustard:g({map:A.mustard,roughness:1}),marble:g({map:A.marble,roughness:.22}),grey:g({color:"#9a9ea4",roughness:.9}),greySeat:g({color:"#a3a7a6",roughness:1}),cream:g({color:"#efe6d2",roughness:.9}),screen:g({color:"#0d0f13",roughness:.12,metalness:.4}),acrylic:new sn({color:"#eef6ff",transparent:!0,opacity:.18,roughness:.05,depthWrite:!1}),sheer:new sn({color:"#fbf8f2",transparent:!0,opacity:.72,roughness:1,side:rn}),plush:L=>g({color:L,roughness:1})},D=L=>g({color:L,roughness:.5}),T=(L,k)=>{k.g.traverse(Y=>{Y.isMesh&&(Y.material=Y.material.clone(),Y.material.transparent=!0,Y.userData.glow=Y.material.emissiveIntensity)}),L.meshes.push(k.g),k.fadeWith=L};{for(let[G,q]of[[395,427],[461,500]])r([88,G,116,q],.17,.56,P.oak);r([88,427,116,461],.17,.34,P.oak),r([88,427,116,461],.52,.56,P.oak),r([88,427,99,461],.34,.52,P.oakDark);for(let G=0;G<11;G++)a(106-G%3,429.5+G*2.9,.2,.014,.345,.5-G%4*.015,D(["#1c1c1c","#e9e2d0","#b8473d","#2f4a6b","#d9a441"][G%5]));for(let[G,q,_e,Xe]of[[395,427,.17,.56],[461,500,.17,.56],[427,461,.17,.34]])K(116+.25,(G+q)/2,"e",i(q-G)-.006,Xe-_e-.008,(_e+Xe)/2,P.oakDoor);for(let[G,q,_e]of[[465,.47,1],[424,.47,1],[444,.25,0]])a(117,G,.015,_e?.015:.07,q-(_e?.05:.008),q+(_e?.05:.008),P.black);for(let[G,q]of[[92,399],[112,399],[112,496],[92,496]])l(G,q,.024,.014,0,.17,P.oakPale,8);r([88,395,116,500],.56,.56+.012,P.oak),c([88,395,116,500],.17,.56+.012),d([88,397,93,498],a(89.6,447.5,.045,1.45,.86,1.69,P.black,.008),K(91.3,447.5,"e",1.41,.79,1.275,P.screen),a(91.4,447.5,.004,.02,.862,.87,g({color:"#ff3030",emissive:"#ff2020",emissiveIntensity:2}))),c([88,397,92,498],.86,1.69,!1),a(97,450,.1,1,.56+.012,.56+.08,P.matt,.02),a(98,413,.2,.22,.56+.012,.56+.05,P.black,.008),a(104,480,.2,.36,.56+.012,.56+.025,P.oakDark),fe(y(104,490,.56+.025,Math.PI/2),1,D("#f4f2ec")),Pe(y(105,478,.56+.025,Math.PI/2),D("#26262a")),Pe(y(103,471,.56+.025,Math.PI/2),D("#9a968e")),We(y(103,429,.56+.012,Math.PI/2));{let G=y(102,418,.5720000000000001,Math.PI/2);x(R(.025,.03,.07,10),D("#f3eee4"),0,.035,0,G),x(F(.03),D("#e8803a"),0,.09,0,G),x(S(.07,.025,.04),D("#c43c32"),0,.0125,.03,G)}}j(104,380,1.75);{let L=y(88.5,386,1.98,Math.PI/2);d([87,375,92,397],L);let k=x(R(.15,.15,.035,28),P.white,0,0,0,L);k.rotation.x=Math.PI/2;let Y=x(new ci(.135,28),D("#f1efe9"),0,0,.019,L,!1);for(let[ne,G]of[[.9,.07],[3.6,.1]]){let q=x(S(.007,G,.003),D("#b9b6b0"),Math.sin(ne)*G/2,Math.cos(ne)*G/2,.022,L,!1);q.rotation.z=-ne}}let V=(L,k,Y)=>{let ne=x(R(k,k*1.05,.1,11),g({color:"#a87443",roughness:.85,flatShading:!0}),0,Y-.05,0,L);x(new ci(k*.97,11),g({map:A.rings,roughness:.8}),0,Y+.002,0,L).rotation.x=-Math.PI/2;for(let G=0;G<3;G++){let q=G*2.1,_e=x(R(.008,.008,Y-.08,5),P.black,Math.cos(q)*k*.55,(Y-.1)/2,Math.sin(q)*k*.55,L);_e.rotation.z=Math.cos(q)*.12,_e.rotation.x=-Math.sin(q)*.12}};V(y(101,516,0,.7),.16,.3),c([101-10.5,516-10.5,101+10.5,516+10.5],.2,.3),I("stump","Stump table",112,539,0,"push",L=>V(L,.14,.27),{r:9,h:.27}),a(89.2,568,.035,.62,.22,.64,P.white,.01);for(let L=0;L<9;L++)a(90.8,568,.002,.56,.55+L*.007,.553+L*.007,D("#e2e0da"));a(90.6,579,.004,.05,.3,.36,D("#cfd4d8"));{a(91,566,.12,.24,1.62,1.84,P.white,.005),K(95.6,566,"e",.18,.16,1.73,g({map:A.art.birds}));let L=y(91,566,1.84,Math.PI/2);d([87,556,96,576],L),x(R(.04,.05,.1,10),D("#f6f3ec"),0,.05,0,L),x(F(.04),D("#f6f3ec"),0,.13,0,L),x(F(.035,8),D("#3a66c9"),0,.17,-.01,L).scale.set(1.3,.7,1.2),x(S(.05,.012,.01),D("#222"),0,.135,.038,L)}ae(88.5,618,"e",1.55,.3,.36,A.art.cafe,!0);for(let[L,k]of[[121,141],[258,279]])Fe(L,k,342);{let L=y(141,371,0,.75),k=P.pink;x(N(.6,.14,.52,.06),k,0,.38,.02,L),x(N(.6,.1,.5,.05),k,0,.47,.04,L);let Y=x(N(.66,.46,.14,.07),k,0,.7,-.22,L);Y.rotation.x=-.18;for(let q of[-.31,.31]){let _e=x(N(.1,.32,.5,.05),k,q,.52,-.02,L);_e.rotation.z=q*-.1}for(let[q,_e]of[[-.24,.2],[.24,.2],[-.24,-.2],[.24,-.2]]){let Xe=x(R(.012,.008,.32,6),P.black,q,.16,_e,L);Xe.rotation.x=_e>0?-.2:.2}let ne=x(N(.5,.02,.56,.01),g({map:A.cow,roughness:1}),-.03,.935,-.24,L);ne.rotation.x=-1.35,x(N(.42,.02,.3,.01),g({map:A.cow,roughness:1}),-.06,.53,.06,L);let G=new Et;G.position.set(.13,.72,-.11),G.rotation.x=-.25,L.add(G);for(let q=0;q<6;q++){let _e=q/6*Math.PI*2;x(F(.055,8),P.plush("#f0a23a"),Math.cos(_e)*.07,Math.sin(_e)*.07,0,G).scale.set(1,1,.45)}x(F(.05,8),P.plush("#f6c64a"),0,0,.02,G).scale.set(1,1,.5),x(F(.05,8),P.plush("#5f9c4a"),.02,-.12,-.01,G).scale.set(1.4,.7,.4),c([126,356,156,386],.2,.5),c([118,350,132,372],.5,.95,!1)}I("pouf","Mustard pouf",176,386,0,"push",L=>{let k=x(F(.27,18),P.mustard,0,.15,0,L);k.scale.y=.58,x(R(.06,.06,.01,10),D("#b98a26"),0,.305,0,L)},{r:17,h:.3});{let L=y(322,380,0,Math.PI/2),k=P.black;x(S(.07,.05,.95),k,0,.03,0,L),x(S(.5,.05,.07),k,0,.03,-.42,L),x(S(.45,.05,.07),k,0,.03,.42,L);let Y=x(R(.22,.22,.06,24),P.steel,0,.33,-.3,L);Y.rotation.z=Math.PI/2;let ne=x(R(.16,.16,.065,20),k,0,.33,-.3,L);ne.rotation.z=Math.PI/2;let G=x(S(.06,1.05,.06),k,0,.62,-.32,L);G.rotation.x=.28,x(S(.42,.04,.05),k,0,1.13,-.48,L);for(let _e of[-.2,.2])x(S(.04,.16,.04),k,_e,1.2,-.5,L);x(S(.1,.12,.06),D("#333438"),0,1.02,-.43,L);let q=x(S(.06,.8,.06),k,0,.48,.2,L);q.rotation.x=-.35,x(N(.2,.07,.3,.03),k,0,.93,.32,L),c([300,365,346,396],0,.62,!1),c([316,384,330,400],.9,.97)}{let L=n.rug([122,400,240,572],A.beni,.016);L.material.roughness=1;let k=new Ie(new Pt(i(118)+.04,i(172)+.04),g({color:"#d7cfbf",roughness:1}));k.rotation.x=-Math.PI/2,k.position.set(e(181),.008,t(486)),k.receiveShadow=!0,o(k)}u([148,410,188,494],.46,()=>{let L=y(168,452,0,-.1);x(R(1,1,.03,40),P.marble,0,.435,0,L).scale.set(.27,1,.6);for(let Y of[-.38,.38])for(let ne of[-1,1]){let G=x(R(.008,.008,.48,5),P.black,0,.21,Y,L);G.rotation.z=ne*.55,x(R(.011,.011,.04,6),P.gold,ne*.125,.02,Y,L)}x(S(.006,.006,.76),P.black,0,.3,0,L)}),c([150,412,186,492],.41,.45),u([190,408,254,550],.9,()=>{let L=P.navy,k=.17;r([194,412,250,546],k,.37,L,{round:.05}),r([239,410,252,548],k,.64,L,{round:.05});for(let[Y,ne]of[[410,421],[537,548]])r([192,Y,252,ne],k,.61,L,{round:.05});for(let Y=0;Y<3;Y++){let ne=421+Y*38.7;r([193,ne+.6,240,ne+38.1],.37,.5,L,{round:.055});let G=r([228,ne+1,245,ne+37.7],.47,.9,L,{round:.07});G.rotation.z=-.16}for(let[Y,ne]of[[196,414],[248,414],[248,544],[196,544]])l(Y,ne,.02,.014,0,k,P.oakDark,8);r([191,517,241,538],.5,.515,g({map:A.throw,roughness:1})),r([188.5,517,192.5,538],.2,.515,g({map:A.throw,roughness:1}))}),c([192,410,252,548],.17,.5),c([239,410,252,548],.17,.9),c([192,410,252,421],.17,.61),c([192,537,252,548],.17,.61);let W=M.occluders.at(-1);I("cushionY","Mustard cushion",226,438,.5,"decor",L=>{let k=x(N(.11,.4,.4,.05),P.mustard,0,.19,0,L);k.rotation.z=-.2}),I("cushionR","Patterned cushion",228,458,.5,"decor",L=>{let k=x(N(.1,.34,.34,.05),g({map:A.patCushion,roughness:1}),0,.16,0,L);k.rotation.z=-.25,k.rotation.x=.2}),I("teddy","Teddy plush",230,476,.62,"decor",L=>Qe(L)),I("tub","Tissue tub",207,505,.5,"swat",L=>{x(N(.2,.09,.14,.015),P.acrylic,0,.045,0,L,!1);let k=x(R(.05,.05,.1,12),D("#fbfaf6"),0,.06,0,L);k.rotation.z=Math.PI/2},{r:7}),I("remote","TV remote",205,455,.5,"swat",L=>{x(N(.05,.02,.17,.008),P.black,0,.01,0,L),x(S(.012,.004,.012),D("#e03a3a"),0,.022,-.06,L,!1)},{r:5}),M.items.slice(-5).forEach(L=>T(W,L)),I("cup","Takeaway cup",160,432,.45,"swat",L=>{x(R(.04,.03,.12,12),D("#f4efe6"),0,.06,0,L),x(R(.042,.042,.015,12),D("#3a3a3e"),0,.125,0,L),x(R(.041,.036,.04,12),D("#7a5236"),0,.06,0,L)},{r:5}),I("sock","Stray sock",336,528,.88,"swat",L=>{x(N(.07,.03,.16,.014),D("#d85a5a"),0,.015,0,L),x(N(.075,.032,.04,.014),D("#f4efe6"),0,.016,-.07,L),x(N(.09,.028,.06,.014),D("#d85a5a"),.02,.014,.08,L)},{r:6});{let L=y(212,362),k=x(new tn(.2,.07,10,22),P.plush("#cdbfae"),0,.07,0,L);k.rotation.x=-Math.PI/2,x(R(.2,.21,.06,22),P.plush("#efe6d6"),0,.03,0,L),c([199,349,225,375],0,.08)}for(let[L,k]of[[662,"#e07a5f"],[678,"#5f8fe0"]])I("bowl"+L,"Food bowl",101,L,0,"bowl",Y=>{x(R(.075,.055,.05,16),D(k),0,.025,0,Y);let ne=x(F(.06,10),D("#b5793f"),0,.045,0,Y);ne.scale.y=.3,Y.userData.food=ne},{full:!0});for(let L of M.items.filter(k=>k.kind==="bowl"))L.food=L.g.userData.food;a(101,670,.2,.44,0,.006,D("#d9cfc0"));{let L=[328,410,355,535];r([329,411,355,534],0,.06,D("#bfc0ba")),r([L[0],L[1],L[2],L[3]],.06,.84,D("#d9dad4")),K(L[0]-.25,(L[1]+L[3])/2,"w",i(L[3]-L[1])-.01,.77,.45,g({map:A.sideFront,roughness:.7})),r([L[0]-1.5,L[1]-1.5,L[2],L[3]+1.5],.84,.88,P.oak,{round:.006}),c([L[0]-1.5,L[1]-1.5,L[2],L[3]+1.5],0,.88);let k=.88;{let Y=y(341,421,k);x(R(.09,.08,.13,18),P.white,0,.065,0,Y);for(let ne=0;ne<14;ne++){let G=m()*6.28,q=m()*.09;x(F(.03+m()*.02,6),p.leaf[ne%5],Math.cos(G)*q,.2+m()*.1,Math.sin(G)*q,Y)}x(R(.006,.008,.1,5),P.oakDark,0,.17,0,Y)}for(let Y of[412,431])Te(y(343,Y,k,-Math.PI/2));{let Y=y(342,457,k,Math.PI/2);x(S(.5,.02,.22),D("#2b2b2e"),0,.01,0,Y),x(S(.5,.2,.22),P.acrylic,0,.12,0,Y,!1),x(S(.24,.06,.13),D("#fbfbf8"),0,.1,0,Y);for(let[ne,G]of[[-.1,-.05],[.1,-.05],[-.1,.05],[.1,.05]])x(R(.004,.004,.05,4),D("#fbfbf8"),ne,.045,G,Y);x(S(.1,.03,.08),D("#fbfbf8"),-.04,.145,-.01,Y),x(S(.04,.03,.01),D("#3b8f63"),.15,.035,.06,Y),x(S(.03,.02,.02),D("#e5c23a"),.17,.03,-.06,Y)}I("giftA","Mug box",343,483,k,"decor",Y=>{x(S(.12,.14,.12),D("#c9bfae"),0,.07,0,Y),x(S(.1,.1,.01),D("#7a4a2a"),0,.07,.062,Y)}),I("giftB","Mug box",337,494,k,"decor",Y=>{x(S(.13,.17,.12),D("#6e2d2d"),0,.085,0,Y)});{let Y=y(344,508,k);x(R(.075,.075,.3,18),new sn({color:"#1f2f6e",transparent:!0,opacity:.85,roughness:.1}),0,.15,0,Y);for(let _e=0;_e<8;_e++)x(F(.03,6),D("#2c3550"),(m()-.5)*.08,.03+_e*.03,(m()-.5)*.08,Y);x(F(.09,14),P.plush("#4fa3e8"),-.01,.38,.02,Y).scale.set(1,.85,.8);let G=x(new Yn(.05,.09,10),P.plush("#4fa3e8"),-.01,.48,.02,Y);G.rotation.z=.3;for(let _e of[-.03,.03])x(F(.016,6),D("#ffffff"),_e,.4,-.065,Y);x(S(.05,.015,.01),D("#c0392b"),0,.36,-.07,Y),x(F(.07,12),P.plush("#f08c2c"),.05,.36,.07,Y).scale.set(1,.8,.8),x(R(.004,.004,.2,4),D("#ffffff"),-.06,.43,-.04,Y),x(F(.035,8),D("#f4f2ee"),-.07,.55,-.04,Y),x(new Yn(.012,.03,6),D("#f2b43a"),-.07,.55,-.08,Y).rotation.x=-Math.PI/2}{let Y=y(334,517,k);x(F(.045,10),D("#f3f1ec"),0,.04,0,Y).scale.set(1,.8,1.2),x(F(.012,6),D("#222"),-.03,.06,-.03,Y)}ae(355,422,"w",1.43,.42,.6,A.art.leaf),ae(355,451,"w",1.86,.36,.27,A.art.dark,!0),ae(355,452,"w",1.3,.4,.52,A.art.tram,!0),ae(355,484,"w",1.72,.48,.64,A.art.tree),ae(355,486,"w",1.17,.43,.31,A.art.still,!0),ae(355,528,"w",1.45,.8,.8,A.art.people,!0);for(let[Y,ne,G]of[[481,1.34,"#2e7d4f"],[489,1.34,"#b0473a"],[496,1.34,"#6b3b2b"],[524,1.87,"#e9e6de"],[536,1.87,"#26262a"],[418,1.75,"#2e7d4f"]]){let q=y(353,Y,ne,Math.PI/2);d([350,Y-4,356,Y+4],q),x(S(.1,.06,.03),D(G),0,.03,0,q),x(S(.09,.012,.031),D("#d8e6ee"),0,.045,0,q),x(S(.09,.01,.031),D("#d8e6ee"),0,.018,0,q)}}I("laundry","Laundry bag",336,552,0,"push",L=>{let k=x(R(.15,.17,.46,14),g({map:A.bag,roughness:1}),0,.23,0,L);k.scale.z=.8;let Y=x(R(.16,.15,.06,14),D("#efebe2"),.01,.47,0,L);Y.rotation.z=.15,Y.scale.z=.8},{r:12,h:.5});{let L=M.walls.find(k=>k.r[0]===302&&k.r[1]===609);if(L){let k=new Ie(new Pt(.24,.34),g({map:A.calendar,roughness:.9}));k.position.set(.05,1.52,-i(5)/2-.004),k.rotation.y=Math.PI,L.g.add(k)}}{d([87,694,127,735],r([87,695,127,735],0,2.36,P.white,{round:.006}),K(107,694.6,"n",i(40)-.01,2.34,1.18,g({map:A.tallFront,roughness:.45}))),c([87,695,127,735],0,2.36);let ne=M.group.children.length;r([127,699,354,735],0,.08,P.matt),r([127,697,354,735],.08,.88,P.white),K(481/2,697-.25,"n",i(227)-.01,.8,.48,g({map:A.baseFront,roughness:.4})),a(170,694,.5,.02,.73,.745,P.steel);for(let[he,Re,Ze]of[[164,"#e9e2d2",.34],[176,"#2f7a62",.26]]){let de=a(he,693.4,.1,.012,.745-Ze,.76,g({map:A.towel,color:Re,roughness:1}));de.rotation.y=(he-170)*.02}a(226,694,.012,.02,.25,.75,P.steel);{let he=a(262,694.4,.1,.02,.5,.7,P.plush("#9a9aa0"));he.rotation.z=.1}r([127,694,354,735],.88,.92,g({color:"#2a2a2e",roughness:.25})),c([127,694,354,735],0,.92);let G=M.group.children.slice(ne);{let he=A.tiles.clone();he.needsUpdate=!0,he.repeat.set(9,1.6),K(481/2,735-.3,"n",i(227),.55,1.195,g({map:he,roughness:.3}))}let q=(he,Re,Ze,de,Nt=1)=>{r([he,714,Re,735],Ze,Ze+.02,P.oakDark),r([he,714,Re,735],de-.02,de,P.oakDark),r([he,714,he+1,735],Ze,de,P.matt),r([Re-1,714,Re,735],Ze,de,P.matt),r([he,733,Re,735],Ze,de,P.oakDark);for(let ze=1;ze<Nt;ze++)r([he+1,715,Re-1,735],Ze+ze*(de-Ze)/Nt,Ze+ze*(de-Ze)/Nt+.015,P.oakDark)},_e=M.group.children.length;q(127,146,1.45,2.36,3);for(let he=0;he<3;he++)for(let Re=0;Re<2;Re++){let Ze=1.47+he*.303;l(132+Re*8,724,.03,.026,Ze,Ze+.08+Re*.03,D(["#f3f0e8","#3d6a8f","#e9c46a","#f3f0e8","#2a2a2e","#d95b43"][he*2+Re]),10)}r([146,714,248,735],1.45,2.36,P.white),K(197,713.7,"n",i(102)-.01,.9,1.905,g({map:A.cabFront,roughness:.45})),a(172,712,.5,.32,1.41,1.45,P.steel),q(248,312,1.45,1.92);{let he=y(266,724,1.47),Re=x(N(.42,.1,.26,.04),P.white,0,.05,0,he);x(N(.44,.015,.28,.007),P.white,0,.105,0,he)}{let he=y(296,724,1.47);x(R(.13,.12,.14,20),g({color:"#e0632e",roughness:.35}),0,.07,0,he),x(R(.135,.135,.03,20),g({color:"#e0632e",roughness:.35}),0,.15,0,he);for(let Re of[-.15,.15])x(S(.05,.025,.06),g({color:"#e0632e"}),Re,.12,0,he)}r([248,714,312,735],1.92,2.36,P.white),K(280,713.7,"n",i(64)-.01,.43,2.14,g({map:A.cabFront2,roughness:.45})),r([312,714,354,735],1.45,2.36,P.white),K(333,713.7,"n",i(42)-.01,.43,2.14,g({map:A.cabFront2,roughness:.45})),a(333,713,.55,.03,1.5,1.85,g({map:A.micro,roughness:.2}));let Xe=M.group.children.slice(_e);c([127,714,354,735],1.45,2.36);let Mt=a(481/2,716,i(225),.02,1.43,1.445,g({color:"#dfe5ec",emissive:"#cfe0ff",emissiveIntensity:.5}));Mt.castShadow=!1,d([127,712,354,735],...Xe,Mt);{let he=new On("#e6eeff",1.3,2.8,1.6);he.position.set(e(240),1.32,t(722)),o(he),M.lights.push(he)}let H=M.group.children.length;a(170,716,.58,.5,.92,.924,D("#0b0b0d"));for(let[he,Re,Ze]of[[-9,-7,.09],[9,-7,.07],[-9,7,.07],[9,7,.09]]){let de=new Ie(new io(Ze*.82,Ze,24),D("#34343a"));de.rotation.x=-Math.PI/2,de.position.set(e(170+he),.926,t(716+Re)),o(de)}{let he=y(178,720,.924);x(R(.15,.15,.24,18),P.matt,0,.12,0,he),x(R(.14,.15,.08,18),P.black,0,.28,0,he),x(R(.04,.04,.03,10),P.steel,0,.34,0,he),x(S(.1,.06,.02),D("#40c8ff"),0,.16,-.15,he,!1)}{let he=y(157,706,.924),Re=x(R(.11,.07,.06,16),D("#f2efe8"),0,.03,0,he)}{let he=y(196,712,.92);x(R(.07,.065,.22,14),g({color:"#e6f1f6",transparent:!0,opacity:.55,roughness:.05}),0,.11,0,he,!1),x(R(.06,.06,.14,12),g({color:"#bfe1f0",transparent:!0,opacity:.5}),0,.07,0,he,!1),x(new tn(.05,.01,6,10),P.white,.08,.13,0,he).rotation.y=Math.PI/2}{let he=y(212,726,.92);x(R(.07,.08,.2,14),P.white,0,.1,0,he),x(R(.03,.03,.02,10),P.matt,0,.21,0,he),x(new tn(.055,.012,6,10,Math.PI),P.matt,-.07,.12,0,he).rotation.z=Math.PI/2}{let he=y(244,724,.92);x(S(.3,.1,.12),g({color:"#e7e1d6",roughness:.5}),0,.05,0,he);for(let Re of[-.1,0,.1])x(R(.025,.025,.01,10),P.white,Re,.07,-.062,he,!1).rotation.x=Math.PI/2}{let he=y(229,727,.92);x(R(.035,.05,.12,10),D("#f2efe6"),0,.06,0,he),x(R(.05,.05,.04,14),D("#f2efe6"),0,.14,0,he),x(R(.04,.04,.01,14),D("#f6f3ee"),0,.162,-.042,he,!1).rotation.x=Math.PI/2,x(R(.07,.06,.02,14),P.steel,0,.19,0,he)}for(let[he,Re]of[[1.02,3],[1.18,4],[1.33,2]]){a(242,731.5,.32,.09,he,he+.015,P.white);for(let Ze=0;Ze<Re;Ze++)l(236+Ze*4.5,731,.025,.025,he+.015,he+.085,D(["#f4efe6","#e8a23a","#c0392b","#3d6a8f"][(Ze+Re)%4]),10)}a(281,715,.6,.42,.918,.924,P.steel),a(281,715,.54,.36,.923,.925,D("#4d5055"));{let he=y(281,730,.92);x(R(.016,.02,.34,8),P.black,0,.17,0,he);let Re=x(new tn(.08,.012,6,12,Math.PI),P.black,0,.34,-.08,he);Re.rotation.y=Math.PI/2,x(R(.014,.014,.1,6),P.black,0,.3,-.16,he)}{let he=y(266,728,.92);x(S(.18,.07,.09),P.black,0,.035,0,he),x(R(.025,.025,.17,8),D("#3e9b4f"),-.05,.1,0,he),x(R(.025,.025,.14,8),D("#e9eef0"),.03,.08,0,he),x(S(.06,.03,.04),D("#e8d23a"),.06,.09,0,he)}{let he=y(325,722,.92);x(S(.4,.02,.3),P.black,0,.01,0,he);for(let Re=0;Re<7;Re++){let Ze=x(R(.1,.1,.01,16),P.white,-.15+Re*.045,.11,-.04,he);Ze.rotation.z=Math.PI/2-.1}for(let Re=0;Re<3;Re++)x(R(.05,.04,.07,12),P.white,.1+Re%2*.06,.045+Re*.03,.08,he)}a(322,733,.55,.015,1.25,1.27,P.steel);for(let he=0;he<8;he++){let Re=a(307+he*4.5,731.5,.025,.01,1.06,1.25,D(["#f2f0ea","#9aa0a6","#2a2a2e","#d9d4c8"][he%4]));Re.castShadow=!1}{let he=l(347,731,.05,.05,1.2,1.42,D("#fbfaf6"),12);he.rotation.z=Math.PI/2,he.position.set(e(346),1.3,t(730))}f([127,690,354,735],1.3,[...G,...M.group.children.slice(H)]),I("teacup","Teacup",222,711,.92,"swat",he=>{x(R(.05,.035,.06,14),g({map:A.cupInk,roughness:.4}),0,.03,0,he),x(new tn(.022,.007,6,10),P.white,.055,.035,0,he),x(R(.075,.075,.006,14),P.white,0,.003,0,he)},{r:5}),I("scissors","Scissors",252,707,.92,"swat",he=>{for(let Re of[-.25,.25]){let Ze=x(S(.012,.006,.12),P.steel,Math.sin(Re)*.02,.004,0,he);Ze.rotation.y=Re}for(let Re of[-.025,.025])x(new tn(.018,.007,5,10),D("#c0392b"),Re,.005,.07,he).rotation.x=-Math.PI/2},{r:5})}{let L=M.group.children.length,k=y(345,626);x(N(.26,.64,.3,.05),g({color:"#c9cbce",metalness:.5,roughness:.35}),0,.32,0,k),x(N(.27,.04,.31,.02),D("#d9dbde"),0,.65,0,k),x(S(.08,.02,.06),P.black,-.15,.02,0,k),c([336,616,354,636],0,.67);let Y=[328,641,354,673],ne=P.white;for(let[q,_e]of[[Y[0]+1,Y[1]+1],[Y[2]-1,Y[1]+1],[Y[2]-1,Y[3]-1],[Y[0]+1,Y[3]-1]])a(q,_e,.02,.02,0,1.26,ne);for(let q of[.02,.28,.55,.82,1.24])r(Y,q,q+.02,ne);for(let[q,_e]of[[.04,.27],[.31,.54]])r([Y[0]+1,Y[1]+1,Y[2]-1,Y[3]-1],q,_e,g({color:"#eef3f5",transparent:!0,opacity:.55,roughness:.2})),a(Y[0]+1,(Y[1]+Y[3])/2,.01,.4,(q+_e)/2-.002,(q+_e)/2+.002,D("#ffffff"));for(let q=0;q<3;q++)l(340,646+q*10,.06,.04,.07,.2-q*.03,D(["#c98a4a","#e9e2d4","#b0473a"][q]),10);for(let q=0;q<2;q++)a(341,650+q*13,.25,.17,.57,.7,g({color:"#f4f0ea",transparent:!0,opacity:.8}));{let q=l(340,664,.1,.06,.84,.93,D("#f3f1ec"),14);l(340,649,.12,.08,.84,.96,D("#f3f1ec"),14)}l(339,650,.09,.09,1.26,1.46,D("#f1ede4"),14),l(341,665,.13,.1,1.26,1.32,P.steel,16),l(341,665,.12,.09,1.32,1.37,P.steel,16),c(Y,0,1.27),d([326,614,356,676],...M.group.children.slice(L)),a(316,676,.2,.14,0,.11,g({map:A.box,roughness:.8})),I("treatjar","Treat jar",331,687,0,"bowl",q=>{x(R(.07,.07,.2,14),g({color:"#e9f1ee",transparent:!0,opacity:.55,roughness:.05}),0,.1,0,q,!1);let _e=x(R(.062,.062,.12,12),D("#b5793f"),0,.065,0,q);q.userData.food=_e,x(R(.072,.072,.03,14),P.matt,0,.215,0,q)},{full:!0});let G=M.walls.find(q=>q.r[0]===302&&q.r[1]===609);if(G){let q=new Et;q.position.set(-.36,0,i(5)/2+.035),G.g.add(q),x(N(.3,.38,.05,.02),P.black,0,.62,0,q);for(let _e of[-.07,.07]){let Xe=x(new tn(.07,.008,5,10,Math.PI),P.black,_e,.81,0,q)}x(S(.12,.06,.003),D("#e8e2d4"),0,.6,.027,q,!1),x(N(.18,.12,.03,.01),D("#e9b44a"),.05,.82,.01,q)}}{let L=M.group.children.length;r([88,600,211,632],.04,.9,P.white),r([90,602,209,630],0,.04,D("#bfc3c4")),K(149.5,632.3,"s",i(123)-.01,.84,.47,g({map:A.penFront,roughness:.45})),K(149.5,599.7,"n",i(123)-.01,.84,.47,g({map:A.islandFront,roughness:.5})),K(211.3,616,"e",i(32)-.01,.84,.47,g({map:A.islandEnd,roughness:.5})),r([87,593,215,637],.9,.95,P.oak,{round:.008}),c([87,593,215,637],0,.95);let k=.95;{let G=y(96,598,k);x(R(.045,.065,.24,12),g({color:"#6e5a48",roughness:1,flatShading:!0}),0,.12,0,G);for(let q=0;q<16;q++){let _e=m()*6.28,Xe=.2+m()*.35;x(R(.003,.003,.3,3),D("#b99a62"),Math.cos(_e)*.05,.34,Math.sin(_e)*.05,G).rotation.set(Math.sin(_e)*Xe,0,Math.cos(_e)*Xe),x(F(.022+m()*.02,5),D(["#caa56c","#d9bf8c","#a57a4c","#e4d2a8"][q%4]),Math.cos(_e)*(.06+Xe*.25),.47+m()*.1,Math.sin(_e)*(.06+Xe*.25),G)}}{let G=y(96,624,k);x(S(.07,.04,.32),D("#f4f2ee"),0,.02,0,G);for(let q of[-.08,0,.08])x(S(.045,.04,.04),D("#ffffff"),0,.06,q,G);for(let q=0;q<2;q++){let _e=x(new tn(.06,.005,4,12),D(q?"#1a1a1a":"#f0f0f0"),.05,.01,-.02+q*.05,G);_e.rotation.x=-Math.PI/2}}{let G=y(122,612,k);x(N(.24,.44,.34,.02),P.white,0,.22,0,G),x(N(.1,.34,.3,.02),new sn({color:"#dfe3ea",transparent:!0,opacity:.9,roughness:.1}),-.08,.24,0,G),x(S(.16,.015,.12),D("#9a9ea4"),.02,.008,.19,G),x(S(.04,.03,.01),D("#59b8e8"),.06,.34,.172,G,!1)}{let G=y(152,609,k);x(N(.28,.24,.27,.06),P.white,0,.12,0,G);let q=x(F(.13,18),D("#c8cdd2"),0,.22,0,G);q.scale.y=.45,x(R(.05,.05,.01,14),D("#7a7f86"),0,.2,.14,G,!1).rotation.x=Math.PI/2}{let G=y(178,612,k);x(R(.13,.13,.14,20),P.steel,0,.07,0,G);for(let q of[-.15,.15])x(S(.05,.02,.03),P.steel,q,.12,0,G)}{let G=y(190,628,k);x(R(.03,.035,.08,10),g({color:"#e8eef0",transparent:!0,opacity:.7}),0,.04,0,G);for(let q=0;q<5;q++)x(R(.002,.002,.22,3),P.black,Math.cos(q)*.01,.19,Math.sin(q)*.01,G).rotation.set(Math.sin(q*2)*.25,0,Math.cos(q*2)*.25)}{let G=y(204,632,k,-.2),q=x(S(.18,.18,.015),g({map:A.trivet,roughness:.8}),0,.09,0,G);q.rotation.x=-.25}I("lid","Pan lid",168,628,k,"swat",G=>{let q=x(F(.13,16),P.matt,0,0,0,G);q.scale.y=.25,x(S(.05,.03,.02),D("#111"),0,.04,0,G)},{r:9}),I("jug","Measuring jug",142,628,k,"swat",G=>{x(R(.05,.04,.1,12),g({map:A.jug,transparent:!0,opacity:.75,roughness:.1}),0,.05,0,G,!1),x(S(.012,.07,.03),g({color:"#f0f4f4",transparent:!0,opacity:.7}),.06,.06,0,G,!1)},{r:5}),I("bulbs1","Light-bulb box",198,606,k,"swat",G=>x(S(.08,.17,.06),g({map:A.bulbBox}),0,.085,0,G),{r:6}),I("bulbs2","Light-bulb box",207,608,k,"swat",G=>x(S(.08,.17,.06),g({map:A.bulbBox}),0,.085,0,G),{r:6}),f([87,593,215,637],1.45,M.group.children.slice(L));for(let G of[128,174])Bt(G,579);u([215,590,300,641],.76,()=>{r([215,590,300,641],.72,.76,P.oak,{round:.008});for(let[G,q]of[[220,595],[295,595],[295,636],[220,636]])a(G,q,.085,.085,0,.72,P.oak);r([217,592,298,595],.63,.72,P.oak),r([217,636,298,639],.63,.72,P.oak),r([216,592,219,639],.63,.72,P.oak),r([296,592,299,639],.63,.72,P.oak)});let Y=M.occluders.at(-1);c([215,590,300,641],.72,.76);for(let G of[238,277])Ye(G,578,0);for(let G of[236,275])_t(G,656);yt(312,628,Math.PI/2);let ne=.76;I("mug","Cat mug",262,628,ne,"swat",G=>{x(R(.045,.045,.1,14),P.matt,0,.05,0,G),x(new tn(.03,.009,6,10),P.matt,.05,.05,0,G),x(S(.05,.02,.002),D("#e8c27a"),0,.07,.046,G,!1)},{r:5}),I("jar","Coffee jar",248,632,ne,"swat",G=>{x(R(.04,.04,.1,12),g({color:"#c8ddd6",transparent:!0,opacity:.85,roughness:.15}),0,.05,0,G),x(R(.042,.042,.025,12),D("#4a3426"),0,.112,0,G)},{r:5}),I("glasses","Glasses",285,622,ne,"swat",G=>{for(let q of[-.035,.035]){let _e=x(new tn(.028,.004,5,14),P.black,q,.02,0,G);_e.rotation.x=-1.2}x(S(.02,.004,.004),P.black,0,.03,-.01,G)},{r:5}),I("thermos","Thermos",272,608,ne,"swat",G=>{x(R(.04,.04,.22,14),P.black,0,.11,0,G),x(R(.041,.041,.04,14),D("#3a3a3e"),0,.24,0,G)},{r:5}),I("coaster","Cork cat coaster",232,624,ne,"swat",G=>{let q=x(R(.08,.08,.008,12),D("#b88a5a"),0,.004,0,G);q.scale.z=.6;for(let _e of[-.04,.04])x(new Yn(.015,.03,4),D("#b88a5a"),.07,.004,_e*.5,G).rotation.z=-Math.PI/2},{r:6}),I("tissues","Tissue basket",241,604,ne,"swat",G=>{x(N(.16,.1,.12,.015),P.white,0,.05,0,G),x(F(.05,8),D("#ffffff"),0,.12,0,G).scale.set(1.2,.9,.8)},{r:7}),I("cap","Black cap",224,598,ne,"swat",G=>{x(F(.08,12),D("#1e1e22"),0,0,0,G).scale.set(1,.5,1.1),x(N(.14,.01,.08,.004),D("#1e1e22"),0,.005,.1,G)},{r:7}),I("dish","Glass dish",256,616,ne,"swat",G=>x(N(.16,.04,.11,.01),g({color:"#e8f2f2",transparent:!0,opacity:.5,roughness:.05}),0,.02,0,G,!1),{r:6}),M.items.slice(-8).forEach(G=>T(Y,G))}let B=(L,k,Y,ne=4.6)=>{let G=new On("#ffd9a8",Y,ne,1.4);return G.position.set(e(L),2.25,t(k)),o(G),M.lights.push(G),G};B(165,440,1.7),B(290,470,1.25);let ee=B(250,612,1.5);M.pendant={meshes:[],light:ee};function ae(L,k,Y,ne,G,q,_e,Xe=!1){let Mt=y(L,k,ne,X[Y]);Mt.position.x+={e:.02,w:-.02}[Y]||0;let H=G/2/s+2;d(Y==="e"||Y==="w"?[L-3,k-H,L+3,k+H]:[L-H,k-3,L+H,k+3],Mt),x(S(G+.04,q+.04,.025),P.oakPale,0,0,0,Mt),Xe&&x(new Pt(G,q),D("#f4efe4"),0,0,.0135,Mt,!1),x(new Pt(G*(Xe?.78:.98),q*(Xe?.78:.98)),g({map:_e,roughness:.9}),0,0,.014,Mt,!1)}function Fe(L,k,Y){let ne=i(k-L),G=new Pt(ne,2.12,18,1),q=G.attributes.position;for(let Xe=0;Xe<q.count;Xe++)q.setZ(Xe,Math.sin(q.getX(Xe)/ne*Math.PI*7)*.03);G.computeVertexNormals();let _e=new Ie(G,P.sheer);_e.position.set(e((L+k)/2),1.08,t(Y)),_e.castShadow=!0,o(_e),a((L+k)/2,Y,ne+.1,.02,2.16,2.18,P.white),d([L,Y-4,k,Y+4],_e)}function j(L,k,Y){let ne=y(L,k);x(R(.14,.12,.3,14),D("#3b3b3f"),0,.15,0,ne),x(new ci(.13,12),p.soil,0,.295,0,ne).rotation.x=-Math.PI/2;let G=x(R(.015,.025,Y-.3,6),P.oakDark,0,.3+(Y-.3)/2,0,ne);G.rotation.z=.04;let q=new Ln(.045,5,4);for(let _e=0;_e<150;_e++){let Xe=.45+m()*(Y-.45),Mt=.08+Math.sin((Xe-.3)/(Y-.3)*Math.PI)*.3,H=m()*6.28,he=Mt*(.4+m()*.6),Re=new Ie(q,p.leaf[_e*7%5]);Re.scale.set(1.3,.35,.8),Re.position.set(Math.cos(H)*he,Xe,Math.sin(H)*he),Re.rotation.set(m()*3,m()*3,m()*3),Re.castShadow=!0,ne.add(Re)}c([L-9,k-9,L+9,k+9],0,1.8,!1),d([L-20,k-20,L+20,k+20],ne)}function fe(L,k,Y){x(F(.07*k,12),Y,0,.07*k,0,L).scale.set(.9,1.1,1.2),x(F(.05*k,12),Y,0,.17*k,.05*k,L);for(let G of[-.022,.022]){let q=x(R(.014*k,.018*k,.12*k,8),Y,G*k,.26*k,.04*k,L);q.rotation.x=-.15,q.rotation.z=G*3}for(let G of[-.02,.02])x(F(.006*k,5),D("#7ab0d8"),G*k,.18*k,.095*k,L,!1)}function Pe(L,k){let Y=x(R(.025,.035,.1,10),k,0,.05,0,L);x(F(.028,10),k,0,.12,0,L);for(let G of[-.016,.016])x(new Yn(.01,.025,4),k,G,.15,0,L);let ne=x(R(.006,.006,.08,4),k,0,.04,-.03,L);ne.rotation.x=.9}function We(L){let k=P.plush("#86b84a");x(F(.08,14),k,0,.07,0,L).scale.set(1.25,.85,1);for(let G of[-.045,.045])x(F(.03,10),k,G,.135,.03,L),x(F(.012,6),D("#1a1a1a"),G,.145,.057,L,!1);x(S(.07,.008,.01),D("#3b5a26"),0,.09,.078,L,!1);let ne=x(new tn(.085,.012,6,16,Math.PI),D("#2b2b2e"),0,.11,-.01,L);ne.rotation.y=Math.PI/2;for(let G of[-.09,.09])x(R(.03,.03,.025,12),D("#9aa0a6"),G,.1,0,L).rotation.z=Math.PI/2;for(let G of[-.07,.07])x(F(.03,8),k,G,.02,.06,L).scale.set(1,.6,1.4)}function Te(L){let k=D("#4a4a50"),Y=D("#f2efe8");x(R(.03,.04,.13,10),Y,0,.065,0,L),x(F(.035,10),k,0,.16,0,L);for(let G of[-.015,.015])x(R(.008,.012,.11,6),k,G,.24,0,L);let ne=x(new tn(.03,.01,6,12),D("#c0392b"),0,.13,0,L);ne.rotation.x=Math.PI/2,x(S(.015,.07,.01),D("#c0392b"),.02,.09,.035,L)}function Qe(L){let k=P.plush("#d7b48a");x(F(.09,12),k,0,.08,0,L).scale.set(1,1.1,.9),x(F(.07,12),k,.01,.2,0,L);for(let ne of[-.05,.05])x(F(.025,8),k,.01,.26,ne,L);x(F(.028,8),D("#e9d3b4"),-.055,.19,0,L),x(F(.01,5),D("#2a1d14"),-.08,.2,0,L,!1);for(let ne of[-.07,.07])x(F(.03,8),k,-.04,.03,ne,L).scale.set(1.6,.8,.9);L.rotation.z=-.35}function Bt(L,k){let Y=y(L,k,0,0);for(let[G,q]of[[-.15,-.15],[.15,-.15],[.15,.15],[-.15,.15]])x(R(.014,.018,.68,6),P.oakPale,G*.86,.33,q*.86,Y).rotation.set(q*.5,0,-G*.5);for(let G of[-.13,.13])x(S(.28,.02,.02),P.oakPale,0,.25,G,Y);x(N(.38,.05,.36,.02),P.cream,0,.66,0,Y);let ne=x(N(.36,.2,.04,.02),P.cream,0,.8,-.17,Y);ne.rotation.x=-.15,c([L-11,k-11,L+11,k+11],.63,.685),c([L-12,k-14,L+12,k-10],.685,.9,!1)}function Ye(L,k,Y){let ne=y(L,k,0,Y);for(let[q,_e]of[[-.19,-.19],[.19,-.19],[.19,.19],[-.19,.19]])x(R(.01,.01,.45,6),P.black,q,.225,_e,ne);x(S(.42,.02,.42),P.black,0,.44,0,ne),x(N(.44,.06,.43,.025),P.greySeat,0,.48,0,ne);for(let q of[-.19,.19])x(R(.01,.01,.38,6),P.black,q,.66,-.2,ne);let G=x(N(.44,.14,.03,.012),P.oak,0,.8,-.21,ne);G.rotation.x=-.1,c([L-14,k-14,L+14,k+14],.45,.51),c([L-14,k-16,L+14,k-12],.51,.88,!1)}function _t(L,k){let Y=y(L,k),ne=g({color:"#c9c8c2",roughness:.6});for(let[G,q]of[[-.13,-.13],[.13,-.13],[.13,.13],[-.13,.13]])x(R(.014,.014,.45,8),ne,G,.225,q,Y).rotation.set(q*.15,0,-G*.15);x(R(.17,.17,.035,20),ne,0,.455,0,Y),x(R(.16,.16,.01,20),g({color:"#d4d3cd",roughness:.5}),0,.476,0,Y),c([L-11,k-11,L+11,k+11],.44,.48)}function yt(L,k,Y){let ne=y(L,k,0,Y),G=P.oakPale;for(let q of[-.15,.15]){let _e=x(S(.03,.62,.04),G,q,.31,-.12,ne);_e.rotation.x=-.12;let Xe=x(S(.03,.62,.04),G,q,.31,.12,ne);Xe.rotation.x=.12}x(N(.36,.03,.3,.01),G,0,.61,0,ne),x(S(.3,.025,.1),G,0,.3,.14,ne),c([L-12,k-12,L+12,k+12],.58,.63)}function ut(L,k,Y){let ne=y(L,k,0,Y);for(let[G,q]of[[-.18,-.18],[.18,-.18],[.18,.18],[-.18,.18]])x(S(.035,.45,.035),P.oakPale,G,.225,q,ne);x(N(.42,.04,.42,.015),P.oakPale,0,.46,0,ne);for(let G of[-.18,.18])x(S(.035,.4,.035),P.oakPale,G,.66,-.19,ne);x(N(.4,.1,.025,.01),P.oakPale,0,.82,-.19,ne),c([L-14,k-14,L+14,k+14],.44,.48),c([L-14,k+11,L+14,k+15],.48,.88,!1)}}function uy(n,e,t){let i={},s=(r,a,l,c,h,f,u=.35)=>{r.fillStyle=c,r.fillRect(0,0,a,l);for(let d=0;d<l;d++)t()<u&&(r.fillStyle=t()<.5?h:f,r.fillRect(0,d,a,1))};i.oak=n(32,32,(r,a,l)=>{s(r,a,l,"#d8b07a","#cba26c","#e2bd8a");for(let c=0;c<10;c++)r.fillStyle="#bf9461",r.fillRect(t()*a|0,t()*l|0,3+t()*8|0,1)}),i.oakDoor=n(32,24,(r,a,l)=>{s(r,a,l,"#d8b07a","#cba26c","#e2bd8a"),r.fillStyle="#9c7448",r.fillRect(0,0,a,1),r.fillRect(0,l-1,a,1),r.fillRect(0,0,1,l),r.fillRect(a-1,0,1,l)}),i.rings=n(24,24,(r,a,l)=>{r.fillStyle="#d8ad74",r.fillRect(0,0,a,l),r.strokeStyle="#b98a52";for(let c=2;c<12;c+=2.2)r.beginPath(),r.arc(12+t(),12+t(),c,0,7),r.stroke();r.fillStyle="#8a5e34",r.fillRect(11,11,2,2)}),i.velvet=n(32,32,(r,a,l)=>{r.fillStyle="#24335f",r.fillRect(0,0,a,l),e(r,a,l,["#2b3c6e","#1e2a50","#2f4278","#223058"],600)}),i.boucle=n(32,32,(r,a,l)=>{r.fillStyle="#dcb7ad",r.fillRect(0,0,a,l),e(r,a,l,["#cfa79c","#e6c6be","#f1d8d1","#c99d92"],700)}),i.mustard=n(32,32,(r,a,l)=>{r.fillStyle="#d4a12e",r.fillRect(0,0,a,l),e(r,a,l,["#c8951f","#e0b043","#bb8a1c"],500)}),i.marble=n(64,64,(r,a,l)=>{r.fillStyle="#f2f0ec",r.fillRect(0,0,a,l),e(r,a,l,["#e9e7e3","#f8f7f4","#e4e2de"],700);for(let c=0;c<9;c++){let h=t()*a,f=t()*l,u=t()*6.28;r.fillStyle=c%3?"#9b9ba2":"#4a4a52";for(let d=0;d<40;d++)r.fillRect(h|0,f|0,1,1),u+=(t()-.5)*.9,h=(h+Math.cos(u)+a)%a,f=(f+Math.sin(u)+l)%l}}),i.beni=n(96,140,(r,a,l)=>{r.fillStyle="#eee8db",r.fillRect(0,0,a,l),e(r,a,l,["#e3dccb","#f7f3ea","#e8e0cf","#dbd2bf","#fbf8f1"],5200);let c=(f,u)=>{r.fillStyle=t()<.8?"#2b2a2e":"#55534f",r.fillRect(f|0,u|0,2,1)},h=(f,u,d,p)=>{let g=Math.max(Math.abs(d-f),Math.abs(p-u));for(let m=0;m<=g;m++)t()>.08&&c(f+(d-f)*m/g+(t()-.5)*1.4,u+(p-u)*m/g)};for(let f=4;f<l;f+=44)for(let u=0;u<=a;u+=48)h(u,f,u+24,f+22),h(u+24,f+22,u,f+44),h(u,f+44,u-24,f+22),h(u-24,f+22,u,f);for(let f=26;f<l;f+=44)for(let u=24;u<a;u+=48)h(u-6,f+4,u,f-4),h(u,f-4,u+6,f+4),h(u-6,f+4,u+6,f+4);for(let f=0;f<26;f++){let u=2+t()*(a-4),d=2+t()*(l-4);c(u,d),c(u+2,d+2),c(u-2,d+2)}e(r,a,l,["#efe9dc","#e6dfcf"],900)}),i.tiles=n(32,16,(r,a,l)=>{r.fillStyle="#b8bcc1",r.fillRect(0,0,a,l);for(let c=0;c<4;c++)for(let h=-1;h<4;h++){let f=h*8+c%2*4,u=["#8b929a","#939aa2","#878e96"][(c+h+3)%3];r.fillStyle=u,r.fillRect(f+1,c*4+1,7,3),r.fillStyle="#a6adb4",r.fillRect(f+1,c*4+1,7,1)}});let o=(r,a,l,c,h,f=1,u)=>n(r,a,(d,p,g)=>{d.fillStyle=l,d.fillRect(0,0,p,g),d.fillStyle=c;for(let m=1;m<h;m++)d.fillRect(Math.round(m*p/h),0,1,g);for(let m=1;m<f;m++)d.fillRect(0,Math.round(m*g/f),p,1);u&&u(d,p,g)});return i.cabFront2=o(32,14,"#f5f3ee","#cfcbc3",2),i.baseFront=n(114,28,(r,a,l)=>{r.fillStyle="#f5f3ee",r.fillRect(0,0,a,l);let c=127,h=u=>Math.round((u-c)/2),f="#2a2a2e";r.fillStyle=f,r.fillRect(0,0,a,1);for(let u of[150,190,214,237,260,280,300,327])r.fillRect(h(u),0,1,l);for(let u of[9,18])r.fillRect(0,u,h(150),1);r.fillStyle="#18181c",r.fillRect(h(151),2,h(189)-h(151),l-5),r.fillStyle="#2f3036",r.fillRect(h(152),8,h(188)-h(152),l-12),r.fillStyle="#b6bbc0",r.fillRect(h(152),3,h(188)-h(152),3),r.fillStyle="#e8eef2",r.fillRect(h(166),4,4,1),r.fillStyle="#1c1c20",r.fillRect(h(215),4,h(236)-h(215),l-6),r.fillStyle="#3a3530";for(let u=8;u<l-4;u+=5)r.fillRect(h(216),u,h(235)-h(216),1);r.fillStyle="#c9c6bf",r.fillRect(0,l-1,a,1)}),i.towel=n(8,16,(r,a,l)=>{r.fillStyle="#ffffff",r.fillRect(0,0,a,l),e(r,a,l,["#e8e8e8","#f6f6f6"],40),r.fillStyle="#d8d8d8",r.fillRect(0,l-2,a,1)}),i.cupInk=n(32,8,(r,a,l)=>{r.fillStyle="#f6f2e8",r.fillRect(0,0,a,l),r.fillStyle="#2a3a4a";for(let c=0;c<10;c++)r.fillRect(t()*a|0,2+t()*4|0,2+t()*3|0,1)}),i.box=n(16,12,(r,a,l)=>{r.fillStyle="#f1ede6",r.fillRect(0,0,a,l),r.fillStyle="#c0392b",r.fillRect(0,0,a,3),r.fillStyle="#8a8a8a",r.fillRect(3,6,9,1),r.fillRect(3,8,6,1)}),i.trivet=n(12,12,(r,a,l)=>{r.fillStyle="#b88a5a",r.fillRect(0,0,a,l);for(let c=0;c<2;c++)for(let h=0;h<2;h++)r.fillStyle=(h+c)%2?"#2f5d8a":"#d94f3a",r.fillRect(2+h*4,2+c*4,4,4),r.fillStyle="#f2efe6",r.fillRect(3+h*4,3+c*4,2,2)}),i.jug=n(16,16,(r,a,l)=>{r.fillStyle="#eef4f4",r.fillRect(0,0,a,l),r.fillStyle="#d0392b";for(let c=3;c<14;c+=3)r.fillRect(2,c,4,1)}),i.penFront=n(124,34,(r,a,l)=>{r.fillStyle="#f4f2ec",r.fillRect(0,0,a,l);let c=(h,f,u)=>{if(r.fillStyle="#d9d6ce",r.fillRect(h,1,1,l-2),r.fillRect(h+f-1,1,1,l-2),u){r.fillStyle="#c9d6d8",r.fillRect(h+3,3,f-6,l-6),r.fillStyle="#f6f4ee",r.fillRect(h+3,13,f-6,1),r.fillRect(h+3,23,f-6,1);for(let d=0;d<4;d++)r.fillStyle=["#d98a4a","#f2efe6","#b0473a","#e8c46a"][d],r.fillRect(h+5+d*6,17,4,6),r.fillRect(h+6+d*5,27,3,4);r.fillStyle="#e9eef0",r.fillRect(h+5,6,f-10,5)}else r.fillStyle="#e3e0d8",r.beginPath(),r.roundRect(h+4,4,f-8,l-8,4),r.fill(),r.fillStyle="#f7f5f0",r.beginPath(),r.roundRect(h+5,5,f-10,l-10,3),r.fill();r.fillStyle="#b08a48",r.fillRect(h+1,6,1,3),r.fillRect(h+1,l-9,1,3)};c(0,31,!1),c(31,31,!1),c(62,31,!0),c(93,31,!0),r.fillStyle="#5a4a3a",r.fillRect(28,17,2,2),r.fillRect(65,17,2,2),r.fillRect(96,17,2,2)}),i.islandEnd=o(16,34,"#f4f2ec","#d9d6ce",1,1,(r,a,l)=>{r.fillStyle="#e3e0d8",r.fillRect(3,3,a-6,l-6),r.fillStyle="#f7f5f0",r.fillRect(4,4,a-8,l-8)}),i.cabFront=o(96,24,"#f5f3ee","#cfcbc3",8),i.islandFront=o(62,26,"#f3f1ec","#d2cec6",4,1,(r,a)=>{r.fillStyle="#9b978f",r.fillRect(0,2,a,1)}),i.tallFront=o(20,72,"#f5f3ee","#cfcbc3",1,1,(r,a,l)=>{r.fillRect(0,31,a,1),r.fillStyle="#2a2a2e",r.fillRect(a-2,0,1,l)}),i.oven=n(24,24,(r,a,l)=>{r.fillStyle="#16161a",r.fillRect(0,0,a,l),r.fillStyle="#2b2c31",r.fillRect(2,7,a-4,l-9),r.fillStyle="#3c3e45",r.fillRect(3,8,a-6,2),r.fillStyle="#9aa0a6",r.fillRect(2,2,3,3),r.fillRect(a-5,2,3,3),r.fillStyle="#e6eef2",r.fillRect(9,2,6,2)}),i.micro=n(24,16,(r,a,l)=>{r.fillStyle="#1b1b1f",r.fillRect(0,0,a,l),r.fillStyle="#3a3c43",r.fillRect(2,2,15,12),r.fillStyle="#c9cdd1",r.fillRect(18,2,4,12),r.fillStyle="#5ed8ff",r.fillRect(19,3,2,1)}),i.sideFront=n(84,26,(r,a,l)=>{r.fillStyle="#d9dad4",r.fillRect(0,0,a,l);let c=(h,f,u,d,p)=>{r.fillStyle="#c4c5bf",r.fillRect(h,f,u,d),r.fillStyle="#e4e5df",r.fillRect(h+1,f+1,u-2,d-2),r.fillStyle="#cfd0ca",r.fillRect(h+3,f+3,u-6,d-6),r.fillStyle="#e8e9e3",r.fillRect(h+4,f+4,u-8,d-8),p&&(r.fillStyle="#c89a62",r.fillRect(p[0],p[1],2,2))};c(1,1,18,24,[16,12]),c(19,1,18,24,[20,12]);for(let h=0;h<2;h++)for(let f=0;f<3;f++)c(38+h*23,1+f*8,23,8,[38+h*23+10,4+f*8])}),i.throw=n(32,32,(r,a,l)=>{r.fillStyle="#22336a",r.fillRect(0,0,a,l),e(r,a,l,["#2a3d7a","#1b2a58"],300),r.fillStyle="#f2efe6",r.fillRect(0,4,a,2),r.fillRect(0,26,a,2),r.fillRect(24,0,2,l)}),i.cow=n(32,32,(r,a,l)=>{r.fillStyle="#ece6d8",r.fillRect(0,0,a,l),r.fillStyle="#26252a";for(let c=0;c<7;c++)r.beginPath(),r.ellipse(t()*a,t()*l,2+t()*5,2+t()*4,t()*3,0,7),r.fill();r.fillStyle="#8a8378",r.fillRect(0,0,a,2),r.fillRect(0,l-2,a,2)}),i.patCushion=n(16,16,(r,a,l)=>{r.fillStyle="#f3efe4",r.fillRect(0,0,a,l),r.fillStyle="#d64a3a",r.fillRect(0,0,8,16),r.fillStyle="#e6b23a",r.fillRect(8,8,8,8),r.fillStyle="#2a2a2e",r.fillRect(8,7,8,1)}),i.bag=n(32,32,(r,a,l)=>{r.fillStyle="#efebe2",r.fillRect(0,0,a,l),e(r,a,l,["#e4dfd4","#f6f3ec"],200),r.fillStyle="#4a4a50";for(let c=0;c<4;c++)r.fillRect(6+c,8+c*5,10,3)}),i.bulbBox=n(8,16,(r,a,l)=>{r.fillStyle="#7b4aa8",r.fillRect(0,0,a,l),r.fillStyle="#f2f0f4",r.fillRect(0,9,a,5),r.fillStyle="#e94b8a",r.fillRect(1,2,3,3),r.fillStyle="#ffd75e",r.fillRect(4,10,3,3)}),i.calendar=n(16,24,(r,a,l)=>{r.fillStyle="#fbfaf5",r.fillRect(0,0,a,l),r.fillStyle="#c9b48f",r.fillRect(1,1,14,9),r.fillStyle="#7a8a6a",r.fillRect(3,5,10,4),r.fillStyle="#c0392b",r.fillRect(1,11,14,2),r.fillStyle="#b5b1a8";for(let c=14;c<23;c+=2)for(let h=1;h<15;h+=2)r.fillRect(h,c,1,1)}),i.art={leaf:n(20,28,(r,a,l)=>{r.fillStyle="#efe6d6",r.fillRect(0,0,a,l),r.fillStyle="#e7a33e",r.beginPath(),r.arc(13,9,3.5,0,7),r.fill(),r.fillStyle="#48484c";for(let[c,h,f,u,d]of[[10,18,1.6,5,0],[7,16,1.5,4.5,-.5],[13,16,1.5,4.5,.5],[5,19,1.3,3.5,-1],[15,19,1.3,3.5,1],[8,12,1.2,3,-.3],[12,12,1.2,3,.3]])r.beginPath(),r.ellipse(c,h,f,u,d,0,7),r.fill();r.fillStyle="#9b958a",r.fillRect(6,2,8,1),r.fillRect(5,25,10,1)}),dark:n(24,18,(r,a,l)=>{let c=r.createLinearGradient(0,0,a,0);c.addColorStop(0,"#1f2124"),c.addColorStop(1,"#4a4c50"),r.fillStyle=c,r.fillRect(0,0,a,l),r.fillStyle="#d9dad4";for(let h of[8,14])r.fillRect(h,5,3,3),r.fillStyle="#76787c",r.fillRect(h,8,3,6),r.fillStyle="#d9dad4"}),tram:n(20,26,(r,a,l)=>{r.fillStyle="#f7f6f2",r.fillRect(0,0,a,l),r.fillStyle="#b9bab8";for(let c=6;c<16;c+=2)r.fillRect(c,1,1,16-c%3);for(let c=2;c<17;c+=2)r.fillRect(6,c,10,1);r.fillStyle="#2e7d4f",r.fillRect(9,16,7,7),r.fillStyle="#cfe2d6",r.fillRect(10,17,5,1),r.fillRect(10,20,5,1),r.fillStyle="#555",r.fillRect(8,23,9,1)}),tree:n(24,32,(r,a,l)=>{r.fillStyle="#f1ebdf",r.fillRect(0,0,a,l),r.fillStyle="#2b2a2e";let c=(h,f,u,d,p)=>{for(let g=0;g<d;g++)h+=Math.cos(u),f+=Math.sin(u),r.fillRect(h|0,f|0,1,1);p>0?(c(h,f,u-.5-t()*.3,d*.7,p-1),c(h,f,u+.5+t()*.3,d*.7,p-1)):r.fillRect(h|0,f|0,2,1)};c(12,22,-Math.PI/2,5,4),r.fillRect(11,22,3,1),r.fillStyle="#4b4a4e",r.fillRect(5,25,14,1),r.fillStyle="#8d8a84",r.fillRect(8,27,8,1),r.fillRect(9,29,6,1)}),still:n(28,20,(r,a,l)=>{r.fillStyle="#5db1db",r.fillRect(0,0,a,12),r.fillStyle="#ecdfc2",r.fillRect(0,12,a,8),r.fillStyle="#2f5a3a",r.fillRect(4,6,2,8),r.fillStyle="#f5f2ea",r.fillRect(9,7,2,7),r.fillRect(13,8,2,6),r.fillStyle="#3a2a24",r.fillRect(22,6,2,8),r.fillStyle="#ffffff",r.fillRect(10,15,7,2),r.fillStyle="#b8473d",r.fillRect(19,12,2,2),r.fillStyle="#6a8a4a",r.fillRect(6,3,5,1)}),people:n(48,48,(r,a,l)=>{r.fillStyle="#e9dca6",r.fillRect(0,0,a,l);let c=["#3b3b40","#5a4a3a","#2f4a6b","#8a3a32","#6b6b70","#2a2a2e","#9a7a5a","#4a6a5a","#b0a090"];for(let h=0;h<8;h++)for(let f=0;f<13;f++){let u=2+f*3.5,d=3+h*5.6;r.fillStyle="#e6c4a0",r.fillRect(u|0,d|0,1,1),r.fillStyle=c[t()*c.length|0],r.fillRect(u|0,d+1|0,2,3)}}),cafe:n(18,22,(r,a,l)=>{r.fillStyle="#f7f5f0",r.fillRect(0,0,a,l),r.fillStyle="#4fb3dc",r.fillRect(0,12,a,10),r.fillStyle="#ffffff",r.fillRect(2,8,7,5),r.fillStyle="#5a3a26",r.fillRect(3,9,5,1),r.fillStyle="#e8c43a",r.fillRect(10,15,4,3),r.fillStyle="#5e9a4a",r.fillRect(12,14,4,2)}),birds:n(16,16,(r,a,l)=>{r.fillStyle="#f4f3ef",r.fillRect(0,0,a,l),r.fillStyle="#8f9096",r.fillRect(4,4,4,11),r.fillStyle="#2a2a2e";for(let[c,h]of[[10,4],[12,7],[9,9],[13,11],[11,13]])r.fillRect(c,h,2,1)})},i}var It=1/66,Td=410,wd=400,He=n=>(n-Td)*It,ke=n=>(n-wd)*It,Xt=n=>n*It,Oh=2.4,Bh={living:{name:"Living Room & Kitchen",floor:[[87,345,357,735]],mat:"wood"},balcony:{name:"Balcony",floor:[[87,222,335,325]],mat:"stone"},hall:{name:"Hall",floor:[[362,477,625,545],[362,545,457,740],[552,300,625,477]],mat:"wood"},bedroom2:{name:"Bedroom 2",floor:[[362,232,545,470]],mat:"carpet"},master:{name:"Master Bedroom",floor:[[362,45,600,226],[552,160,757,297]],mat:"carpet"},ensuite:{name:"Ensuite",floor:[[606,45,757,157]],mat:"tile"},bathroom:{name:"Bathroom",floor:[[628,303,757,447]],mat:"tile"},cupboard:{name:"Cupboard",floor:[[628,455,720,545]],mat:"wood"}},Ad=[[355,557,362,612],[480,470,545,477],[557,297,615,303],[622,380,628,445],[622,475,628,535],[620,157,665,163],[120,325,300,345]],fy=[{r:[62,192,87,752]},{r:[62,735,385,752]},{r:[445,735,475,752]},{r:[457,545,475,752]},{r:[457,545,778,562]},{r:[757,20,778,562]},{r:[720,447,778,562]},{r:[335,20,778,45]},{r:[335,20,362,110]},{r:[335,110,362,195],kind:"window"},{r:[335,195,362,240]},{r:[335,240,362,310],kind:"window"},{r:[335,310,362,345]},{r:[87,325,120,345]},{r:[120,325,300,345],kind:"glass"},{r:[300,325,335,345]},{r:[355,345,362,557]},{r:[355,612,362,735]},{r:[362,470,480,477]},{r:[545,470,552,477]},{r:[545,226,552,477]},{r:[362,226,552,232]},{r:[552,297,557,303]},{r:[615,297,757,303]},{r:[622,303,628,380]},{r:[622,445,628,455]},{r:[628,447,720,455]},{r:[622,455,628,475]},{r:[622,535,628,545]},{r:[600,45,606,160]},{r:[600,157,620,163]},{r:[665,157,757,163]}],tt=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();function on(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e;let o=s.getContext("2d");t(o,n,e);let r=new qn(s);return r.colorSpace=zt,r.wrapS=r.wrapT=Xs,i&&(r.magFilter=kt),r.anisotropy=4,r}var Md=(n,e)=>{let t=new qe(n);return t.offsetHSL(0,0,e),"#"+t.getHexString()};function Oi(n,e,t,i,s){for(let o=0;o<s;o++)n.fillStyle=i[Math.floor(tt()*i.length)],n.fillRect(Math.floor(tt()*e),Math.floor(tt()*t),1,1)}var at={};function dy(){at.wood=on(40,96,(n,e,t)=>{let i=["#e2bf90","#d9b282","#e8c89c","#d6ab78","#dfb98a","#e5c495"];for(let s=0;s<5;s++){let o=-Math.floor(tt()*50);for(;o<t;){let r=36+Math.floor(tt()*40),a=i[Math.floor(tt()*i.length)];n.fillStyle=a,n.fillRect(s*8,o,8,r);for(let l=0;l<6;l++)n.fillStyle=Md(a,tt()<.5?-.035:.03),n.fillRect(s*8+1+Math.floor(tt()*6),o+Math.floor(tt()*r),1,4+Math.floor(tt()*10));n.fillStyle="#b8936a",n.fillRect(s*8,o+r-1,8,1),o+=r}n.fillStyle="#c29d72",n.fillRect(s*8+7,0,1,t)}}),at.carpet=on(32,32,(n,e,t)=>{n.fillStyle="#d9c8b0",n.fillRect(0,0,e,t),Oi(n,e,t,["#cfbda4","#e2d3bd","#d3c1a8","#c9b79e"],500)}),at.tile=on(32,32,(n,e,t)=>{n.fillStyle="#e8eef0",n.fillRect(0,0,e,t);for(let i=0;i<4;i++)for(let s=0;s<4;s++){let o=["#8fc1d4","#9ccbdc","#86b8cc","#a6d2e0"][Math.floor(tt()*4)];n.fillStyle=o,n.fillRect(s*8+1,i*8+1,7,7),n.fillStyle=Md(o,.08),n.fillRect(s*8+1,i*8+1,7,1)}}),at.stone=on(32,32,(n,e,t)=>{n.fillStyle="#b9ad9c",n.fillRect(0,0,e,t);for(let i=0;i<2;i++)for(let s=0;s<2;s++){let o=["#cbbfac","#c3b7a3","#d2c7b5"][Math.floor(tt()*3)];n.fillStyle=o,n.fillRect(s*16+1,i*16+1,15,15)}Oi(n,e,t,["#b3a794","#d8cebe"],120)}),at.wall=on(32,77,(n,e,t)=>{n.fillStyle="#f1ede6",n.fillRect(0,0,e,t),Oi(n,e,73,["#ece7df","#f5f2ec","#efebe3"],240),n.fillStyle="#d9d4cb",n.fillRect(0,72,e,1),n.fillStyle="#fbfaf7",n.fillRect(0,73,e,4),n.fillStyle="#e6e2da",n.fillRect(0,76,e,1)}),at.bathWall=on(32,77,(n,e,t)=>{n.fillStyle="#f4efe4",n.fillRect(0,0,e,t),Oi(n,e,40,["#ece5d8","#faf6ee"],160);for(let i=40;i<77;i+=6)for(let s=0;s<e;s+=8)n.fillStyle=(s+i)%16?"#dfeef2":"#cfe5ec",n.fillRect(s+i/6%2*4,i,7,5)}),at.rugLiving=on(64,64,(n,e,t)=>{n.fillStyle="#efe6d3",n.fillRect(0,0,e,t),n.strokeStyle="#33476b",n.lineWidth=2;for(let i=-64;i<128;i+=16)n.beginPath(),n.moveTo(i,0),n.lineTo(i+64,64),n.stroke(),n.beginPath(),n.moveTo(i+64,0),n.lineTo(i,64),n.stroke();n.fillStyle="#33476b",n.fillRect(0,0,e,3),n.fillRect(0,t-3,e,3),n.fillRect(0,0,3,t),n.fillRect(e-3,0,3,t),Oi(n,e,t,["#e6dcc6","#f6efe0"],300)}),at.runner=on(32,96,(n,e,t)=>{n.fillStyle="#2f5d8a",n.fillRect(0,0,e,t),n.fillStyle="#e3c06a",n.fillRect(2,2,e-4,t-4),n.fillStyle="#2f5d8a",n.fillRect(4,4,e-8,t-8);for(let i=12;i<t-8;i+=18)n.fillStyle="#e3c06a",n.beginPath(),n.moveTo(16,i-7),n.lineTo(24,i),n.lineTo(16,i+7),n.lineTo(8,i),n.fill(),n.fillStyle="#c7553f",n.fillRect(14,i-2,4,4)}),at.roundRug=on(64,64,(n,e,t)=>{n.fillStyle="#e9dcc0",n.beginPath(),n.arc(32,32,31,0,7),n.fill(),n.strokeStyle="#c9a971",n.lineWidth=2;for(let i of[26,18,10])n.beginPath(),n.arc(32,32,i,0,7),n.stroke()},!1),at.daisy=on(64,64,(n,e,t)=>{n.fillStyle="#9fb59a",n.fillRect(0,0,e,t),Oi(n,e,t,["#94ab8f","#a9bfa4"],300);for(let i=0;i<14;i++){let s=Math.floor(tt()*e),o=Math.floor(tt()*t);n.fillStyle="#fbf8ef";for(let[r,a]of[[-3,0],[3,0],[0,-3],[0,3],[-2,-2],[2,2],[-2,2],[2,-2]])n.fillRect((s+r+e)%e,(o+a+t)%t,2,2);n.fillStyle="#e8b93a",n.fillRect(s,o,2,2)}}),at.navyFlower=on(64,64,(n,e,t)=>{n.fillStyle="#2d3f73",n.fillRect(0,0,e,t),Oi(n,e,t,["#283a6a","#33477d"],300);for(let i=0;i<12;i++){let s=Math.floor(tt()*e),o=Math.floor(tt()*t);n.fillStyle="#e9cf8a";for(let[r,a]of[[-4,0],[4,0],[0,-4],[0,4],[-3,-3],[3,3],[-3,3],[3,-3]])n.fillRect((s+r+e)%e,(o+a+t)%t,3,2);n.fillStyle="#f6eed2",n.fillRect(s,o,2,2)}}),at.sky=on(4,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#7fb0e0"),i.addColorStop(.55,"#bfd8e8"),i.addColorStop(.8,"#f6d9b0"),i.addColorStop(1,"#f2b98a"),n.fillStyle=i,n.fillRect(0,0,e,t)},!1),at.blob=on(64,64,(n,e,t)=>{let i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(40,20,10,.55)"),i.addColorStop(.6,"rgba(40,20,10,.25)"),i.addColorStop(1,"rgba(40,20,10,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)},!1),at.glow=on(64,64,(n,e,t)=>{let i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.3,"rgba(255,240,200,.5)"),i.addColorStop(1,"rgba(255,220,150,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)},!1),at.beam=on(8,64,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"rgba(255,230,170,.9)"),i.addColorStop(1,"rgba(255,230,170,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)},!1),at.facade=on(48,48,(n,e,t)=>{n.fillStyle="#d6c7ae",n.fillRect(0,0,e,t),Oi(n,e,t,["#cdbda3","#ddd0b9","#c9b99f"],400),n.fillStyle="#bfae92",n.fillRect(0,0,e,2);for(let i of[6,30]){let s=tt()<.5;n.fillStyle="#5b4a3a",n.fillRect(i-1,9,14,24),n.fillStyle=s?"#ffcf7e":"#7a90a8",n.fillRect(i,10,12,22),n.fillStyle="#5b4a3a",n.fillRect(i+5,10,2,22),n.fillRect(i,20,12,2),n.fillStyle="#efe5d2",n.fillRect(i-2,33,16,2)}}),at.art=[0,1,2,3,4].map(n=>on(24,18,(e,t,i)=>{let s=["#9cc7e8","#f2c48f","#bfe0d0","#c9b6e6","#f4d6a0"];e.fillStyle=s[n],e.fillRect(0,0,t,i),(n===1||n===4)&&(e.fillStyle="#fff1b8",e.fillRect(16,3,4,4)),e.fillStyle=["#5f9a58","#7c9a52","#4f8a6a","#6b8f5a","#8aa45a"][n];for(let o=0;o<t;o++){let r=Math.round(11+Math.sin(o*.45+n)*2+Math.sin(o*.2)*1.5);e.fillRect(o,r,1,i-r)}e.fillStyle=["#3f6f3c","#56703a","#2f6a4c","#4a6e3c","#62803c"][n];for(let o=0;o<t;o++){let r=Math.round(14+Math.sin(o*.7+n*2)*1.2);e.fillRect(o,r,1,i-r)}n===2&&(e.fillStyle="#f7f2e8",e.fillRect(9,9,6,4),e.fillRect(9,7,2,2),e.fillRect(13,7,2,2))}))}var le={},nt=n=>new sn({roughness:.8,metalness:0,...n});function py(){le.wallTop=nt({color:"#3b3440",roughness:1}),le.woodDark=nt({color:"#7a5232"}),le.woodMid=nt({color:"#a8743f"}),le.woodLight=nt({color:"#d1a56c"}),le.white=nt({color:"#f4efe6"}),le.cream=nt({color:"#efe3c9"}),le.metal=nt({color:"#c9c5bd",metalness:.6,roughness:.35}),le.black=nt({color:"#26222a",roughness:.5}),le.porcelain=nt({color:"#fbfaf6",roughness:.25}),le.blue=nt({color:"#355789",roughness:.95}),le.blueLight=nt({color:"#4a6ea3",roughness:.95}),le.mustard=nt({color:"#e0a83a",roughness:.95}),le.orange=nt({color:"#e07a3a",roughness:.95}),le.terracotta=nt({color:"#c4673f"}),le.potCream=nt({color:"#ece2cf"}),le.soil=nt({color:"#4a3424"}),le.marble=nt({color:"#f3f0ea",roughness:.3}),le.glass=new sn({color:"#cfe8ff",emissive:"#bfe0ff",emissiveIntensity:.18,transparent:!0,opacity:.28,roughness:.1,depthWrite:!1}),le.frame=nt({color:"#f6f1e6"}),le.shade=nt({color:"#fff2cf",emissive:"#ffcf7a",emissiveIntensity:1.6}),le.bulb=nt({color:"#fff6dc",emissive:"#ffd890",emissiveIntensity:2.6}),le.screen=nt({color:"#203040",emissive:"#4a7aa0",emissiveIntensity:.5,roughness:.3}),le.leaf=["#3f7d3a","#4f8f42","#5fa04a","#356d34","#6fae55"].map(n=>nt({color:n,side:rn,roughness:.7})),le.canopy=["#2f6b3a","#3c7d43","#4b8f4b","#285c34"].map(n=>nt({color:n,roughness:.9,flatShading:!0})),le.flower=["#f4d03f","#f29bb5","#f7f2e8","#e9784f","#b79be8"].map(n=>nt({color:n,roughness:.7})),le.book=["#b8473d","#3f6c8f","#d9a441","#4f7d56","#8a5a8a","#e8dcc2","#2f4a6b"].map(n=>nt({color:n}))}var lt={group:new Et,solids:[],occluders:[],walls:[],lights:[],motes:[],beams:[],floorRects:[]},wt=(n,e=lt.group)=>(e.add(n),n);function ts(n,e=!0,t=!0){return n.traverse(i=>{i.isMesh&&(i.castShadow=e,i.receiveShadow=t)}),n}function xn(n,e,t,i,{round:s=0,parent:o}={}){let r=Xt(n[2]-n[0]),a=Xt(n[3]-n[1]),l=t-e,c=s?new di(r,l,a,3,Math.min(s,r/2,l/2,a/2)):new Ot(r,l,a),h=new Ie(c,i);return h.position.set(He((n[0]+n[2])/2),(e+t)/2,ke((n[1]+n[3])/2)),ts(wt(h,o))}function jn(n,e,t,i,s,o,r,a=0,l){let c=o-s,h=a?new di(t,c,i,3,Math.min(a,t/2,c/2,i/2)):new Ot(t,c,i),f=new Ie(h,r);return f.position.set(He(n),(s+o)/2,ke(e)),ts(wt(f,l))}function Jt(n,e,t,i,s,o,r,a=16,l){let c=new Ie(new Pn(t,i,o-s,a),r);return c.position.set(He(n),(s+o)/2,ke(e)),ts(wt(c,l))}var Ht=(n,e,t,i=!0)=>lt.solids.push({r:n,y0:e,y1:t,top:i}),No=n=>Ht(n,0,4,!1);function Sd(n,e,t=[2,1],i=0){let s=Xt(n[2]-n[0]),o=Xt(n[3]-n[1]),r=new Pt(s,o);r.rotateX(-Math.PI/2);let a=r.attributes.uv,l=r.attributes.position,c=He((n[0]+n[2])/2),h=ke((n[1]+n[3])/2);for(let u=0;u<a.count;u++)a.setXY(u,(l.getX(u)+c)/t[0],-(l.getZ(u)+h)/t[1]);let f=new Ie(r,nt({map:e,roughness:.85}));return f.position.set(c,i,h),f.receiveShadow=!0,wt(f)}function Do(n,e,t=.012,i=!1){let s=Xt(n[2]-n[0]),o=Xt(n[3]-n[1]),r=i?new ci(.5,40):new Pt(s,o);r.rotateX(-Math.PI/2),i&&r.scale(s,1,o);let a=new Ie(r,nt({map:e,transparent:i,roughness:1}));return a.position.set(He((n[0]+n[2])/2),t,ke((n[1]+n[3])/2)),a.receiveShadow=!0,wt(a)}function Uh(n,e,t,i,s,o){let r=new Ot(n,e,t),a=r.attributes.pos||r.attributes.position,l=r.attributes.normal,c=r.attributes.uv;for(let f=0;f<a.count;f++){let u=Math.abs(l.getX(f)),d=Math.abs(l.getY(f)),p=u>.5?a.getZ(f):a.getX(f);d<.5&&c.setXY(f,p,(a.getY(f)+e/2+i)/Oh)}let h=new Ie(r,[s,s,o,o,s,s]);return h.position.y=i+e/2,h.castShadow=!0,h.receiveShadow=!0,h}function my({r:n,kind:e="solid"},t){let i=new Et,s=Xt(n[2]-n[0]),o=Xt(n[3]-n[1]);i.position.set(He((n[0]+n[2])/2),0,ke((n[1]+n[3])/2));let r=s>o?"x":"z",a=Math.max(s,o),l=Math.min(s,o);if(e==="solid")i.add(Uh(s,Oh,o,0,t,le.wallTop));else{let c=e==="glass"?0:.85,h=e==="glass"?2.15:2.05;c>0&&i.add(Uh(s,c,o,0,t,le.frame)),i.add(Uh(s,Oh-h,o,h,t,le.wallTop));let f=new Ie(new Ot(r==="x"?a:.02,h-c,r==="x"?.02:a),le.glass);f.position.y=(c+h)/2,f.renderOrder=2,i.add(f);let u=Math.max(1,Math.round(a/.9));for(let p=0;p<=u;p++){let g=-a/2+a*p/u,m=new Ie(new Ot(r==="x"?.05:l*.6,h-c,r==="x"?l*.6:.05),le.frame);m.position.set(r==="x"?g:0,(c+h)/2,r==="x"?0:g),m.castShadow=!0,i.add(m)}let d=new Ie(new Ot(r==="x"?a:l*.6,.05,r==="x"?l*.6:a),le.frame);d.position.y=c+.02,i.add(d)}return wt(i),lt.walls.push({g:i,r:n,h:1}),No(e!=="glass"?n:[n[0],n[1],n[2],n[1]+2]),i}function Ql(n,e,t,i=!1){let s=new Et,o=Xt(n[2]-n[0]),r=Xt(n[3]-n[1]);s.position.set(He((n[0]+n[2])/2),0,ke((n[1]+n[3])/2));let a=new Ie(new di(o,e,r,2,.01),t);if(a.position.y=e/2,s.add(a),i)for(let l of[-.4,.4]){let c=new Ie(new Ln(.03,8,6),le.metal);c.position.set(l,1,-r/2-.02),s.add(c)}ts(s),wt(s),lt.walls.push({g:s,r:n,h:1}),No(n)}function ec(n,...e){tc(n,2.2,e)}function tc(n,e,t){for(let i of t)i.traverse(s=>{s.isMesh&&(s.material=s.material.clone(),s.material.transparent=!0,s.userData.glow=s.material.emissiveIntensity)});lt.occluders.push({r:n,meshes:t,o:1,top:e})}function Fh(n,e,t){let i=lt.group.children.length,s=t();return tc(n,e,lt.group.children.slice(i)),s}function zn(n,e,t=1,{pot:i=le.terracotta,y0:s=0,leaves:o=22}={}){let r=new Et;r.position.set(He(n),s,ke(e)),wt(r);let a=.13*t,l=.28*t,c=new Ie(new Pn(a,a*.78,l,14),i);c.position.y=l/2,r.add(c);let h=new Ie(new ci(a*.92,14),le.soil);h.rotation.x=-Math.PI/2,h.position.y=l-.01,r.add(h);let f=new er;f.moveTo(0,0),f.quadraticCurveTo(.5,.35,0,1),f.quadraticCurveTo(-.5,.35,0,0);let u=new so(f,6);for(let d=0;d<o*t;d++){let p=tt()*Math.PI*2,g=.25+tt()*1,m=(.22+tt()*.22)*t,_=new Et;_.position.y=l+tt()*.25*t,_.rotation.y=p,r.add(_);let v=new Ie(u,le.leaf[Math.floor(tt()*le.leaf.length)]);v.scale.set(m*.7,m,1),v.rotation.x=-g,v.position.y=tt()*.35*t,_.add(v)}return ts(r),Ht([n-a/It,e-a/It,n+a/It,e+a/It],s,s+l+.3*t,!1),r}function gy(n,e,t,i=9,s=[0,1,2]){Jt(n,e,.045,.035,t,t+.14,le.glass);for(let o=0;o<i;o++){let r=tt()*6.28,a=tt()*.07,l=new Ie(new Yi(.028+tt()*.015,0),le.flower[s[o%s.length]]);l.position.set(He(n)+Math.cos(r)*a,t+.17+tt()*.08,ke(e)+Math.sin(r)*a),l.castShadow=!0,wt(l)}for(let o=0;o<6;o++){let r=new Ie(new Yi(.03,0),le.leaf[o%3]),a=tt()*6.28;r.position.set(He(n)+Math.cos(a)*.06,t+.15,ke(e)+Math.sin(a)*.06),wt(r)}}function jl(n,e,t,{r:i=.11,h:s=.16,light:o=1.8,dist:r=3.5,stand:a=.2,color:l="#ffb866",shadow:c=!1}={}){a>0&&Jt(n,e,.015,.03,t,t+a,le.woodDark,8);let h=Jt(n,e,i*.7,i,t+a,t+a+s,le.shade,16);h.castShadow=!1;let f=new On(l,o,r,1.6);return f.position.set(He(n),t+a+s*.5,ke(e)),f.castShadow=c,c&&(f.shadow.mapSize.set(512,512),f.shadow.bias=-.004),wt(f),lt.lights.push(f),f}function bd(n,e,t,i=le.woodMid){let s=new Et;s.position.set(He(n),0,ke(e)),s.rotation.y=t,wt(s);let o=new Ie(new di(.4,.05,.4,2,.02),i);o.position.y=.44,s.add(o);let r=new Ie(new di(.4,.4,.04,2,.02),i);r.position.set(0,.68,-.18),s.add(r);for(let[h,f]of[[-.17,-.17],[.17,-.17],[.17,.17],[-.17,.17]]){let u=new Ie(new Ot(.035,.44,.035),le.woodDark);u.position.set(h,.22,f),s.add(u)}ts(s),Ht([n-13,e-13,n+13,e+13],.42,.47);let a=n-.18*Math.sin(t)/It,l=e-.18*Math.cos(t)/It,c=Math.abs(Math.sin(t))>.5;Ht(c?[a-2,e-13,a+2,e+13]:[n-13,l-2,n+13,l+2],.47,.88,!1)}function _y(n,e,t=le.woodLight,i=le.woodDark,s=!1){let o=Xt(n[2]-n[0]),r=Xt(n[3]-n[1]),a=(n[0]+n[2])/2,l=(n[1]+n[3])/2;if(Ht(n,e-.045,e),s){let c=Jt(a,l,o/2,o/2,e-.04,e,t,28);c.scale.z=r/o,Jt(a,l,.03,.05,0,e-.04,i,10),Jt(a,l,.18,.2,0,.03,i,20)}else{xn(n,e-.045,e,t,{round:.015});for(let[c,h]of[[0,0],[1,0],[1,1],[0,1]])jn(n[0]+5+c*(n[2]-n[0]-10),n[1]+5+h*(n[3]-n[1]-10),.05,.05,0,e-.045,i)}}function xy(n,e,t,i,s,o=!1){let r=0,a=Xt(e-n);for(;r<a-.03;){let l=.025+tt()*.03,c=.16+tt()*.09,h=le.book[Math.floor(tt()*le.book.length)],f=new Ie(new Ot(o?s:l,c,o?l:s),h);o?f.position.set(He(t),i+c/2,ke(n)+r+l/2):f.position.set(He(n)+r+l/2,i+c/2,ke(t)),f.castShadow=!0,wt(f),r+=l+.004}}function Ed(n,e,t,{pillow:i=le.white}={}){xn(n,.17,.3,le.woodMid,{round:.03});for(let[l,c]of[[n[0]+4,n[1]+4],[n[2]-4,n[1]+4],[n[2]-4,n[3]-4],[n[0]+4,n[3]-4]])jn(l,c,.05,.05,0,.17,le.woodDark);let s=[n[0]+2,n[1]+2,n[2]-2,n[3]-2];xn(s,.3,.5,le.white,{round:.05});let o=e==="e"?[n[0]-1,n[1]-1,n[2]-(n[2]-n[0])*.3,n[3]+1]:[n[0]-1,n[1]-1,n[2]+1,n[3]-(n[3]-n[1])*.3],r=xn(o,.44,.58,nt({map:t,roughness:1}),{round:.05}),a=e==="e"?[n[2]-4,n[1],n[2]+2,n[3]]:[n[0],n[3]-4,n[2],n[3]+2];if(e==="e")for(let l of[.27,.73])jn(n[2]-14,n[1]+(n[3]-n[1])*l,.32,.5,.5,.64,i,.06);else for(let l of[.27,.73])jn(n[0]+(n[2]-n[0])*l,n[3]-14,.55,.32,.5,.64,i,.06);return xn(a,0,1,le.woodDark,{round:.02}),Ht(n,.17,.58),Ht(a,0,1),r}function Qn(n,e,t=le.woodMid,{top:i=le.woodLight}={}){let s=xn(n,0,e,t,{round:.01}),o=xn([n[0]-.5,n[1]-.5,n[2]+.5,n[3]+.5],e,e+.03,i);Ht(n,0,e+.03),e>1.4&&ec(n,s,o)}var nc=[[55,15,782,565],[55,565,478,757]];function yy(){let n=new Ie(new Pt(80,80),nt({color:"#1f3b2a",roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=-3.2,n.receiveShadow=!0,wt(n);let e=new Yi(1,1),t=(o,r)=>Math.min(...nc.map(a=>Math.hypot(Math.max(He(a[0])-o,0,o-He(a[2])),Math.max(ke(a[1])-r,0,r-ke(a[3])))));for(let o=0;o<320;o++){let r=He(-300)+tt()*Xt(1400),a=ke(-300)+tt()*Xt(1400),l=.7+tt()*1.4,c=t(r,a);if(c<l*.9+.15)continue;let h=-2.2+tt()*2.6;c<l+4&&(h=Math.min(h,-.45-l*.8));let f=new Ie(e,le.canopy[Math.floor(tt()*le.canopy.length)]);f.scale.set(l,l*.8,l),f.position.set(r,h,a),f.castShadow=!1,f.receiveShadow=!0,wt(f)}let i=nt({map:at.facade,roughness:1}),s=nt({color:"#cdbfa8"});for(let o of nc){let r=Xt(o[2]-o[0]),a=Xt(o[3]-o[1]),l=new Ot(r,3.2,a),c=l.attributes.position,h=l.attributes.normal,f=l.attributes.uv;for(let d=0;d<c.count;d++)Math.abs(h.getY(d))<.5&&f.setXY(d,(Math.abs(h.getX(d))>.5?c.getZ(d):c.getX(d))/1.6,(c.getY(d)+1.6)/1.6);let u=new Ie(l,[i,i,s,s,i,i]);u.position.set(He((o[0]+o[2])/2),-1.62,ke((o[1]+o[3])/2)),u.receiveShadow=!0,wt(u)}}function Rd(){dy(),py(),yy();let n={wood:[at.wood,[1,2.4]],carpet:[at.carpet,[1,1]],tile:[at.tile,[1,1]],stone:[at.stone,[1,1]]};for(let[p,g]of Object.entries(Bh))for(let m of g.floor)Sd(m,...n[g.mat]),lt.floorRects.push({id:p,r:m});for(let p of Ad)Sd(p,at.wood,[1,2.4],.001);for(let p of nc)xn(p,-.02,-.005,le.wallTop);let e=nt({map:at.wall,roughness:.9}),t=nt({map:at.bathWall,roughness:.6}),i=p=>p[0]>=598&&p[3]<=165||p[0]>=620&&p[1]>=295&&p[3]<=458;for(let p of fy)my(p,i(p.r)?t:e);Ql([385,738,445,744],2.1,nt({color:"#8a5a34"}),!0),Ql([302,609,355,614],2.05,le.cream),Ql([540,415,544,470],2.05,le.cream),Ql([609,240,613,297],2.05,le.cream),vd({X:He,Z:ke,L:Xt,S:It,add:wt,box:xn,boxAt:jn,cyl:Jt,solid:Ht,block:No,fade:tc,fades:Fh,occluder:ec,rug:Do,M:le,std:nt,rnd:tt,canvasTex:on,noise:Oi,shadowy:ts,world:lt});{let p=nt({color:"#3b3440",metalness:.4,roughness:.5});xn([87,219,335,223],1.05,1.1,p);for(let m=90;m<=332;m+=31)xn([m,219,m+3,223],0,1.05,p);let g=xn([87,220,335,222],.05,1.02,le.glass);g.castShadow=!1,No([87,212,335,226])}_y([215,248,255,288],.72,le.white,le.black,!0),bd(205,295,Math.PI,le.white),bd(266,268,Math.PI/2,le.white),gy(235,268,.72,7,[1,4]),zn(110,245,1.4),zn(316,248,1.2,{pot:le.potCream}),zn(110,305,.9,{pot:le.potCream}),zn(160,240,.8);for(let p=120;p<330;p+=26){let g=new Ie(new Yi(.07,0),le.flower[(p/26|0)%5]);g.position.set(He(p),1.16,ke(221)),wt(g)}Do([385,565,437,728],at.runner),Qn([441,612,456,702],.85,le.woodMid),jl(449,628,.88,{r:.08,h:.12,stand:.2,light:1.6,dist:3.5}),zn(372,726,.9),zn(449,690,.55,{y0:.88,pot:le.potCream}),Jt(447,724,.07,.07,0,.45,le.terracotta,12),Ht([440,717,454,731],0,.95,!1);for(let p of[0,1.4,3]){let g=Jt(447+Math.cos(p)*2,724+Math.sin(p)*2,.012,.012,.3,.95,le.book[(p*2|0)%7],6);g.rotation.z=.08*Math.cos(p)}{let p=new On("#ffcf90",1.21,3.5,1.6);p.position.set(He(590),2.2,ke(420)),wt(p),lt.lights.push(p)}zn(612,525,.8,{pot:le.potCream}),Fh([407,279,540,380],.62,()=>Ed([407,279,540,380],"e",at.daisy)),Qn([518,247,543,274],.5),Qn([518,384,543,410],.5),jl(530,260,.53,{r:.09,h:.13,stand:.15}),zn(530,398,.45,{y0:.53,pot:le.potCream}),Do([395,400,475,462],at.roundRug,.012,!0),Qn([365,392,384,465],1.6,le.woodMid,{top:le.woodMid});{let p=lt.group.children.length;for(let g of[.3,.7,1.1])xy(395,462,383,g,.14,!0);lt.occluders.at(-1).meshes.push(...lt.group.children.slice(p))}zn(374,248,1),Do([392,62,528,214],at.rugLiving),Fh([410,87,512,222],.62,()=>Ed([410,87,512,222],"s",at.navyFlower)),Qn([378,198,405,224],.5),Qn([515,198,542,224],.5),jl(391,210,.53,{r:.09,h:.13,stand:.15}),jl(528,210,.53,{r:.09,h:.13,stand:.15}),Qn([708,166,755,292],2.1,le.woodMid,{top:le.woodMid}),lt.occluders.at(-1).meshes.push(...[172,202,232,262].map(p=>jn(707,p+15,.02,.02,1,1.15,le.metal.clone()))),Qn([545,48,598,72],.8,le.woodLight),jn(571,52,.5,.03,.85,1.45,nt({color:"#d7e7ef",metalness:.7,roughness:.1})),Ht([546,49,596,54],.83,1.45,!1),Qn([688,200,707,242],1.12,le.woodLight,{top:le.woodMid});for(let p of[.3,.65,.95])jn(687,221,.02,.12,p,p+.03,le.metal);Jt(673,221,.13,.13,.4,.45,le.mustard,18),Jt(673,221,.1,.1,0,.4,le.woodDark,10),Ht([665,213,681,229],0,.45),zn(374,60,1.1),zn(585,140,.9,{pot:le.potCream});{let p=new Ie(new tn(.2,.08,10,24),nt({color:"#e8b8a0"}));p.rotation.x=-Math.PI/2,p.position.set(He(660),.08,ke(255)),ts(wt(p));let g=Jt(660,255,.2,.2,0,.06,nt({color:"#f3d9c8"}),20)}{let p=Jt(637,84,.17,.14,0,.4,le.porcelain,18);p.scale.z=1.3,jn(637,62,.38,.15,.4,.75,le.porcelain,.03),Ht([626,70,648,106],0,.4),Ht([626,55,648,68],0,.75)}Qn([658,47,698,70],.82,le.white,{top:le.marble}),Jt(678,58,.13,.1,.85,.9,le.porcelain,18),xn([710,75,755,152],0,.06,le.porcelain);{let p=xn([708,75,711,152],.06,2,le.glass);p.castShadow=!1}Ht([708,75,711,152],0,2,!1),Ht([711,75,757,152],0,.06),Jt(740,82,.06,.06,1.9,1.93,le.metal,12);for(let p of[[631,303,738,311],[631,339,738,347],[631,303,638,347],[731,303,738,347]]){let g=xn(p,0,.55,le.porcelain,{round:.015});Ht(p,0,.55),p[1]===339&&tc([631,300,738,347],.55,[g])}xn([638,311,731,339],0,.12,nt({color:"#dceff4",roughness:.2})),Ht([638,311,731,339],0,.12);for(let p=0;p<9;p++){let g=new Ie(new Ln(.03+p%3*.015,10,8),new sn({color:"#ffffff",transparent:!0,opacity:.55,roughness:.1}));g.position.set(He(650+p*9),.15+p%2*.03,ke(318+p*7%18)),wt(g)}Qn([733,360,756,398],.82,le.white,{top:le.marble}),Jt(744,379,.1,.08,.85,.9,le.porcelain,16);{let p=Jt(720,425,.16,.13,0,.4,le.porcelain,18);p.scale.x=1.3,jn(744,425,.15,.38,.4,.75,le.porcelain,.03),Ht([705,410,738,440],0,.4),Ht([738,410,755,440],0,.75)}Do([655,360,705,395],at.runner),zn(645,432,.6,{pot:le.potCream});{let p=new On("#fff0d8",1.38,3.2,1.6);p.position.set(He(690),2.2,ke(380)),wt(p),lt.lights.push(p)}jn(698,509,.58,.58,0,.86,le.porcelain,.03);{let p=Jt(698,520,.17,.17,.3,.62,le.black,20);p.rotation.x=Math.PI/2,p.position.y=.45,p.position.z=ke(527)}ec([676,448,720,492],Jt(698,470,.22,.22,0,1.7,nt({color:"#d8d2c6"}),20)),Ht([679,490,717,528],0,.86),Ht([680,456,716,488],0,1.7);let s=[[363,660,"e",1,.45,.34],[363,595,"e",3,.32,.26],[470,233,"s",4,.6,.42],[430,46,"s",2,.5,.36],[500,46,"s",0,.35,.28],[601,100,"w",1,.3,.24]];for(let[p,g,m,_,v,w]of s){let M=new Et;M.position.set(He(p),1.45,ke(g)),M.rotation.y={s:0,w:-Math.PI/2,n:Math.PI,e:Math.PI/2}[m],wt(M);let A=new Ie(new Ot(v+.06,w+.06,.03),le.woodDark);M.add(A);let x=new Ie(new Pt(v,w),nt({map:at.art[_],roughness:.9}));x.position.z=.016,M.add(x),M.position.x+={e:.03,w:-.03}[m]||0,M.position.z+={s:.03,n:-.03}[m]||0;{let y=v/2/It+3;ec(m==="e"||m==="w"?[p-4,g-y,p+4,g+y]:[p-y,g-4,p+y,g+4],M)}}let o=new Tn({map:at.beam,transparent:!0,opacity:.16,blending:Zn,depthWrite:!1,side:rn});for(let p of[150,205,262]){let g=new Ie(new Pt(.55,3.4),o);g.position.set(He(p),1.3,ke(385)),g.rotation.x=-.72,g.rotation.y=.25,wt(g),lt.beams.push(g)}for(let p of[150,275]){let g=new Ie(new Pt(.55,3),o);g.position.set(He(395),1.2,ke(p)),g.rotation.z=.8,g.rotation.y=Math.PI/2,wt(g),lt.beams.push(g)}let r=new Ct,a=420,l=new Float32Array(a*3);for(let p=0;p<a;p++){let g=lt.floorRects[Math.floor(tt()*lt.floorRects.length)].r;l[p*3]=He(g[0]+tt()*(g[2]-g[0])),l[p*3+1]=.1+tt()*2.1,l[p*3+2]=ke(g[1]+tt()*(g[3]-g[1]))}r.setAttribute("position",new jt(l,3));let c=new Ci(r,new li({map:at.glow,size:.05,transparent:!0,opacity:.7,blending:Zn,depthWrite:!1,color:"#ffe7b0"}));wt(c),lt.motes.push(c);let h=new Ct,f=160,u=new Float32Array(f*3);for(let p=0;p<f;p++){let g,m;do g=He(-150)+tt()*Xt(1100),m=ke(-150)+tt()*Xt(1050);while(nc.some(_=>g>He(_[0])&&g<He(_[2])&&m>ke(_[1])&&m<ke(_[3])));u[p*3]=g,u[p*3+1]=-1+tt()*2.5,u[p*3+2]=m}h.setAttribute("position",new jt(u,3));let d=new Ci(h,new li({map:at.glow,size:.22,transparent:!0,opacity:.9,blending:Zn,depthWrite:!1,color:"#fff2a0"}));return wt(d),lt.motes.push(d),lt}var pr=(n,e,t)=>e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3];function zh(n,e){let t=lt.floorRects.find(i=>pr(i.r,n,e));return t?t.id:null}var kh=(n,e)=>lt.floorRects.some(t=>pr(t.r,n,e))||Ad.some(t=>pr(t,n,e)),Cd=(n,e,t)=>[[n,e],[n-t,e],[n+t,e],[n,e-t*.6],[n,e+t*.6]];function An(n,e,t,i=.06,s=9){if(!kh(n,e))return-1;let o=0;for(let r of lt.solids)r.top&&r.y1<=t+i&&r.y1>o&&Cd(n,e,s).some(([a,l])=>pr(r.r,a,l))&&(o=r.y1);return o}function kn(n,e,t,i,s=9){for(let[o,r]of Cd(n,e,s)){if(!kh(o,r))return!0;for(let a of lt.solids)if(a.y0<t+i&&a.y1>t+.02&&pr(a.r,o,r))return!0}return!1}var Hh=(n,e,t=0)=>!kn(n,e,t,.28);function Pd(n,e,t){let i=n/It+Td,s=e/It+wd;return kh(i,s)?lt.solids.some(o=>o.y0<t+.06&&o.y1>t-.06&&pr(o.r,i,s)):!0}var vy={pouf:[258,388],laundry:[292,553],stump:[152,540]},My=[[192,410,252,548],[118,350,160,392],[194,346,230,380],[407,279,540,380],[410,87,512,222]],Sy=[[160,292,0],[447,655,.88],[374,455,0],[700,520,.86]],by=(n,e,t)=>e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3];function Id(n){let{scene:e,world:t,X:i,Z:s,S:o,TEX:r,blocked:a,groundAt:l,sfx:c,say:h,poof:f,cats:u,FRIENDS:d,onDone:p}=n,g={clutter:t.items.filter(T=>T.kind==="swat"),push:t.items.filter(T=>T.kind==="push"),bowls:t.items.filter(T=>T.kind==="bowl"),treats:[],fx:[],tidied:0,pushed:0};g.total=g.clutter.length+g.push.length;for(let T of g.bowls)T.food=T.food||T.g.userData.food;let m=T=>[T.px-T.r,T.py-T.r,T.px+T.r,T.py+T.r],_=(()=>{let T=document.createElement("canvas");T.width=T.height=128;let V=T.getContext("2d");V.fillStyle="rgba(255,224,138,.16)",V.beginPath(),V.arc(64,64,56,0,7),V.fill(),V.strokeStyle="#ffe08a",V.lineWidth=7,V.setLineDash([14,11]),V.beginPath(),V.arc(64,64,56,0,7),V.stroke();let W=new qn(T);return W.colorSpace=zt,W})();for(let T of g.push){T.home=[T.px,T.py],[T.px,T.py]=vy[T.id]||[T.px+30,T.py],T.g.position.set(i(T.px),T.y,s(T.py)),T.solid={r:m(T),y0:0,y1:T.h,top:!0},t.solids.push(T.solid);let V=new Ie(new Pt((T.r*2+10)*o,(T.r*2+10)*o),new Tn({map:_,transparent:!0,depthWrite:!1}));V.rotation.x=-Math.PI/2,V.position.set(i(T.home[0]),l(T.home[0],T.home[1],.03,.06,1)+.025,s(T.home[1])),V.renderOrder=3,e.add(V),T.mark=V}function v(T){T.done=!0,[T.px,T.py]=T.home,T.g.position.set(i(T.px),T.y,s(T.py)),T.solid.r=m(T),T.mark.visible=!1,f(T.px,T.py,.1,26),c.found(),g.pushed++,D(`${T.name} is back in place!`)}function w(T,V,W,B,ee){for(let ae of g.push){if(ae.done||ae.glide||T.y>ae.h-.08||Math.abs(V-ae.px)>ae.r+9||Math.abs(W-ae.py)>ae.r+6)continue;let Fe=ae.px+B,j=ae.py+ee;ae.solid.y1=-1;let fe=!a(Fe,j,.1,ae.h-.1,ae.r*.8);return ae.solid.y1=ae.h,fe?(ae.px=Fe,ae.py=j,ae.solid.r=m(ae),ae.g.position.set(i(ae.px),ae.y,s(ae.py)),ae.g.rotation.y+=(B+ee)*.01,T.energy-=.02,Math.hypot(ae.px-ae.home[0],ae.py-ae.home[1])<10&&v(ae),!0):!1}return null}let M=(()=>{let T=document.createElement("canvas");T.width=T.height=64;let V=T.getContext("2d");V.strokeStyle="#ffffff",V.lineCap="round";for(let B=0;B<3;B++)V.lineWidth=5-B,V.beginPath(),V.moveTo(12+B*12,8),V.quadraticCurveTo(30+B*12,30,18+B*12,58),V.stroke();let W=new qn(T);return W.colorSpace=zt,W})();function A(T){let V=null,W=.5;for(let B of g.clutter){if(B.done)continue;let ee=Math.hypot(B.px-T.px,B.py-T.py)*o,ae=B.y-T.y;ee<W&&ae>-.3&&ae<.45&&(V=B,W=ee)}return V}function x(T,V,W){if(T.done=!0,T.fadeWith){let j=T.fadeWith.meshes;j.splice(j.indexOf(T.g),1),T.g.traverse(fe=>{fe.isMesh&&(fe.material.opacity=1,fe.material.depthWrite=!0)})}let B=T.px-V,ee=T.py-W,ae=Math.hypot(B,ee)||1;B/=ae,ee/=ae,T.fly={vx:B*1.6,vz:ee*1.6,vy:2.3,t:0,spin:(Math.random()-.5)*14};let Fe=new Wr(new Qs({map:M,transparent:!0,depthWrite:!1}));Fe.position.set(i(T.px),T.y+.12,s(T.py)),Fe.scale.set(.3,.3,1),e.add(Fe),g.fx.push({s:Fe,t:.35})}function y(T,V){x(V,T.px,T.py),T.act="meow",T.actT=.35,T.lunge=1,T.hx=V.px<T.px?-1:1,T.still=0,T.energy-=5,c.swipe()}function S(T){for(let V of g.bowls)if(V.full&&Math.hypot(V.px-T.px,V.py-T.py)*o<.42&&T.y<.15)return V;for(let V of g.treats)if(!V.eaten&&Math.hypot(V.px-T.px,V.py-T.py)*o<.42&&Math.abs(V.y-T.y)<.3)return V;return null}function N(T,V){V.kind==="bowl"?(V.full=!1,V.refill=45,V.food.visible=!1,T.energy=Math.min(100,T.energy+50)):(V.eaten=!0,V.g.visible=!1,T.energy=Math.min(100,T.energy+35),f(V.px,V.py,V.y,14)),T.act="happy",T.actT=1.2,T.still=0,c.munch()}{let T=document.createElement("canvas");T.width=16,T.height=20;let V=T.getContext("2d");V.fillStyle="#3a7bd5",V.fillRect(0,0,16,20),V.fillStyle="#f2c14e",V.fillRect(0,0,16,3),V.fillStyle="#ff8c5a",V.beginPath(),V.ellipse(7,11,4,2.5,0,0,7),V.fill(),V.beginPath(),V.moveTo(10,11),V.lineTo(14,8),V.lineTo(14,14),V.fill();let W=new qn(T);W.colorSpace=zt,W.magFilter=kt;let B=new sn({map:W,roughness:.5});for(let[ee,ae,Fe]of Sy){let j=new Et;j.position.set(i(ee),Fe,s(ae)),e.add(j);let fe=new Ie(new Ot(.11,.14,.04),B);fe.position.y=.07,fe.rotation.y=Math.random()*3,fe.castShadow=!0,j.add(fe),g.treats.push({kind:"treat",name:"Treats",px:ee,py:ae,y:Fe,g:j,m:fe,eaten:!1})}}let R=()=>g.clutter.find(T=>!T.done&&!T.claimed)||g.push.find(T=>!T.done&&!T.claimed);function F(T){if(T.help)return h(T.name,["I'm on it!"]);if(T.cool>0)return h(T.name,["Phew, I need a little break... ask me again soon!"]);let V=R();if(!V)return h(T.name,["Everything looks tidy already!"]);h(T.name,[V.kind==="push"?`Leave the ${V.name.toLowerCase()} to me. You go and have a nap!`:`I'll take care of the ${V.name.toLowerCase()}. Have a rest!`],()=>{V.claimed=!0,T.help={it:V,phase:"go",t:0,from:[T.px,T.py,T.y],seat:[T.px,T.py,T.y]}})}let X=(T,V,W)=>T+(V-T)*W;function K(T,V){let W=T.help;if(!W){T.cool>0&&(T.cool-=V);return}W.t+=V;let B=W.it,ee=B.kind==="push"?[B.px+(B.home[0]<B.px?B.r+10:-B.r-10),B.py,l(B.px,B.py,2)]:[B.px+14,B.py,B.y];if(W.phase==="go"||W.phase==="back"){let ae=W.phase==="go"?W.from:ee,Fe=W.phase==="go"?ee:W.seat,j=Math.min(1,W.t/1.5),fe=j*j*(3-2*j);T.px=X(ae[0],Fe[0],fe),T.py=X(ae[1],Fe[1],fe),T.y=X(ae[2],Fe[2],fe)+Math.sin(j*Math.PI)*.45,j>=1&&(W.phase==="back"?(T.help=null,T.cool=30):(W.phase="work",W.t=0,T.cheer=1))}else W.phase==="work"&&W.t>.6&&!W.did?(W.did=!0,B.done||(B.kind==="push"?B.glide={from:[B.px,B.py],t:0}:(x(B,T.px,T.py),c.swipe()))):W.phase==="work"&&W.t>1.8&&(W.phase="back",W.t=0,W.from=[T.px,T.py,T.y])}function I(T,V,W){T.moving&&(T.energy-=V*(T.run?1.8:.7)*(W?.6:1));let B=T.still>18||T.nap;if(!T.moving&&!T.air&&T.still>2){let ee=My.some(ae=>by(ae,T.px,T.py))&&T.y>0;T.energy+=V*(B?7:2.5)*(ee||T.onBed?2:1)}T.energy=Math.max(0,Math.min(100,T.energy))}let P=()=>g.total-g.tidied-g.pushed;function D(T){p&&P()===0&&p()}return{ch:g,push:w,nearClutter:A,swipe:y,nearFood:S,eat:N,offerHelp:F,left:P,done:()=>P()===0,hint(T){let V=A(T);if(V)return{x:V.px,y:V.py,h:V.y+.3,text:"Swipe!"};let W=S(T);return W?{x:W.px,y:W.py,h:W.y+.3,text:"Eat"}:null},update(T){let{cat:V,pal:W}=u();I(V,T,!1),I(W,T,!W.rest);for(let B of g.clutter){if(!B.fly)continue;let ee=B.fly;ee.t+=T,ee.vy-=9*T,B.px+=ee.vx*T/o,B.py+=ee.vz*T/o,B.y+=ee.vy*T,B.g.position.set(i(B.px),B.y,s(B.py)),B.g.rotation.x+=ee.spin*T,B.g.rotation.z+=ee.spin*.7*T,ee.t>.6&&(B.fly=null,B.g.visible=!1,f(B.px,B.py,B.y,18),c.poof(),g.tidied++,D())}for(let B of g.push)if(B.glide){B.glide.t+=T;let ee=Math.min(1,B.glide.t/1.2);B.px=X(B.glide.from[0],B.home[0],ee),B.py=X(B.glide.from[1],B.home[1],ee),B.g.position.set(i(B.px),B.y,s(B.py)),B.solid.r=m(B),ee>=1&&(B.glide=null,v(B))}for(let B of g.push)B.mark.visible&&(B.mark.material.opacity=.65+Math.sin(performance.now()/250)*.3);for(let B=g.fx.length-1;B>=0;B--){let ee=g.fx[B];ee.t-=T,ee.s.material.opacity=Math.max(0,ee.t/.35),ee.s.scale.setScalar(.3+(.35-ee.t)),ee.t<=0&&(e.remove(ee.s),g.fx.splice(B,1))}for(let B of g.bowls)B.full||(B.refill-=T,B.refill<=0&&(B.full=!0,B.food.visible=!0));for(let B of g.treats)B.eaten||(B.m.rotation.y+=T*1.5,B.m.position.y=.08+Math.sin(performance.now()/300+B.px)*.02);for(let B of d)K(B,T)}}}var Ms={name:"",message:""},Fd=["White kitty","Ginger kitty"],mi=document.getElementById("c"),ns=new Wl({canvas:mi,antialias:!0,preserveDrawingBuffer:!0});ns.setPixelRatio(Math.min(window.devicePixelRatio,2));ns.shadowMap.enabled=!0;ns.shadowMap.type=ps;ns.toneMapping=gs;ns.toneMappingExposure=1.05;var xi=new kr;Rd();xi.add(lt.group);xi.background=at.sky;xi.fog=new zr("#cfd9d0",14,40);var Od=new ao("#cfe0ff","#9a7458",.95),gi=new ho("#ffd6a0",2.6);gi.position.set(He(-250),7.5,ke(80));gi.target.position.set(He(420),0,ke(430));gi.castShadow=!0;gi.shadow.mapSize.set(4096,4096);gi.shadow.bias=-4e-4;gi.shadow.normalBias=.02;Object.assign(gi.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});xi.add(Od,gi,gi.target);var Vh=document.body.dataset.sprites??"../paper/",Ey=new oo;function Bd(n,{cw:e,ch:t,cols:i=8,m:s,foot:o=2,shadow:r=.5}){let a=Ey.load(n);a.colorSpace=zt,a.repeat.set(1/i,1);let l=new sn({map:a,transparent:!0,alphaTest:.3,roughness:1,side:rn}),c=new Pt(e*s,t*s);c.translate(0,t*s/2-o*s,0);let h=new Ie(c,l),f=new Et;f.add(h);let u=new Et;u.add(f);let d=new Ie(new Pt(r,r*.5),new Tn({map:at.blob,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;let p=new Et;p.add(u),xi.add(p,d);let g={tex:a,mat:l,mesh:h,card:f,pivot:u,g:p,sh:d,cols:i,rows:1,face:0,faceA:0},m=new Image;return m.onload=()=>{g.rows=Math.round(m.height/t),a.repeat.set(1/i,1/g.rows)},m.src=n,g.frame=_=>a.offset.set(_%i/i,1-(Math.floor(_/i)+1)/g.rows),g}function zd(n,e,t,i,s,o,{sx:r=1,sy:a=1,hop:l=0}={}){n.faceA+=(n.face-n.faceA)*Math.min(1,o*14),n.card.rotation.y=n.faceA,n.mesh.scale.set(r,a,1),n.g.position.set(He(e),i+l,ke(t)),n.pivot.rotation.set(-Ve.pitch*.25,Ve.yaw,0,"YXZ"),n.sh.position.set(He(e),s+.012,ke(t));let c=Math.max(.35,1-(i+l-s)*.9);n.sh.scale.set(c,c,1),n.sh.material.opacity=c}var ei={idle:[0,1,2,3,4,5,6,7],walk:[8,9,10,11,12,13,14,15],run:[16,17,18,19,20,21,22,23],down:[24,25,26,27,28,29],up:[42,43,44,45,46,47],sit:[48],lie:[49],happy:[50],meow:[51],sleep:[52]},Ty=.0047,ic={walk:.4,v:.34,run:.64},kd=[.85,1.8],wy=15,Ay=5.7,oc=.28,ac=.15;function Hd(n,e,t,i,s){return{name:i,pitch:s,energy:100,rest:!1,nap:!1,lunge:0,p:Bd(n,{cw:128,ch:104,m:Ty,shadow:.45}),px:e,py:t,y:0,vy:0,air:!1,crouch:0,crouchT:0,dir:"right",hx:1,moving:!1,run:!1,dist:0,still:0,t:0,squash:0,act:null,actT:0}}var ce=Hd(Vh+"cat1.png",415,712,Fd[0],1.1),Ue=Hd(Vh+"cat2.png",395,732,Fd[1],.9),Ry=[ce,Ue],ln=null,vn=[];function Cy(n){let e=(t,i)=>i[Math.floor(n.dist/t%1*i.length)%i.length];return n.act?ei[n.act][0]:n.air?n.dir==="up"||n.dir==="down"?ei[n.dir][n.vy>0?1:4]:ei.run[n.vy>0?3:5]:n.moving?n.dir==="up"||n.dir==="down"?e(n.run?ic.v*1.4:ic.v,ei[n.dir]):n.run&&n.crouch<.5?e(ic.run,ei.run):e(ic.walk,ei.walk):n.nap||n.still>18?ei.sleep[0]:n.still>11?ei.lie[0]:n.still>6?ei.sit[0]:n.dir==="up"||n.dir==="down"?ei[n.dir][0]:ei.idle[Math.floor(n.t*8)%8]}function Ld(n,e){n.p.frame(Cy(n)),n.p.face=n.hx<0?Math.PI:0,n.squash=Math.max(0,n.squash-e*5);let t=n.crouch,i=n.squash;n.lunge=Math.max(0,n.lunge-e*4),zd(n.p,n.px,n.py,n.y,An(n.px,n.py,n.y+.01),e,{sx:1+t*.12+i*.18+n.lunge*.3,sy:1-t*.42-i*.22+(n.air?.06:0)})}var _i=[{id:"kappa",name:"Kappa Doll",src:"kappa-doll.png",px:684,py:326,y:.12,seat:[212,445,.5],hint:"Kappa loves water...",lines:["Splash! Oh, you found me!","I was keeping cool in the bathtub. Is it party time already?","Hmm... the tables and the sofa are so messy. Claws out! Stand next to things that don't belong and press E to swipe them away.","I'll wait on the sofa. Come and ask me if you need a hand!"]},{id:"brown",name:"Brown Doll",src:"brown-doll.png",px:731,py:226,y:2.13,seat:[212,500,.5],hint:"Brown loves high places...",lines:["Wow, you climbed all the way up here!","I was looking for the birthday decorations up high.","Did you notice? Some things have moved. Walk into them to push them back into their dotted outlines.","If you get tired, eat at your bowls or take a nap. See you on the sofa!"]}],sc={idle:[0,1,2,3,4,5,6,7],sit:[56],happy:[57],cheer:[59]};for(let n of _i)n.p=Bd(Vh+n.src,{cw:176,ch:176,m:.0034,foot:5,shadow:.38}),n.found=!1,n.t=Math.random()*5,n.cheer=0,n.sparkle=new Ci(new Ct().setAttribute("position",new jt(new Float32Array(72),3)),new li({map:at.glow,size:.09,transparent:!0,blending:Zn,depthWrite:!1,color:"#fff1a8"})),n.sparkle.frustumCulled=!1,xi.add(n.sparkle);var st={found:0,party:!1,partyPending:!1,cut:!1,checkParty:!1},pi=new mn(30,16/9,.05,80),Gd={paper:{fov:30,back:3.5,up:2.15,look:.3,ahead:-.2},cat:{fov:58,back:1.05,up:.3,look:.26,ahead:1.4},party:{fov:40,back:4.4,up:2.6,look:.75,ahead:.3,at:[200,470]},over:{fov:34,back:8.5,up:11.5,look:0,ahead:0,at:[410,400]}},Ve={mode:"paper",yaw:0,yawT:0,pitch:.5,pos:new O,look:new O,fov:30,snap:!0,fy:0};function Py(n){Ve.yaw+=(Ve.yawT-Ve.yaw)*(Ve.snap?1:Math.min(1,n*6));let e=Gd[Ve.mode],t=Math.sin(Ve.yaw),i=Math.cos(Ve.yaw),s=e.at?He(e.at[0]):He(ce.px),o=e.at?ke(e.at[1]):ke(ce.py),r=e.at?0:An(ce.px,ce.py,ce.y+.01);Ve.fy+=((ce.air?Math.max(r,Ve.fy):r)-Ve.fy)*(Ve.snap?1:Math.min(1,n*3));let a=e.back;if(Ve.mode==="cat"){for(let u=.25;u<=e.back;u+=.05)if(Pd(s+t*u,o+i*u,e.up+Ve.fy)){a=Math.max(.25,u-.08);break}}Ve.back=Ve.snap||Ve.back===void 0?a:Ve.back+(a-Ve.back)*Math.min(1,n*(a<Ve.back?12:3));let l=new O(s+t*Ve.back,e.up+Ve.fy,o+i*Ve.back),c=new O(s-t*e.ahead,e.look+Ve.fy,o-i*e.ahead),h=Ve.snap?1:Math.min(1,n*4.5);Ve.pos.lerp(l,h),Ve.look.lerp(c,h),Ve.fov+=(e.fov-Ve.fov)*h,Ve.snap=!1,pi.position.copy(Ve.pos),pi.lookAt(Ve.look),pi.fov=Ve.fov,pi.updateProjectionMatrix();let f=new O().subVectors(Ve.look,Ve.pos);Ve.pitch=Math.atan2(-f.y,Math.hypot(f.x,f.z))}function Gh(n,e,t,i){let s=0,o=1;for(let r of["x","y","z"]){let a=e[r]-n[r];if(Math.abs(a)<1e-9){if(n[r]<t[r]||n[r]>i[r])return!1;continue}let l=(t[r]-n[r])/a,c=(i[r]-n[r])/a;if(l>c&&([l,c]=[c,l]),s=Math.max(s,l),o=Math.min(o,c),s>o)return!1}return!0}function Iy(n){let e=Gd[Ve.mode],t=e.at?He(e.at[0]):He(ce.px),i=e.at?ke(e.at[1]):ke(ce.py),s=e.at?0:ce.y,o=Math.sin(Ve.yaw),r=Math.cos(Ve.yaw),a=r,l=-o,c=[];for(let p of[0,.7,1.3])for(let g of[-.75,-.38,0,.38,.75])c.push(new O(t+o*p+a*g,s+.15,i+r*p+l*g));c.push(new O(t,s+.35,i));let h=[ce,Ue].map(p=>new O(He(p.px),p.y+.12,ke(p.py))),f=Kh();f&&h.push(new O(He(f.px),f.y+.15,ke(f.py)));let u=pi.position,d=Ve.mode==="over";for(let p of lt.walls){let g=p.r,m={x:He(g[0]),y:0,z:ke(g[1])},_={x:He(g[2]),y:2.4,z:ke(g[3])};!d&&c.some(w=>Gh(u,w,m,_))?p.hold=.4:p.hold=(p.hold||0)-n;let v=d?.42:p.hold>0?.06:1;p.h+=(v-p.h)*Math.min(1,n*7),p.g.scale.y=p.h,p.g.visible=p.h>.02}for(let p of lt.occluders){let g=p.r,m={x:He(g[0]),y:0,z:ke(g[1])},_={x:He(g[2]),y:p.top,z:ke(g[3])},v=!d&&(h.some(w=>Gh(u,w,m,_))||p.top>1.2&&c.some(w=>Gh(u,w,m,_)))?.22:1;if(!(Math.abs(v-p.o)<.002)){p.o+=(v-p.o)*Math.min(1,n*7);for(let w of p.meshes)w.traverse(M=>{M.isMesh&&(M.material.opacity=p.o,M.material.depthWrite=p.o>.9,M.userData.glow!==void 0&&(M.material.emissiveIntensity=M.userData.glow*p.o))})}}}var is=new Jl(ns);is.addPass(new $l(xi,pi));is.addPass(new dr(new me(960,540),.32,.45,.9));var Wh=new es(_d),Xh=new es(xd);is.addPass(Wh);is.addPass(Xh);is.addPass(new Kl);var qh=new es(yd);qh.uniforms.offset.value=.95;qh.uniforms.darkness.value=1.05;is.addPass(qh);function Vd(){let n=mi.clientWidth,e=mi.clientHeight,t=ns.getPixelRatio();ns.setSize(n,e,!1),is.setSize(n,e),pi.aspect=n/e,pi.updateProjectionMatrix(),Wh.uniforms.h.value=1/(n*t),Xh.uniforms.v.value=1/(e*t)}addEventListener("resize",Vd);var ni=null,zo=()=>ni=ni||new(window.AudioContext||window.webkitAudioContext);function ti(n,e,t,i="triangle",s=.1,o=0){try{zo();let r=ni.currentTime+e,a=ni.createOscillator(),l=ni.createGain();a.type=i,a.frequency.setValueAtTime(n,r),o&&a.frequency.exponentialRampToValueAtTime(n*o,r+t),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(.001,r+t),a.connect(l).connect(ni.destination),a.start(r),a.stop(r+t+.02)}catch{}}var Ss={jump:()=>ti(320,0,.16,"sine",.08,2.2),land:()=>ti(140,0,.09,"sine",.07,.6),found:()=>[784,988,1175,1568].forEach((n,e)=>ti(n,e*.09,.35,"triangle",.09)),poof:()=>[1200,1500,1800].forEach((n,e)=>ti(n,e*.04,.2,"sine",.05)),blip:()=>ti(600+Math.random()*100,0,.05,"square",.02),swipe:()=>{ti(900,0,.08,"sawtooth",.04,.3),ti(1500,.04,.07,"sawtooth",.03,.4)},munch:()=>[0,.13,.26].forEach(n=>ti(170+Math.random()*60,n,.07,"square",.045,.7)),tired:()=>ti(300,0,.4,"sine",.06,.5)};function Yh(n=1){try{zo();let e=ni.currentTime,t=ni.createOscillator(),i=ni.createBiquadFilter(),s=ni.createGain();t.type="sawtooth",i.type="bandpass",i.Q.value=5,t.frequency.setValueAtTime(480*n,e),t.frequency.linearRampToValueAtTime(820*n,e+.13),t.frequency.linearRampToValueAtTime(430*n,e+.5),i.frequency.setValueAtTime(900,e),i.frequency.linearRampToValueAtTime(2e3,e+.15),i.frequency.linearRampToValueAtTime(700,e+.5),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.22,e+.05),s.gain.linearRampToValueAtTime(0,e+.55),t.connect(i).connect(s).connect(ni.destination),t.start(e),t.stop(e+.6)}catch{}}function Ly(){let n={G4:392,A4:440,B4:494,C5:523,D5:587,E5:659,F5:698,G5:784},e=[["G4",.75],["G4",.25],["A4",1],["G4",1],["C5",1],["B4",2],["G4",.75],["G4",.25],["A4",1],["G4",1],["D5",1],["C5",2],["G4",.75],["G4",.25],["G5",1],["E5",1],["C5",1],["B4",1],["A4",2],["F5",.75],["F5",.25],["E5",1],["C5",1],["D5",1],["C5",2.5]],t=.3,i=.42;for(let[s,o]of e)ti(n[s],t,o*i*.95,"triangle",.1),ti(n[s]/2,t,o*i*.9,"sine",.05),t+=o*i}var Gt={on:!1,lines:[],i:0,after:null},St=n=>document.getElementById(n);function Fo(n,e,t){Object.assign(Gt,{on:!0,lines:e,i:0,after:t}),St("dlg").hidden=!1,St("dName").textContent=n,St("dText").textContent=e[0]}function xr(){if(!Gt.on)return;if(Gt.i++,Ss.blip(),Gt.i<Gt.lines.length){St("dText").textContent=Gt.lines[Gt.i];return}Gt.on=!1,St("dlg").hidden=!0;let n=Gt.after;Gt.after=null,n&&n()}St("dNext").addEventListener("click",n=>{n.stopPropagation(),xr()});function ko(){St("count").textContent=`${st.found} / ${_i.length}`;let n=_i.filter(e=>!e.found);if(St("qText").textContent=st.party?"Happy birthday!":n.length?n.map(e=>e.hint).join(" "):st.partyPending?"Everyone is found! Go to the living room.":"Everyone is found!",ln){let e=ln.ch;St("qChores").textContent=st.party?"":`Swipe away clutter: ${e.tidied} / ${e.clutter.length} \xB7 Put things back: ${e.pushed} / ${e.push.length}`}}var lc=0;function bs(n,e=2.6){let t=St("toast");t.textContent=n,t.hidden=!1,lc=e}var an=new Set,Dt={on:!1,id:null,ox:0,oy:0,dx:0,dy:0},cc=!1,_r=!1;function Oo(n){Ve.mode=n,document.querySelectorAll("[data-mode]").forEach(e=>e.classList.toggle("on",e.dataset.mode===n))}var hc=n=>{Ve.yawT+=n*Math.PI/2};function Zh(){if(zo(),Gt.on)return xr();if(St("end").classList.contains("on")||st.cut)return;let n=Kh();if(n)return Oy(n);let e=ln.nearClutter(ce);if(e)return ln.swipe(ce,e);let t=ln.nearFood(ce);if(t)return ln.eat(ce,t);let i=qd();if(i)return ln.offerHelp(i);if(ce.energy<85&&!ce.air&&!st.party){ce.nap=!0,ce.still=19,bs("Zzz... a little nap. Move to wake up.");return}Yh(ce.pitch),ce.act="meow",ce.actT=.7,ce.still=0}function Jh(){st.party||Gt.on||st.cut||([ce,Ue]=[Ue,ce],vn.length=0,Object.assign(Ue,{rest:!0,nap:!0,moving:!1}),Object.assign(ce,{rest:!1,nap:!1,still:0}),Ve.fy=An(ce.px,ce.py,ce.y+.01),Yh(ce.pitch),bs(`Now playing as ${ce.name}. ${Ue.name} has a nap.`))}function $h(){if(st.party||Gt.on||st.cut)return;if(!Ue.rest){Object.assign(Ue,{rest:!0,nap:!0,moving:!1}),bs(`${Ue.name} stays here for a nap.`);return}Bo(Ue.px,Ue.py,Ue.y,16);let n=[[-26*ce.hx,0],[26*ce.hx,0],[0,24],[0,-24],[0,0]].map(([i,s])=>[ce.px+i,ce.py+s]),[e,t]=n.find(([i,s])=>Hh(i,s,ce.y)&&Math.abs(An(i,s,ce.y+.05)-ce.y)<.05)||[ce.px,ce.py];Object.assign(Ue,{px:e,py:t,y:ce.y,rest:!1,nap:!1,still:0,air:!1}),vn.length=0,Bo(e,t,ce.y,16),Yh(Ue.pitch),bs(`${Ue.name} is coming along!`)}addEventListener("keydown",n=>{let e=n.key.toLowerCase();(e===" "||e==="tab"||e.startsWith("arrow"))&&n.preventDefault(),an.add(e),!n.repeat&&(e===" "&&(Gt.on?xr():_r=!0),(e==="e"||e==="enter")&&Zh(),e==="c"&&!st.party&&Oo(Ve.mode==="paper"?"cat":"paper"),e==="z"&&hc(-1),e==="x"&&hc(1),(e==="q"||e==="tab")&&(n.preventDefault(),Jh()),e==="r"&&$h())});addEventListener("keyup",n=>an.delete(n.key.toLowerCase()));addEventListener("blur",()=>an.clear());mi.addEventListener("pointerdown",n=>{if(zo(),Gt.on){xr();return}Dt.on=!0,Dt.id=n.pointerId,Dt.ox=n.clientX,Dt.oy=n.clientY,Dt.dx=Dt.dy=0,mi.setPointerCapture(n.pointerId)});mi.addEventListener("pointermove",n=>{Dt.on&&n.pointerId===Dt.id&&(Dt.dx=n.clientX-Dt.ox,Dt.dy=n.clientY-Dt.oy)});var Wd=n=>{n.pointerId===Dt.id&&(Dt.on=!1,Dt.dx=Dt.dy=0)};mi.addEventListener("pointerup",Wd);mi.addEventListener("pointercancel",Wd);document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>{st.party||Oo(n.dataset.mode)}));St("turnL").onclick=()=>hc(-1);St("turnR").onclick=()=>hc(1);St("runB").onclick=n=>{cc=!cc,n.currentTarget.classList.toggle("on",cc)};St("jumpB").addEventListener("pointerdown",n=>{n.preventDefault(),zo(),Gt.on?xr():_r=!0});St("talkB").addEventListener("pointerdown",n=>{n.preventDefault(),Zh()});St("swapB").onclick=()=>Jh();St("stayB").onclick=()=>$h();St("again").onclick=()=>St("end").classList.remove("on");function Dy(n,e,t,i,s){let o=0;if(t||i){let a=s*e/It;n===ce&&ln&&ln.push(n,n.px+t*a*.65,n.py+i*a*.65,t*a*.65,i*a*.65)&&(a*=.65);let l=kn(n.px,n.py,n.y,ac),c=(u,d)=>!kn(u,d,n.y,oc)||l&&An(u,d,n.y+.01)>=0?!0:!n.air&&!kn(u,d,n.y,ac)?(n.crouchT=1,!0):!1,h=n.px+t*a,f=n.py+i*a;c(h,f)?(n.px=h,n.py=f,o=a):t&&c(h,n.py)?(n.px=h,o=Math.abs(t*a)):i&&c(n.px,f)&&(n.py=f,o=Math.abs(i*a))}n.crouchT=!n.air&&kn(n.px,n.py,n.y,oc)&&!kn(n.px,n.py,n.y,ac)?1:0,n.crouch+=(n.crouchT-n.crouch)*Math.min(1,e*12);let r=An(n.px,n.py,n.y+.01);if(!n.air&&r<n.y-.02&&(n.air=!0,n.vy=0),n.air){n.vy-=wy*e;let a=n.y+n.vy*e;n.vy>0&&kn(n.px,n.py,a,oc*.8,5)?n.vy=0:n.y=a;let l=An(n.px,n.py,n.y+Math.max(0,-n.vy*e)+.01);n.vy<=0&&n.y<=l&&(n.y=l,n.air=!1,n.vy=0,n.squash=1,n===ce&&Ss.land())}else n.y=r;return o}function Ny(n){return n.air||n.crouch>.5?!1:n.energy<=0?(n===ce&&(Ss.tired(),bs(`${n.name} is too sleepy to jump. Eat or have a nap!`)),!1):(n.air=!0,n.vy=Ay*(n.energy<15?.86:1),n.still=0,n.nap=!1,n.squash=.6,n.energy=Math.max(0,n.energy-2.5),!0)}function Xd(n){let e=0,t=0,i=Gt.on||st.cut;i||((an.has("arrowleft")||an.has("a"))&&e--,(an.has("arrowright")||an.has("d"))&&e++,(an.has("arrowup")||an.has("w"))&&t--,(an.has("arrowdown")||an.has("s"))&&t++,Dt.on&&Math.hypot(Dt.dx,Dt.dy)>12&&(e=Dt.dx,t=Dt.dy));let s=Math.hypot(e,t);ce.run=(an.has("shift")||cc||Dt.on&&Math.hypot(Dt.dx,Dt.dy)>90)&&ce.crouch<.5&&ce.energy>=15;let o=ce.energy<=0?.55:ce.energy<15?.8:1;ce.t+=n,Ue.t+=n;for(let c of[ce,Ue])c.actT>0&&(c.actT-=n,c.actT<=0&&(c.act=null));let r=0,a=0;if(s>0){e/=s,t/=s;let c=Math.cos(Ve.yawT),h=Math.sin(Ve.yawT);r=e*c+t*h,a=-e*h+t*c,Math.abs(t)>Math.abs(e)*1.2?ce.dir=t<0?"up":"down":(ce.dir=e<0?"left":"right",ce.hx=e<0?-1:1),st.party||(ce.act=null)}_r&&(_r=!1,!i&&Ny(ce)&&Ss.jump());let l=Dy(ce,n,r,a,kd[ce.run?1:0]*(ce.crouch>.5?.55:1)*o);l>0&&(ce.nap=!1),ce.moving=l>0,ce.dist+=l*It,ce.moving||ce.air?ce.still=0:ce.still+=n,(ce.moving||ce.air)&&(vn.push([ce.px,ce.py,ce.y]),vn.length>600&&vn.shift()),Uy(n)}function Uy(n){if(Ue.rest){Ue.moving=!1,Ue.still+=n,Ue.air=!1;return}let e=null,t=0;for(let u=vn.length-1;u>0;u--)if(t+=Math.hypot(vn[u][0]-vn[u-1][0],vn[u][1]-vn[u-1][1])*It+Math.abs(vn[u][2]-vn[u-1][2]),t>.55){e=vn[u];break}if(!e){Ue.moving=!1,Ue.still+=n;return}let i=e[0]-Ue.px,s=e[1]-Ue.py,o=Math.hypot(i,s)*It,r=Math.min(o,kd[ce.run?1:0]*1.15*n);o>.001&&(Ue.px+=i/(o/It)*r/It,Ue.py+=s/(o/It)*r/It);let a=Ue.y;Ue.y+=(e[2]-Ue.y)*Math.min(1,n*12),Ue.air=Ue.y>An(Ue.px,Ue.py,Ue.y+.01)+.03,Ue.vy=(Ue.y-a)/Math.max(n,1e-4),Ue.moving=r>5e-4,Ue.run=ce.run,Ue.dist+=r,Ue.moving||Ue.air?Ue.still=0:Ue.still+=n;let l=Math.cos(Ve.yawT),c=Math.sin(Ve.yawT),h=i*l-s*c,f=i*c+s*l;Ue.moving&&(Math.abs(f)>Math.abs(h)*1.2?Ue.dir=f<0?"up":"down":(Ue.dir=h<0?"left":"right",Ue.hx=h<0?-1:1)),Ue.crouch+=((!Ue.air&&kn(Ue.px,Ue.py,Ue.y,oc,4)&&!kn(Ue.px,Ue.py,Ue.y,ac,4)?1:0)-Ue.crouch)*Math.min(1,n*12)}function Kh(){return st.party?null:_i.find(n=>!n.found&&Math.hypot(n.px-ce.px,n.py-ce.py)*It<.55&&Math.abs(n.y-ce.y)<.45)}var vs=[];ln=Id({scene:xi,world:lt,X:He,Z:ke,S:It,TEX:at,blocked:kn,groundAt:An,sfx:Ss,say:Fo,poof:(...n)=>Bo(...n),cats:()=>({cat:ce,pal:Ue}),FRIENDS:_i,onDone:()=>{st.checkParty=!0,st.found<_i.length&&bs("The home is spotless! Now find the rest of the friends.",3.5)}});function Bo(n,e,t,i=30){for(let s=0;s<i;s++)vs.push({x:He(n),y:t+.2,z:ke(e),vx:(Math.random()-.5)*1.6,vy:Math.random()*1.8,vz:(Math.random()-.5)*1.6,life:.9,col:new qe("#fff4b0")})}function qd(){return st.party?null:_i.find(n=>n.found&&!n.help&&Math.hypot(n.px-ce.px,n.py-ce.py)*It<.6&&Math.abs(n.y-ce.y)<.6)}function Fy(){st.party||st.partyPending||st.found<_i.length||(ln.done()?Fo("",["Everyone is found and the home is spotless!","Let's all go to the living room... it's party time!"],()=>{st.partyPending=!0,ko()}):Fo("",["Everyone is found!",`But the home is still a little messy: ${ln.left()} more to tidy.`,"The friends on the sofa can help if you ask them."]))}function Oy(n){Ss.found(),ce.act="happy",ce.actT=2,n.cheer=1.5,Fo(n.name,n.lines,()=>{n.found=!0,st.found++,Ss.poof(),Bo(n.px,n.py,n.y),[n.px,n.py,n.y]=n.seat,n.cheer=0,Bo(n.px,n.py,n.y),ko(),st.checkParty=!0})}var yn={group:new Et,balloons:[],flames:[],t:0},gr=new Ct,Qh=800;gr.setAttribute("position",new jt(new Float32Array(Qh*3),3));gr.setAttribute("color",new jt(new Float32Array(Qh*3),3));var Yd=new Ci(gr,new li({size:.045,vertexColors:!0,transparent:!0,depthWrite:!1}));Yd.frustumCulled=!1;xi.add(Yd);var mr=["#e85d75","#f4c95d","#6fb7e8","#9be08a","#c49be8","#f59c5b"];function By(){let n=yn.group;n.visible=!1,xi.add(n);let e=u=>new sn({color:u,roughness:.5}),t=He(168),i=ke(452),s=.45,o=(u,d,p,g)=>{let m=new Ie(new Pn(u,u,d,28),e(g));m.position.set(t,p+d/2,i),m.castShadow=!0,n.add(m)};o(.17,.1,s,"#f6e3c8"),o(.175,.02,s+.1,"#ffffff"),o(.12,.08,s+.12,"#f6c6cf"),o(.125,.015,s+.2,"#ffffff");for(let u=0;u<8;u++){let d=u/8*Math.PI*2,p=new Ie(new Ln(.018,8,6),e("#e0413a"));p.position.set(t+Math.cos(d)*.15,s+.115,i+Math.sin(d)*.15),n.add(p)}for(let u=0;u<5;u++){let d=u/5*Math.PI*2,p=t+Math.cos(d)*.07,g=i+Math.sin(d)*.07,m=new Ie(new Pn(.006,.006,.07,6),e(["#8fc1d4","#f2a0b5","#f4d03f"][u%3]));m.position.set(p,s+.25,g),n.add(m);let _=new Ie(new Ln(.012,8,6),new Tn({color:"#ffd27a"}));_.scale.y=1.6,_.position.set(p,s+.3,g),n.add(_),yn.flames.push(_)}let r=new On("#ffb050",0,3,1.4);r.position.set(t,s+.4,i),n.add(r),yn.candle=r,[[140,380],[170,470],[290,395],[280,470],[120,520],[330,380],[200,360],[250,520],[150,430]].forEach(([u,d],p)=>{let g=new Et;g.position.set(He(u),1.55+p%3*.18,ke(d)),n.add(g);let m=new Ie(new Ln(.13,18,14),new sn({color:mr[p%mr.length],roughness:.25}));m.scale.y=1.2,m.castShadow=!0,g.add(m);let _=new Ie(new Yn(.02,.03,6),m.material);_.position.y=-.16,_.rotation.x=Math.PI,g.add(_);let v=new Ie(new Pn(.002,.002,.7,3),e("#ffffff"));v.position.y=-.52,g.add(v),yn.balloons.push({b:g,base:g.position.y,ph:Math.random()*6})});let a=document.createElement("canvas");a.width=1024,a.height=160;let l=a.getContext("2d"),c=Ms.name?`Happy Birthday, ${Ms.name}!`:"Happy Birthday!";for(let u=0;u<15;u++)l.fillStyle=mr[u%mr.length],l.beginPath(),l.moveTo(u*1024/15,0),l.lineTo((u+1)*1024/15,0),l.lineTo((u+.5)*1024/15,70),l.fill();l.font="bold 64px Fredoka, sans-serif",l.textAlign="center",l.lineWidth=10,l.strokeStyle="#5a3a20",l.strokeText(c,512,136),l.fillStyle="#fff3d6",l.fillText(c,512,136);let h=new qn(a);h.colorSpace=zt;let f=new Ie(new Pt(2.6,.41),new Tn({map:h,transparent:!0,side:rn}));f.position.set(He(208),1.9,ke(347)),n.add(f)}By();function Zd(){st.party=!0,st.partyPending=!1,st.cut=!0,yn.t=0,yn.group.visible=!0,Oo("party"),ko(),St("tag").hidden=!0,Object.assign(ce,{px:168,py:402,y:0,air:!1,vy:0,dir:"right",hx:1}),Object.assign(Ue,{px:168,py:506,y:0,air:!1,vy:0,dir:"left",hx:-1,rest:!1,nap:!1}),ce.nap=!1,vn.length=0,lt.pendant.meshes.forEach(n=>n.visible=!1),lt.pendant.light.visible=!1,Ly(),setTimeout(()=>{St("endTitle").textContent=Ms.name?`Happy Birthday, ${Ms.name}!`:"Happy Birthday!",St("endMsg").textContent=Ms.message||"With love, from all of us.",St("end").classList.add("on"),st.cut=!1},11500)}function zy(n){if(!st.party)return;yn.t+=n;let e=Math.min(1,yn.t/2.5);Od.intensity=.95-e*.55,gi.intensity=2.6-e*2.1,yn.candle.intensity=e*2.2*(1+Math.sin(yn.t*23)*.08);for(let t of yn.flames)t.scale.set(1,1.6+Math.sin(yn.t*20+t.position.x*50)*.3,1);for(let t of yn.balloons)t.b.position.y=t.base+Math.sin(yn.t*1.3+t.ph)*.05,t.b.rotation.z=Math.sin(yn.t+t.ph)*.1;if(yn.t>1.5&&Math.random()<n*30)for(let t=0;t<4;t++)vs.push({x:He(130+Math.random()*220),y:2.2,z:ke(360+Math.random()*180),vx:(Math.random()-.5)*.3,vy:-.3,vz:(Math.random()-.5)*.3,life:6,col:new qe(mr[Math.floor(Math.random()*mr.length)]),flutter:Math.random()*6});for(let t of[ce,Ue])t.act="happy",t.actT=.2}function ky(n){let e=gr.attributes.position,t=gr.attributes.color;for(let s=vs.length-1;s>=0;s--){let o=vs[s];if(o.life-=n,o.life<=0||o.y<0){vs.splice(s,1);continue}o.flutter!==void 0?(o.vy=Math.max(o.vy-n*.5,-.45),o.vx+=Math.sin(o.life*4+o.flutter)*n*.6):(o.vy-=n*3,o.vx*=.96,o.vz*=.96),o.x+=o.vx*n,o.y+=o.vy*n,o.z+=o.vz*n}let i=Math.min(vs.length,Qh);for(let s=0;s<i;s++){let o=vs[s];e.setXYZ(s,o.x,o.y,o.z),t.setXYZ(s,o.col.r,o.col.g,o.col.b)}gr.setDrawRange(0,i),e.needsUpdate=!0,t.needsUpdate=!0}var Uo=St("tag");function Hy(n){_i.forEach((t,i)=>{t.t+=n;let s=st.party,o=t.found&&!s;t.p.frame(s?sc.cheer[0]:t.cheer>0||t.help?sc.happy[0]:o?sc.sit[0]:sc.idle[Math.floor(t.t*6)%8]),t.cheer>0&&(t.cheer-=n);let r=s?Math.abs(Math.sin(t.t*5+i*1.7))*.08:t.cheer>0?Math.abs(Math.sin(t.t*9))*.05:0;if(zd(t.p,t.px,t.py,t.y,t.y,n,{hop:r}),t.sparkle.visible=!t.found,!t.found){let a=t.sparkle.geometry.attributes.position;for(let l=0;l<24;l++){let c=l*2.4+t.t*.8,h=.18+l%5*.04;a.setXYZ(l,He(t.px)+Math.cos(c)*h,t.y+.05+(l*.13+t.t*.25)%1*.4,ke(t.py)+Math.sin(c)*h*.6)}a.needsUpdate=!0,t.sparkle.material.opacity=.5+Math.sin(t.t*3)*.3}});let e=Gt.on||st.cut?null:Kh();if(e)e={x:e.px,y:e.py,h:e.y+.42,text:"Talk"};else if(!Gt.on&&!st.party&&!st.cut){let t=qd();e=ln.hint(ce)||t&&{x:t.px,y:t.py,h:t.y+.42,text:t.cool>0?"Resting...":"Ask for help"}}if(e){Uo.textContent=e.text;let t=new O(He(e.x),e.h,ke(e.y)).project(pi);Uo.style.left=(t.x+1)/2*mi.clientWidth+"px",Uo.style.top=(1-t.y)/2*mi.clientHeight+"px",Uo.hidden=!1}else Uo.hidden=!0}var Gy=Ry.map((n,e)=>{let t=St("e"+e);return t.querySelector(".nm").textContent=n.name,{c:n,row:t,bar:t.querySelector("i"),st:t.querySelector(".st")}}),Dd="";function Vy(n){for(let t of Gy)t.bar.style.width=t.c.energy.toFixed(1)+"%",t.bar.style.background=t.c.energy<15?"#e06a4a":t.c.energy<40?"#e9b44a":"#7cc46a",t.row.classList.toggle("on",t.c===ce),t.st.textContent=t.c===ce?"you":t.c.rest?"zzz":"with you";lc>0&&(lc-=n,lc<=0&&(St("toast").hidden=!0));let e=ln.ch.tidied+":"+ln.ch.pushed+":"+st.found+":"+st.partyPending+":"+st.party;e!==Dd&&(Dd=e,ko()),st.checkParty&&!Gt.on&&(st.checkParty=!1,Fy())}var Nd=null;function Jd(){let n=zh(ce.px,ce.py);if(n&&n!==Nd){Nd=n;let e=St("room");e.textContent=Bh[n].name,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}st.partyPending&&n==="living"&&!Gt.on&&Zd()}var Ud=performance.now(),rc=0;function $d(n){let e=Math.min(.05,(n-Ud)/1e3);Ud=n,rc+=e,Xd(e),ln.update(e),Jd(),Py(e),Vy(e),Iy(e),zy(e),ky(e),Ld(ce,e),Ld(Ue,e),Hy(e),lt.motes[0].position.y=Math.sin(rc*.4)*.05,lt.motes[1].material.opacity=.6+Math.sin(rc*2.3)*.3;for(let i of lt.beams)i.material.opacity=st.party?.03:.13+Math.sin(rc*.7)*.03;let t=new O(He(ce.px),ce.y+.2,ke(ce.py)).project(pi);Wh.uniforms.r.value=Xh.uniforms.r.value=xh.clamp((t.y+1)/2,.1,.9),is.render(e),requestAnimationFrame($d)}Vd();ko();requestAnimationFrame($d);Fo("Today is a special day",[Ms.name?`Today is ${Ms.name}'s birthday!`:"Today is someone very special's birthday!","But all our little friends are hiding somewhere around the home...","Let's find every one of them, then throw the best party ever!","Tip: press Space (or Jump) to leap onto furniture. You can crawl under beds and sofas too.","Watch your energy! Eat at the food bowls in the kitchen, nap somewhere soft (E), or press Q to switch cats."]);window.game={get cat(){return ce},get pal(){return Ue},chores:ln,switchCat:Jh,callPartner:$h,toast:bs,cam:Ve,state:st,FRIENDS:_i,trail:vn,dlg:Gt,keys:an,setMode:Oo,groundAt:An,blocked:kn,free:Hh,nextLine:xr,action:Zh,startParty:Zd,jump:()=>{_r=!0},sim(n,e=[],{jump:t=!1}={}){let i=[...an];an.clear(),e.forEach(s=>an.add(s)),t&&(_r=!0);for(let s=0;s<Math.round(n*60);s++)Xd(1/60),ln.update(1/60),Jd();return an.clear(),i.forEach(s=>an.add(s)),{x:Math.round(ce.px),y:Math.round(ce.py),h:+ce.y.toFixed(2),air:ce.air,crouch:+ce.crouch.toFixed(2),room:zh(ce.px,ce.py)}},place(n,e,{y:t,mode:i="paper",yaw:s=0,dir:o="right",hx:r=1,palAt:a}={}){Object.assign(ce,{px:n,py:e,y:t??An(n,e,5),air:!1,vy:0,dir:o,hx:r,still:0}),vn.length=0;let l=a||[n-28,e+16];Object.assign(Ue,{px:l[0],py:l[1],y:l[2]??An(l[0],l[1],ce.y+.05),hx:r,dir:l[3]||o,air:!1}),Oo(i),Ve.yaw=Ve.yawT=s,Ve.snap=!0,Ve.fy=An(n,e,ce.y+.01);for(let c of lt.walls)c.h=1,c.hold=0}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
