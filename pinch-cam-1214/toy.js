(()=>{var Su=Object.defineProperty,bu=Object.defineProperties;var wu=Object.getOwnPropertyDescriptors;var sc=Object.getOwnPropertySymbols;var Tu=Object.prototype.hasOwnProperty,Au=Object.prototype.propertyIsEnumerable;var rc=(i,e,t)=>e in i?Su(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,yo=(i,e)=>{for(var t in e||(e={}))Tu.call(e,t)&&rc(i,t,e[t]);if(sc)for(var t of sc(e))Au.call(e,t)&&rc(i,t,e[t]);return i},ac=(i,e)=>bu(i,wu(e));var Pc=0,Jo=1,Lc=2;var qs=1,Dc=2,ms=3,Fn=0,Yt=1,On=2,Pi=0,gs=1,Ko=2,$o=3,jo=4,ma=5;var Li=100,Nc=101,Uc=102,Fc=103,ga=104,Oc=200,Ys=201,Bc=202,zc=203,Qo=204,el=205,kc=206,Vc=207,Gc=208,Hc=209,Wc=210,Xc=211,qc=212,Yc=213,Zc=214,kr=0,Vr=1,Gr=2,ts=3,Hr=4,Wr=5,Xr=6,qr=7,tl=0,Jc=1,Kc=2,yn=0,nl=1,il=2,sl=3,rl=4,al=5,Zs=6,ol=7;var ll=300,Di=301,xs=302,xa=303,_a=304,ns=1e3,Dn=1001,Yr=1002,Nt=1003,$c=1004;var Js=1005;var Ut=1006,va=1007;var En=1008;var dn=1009,cl=1010,hl=1011,_s=1012,ya=1013,Cn=1014,fn=1015,Rn=1016,Ma=1017,Sa=1018,Ni=1020,ul=35902,dl=35899,fl=1021,pl=1022,pn=1023,jn=1026,ii=1027,ml=1028,ba=1029,xi=1030,wa=1031;var Ta=1033,Ks=33776,$s=33777,js=33778,Qs=33779,Aa=35840,Ea=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37488,Na=37489,er=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,Ka=36492,$a=36494,ja=36495,Qa=36283,eo=36284,tr=36285,to=36286;var Ls=2300,Zr=2301,Or=2302,Go=2303,Ho=2400,Wo=2401,Xo=2402;var jc=3200;var no=0,Qc=1,In="",Ot="srgb",Ds="srgb-linear",Ns="linear",_t="srgb";var Br=7680;var eh=519,th=512,nh=513,ih=514,gl=515,sh=516,rh=517,xl=518,_l=519,ah=35044;var vl="300 es",_n=2e3,Us=2001;function Eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oh(){let i=is("canvas");return i.style.display="block",i}var oc={},ss=null;function yl(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function lh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=lh(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=lh(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ai(...i){let e=i.join(" ");e in oc||(oc[e]=!0,Ze(...i))}function ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hh={[kr]:kr,[Gr]:Xr,[Hr]:Hr,[ts]:Wr,[Vr]:Vr,[Xr]:Gr,[qr]:qr,[Wr]:ts},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,Jr=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Ru(i,e){return(i%e+e)%e}function So(i,e,t){return(1-t)*i+t*e}function uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,e){if(e.constructor===Float32Array)return i;let t=Ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pu(i,e){if(e.constructor===Float32Array)return i;let t=Ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Al=class Al{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Al.prototype.isVector2=!0;var qe=Al,zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],h=r[a+0],d=r[a+1],x=r[a+2],_=r[a+3];if(p!==_||l!==h||c!==d||f!==x){let m=l*h+c*d+f*x+p*_;m<0&&(h=-h,d=-d,x=-x,_=-_,m=-m);let u=1-o;if(m<.9995){let T=Math.acos(m),I=Math.sin(T);u=Math.sin(u*T)/I,o=Math.sin(o*T)/I,l=l*u+h*o,c=c*u+d*o,f=f*u+x*o,p=p*u+_*o}else{l=l*u+h*o,c=c*u+d*o,f=f*u+x*o,p=p*u+_*o;let T=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=T,c*=T,f*=T,p*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[a],h=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+f*p+l*d-c*h,e[t+1]=l*x+f*h+c*p-o*d,e[t+2]=c*x+f*d+o*h-l*p,e[t+3]=f*x-o*p-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),p=o(r/2),h=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*f*p+c*d*x,this._y=c*d*p-h*f*x,this._z=c*f*x+h*d*p,this._w=c*f*p-h*d*x;break;case"YXZ":this._x=h*f*p+c*d*x,this._y=c*d*p-h*f*x,this._z=c*f*x-h*d*p,this._w=c*f*p+h*d*x;break;case"ZXY":this._x=h*f*p-c*d*x,this._y=c*d*p+h*f*x,this._z=c*f*x+h*d*p,this._w=c*f*p-h*d*x;break;case"ZYX":this._x=h*f*p-c*d*x,this._y=c*d*p+h*f*x,this._z=c*f*x-h*d*p,this._w=c*f*p+h*d*x;break;case"YZX":this._x=h*f*p+c*d*x,this._y=c*d*p+h*f*x,this._z=c*f*x-h*d*p,this._w=c*f*p-h*d*x;break;case"XZY":this._x=h*f*p-c*d*x,this._y=c*d*p-h*f*x,this._z=c*f*x+h*d*p,this._w=c*f*p+h*d*x;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],h=n+o+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},El=class El{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*f,this.y=n+l*f+o*c-r*p,this.z=s+l*p+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bo.copy(this).projectOnVector(e),this.sub(bo)}reflect(e){return this.sub(bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};El.prototype.isVector3=!0;var D=El,bo=new D,lc=new zt,Cl=class Cl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],p=n[7],h=n[2],d=n[5],x=n[8],_=s[0],m=s[3],u=s[6],T=s[1],I=s[4],w=s[7],b=s[2],E=s[5],g=s[8];return r[0]=a*_+o*T+l*b,r[3]=a*m+o*I+l*E,r[6]=a*u+o*w+l*g,r[1]=c*_+f*T+p*b,r[4]=c*m+f*I+p*E,r[7]=c*u+f*w+p*g,r[2]=h*_+d*T+x*b,r[5]=h*m+d*I+x*E,r[8]=h*u+d*w+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*a-o*c,h=o*l-f*r,d=c*r-a*l,x=t*p+n*h+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(s*c-f*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cl.prototype.isMatrix3=!0;var Ke=Cl,wo=new Ke,cc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var ht=Lu();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=is("canvas")),ki.width=e.width,ki.height=e.height;let s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Du=0,rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Nu=0,Ao=new D,an=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Ut,a=En,o=pn,l=dn,c=i.DEFAULT_ANISOTROPY,f=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=nr(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=ll;an.DEFAULT_ANISOTROPY=1;var Rl=class Rl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],p=l[8],h=l[1],d=l[5],x=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,w=(d+1)/2,b=(u+1)/2,E=(f+h)/4,g=(p+_)/4,v=(x+m)/4;return I>w&&I>b?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=E/n,r=g/n):w>b?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=v/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-x)*(m-x)+(p-_)*(p-_)+(h-f)*(h-f));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(p-_)/T,this.z=(h-f)/T,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rl.prototype.isVector4=!0;var it=Rl,$r=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends $r{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pa=class pa{constructor(e,t,n,s,r,a,o,l,c,f,p,h,d,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,p,h,d,x,_,m)}set(e,t,n,s,r,a,o,l,c,f,p,h,d,x,_,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=h,u[3]=d,u[7]=x,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=a*f,d=a*p,x=o*f,_=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=d+x*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,d=l*p,x=c*f,_=c*p;t[0]=h+_*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=d*o-x,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,d=l*p,x=c*f,_=c*p;t[0]=h-_*o,t[4]=-a*p,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*f,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,d=a*p,x=o*f,_=o*p;t[0]=l*f,t[4]=x*c-d,t[8]=h*c+_,t[1]=l*p,t[5]=_*c+h,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*f,t[4]=_-h*p,t[8]=x*p+d,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=d*p+x,t[10]=h-_*p}else if(e.order==="XZY"){let h=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=h*p+_,t[5]=a*f,t[9]=d*p-x,t[2]=x*p-d,t[6]=o*f,t[10]=_*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uu,e,Fu)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(n,cn)),ai.normalize(),xr.crossVectors(cn,ai),s[0]=ai.x,s[4]=xr.x,s[8]=cn.x,s[1]=ai.y,s[5]=xr.y,s[9]=cn.y,s[2]=ai.z,s[6]=xr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],p=n[5],h=n[9],d=n[13],x=n[2],_=n[6],m=n[10],u=n[14],T=n[3],I=n[7],w=n[11],b=n[15],E=s[0],g=s[4],v=s[8],N=s[12],P=s[1],O=s[5],B=s[9],W=s[13],R=s[2],Z=s[6],ee=s[10],K=s[14],ce=s[3],V=s[7],te=s[11],oe=s[15];return r[0]=a*E+o*P+l*R+c*ce,r[4]=a*g+o*O+l*Z+c*V,r[8]=a*v+o*B+l*ee+c*te,r[12]=a*N+o*W+l*K+c*oe,r[1]=f*E+p*P+h*R+d*ce,r[5]=f*g+p*O+h*Z+d*V,r[9]=f*v+p*B+h*ee+d*te,r[13]=f*N+p*W+h*K+d*oe,r[2]=x*E+_*P+m*R+u*ce,r[6]=x*g+_*O+m*Z+u*V,r[10]=x*v+_*B+m*ee+u*te,r[14]=x*N+_*W+m*K+u*oe,r[3]=T*E+I*P+w*R+b*ce,r[7]=T*g+I*O+w*Z+b*V,r[11]=T*v+I*B+w*ee+b*te,r[15]=T*N+I*W+w*K+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],h=e[10],d=e[14],x=e[3],_=e[7],m=e[11],u=e[15],T=l*d-c*h,I=o*d-c*p,w=o*h-l*p,b=a*d-c*f,E=a*h-l*f,g=a*p-o*f;return t*(_*T-m*I+u*w)-n*(x*T-m*b+u*E)+s*(x*I-_*b+u*g)-r*(x*w-_*E+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],h=e[10],d=e[11],x=e[12],_=e[13],m=e[14],u=e[15],T=t*o-n*a,I=t*l-s*a,w=t*c-r*a,b=n*l-s*o,E=n*c-r*o,g=s*c-r*l,v=f*_-p*x,N=f*m-h*x,P=f*u-d*x,O=p*m-h*_,B=p*u-d*_,W=h*u-d*m,R=T*W-I*B+w*O+b*P-E*N+g*v;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/R;return e[0]=(o*W-l*B+c*O)*Z,e[1]=(s*B-n*W-r*O)*Z,e[2]=(_*g-m*E+u*b)*Z,e[3]=(h*E-p*g-d*b)*Z,e[4]=(l*P-a*W-c*N)*Z,e[5]=(t*W-s*P+r*N)*Z,e[6]=(m*w-x*g-u*I)*Z,e[7]=(f*g-h*w+d*I)*Z,e[8]=(a*B-o*P+c*v)*Z,e[9]=(n*P-t*B-r*v)*Z,e[10]=(x*E-_*w+u*T)*Z,e[11]=(p*w-f*E-d*T)*Z,e[12]=(o*N-a*O-l*v)*Z,e[13]=(t*O-n*N+s*v)*Z,e[14]=(_*I-x*b-m*T)*Z,e[15]=(f*b-p*I+h*T)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,p=o+o,h=r*c,d=r*f,x=r*p,_=a*f,m=a*p,u=o*p,T=l*c,I=l*f,w=l*p,b=n.x,E=n.y,g=n.z;return s[0]=(1-(_+u))*b,s[1]=(d+w)*b,s[2]=(x-I)*b,s[3]=0,s[4]=(d-w)*E,s[5]=(1-(h+u))*E,s[6]=(m+T)*E,s[7]=0,s[8]=(x+I)*g,s[9]=(m-T)*g,s[10]=(1-(h+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let c=1/a,f=1/o,p=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=f,bn.elements[5]*=f,bn.elements[6]*=f,bn.elements[8]*=p,bn.elements[9]*=p,bn.elements[10]*=p,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,f=2*r/(t-e),p=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===_n)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,f=2/(t-e),p=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===_n)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pa.prototype.isMatrix4=!0;var ft=pa,Vi=new D,bn=new ft,Uu=new D(0,0,0),Fu=new D(1,1,1),ai=new D,xr=new D,cn=new D,uc=new ft,dc=new zt,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var as=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ou=0,fc=new D,Gi=new zt,Xn=new ft,_r=new D,Cs=new D,Bu=new D,zu=new zt,pc=new D(1,0,0),mc=new D(0,1,0),gc=new D(0,0,1),xc={type:"added"},ku={type:"removed"},Hi={type:"childadded",child:null},Eo={type:"childremoved",child:null},vn=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Qn,n=new zt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ke}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Cs,_r,this.up):Xn.lookAt(_r,Cs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ku),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>ac(yo({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>yo({},o)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),p=a(e.shapes),h=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new D(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=f.position.distanceTo(p.position),d=.02,x=.005;c.inputState.pinching&&h>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Ru(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Co(a,r,e+1/3),this.g=Co(a,r,e),this.b=Co(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ht.workingToColorSpace($t.copy(this),e),Math.round(ut($t.r*255,0,255))*65536+Math.round(ut($t.g*255,0,255))*256+Math.round(ut($t.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ot){ht.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(vr);let n=So(oi.h,vr.h,t),s=So(oi.s,vr.s,t),r=So(oi.l,vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new et;et.NAMES=dh;var Ei=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new D,qn=new D,Ro=new D,Yn=new D,Wi=new D,Xi=new D,_c=new D,Io=new D,Po=new D,Lo=new D,Do=new it,No=new it,Uo=new it,ui=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),qn.subVectors(n,t),Ro.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(qn),l=wn.dot(Ro),c=qn.dot(qn),f=qn.dot(Ro),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,d=(c*l-o*f)*h,x=(a*f-o*l)*h;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Do.setScalar(0),No.setScalar(0),Uo.setScalar(0),Do.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),Uo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Do,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),qn.subVectors(e,t),wn.cross(qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),wn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Io.subVectors(e,n);let l=Wi.dot(Io),c=Xi.dot(Io);if(l<=0&&c<=0)return t.copy(n);Po.subVectors(e,s);let f=Wi.dot(Po),p=Xi.dot(Po);if(f>=0&&p<=f)return t.copy(s);let h=l*p-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(n).addScaledVector(Wi,a);Lo.subVectors(e,r);let d=Wi.dot(Lo),x=Xi.dot(Lo);if(x>=0&&d<=x)return t.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Xi,o);let m=f*x-d*p;if(m<=0&&p-f>=0&&d-x>=0)return _c.subVectors(r,s),o=(p-f)/(p-f+(d-x)),t.copy(s).addScaledVector(_c,o);let u=1/(m+_+h);return a=_*u,o=h*u,t.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),Mr.subVectors(this.max,Rs),qi.subVectors(e.a,Rs),Yi.subVectors(e.b,Rs),Zi.subVectors(e.c,Rs),li.subVectors(Yi,qi),ci.subVectors(Zi,Yi),Si.subVectors(qi,Zi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Si.z,Si.y,li.z,0,-li.x,ci.z,0,-ci.x,Si.z,0,-Si.x,-li.y,li.x,0,-ci.y,ci.x,0,-Si.y,Si.x,0];return!Fo(t,qi,Yi,Zi,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,qi,Yi,Zi,Mr))?!1:(Sr.crossVectors(li,ci),t=[Sr.x,Sr.y,Sr.z],Fo(t,qi,Yi,Zi,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new D,new D,new D,new D,new D,new D,new D,new D],Tn=new D,yr=new di,qi=new D,Yi=new D,Zi=new D,li=new D,ci=new D,Si=new D,Rs=new D,Mr=new D,Sr=new D,bi=new D;function Fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);let o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),f=n.dot(bi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Dt=new D,br=new qe,Gu=0,Bt=class extends Nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?Ml(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.array)}};var ei=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Os=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hu=new di,Is=new D,Oo=new D,ls=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Oo)),this.expandByPoint(Is.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wu=0,xn=new ft,Bo=new vn,Ji=new D,hn=new di,Ps=new di,Wt=new D,Qt=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)?Os:ei)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(hn.min,Ps.min),hn.expandByPoint(Wt),Wt.addVectors(hn.max,Ps.max),hn.expandByPoint(Wt)):(hn.expandByPoint(Ps.min),hn.expandByPoint(Ps.max))}hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Wt.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),Wt.add(Ji)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new D,l[N]=new D;let f=new D,p=new D,h=new D,d=new qe,x=new qe,_=new qe,m=new D,u=new D;function T(N,P,O){c[N]=c[P]=c[O]=1,f.fromBufferAttribute(n,N),p.fromBufferAttribute(n,P),h.fromBufferAttribute(n,O),d.fromBufferAttribute(r,N),x.fromBufferAttribute(r,P),_.fromBufferAttribute(r,O),p.sub(f),h.sub(f),x.sub(d),_.sub(d);let B=1/(x.x*_.y-_.x*x.y);isFinite(B)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(h,-x.y).multiplyScalar(B),u.copy(h).multiplyScalar(x.x).addScaledVector(p,-_.x).multiplyScalar(B),o[N].add(m),o[P].add(m),o[O].add(m),l[N].add(u),l[P].add(u),l[O].add(u))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let N=0,P=I.length;N<P;++N){let O=I[N],B=O.start,W=O.count;for(let R=B,Z=B+W;R<Z;R+=3)T(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let w=new D,b=new D,E=new D,g=new D;function v(N){E.fromBufferAttribute(s,N),g.copy(E);let P=o[N];w.copy(P),w.sub(E.multiplyScalar(E.dot(P))).normalize(),b.crossVectors(g,P);let B=b.dot(l[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,B)}for(let N=0,P=n.count;N<P;++N)c[N]&&v(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,f=new D,p=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let x=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,p=o.normalized,h=new c.constructor(l.length*f),d=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*f;for(let u=0;u<f;u++)h[x++]=c[d++]}return new Bt(h,f,p)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,p=c.length;f<p;f++){let h=c[f],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,h=c.length;p<h;p++){let d=c[p];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],p=r[c];for(let h=0,d=p.length;h<d;h++)f.push(p[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zo=new D,Xu=new D,qu=new Ke,An=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zo.subVectors(n,t).cross(Xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qu.getNormalMatrix(e),s=this.coplanarPoint(zo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yu=0,fi=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=gs,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=el,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new An().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jn=new D,ko=new D,wr=new D,Tr=new D,Bs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Tr.dot(this.direction),l=-Tr.dot(wr),c=Tr.lengthSq(),f=Math.abs(1-a*a),p,h,d,x;if(f>0)if(p=a*l-o,h=a*o-l,x=r*f,p>=0)if(h>=-x)if(h<=x){let _=1/f;p*=_,h*=_,d=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h<=-x?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c):h<=x?(p=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ko).addScaledVector(wr,h),d}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=e.x-a.x,h=e.y-a.y,d=e.z-a.z,x=t.x-a.x,_=t.y-a.y,m=t.z-a.z,u=n.x-a.x,T=n.y-a.y,I=n.z-a.z,w=Math.abs(l),b=Math.abs(c),E=Math.abs(f),g,v,N,P,O,B,W,R,Z,ee,K,ce;if(w>=b&&w>=E?(N=l,B=p,Z=x,ce=u,l>=0?(g=c,v=f,P=h,O=d,W=_,R=m,ee=T,K=I):(g=f,v=c,P=d,O=h,W=m,R=_,ee=I,K=T)):b>=E?(N=c,B=h,Z=_,ce=T,c>=0?(g=f,v=l,P=d,O=p,W=m,R=x,ee=I,K=u):(g=l,v=f,P=p,O=d,W=x,R=m,ee=u,K=I)):(N=f,B=d,Z=m,ce=I,f>=0?(g=l,v=c,P=p,O=h,W=x,R=_,ee=u,K=T):(g=c,v=l,P=h,O=p,W=_,R=x,ee=T,K=u)),N===0)return null;let V=g/N,te=v/N,oe=1/N,xe=P-V*B,ke=O-te*B,ie=W-V*Z,be=R-te*Z,Ie=ee-V*ce,J=K-te*ce,re=Ie*be-J*ie,de=xe*J-ke*Ie,Te=ie*ke-be*xe;if(s){if(re<0||de<0||Te<0)return null}else if((re<0||de<0||Te<0)&&(re>0||de>0||Te>0))return null;let me=re+de+Te;if(me===0)return null;let ze=oe*(re*B+de*Z+Te*ce);return(me>0?ze<0:ze>0)?null:this.at(ze/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vc=new ft,wi=new Bs,Ar=new ls,yc=new D,Er=new D,Cr=new D,Rr=new D,Vo=new D,Ir=new D,Mc=new D,Pr=new D,Pt=class extends vn{constructor(e=new Qt,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],p=r[l];f!==0&&(Vo.fromBufferAttribute(p,e),a?Ir.addScaledVector(Vo,f):Ir.addScaledVector(Vo.sub(t),f))}t.add(Ir)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Ar.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Ar,yc)===null||wi.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(vc.copy(r).invert(),wi.copy(e.ray).applyMatrix4(vc),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let m=h[x],u=a[m.materialIndex],T=Math.max(m.start,d.start),I=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=T,b=I;w<b;w+=3){let E=o.getX(w),g=o.getX(w+1),v=o.getX(w+2);s=Lr(this,u,e,n,c,f,p,E,g,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=x,u=_;m<u;m+=3){let T=o.getX(m),I=o.getX(m+1),w=o.getX(m+2);s=Lr(this,a,e,n,c,f,p,T,I,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let m=h[x],u=a[m.materialIndex],T=Math.max(m.start,d.start),I=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=T,b=I;w<b;w+=3){let E=w,g=w+1,v=w+2;s=Lr(this,u,e,n,c,f,p,E,g,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=x,u=_;m<u;m+=3){let T=m,I=m+1,w=m+2;s=Lr(this,a,e,n,c,f,p,T,I,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Zu(i,e,t,n,s,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Fn,o),l===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pr);return c<t.near||c>t.far?null:{distance:c,point:Pr.clone(),object:i}}function Lr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Er),i.getVertexPosition(l,Cr),i.getVertexPosition(c,Rr);let f=Zu(i,e,t,n,Er,Cr,Rr,Mc);if(f){let p=new D;ui.getBarycoord(Mc,Er,Cr,Rr,p),s&&(f.uv=ui.getInterpolatedAttribute(s,o,l,c,p,new qe)),r&&(f.uv1=ui.getInterpolatedAttribute(r,o,l,c,p,new qe)),a&&(f.normal=ui.getInterpolatedAttribute(a,o,l,c,p,new D),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};ui.getNormal(Er,Cr,Rr,h.normal),f.face=h,f.barycoord=p}return f}var cs=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nt,f=Nt,p,h){super(null,a,o,l,c,f,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=new ls,Ju=new qe(.5,.5),Dr=new D,Ci=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],p=r[5],h=r[6],d=r[7],x=r[8],_=r[9],m=r[10],u=r[11],T=r[12],I=r[13],w=r[14],b=r[15];if(s[0].setComponents(c-a,d-f,u-x,b-T).normalize(),s[1].setComponents(c+a,d+f,u+x,b+T).normalize(),s[2].setComponents(c+o,d+p,u+_,b+I).normalize(),s[3].setComponents(c-o,d-p,u-_,b-I).normalize(),n)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,d-h,u-m,b-w).normalize();else if(s[4].setComponents(c-l,d-h,u-m,b-w).normalize(),t===_n)s[5].setComponents(c+l,d+h,u+m,b+w).normalize();else if(t===Us)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=Ju.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sc=new ft,Qr=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Sc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zs=class extends an{constructor(e=[],t=Di,n,s,r,a,o,l,c,f){super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ni=class extends an{constructor(e,t,n=Cn,s,r,a,o=Nt,l=Nt,c,f=jn,p=1){if(f!==jn&&f!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ks=class extends ni{constructor(e,t=Cn,n=Di,s,r,a=Nt,o=Nt,l,c=jn){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vs=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hs=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],p=[],h=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(p,2));function x(_,m,u,T,I,w,b,E,g,v,N){let P=w/g,O=b/v,B=w/2,W=b/2,R=E/2,Z=g+1,ee=v+1,K=0,ce=0,V=new D;for(let te=0;te<ee;te++){let oe=te*O-W;for(let xe=0;xe<Z;xe++){let ke=xe*P-B;V[_]=ke*T,V[m]=oe*I,V[u]=R,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[u]=E>0?1:-1,f.push(V.x,V.y,V.z),p.push(xe/g),p.push(1-te/v),K+=1}}for(let te=0;te<v;te++)for(let oe=0;oe<g;oe++){let xe=h+oe+Z*te,ke=h+oe+Z*(te+1),ie=h+(oe+1)+Z*(te+1),be=h+(oe+1)+Z*te;l.push(xe,ke,be),l.push(ke,ie,be),ce+=6}o.addGroup(d,ce,N),d+=ce,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Un=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,p=e/o,h=t/l,d=[],x=[],_=[],m=[];for(let u=0;u<f;u++){let T=u*h-a;for(let I=0;I<c;I++){let w=I*p-r;x.push(w,-T,0),_.push(0,0,1),m.push(I/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<o;T++){let I=T+c*u,w=T+c*(u+1),b=T+1+c*(u+1),E=T+1+c*u;d.push(I,w,E),d.push(w,b,E)}this.setIndex(d),this.setAttribute("position",new Et(x,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gs=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],p=new D,h=new D,d=[],x=[],_=[],m=[];for(let u=0;u<=n;u++){let T=[],I=u/n,w=a+I*o,b=e*Math.cos(w),E=Math.sqrt(e*e-b*b),g=0;u===0&&a===0?g=.5/t:u===n&&l===Math.PI&&(g=-.5/t);for(let v=0;v<=t;v++){let N=v/t,P=s+N*r;p.x=-E*Math.cos(P),p.y=b,p.z=E*Math.sin(P),x.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),m.push(N+g,1-I),T.push(c++)}f.push(T)}for(let u=0;u<n;u++)for(let T=0;T<t;T++){let I=f[u][T+1],w=f[u][T],b=f[u+1][T],E=f[u+1][T+1];(u!==0||a>0)&&d.push(I,w,E),(u!==n-1||l<Math.PI)&&d.push(w,b,E)}this.setIndex(d),this.setAttribute("position",new Et(x,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bc(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ku(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var fh={clone:Ui,merge:en},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ea=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},us=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ri=class extends us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ta=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Nr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ia=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:r=e,o=2*t-n;break;case Xo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wo:a=e,l=2*n-t;break;case Xo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),_=x*x,m=_*x,u=-h*m+2*h*_-h*x,T=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*x+1,I=(-1-d)*m+(1.5+d)*_+.5*x,w=d*m-d*_;for(let b=0;b!==o;++b)r[b]=u*a[f+b]+T*a[c+b]+I*a[l+b]+w*a[p+b];return r}},sa=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),p=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*f;return r}},ra=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},aa=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let x=(n-t)/(s-t),_=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*x;return r}let h=o*2,d=e-1;for(let x=0;x!==o;++x){let _=a[c+x],m=a[l+x],u=d*h+x*2,T=p[u],I=p[u+1],w=e*h+x*2,b=f[w],E=f[w+1],g=ed(n,t,T,b,s);r[x]=ph(g,_,I,E,m)}return r}};function ph(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ed(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ph(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qu(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Nr(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new aa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Or:t=this.InterpolantFactoryMethodSmooth;break;case Go:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Or;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Nr(this.settings)&&(wc(this.settings.inTangents,e),wc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Nr(this.settings)&&(Tc(this.settings.inTangents,e),Tc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,h=p-n,d=p+n;for(let x=0;x!==n;++x){let _=t[p+x];if(_!==t[h+x]||_!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Zr;var mi=class extends un{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ls;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="color";var la=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="number";var ca=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)zt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hs=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends un{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ls;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="vector";var zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ac(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ac(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ac(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var ua=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,h=c.length;p<h;p+=2){let d=c[p],x=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mh=new ua,ds=class{constructor(e){this.manager=e!==void 0?e:mh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=new WeakMap,da=class extends ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=$i.get(a);p===void 0&&(p=[],$i.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=is("img");function l(){f(),t&&t(this);let p=$i.get(this)||[];for(let h=0;h<p.length;h++){let d=p[h];d.onLoad&&d.onLoad(this)}$i.delete(this),r.manager.itemEnd(e)}function c(p){f(),s&&s(p),zr.remove(`image:${e}`);let h=$i.get(this)||[];for(let d=0;d<h.length;d++){let x=h[d];x.onError&&x.onError(p)}$i.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ws=class extends ds{constructor(e){super(e)}load(e,t,n,s){let r=new an,a=new da(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ur=new D,Fr=new zt,Ln=new D,Xs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ur,Fr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ur,Fr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hi=new D,Ec=new qe,Cc=new qe,rn=class extends Xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ec,Cc),t.subVectors(Cc,Ec)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ii=class extends Xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ji=-90,Qi=1,fs=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(ji,Qi,e,t);s.layers=this.layers,this.add(s);let r=new rn(ji,Qi,e,t);r.layers=this.layers,this.add(r);let a=new rn(ji,Qi,e,t);a.layers=this.layers,this.add(a);let o=new rn(ji,Qi,e,t);o.layers=this.layers,this.add(o);let l=new rn(ji,Qi,e,t);l.layers=this.layers,this.add(l);let c=new rn(ji,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,h,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},fa=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bl="\\[\\]\\.:\\/",td=new RegExp("["+bl+"]","g"),wl="[^"+bl+"]",nd="[^"+bl.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",wl),sd=/(WCOD+)?/.source.replace("WCOD",nd),rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),od=new RegExp("^"+id+sd+rd+ad+"$"),ld=["material","materials","bones","map"],qo=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(td,"")}static parseTrackName(e){let t=od.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=qo;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mg=new Float32Array(1);var Rc=new ft,ps=class{constructor(e,t,n=0,s=1/0){this.ray=new Bs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new as,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rc),this}intersectObject(e,t=!0,n=[]){return Yo(e,this,n,t),n.sort(Ic),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yo(e[s],this,n,t);return n.sort(Ic),n}};function Ic(i,e){return i.distance-e.distance}function Yo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yo(r[a],e,t,!0)}}var Il=class Il{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Il.prototype.isMatrix2=!0;var Zo=Il;function Tl(i,e,t,n){let s=cd(n);switch(t){case fl:return i*e;case ml:return i*e/s.components*s.byteLength;case ba:return i*e/s.components*s.byteLength;case xi:return i*e*2/s.components*s.byteLength;case wa:return i*e*2/s.components*s.byteLength;case pl:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case Ks:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case er:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case $a:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qa:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tr:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cd(i){switch(i){case dn:case cl:return{byteLength:1,components:1};case _s:case hl:case Rn:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case Cn:case ya:case fn:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Oh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ud(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let f=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,f);else{p.sort((d,x)=>d.start-x.start);let h=0;for(let d=1;d<p.length;d++){let x=p[h],_=p[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++h,p[h]=_)}p.length=h+1;for(let d=0,x=p.length;d<x;d++){let _=p[d];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ud=`#define PI 3.141592653589793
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
} // validated`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,hf=`uniform sampler2D dfgLUT;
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
}`,uf=`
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$f=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform float backgroundBlurriness;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define TOON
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
}`,zp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:xd,aomap_fragment:_d,aomap_pars_fragment:vd,batching_pars_vertex:yd,batching_vertex:Md,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:wd,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Id,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:Nd,common:Ud,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Od,displacementmap_vertex:Bd,emissivemap_fragment:zd,emissivemap_pars_fragment:kd,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Hd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:sf,envmap_vertex:Yd,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:Kd,fog_pars_fragment:$d,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:ef,lights_lambert_pars_fragment:tf,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:df,lights_fragment_end:ff,lightprobes_pars_fragment:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:_f,map_fragment:vf,map_pars_fragment:yf,map_particle_fragment:Mf,map_particle_pars_fragment:Sf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:wf,morphinstance_vertex:Tf,morphcolor_vertex:Af,morphnormal_vertex:Ef,morphtarget_pars_vertex:Cf,morphtarget_vertex:Rf,normal_fragment_begin:If,normal_fragment_maps:Pf,normal_pars_fragment:Lf,normal_pars_vertex:Df,normal_vertex:Nf,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Bf,iridescence_pars_fragment:zf,opaque_fragment:kf,packing:Vf,premultiplied_alpha_fragment:Gf,project_vertex:Hf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Jf,shadowmap_vertex:Kf,shadowmask_pars_fragment:$f,skinbase_vertex:jf,skinning_pars_vertex:Qf,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:xp,depth_vert:_p,depth_frag:vp,distance_vert:yp,distance_frag:Mp,equirect_vert:Sp,equirect_frag:bp,linedashed_vert:wp,linedashed_frag:Tp,meshbasic_vert:Ap,meshbasic_frag:Ep,meshlambert_vert:Cp,meshlambert_frag:Rp,meshmatcap_vert:Ip,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Np,meshphong_frag:Up,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:kp,points_frag:Vp,shadow_vert:Gp,shadow_frag:Hp,sprite_vert:Wp,sprite_frag:Xp},we={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},zn={basic:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:en([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:en([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:en([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:en([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:en([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:en([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:en([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:en([we.lights,we.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};zn.physical={uniforms:en([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var io={r:0,b:0,g:0},qp=new ft,Bh=new Ke;Bh.set(-1,0,0,0,1,0,0,0,1);function Yp(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,l,c,f=null,p=0,h=null;function d(T){let I=T.isScene===!0?T.background:null;if(I&&I.isTexture){let w=T.backgroundBlurriness>0;I=e.get(I,w)}return I}function x(T){let I=!1,w=d(T);w===null?m(a,o):w&&w.isColor&&(m(w,1),I=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,I){let w=d(I);w&&w.isCubeTexture?(c===void 0&&(c=new Pt(new hs(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ui(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(I.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bh),c.material.toneMapped=ht.getTransfer(w.colorSpace)!==_t,(f!==w||p!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,p=w.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Pt(new Un(2,2),new on({name:"BackgroundMaterial",uniforms:Ui(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=ht.getTransfer(w.colorSpace)!==_t,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||p!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,p=w.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function m(T,I){T.getRGB(io,Sl(i)),t.buffers.color.setClear(io.r,io.g,io.b,I,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,I=1){a.set(T),o=I,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,m(a,o)},render:x,addToRenderList:_,dispose:u}}function Zp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,B,W,R,Z){let ee=!1,K=p(O,R,W,B);r!==K&&(r=K,c(r.object)),ee=d(O,R,W,Z),ee&&x(O,R,W,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,w(O,B,W,R),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function f(O){return i.deleteVertexArray(O)}function p(O,B,W,R){let Z=R.wireframe===!0,ee=n[B.id];ee===void 0&&(ee={},n[B.id]=ee);let K=O.isInstancedMesh===!0?O.id:0,ce=ee[K];ce===void 0&&(ce={},ee[K]=ce);let V=ce[W.id];V===void 0&&(V={},ce[W.id]=V);let te=V[Z];return te===void 0&&(te=h(l()),V[Z]=te),te}function h(O){let B=[],W=[],R=[];for(let Z=0;Z<t;Z++)B[Z]=0,W[Z]=0,R[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:R,object:O,attributes:{},index:null}}function d(O,B,W,R){let Z=r.attributes,ee=B.attributes,K=0,ce=W.getAttributes();for(let V in ce)if(ce[V].location>=0){let oe=Z[V],xe=ee[V];if(xe===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor)),oe===void 0||oe.attribute!==xe||xe&&oe.data!==xe.data)return!0;K++}return r.attributesNum!==K||r.index!==R}function x(O,B,W,R){let Z={},ee=B.attributes,K=0,ce=W.getAttributes();for(let V in ce)if(ce[V].location>=0){let oe=ee[V];oe===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor));let xe={};xe.attribute=oe,oe&&oe.data&&(xe.data=oe.data),Z[V]=xe,K++}r.attributes=Z,r.attributesNum=K,r.index=R}function _(){let O=r.newAttributes;for(let B=0,W=O.length;B<W;B++)O[B]=0}function m(O){u(O,0)}function u(O,B){let W=r.newAttributes,R=r.enabledAttributes,Z=r.attributeDivisors;W[O]=1,R[O]===0&&(i.enableVertexAttribArray(O),R[O]=1),Z[O]!==B&&(i.vertexAttribDivisor(O,B),Z[O]=B)}function T(){let O=r.newAttributes,B=r.enabledAttributes;for(let W=0,R=B.length;W<R;W++)B[W]!==O[W]&&(i.disableVertexAttribArray(W),B[W]=0)}function I(O,B,W,R,Z,ee,K){K===!0?i.vertexAttribIPointer(O,B,W,Z,ee):i.vertexAttribPointer(O,B,W,R,Z,ee)}function w(O,B,W,R){_();let Z=R.attributes,ee=W.getAttributes(),K=B.defaultAttributeValues;for(let ce in ee){let V=ee[ce];if(V.location>=0){let te=Z[ce];if(te===void 0&&(ce==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),ce==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){let oe=te.normalized,xe=te.itemSize,ke=e.get(te);if(ke===void 0)continue;let ie=ke.buffer,be=ke.type,Ie=ke.bytesPerElement,J=be===i.INT||be===i.UNSIGNED_INT||te.gpuType===ya;if(te.isInterleavedBufferAttribute){let re=te.data,de=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Te=te.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let me=0;me<V.locationSize;me++)u(V.location+me,re.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let me=0;me<V.locationSize;me++)m(V.location+me);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let me=0;me<V.locationSize;me++)I(V.location+me,xe/V.locationSize,be,oe,de*Ie,(Te+xe/V.locationSize*me)*Ie,J)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)u(V.location+re,te.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<V.locationSize;re++)m(V.location+re);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let re=0;re<V.locationSize;re++)I(V.location+re,xe/V.locationSize,be,oe,xe*Ie,xe/V.locationSize*re*Ie,J)}}else if(K!==void 0){let oe=K[ce];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}T()}function b(){N();for(let O in n){let B=n[O];for(let W in B){let R=B[W];for(let Z in R){let ee=R[Z];for(let K in ee)f(ee[K].object),delete ee[K];delete R[Z]}}delete n[O]}}function E(O){if(n[O.id]===void 0)return;let B=n[O.id];for(let W in B){let R=B[W];for(let Z in R){let ee=R[Z];for(let K in ee)f(ee[K].object),delete ee[K];delete R[Z]}}delete n[O.id]}function g(O){for(let B in n){let W=n[B];for(let R in W){let Z=W[R];if(Z[O.id]===void 0)continue;let ee=Z[O.id];for(let K in ee)f(ee[K].object),delete ee[K];delete Z[O.id]}}}function v(O){for(let B in n){let W=n[B],R=O.isInstancedMesh===!0?O.id:0,Z=W[R];if(Z!==void 0){for(let ee in Z){let K=Z[ee];for(let ce in K)f(K[ce].object),delete K[ce];delete Z[ee]}delete W[R],Object.keys(W).length===0&&delete n[B]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Jp(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==pn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let v=g===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==dn&&g!==fn&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Ze("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:I,maxFragmentUniforms:w,maxSamples:b,samples:E}}function $p(i){let e=this,t=null,n=0,s=!1,r=!1,a=new An,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||n!==0||s;return s=h,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=f(p,h,0)},this.setState=function(p,h,d){let x=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?f(null):c();else{let T=r?0:n,I=T*4,w=u.clippingState||null;l.value=w,w=f(x,h,I,d);for(let b=0;b!==I;++b)w[b]=t[b];u.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,h,d,x){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let u=d+_*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let I=0,w=d;I!==_;++I,w+=4)a.copy(p[I]).applyMatrix4(T,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var rr=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Pi});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Ut),new fs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},gh=256,jp=3,Qp=20,zh=256,kh=16,em=3,tm=new D,nm=new et,ys=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fs(1,10,null),this._boxMesh=new Pt(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=tm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(nm));let m=new fs(n,s,f);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=x,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gh,uh(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===xs?this._setSize(e.image.length===0?gh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xh(e,!1,!1),n=Math.log2(e)-jp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Di||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=im(),this._integrationMaterial=sm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-em)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xh(i,e,t){return new rr(i,{minFilter:En,generateMipmaps:e,type:Rn,colorSpace:Ds,depthBuffer:t})}function ar(i,e,t){return new on({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Yt,blending:Pi,depthTest:!1,depthWrite:!1})}function im(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zh}u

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
	`)}function sm(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kh}},`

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
	`)}function rm(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qp}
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
	`)}function _h(){return ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vh(){return ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function am(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===xa||d===_a)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let _=new rr(x.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,x=d===xa||d===_a,_=d===Di||d===xs;if(x||_){let m=t.get(h),u=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new ys(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let T=h.image;return x&&T&&T.height>0||_&&T&&l(T)?(n===null&&(n=new ys(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===xa?h.mapping=Di:d===_a&&(h.mapping=xs),h}function l(h){let d=0,x=6;for(let _=0;_<x;_++)h[_]!==void 0&&d++;return d===x}function c(h){let d=h.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function om(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function lm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function f(x){let _=x.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function p(x){let _=x.index,m=x.attributes.position,u=0;if(m===void 0)return;let T=_!==null?_.array.length:m.array.length/3-1,I=m.count>=65535?Os:ei,w=new I(Math.ceil(T/3)*6,1),b=w.array;if(_!==null){let g=_.array;u=_.version;for(let v=0,N=0;v<T;v+=3){let P=g[v+0],O=g[v+1],B=g[v+2];b[N++]=P,b[N++]=O,b[N++]=O,b[N++]=B,b[N++]=B,b[N++]=P}}else{u=m.version;for(let g=0,v=0;g<T;g+=3){let N=g+0,P=g+1,O=g+2;b[v++]=N,b[v++]=P,b[v++]=P,b[v++]=O,b[v++]=O,b[v++]=N}}w.version=u;let E=r.get(x);E&&e.remove(E),r.set(x,w)}function h(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&p(x)}else p(x);return r.get(x)}function d(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function cm(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*a),t.update(h,n,1)}function c(p,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,p*a,d),t.update(h,n,d))}function f(p,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function hm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function um(i,e,t){let n=new WeakMap,s=new it;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==p){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],I=0;d===!0&&(I=1),x===!0&&(I=2),_===!0&&(I=3);let w=o.attributes.position.count*I,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*b*4*p),g=new Fs(E,w,b,p);g.type=fn,g.needsUpdate=!0;let v=I*4;for(let P=0;P<p;P++){let O=m[P],B=u[P],W=T[P],R=w*b*4*P;for(let Z=0;Z<O.count;Z++){let ee=Z*v;d===!0&&(s.fromBufferAttribute(O,Z),E[R+ee+0]=s.x,E[R+ee+1]=s.y,E[R+ee+2]=s.z,E[R+ee+3]=0),x===!0&&(s.fromBufferAttribute(B,Z),E[R+ee+4]=s.x,E[R+ee+5]=s.y,E[R+ee+6]=s.z,E[R+ee+7]=0),_===!0&&(s.fromBufferAttribute(W,Z),E[R+ee+8]=s.x,E[R+ee+9]=s.y,E[R+ee+10]=s.z,E[R+ee+11]=W.itemSize===4?s.w:1)}}h={count:p,texture:g,size:new qe(w,b)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function dm(i,e,t,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,p=c.geometry,h=e.get(c,p);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var fm={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[Zs]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function pm(i,e,t,n,s,r){let a=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Qt;f.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Et([0,2,0,0,2,0],2));let p=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Pt(f,p),d=new Ii(-1,1,1,-1,0,1),x=null,_=null,m=!1,u,T=null,I=[],w=!1;this.setSize=function(b,E){a.setSize(b,E),o!==null&&o.setSize(b,E),l!==null&&l.setSize(b,E);for(let g=0;g<I.length;g++){let v=I[g];v.setSize&&v.setSize(b,E)}},this.setEffects=function(b){I=b,w=I.length>0&&I[0].isRenderPass===!0;let E=a.width,g=a.height;I.length>0&&o===null&&(o=new jt(E,g,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(E,g,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&I.some(N=>N.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new ni(E,g),r===!0&&(c.format=ii,c.type=Ni)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let N=0;N<I.length;N++){let P=I[N];P.setSize&&P.setSize(E,g),v&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,E){if(m||b.toneMapping===yn&&I.length===0)return!1;if(T=E,E!==null){let g=E.width,v=E.height;(a.width!==g||a.height!==v)&&this.setSize(g,v)}return w===!1&&b.setRenderTarget(a),u=b.toneMapping,b.toneMapping=yn,!0},this.hasRenderPass=function(){return w},this.end=function(b,E){b.toneMapping=u,m=!0;let g=a,v=o;for(let N=0;N<I.length;N++){let P=I[N];P.enabled!==!1&&(P.render(b,v,g,E),P.needsSwap!==!1&&(g=v,v=v===o?l:o))}if(x!==b.outputColorSpace||_!==b.toneMapping){x=b.outputColorSpace,_=b.toneMapping,p.defines={},ht.getTransfer(x)===_t&&(p.defines.SRGB_TRANSFER="");let N=fm[_];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(T),b.render(h,d),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var Vh=new an,Gh=new ni(1,1),Hh=new ks(1),Wh=new Fs,Xh=new jr,qh=new zs,yh=[],Mh=[],Sh=new Float32Array(16),bh=new Float32Array(9),wh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yh[s];if(r===void 0&&(r=new Float32Array(s),yh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),Vt(t,n)}}function ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;bh.set(n),i.uniformMatrix3fv(this.addr,!1,bh),Vt(t,n)}}function Mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),Vt(t,n)}}function Sm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function oo(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oo(Gh):r=Vh,t.setTexture2D(e||r,s)}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xh,s)}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oo(Hh):r=qh,t.setTextureCube(e||r,s)}function Dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wh,s)}function Nm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return _m;case 35674:return vm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Em;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Um(i,e){i.uniform1fv(this.addr,e)}function Fm(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Om(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Bm(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function zm(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function km(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vm(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gm(i,e){i.uniform1iv(this.addr,e)}function Hm(i,e){i.uniform2iv(this.addr,e)}function Wm(i,e){i.uniform3iv(this.addr,e)}function Xm(i,e){i.uniform4iv(this.addr,e)}function qm(i,e){i.uniform1uiv(this.addr,e)}function Ym(i,e){i.uniform2uiv(this.addr,e)}function Zm(i,e){i.uniform3uiv(this.addr,e)}function Jm(i,e){i.uniform4uiv(this.addr,e)}function Km(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oo(Gh):a=Vh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $m(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xh,r[a])}function jm(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oo(Hh):a=qh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Qm(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wh,r[a])}function e0(i){switch(i){case 5126:return Um;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return km;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nm(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e0(t.type)}},Ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Th(i,e){i.seq.push(e),i.map[e.id]=e}function t0(i,e,t){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),a=Pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Th(t,c===void 0?new Dl(o,i,e):new Nl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Ul(o),Th(t,p)),t=p}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);t0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ah(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var n0=37297,i0=0;function s0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Eh=new Ke;function r0(i){ht._getMatrix(Eh,ht.workingColorSpace,i);let e=`mat3( ${Eh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ch(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+s0(i.getShaderSource(e),o)}else return r}function a0(i,e){let t=r0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o0={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[rl]:"ACESFilmic",[Zs]:"AgX",[ol]:"Neutral",[al]:"Custom"};function l0(i,e){let t=o0[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var so=new D;function c0(){ht.getLuminanceCoefficients(so);let i=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function u0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sr(i){return i!==""}function Rh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ih(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(f0,p0)}function p0(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fl(t)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ph(i){return i.replace(m0,g0)}function g0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var x0={[qs]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function _0(i){return x0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v0={[xs]:"ENVMAP_MODE_REFRACTION"};function y0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M0={[tl]:"ENVMAP_BLENDING_MULTIPLY",[Jc]:"ENVMAP_BLENDING_MIX",[Kc]:"ENVMAP_BLENDING_ADD"};function S0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M0[i.combine]||"ENVMAP_BLENDING_NONE"}function b0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=y0(t),p=S0(t),h=h0(t),d=u0(r),x=s.createProgram(),_,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sr).join(`
`),m.length>0&&(m+=`
`)):(_=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),m=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?tt.tonemapping_pars_fragment:"",t.toneMapping!==yn?l0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,a0("linearToOutputTexel",t.outputColorSpace),c0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),a=Fl(a),a=Rh(a,t),a=Ih(a,t),o=Fl(o),o=Rh(o,t),o=Ih(o,t),a=Ph(a),o=Ph(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=u+_+a,I=u+m+o,w=Ah(s,s.VERTEX_SHADER,T),b=Ah(s,s.FRAGMENT_SHADER,I);s.attachShader(x,w),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(w)||"",W=s.getShaderInfoLog(b)||"",R=O.trim(),Z=B.trim(),ee=W.trim(),K=!0,ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,b);else{let V=Ch(s,w,"vertex"),te=Ch(s,b,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+V+`
`+te)}else R!==""?Ze("WebGLProgram: Program Info Log:",R):(Z===""||ee==="")&&(ce=!1);ce&&(P.diagnostics={runnable:K,programLog:R,vertexShader:{log:Z,prefix:_},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(w),s.deleteShader(b),g=new vs(s,x),v=d0(s,x)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,n0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var w0=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bl(e),t.set(e,n)),n}},Bl=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function T0(i){return i===xi||i===er||i===tr}function A0(i,e,t,n,s,r){let a=new as,o=new Ol,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,v,N,P,O,B){let W=P.fog,R=O.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,ee=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=e.get(g.envMap||Z,ee),ce=h[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&Ze("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let te=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,oe=te!==void 0?te.length:0,xe=0;R.morphAttributes.position!==void 0&&(xe=1),R.morphAttributes.normal!==void 0&&(xe=2),R.morphAttributes.color!==void 0&&(xe=3);let ke,ie,be,Ie;if(ce){let S=zn[ce];ke=S.vertexShader,ie=S.fragmentShader}else{ke=g.vertexShader,ie=g.fragmentShader;let S=o.getVertexShaderStage(g),U=o.getFragmentShaderStage(g);o.update(g,S,U),be=S.id,Ie=U.id}let J=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),de=O.isInstancedMesh===!0,Te=O.isBatchedMesh===!0,me=!!g.map,ze=!!g.matcap,Ge=!!K,Oe=Ge&&K.isPMREMTexture===!0,at=!!g.aoMap,$e=!!g.lightMap,St=!!g.bumpMap&&g.wireframe===!1,Ve=!!g.normalMap,xt=!!g.displacementMap,He=!!g.emissiveMap,yt=!!g.metalnessMap,It=!!g.roughnessMap,wt=g.anisotropy>0,F=g.clearcoat>0,st=g.diffuseRoughness>0,ot=g.dispersion>0,Be=g.retroreflectivity>0,_e=g.iridescence>0,Ye=g.sheen>0,Ne=g.transmission>0,We=wt&&!!g.anisotropyMap,C=F&&!!g.clearcoatMap,y=F&&!!g.clearcoatNormalMap,k=F&&!!g.clearcoatRoughnessMap,fe=st&&!!g.diffuseRoughnessMap,ne=_e&&!!g.iridescenceMap,ge=_e&&!!g.iridescenceThicknessMap,ve=Ye&&!!g.sheenColorMap,Q=Ye&&!!g.sheenRoughnessMap,se=!!g.specularMap,X=!!g.specularColorMap,A=!!g.specularIntensityMap,q=Ne&&!!g.transmissionMap,G=Ne&&!!g.thicknessMap,he=!!g.gradientMap,le=!!g.alphaMap,pe=g.alphaTest>0,Ee=!!g.alphaHash,Xe=!!g.extensions,ue=yn;g.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Re=Oe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Fe={shaderID:ce,shaderType:g.type,shaderName:g.name,vertexShader:ke,fragmentShader:ie,defines:g.defines,customVertexShaderID:be,customFragmentShaderID:Ie,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:Te,batchingColor:Te&&O._colorsTexture!==null,instancing:de,instancingColor:de&&O.instanceColor!==null,instancingMorph:de&&O.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:me,matcap:ze,envMap:Ge,envMapMode:Ge&&K.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Re.length-1:null,envMapSize:Oe?Re[0].width:null,aoMap:at,lightMap:$e,bumpMap:St,normalMap:Ve,displacementMap:xt,emissiveMap:He,normalMapObjectSpace:Ve&&g.normalMapType===Qc,normalMapTangentSpace:Ve&&g.normalMapType===no,packedNormalMap:Ve&&g.normalMapType===no&&T0(g.normalMap.format),metalnessMap:yt,roughnessMap:It,anisotropy:wt,anisotropyMap:We,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:st,diffuseRoughnessMap:fe,dispersion:ot,retroreflection:Be,iridescence:_e,iridescenceMap:ne,iridescenceThicknessMap:ge,sheen:Ye,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:se,specularColorMap:X,specularIntensityMap:A,transmission:Ne,transmissionMap:q,thicknessMap:G,gradientMap:he,opaque:g.transparent===!1&&g.blending===gs&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:pe,alphaHash:Ee,combine:g.combine,mapUv:me&&d(g.map.channel),aoMapUv:at&&d(g.aoMap.channel),lightMapUv:$e&&d(g.lightMap.channel),bumpMapUv:St&&d(g.bumpMap.channel),normalMapUv:Ve&&d(g.normalMap.channel),displacementMapUv:xt&&d(g.displacementMap.channel),emissiveMapUv:He&&d(g.emissiveMap.channel),metalnessMapUv:yt&&d(g.metalnessMap.channel),roughnessMapUv:It&&d(g.roughnessMap.channel),anisotropyMapUv:We&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(g.sheenRoughnessMap.channel),specularMapUv:se&&d(g.specularMap.channel),specularColorMapUv:X&&d(g.specularColorMap.channel),specularIntensityMapUv:A&&d(g.specularIntensityMap.channel),transmissionMapUv:q&&d(g.transmissionMap.channel),thicknessMapUv:G&&d(g.thicknessMap.channel),alphaMapUv:le&&d(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ve||wt),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!R.attributes.uv&&(me||le),fog:!!W,useFog:g.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&Ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:xe,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:B.filter(S=>S.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:me&&g.map.isVideoTexture===!0&&ht.getTransfer(g.map.colorSpace)===_t,decodeVideoTextureEmissive:He&&g.emissiveMap.isVideoTexture===!0&&ht.getTransfer(g.emissiveMap.colorSpace)===_t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===On,flipSided:g.side===Yt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)v.push(N),v.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(m(v,g),u(v,g),v.push(i.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function u(g,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function T(g){let v=h[g.type],N;if(v){let P=zn[v];N=fh.clone(P.uniforms)}else N=g.uniforms;return N}function I(g,v){let N=f.get(v);return N!==void 0?++N.usedTimes:(N=new b0(i,v,g,s),c.push(N),f.set(v,N)),N}function w(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:T,acquireProgram:I,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:E}}function E0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function C0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,x,_,m,u){let T=i[e];return T===void 0?(T={id:h.id,object:h,geometry:d,material:x,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:u},i[e]=T):(T.id=h.id,T.object=h,T.geometry=d,T.material=x,T.materialVariant=a(h),T.groupOrder=_,T.renderOrder=h.renderOrder,T.z=m,T.group=u),e++,T}function l(h,d,x,_,m,u,T){T.reversedDepth===!0&&(m=-m);let I=o(h,d,x,_,m,u);x.transmission>0?n.push(I):x.transparent===!0?s.push(I):t.push(I)}function c(h,d,x,_,m,u){let T=o(h,d,x,_,m,u);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):t.unshift(T)}function f(h,d){t.length>1&&t.sort(h||C0),n.length>1&&n.sort(d||Dh),s.length>1&&s.sort(d||Dh)}function p(){for(let h=e,d=i.length;h<d;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function R0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Nh,i.set(n,[a])):s>=r.length?(a=new Nh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function I0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new et};break;case"SpotLight":t={position:new D,direction:new D,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function P0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var L0=0;function D0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N0(i){let e=new I0,t=P0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ft,a=new ft;function o(c){let f=0,p=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,x=0,_=0,m=0,u=0,T=0,I=0,w=0,b=0,E=0,g=0,v=0,N=0,P=0;c.sort(D0);for(let B=0,W=c.length;B<W;B++){let R=c[B],Z=R.color,ee=R.intensity,K=R.distance,ce=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===xi?ce=R.shadow.map.texture:ce=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=Z.r*ee,p+=Z.g*ee,h+=Z.b*ee;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],ee);P++}else if(R.isSunLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,oe=t.get(R);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[x]=oe,n.sunShadowMap[x]=ce;let xe=te.getViewportCount();for(let ke=0;ke<xe;ke++)n.sunShadowMatrix[_+ke]=te.getMatrix(ke),n.sunShadowCascade[_+ke]=te._cascadeData[ke];_+=xe,x++}n.sun[d]=V,d++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,oe=t.get(R);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,n.directionalShadow[m]=oe,n.directionalShadowMap[m]=ce,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=V,m++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(Z).multiplyScalar(ee),V.distance=K,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[T]=V;let te=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,te.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[T]=te.matrix,R.castShadow){let oe=t.get(R);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,n.spotShadow[T]=oe,n.spotShadowMap[T]=ce,g++}T++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(Z).multiplyScalar(ee),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[I]=V,I++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let te=R.shadow,oe=t.get(R);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,oe.shadowCameraNear=te.camera.near,oe.shadowCameraFar=te.camera.far,n.pointShadow[u]=oe,n.pointShadowMap[u]=ce,n.pointShadowMatrix[u]=R.shadow.matrix,E++}n.point[u]=V,u++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(ee),V.groundColor.copy(R.groundColor).multiplyScalar(ee),n.hemi[w]=V,w++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=h;let O=n.hash;(O.sunLength!==d||O.directionalLength!==m||O.pointLength!==u||O.spotLength!==T||O.rectAreaLength!==I||O.hemiLength!==w||O.numSunShadows!==x||O.numDirectionalShadows!==b||O.numPointShadows!==E||O.numSpotShadows!==g||O.numSpotMaps!==v||O.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=T,n.rectArea.length=I,n.point.length=u,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-N,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,O.sunLength=d,O.directionalLength=m,O.pointLength=u,O.spotLength=T,O.rectAreaLength=I,O.hemiLength=w,O.numSunShadows=x,O.numDirectionalShadows=b,O.numPointShadows=E,O.numSpotShadows=g,O.numSpotMaps=v,O.numLightProbes=P,n.version=L0++)}function l(c,f){let p=0,h=0,d=0,x=0,_=0,m=0,u=f.matrixWorldInverse;for(let T=0,I=c.length;T<I;T++){let w=c[T];if(w.isSunLight){let b=n.sun[p];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(u),p++}else if(w.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),h++}else if(w.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),x++}else if(w.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(u),a.identity(),r.copy(w.matrixWorld),r.premultiply(u),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(u),d++}else if(w.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(u),m++}}}return{setup:o,setupView:l,state:n}}function Uh(i){let e=new N0(i),t=[],n=[],s=[];function r(p){f.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uh(i),e.set(s,[o])):r>=a.length?(o=new Uh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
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
}`,B0=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],z0=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Fh=new ft,ir=new D,Ll=new D;function k0(i,e,t){let n=new Ci,s=new qe,r=new qe,a=new it,o=new ta,l=new na,c={},f=t.maxTextureSize,p={[Fn]:Yt,[Yt]:Fn,[On]:On},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:F0,fragmentShader:O0}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let x=new Qt;x.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let u=this.type;this.render=function(E,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Dc&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=u!==this.type;W&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(Z=>Z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,Z=E.length;R<Z;R++){let ee=E[R],K=ee.shadow;if(K===void 0){Ze("WebGLShadowMap:",ee,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ce=K.getFrameExtents();s.multiply(ce),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ce.x),s.x=r.x*ce.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ce.y),s.y=r.y*ce.y,K.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=V,K.map===null||W===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ms){if(ee.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new jt(s.x,s.y,{format:xi,type:Rn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),K.map.texture.name=ee.name+".shadowMap",K.map.depthTexture=new ni(s.x,s.y,fn),K.map.depthTexture.name=ee.name+".shadowMapDepth",K.map.depthTexture.format=jn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Nt,K.map.depthTexture.magFilter=Nt}else ee.isPointLight?(K.map=new rr(s.x),K.map.depthTexture=new ks(s.x,Cn)):(K.map=new jt(s.x,s.y),K.map.depthTexture=new ni(s.x,s.y,Cn)),K.map.depthTexture.name=ee.name+".shadowMap",K.map.depthTexture.format=jn,this.type===qs?(K.map.depthTexture.compareFunction=V?xl:gl,K.map.depthTexture.minFilter=Ut,K.map.depthTexture.magFilter=Ut):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Nt,K.map.depthTexture.magFilter=Nt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let te=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ee.isPointLight!==!0&&K.updateMatrices(ee,v);let oe=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:v.layers;for(let xe=0;xe<te;xe++){let ke=K.getCamera(xe);if(ee.isPointLight){let ie=K.camera,be=K.matrix,Ie=ee.distance||ie.far;Ie!==ie.far&&(ie.far=Ie,ie.updateProjectionMatrix()),ir.setFromMatrixPosition(ee.matrixWorld),ie.position.copy(ir),Ll.copy(ie.position),Ll.add(B0[xe]),ie.up.copy(z0[xe]),ie.lookAt(Ll),ie.updateMatrixWorld(),be.makeTranslation(-ir.x,-ir.y,-ir.z),Fh.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Fh,ie.coordinateSystem,ie.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(K.map),i.clear());let ie=K.getViewport(xe);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),B.viewport(a)}n=K.getFrustum(xe),w(g,v,ke,ee,oe,this.type)}K.isPointLightShadow!==!0&&this.type===ms&&T(K,v),K.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,O)};function T(E,g){let v=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new jt(s.x,s.y,{format:xi,type:Rn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,v,h,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,v,d,_,null)}function I(E,g,v,N){let P=null,O=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)P=O;else if(P=v.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=P.uuid,W=g.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let Z=R[W];Z===void 0&&(Z=P.clone(),R[W]=Z,g.addEventListener("dispose",b)),P=Z}if(P.visible=g.visible,P.wireframe=g.wireframe,N===ms?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:p[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=i.properties.get(P);B.light=v}return P}function w(E,g,v,N,P,O){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===ms)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let R=e.update(E),Z=E.material;if(Array.isArray(Z)){let ee=R.groups;for(let K=0,ce=ee.length;K<ce;K++){let V=ee[K],te=Z[V.materialIndex];if(te&&te.visible){let oe=I(E,te,N,O);E.onBeforeShadow(i,E,g,v,R,oe,V),i.renderBufferDirect(v,null,R,oe,E,V),E.onAfterShadow(i,E,g,v,R,oe,V)}}}else if(Z.visible){let ee=I(E,Z,N,O);E.onBeforeShadow(i,E,g,v,R,ee,null),i.renderBufferDirect(v,null,R,ee,E,null),E.onAfterShadow(i,E,g,v,R,ee,null)}}let W=E.children;for(let R=0,Z=W.length;R<Z;R++)w(W[R],g,v,N,P,O)}function b(E){E.target.removeEventListener("dispose",b);for(let v in c){let N=c[v],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function V0(i,e){function t(){let A=!1,q=new it,G=null,he=new it(0,0,0,0);return{setMask:function(le){G!==le&&!A&&(i.colorMask(le,le,le,le),G=le)},setLocked:function(le){A=le},setClear:function(le,pe,Ee,Xe,ue){ue===!0&&(le*=Xe,pe*=Xe,Ee*=Xe),q.set(le,pe,Ee,Xe),he.equals(q)===!1&&(i.clearColor(le,pe,Ee,Xe),he.copy(q))},reset:function(){A=!1,G=null,he.set(-1,0,0,0)}}}function n(){let A=!1,q=!1,G=null,he=null,le=null;return{setReversed:function(pe){if(q!==pe){let Ee=e.get("EXT_clip_control");pe?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),q=pe;let Xe=le;le=null,this.setClear(Xe)}},getReversed:function(){return q},setTest:function(pe){pe?re(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(pe){G!==pe&&!A&&(i.depthMask(pe),G=pe)},setFunc:function(pe){if(q&&(pe=hh[pe]),he!==pe){switch(pe){case kr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Gr:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Hr:i.depthFunc(i.EQUAL);break;case Wr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=pe}},setLocked:function(pe){A=pe},setClear:function(pe){le!==pe&&(le=pe,q&&(pe=1-pe),i.clearDepth(pe))},reset:function(){A=!1,G=null,he=null,le=null,q=!1}}}function s(){let A=!1,q=null,G=null,he=null,le=null,pe=null,Ee=null,Xe=null,ue=null;return{setTest:function(Re){A||(Re?re(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Re){q!==Re&&!A&&(i.stencilMask(Re),q=Re)},setFunc:function(Re,Fe,S){(G!==Re||he!==Fe||le!==S)&&(i.stencilFunc(Re,Fe,S),G=Re,he=Fe,le=S)},setOp:function(Re,Fe,S){(pe!==Re||Ee!==Fe||Xe!==S)&&(i.stencilOp(Re,Fe,S),pe=Re,Ee=Fe,Xe=S)},setLocked:function(Re){A=Re},setClear:function(Re){ue!==Re&&(i.clearStencil(Re),ue=Re)},reset:function(){A=!1,q=null,G=null,he=null,le=null,pe=null,Ee=null,Xe=null,ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,f={},p={},h={},d=new WeakMap,x=[],_=null,m=!1,u=null,T=null,I=null,w=null,b=null,E=null,g=null,v=new et(0,0,0),N=0,P=!1,O=null,B=null,W=null,R=null,Z=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ce=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(V)[1]),K=ce>=1):V.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),K=ce>=2);let te=null,oe={},xe=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),ie=new it().fromArray(xe),be=new it().fromArray(ke);function Ie(A,q,G,he){let le=new Uint8Array(4),pe=i.createTexture();i.bindTexture(A,pe),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<G;Ee++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(q+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return pe}let J={};J[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(ts),St(!1),Ve(Jo),re(i.CULL_FACE),at(Pi);function re(A){f[A]!==!0&&(i.enable(A),f[A]=!0)}function de(A){f[A]!==!1&&(i.disable(A),f[A]=!1)}function Te(A,q){return h[A]!==q?(i.bindFramebuffer(A,q),h[A]=q,A===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=q),A===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=q),!0):!1}function me(A,q){let G=x,he=!1;if(A){G=d.get(q),G===void 0&&(G=[],d.set(q,G));let le=A.textures;if(G.length!==le.length||G[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ee=le.length;pe<Ee;pe++)G[pe]=i.COLOR_ATTACHMENT0+pe;G.length=le.length,he=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,he=!0);he&&i.drawBuffers(G)}function ze(A){return _!==A?(i.useProgram(A),_=A,!0):!1}let Ge={[Li]:i.FUNC_ADD,[Nc]:i.FUNC_SUBTRACT,[Uc]:i.FUNC_REVERSE_SUBTRACT};Ge[Fc]=i.MIN,Ge[ga]=i.MAX;let Oe={[Oc]:i.ZERO,[Ys]:i.ONE,[Bc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Wc]:i.SRC_ALPHA_SATURATE,[Gc]:i.DST_COLOR,[kc]:i.DST_ALPHA,[zc]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[Hc]:i.ONE_MINUS_DST_COLOR,[Vc]:i.ONE_MINUS_DST_ALPHA,[Xc]:i.CONSTANT_COLOR,[qc]:i.ONE_MINUS_CONSTANT_COLOR,[Yc]:i.CONSTANT_ALPHA,[Zc]:i.ONE_MINUS_CONSTANT_ALPHA};function at(A,q,G,he,le,pe,Ee,Xe,ue,Re){if(A===Pi){m===!0&&(de(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),A!==ma){if(A!==u||Re!==P){if((T!==Li||b!==Li)&&(i.blendEquation(i.FUNC_ADD),T=Li,b=Li),Re)switch(A){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",A);break}else switch(A){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $o:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jo:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",A);break}I=null,w=null,E=null,g=null,v.set(0,0,0),N=0,u=A,P=Re}return}le=le||q,pe=pe||G,Ee=Ee||he,(q!==T||le!==b)&&(i.blendEquationSeparate(Ge[q],Ge[le]),T=q,b=le),(G!==I||he!==w||pe!==E||Ee!==g)&&(i.blendFuncSeparate(Oe[G],Oe[he],Oe[pe],Oe[Ee]),I=G,w=he,E=pe,g=Ee),(Xe.equals(v)===!1||ue!==N)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ue),v.copy(Xe),N=ue),u=A,P=!1}function $e(A,q){A.side===On?de(i.CULL_FACE):re(i.CULL_FACE);let G=A.side===Yt;q&&(G=!G),St(G),A.blending===gs&&A.transparent===!1?at(Pi):at(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let he=A.stencilWrite;o.setTest(he),he&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),He(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(A){O!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),O=A)}function Ve(A){A!==Pc?(re(i.CULL_FACE),A!==B&&(A===Jo?i.cullFace(i.BACK):A===Lc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),B=A}function xt(A){A!==W&&(K&&i.lineWidth(A),W=A)}function He(A,q,G){A?(re(i.POLYGON_OFFSET_FILL),(R!==q||Z!==G)&&(R=q,Z=G,a.getReversed()&&(q=-q,G=-G),i.polygonOffset(q,G))):de(i.POLYGON_OFFSET_FILL)}function yt(A){A?re(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function It(A){A===void 0&&(A=i.TEXTURE0+ee-1),te!==A&&(i.activeTexture(A),te=A)}function wt(A,q,G){G===void 0&&(te===null?G=i.TEXTURE0+ee-1:G=te);let he=oe[G];he===void 0&&(he={type:void 0,texture:void 0},oe[G]=he),(he.type!==A||he.texture!==q)&&(te!==G&&(i.activeTexture(G),te=G),i.bindTexture(A,q||J[A]),he.type=A,he.texture=q)}function F(){let A=oe[te];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function Be(){try{i.texSubImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function _e(){try{i.texSubImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function We(){try{i.texStorage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function C(){try{i.texStorage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function y(){try{i.texImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function k(){try{i.texImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function fe(A){return p[A]!==void 0?p[A]:i.getParameter(A)}function ne(A,q){p[A]!==q&&(i.pixelStorei(A,q),p[A]=q)}function ge(A){ie.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),ie.copy(A))}function ve(A){be.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),be.copy(A))}function Q(A,q){let G=c.get(q);G===void 0&&(G=new WeakMap,c.set(q,G));let he=G.get(A);he===void 0&&(he=i.getUniformBlockIndex(q,A.name),i.uniformBlockBinding(q,he,he),G.set(A,he))}function se(A,q,G){let le=c.get(q).get(A);l[le]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,G),l[le]=G)}function X(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},te=null,oe={},h={},l={},d=new WeakMap,x=[],_=null,m=!1,u=null,T=null,I=null,w=null,b=null,E=null,g=null,v=new et(0,0,0),N=0,P=!1,O=null,B=null,W=null,R=null,Z=null,ie.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:de,bindFramebuffer:Te,drawBuffers:me,useProgram:ze,setBlending:at,setMaterial:$e,setFlipSided:St,setCullFace:Ve,setLineWidth:xt,setPolygonOffset:He,setScissorTest:yt,activeTexture:It,bindTexture:wt,unbindTexture:F,compressedTexImage2D:st,compressedTexImage3D:ot,texImage2D:y,texImage3D:k,pixelStorei:ne,getParameter:fe,updateUBOMapping:Q,uniformBlockBinding:se,texStorage2D:We,texStorage3D:C,texSubImage2D:Be,texSubImage3D:_e,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ne,scissor:ge,viewport:ve,reset:X}}function G0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,f=new WeakMap,p=new Set,h,d=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function u(C,y){return m?new OffscreenCanvas(C,y):is("canvas")}function T(C,y,k){let fe=1,ne=We(C);if((ne.width>k||ne.height>k)&&(fe=k/Math.max(ne.width,ne.height)),fe<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let ge=Math.floor(fe*ne.width),ve=Math.floor(fe*ne.height);h===void 0&&(h=u(ge,ve));let Q=y?u(ge,ve):h;return Q.width=ge,Q.height=ve,Q.getContext("2d").drawImage(C,0,0,ge,ve),Ze("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ge+"x"+ve+")."),Q}else return"data"in C&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function I(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,y,k,fe,ne,ge=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;fe&&(ve=e.get("EXT_texture_norm16"),ve||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8),k===i.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),k===i.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),y===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8),k===i.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),k===i.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),k===i.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),y===i.RGBA){let se=ge?Ns:ht.getTransfer(ne);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=se===_t?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),k===i.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(C,y){let k;return C?y===null||y===Cn||y===Ni?k=i.DEPTH24_STENCIL8:y===fn?k=i.DEPTH32F_STENCIL8:y===_s&&(k=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Cn||y===Ni?k=i.DEPTH_COMPONENT24:y===fn?k=i.DEPTH_COMPONENT32F:y===_s&&(k=i.DEPTH_COMPONENT16),k}function v(C,y){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nt&&C.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function N(C){let y=new WeakRef(C);n.get(C).__ref=y,x.add(y),_.register(C,y,y)}function P(C){let y=n.get(C).__ref;y!==void 0&&(x.delete(y),_.unregister(y))}function O(C){W(C.target)}function B(C){R(C.target)}function W(C){C.removeEventListener("dispose",O),P(C),ee(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&p.delete(C)}function R(C){C.removeEventListener("dispose",B),P(C),ce(C)}function Z(){for(let C of x){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):W(y))}x.clear(),p.clear()}function ee(C){let y=n.get(C);if(y.__webglInit===void 0)return;let k=C.source,fe=d.get(k);if(fe){let ne=fe[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&K(C),Object.keys(fe).length===0&&d.delete(k)}n.remove(C)}function K(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let k=C.source,fe=d.get(k);delete fe[y.__cacheKey],a.memory.textures--}function ce(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&W(k),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let ge=0;ge<y.__webglFramebuffer[ne].length;ge++)i.deleteFramebuffer(y.__webglFramebuffer[ne][ge]);else i.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)i.deleteFramebuffer(y.__webglFramebuffer[ne]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let fe=C.textures;for(let ne=0,ge=fe.length;ne<ge;ne++){let ve=n.get(fe[ne]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(fe[ne])}n.remove(C)}let V=0;function te(){V=0}function oe(){return V}function xe(C){V=C}function ke(){let C=V;return C>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function ie(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function be(C,y){let k=n.get(C);if(C.isVideoTexture&&Ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let fe=C.image;if(fe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(k,C,y);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function Ie(C,y){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$e(k,C,y);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function J(C,y){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$e(k,C,y);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function re(C,y){let k=n.get(C);if(C.version>0&&k.__version!==C.version){St(k,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let de={[ns]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},Te={[Nt]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},me={[th]:i.NEVER,[_l]:i.ALWAYS,[nh]:i.LESS,[gl]:i.LEQUAL,[ih]:i.EQUAL,[xl]:i.GEQUAL,[sh]:i.GREATER,[rh]:i.NOTEQUAL};function ze(C,y){if(y.type===fn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ut||y.magFilter===va||y.magFilter===Js||y.magFilter===En||y.minFilter===Ut||y.minFilter===va||y.minFilter===Js||y.minFilter===En)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,de[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,de[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,de[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Te[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Te[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Nt||y.minFilter!==Js&&y.minFilter!==En||y.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(C,y){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",O),N(y));let fe=y.source,ne=d.get(fe);ne===void 0&&(ne={},d.set(fe,ne));let ge=ie(y);if(ge!==C.__cacheKey){ne[ge]===void 0&&(ne[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ne[ge].usedTimes++;let ve=ne[C.__cacheKey];ve!==void 0&&(ne[C.__cacheKey].usedTimes--,ve.usedTimes===0&&K(y)),C.__cacheKey=ge,C.__webglTexture=ne[ge].texture}return k}function Oe(C,y,k){return Math.floor(Math.floor(C/k)/y)}function at(C,y,k,fe){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,fe,y.data);else{ge.sort((A,q)=>A.start-q.start);let ve=0;for(let A=1;A<ge.length;A++){let q=ge[ve],G=ge[A],he=q.start+q.count,le=Oe(G.start,y.width,4),pe=Oe(q.start,y.width,4);G.start<=he+1&&le===pe&&Oe(G.start+G.count-1,y.width,4)===le?q.count=Math.max(q.count,G.start+G.count-q.start):(++ve,ge[ve]=G)}ge.length=ve+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),X=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let A=0,q=ge.length;A<q;A++){let G=ge[A],he=Math.floor(G.start/4),le=Math.ceil(G.count/4),pe=he%y.width,Ee=Math.floor(he/y.width),Xe=le,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,pe,Ee,Xe,ue,k,fe,y.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,X)}}function $e(C,y,k){let fe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(fe=i.TEXTURE_3D);let ne=Ge(C,y),ge=y.source;t.bindTexture(fe,C.__webglTexture,i.TEXTURE0+k);let ve=n.get(ge);if(ge.version!==ve.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap!="undefined"&&y.image instanceof ImageBitmap)===!1){let ue=ht.getPrimaries(ht.workingColorSpace),Re=y.colorSpace===In?null:ht.getPrimaries(y.colorSpace),Fe=y.colorSpace===In||ue===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let se=T(y.image,!1,s.maxTextureSize);se=Ne(y,se);let X=r.convert(y.format,y.colorSpace),A=r.convert(y.type),q=E(y.internalFormat,X,A,y.normalized,y.colorSpace,y.isVideoTexture);ze(fe,y);let G,he=y.mipmaps,le=y.isVideoTexture!==!0,pe=ve.__version===void 0||ne===!0,Ee=ge.dataReady,Xe=v(y,se);if(y.isDepthTexture)q=g(y.format===ii,y.type),pe&&(le?t.texStorage2D(i.TEXTURE_2D,1,q,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,q,se.width,se.height,0,X,A,null));else if(y.isDataTexture)if(he.length>0){le&&pe&&t.texStorage2D(i.TEXTURE_2D,Xe,q,he[0].width,he[0].height);for(let ue=0,Re=he.length;ue<Re;ue++)G=he[ue],le?Ee&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,X,A,G.data):t.texImage2D(i.TEXTURE_2D,ue,q,G.width,G.height,0,X,A,G.data);y.generateMipmaps=!1}else le?(pe&&t.texStorage2D(i.TEXTURE_2D,Xe,q,se.width,se.height),Ee&&at(y,se,X,A)):t.texImage2D(i.TEXTURE_2D,0,q,se.width,se.height,0,X,A,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,q,he[0].width,he[0].height,se.depth);for(let ue=0,Re=he.length;ue<Re;ue++)if(G=he[ue],y.format!==pn)if(X!==null)if(le){if(Ee)if(y.layerUpdates.size>0){let Fe=Tl(G.width,G.height,y.format,y.type);for(let S of y.layerUpdates){let U=G.data.subarray(S*Fe/G.data.BYTES_PER_ELEMENT,(S+1)*Fe/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,S,G.width,G.height,1,X,U)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,G.width,G.height,se.depth,X,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,q,G.width,G.height,se.depth,0,G.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,G.width,G.height,se.depth,X,A,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,q,G.width,G.height,se.depth,0,X,A,G.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&pe&&t.texStorage2D(i.TEXTURE_2D,Xe,q,he[0].width,he[0].height);for(let ue=0,Re=he.length;ue<Re;ue++)G=he[ue],y.format!==pn?X!==null?le?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,X,G.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,q,G.width,G.height,0,G.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ee&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,X,A,G.data):t.texImage2D(i.TEXTURE_2D,ue,q,G.width,G.height,0,X,A,G.data)}else if(y.isDataArrayTexture)if(le){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,q,se.width,se.height,se.depth),Ee)if(y.layerUpdates.size>0){let ue=Tl(se.width,se.height,y.format,y.type);for(let Re of y.layerUpdates){let Fe=se.data.subarray(Re*ue/se.data.BYTES_PER_ELEMENT,(Re+1)*ue/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,se.width,se.height,1,X,A,Fe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,X,A,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,se.width,se.height,se.depth,0,X,A,se.data);else if(y.isData3DTexture)le?(pe&&t.texStorage3D(i.TEXTURE_3D,Xe,q,se.width,se.height,se.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,X,A,se.data)):t.texImage3D(i.TEXTURE_3D,0,q,se.width,se.height,se.depth,0,X,A,se.data);else if(y.isFramebufferTexture){if(pe)if(le)t.texStorage2D(i.TEXTURE_2D,Xe,q,se.width,se.height);else{let ue=se.width,Re=se.height;for(let Fe=0;Fe<Xe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,q,ue,Re,0,X,A,null),ue>>=1,Re>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),se.parentNode!==ue){ue.appendChild(se),p.add(y),ue.onpaint=Re=>{let Fe=Re.changedElements;for(let S of p)Fe.includes(S.image)&&(S.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let Fe=i.RGBA,S=i.RGBA,U=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,S,U,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(le&&pe){let ue=We(he[0]);t.texStorage2D(i.TEXTURE_2D,Xe,q,ue.width,ue.height)}for(let ue=0,Re=he.length;ue<Re;ue++)G=he[ue],le?Ee&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,X,A,G):t.texImage2D(i.TEXTURE_2D,ue,q,X,A,G);y.generateMipmaps=!1}else if(le){if(pe){let ue=We(se);t.texStorage2D(i.TEXTURE_2D,Xe,q,ue.width,ue.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X,A,se)}else t.texImage2D(i.TEXTURE_2D,0,q,X,A,se);I(y)&&y.mipmapsAutoUpdate===!0&&w(fe),ve.__version=ge.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function St(C,y,k){if(y.image.length!==6)return;let fe=Ge(C,y),ne=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ge=n.get(ne);if(ne.version!==ge.__version||fe===!0){t.activeTexture(i.TEXTURE0+k);let ve=ht.getPrimaries(ht.workingColorSpace),Q=y.colorSpace===In?null:ht.getPrimaries(y.colorSpace),se=y.colorSpace===In||ve===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let X=y.isCompressedTexture||y.image[0].isCompressedTexture,A=y.image[0]&&y.image[0].isDataTexture,q=[];for(let S=0;S<6;S++)!X&&!A?q[S]=T(y.image[S],!0,s.maxCubemapSize):q[S]=A?y.image[S].image:y.image[S],q[S]=Ne(y,q[S]);let G=q[0],he=r.convert(y.format,y.colorSpace),le=r.convert(y.type),pe=E(y.internalFormat,he,le,y.normalized,y.colorSpace),Ee=y.isVideoTexture!==!0,Xe=ge.__version===void 0||fe===!0,ue=ne.dataReady,Re=v(y,G);ze(i.TEXTURE_CUBE_MAP,y);let Fe;if(y.isDepthTexture){if(pe=g(y.format===ii,y.type),Xe)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,G.width,G.height);else for(let S=0;S<6;S++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,pe,G.width,G.height,0,he,le,null)}else if(X){Ee&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,pe,G.width,G.height);for(let S=0;S<6;S++){Fe=q[S].mipmaps;for(let U=0;U<Fe.length;U++){let z=Fe[U];y.format!==pn?he!==null?Ee?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U,0,0,z.width,z.height,he,z.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U,pe,z.width,z.height,0,z.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U,0,0,z.width,z.height,he,le,z.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U,pe,z.width,z.height,0,he,le,z.data)}}}else{if(Fe=y.mipmaps,Ee&&Xe){Fe.length>0&&Re++;let S=We(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,pe,S.width,S.height)}for(let S=0;S<6;S++)if(A){Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,q[S].width,q[S].height,he,le,q[S].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,pe,q[S].width,q[S].height,0,he,le,q[S].data);for(let U=0;U<Fe.length;U++){let j=Fe[U].image[S].image;Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U+1,0,0,j.width,j.height,he,le,j.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U+1,pe,j.width,j.height,0,he,le,j.data)}}else{Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,he,le,q[S]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,pe,he,le,q[S]);for(let U=0;U<Fe.length;U++){let z=Fe[U];Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U+1,0,0,he,le,z.image[S]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,U+1,pe,he,le,z.image[S])}}}I(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ge.__version=ne.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ve(C,y,k,fe,ne,ge){let ve=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),se=E(k.internalFormat,ve,Q,k.normalized,k.colorSpace),X=n.get(y),A=n.get(k);if(A.__renderTarget=y,!X.__hasExternalTextures){let q=Math.max(1,y.width>>ge),G=Math.max(1,y.height>>ge);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ge,se,q,G,y.depth,0,ve,Q,null):t.texImage2D(ne,ge,se,q,G,0,ve,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ne,A.__webglTexture,0,Be(y)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ne,A.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let fe=y.depthTexture,ne=fe&&fe.isDepthTexture?fe.type:null,ge=g(y.stencilBuffer,ne),ve=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(y),ge,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(y),ge,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ge,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let fe=y.textures;for(let ne=0;ne<fe.length;ne++){let ge=fe[ne],ve=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),se=E(ge.internalFormat,ve,Q,ge.normalized,ge.colorSpace);_e(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(y),se,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(y),se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,se,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(C,y,k){let fe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(y.depthTexture);ne.__renderTarget=y;let ge=fe?y.depthTexture.image[0]:y.depthTexture.image;(!ne.__webglTexture||ge.width!==y.width||ge.height!==y.height)&&(ge.width=y.width,ge.height=y.height,y.depthTexture.needsUpdate=!0),fe?re(y.depthTexture,0):be(y.depthTexture,0);let ve=ne.__webglTexture,Q=Be(y),se=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,X=y.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===jn)_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,se,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,X,se,ve,0);else if(y.depthTexture.format===ii)_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,se,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,X,se,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(C){let y=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let fe=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),fe){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,fe.removeEventListener("dispose",ne)};fe.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=fe}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let fe=0;fe<6;fe++)He(y.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?He(y.__webglFramebuffer[0],C,0):He(y.__webglFramebuffer,C,0);else if(k){y.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[fe]),y.__webglDepthbuffer[fe]===void 0)y.__webglDepthbuffer[fe]=i.createRenderbuffer(),xt(y.__webglDepthbuffer[fe],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),xt(y.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(C,y,k){let fe=n.get(C);y!==void 0&&Ve(fe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&yt(C)}function wt(C){let y=C.texture,k=n.get(C),fe=n.get(y);C.addEventListener("dispose",B),N(C);let ne=C.textures,ge=C.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=y.version,a.memory.textures++),ge){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let se=0;se<y.mipmaps.length;se++)k.__webglFramebuffer[Q][se]=i.createFramebuffer()}else k.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)k.__webglFramebuffer[Q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let Q=0,se=ne.length;Q<se;Q++){let X=n.get(ne[Q]);X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_e(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let se=ne[Q];k.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let X=r.convert(se.format,se.colorSpace),A=r.convert(se.type),q=E(se.internalFormat,X,A,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),G=Be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,q,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ze(i.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Ve(k.__webglFramebuffer[Q][se],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,se);else Ve(k.__webglFramebuffer[Q],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);I(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,se=ne.length;Q<se;Q++){let X=ne[Q],A=n.get(X),q=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,A.__webglTexture),ze(q,X),Ve(k.__webglFramebuffer,C,X,i.COLOR_ATTACHMENT0+Q,q,0),I(X)&&w(q)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,fe.__webglTexture),ze(Q,y),y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Ve(k.__webglFramebuffer[se],C,y,i.COLOR_ATTACHMENT0,Q,se);else Ve(k.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,Q,0);I(y)?w(Q):y.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&yt(C)}function F(C){let y=C.textures;for(let k=0,fe=y.length;k<fe;k++){let ne=y[k];if(I(ne)&&ne.mipmapsAutoUpdate===!0){let ge=b(C),ve=n.get(ne).__webglTexture;t.bindTexture(ge,ve),w(ge),t.unbindTexture()}}}let st=[];function ot(C){if(C.samples>0){if(_e(C)===!1){let y=C.textures,k=C.width,fe=C.height,ne=i.COLOR_BUFFER_BIT,ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),Q=y.length>1;if(Q)for(let X=0;X<y.length;X++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let X=0;X<y.length;X++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[X]);let A=n.get(y[X]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,A,0)}i.blitFramebuffer(0,0,k,fe,0,0,k,fe,ne,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+X),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&st.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let X=0;X<y.length;X++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,ve.__webglColorRenderbuffer[X]);let A=n.get(y[X]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,A,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Be(C){return Math.min(s.maxSamples,C.samples)}function _e(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ye(C){let y=a.render.frame;f.get(C)!==y&&(f.set(C,y),C.update())}function Ne(C,y){let k=C.colorSpace,fe=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Ds&&k!==In&&(ht.getTransfer(k)===_t?(fe!==pn||ne!==dn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",k)),y}function We(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=te,this.getTextureUnits=oe,this.setTextureUnits=xe,this.setTexture2D=be,this.setTexture2DArray=Ie,this.setTexture3D=J,this.setTextureCube=re,this.rebindTextures=It,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=_e,this.dispose=Z}function H0(i,e){function t(n,s=In){let r,a=ht.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===pn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Ks||n===$s||n===js||n===Qs)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ea||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Na||n===er||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===$a||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===eo||n===tr||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:W0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kl=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,h=null,d=null,x=null,_=typeof XRWebGLBinding!="undefined",m=new zl,u={},T=t.getContextAttributes(),I=null,w=null,b=[],E=[],g=new qe,v=null,N=null,P=new rn;P.viewport=new it;let O=new rn;O.viewport=new it;let B=[P,O],W=new fa,R=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let be=b[ie];return be===void 0&&(be=new os,b[ie]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ie){let be=b[ie];return be===void 0&&(be=new os,b[ie]=be),be.getGripSpace()},this.getHand=function(ie){let be=b[ie];return be===void 0&&(be=new os,b[ie]=be),be.getHandSpace()};function ee(ie){let be=E.indexOf(ie.inputSource);if(be===-1)return;let Ie=b[be];Ie!==void 0&&(Ie.update(ie.inputSource,ie.frame,c||a),Ie.dispatchEvent({type:ie.type,data:ie.inputSource}))}function K(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ce);for(let ie=0;ie<b.length;ie++){let be=E[ie];be!==null&&(E[ie]=null,b[ie].disconnect(be))}R=null,Z=null,m.reset();for(let ie in u)delete u[ie];if(e.setRenderTarget(I),d=null,h=null,p=null,s=null,w=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(g.width,g.height,!1),N!==null){let ie=N.camera;ie.fov=N.fov,ie.zoom=N.zoom,ie.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ce),T.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,J=null,re=null;T.depth&&(re=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=T.stencil?ii:jn,J=T.stencil?Ni:Cn);let de={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(de),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new jt(h.textureWidth,h.textureHeight,{format:pn,type:dn,depthTexture:new ni(h.textureWidth,h.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ie={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new jt(d.framebufferWidth,d.framebufferHeight,{format:pn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(ie){for(let be=0;be<ie.removed.length;be++){let Ie=ie.removed[be],J=E.indexOf(Ie);J>=0&&(E[J]=null,b[J].disconnect(Ie))}for(let be=0;be<ie.added.length;be++){let Ie=ie.added[be],J=E.indexOf(Ie);if(J===-1){for(let de=0;de<b.length;de++)if(de>=E.length){E.push(Ie),J=de;break}else if(E[de]===null){E[de]=Ie,J=de;break}if(J===-1)break}let re=b[J];re&&re.connect(Ie)}}function V(ie,be){be===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(be.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let be=ie.near,Ie=ie.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),W.near=O.near=P.near=be,W.far=O.far=P.far=Ie,(R!==W.near||Z!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),R=W.near,Z=W.far),W.layers.mask=ie.layers.mask|6,P.layers.mask=W.layers.mask&-5,O.layers.mask=W.layers.mask&-3;let J=ie.parent,re=W.cameras;V(W,J);for(let de=0;de<re.length;de++)V(re[de],J);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&ie.isPerspectiveCamera&&(N={camera:ie,fov:ie.fov,zoom:ie.zoom}),te(ie,W,J)};function te(ie,be,Ie){Ie===null?ie.matrix.copy(be.matrixWorld):(ie.matrix.copy(Ie.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(be.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(be.projectionMatrix),ie.projectionMatrixInverse.copy(be.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Jr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ie){l=ie,h!==null&&(h.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(ie){return u[ie]};let oe=null;function xe(ie,be){if(f=be.getViewerPose(c||a),x=be,f!==null){let Ie=f.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let J=!1;Ie.length!==W.cameras.length&&(W.cameras.length=0,J=!0);for(let me=0;me<Ie.length;me++){let ze=Ie[me],Ge=null;if(d!==null)Ge=d.getViewport(ze);else{let at=p.getViewSubImage(h,ze);Ge=at.viewport,me===0&&(e.setRenderTargetTextures(w,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(w))}let Oe=B[me];Oe===void 0&&(Oe=new rn,Oe.layers.enable(me),Oe.viewport=new it,B[me]=Oe),Oe.matrix.fromArray(ze.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ze.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),me===0&&(W.matrix.copy(Oe.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),J===!0&&W.cameras.push(Oe)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let me=p.getDepthInformation(Ie[0]);me&&me.isValid&&me.texture&&m.init(me,s.renderState)}if(re&&re.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let me=0;me<Ie.length;me++){let ze=Ie[me].camera;if(ze){let Ge=u[ze];Ge||(Ge=new Vs,u[ze]=Ge);let Oe=p.getCameraImage(ze);Ge.sourceTexture=Oe}}}}for(let Ie=0;Ie<b.length;Ie++){let J=E[Ie],re=b[Ie];J!==null&&re!==void 0&&re.update(J,be,c||a)}oe&&oe(ie,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),x=null}let ke=new Oh;ke.setAnimationLoop(xe),this.setAnimationLoop=function(ie){oe=ie},this.dispose=function(){}}},q0=new ft,Yh=new Ke;Yh.set(-1,0,0,0,1,0,0,0,1);function Y0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Sl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,I,w){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),f(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),h(m,u),u.isMeshPhysicalMaterial&&d(m,u,w)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,T,I):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Yt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Yt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=e.get(u),I=T.envMap,w=T.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(w)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yh),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,I){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=I*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,T){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Yt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let T=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z0(i,e,t,n){let s={},r={};function a(T,I){let w=I.program;n.uniformBlockBinding(T,w,s[T.id])}function o(T,I){let w=s[T.id];w===void 0&&(x(T),w=l(T),s[T.id]=w,T.addEventListener("dispose",m));let b=I.program;n.updateUBOMapping(T,b);let E=e.render.frame;r[T.id]!==E&&(c(T),r[T.id]=E)}function l(T){let I=i.createBuffer(),w=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(T){let I=s[T.id],w=T.uniforms,b=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let E=0,g=w.length;E<g;E++){let v=w[E];if(Array.isArray(v))for(let N=0,P=v.length;N<P;N++)f(v[N],E,N,b);else f(v,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,I,w,b){if(h(T,I,w,b)===!0){let E=T.__offset,g=T.value;if(Array.isArray(g)){let v=0;for(let N=0;N<g.length;N++){let P=g[N],O=_(P,!0);p(P,T.__data,v),v+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,T.__data)}}function p(T,I,w){typeof T=="number"||typeof T=="boolean"?I[w]=T:T.isMatrix3?(I[w]=T.elements[0],I[w+1]=T.elements[1],I[w+2]=T.elements[2],I[w+3]=0,I[w+4]=T.elements[3],I[w+5]=T.elements[4],I[w+6]=T.elements[5],I[w+7]=0,I[w+8]=T.elements[6],I[w+9]=T.elements[7],I[w+10]=T.elements[8],I[w+11]=0):ArrayBuffer.isView(T)?I.set(T.subarray(0,I.length-w),w):T.toArray(I,w)}function h(T,I,w,b){let E=T.value,g=I+"_"+w;if(Array.isArray(E)){b[g]===void 0&&(b[g]=[]);let v=b[g],N=!1;for(let P=0;P<E.length;P++)d(E[P],v,P)===!0&&(N=!0);return N}return d(E,b,g)}function d(T,I,w){if(I[w]===void 0)return typeof T=="number"||typeof T=="boolean"?I[w]=T:ArrayBuffer.isView(T)?I[w]=T.slice():I[w]=T.clone(),!0;{let b=I[w];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return I[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(b.equals(T)===!1)return b.copy(T),!0}}return!1}function x(T){let I=T.uniforms,w=0,b=16;for(let g=0,v=I.length;g<v;g++){let N=Array.isArray(I[g])?I[g]:[I[g]];for(let P=0,O=N.length;P<O;P++){let B=N[P],W=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(I[g])||Array.isArray(B.value),Z=w;for(let K=0,ce=W.length;K<ce;K++){let V=W[K],te=_(V,R),oe=w%b,xe=oe%te.boundary,ke=oe+xe;w+=xe,ke!==0&&b-ke<te.storage&&(w+=b-ke),K===0&&(Z=w),w+=te.storage}let ee=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ee((w-Z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Z}}let E=w%b;return E>0&&(w+=b-E),T.__size=w,T.__cache={},this}function _(T,I){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",T),I===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(T){let I=T.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:u}}var J0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function K0(){return Bn===null&&(Bn=new cs(J0,16,16,xi,Rn),Bn.name="DFG_LUT",Bn.minFilter=Ut,Bn.magFilter=Ut,Bn.wrapS=Dn,Bn.wrapT=Dn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var ro=class{constructor(e={}){let{canvas:t=oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=dn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=d,m=new Set([Ta,wa,ba]),u=new Set([dn,Cn,_s,Ni,Ma,Sa]),T=new Uint32Array(4),I=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},b=null,E=null,g=[],v=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,B=null,W=null,R=null,Z=null;this._outputColorSpace=Ot;let ee=0,K=0,ce=null,V=-1,te=null,oe=new it,xe=new it,ke=null,ie=new et(0),be=0,Ie=t.width,J=t.height,re=1,de=null,Te=null,me=new it(0,0,Ie,J),ze=new it(0,0,Ie,J),Ge=!1,Oe=new Ci,at=new Qr,$e=!1,St=!1,Ve=new ft,xt=new D,He=new it,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function wt(){return ce===null?re:1}let F=n;function st(M,L){return t.getContext(M,L)}let ot,Be,_e,Ye,Ne,We,C,y,k,fe,ne,ge,ve,Q,se,X,A,q,G,he,le,pe,Ee;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",S,!1),F===null){let L="webgl2";if(F=st(L,M),F===null)throw st(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(M){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",S,!1),Je("WebGLRenderer: "+M.message),M}function Xe(){ot=new om(F),ot.init(),le=new H0(F,ot),Be=new Kp(F,ot,e,le),_e=new V0(F,ot),Be.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),W=F.createFramebuffer(),R=F.createFramebuffer(),Z=F.createFramebuffer(),Ye=new hm(F),Ne=new E0,We=new G0(F,ot,_e,Ne,Be,le,Ye),C=new am(P),y=new ud(F),pe=new Zp(F,y),k=new lm(F,y,Ye,pe),fe=new dm(F,k,y,pe,Ye),q=new um(F,Be,We),se=new $p(Ne),ne=new A0(P,C,ot,Be,pe,se),ge=new Y0(P,Ne),ve=new R0,Q=new U0(ot),A=new Yp(P,C,_e,fe,x,l),X=new k0(P,fe,Be),Ee=new Z0(F,Ye,Be,_e),G=new Jp(F,ot,Ye),he=new cm(F,ot,Ye),Ye.programs=ne.programs,P.capabilities=Be,P.extensions=ot,P.properties=Ne,P.renderLists=ve,P.shadowMap=X,P.state=_e,P.info=Ye}_!==dn&&(N=new pm(_,t.width,t.height,o,s,r));let ue=new kl(P,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=ot.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ot.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(M){M!==void 0&&(re=M,this.setSize(Ie,J,!1))},this.getSize=function(M){return M.set(Ie,J)},this.setSize=function(M,L,$=!0){if(ue.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=M,J=L,t.width=Math.floor(M*re),t.height=Math.floor(L*re),$===!0&&(t.style.width=M+"px",t.style.height=L+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Ie*re,J*re).floor()},this.setDrawingBufferSize=function(M,L,$){Ie=M,J=L,re=$,t.width=Math.floor(M*$),t.height=Math.floor(L*$),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(_===dn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(oe)},this.getViewport=function(M){return M.copy(me)},this.setViewport=function(M,L,$,H){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,L,$,H),_e.viewport(oe.copy(me).multiplyScalar(wt()).round())},this.getScissor=function(M){return M.copy(ze)},this.setScissor=function(M,L,$,H){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,L,$,H),_e.scissor(xe.copy(ze).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(M){_e.setScissorTest(Ge=M)},this.setOpaqueSort=function(M){de=M},this.setTransparentSort=function(M){Te=M},this.getClearColor=function(M){return M.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,$=!0){let H=0;if(M){let Y=!1;if(ce!==null){let Se=ce.texture.format;Y=m.has(Se)}if(Y){let Se=ce.texture.type,Pe=u.has(Se),Me=A.getClearColor(),Ae=A.getClearAlpha(),Ue=Me.r,Qe=Me.g,lt=Me.b;Pe?(T[0]=Ue,T[1]=Qe,T[2]=lt,T[3]=Ae,F.clearBufferuiv(F.COLOR,0,T)):(I[0]=Ue,I[1]=Qe,I[2]=lt,I[3]=Ae,F.clearBufferiv(F.COLOR,0,I))}else H|=F.COLOR_BUFFER_BIT}L&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",S,!1),A.dispose(),ve.dispose(),Q.dispose(),We.dispose(),Ne.dispose(),C.dispose(),fe.dispose(),k.dispose(),pe.dispose(),Ee.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",rt),ue.removeEventListener("sessionend",Tt),je.stop()};function Re(M){M.preventDefault(),yl("WebGLRenderer: Context Lost."),O=!0}function Fe(){yl("WebGLRenderer: Context Restored."),O=!1;let M=Ye.autoReset,L=X.enabled,$=X.autoUpdate,H=X.needsUpdate,Y=X.type;Xe(),Ye.autoReset=M,X.enabled=L,X.autoUpdate=$,X.needsUpdate=H,X.type=Y}function S(M){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function U(M){let L=M.target;L.removeEventListener("dispose",U),z(L)}function z(M){j(M),Ne.remove(M)}function j(M){let L=Ne.get(M).programs;L!==void 0&&(L.forEach(function($){ne.releaseProgram($)}),M.isShaderMaterial&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,$,H,Y,Se){L===null&&(L=yt);let Pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Me=Es(M,L,$,H,Y);_e.setMaterial(H,Pe);let Ae=$.index,Ue=1;if(H.wireframe===!0){if(Ae=k.getWireframeAttribute($),Ae===void 0)return;Ue=2}let Qe=$.drawRange,lt=$.attributes.position,Le=Qe.start*Ue,ct=(Qe.start+Qe.count)*Ue;Se!==null&&(Le=Math.max(Le,Se.start*Ue),ct=Math.min(ct,(Se.start+Se.count)*Ue)),Ae!==null?(Le=Math.max(Le,0),ct=Math.min(ct,Ae.count)):lt!=null&&(Le=Math.max(Le,0),ct=Math.min(ct,lt.count));let Lt=ct-Le;if(Lt<0||Lt===1/0)return;pe.setup(Y,H,Me,$,Ae);let At,bt=G;if(Ae!==null&&(At=y.get(Ae),bt=he,bt.setIndex(At)),Y.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*wt()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(Y.isLine){let Zt=H.linewidth;Zt===void 0&&(Zt=1),_e.setLineWidth(Zt*wt()),Y.isLineSegments?bt.setMode(F.LINES):Y.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else Y.isPoints?bt.setMode(F.POINTS):Y.isSprite&&bt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Zt=Y._multiDrawStarts,De=Y._multiDrawCounts,sn=Y._multiDrawCount,gt=Ae?y.get(Ae).bytesPerElement:1,yi=Ne.get(H).currentProgram.getUniforms();for(let Jt=0;Jt<sn;Jt++)yi.setValue(F,"_gl_DrawID",Jt),bt.render(Zt[Jt]/gt,De[Jt])}else if(Y.isInstancedMesh)bt.renderInstances(Le,Lt,Y.count);else if($.isInstancedBufferGeometry){let Zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,De=Math.min($.instanceCount,Zt);bt.renderInstances(Le,Lt,De)}else bt.render(Le,Lt)};function ae(M,L,$,H){B!==null&&M.isNodeMaterial&&B.setObject(H,M),$e===!0&&se.setState(M,$,!1),M.transparent===!0&&M.side===On&&M.forceSinglePass===!1?(M.side=Yt,M.needsUpdate=!0,ln(M,L,H),M.side=Fn,M.needsUpdate=!0,ln(M,L,H),M.side=On):ln(M,L,H)}this.compile=function(M,L,$=null){$===null&&($=M),B!==null&&B.renderStart(M,L,$),E=Q.get($),E.init(L),v.push(E),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),M!==$&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),St=this.localClippingEnabled,$e=se.init(this.clippingPlanes,St),$e===!0&&se.setGlobalState(this.clippingPlanes,L),B!==null&&X.render(E.state.shadowsArray,$,L);let H=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Se=Y.material;if(Se)if(Array.isArray(Se))for(let Pe=0;Pe<Se.length;Pe++){let Me=Se[Pe];ae(Me,$,L,Y),H.add(Me)}else ae(Se,$,L,Y),H.add(Se)}),E=v.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(M,L,$=null){let H=this.compile(M,L,$);return new Promise(Y=>{function Se(){if(H.forEach(function(Pe){let Ae=Ne.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Pe)}),H.size===0){Y(M);return}setTimeout(Se,10)}ot.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ye=null;function Ce(M){ye&&ye(M)}function rt(){je.stop()}function Tt(){je.start()}let je=new Oh;je.setAnimationLoop(Ce),typeof self!="undefined"&&je.setContext(self),this.setAnimationLoop=function(M){ye=M,ue.setAnimationLoop(M),M===null?je.stop():je.start()},ue.addEventListener("sessionstart",rt),ue.addEventListener("sessionend",Tt),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(M,L);let $=ue.enabled===!0&&ue.isPresenting===!0,H=N!==null&&(ce===null||$)&&N.begin(P,ce);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(L),L=ue.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,L,ce),E=Q.get(M,v.length),E.init(L),E.state.textureUnits=We.getTextureUnits(),v.push(E),Ve.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?at.setFromArrayCamera(L):Oe.setFromProjectionMatrix(Ve,_n,L.reversedDepth),St=this.localClippingEnabled,$e=se.init(this.clippingPlanes,St),b=ve.get(M,g.length),b.init(),g.push(b),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Pe=P.xr.getDepthSensingMesh();Pe!==null&&nt(Pe,L,-1/0,P.sortObjects)}nt(M,L,0,P.sortObjects),b.finish(),B!==null&&B.updateLights(E.state.lightsArray),P.sortObjects===!0&&b.sort(de,Te),It=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,It&&A.addToRenderList(b,M),this.info.autoReset===!0&&this.info.reset(),$e===!0&&se.beginShadows();let Y=E.state.shadowsArray;if(X.render(Y,M,L),$e===!0&&se.endShadows(),(H&&N.hasRenderPass())===!1){let Pe=b.opaque,Me=b.transmissive;if(E.setupLights(),L.isArrayCamera){let Ae=L.cameras;if(Me.length>0)for(let Ue=0,Qe=Ae.length;Ue<Qe;Ue++){let lt=Ae[Ue];Xt(Pe,Me,M,lt)}It&&A.render(M);for(let Ue=0,Qe=Ae.length;Ue<Qe;Ue++){let lt=Ae[Ue];mt(b,M,lt,lt.viewport)}}else Me.length>0&&Xt(Pe,Me,M,L),It&&A.render(M),mt(b,M,L)}ce!==null&&K===0&&(We.updateMultisampleRenderTarget(ce),We.updateRenderTargetMipmap(ce)),H&&N.end(P),M.isScene===!0&&M.onAfterRender(P,M,L),pe.resetDefaultState(),V=-1,te=null,v.pop(),v.length>0?(E=v[v.length-1],We.setTextureUnits(E.state.textureUnits),$e===!0&&se.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,B!==null&&B.renderEnd()};function nt(M,L,$,H){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Pe=L.isArrayCamera?at:Oe;if(!M.frustumCulled||M.intersectsFrustum(Pe)){H&&He.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ve);let Me=fe.update(M),Ae=M.material;Ae.visible&&b.push(M,Me,Ae,$,He.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Pe=L.isArrayCamera?at:Oe;if(!M.frustumCulled||M.intersectsFrustum(Pe)){let Me=fe.update(M),Ae=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),He.copy(Me.boundingSphere.center)),He.applyMatrix4(M.matrixWorld).applyMatrix4(Ve)),Array.isArray(Ae)){let Ue=Me.groups;for(let Qe=0,lt=Ue.length;Qe<lt;Qe++){let Le=Ue[Qe],ct=Ae[Le.materialIndex];ct&&ct.visible&&b.push(M,Me,ct,$,He.z,Le,L)}}else Ae.visible&&b.push(M,Me,Ae,$,He.z,null,L)}}}let Se=M.children;for(let Pe=0,Me=Se.length;Pe<Me;Pe++)nt(Se[Pe],L,$,H)}function mt(M,L,$,H){let{opaque:Y,transmissive:Se,transparent:Pe}=M;E.setupLightsView($),$e===!0&&se.setGlobalState(P.clippingPlanes,$),H&&_e.viewport(oe.copy(H)),Y.length>0&&gn(Y,L,$),Se.length>0&&gn(Se,L,$),Pe.length>0&&gn(Pe,L,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Xt(M,L,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Le=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new jt(1,1,{generateMipmaps:!0,type:Le?Rn:dn,minFilter:En,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Se=E.state.transmissionRenderTarget[H.id],Pe=H.viewport||oe;Se.setSize(Pe.z*P.transmissionResolutionScale,Pe.w*P.transmissionResolutionScale);let Me=P.getRenderTarget(),Ae=P.getActiveCubeFace(),Ue=P.getActiveMipmapLevel();P.setRenderTarget(Se),P.getClearColor(ie),be=P.getClearAlpha(),be<1&&P.setClearColor(16777215,.5),P.clear(),It&&A.render($);let Qe=P.toneMapping;P.toneMapping=yn;let lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),$e===!0&&se.setGlobalState(P.clippingPlanes,H),gn(M,$,H),We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ct=0,Lt=L.length;ct<Lt;ct++){let At=L[ct],{object:bt,geometry:Zt,material:De,group:sn}=At;if(De.side===On&&bt.layers.test(H.layers)){let gt=De.side;De.side=Yt,De.needsUpdate=!0,Pn(bt,$,H,Zt,De,sn),De.side=gt,De.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se))}P.setRenderTarget(Me,Ae,Ue),P.setClearColor(ie,be),lt!==void 0&&(H.viewport=lt),P.toneMapping=Qe}function gn(M,L,$){let H=L.isScene===!0?L.overrideMaterial:null;for(let Y=0,Se=M.length;Y<Se;Y++){let Pe=M[Y],{object:Me,geometry:Ae,group:Ue}=Pe,Qe=Pe.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),Me.layers.test($.layers)&&Pn(Me,L,$,Ae,Qe,Ue)}}function Pn(M,L,$,H,Y,Se){B!==null&&Y.isNodeMaterial&&B.setObject(M,Y),M.onBeforeRender(P,L,$,H,Y,Se),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(P,L,$,H,M,Se),Y.transparent===!0&&Y.side===On&&Y.forceSinglePass===!1?(Y.side=Yt,Y.needsUpdate=!0,P.renderBufferDirect($,L,H,Y,M,Se),Y.side=Fn,Y.needsUpdate=!0,P.renderBufferDirect($,L,H,Y,M,Se),Y.side=On):P.renderBufferDirect($,L,H,Y,M,Se),M.onAfterRender(P,L,$,H,Y,Se)}function si(M){let L=0;for(let $ of M)$.texture!==null&&L++;return L}function ln(M,L,$){L.isScene!==!0&&(L=yt);let H=Ne.get(M),Y=E.state.lights,Se=E.state.shadowsArray,Pe=Y.state.version,Me=ne.getParameters(M,Y.state,Se,L,$,E.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(Me),Ue=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=C.get(M.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",U),Ue=new Map,H.programs=Ue,H.programVariants=new Map);let lt=Ue.get(Ae);if(lt!==void 0){if(H.currentProgram===lt&&H.lightsStateVersion===Pe)return As(M,Me),lt}else Me.uniforms=ne.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,$,Me),M.onBeforeCompile(Me,P),lt=ne.acquireProgram(Me,Ae),Ue.set(Ae,lt),H.uniforms=Me.uniforms;let Le=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Le.clippingPlanes=se.uniform),As(M,Me),H.needsLights=Mu(M),H.lightsStateVersion=Pe,H.needsLights&&(Le.ambientLightColor.value=Y.state.ambient,Le.lightProbe.value=Y.state.probe,Le.sunLights.value=Y.state.sun,Le.sunLightShadows.value=Y.state.sunShadow,Le.directionalLights.value=Y.state.directional,Le.directionalLightShadows.value=Y.state.directionalShadow,Le.spotLights.value=Y.state.spot,Le.spotLightShadows.value=Y.state.spotShadow,Le.rectAreaLights.value=Y.state.rectArea,Le.ltc_1.value=Y.state.rectAreaLTC1,Le.ltc_2.value=Y.state.rectAreaLTC2,Le.pointLights.value=Y.state.point,Le.pointLightShadows.value=Y.state.pointShadow,Le.hemisphereLights.value=Y.state.hemi,Le.sunShadowMatrix.value=Y.state.sunShadowMatrix,Le.sunShadowCascade.value=Y.state.sunShadowCascade,Le.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Le.spotLightMatrix.value=Y.state.spotLightMatrix,Le.spotLightMap.value=Y.state.spotLightMap,Le.pointShadowMatrix.value=Y.state.pointShadowMatrix),H.numLightProbeGrids=si(E.state.lightProbeGridArray),H.currentProgram=lt,H.uniformsList=null,lt}function Hn(M,L,$,H,Y){let Se=Ne.get(M),Pe=Se.currentProgram.id+","+H+","+Y,Me=Se.programVariants.get(Pe);return Me===void 0?(Me=ln(M,L,$),Se.programVariants.set(Pe,Me)):(Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=H,Se.toneMapping=Y),Me}function Ts(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=vs.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function As(M,L){let $=Ne.get(M);$.outputColorSpace=L.outputColorSpace,$.batching=L.batching,$.batchingColor=L.batchingColor,$.instancing=L.instancing,$.instancingColor=L.instancingColor,$.instancingMorph=L.instancingMorph,$.skinning=L.skinning,$.morphTargets=L.morphTargets,$.morphNormals=L.morphNormals,$.morphColors=L.morphColors,$.morphTargetsCount=L.morphTargetsCount,$.numClippingPlanes=L.numClippingPlanes,$.numIntersection=L.numClipIntersection,$.vertexAlphas=L.vertexAlphas,$.vertexTangents=L.vertexTangents,$.toneMapping=L.toneMapping}function Es(M,L,$,H,Y){L.isScene!==!0&&(L=yt),We.resetTextureUnits();let Se=L.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,Me=ce===null?P.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ht.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ue=C.get(H.envMap||Pe,Ae),Qe=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!$.morphAttributes.position,ct=!!$.morphAttributes.normal,Lt=!!$.morphAttributes.color,At=yn;H.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(At=P.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Zt=bt!==void 0?bt.length:0,De=Ne.get(H),sn=E.state.lights;if($e===!0&&(St===!0||M!==te)){let Rt=M===te&&H.id===V;se.setState(H,M,Rt)}let gt=!1,yi=!1;H.version===De.__version?De.needsLights&&De.lightsStateVersion!==sn.state.version||Y.isBatchedMesh&&De.batching===!1||!Y.isBatchedMesh&&De.batching===!0||Y.isBatchedMesh&&De.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&De.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&De.instancing===!1||!Y.isInstancedMesh&&De.instancing===!0||Y.isSkinnedMesh&&De.skinning===!1||!Y.isSkinnedMesh&&De.skinning===!0||Y.isInstancedMesh&&De.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&De.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&De.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&De.instancingMorph===!1&&Y.morphTexture!==null||De.envMap!==Ue||H.fog===!0&&De.fog!==Se||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==se.numPlanes||De.numIntersection!==se.numIntersection)||De.vertexAlphas!==Qe||De.vertexTangents!==lt||De.morphTargets!==Le||De.morphNormals!==ct||De.morphColors!==Lt||De.morphTargetsCount!==Zt||De.numLightProbeGrids!==si(E.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==Me||De.toneMapping!==At)&&(yi=!0):(gt=!0,De.__version=H.version);let Jt=De.currentProgram;(gt===!0||yi===!0)&&(Jt=yi===!0?Hn(H,L,Y,Me,At):ln(H,L,Y),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Jt,De));let gr=!1,ri=!1,Mi=!1,pt=Jt.getUniforms(),qt=De.uniforms;if(_e.useProgram(Jt.program)&&(gr=!0,ri=!0,Mi=!0),H.id!==V&&(V=H.id,ri=!0),gr||te!==M){_e.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",M.projectionMatrix),pt.setValue(F,"viewMatrix",M.matrixWorldInverse);let Ht=pt.map.cameraPosition;Ht!==void 0&&Ht.setValue(F,xt.setFromMatrixPosition(M.matrixWorld)),Be.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,ri=!0,Mi=!0)}if(De.needsLights&&(sn.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",sn.state.sunShadowMap,We),sn.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",sn.state.directionalShadowMap,We),sn.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",sn.state.spotShadowMap,We),sn.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",sn.state.pointShadowMap,We)),Y.isSkinnedMesh){pt.setOptional(F,Y,"bindMatrix"),pt.setOptional(F,Y,"bindMatrixInverse");let Rt=Y.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),pt.setValue(F,"boneTexture",Rt.boneTexture,We))}Y.isBatchedMesh&&(pt.setOptional(F,Y,"batchingTexture"),pt.setValue(F,"batchingTexture",Y._matricesTexture,We),pt.setOptional(F,Y,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",Y._indirectTexture,We),pt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",Y._colorsTexture,We));let Sn=$.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&q.update(Y,$,Jt),(ri||De.receiveShadow!==Y.receiveShadow)&&(De.receiveShadow=Y.receiveShadow,pt.setValue(F,"receiveShadow",Y.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(qt.envMapIntensity.value=L.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=K0()),ri){if(pt.setValue(F,"toneMappingExposure",P.toneMappingExposure),De.needsLights&&yu(qt,Mi),Se&&H.fog===!0&&ge.refreshFogUniforms(qt,Se),ge.refreshMaterialUniforms(qt,H,re,J,E.state.transmissionRenderTarget[M.id]),De.needsLights&&De.numLightProbeGrids>0){let Rt=w,Ht=0;for(let Wn of E.state.lightProbeGridArray)Wn.texture!==null&&(Rt.textures[Ht]=Wn.texture,Rt.min[Ht]=Wn.boundingBox.min,Rt.max[Ht]=Wn.boundingBox.max,Rt.resolution[Ht]=Wn.resolution,Ht++);for(let Wn in Rt)Rt[Wn].length=Ht;qt.probesSH.value=Rt.textures,qt.probesMin.value=Rt.min,qt.probesMax.value=Rt.max,qt.probesResolution.value=Rt.resolution}vs.upload(F,Ts(De),qt,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(vs.upload(F,Ts(De),qt,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pt.setValue(F,"center",Y.center),pt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(F,"normalMatrix",Y.normalMatrix),pt.setValue(F,"modelMatrix",Y.matrixWorld),H.uniformsGroups!==void 0){let Rt=H.uniformsGroups;for(let Ht=0,Wn=Rt.length;Ht<Wn;Ht++){let ic=Rt[Ht];Ee.update(ic,Jt),Ee.bind(ic,Jt)}}return Jt}function yu(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Mu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(M,L,$){let H=Ne.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ne.get(M.texture).__webglTexture=L,Ne.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let $=Ne.get(M);$.__webglFramebuffer=L,$.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,$=0){ce=M,ee=L,K=$;let H=null,Y=!1,Se=!1;if(M){let Me=Ne.get(M);if(Me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),oe.copy(M.viewport),xe.copy(M.scissor),ke=M.scissorTest,_e.viewport(oe),_e.scissor(xe),_e.setScissorTest(ke),V=-1;return}else if(Me.__webglFramebuffer===void 0)We.setupRenderTarget(M);else if(Me.__hasExternalTextures)We.rebindTextures(M,Ne.get(M.texture).__webglTexture,Ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qe=M.depthTexture;if(Me.__boundDepthTexture!==Qe){if(Qe!==null&&Ne.has(Qe)&&(M.width!==Qe.image.width||M.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(M)}}let Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);let Ue=Ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[L])?H=Ue[L][$]:H=Ue[L],Y=!0):M.samples>0&&We.useMultisampledRTT(M)===!1?H=Ne.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?H=Ue[$]:H=Ue,oe.copy(M.viewport),xe.copy(M.scissor),ke=M.scissorTest}else oe.copy(me).multiplyScalar(re).floor(),xe.copy(ze).multiplyScalar(re).floor(),ke=Ge;if($!==0&&(H=W),_e.bindFramebuffer(F.FRAMEBUFFER,H)&&_e.drawBuffers(M,H),_e.viewport(oe),_e.scissor(xe),_e.setScissorTest(ke),Y){let Me=Ne.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,$)}else if(Se){let Me=L;for(let Ae=0;Ae<M.textures.length;Ae++){let Ue=Ne.get(M.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Ue.__webglTexture,$,Me)}}else if(M!==null&&$!==0){let Me=Ne.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,$)}V=-1};function nc(M){let L=Ne.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Be.textureFormatReadable(M.format),L.__typeReadable=Be.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,$,H,Y,Se,Pe,Me=0){if(!(M&&M.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){_e.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let Ue=M.textures[Me],Qe=Ue.format,lt=Ue.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let Le=nc(Ue);if(Le.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-H&&$>=0&&$<=M.height-Y&&F.readPixels(L,$,H,Y,le.convert(Qe),le.convert(lt),Se)}finally{let Ue=ce!==null?Ne.get(ce).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(M,L,$,H,Y,Se,Pe,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(L>=0&&L<=M.width-H&&$>=0&&$<=M.height-Y){_e.bindFramebuffer(F.FRAMEBUFFER,Ae);let Ue=M.textures[Me],Qe=Ue.format,lt=Ue.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let Le=nc(Ue);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,Se.byteLength,F.STREAM_READ),F.readPixels(L,$,H,Y,le.convert(Qe),le.convert(lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Lt=ce!==null?Ne.get(ce).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Lt);let At=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ch(F,At,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Se),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ct),F.deleteSync(At),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,$=0){let H=Math.pow(2,-$),Y=Math.floor(M.image.width*H),Se=Math.floor(M.image.height*H),Pe=L!==null?L.x:0,Me=L!==null?L.y:0;We.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Pe,Me,Y,Se),_e.unbindTexture()},this.copyTextureToTexture=function(M,L,$=null,H=null,Y=0,Se=0){let Pe,Me,Ae,Ue,Qe,lt,Le,ct,Lt,At=M.isCompressedTexture?M.mipmaps[Se]:M.image;if($!==null)Pe=$.max.x-$.min.x,Me=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,Ue=$.min.x,Qe=$.min.y,lt=$.isBox3?$.min.z:0;else{let pt=Math.pow(2,-Y);Pe=Math.floor(At.width*pt),Me=Math.floor(At.height*pt),M.isDataArrayTexture?Ae=At.depth:M.isData3DTexture?Ae=Math.floor(At.depth*pt):Ae=1,Ue=0,Qe=0,lt=0}H!==null?(Le=H.x,ct=H.y,Lt=H.z):(Le=0,ct=0,Lt=0);let bt=le.convert(L.format),Zt=le.convert(L.type),De;L.isData3DTexture?(We.setTexture3D(L,0),De=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(We.setTexture2DArray(L,0),De=F.TEXTURE_2D_ARRAY):(We.setTexture2D(L,0),De=F.TEXTURE_2D),_e.activeTexture(F.TEXTURE0),_e.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),_e.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_e.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let sn=_e.getParameter(F.UNPACK_ROW_LENGTH),gt=_e.getParameter(F.UNPACK_IMAGE_HEIGHT),yi=_e.getParameter(F.UNPACK_SKIP_PIXELS),Jt=_e.getParameter(F.UNPACK_SKIP_ROWS),gr=_e.getParameter(F.UNPACK_SKIP_IMAGES);_e.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),_e.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let ri=M.isDataArrayTexture||M.isData3DTexture,Mi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let pt=Ne.get(M),qt=Ne.get(L),Sn=Ne.get(pt.__renderTarget),Rt=Ne.get(qt.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Sn.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ht=0;Ht<Ae;Ht++)ri&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(M).__webglTexture,Y,lt+Ht),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,Se,Lt+Ht)),F.blitFramebuffer(Ue,Qe,Ue+Pe,Qe+Me,Le,ct,Le+Pe,ct+Me,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||Ne.has(M)){let pt=Ne.get(M),qt=Ne.get(L);_e.bindFramebuffer(F.READ_FRAMEBUFFER,R),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,Z);for(let Sn=0;Sn<Ae;Sn++)ri?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,Y,lt+Sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,Y),Mi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.__webglTexture,Se,Lt+Sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qt.__webglTexture,Se),Y!==0?F.blitFramebuffer(Ue,Qe,Ue+Pe,Qe+Me,Le,ct,Le+Pe,ct+Me,F.COLOR_BUFFER_BIT,F.NEAREST):Mi?F.copyTexSubImage3D(De,Se,Le,ct,Lt+Sn,Ue,Qe,Pe,Me):F.copyTexSubImage2D(De,Se,Le,ct,Ue,Qe,Pe,Me);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Mi?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(De,Se,Le,ct,Lt,Pe,Me,Ae,bt,Zt,At.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(De,Se,Le,ct,Lt,Pe,Me,Ae,bt,At.data):F.texSubImage3D(De,Se,Le,ct,Lt,Pe,Me,Ae,bt,Zt,At):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Se,Le,ct,Pe,Me,bt,Zt,At.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Se,Le,ct,At.width,At.height,bt,At.data):F.texSubImage2D(F.TEXTURE_2D,Se,Le,ct,Pe,Me,bt,Zt,At);_e.pixelStorei(F.UNPACK_ROW_LENGTH,sn),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,yi),_e.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,gr),Se===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(De),_e.unbindTexture()},this.initRenderTarget=function(M){Ne.get(M).__webglFramebuffer===void 0&&We.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?We.setTextureCube(M,0):M.isData3DTexture?We.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?We.setTexture2DArray(M,0):We.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){ee=0,K=0,ce=null,_e.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var _i={value:new qe(1,1)};tt.tonemapping_pars_fragment=tt.tonemapping_pars_fragment.replace("vec3 AgXToneMapping( vec3 color ) {",`uniform vec2 agxLook;
vec3 AgXToneMapping( vec3 color ) {`).replace("// v = agxLook(v, look);","if ( agxLook.x > 0.0 ) { color = pow( max( color, vec3( 0.0 ) ), vec3( agxLook.x ) ); float lw = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); color = lw + agxLook.y * ( color - lw ); }");var Mt=(i,e,t)=>new et().setRGB(i,e,t,Ot),or=2,$0=i=>i.map(e=>Object.assign({},e,{p:e.p.map(t=>t*or),w:e.w*or,h:e.h*or,P:e.P*or*or})),lr=i=>{let e=i/100,t=e<=66?255:329.7*Math.pow(e-60,-.1332),n=e<=66?99.47*Math.log(e)-161.12:288.12*Math.pow(e-60,-.0755),s=e>=66?255:e<=19?0:138.5*Math.log(e-10)-305.04,r=Mt(Math.min(255,Math.max(0,t))/255,Math.min(255,Math.max(0,n))/255,Math.min(255,Math.max(0,s))/255),a=Math.max(r.r,r.g,r.b);return[r.r/a,r.g/a,r.b/a]};var Vl=i=>$0([{p:[-.12,-.1,.62],w:.34,h:.34,P:12,c:lr(i)},{p:[-.44,-.14,.2],w:.1,h:.7,P:6,c:lr(i)},{p:[.44,-.02,.24],w:.1,h:.7,P:3.6,c:lr(i+300)},{p:[0,-.66,.14],w:.7,h:.4,P:1.6,c:lr(i)},{p:[.04,.4,.3],w:.42,h:.09,P:3.4,c:lr(i+500)}]),kn=["strawberry","mango","blueberry"],Gl=(i,e)=>({kind:"WAX",color:Mt(.965,.95,.93),under:i,opac:e,rough:.38,spec:.6,sheen:.18,irid:0,clearcoat:.3,ccRough:.3,frac:Mt(.985,.975,.96),inner:Mt(.96,.93,.9),fracRough:.62,whiten:.3}),Hl={band:[3600,9500],body:1200,q:1.6,snap:.7,crunch:1,core:{band:[2600,9e3],level:.8,kind:"bag"}},lo={strawberry:{label:"\u8349\u8393",dot:"#e03a2c",file:"v-strawberry.js",exposure:Math.pow(2,-.2),agx:[1.15,1.15],envSize:256,lights:Vl(5400),keyLight:1,room:{top:[.1,.105,.1],hor:[.11,.115,.11],bottom:[.05,.055,.05]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.1/.9254,.19/.6039,.16/.5478]},deskAvg:[.1,.19,.16],bg:{top:"#7fa392",bottom:"#8fb1a0"},frame:{d:.4,ty:.019,shift:-.05,coc:110},yaw:-.5,elev:27,shell:Gl(Mt(.88,.2,.14),.62),core:{kind:"WATER",color:Mt(.86,.1,.07),color2:Mt(.86,.1,.07),residue:Mt(.97,.955,.94),resK:.3,rough:.07,sss:Mt(1,.3,.2),sssK:.5,grain:.08,abs:[.018,.125,.145],scat:Mt(.92,.07,.03),scatK:.014,thru:1,tip:.35,caust:.8,shadow:[.75,.1,.07],grad:[1/54,0,0,.5],film:.22,seeds:1},feel:{depthMax:10,radius:11.5,om:10,ze:.34,sq:.15,strength:[.26,.52],detach:[1.2,1.85],spread:.78,rate:3.2},sound:Hl},mango:{label:"\u8292\u679C\u51B0\u6C99",dot:"#f3a218",file:"v-mango.js",exposure:Math.pow(2,-.2),agx:[1.15,1.15],lights:Vl(5200),keyLight:1,room:{top:[.1,.1,.1],hor:[.12,.115,.11],bottom:[.06,.055,.05]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.1/.9254,.14/.6039,.19/.5478]},deskAvg:[.1,.14,.19],bg:{top:"#7f8f9e",bottom:"#8e9dab"},frame:{d:.44,ty:.014,shift:-.05,coc:110},yaw:.3,elev:34,shell:Gl(Mt(.99,.66,.1),.55),core:{kind:"WATER",color:Mt(.97,.62,.08),color2:Mt(.97,.62,.08),residue:Mt(.97,.955,.93),resK:.3,rough:.06,sss:Mt(1,.6,.1),sssK:.5,grain:.06,abs:[.004,.028,.15],scat:Mt(.96,.6,.04),scatK:.026,thru:.9,caust:.6,shadow:[.8,.5,.1],film:1,slush:1,balls:[{p:[-15,13,-10,13],c:Mt(1,.6,.04)},{p:[14,12.5,-12,12.5],c:Mt(1,.64,.05)},{p:[-12,12,14,12],c:Mt(1,.66,.06)},{p:[16,13.5,11,13.5],c:Mt(.99,.57,.035)},{p:[1,17.5,1,10],c:Mt(1,.98,.92),k:1.5}]},feel:{depthMax:10.5,radius:12,om:9,ze:.3,sq:.17,strength:[.26,.5],detach:[1.2,1.85],spread:.8,rate:3.2},sound:Hl},blueberry:{label:"\u84DD\u8393",dot:"#3a3a78",file:"v-blueberry.js",exposure:Math.pow(2,-.1),agx:[1.18,1.15],lights:Vl(5600),keyLight:1,room:{top:[.09,.085,.085],hor:[.11,.1,.095],bottom:[.05,.045,.04]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.78,rough:.78,roughVar:.1,bump:.25,spec:.5,albedo:[.6/.9254,.45/.6039,.22/.5478]},deskAvg:[.6,.45,.22],bg:{top:"#d6c08a",bottom:"#dfcb99"},frame:{d:.36,ty:.019,shift:-.05,coc:110},yaw:0,elev:30,shell:Object.assign(Gl(Mt(.24,.24,.6),.5),{mark:[0,Math.cos(.55),Math.sin(.55),1]}),core:{kind:"WATER",color:Mt(.16,.12,.36),color2:Mt(.16,.12,.36),residue:Mt(.95,.95,.96),resK:.3,rough:.08,sss:Mt(.5,.3,1),sssK:.5,grain:.08,abs:[.13,.16,.07],scat:Mt(.1,.06,.26),scatK:.04,thru:1.2,film:.4,caust:.5,shadow:[.16,.1,.34],mark:[0,Math.cos(.55),Math.sin(.55),1],markCol:Mt(.05,.03,.05)},feel:{depthMax:9,radius:10.5,om:11,ze:.36,sq:.14,strength:[.26,.52],detach:[1.2,1.85],spread:.78,rate:3.2},sound:Hl}};var mn=Math.PI/180,Wl=2*Math.atan(18/100)/mn,Zh=i=>i.spread?Math.min(12,1/Math.pow(Math.sin(i.spread*Math.PI/360),2)):1,cr=i=>new D(i[0],i[2],-i[1]),co=i=>{let e=parseInt(i.slice(1),16);return new D((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)},j0="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Q0=`
uniform sampler2D tIn; uniform vec2 uDir; uniform vec2 uRad; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  float r = vUv.x < 0.5 ? uRad.x : uRad.y;
  vec2 d = uDir * uTexel * r;
  // keep each half's samples inside it
  float lo = vUv.x < 0.5 ? 0.0 : 0.5, hi = lo + 0.5;
  vec4 s = texture2D(tIn, vUv) * 0.2270270270;
  vec2 a = vUv + d * 1.3846153846, b = vUv - d * 1.3846153846, c = vUv + d * 3.2307692308, e = vUv - d * 3.2307692308;
  a.x = clamp(a.x, lo + uTexel.x, hi - uTexel.x); b.x = clamp(b.x, lo + uTexel.x, hi - uTexel.x);
  c.x = clamp(c.x, lo + uTexel.x, hi - uTexel.x); e.x = clamp(e.x, lo + uTexel.x, hi - uTexel.x);
  s += (texture2D(tIn, a) + texture2D(tIn, b)) * 0.3162162162;
  s += (texture2D(tIn, c) + texture2D(tIn, e)) * 0.0702702703;
  gl_FragColor = s;
}`,eg=`
uniform vec2 uShear; uniform mat4 uFrame;
varying float vH;
`,tg=`
  vec4 fp = uFrame * vec4(wp, 1.0);
  vH = fp.y;
  fp.xz -= fp.y * uShear;
  gl_Position = projectionMatrix * vec4(fp.x, -fp.z, -fp.y, 1.0);
`,ng=`
uniform float uOpacity, uHeightMax, uContact;
varying float vH;
varying float vCastA;
void main(){
  float a = uOpacity * vCastA;
  if (uContact > 0.5) { float t = clamp(1.0 - vH / uHeightMax, 0.0, 1.0); a *= t * t; }
  gl_FragColor = vec4(a, a, a, 1.0);
}`;function Xl(){return{uShear:{value:new qe},uFrame:{value:new ft},uOpacity:{value:1},uHeightMax:{value:.03},uContact:{value:0}}}function ql(i,e,t){return new on({uniforms:t,vertexShader:eg+i+`
varying float vCastA;
void main(){
 vCastA = 1.0;
`+e+tg+"}",fragmentShader:ng,blending:ma,blendEquation:ga,blendSrc:Ys,blendDst:Ys,depthTest:!1,depthWrite:!1,side:2})}var ho=class{constructor(e){let t=new ro({canvas:e,antialias:!0,alpha:!1,powerPreference:"default",stencil:!1});if(!t.capabilities.isWebGL2)throw new Error("WebGL2 required");t.toneMapping=Zs,t.outputColorSpace=Ot,this.renderer=t,this.scene=new Ei,this.camera=new rn(Wl,1,.02,12),this.holder=new Kn,this.scene.add(this.holder),this.pmrem=new ys(t),this.env=null,this.elev=30,this.zoom=1,this.frame={d:.62,ty:.022,shift:-.06,coc:120},this.size=new qe(1,1),this.dpr=1,this._fs=new Pt(new Un(2,2),null),this._fs.frustumCulled=!1,this._fsScene=new Ei,this._fsScene.add(this._fs),this._fsCam=new Ii(-1,1,1,-1,0,1);let n={minFilter:Ut,magFilter:Ut,depthBuffer:!1};this.shA=new jt(512,256,n),this.shB=new jt(512,256,n),this.shHalf={contact:.115,key:.17},this.shBlur=new qe(1.6,4.2),this.shCam=new Ii(-1,1,1,-1,-1,1),this._blur=new on({uniforms:{tIn:{value:null},uDir:{value:new qe},uRad:{value:this.shBlur},uTexel:{value:new qe(1/512,1/256)}},vertexShader:j0,fragmentShader:Q0,depthTest:!1,depthWrite:!1}),this.keyShear=new qe,this.casters=[],this._makeBackdrop(),this.ground=null}setSize(e,t){let n=Math.min(window.devicePixelRatio||1,2,Math.sqrt(2e6/Math.max(1,e*t))),s=parseFloat((window.location.search.match(/[?&]dpr=([\d.]+)/)||[])[1]);s>0&&(n=Math.max(.25,Math.min(2,s))),this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.size.set(e,t),this.dpr=n,this.backdrop.material.uniforms.uRes.value.set(e*n,t*n),this.ground&&this.ground.material.userData.u.uRes.value.set(e*n,t*n),this.updateCamera()}updateCamera(){let e=this.camera,t=this.size.x,n=this.size.y,s=this.frame,r=t/n,a=.5,o=Wl;r>a&&(o=2*Math.atan(Math.tan(Wl*mn/2)*a/r)/mn);let l=this.elev*mn,c=new D(0,s.ty,0),f=new D(0,Math.sin(l),Math.cos(l)),p=s.d/this.zoom;e.position.copy(c).addScaledVector(f,p),e.up.set(0,1,0),e.lookAt(c),e.fov=o,e.aspect=r,e.updateProjectionMatrix(),e.projectionMatrix.elements[9]=2*s.shift,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(!0),this.focusDist=p,this.coc=s.coc*this.zoom}buildEnv(e){let t=new Ei,n=e.room,s=new Pt(new Gs(5,48,24),new on({side:Yt,depthWrite:!1,uniforms:{top:{value:new D(...n.top)},hor:{value:new D(...n.hor)},bot:{value:new D(...n.bottom)}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top, hor, bot; varying vec3 vD; void main(){ float y = vD.y; vec3 c = y > 0.0 ? mix(hor, top, smoothstep(0.0, 0.7, y)) : mix(hor, bot, smoothstep(0.0, 0.25, -y)); gl_FragColor = vec4(c, 1.0); }"}));t.add(s);let r=new D(0,this.frame.ty,0);for(let o of e.lights){let l=cr(o.p).sub(r),c=o.P*Zh(o)/(Math.PI*o.w*o.h),f=new Pt(new Un(o.w,o.h),new ti({color:new et(o.c[0]*c,o.c[1]*c,o.c[2]*c),toneMapped:!1}));f.position.copy(l),f.lookAt(0,0,0),t.add(f)}{let o=this.deskRadiance(e),l=new Pt(new Un(8,8),new ti({color:new et(o.x,o.y,o.z),toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.y=-this.frame.ty,t.add(l)}let a=this.env;return this.env=this.pmrem.fromScene(t,0,.004,12,{size:e.envSize||256}),t.traverse(o=>{o.isMesh&&(o.geometry.dispose(),o.material.dispose())}),a&&a.dispose(),this.env.texture}deskRadiance(e){let t=e.deskAvg,n=new D(...e.room.top).multiplyScalar(.8);for(let s of e.lights){let r=cr(s.p),a=r.lengthSq(),o=r.y/Math.sqrt(a),l=s.P/(Math.PI*a)*o/Math.PI;n.x+=s.c[0]*l,n.y+=s.c[1]*l,n.z+=s.c[2]*l}return new D(t[0]*n.x,t[1]*n.y,t[2]*n.z).multiplyScalar(.5)}_makeBackdrop(){let e=new on({uniforms:{uTop:{value:new D},uBot:{value:new D},uRes:{value:new qe(1,1)}},vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
        uniform vec3 uTop, uBot; uniform vec2 uRes;
        float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          vec2 s = gl_FragCoord.xy / uRes;
          vec3 c = mix(uBot, uTop, smoothstep(0.0, 1.0, s.y));
          c += (rnd(gl_FragCoord.xy) - 0.5) / 255.0;
          gl_FragColor = linearToOutputTexel(vec4(sRGBTransferEOTF(vec4(c, 1.0)).rgb, 1.0));
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),t=new Pt(new Un(2,2),e);t.frustumCulled=!1,t.renderOrder=-10,this.backdrop=t,this.scene.add(t)}makeGround(e,t){this.ground&&(this.scene.remove(this.ground),this.ground.geometry.dispose(),this.ground.material.dispose());let n=e.desk,s=e.bg,r=n.kind==="sweep"?sg(2.4):ig(),a=new us({color:16777215,roughness:n.rough,metalness:0,envMap:this.env.texture,dithering:!0}),o=e.lights.length,l=this.frame.ty,c={tDesk:{value:t},uTile:{value:1/n.tile},uRot:{value:new qe(Math.cos(n.rot*mn),Math.sin(n.rot*mn))},uBump:{value:n.bump},uRoughBase:{value:n.rough},uRoughVar:{value:n.roughVar},uSpec:{value:n.spec},uLPos:{value:e.lights.map(x=>cr(x.p))},uLCol:{value:e.lights.map(x=>new D(x.c[0],x.c[1],x.c[2]).multiplyScalar(x.P*Zh(x)*(n.gain||1)/Math.PI))},uLDir:{value:e.lights.map(x=>cr(x.p).sub(new D(0,l,0)).normalize().negate())},uLSpread:{value:e.lights.map(x=>x.spread?Math.cos(x.spread*mn/2):-2)},uAmbient:{value:new D(...e.room.top).multiplyScalar(.85).add(new D(...e.room.hor).multiplyScalar(.15))},uAlbedo:{value:new D(...n.albedo||[1,1,1])},tSh:{value:this.shA.texture},uShHalf:{value:new qe(this.shHalf.contact,this.shHalf.key)},uShTint:this.shTint=this.shTint||{value:new D},uShStr:{value:e.shadowStr||.85},uConStr:{value:e.contactStr||.85},uKeyIdx:{value:e.keyLight||0},uFocus:{value:.6},uCoc:{value:120},uBgTop:{value:co(s.top)},uBgBot:{value:co(s.bottom)},uRes:{value:new qe(1,1)},uFade:{value:new qe(n.fade0||.32,n.fade1||1.2)}};a.userData.u=c,a.defines={NL:o},a.onBeforeCompile=x=>{Object.assign(x.uniforms,c),x.uniforms.agxLook=_i,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN; varying vec2 vDuv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal); vDuv = uv;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vW; varying vec3 vWN; varying vec2 vDuv;
          uniform sampler2D tDesk, tSh;
          uniform float uTile, uBump, uRoughBase, uRoughVar, uSpec, uShStr, uConStr, uFocus, uCoc;
          uniform int uKeyIdx;
          uniform vec2 uRot, uRes, uFade, uShHalf; uniform vec3 uAmbient, uBgTop, uBgBot, uAlbedo, uShTint;
          uniform vec3 uLPos[NL], uLCol[NL], uLDir[NL]; uniform float uLSpread[NL];
          // atlas: contact in the left half, key light in the right half
          float shAt(float half_, float side) {
            vec2 q = vec2(vW.x, -vW.z) / (2.0 * half_) + 0.5;
            if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return 0.0;
            return texture2D(tSh, vec2(q.x * 0.5 + side * 0.5, q.y)).r;
          }`).replace("#include <map_fragment>",`
          vec2 duv = vec2(uRot.x * vDuv.x - uRot.y * vDuv.y, uRot.y * vDuv.x + uRot.x * vDuv.y) * uTile;
          float zv = vViewPosition.z;
          float coc = abs(zv - uFocus) / zv * uCoc * (uRes.y / 1600.0);
          coc *= 0.35;
          float lodB = min(4.0, log2(max(1.0, coc)));
          vec4 dk = texture2D(tDesk, duv, lodB);
          diffuseColor.rgb *= dk.rgb * uAlbedo;
          vec2 tx = vec2(1.0 / float(textureSize(tDesk, 0).x), 0.0) * max(1.0, coc);
          float hx = texture2D(tDesk, duv + tx.xy, lodB).a - texture2D(tDesk, duv - tx.xy, lodB).a;
          float hy = texture2D(tDesk, duv + tx.yx, lodB).a - texture2D(tDesk, duv - tx.yx, lodB).a;
          hx /= max(1.0, coc); hy /= max(1.0, coc);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(uRoughBase + (0.5 - dk.a) * uRoughVar + lodB * 0.04, 0.05, 1.0);`).replace("#include <normal_fragment_maps>",`
          vec3 nW = normalize(vWN);
          vec3 tW = normalize(vec3(1.0, 0.0, 0.0) - nW * nW.x);
          vec3 bW = cross(nW, tW);
          vec2 gD = vec2(uRot.x * hx + uRot.y * hy, -uRot.y * hx + uRot.x * hy);
          nW = normalize(nW - (gD.x * tW + gD.y * bW) * uBump);
          normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);`).replace("#include <lights_fragment_maps>",`
          #include <lights_fragment_maps>
          float con = 1.0 - shAt(uShHalf.x, 0.0) * uConStr;
          iblIrradiance = PI * uAmbient * con;
          radiance *= uSpec * mix(1.0, con, 0.8);`).replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          {
            vec3 dd = vec3(0.0);
            float keySh = 1.0 - shAt(uShHalf.y, 1.0) * uShStr;
            for (int i = 0; i < NL; i++) {
              vec3 Lv = uLPos[i] - vW; float d2 = dot(Lv, Lv); vec3 Ld = Lv * inversesqrt(d2);
              float cs = max(dot(nW, Ld), 0.0), cl = max(dot(-Ld, uLDir[i]), 0.0);
              float spread = uLSpread[i] > -1.5 ? smoothstep(uLSpread[i] - 0.10, uLSpread[i] + 0.02, cl) : 1.0;
              vec3 vis = i == uKeyIdx ? mix(uShTint, vec3(1.0), keySh) : vec3(1.0);   // a clear gel lets coloured light through
              dd += uLCol[i] * cs * cl * spread * vis / d2;
            }
            reflectedLight.directDiffuse += diffuseColor.rgb * RECIPROCAL_PI * dd * mix(1.0, con, 0.75);
          }`).replace("#include <aomap_fragment>","").replace("#include <colorspace_fragment>",`
          #include <colorspace_fragment>
          {
            vec2 s = gl_FragCoord.xy / uRes;
            vec3 bg = mix(uBgBot, uBgTop, smoothstep(0.0, 1.0, s.y));
            float fade = smoothstep(uFade.x, uFade.y, length(vW.xz));
            bg = linearToOutputTexel(vec4(sRGBTransferEOTF(vec4(bg, 1.0)).rgb, 1.0)).rgb;
            gl_FragColor.rgb = mix(gl_FragColor.rgb, bg, fade);
          }`)},a.customProgramCacheKey=()=>"desk"+o,t.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),t.needsUpdate=!0;let f=new Pt(r,a);f.renderOrder=-5,this.ground=f,this.scene.add(f),c.uRes.value.set(this.size.x*this.dpr,this.size.y*this.dpr);let p=this.backdrop.material.uniforms;p.uTop.value.copy(co(s.top)),p.uBot.value.copy(co(s.bottom));let h=e.lights[e.keyLight||0],d=cr(h.p).sub(new D(0,l,0)).normalize();return this.keyShear.set(d.x/d.y,d.z/d.y),f}renderShadows(){let e=this.renderer,t=[];for(let l of this.casters)l.mesh.visible&&(t.push([l.mesh,l.mesh.material]),l.mesh.material=l.caster);let n=[this.backdrop.visible,this.ground?this.ground.visible:!1];this.backdrop.visible=!1,this.ground&&(this.ground.visible=!1);let s=e.toneMapping;e.toneMapping=yn;let r=this.shA;e.setRenderTarget(r),e.setClearColor(0,1),e.clear(),e.autoClear=!1;let a=this.shCam;a.position.set(0,0,0),a.quaternion.identity(),a.updateMatrixWorld(!0);let o=[[this.shHalf.contact,1,null],[this.shHalf.key,0,this.keyShear]];for(let l=0;l<2;l++){let[c,f,p]=o[l];a.left=-c,a.right=c,a.top=c,a.bottom=-c,a.updateProjectionMatrix(),r.viewport.set(l*256,0,256,256);for(let[h]of t){let d=h.material.uniforms;d.uShear.value.copy(p||new qe),d.uFrame.value.identity(),d.uContact.value=f,d.uHeightMax.value=.03,h.material.uniformsNeedUpdate=!0}e.setRenderTarget(r),e.render(this.scene,a)}r.viewport.set(0,0,512,256),e.autoClear=!0;for(let[l,c]of t)l.material=c;this.backdrop.visible=n[0],this.ground&&(this.ground.visible=n[1]),this._fs.material=this._blur,this._blur.uniforms.tIn.value=this.shA.texture,this._blur.uniforms.uDir.value.set(1,0),e.setRenderTarget(this.shB),e.render(this._fsScene,this._fsCam),this._blur.uniforms.tIn.value=this.shB.texture,this._blur.uniforms.uDir.value.set(0,1),e.setRenderTarget(this.shA),e.render(this._fsScene,this._fsCam),e.setRenderTarget(null),e.toneMapping=s}};function ig(){let t=[],n=[],s=[],r=[];for(let o=0;o<=8;o++)for(let l=0;l<=8;l++){let c=-3.2+6.4*l/8,f=-3.2+2*3.2*o/8;t.push(c,0,f),s.push(0,1,0),n.push(c,-f)}for(let o=0;o<8;o++)for(let l=0;l<8;l++){let c=o*9+l,f=c+1,p=c+8+1,h=p+1;r.push(c,p,f,f,p,h)}let a=new Qt;return a.setAttribute("position",new Et(t,3)),a.setAttribute("normal",new Et(s,3)),a.setAttribute("uv",new Et(n,2)),a.setIndex(r),a}function sg(i){let e=[],t=.11*i,n=.09*i;for(let d of[-3.2,-1.2,-.6,-.2,0,.06*i,t])e.push([d,0]);for(let d=1;d<=24;d++){let x=Math.PI/2*d/24;e.push([t+n*Math.sin(x),n*(1-Math.cos(x))])}for(let d of[n+.4,n+3.2])e.push([t+n,d]);let s=3.2,r=8,a=[],o=[],l=[],c=[],f=[0];for(let d=1;d<e.length;d++)f.push(f[d-1]+Math.hypot(e[d][0]-e[d-1][0],e[d][1]-e[d-1][1]));let p=f[4];for(let d=0;d<e.length;d++){let[x,_]=e[d],m=e[Math.max(0,d-1)],u=e[Math.min(e.length-1,d+1)],T=u[0]-m[0],I=u[1]-m[1],w=Math.hypot(T,I)||1,b=-I/w,E=T/w;for(let g=0;g<=r;g++){let v=-s+2*s*g/r;a.push(v,_,-x),l.push(0,E,-b),o.push(v,f[d]-p)}}for(let d=0;d<e.length-1;d++)for(let x=0;x<r;x++){let _=d*(r+1)+x,m=_+1,u=_+r+1,T=u+1;c.push(_,m,u,m,T,u)}let h=new Qt;return h.setAttribute("position",new Et(a,3)),h.setAttribute("normal",new Et(l,3)),h.setAttribute("uv",new Et(o,2)),h.setIndex(c),h}function rg(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n.buffer}function ag(i){let e=new DataView(i);if(e.getUint32(0,!0)!==1179937895)throw new Error("not a GLB");let t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),s=20+t+8;return{json:n,bin:i,binOff:s}}function Yl(i,e){let t=i.json.accessors[e],n=i.json.bufferViews[t.bufferView],s={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[t.type],r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[t.componentType],a=(n.byteStride||s*r.BYTES_PER_ELEMENT)/r.BYTES_PER_ELEMENT,o=new r(i.bin,i.binOff+(n.byteOffset||0),(t.count-1)*a+s),l=new Float32Array(t.count*s),c=t.normalized?r===Int16Array?1/32767:r===Int8Array?1/127:r===Uint8Array?1/255:1:1;for(let f=0;f<t.count;f++)for(let p=0;p<s;p++){let h=o[f*a+p]*c;t.normalized&&h<-1&&(h=-1),l[f*s+p]=h}return{data:l,count:t.count,comps:s}}function Jh(i,e){let t=i.json.nodes.findIndex(h=>h.name===e);if(t<0)return null;let n=i.json.nodes[t],s=i.json.meshes[n.mesh].primitives[0],r=Yl(i,s.attributes.POSITION).data,a=n.translation||[0,0,0],o=(n.scale||[1,1,1])[0];for(let h=0;h<r.length;h+=3)r[h]=r[h]*o+a[0],r[h+1]=r[h+1]*o+a[1],r[h+2]=r[h+2]*o+a[2];let l=i.json.accessors[s.indices],c=i.json.bufferViews[l.bufferView],f=new Uint16Array(i.bin,i.binOff+(c.byteOffset||0),l.count).slice(),p={P:r,I:f,n:r.length/3};if(s.attributes.NORMAL!=null&&(p.N=Yl(i,s.attributes.NORMAL).data),s.attributes._DATA!=null){let h=i.json.accessors[s.attributes._DATA],d=i.json.bufferViews[h.bufferView];p.D=new Uint8Array(i.bin,i.binOff+(d.byteOffset||0),h.count*4).slice()}return s.attributes.COLOR_0!=null&&(p.C=Yl(i,s.attributes.COLOR_0).data),p}function og(i,e){let t=new Float32Array(i.length);for(let n=0;n<e.length;n+=3){let s=e[n]*3,r=e[n+1]*3,a=e[n+2]*3,o=i[r]-i[s],l=i[r+1]-i[s+1],c=i[r+2]-i[s+2],f=i[a]-i[s],p=i[a+1]-i[s+1],h=i[a+2]-i[s+2],d=l*h-c*p,x=c*f-o*h,_=o*p-l*f;for(let m of[s,r,a])t[m]+=d,t[m+1]+=x,t[m+2]+=_}for(let n=0;n<t.length;n+=3){let s=Math.hypot(t[n],t[n+1],t[n+2])||1;t[n]/=s,t[n+1]/=s,t[n+2]/=s}return t}var lg=(i,e,t)=>Math.sin(i*900+1.7)*Math.sin(e*760+.3)+.5*Math.sin(t*1300+i*400+2.1);function Kh(i){let e=ag(rg(i)),t=e.json.extras||{},n=Jh(e,"base"),s=n.P,r=n.I,a=n.n,o=og(s,r),l=new Int32Array(a),c=new Float32Array(a),f=new Float32Array(a);for(let J=0;J<a;J++)l[J]=n.D[J*4],c[J]=n.D[J*4+1]/60,f[J]=n.D[J*4+2]/50/1e3;let p=0;for(let J=0;J<a;J++)l[J]!==255&&l[J]+1>p&&(p=l[J]+1);let h=new Map;function d(J){let re="v"+J,de=h.get(re);return de||(de={p:[s[J*3],s[J*3+1],s[J*3+2]],n:[o[J*3],o[J*3+1],o[J*3+2]],t:f[J],b:!1,lean:null},h.set(re,de)),re}function x(J,re){let de=Math.min(J,re),Te=Math.max(J,re),me="e"+de+"_"+Te;if(!h.has(me)){let ze=c[de],Ge=c[Te],Oe=ze/(ze+Ge),at=[0,1,2].map(st=>s[de*3+st]+Oe*(s[Te*3+st]-s[de*3+st])),$e=[0,1,2].map(st=>o[de*3+st]+Oe*(o[Te*3+st]-o[de*3+st])),St=Math.hypot($e[0],$e[1],$e[2])||1;$e=$e.map(st=>st/St);let Ve=l[de]<l[Te]?de:Te,xt=Ve===de?Te:de,He=[0,1,2].map(st=>s[xt*3+st]-s[Ve*3+st]),yt=He[0]*$e[0]+He[1]*$e[1]+He[2]*$e[2];He=He.map((st,ot)=>st-yt*$e[ot]);let It=Math.hypot(He[0],He[1],He[2])||1,wt=f[de]+Oe*(f[Te]-f[de]),F=.45*lg(at[0],at[1],at[2])*wt;h.set(me,{p:at,n:$e,t:wt,b:!0,lean:He.map(st=>st/It*F)})}return me}function _(J,re,de,Te){let me="t"+J;if(!h.has(me)){let ze=h.get(re),Ge=h.get(de),Oe=h.get(Te),at=[0,1,2].map(Ve=>(ze.p[Ve]+Ge.p[Ve]+Oe.p[Ve])/3),$e=[0,1,2].map(Ve=>ze.n[Ve]+Ge.n[Ve]+Oe.n[Ve]),St=Math.hypot($e[0],$e[1],$e[2])||1;$e=$e.map(Ve=>Ve/St),h.set(me,{p:at,n:$e,t:(ze.t+Ge.t+Oe.t)/3,b:!0,lean:null})}return me}let m=[];for(let J=0;J<p;J++)m.push([]);let u=(J,re,de,Te)=>{J!==255&&m[J].push([re,de,Te])};for(let J=0;J<r.length;J+=3){let re=r[J],de=r[J+1],Te=r[J+2],me=l[re],ze=l[de],Ge=l[Te];if(me===ze&&ze===Ge){u(me,d(re),d(de),d(Te));continue}if(me!==ze&&ze!==Ge&&me!==Ge){let Ve=x(re,de),xt=x(de,Te),He=x(Te,re),yt=_(J,Ve,xt,He);u(me,d(re),Ve,yt),u(me,d(re),yt,He),u(ze,Ve,d(de),xt),u(ze,Ve,xt,yt),u(Ge,He,yt,xt),u(Ge,He,xt,d(Te));continue}if(me===Ge){let Ve=re;re=Te,Te=de,de=Ve}else if(ze===Ge){let Ve=re;re=de,de=Te,Te=Ve}let Oe=l[re],at=l[Te],$e=x(re,Te),St=x(de,Te);u(Oe,d(re),d(de),St),u(Oe,d(re),St,$e),u(at,$e,St,d(Te))}let T=[],I=[],w=[],b=[],E=[],g=[],v=[],N=new Map,P=new D;for(let J=0;J<p;J++){let re=m[J];if(!re.length){v.push(null);continue}let de=new Map,Te=[],me=X=>{let A=de.get(X);return A===void 0&&(A=Te.length,de.set(X,A),Te.push(X)),A},ze=re.map(X=>[me(X[0]),me(X[1]),me(X[2])]),Ge=Te.length,Oe=new Set;for(let X of ze)for(let A=0;A<3;A++)Oe.add(X[A]+","+X[(A+1)%3]);let at=[];for(let X of ze)for(let A=0;A<3;A++){let q=X[A],G=X[(A+1)%3];Oe.has(G+","+q)||at.push([q,G])}let $e=0,St=0,Ve=0,xt=0,He=0,yt=0,It=0;for(let X of ze){let A=h.get(Te[X[0]]).p,q=h.get(Te[X[1]]).p,G=h.get(Te[X[2]]).p,he=q[0]-A[0],le=q[1]-A[1],pe=q[2]-A[2],Ee=G[0]-A[0],Xe=G[1]-A[1],ue=G[2]-A[2],Re=le*ue-pe*Xe,Fe=pe*Ee-he*ue,S=he*Xe-le*Ee,U=Math.hypot(Re,Fe,S)/2;xt+=U,He+=Re,yt+=Fe,It+=S,$e+=U*(A[0]+q[0]+G[0])/3,St+=U*(A[1]+q[1]+G[1])/3,Ve+=U*(A[2]+q[2]+G[2])/3}let wt=[$e/xt,St/xt,Ve/xt],F=Math.hypot(He,yt,It)||1,st=[He/F,yt/F,It/F],ot=new Map;for(let[X,A]of at)ot.set(X,A);let Be=0;{let X=new Set;for(let[A]of at){if(X.has(A))continue;Be++;let q=A,G=0;for(;!X.has(q)&&G++<1e5&&(X.add(q),q=ot.get(q),q!==void 0););}}let _e=Be===1,Ye=T.length/3,Ne=[];for(let X=0;X<Ge;X++)h.get(Te[X]).b&&Ne.push(h.get(Te[X]).p);let We=0,C=0,y=0,k=0,fe=1e9,ne=new Int32Array(Ge).fill(-1),ge=0,ve=(X,A,q,G,he)=>{T.push(X[0],X[1],X[2]),I.push(A[0],A[1],A[2]),w.push(q),b.push(G),E.push(he);let le=X[0]-wt[0],pe=X[1]-wt[1],Ee=X[2]-wt[2];We=Math.max(We,Math.hypot(le,pe,Ee));let Xe=le*st[0]+pe*st[1]+Ee*st[2];C=Math.min(C,Xe),y=Math.max(y,Xe)};for(let X=0;X<Ge;X++){let A=h.get(Te[X]),q=0;if(!A.b){q=1e9;for(let he of Ne){let le=Math.hypot(he[0]-A.p[0],he[1]-A.p[1],he[2]-A.p[2]);le<q&&(q=le)}q>1e8&&(q=.01);let G=Math.hypot(A.p[0]-wt[0],A.p[1]-wt[1],A.p[2]-wt[2]);G<fe&&(fe=G,k=X)}ve(A.p,A.n,J,0,q*1e3)}let Q=X=>{let A=[X.p[0]-X.n[0]*X.t,X.p[1]-X.n[1]*X.t,X.p[2]-X.n[2]*X.t];return X.lean&&(A=[A[0]+X.lean[0],A[1]+X.lean[1],A[2]+X.lean[2]]),A};for(let X=0;X<Ge;X++){let A=h.get(Te[X]);_e&&!A.b||(ne[X]=Ye+Ge+ge++,ve(Q(A),[-A.n[0],-A.n[1],-A.n[2]],J,1,0))}let se=Ge+ge;for(let X of ze)g.push(Ye+X[0],Ye+X[1],Ye+X[2]);if(_e){let X=h.get(Te[k]),A=Ye+se;ve(Q(X),[-st[0],-st[1],-st[2]],J,1,0);for(let[q,G]of at)g.push(ne[q],A,ne[G])}else for(let X of ze)g.push(ne[X[0]],ne[X[2]],ne[X[1]]);for(let[X,A]of at){let q=h.get(Te[X]).p,G=h.get(Te[A]).p,he=h.get(Te[X]).n,le=[G[0]-q[0],G[1]-q[1],G[2]-q[2]],pe=[le[1]*he[2]-le[2]*he[1],le[2]*he[0]-le[0]*he[2],le[0]*he[1]-le[1]*he[0]],Ee=Ye+X,Xe=Ye+A,ue=ne[X],Re=ne[A],Fe=q,S=[T[ue*3],T[ue*3+1],T[ue*3+2]],U=[T[Re*3],T[Re*3+1],T[Re*3+2]],z=[S[0]-Fe[0],S[1]-Fe[1],S[2]-Fe[2]],j=[U[0]-Fe[0],U[1]-Fe[1],U[2]-Fe[2]],ae=[z[1]*j[2]-z[2]*j[1],z[2]*j[0]-z[0]*j[2],z[0]*j[1]-z[1]*j[0]];ae[0]*pe[0]+ae[1]*pe[1]+ae[2]*pe[2]>=0?g.push(Ee,ue,Re,Ee,Re,Xe):g.push(Ee,Re,ue,Ee,Xe,Re);let ye=Te[X],Ce=Te[A],rt=ye<Ce?ye+"|"+Ce:Ce+"|"+ye,Tt=Math.hypot(le[0],le[1],le[2]),je=N.get(rt);je?je.push(J,Tt):N.set(rt,[J,Tt])}v.push({id:J,c:wt,n:st,area:xt,r:We,loN:C,hiN:y,adj:new Map})}for(let J of N.values()){if(J.length<4)continue;let re=J[0],de=J[2],Te=J[1];re!==de&&(v[re].adj.set(de,(v[re].adj.get(de)||0)+Te),v[de].adj.set(re,(v[de].adj.get(re)||0)+Te))}let O=new Qt;O.setAttribute("position",new Et(T,3)),O.setAttribute("normal",new Et(I,3));let B=new Float32Array(w.length*2);for(let J=0;J<w.length;J++)B[J*2]=w[J],B[J*2+1]=b[J];O.setAttribute("aShard",new Bt(B,2)),O.setAttribute("aEdge",new Et(E,1)),O.setIndex(T.length/3<65536?new ei(g,1):new Bt(new Uint32Array(g),1));let W=Jh(e,"cap"),R=a+(W?W.n:0),Z=new Float32Array(R*3),ee=new Float32Array(R*3),K=new Float32Array(R),ce=new Float32Array(R*4),V=new Float32Array(R),te=1e-4;for(let J=0;J<a;J++){let re=f[J]+te;for(let de=0;de<3;de++)Z[J*3+de]=s[J*3+de]-o[J*3+de]*re,ee[J*3+de]=o[J*3+de];K[J]=l[J],ce[J*4]=ce[J*4+1]=ce[J*4+2]=1,ce[J*4+3]=0}let oe=Array.from(r);if(W){for(let J=0;J<W.n;J++){let re=a+J;for(let me=0;me<3;me++)Z[re*3+me]=W.P[J*3+me],ee[re*3+me]=W.N[J*3+me];for(let me=0;me<4;me++)ce[re*4+me]=me<3?W.C[J*4+me]:1;let de=-1,Te=1e9;for(let me=0;me<a;me++){let ze=s[me*3]-W.P[J*3],Ge=s[me*3+2]-W.P[J*3+2],Oe=s[me*3+1]-W.P[J*3+1],at=ze*ze+Ge*Ge+Oe*Oe*.3;at<Te&&(Te=at,de=me)}K[re]=l[de],V[re]=l[de]===255?0:f[de]}oe=oe.concat(Array.from(W.I,J=>J+a))}let xe=new Qt;xe.setAttribute("position",new Bt(Z,3)),xe.setAttribute("normal",new Bt(ee,3)),xe.setAttribute("aCoreShard",new Bt(K,1)),xe.setAttribute("aCap",new Bt(ce,4)),xe.setAttribute("aDrop",new Bt(V,1)),xe.setIndex(new ei(oe,1)),xe.computeBoundingSphere();let ke=new Qt;ke.setAttribute("position",new Bt(s,3)),ke.setIndex(new ei(r,1)),ke.computeBoundingSphere(),ke.computeBoundingBox();let ie=ke.boundingBox,be={c:ie.getCenter(P.clone()),h:ie.getSize(P.clone()).multiplyScalar(.5)},Ie=v.reduce((J,re)=>J+(re?re.area:0),0);return{shellGeo:O,coreGeo:xe,pickGeo:ke,shards:v,nShards:p,totalArea:Ie,collider:be,extras:t,tris:{shell:g.length/3,core:oe.length/3}}}var Ss=`
uniform vec4 uDentP[4];   // press point (mm), depth (mm)
uniform vec4 uDentN[4];   // direction into the body (unit), radius (mm)
uniform vec4 uSquash;     // x: vertical squash (fraction), y: height (mm), z: bulge gain, w: unused
uniform vec3 uBodyC;      // body centre (mm)
vec3 fxDeform(vec3 p) {
  vec3 o = p;
  for (int i = 0; i < 4; i++) {
    vec4 P = uDentP[i], D = uDentN[i];
    if (P.w <= 0.0) continue;
    vec3 q = o - P.xyz;
    float r = D.w;
    float d2 = dot(q, q) / (r * r);
    float g = exp(-d2);
    // the finger pushes the surface in; around it the foam rises in a soft rim and is pushed sideways
    float rim = d2 * exp(-d2 * 0.8);
    vec3 lat = q - D.xyz * dot(q, D.xyz);
    p += D.xyz * P.w * (g - 0.16 * rim) + lat * (P.w * 0.10 * g / r);
  }
  float sy = 1.0 - uSquash.x;
  if (uSquash.x != 0.0) {
    float h = clamp(p.y / uSquash.y, 0.0, 1.0);
    float latS = inversesqrt(clamp(sy, 0.45, 2.0)) - 1.0;
    float prof = 0.45 + 1.0 * sin(3.14159 * clamp(h * 0.9 + 0.05, 0.0, 1.0));
    p.xz = uBodyC.xz + (p.xz - uBodyC.xz) * (1.0 + latS * prof * uSquash.z);
    p.y *= sy;
  }
  return p;
}
`;function $h(){return{uDentP:{value:[new it(0,0,0,0),new it(0,0,0,0),new it(0,0,0,0),new it(0,0,0,0)]},uDentN:{value:[new it(0,-1,0,9),new it(0,-1,0,9),new it(0,-1,0,9),new it(0,-1,0,9)]},uSquash:{value:new it(0,45,1,0)},uBodyC:{value:new D}}}function uo(i,e,t){let n=e.x,s=e.y,r=e.z,a=n,o=s,l=r;for(let p=0;p<4;p++){let h=i.uDentP.value[p],d=i.uDentN.value[p];if(h.w<=0)continue;let x=a-h.x,_=o-h.y,m=l-h.z,u=d.w,T=(x*x+_*_+m*m)/(u*u),I=Math.exp(-T),w=T*Math.exp(-T*.8),b=x*d.x+_*d.y+m*d.z,E=x-d.x*b,g=_-d.y*b,v=m-d.z*b,N=h.w*(I-.16*w),P=h.w*.1*I/u;n+=d.x*N+E*P,s+=d.y*N+g*P,r+=d.z*N+v*P}let c=i.uSquash.value,f=i.uBodyC.value;if(c.x!==0){let p=1-c.x,h=Math.min(1,Math.max(0,s/c.y)),d=1/Math.sqrt(Math.min(2,Math.max(.45,p)))-1,x=.45+Math.sin(Math.PI*Math.min(1,Math.max(0,h*.9+.05))),_=1+d*x*c.z;n=f.x+(n-f.x)*_,r=f.z+(r-f.z)*_,s*=p}return t.set(n,s,r)}var Zl=`
uniform sampler2D tNoise;
vec4 tri(vec3 p, vec3 n, float sc) {
  vec3 w = abs(n); w = w * w * w; w /= (w.x + w.y + w.z + 1e-5);
  return texture2D(tNoise, p.yz * sc) * w.x + texture2D(tNoise, p.zx * sc + 0.37) * w.y + texture2D(tNoise, p.xy * sc + 0.71) * w.z;
}
vec3 bumpN(vec3 pos, vec3 n, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 r = abs(det) * n - g;
  return dot(r, r) > 1e-24 ? normalize(r) : n;
}
// dots: small round marks at the centres of some cells (pores, specks); sc tiles per mm, r radius 0..1
float dots(vec3 p, vec3 n, float sc, float r, float keep) {
  vec4 a = tri(p, n, sc), b = tri(p + 17.3, n, sc * 0.71);
  return (1.0 - smoothstep(r * 0.6, r, a.r)) * step(b.r, keep);
}
// a five-pointed crown around an axis (the blueberry's calyx): x = on the rim, y = inside it
uniform vec4 uMark; uniform vec3 uMarkC;
vec2 starMark(vec3 p) {
  if (uMark.w < 0.5) return vec2(0.0);
  vec3 d = normalize((p - uMarkC) * vec3(1.0, 1.075, 1.0));
  float al = acos(clamp(dot(d, uMark.xyz), -1.0, 1.0));
  float phi = atan(d.x, dot(d, vec3(0.0, -uMark.z, uMark.y)));
  float a0 = 0.30 + 0.045 * cos(5.0 * phi);
  float q = (al - a0) / 0.075;
  return vec2(exp(-q * q), 1.0 - smoothstep(a0 - 0.06, a0, al));
}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;function jh(i,e,t,n){let s=new Ri({color:i.color,roughness:i.rough,sheen:i.sheen||0,sheenRoughness:.62,sheenColor:i.sheenColor||i.color,ior:1.45,specularIntensity:i.kind==="WATER"?.2:i.kind==="JELLY"?.9:.32,clearcoat:i.kind==="WATER"?1:i.kind==="JELLY"?.6:0,clearcoatRoughness:i.kind==="WATER"?.045:.12,dithering:!0}),r=Object.assign({tShard:{value:e},tNoise:{value:t},uSss:{value:i.sss},uSssK:{value:i.sssK},uGrain:{value:i.grain||.4},uColor2:{value:i.color2||i.color},uSpecks:{value:i.specks||0},uResidue:{value:i.residue||i.color},uHeight:{value:45},uResK:{value:i.resK||.16},uAbs:{value:new D().fromArray(i.abs||[0,0,0])},uScat:{value:i.scat||i.color},uBalls:{value:[0,1,2,3,4,5].map(a=>new it().fromArray(i.balls&&i.balls[a]&&i.balls[a].p||[0,0,0,0]))},uBallTint:{value:[0,1,2,3,4,5].map(a=>{let o=i.balls&&i.balls[a]&&i.balls[a].c||i.color,l=i.balls&&i.balls[a]&&i.balls[a].k||1;return new D(o.r*l,o.g*l,o.b*l)})},uGrad:{value:new it().fromArray(i.grad||[0,0,0,0])},uBodyR:{value:new D(20,20,20)},uWater:{value:new it(i.film||0,i.seeds||0,i.slush||0,i.balls?i.balls.length:0)},uWater2:{value:new it(i.scatK||.03,i.tip==null?1:i.tip,i.thru==null?.9:i.thru,i.caust||0)},uMark:{value:new it().fromArray(i.mark||[0,1,0,0])},uMarkC:n.uBodyC,uMarkCol:{value:i.markCol||i.color}},n);return s.userData.u=r,s.defines={["CORE_"+i.kind]:""},s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.uniforms.agxLook=_i,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+Ss+`
        uniform highp sampler2D tShard;
        attribute float aCoreShard; attribute vec4 aCap; attribute float aDrop;
        varying vec3 vLoc; varying vec3 vLocN; varying float vOcc; varying vec4 vCap; varying float vDent; varying vec3 vDef; varying vec3 vCamL;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 fxP;
        {
          vec3 pm = position * 1000.0;
          int id = int(aCoreShard + 0.5);
          float free_ = 1.0;
          vOcc = 1.0;
          float drop = 0.0;
          if (id < 255) {
            vec4 st = texelFetch(tShard, ivec2(id, 0), 0);
            free_ = st.y > 0.5 ? 1.0 : st.x;
            // still covered: the shard's edges shade the gap; gone: open to the room
            vOcc = st.y > 0.5 ? 1.0 : 0.5;
            drop = st.y > 0.5 ? aDrop * 1000.0 : 0.0;
          }
          pm.y -= drop;
          vec3 dp = fxDeform(pm) - pm;
          float dn = dot(dp, objectNormal);
          // a shell still in one piece holds the foam in: nothing pushes outwards under it
          if (dn > 0.0) dp -= objectNormal * dn * (1.0 - free_);
          fxP = pm + dp;
          vDef = fxP; vCamL = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz * 1000.0;
          vDent = length(dp);
          vec3 a = abs(objectNormal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 t1 = normalize(cross(objectNormal, a)), t2 = cross(objectNormal, t1);
          vec3 e1 = fxDeform(pm + t1 * 0.25) - fxDeform(pm);
          vec3 e2 = fxDeform(pm + t2 * 0.25) - fxDeform(pm);
          vec3 nn = cross(e1, e2);
          if (free_ > 0.01 && dot(nn, nn) > 1e-12) objectNormal = normalize(mix(objectNormal, normalize(nn), free_));
          vLoc = pm; vLocN = objectNormal; vCap = aCap;
          fxP *= 0.001;
        }`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed = fxP;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+Zl+`
        uniform vec3 uSss, uColor2, uResidue; uniform float uSssK, uGrain, uSpecks, uHeight, uResK;
        varying vec3 vLoc; varying vec3 vLocN; varying float vOcc; varying vec4 vCap; varying float vDent; varying vec3 vDef; varying vec3 vCamL;
        #ifdef CORE_WATER
          uniform mat3 normalMatrix;
          uniform vec4 uBalls[6]; uniform vec3 uBallTint[6]; uniform vec3 uAbs, uScat, uBodyR, uMarkCol; uniform vec4 uGrad, uWater, uWater2;
          `+Ss+`
        #endif`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 nL = normalize(vLocN);
        vec4 nz = tri(vLoc, nL, 0.02);
        vec4 nzF = tri(vLoc, nL, 0.08);
        float isCap = step(0.5, vCap.a);
        // sprayed colour: deeper towards the bottom, soft blotches, a little lighter on top
        float hy = clamp(vLoc.y / uHeight, 0.0, 1.0);
        diffuseColor.rgb = mix(uColor2, diffuseColor.rgb, smoothstep(0.05, 0.75, hy + (nz.g - 0.5) * 0.35));
        diffuseColor.rgb *= 0.94 + 0.12 * nzF.g;
        #ifdef CORE_FOAM
          // vanilla-seed specks in the cream; fine pores of the foam skin
          float spk = dots(vLoc, nL, 0.06, 0.18, 0.22) * uSpecks;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.09, 0.05, 0.03), spk);
          diffuseColor.rgb *= 1.0 - dots(vLoc, nL, 0.09, 0.12, 0.35) * 0.18;
        #endif
        // crumbs of the shell still stuck to the core
        float resid = dots(vLoc + 5.1, nL, 0.035, 0.11, uResK) * 0.9 * (1.0 - isCap);
        #ifdef CORE_WATER
          // wax left on the tacky skin: besides the crumbs, thin torn flakes
          resid = max(resid, smoothstep(0.80, 0.86, nz.g + (nzF.g - 0.5) * 0.25) * step(0.2, uResK) * 0.85 * (1.0 - isCap));
        #endif
        diffuseColor.rgb = mix(diffuseColor.rgb, uResidue, resid);
        vec2 mk = starMark(vLoc);
        diffuseColor.rgb = mix(diffuseColor.rgb, uMarkCol * (0.8 + 0.4 * nzF.g), mk.x * (1.0 - isCap));
        resid = max(resid, mk.x * (1.0 - isCap));
        // pressed thin: the colour deepens where the foam is squeezed
        diffuseColor.rgb *= 1.0 - 0.12 * smoothstep(0.5, 6.0, vDent);
        // a dent is a hollow: it sees less of the room
        float cav = 1.0 - 0.5 * smoothstep(0.6, 7.0, vDent);
        diffuseColor.rgb = mix(diffuseColor.rgb, vCap.rgb, isCap);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (nz.b - 0.5) * 0.2 * uGrain + (nzF.g - 0.5) * 0.08, 0.05, 1.0);
        roughnessFactor = mix(roughnessFactor, 0.55, isCap);
        #ifdef CORE_WATER
          roughnessFactor = mix(roughnessFactor, 0.7, resid);
        #endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // fine skin: tiny pores of the foam / soft orange-peel of the jelly
          float hgt = (nz.b * 0.022 + nzF.g * 0.012 - dots(vLoc, nL, 0.05, 0.14, 0.4) * 0.02) * uGrain + nzF.g * 0.06 * isCap;
          normal = bumpN(-vViewPosition * 1000.0, normal, hgt);
        }`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
        #if defined( CORE_WATER ) && defined( USE_CLEARCOAT )
        {
          // the film: creases catch the softboxes as short bright streaks
          float r1 = pow(1.0 - abs(2.0 * nz.g - 1.0), 8.0);
          float r2 = pow(1.0 - abs(2.0 * tri(vLoc + 9.0, nL, 0.045).g - 1.0), 6.0);
          clearcoatNormal = bumpN(-vViewPosition * 1000.0, clearcoatNormal, (r1 * 0.45 + r2 * 0.2 + nzF.g * 0.04) * uWater.x + tri(vLoc, nL, 0.007).g * 0.9);
        }
        #endif`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        #if defined( CORE_WATER ) && defined( USE_CLEARCOAT )
          material.clearcoat *= (1.0 - resid) * (1.0 - isCap);
        #endif`).replace("#include <transmission_fragment>",`
        {
          vec3 N = normal; vec3 V = geometryViewDir;
          float nv = saturate(dot(N, V));
          vec3 back = getIBLIrradiance(-N) * RECIPROCAL_PI;
          vec3 front = getIBLIrradiance(N) * RECIPROCAL_PI;
          #ifdef CORE_WATER
          {
            // a clear gel in a film. Everything inside is worked out along the refracted ray in local mm:
            // how much gel the ray crosses (absorption, the colour), what it meets (lumps, seeds, ice grains),
            // and the room behind it.
            vec3 nLoc = normalize(vLocN);
            vec3 rdL = normalize(vDef - vCamL);
            if (dot(rdL, nLoc) > 0.0) nLoc = -nLoc;
            vec3 rin = refract(rdL, nLoc, 0.75);
            float cosI = max(0.3, -dot(rin, nLoc));
            vec3 eo = (vDef - uBodyC) / uBodyR, ed = rin / uBodyR;
            float ea = dot(ed, ed), eb = dot(eo, ed), ec = dot(eo, eo) - 1.0;
            float thickL = clamp((-eb + sqrt(max(eb * eb - ea * ec, 0.0))) / ea, 1.5, 70.0);
            float gt = clamp(dot(vLoc, uGrad.xyz) + uGrad.w + (nz.g - 0.5) * 0.2, 0.0, 1.0);
            float tipK = mix(1.0, uWater2.y, smoothstep(0.5, 1.0, gt));     // the pale, clearer end
            vec3 ab = uAbs * tipK;
            vec3 rinV = normalize(normalMatrix * rin);
            vec3 wd = transformDirectionByInverseViewMatrix(rinV, viewMatrix);
            vec3 thru = textureLod(envMap, envMapRotation * wd, roughnessToMip(0.55)).rgb * envMapIntensity;
            vec3 irrF = getIBLIrradiance(N) * RECIPROCAL_PI, irrB = getIBLIrradiance(-N) * RECIPROCAL_PI;
            vec3 glow = irrF * 0.6 + irrB * 0.4;
            vec3 scat = mix(vec3(1.0), uScat, tipK) * glow;
            float sk = 1.0 - exp(-thickL * uWater2.x);
            vec3 inner = thru * uWater2.z * exp(-ab * thickL) * (1.0 - sk) + scat * sk * exp(-ab * min(thickL, 9.0));
            // light from the top box is gathered by the gel and comes out low down, in the gel's own colour
            vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
            float low = 1.0 - smoothstep(0.05, 0.75, vDef.y / uHeight);
            inner += exp(-ab * 24.0) * getIBLIrradiance(upV) * RECIPROCAL_PI * low * uWater2.w * 0.4;
            // seeds a little under the skin (parallax)
            if (uWater.y > 0.0) {
              float sd = dots(vLoc + rin * (1.4 / cosI), nL, 0.0125, 0.15, 0.5);
              float sd2 = dots(vLoc + rin * (6.0 / cosI) + 31.0, nL, 0.0125, 0.12, 0.25);
              inner = mix(inner, vec3(0.80, 0.56, 0.16) * glow * exp(-ab * 6.0), sd2 * uWater.y * 0.6);
              inner = mix(inner, vec3(0.86, 0.66, 0.24) * glow * exp(-ab * 1.4), sd * uWater.y);
            }
            // shaved ice in the syrup: pale grains at two depths
            if (uWater.z > 0.0) {
              vec3 pg = vLoc + rin * (1.2 / cosI);
              float g1 = smoothstep(0.60, 0.72, tri(pg, nL, 0.11).r) * smoothstep(0.35, 0.6, tri(pg + 3.0, nL, 0.021).g);
              inner = mix(inner, vec3(1.0, 0.97, 0.88) * glow, g1 * 0.55 * uWater.z);
            }
            // lumps: the nearest sphere the ray meets
            float tHit = 1e9, bK = 0.0; vec3 bn = vec3(0.0), bt = vec3(0.0);
            for (int i = 0; i < 6; i++) {
              if (float(i) >= uWater.w) break;
              vec3 c = fxDeform(uBalls[i].xyz); float r = uBalls[i].w;
              vec3 oc = vDef - c; float b = dot(oc, rin), cc = dot(oc, oc) - r * r, h = b * b - cc;
              if (h > 0.0) {
                float t = -b - sqrt(h);
                if (t < 0.0 && cc < 0.0) t = 0.0;                         // pressed against the film
                if (t >= 0.0 && t < tHit) { tHit = t; bn = normalize(oc + rin * t); bt = uBallTint[i]; bK = smoothstep(0.0, 0.07, h / (r * r)); }
              }
            }
            if (tHit < 1e8) {
              vec3 bnV = normalize(normalMatrix * bn);
              float bnv = saturate(dot(bnV, V));
              vec3 bl = bt * (getIBLIrradiance(bnV) * RECIPROCAL_PI * 0.55 + getIBLIrradiance(-bnV) * RECIPROCAL_PI * 0.2 + glow * 0.12);
              bl *= 0.72 + 0.28 * bnv;                                      // the lump turns away: deeper
              bl += getIBLRadiance(V, bnV, 0.35) * 0.035;
              float fog = 1.0 - exp(-tHit * uWater2.x);
              inner = mix(inner, bl * exp(-ab * tHit) * (1.0 - fog) + scat * fog, bK);
            }
            totalDiffuse = mix(inner, totalDiffuse, max(resid, isCap));
          }
          #elif defined( CORE_JELLY )
            // jelly: light through the body (the room along the refracted ray, blurred), absorbed by depth
            vec3 rd = refract(-V, N, 0.72);
            vec3 wd = transformDirectionByInverseViewMatrix(rd, viewMatrix);
            vec3 thru = textureLod(envMap, envMapRotation * wd, roughnessToMip(0.5)).rgb * envMapIntensity;
            float thick = mix(0.25, 1.0, pow(nv, 1.4));
            vec3 absorb = pow(diffuseColor.rgb, vec3(0.6 + 1.2 * thick));
            totalDiffuse = totalDiffuse * 0.45 + (thru * 0.35 + back * 0.9 + front * 0.25) * absorb * uSssK * (1.0 - isCap);
            totalDiffuse += uSss * front * 0.12 * pow(1.0 - nv, 2.0) * (1.0 - isCap);
          #else
            // foam: light scattered a few mm under the skin warms the shadowed side and the rims
            vec3 wrap = (back * 0.35 + front * 0.15) * diffuseColor.rgb * uSss;
            totalDiffuse += wrap * uSssK * (1.0 - isCap) + uSss * diffuseColor.rgb * front * 0.18 * pow(1.0 - nv, 1.5) * uSssK * (1.0 - isCap);
          #endif
          totalDiffuse *= vOcc * cav;
          totalSpecular *= mix(0.6, 1.0, vOcc) * mix(1.0, cav, 0.7);
        }
        #include <transmission_fragment>`)},s.customProgramCacheKey=()=>"core:"+i.kind,s}var Jl={pars:Ss+`attribute float aCoreShard;
uniform mat4 uModel;
`,main:`vec3 wp = (uModel * vec4(position, 1.0)).xyz;
`};var Qh=`
uniform highp sampler2D tShard;
uniform mat4 uHolder;
attribute vec2 aShard;
vec3 qrot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 rotAx(vec3 v, vec3 ax, float a) { float c = cos(a), s = sin(a); return v * c + cross(ax, v) * s + ax * dot(ax, v) * (1.0 - c); }
void shardXform(inout vec3 p, inout vec3 n, out vec4 st) {
  int id = int(aShard.x + 0.5);
  st = texelFetch(tShard, ivec2(id, 0), 0);
  vec4 C = texelFetch(tShard, ivec2(id, 1), 0);
  if (st.y > 0.5) {
    vec4 T = texelFetch(tShard, ivec2(id, 3), 0);
    vec4 Q = texelFetch(tShard, ivec2(id, 4), 0);
    p = T.xyz + qrot(Q, (p - C.xyz) * T.w);
    n = qrot(Q, n);
    return;
  }
  float w = st.x;
  if (w > 0.0) {
    vec4 Nn = texelFetch(tShard, ivec2(id, 2), 0);
    vec3 nc = Nn.xyz;
    vec3 a1 = normalize(cross(nc, abs(nc.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 a2 = cross(nc, a1);
    float h = Nn.w;
    float ang = (0.018 + 0.040 * fract(h * 7.31)) * w;
    vec3 ax = normalize(a1 * cos(h * 40.0) + a2 * sin(h * 40.0));
    vec3 q = rotAx(p - C.xyz, ax, ang);
    n = rotAx(n, ax, ang);
    vec3 lift = nc * (C.w * sin(ang) * 0.85 + 0.00010) * w + (a1 * (fract(h * 3.7) - 0.5) + a2 * (fract(h * 5.3) - 0.5)) * 0.00018 * w;
    vec3 cm = C.xyz * 1000.0;
    vec3 d0 = fxDeform(cm);
    vec3 e1 = fxDeform(cm + a1 * 1.5) - d0, e2 = fxDeform(cm + a2 * 1.5) - d0;
    vec3 t1 = normalize(e1), nn = normalize(cross(e1, e2)), t2 = cross(nn, t1);
    mat3 Rm = mat3(t1, t2, nn) * transpose(mat3(a1, a2, nc));
    p = C.xyz + (d0 * 0.001 - C.xyz) * w + mix(q, Rm * q, w) + lift;
    n = normalize(mix(n, Rm * n, w));
  }
  p = (uHolder * vec4(p, 1.0)).xyz;
  n = mat3(uHolder) * n;
}
`;function eu(i,e,t,n){let s=new Ri({color:i.color,roughness:i.rough,sheen:i.sheen||0,sheenRoughness:.45,sheenColor:i.color,iridescence:i.irid||0,iridescenceIOR:1.35,iridescenceThicknessMinimum:240,iridescenceThicknessMaximum:460,clearcoat:i.clearcoat||0,clearcoatRoughness:i.ccRough||.2,ior:1.5,specularIntensity:i.spec==null?.8:i.spec,side:Fn,dithering:!0}),r=Object.assign({tShard:{value:e},tNoise:{value:t},uHolder:{value:new ft},uFrac:{value:i.frac},uInner:{value:i.inner},uFracRough:{value:i.fracRough},uWhiten:{value:i.whiten},uDrizzle:{value:i.drizzle||i.under||i.color},uOpac:{value:i.opac==null?1:i.opac},uMark:{value:new it().fromArray(i.mark||[0,1,0,0])},uMarkC:n.uBodyC},n);return s.userData.u=r,s.defines={["SHELL_"+i.kind]:""},s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.uniforms.agxLook=_i,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+Ss+Qh+`
        attribute float aEdge;
        varying vec3 vLoc; varying vec3 vLocN; varying float vKind; varying float vEdge; varying float vCrack; varying float vFade; varying float vHash;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 shP = position;
        {
          vLoc = position * 1000.0; vLocN = objectNormal;
          vec4 st;
          shardXform(shP, objectNormal, st);
          vKind = aShard.y; vEdge = aEdge; vCrack = max(st.x, st.y); vFade = st.z;
          vHash = texelFetch(tShard, ivec2(int(aShard.x + 0.5), 2), 0).w;
        }`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed = shP;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+Zl+`
        uniform vec3 uFrac, uInner, uDrizzle; uniform float uFracRough, uWhiten, uOpac;
        varying vec3 vLoc; varying vec3 vLocN; varying float vKind; varying float vEdge; varying float vCrack; varying float vFade; varying float vHash;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (vFade > 0.0 && ign(gl_FragCoord.xy + vHash * 97.0) < vFade) discard;
        float isWall = step(0.002, vKind) * step(vKind, 0.998);
        float isInner = step(0.998, vKind);
        float isOuter = 1.0 - isWall - isInner;
        vec3 nL = normalize(vLocN);
        // texture scales (tiles per mm) chosen so no feature is much below a pixel (about 0.18 mm at the
        // default zoom): nz = 50 mm tile (blotches 1.5-12 mm, grain 0.4-0.8 mm, pores 0.2 mm, cells 2.8 mm),
        // nzF = 12.5 mm tile (undulation 0.4-3 mm, cells 0.7 mm)
        vec4 nz = tri(vLoc, nL, 0.02);
        vec4 nzF = tri(vLoc, nL, 0.08);
        float glint = 0.0;
        vec3 glintR = vec3(0.0);
        float hgt = 0.0;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 c = diffuseColor.rgb;
          #ifdef SHELL_WAX
            // a thin dipped coat of white wax: the core's colour comes through where it ran thin; blotchy,
            // with a satin unevenness. On the blueberry the wax pools white in the crown.
            vec2 mk = starMark(vLoc);
            float wk = clamp(uOpac + (nz.g - 0.5) * 0.55 + (nzF.g - 0.5) * 0.12 + mk.x * 0.45 - mk.y * 0.12, 0.25, 1.0);
            c = mix(uDrizzle * (0.85 + 0.3 * nz.b), c, wk);
            hgt = nzF.g * 0.035 + nz.g * 0.09 + mk.x * 0.12;
          #endif
          #ifdef SHELL_PEARL
            // waxed eggshell: faint mottling, fine pores, a satin undulation
            c *= 1.0 + (nz.g - 0.5) * 0.08;
            float pore = dots(vLoc, nL, 0.05, 0.14, 0.45);
            c = mix(c, c * vec3(0.80, 0.76, 0.70), pore * 0.6);
            hgt = nzF.g * 0.05 + nz.g * 0.08 + nz.b * 0.008 - pore * 0.02;
          #endif
          #ifdef SHELL_PEBBLE
            // avocado skin: pebbles about 1.8 mm, lighter and glossier on top, dark in the creases, pale specks
            float f1 = tri(vLoc, nL, 0.031).r;
            float peb = 1.0 - smoothstep(0.0, 0.75, f1);
            c *= 0.45 + 0.9 * peb;
            c = mix(c, vec3(0.34, 0.40, 0.14), dots(vLoc, nL, 0.04, 0.12, 0.3) * 0.7);
            c *= 1.0 + (nz.g - 0.5) * 0.4;
            hgt = sqrt(max(peb, 0.0)) * 0.38 + nzF.g * 0.05;
          #endif
          #ifdef SHELL_FROST
            // sugar frost over the glaze: a soft paler bloom (heavier on top) and tiny crystals
            float bloom = smoothstep(0.3, 0.9, nz.g * 0.8 + max(nL.y, 0.0) * 0.35);
            c = mix(c, vec3(0.98, 0.80, 0.62), 0.02 + bloom * 0.09);
            c *= 0.96 + 0.08 * nzF.r;
            hgt = (1.0 - nzF.r) * 0.035 + nz.b * 0.01;
            vec3 gc = floor(vLoc / 0.26);
            float gh = fract(sin(dot(gc, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
            glint = step(0.93, gh);
            glintR = vec3(fract(gh * 13.7), fract(gh * 71.3), fract(gh * 29.1)) * 2.0 - 1.0;
          #endif
          #ifdef SHELL_CHOC
            // drizzle: wavy lighter ribbons over the top, raised
            float wv = vLoc.x * 0.42 + sin(vLoc.z * 0.21 + 1.3) * 2.6 + sin(vLoc.z * 0.07) * 4.0 + (nz.g - 0.5) * 2.0;
            float stripe = abs(fract(wv / 6.8) - 0.5) * 6.8;
            float wid = 0.42 + 0.22 * sin(vLoc.z * 0.33 + vLoc.x * 0.1);
            float drz = (1.0 - smoothstep(wid, wid + 0.3, stripe)) * smoothstep(20.0, 32.0, vLoc.y + (nz.g - 0.5) * 6.0);
            c = mix(c, uDrizzle, drz);
            c *= 1.0 + (nz.g - 0.5) * 0.12;
            hgt = drz * 0.3 + nzF.g * 0.02;
            // the base where it pooled: a dull bloom
            c = mix(c, c * 1.25 + vec3(0.02, 0.012, 0.008), smoothstep(3.0, 0.5, vLoc.y) * 0.15);
          #endif
          // a cracked shard: here and there along the break a hairline of stress-whitened wax
          float rimW = (1.0 - smoothstep(0.05, 0.12 + 0.18 * nzF.g, vEdge)) * smoothstep(0.42, 0.62, nzF.g) * vCrack * uWhiten * isOuter;
          c = mix(c, uFrac, rimW);
          // inside face and broken faces
          c = mix(c, uInner * (0.9 + 0.2 * nz.b), isInner);
          c = mix(c, uFrac * (0.88 + 0.24 * nz.b), isWall);
          diffuseColor.rgb = c;
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (nzF.g - 0.5) * 0.10 + (nz.g - 0.5) * 0.12, 0.05, 1.0);
        #ifdef SHELL_PEBBLE
          roughnessFactor = clamp(roughnessFactor + 0.15 - hgt * 0.9, 0.2, 0.9);
        #endif
        roughnessFactor = mix(roughnessFactor, uFracRough, isWall);
        roughnessFactor = mix(roughnessFactor, 0.85, isInner);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (isWall > 0.5) {
          normal = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
          normal = bumpN(-vViewPosition * 1000.0, normal, nzF.r * 0.05 + nz.b * 0.03);
        } else {
          normal = bumpN(-vViewPosition * 1000.0, normal, hgt * (isOuter + 0.3 * isInner));
        }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        #ifdef USE_IRIDESCENCE
          material.iridescence *= isOuter;
        #endif
        #ifdef USE_CLEARCOAT
          material.clearcoat *= isOuter;
        #endif
        #ifdef USE_SHEEN
          material.sheenColor *= isOuter + 0.4 * isWall;
        #endif`).replace("#include <transmission_fragment>",`
        #ifdef SHELL_FROST
          // a crystal is a tiny tilted mirror: it flashes when it lines up with a softbox
          totalSpecular += glint * getIBLRadiance(geometryViewDir, normalize(normal + glintR * 0.5), 0.03) * 0.4 * (1.0 - isInner);
        #endif
        #include <transmission_fragment>`)},s.customProgramCacheKey=()=>"shell:"+i.kind,s}var Kl={pars:Ss+Qh,main:`vec3 wp = position; vec3 wn = normal; vec4 st; shardXform(wp, wn, st); vCastA = 1.0 - st.z;
`},cg=9.81,Gt=(i,e)=>i+Math.random()*(e-i),fo=class{constructor(e,t,n){this.V=e,this.F=t,this.U=n;let s=e.nShards;this.n=s;let r=Math.max(1,s);this.W=r,this.data=new Float32Array(r*5*4),this.tex=new cs(this.data,r,5,pn,fn),this.tex.minFilter=this.tex.magFilter=Nt,this.tex.generateMipmaps=!1,this.S=[];for(let a=0;a<s;a++){let o=e.shards[a],l=o?{sh:o,cracked:!1,crack:0,detached:!1,gone:!1,strength:Gt(t.strength[0],t.strength[1]),detachK:Gt(t.detach[0],t.detach[1]),hash:Math.random(),peak:0,crackT:0,loose:0,pos:new D,vel:new D,q:new zt,w:new D,landed:!1,settle:0,restY:0,landT:0,linger:Gt(3.2,5.2),fade:0,scale:1,flip:1,qFlat:new zt,bounced:0}:null;this.S.push(l);let c=a*4;o?(this.data[r*4*1+c]=o.c[0],this.data[r*4*1+c+1]=o.c[1],this.data[r*4*1+c+2]=o.c[2],this.data[r*4*1+c+3]=o.r,this.data[r*4*2+c]=o.n[0],this.data[r*4*2+c+1]=o.n[1],this.data[r*4*2+c+2]=o.n[2],this.data[r*4*2+c+3]=l.hash):(this.data[c+1]=1,this.data[r*4*3+c+3]=0)}this.queue=[],this.events=[],this.time=0,this.presses=[],this.dirty=!0,this.counts={cracked:0,detached:0,sounds:0},this.holder=new ft,this.holderInv=new ft,this.holderQ=new zt,this._v=new D,this._w=new D,this._q=new zt}setHolder(e){this.holder.copy(e),this.holderInv.copy(e).invert(),this.holderQ.setFromRotationMatrix(e)}shellLeft(){let e=0;for(let t of this.S)t&&!t.detached&&(e+=t.sh.area);return e/this.V.totalArea}crackedCount(){let e=0;for(let t of this.S)t&&t.cracked&&!t.detached&&e++;return e}detachedCount(){let e=0;for(let t of this.S)t&&t.detached&&e++;return e}airborne(){let e=0;for(let t of this.S)t&&t.detached&&!t.gone&&!t.landed&&e++;return e}freedom(e,t){let n=0,s=0;for(let r of this.S){if(!r)continue;let a=this._v.fromArray(r.sh.c).distanceTo(e)-r.sh.r*.5;if(a>t)continue;let o=r.sh.area*(1-Math.max(0,a)/t);n+=o,s+=o*(r.detached?1:r.crack)}return n>0?s/n:1}under(e,t){let n=0,s=0,r=0;for(let a of this.S){if(!a)continue;let o=this._v.fromArray(a.sh.c).distanceTo(e)-a.sh.r*.5;if(o>t)continue;let l=a.sh.area*(1-Math.max(0,o)/t);n+=l,a.detached?r+=l:a.cracked&&(s+=l)}return n>0?{cracked:s/n,bare:r/n}:{cracked:0,bare:1}}get press(){return this.presses[0]||null}pressStart(e,t){let n={p:e.clone(),d:t.clone().negate(),P:0,held:!0,t0:this.time,cracks:0,rub:0,speed:0,peakP:0};return this.presses.push(n),n}pressMove(e,t,n,s){if(s=s||this.presses[0],!s||this.presses.indexOf(s)<0)return;let r=e.distanceTo(s.p);s.p.copy(e),s.d.copy(t).negate(),s.rub+=r,s.speed=n}pressEnd(e){e=e||this.presses[0];let t=e?this.presses.indexOf(e):-1;if(t<0)return;e.held=!1;let n=this.time-e.t0;if(this.lastPress={dur:n,cracks:e.cracks},n<.2&&e.cracks===0)this.taps=(this.taps||0)+1,this.tapBreak(e);else if(e.peakP>.5)for(let s=0;s<this.n;s++){let r=this.S[s];if(!r||!r.cracked||r.detached)continue;let a=this._v.fromArray(r.sh.c).distanceTo(e.p)*1e3;a<this.F.radius*1.3&&Math.random()<.3*e.peakP*(1-a/(this.F.radius*1.3))+(r.loose>.45*r.detachK?.5:0)&&this.detach(s,.18+.25*Math.random(),e)}this.presses.splice(t,1)}tapBreak(e){let t=[];for(let s=0;s<this.n;s++){let r=this.S[s];if(!r||r.detached)continue;let a=this._v.fromArray(r.sh.c).distanceTo(e.p)-r.sh.r*.4;t.push([a,s])}t.sort((s,r)=>s[0]-r[0]);let n=Math.min(t.length,3+Math.floor(Math.random()*3));for(let s=0;s<n;s++){let r=t[s][1];this.S[r].cracked?s<3&&this.detach(r,.3+Math.random()*.25,e):this.crack(r,1.2-s*.12,e.p,s*.004)}}crack(e,t,n,s){let r=this.S[e];if(!r||r.cracked||r.detached)return;if(s>0){this.queue.push({t:this.time+s,i:e,e:t,from:n.clone()});return}r.cracked=!0,r.crackT=this.time,this.counts.cracked++;for(let c of this.presses)c.cracks++;if(this.events.push({type:"crack",i:e,size:r.sh.area,e:t}),t<.25)return;let a=this._v.fromArray(r.sh.c),o=a.clone().sub(n),l=o.length();l>1e-6&&o.divideScalar(l);for(let[c,f]of r.sh.adj){let p=this.S[c];if(!p||p.cracked||p.detached)continue;let h=this._w.fromArray(p.sh.c).sub(a).normalize(),d=l>1e-6?h.dot(o):0,x=Math.min(.95,t*this.F.spread*(.55+.75*Math.max(-.4,d))*Math.min(1.3,f*1e3/6)-p.strength*.25);Math.random()<x&&this.crack(c,t*Gt(.62,.86),n,Gt(.006,.024))}}attachedPose(e,t,n){let s=e.sh,r=e.crack,a=this._v.fromArray(s.c),o=new D().fromArray(s.n),l=new D().crossVectors(o,Math.abs(o.y)<.9?new D(0,1,0):new D(1,0,0)).normalize(),c=new D().crossVectors(o,l),f=e.hash,p=(.018+.04*(f*7.31%1))*r,h=l.clone().multiplyScalar(Math.cos(f*40)).addScaledVector(c,Math.sin(f*40)).normalize(),d=new zt().setFromAxisAngle(h,p),x=o.clone().multiplyScalar((s.r*Math.sin(p)*.85+1e-4)*r).addScaledVector(l,(f*3.7%1-.5)*18e-5*r).addScaledVector(c,(f*5.3%1-.5)*18e-5*r),_=a.clone().multiplyScalar(1e3),m=uo(this.U,_,new D),u=uo(this.U,_.clone().addScaledVector(l,1.5),new D).sub(m),T=uo(this.U,_.clone().addScaledVector(c,1.5),new D).sub(m),I=u.clone().normalize(),w=new D().crossVectors(u,T).normalize(),b=new D().crossVectors(w,I),E=new ft().makeBasis(I,b,w),g=new ft().makeBasis(l,c,o),v=E.multiply(g.transpose()),N=new zt().setFromRotationMatrix(v),P=new zt().slerp(N,r),O=a.clone().addScaledVector(m.multiplyScalar(.001).sub(a),r).add(x);t.copy(O).applyMatrix4(this.holder),n.copy(this.holderQ).multiply(P).multiply(d)}detach(e,t,n){let s=this.S[e];if(!s||s.detached)return;s.cracked||(s.cracked=!0,s.crackT=this.time,this.counts.cracked++),s.crack=1,this.attachedPose(s,s.pos,s.q),s.detached=!0,s.landed=!1,s.gone=!1,s.fade=0,s.scale=1,s.settle=0,s.bounced=0,this.leftDirty=!0,this.counts.detached++;let r=new D().fromArray(s.sh.n).applyQuaternion(this.holderQ);s.vel.copy(r).multiplyScalar(t*Gt(.8,1.2)),s.vel.y+=Gt(.05,.25),s.vel.x+=Gt(-.08,.08),s.vel.z+=Gt(-.08,.08),n&&n.speed>0&&s.vel.addScaledVector(new D(Gt(-1,1),0,Gt(-1,1)),Math.min(.2,n.speed*4e-4)),s.w.set(Gt(-1,1),Gt(-1,1),Gt(-1,1)).normalize().multiplyScalar(Gt(6,24)*(.6+t)),this.events.push({type:"pop",i:e,size:s.sh.area,e:t})}reset(){for(let e=0;e<this.n;e++){let t=this.S[e];t&&(t.cracked=!1,t.crack=0,t.detached=!1,t.gone=!1,t.fade=0,t.landed=!1,t.strength=Gt(this.F.strength[0],this.F.strength[1]),t.detachK=Gt(this.F.detach[0],this.F.detach[1]),t.loose=0)}this.queue.length=0,this.presses.length=0,this.dirty=!0,this.leftDirty=!0}step(e){this.time+=e,this.leftDirty!==!1&&(this.leftCache=this.shellLeft(),this.leftDirty=!1);let t=this.F,n=!1;if(this.queue.length){n=!0;for(let r=this.queue.length-1;r>=0;r--){let a=this.queue[r];a.t<=this.time&&(this.queue.splice(r,1),this.crack(a.i,a.e,a.from,0))}}for(let r of this.presses){if(r&&r.held){n=!0,r.P=Math.min(2.2,r.P+e*t.rate*(1+Math.min(3,r.speed/300))),r.peakP=Math.max(r.peakP,r.P);let a=(t.radius*.7+6*Math.min(1.5,r.P))/1e3;for(let o=0;o<this.n;o++){let l=this.S[o];if(!l||l.detached)continue;let c=Math.max(0,this._v.fromArray(l.sh.c).distanceTo(r.p)-l.sh.r*.45),f=r.P*Math.exp(-(c/a)*(c/a));if(!l.cracked&&f>l.strength)this.crack(o,Math.min(1.25,f),r.p,0);else if(l.cracked&&this.time-l.crackT>.05){let p=t.radius*1.05/1e3,h=r.P*Math.exp(-(c/p)*(c/p));l.loose+=e*h*(t.peel||2.4),l.loose>l.detachK?this.detach(o,.12+.22*Math.random(),r):r.speed>80&&c<p*.8&&Math.random()<e*r.speed*.02&&this.detach(o,.1+.15*Math.random(),r)}}}if(r&&r.held){let a=this.leftCache;if(a<.6){let o=r.P*(.66-a)*1.7;for(let l=0;l<this.n;l++){let c=this.S[l];!c||c.detached||(c.cracked?this.time-c.crackT>.12&&Math.random()<e*2.2*o&&this.detach(l,.08+.1*Math.random(),null):Math.random()<e*2.5*o&&this.crack(l,.45,this._v.fromArray(c.sh.c).clone(),0))}}}}if(this.presses.length&&Math.random()<e*12)for(let r=0;r<this.n;r++){let a=this.S[r];if(!a||a.detached)continue;let o=0;for(let l of a.sh.adj.keys()){let c=this.S[l];c&&!c.detached&&o++}o===0&&(a.cracked?this.detach(r,.08,null):this.crack(r,.3,this._v.fromArray(a.sh.c).clone(),0))}let s=!1;for(let r=0;r<this.n;r++){let a=this.S[r];a&&(a.cracked&&!a.detached&&a.crack<1&&(a.crack=Math.min(1,a.crack+e/.03),s=!0,n=!0),a.detached&&!a.gone&&(this.fly(a,e)&&(n=!0),s=!0))}return s&&(this.dirty=!0),n}fly(e,t){if(e.landed){let d=this.time-e.landT;return e.settle<1?(e.settle=Math.min(1,e.settle+t/.12),e.q.slerp(e.qFlat,Math.min(1,t/.05)),e.pos.y+=(e.restY-e.pos.y)*Math.min(1,t/.04),!0):d>e.linger?(e.fade=Math.min(1,e.fade+t/.7),e.fade>=1&&(e.gone=!0,e.scale=0),!e.gone):!1}e.vel.y-=cg*t,e.vel.multiplyScalar(1-.6*t),e.pos.addScaledVector(e.vel,t);let n=e.w.length();n>1e-6&&(this._q.setFromAxisAngle(this._w.copy(e.w).divideScalar(n),n*t),e.q.premultiply(this._q).normalize());let s=this.V.collider,r=this._v.copy(e.pos).applyMatrix4(this.holderInv),a=(r.x-s.c.x)/s.h.x,o=(r.y-s.c.y)/s.h.y,l=(r.z-s.c.z)/s.h.z,c=a*a+o*o+l*l;if(c<1&&r.y>.002){let d=1/Math.sqrt(c),x=this._w.set(a/s.h.x,o/s.h.y,l/s.h.z).normalize();r.set(s.c.x+a*d*s.h.x,s.c.y+o*d*s.h.y,s.c.z+l*d*s.h.z).addScaledVector(x,5e-4),e.pos.copy(r).applyMatrix4(this.holder);let _=x.applyQuaternion(this.holderQ),m=e.vel.dot(_);m<0&&e.vel.addScaledVector(_,-m*1.3),e.vel.multiplyScalar(.85)}let f=this._w.fromArray(e.sh.n).applyQuaternion(e.q),p=f.y,h=Math.abs(p)*(p>0?-e.sh.loN:e.sh.hiN)+Math.sqrt(Math.max(0,1-p*p))*e.sh.r*.92;if(e.pos.y-h<=0)if(e.pos.y=h,e.vel.y<-.12&&e.bounced<2)e.bounced===0&&this.events.push({type:"land",i:this.S.indexOf(e),size:e.sh.area,e:-e.vel.y}),e.vel.y=-e.vel.y*.28,e.vel.x*=.55,e.vel.z*=.55,e.w.multiplyScalar(.45).add(this._v.set(Gt(-4,4),0,Gt(-4,4))),e.bounced++;else{e.landed=!0,e.landT=this.time,e.settle=0,e.flip=p>=0?1:-1;let d=new D(0,e.flip,0),x=new zt().setFromUnitVectors(f.clone().normalize(),d);e.qFlat.copy(x).multiply(e.q),e.restY=e.flip>0?-e.sh.loN:e.sh.hiN,e.vel.set(0,0,0),e.w.set(0,0,0)}return!0}nextWakeMs(){let e=-1;for(let t of this.S){if(!t||!t.detached||t.gone||!t.landed||t.settle<1)continue;let n=(t.landT+t.linger-this.time)*1e3;n>0&&(e<0||n<e)&&(e=n)}return e}upload(){if(!this.dirty)return;let e=this.W,t=this.data;for(let n=0;n<this.n;n++){let s=this.S[n];if(!s)continue;let r=n*4;if(t[r]=s.crack,t[r+1]=s.detached?1:0,t[r+2]=s.fade,t[r+3]=0,s.detached){let a=e*4*3+r,o=e*4*4+r;t[a]=s.pos.x,t[a+1]=s.pos.y,t[a+2]=s.pos.z,t[a+3]=s.gone?0:s.scale,t[o]=s.q.x,t[o+1]=s.q.y,t[o+2]=s.q.z,t[o+3]=s.q.w}}this.tex.needsUpdate=!0,this.dirty=!1}};var vt=(i,e)=>i+Math.random()*(e-i),Vn=(i,e)=>i*Math.pow(e/i,Math.random());function Mn(i,e,t,n,s){let r=2*Math.PI*Math.min(n,e*.45)/e,a=Math.cos(r),o=Math.sin(r)/(2*s),l,c,f,p=1+o,h=-2*a,d=1-o;t==="lp"?(l=(1-a)/2,c=1-a,f=l):t==="hp"?(l=(1+a)/2,c=-(1+a),f=l):(l=o,c=0,f=-o),l/=p,c/=p,f/=p,h/=p,d/=p;let x=0,_=0,m=0,u=0;for(let T=0;T<i.length;T++){let I=i[T],w=l*I+c*x+f*_-h*m-d*u;_=x,x=I,u=m,m=w,i[T]=w}return i}function Fi(i,e){let t=0;for(let n=0;n<i.length;n++){let s=i[n]<0?-i[n]:i[n];s>t&&(t=s)}if(t>0){let n=e/t;for(let s=0;s<i.length;s++)i[s]*=n}return i}function tu(i,e,t){let n=e||{band:[2500,7e3],body:900,snap:1},s=t==="ice",r=n.core||{},a={band:s?[n.band[0]*1.3,Math.min(13e3,n.band[1]*1.45)]:n.band,ring:s?[9e-4,.0026]:[35e-5,.0011],air:s?6500:4200,snap:(s?.75:.55)*(n.snap||1),thump:s?.5:1,body:n.body||900,sand:r.band||[1400,6e3]};function o(b,E,g,v,N,P){let O=Math.floor(E*i),B=Math.min(b.length-O,Math.floor((.008+a.ring[1]*7*(1+.6*v)+(P?.014+.014*v:0))*i));if(B<=8)return;let W=new Float32Array(B),R=new Float32Array(B),Z=new Float32Array(B),ee=vt(6e-5,22e-5)*(1+v)*i,K=Math.min(B,Math.ceil(ee*8));for(let V=0;V<K;V++)W[V]=(Math.random()*2-1)*Math.exp(-V/ee);W[0]+=Math.random()<.5?1:-1;let ce=2+Math.floor(Math.random()*3);for(let V=0;V<ce;V++){let te=Math.min(i*.42,Vn(a.band[0],a.band[1])*(1.2-.45*v)*(N||1)),oe=vt(a.ring[0],a.ring[1])*(1+.6*v);R.set(W),Mn(R,i,"bp",te,Math.max(.9,Math.PI*te*oe)),Fi(R,vt(.45,1));for(let xe=0;xe<B;xe++)Z[xe]+=R[xe]}Fi(Z,1),R.set(W),Mn(R,i,"hp",a.air,.7),Fi(R,a.snap);for(let V=0;V<B;V++)Z[V]+=R[V];if(P&&a.thump>0){let V=(.003+.004*v)*i;for(let te=0;te<B;te++)R[te]=(Math.random()*2-1)*Math.exp(-te/V);Mn(R,i,"lp",a.body*.55,.7),Mn(R,i,"lp",a.body*.55,.7),Fi(R,a.thump*(.015+.04*v));for(let te=0;te<B;te++)Z[te]+=R[te]}Fi(Z,g);for(let V=0;V<B;V++)b[O+V]+=Z[V]}function l(b,E,g,v,N,P){let O=Math.floor(E*i),B=Math.min(b.length-O,Math.floor((g+v*6)*i));if(B<=8)return;let W=new Float32Array(B);for(let R=0;R<B;R++){let Z=R/i;W[R]=(Math.random()*2-1)*Math.min(1,Z/g)*Math.exp(-Math.max(0,Z-g)/v)}Mn(W,i,"lp",N,.7),Mn(W,i,"lp",N,.7),Fi(W,P);for(let R=0;R<B;R++)b[O+R]+=W[R]}function c(b,E,g,v){let N=Math.floor(b*i),P=new Float32Array(N);E(P),Fi(P,g||.9);let O=Math.min(N>>2,Math.floor(.003*i));if(v)for(let B=0;B<N;B++){let W=Math.sin(Math.PI*B/(N-1));P[B]*=Math.sqrt(W)}else for(let B=N-O;B<N;B++)P[B]*=(N-B)/O;return P}let f=b=>c(.05+.02*b,E=>{let g=1+Math.floor(Math.random()*(2+2*b)),v=0;for(let N=0;N<g;N++)o(E,v,N===0?1:vt(.2,.6),N===0?b:b*vt(.3,1),1,N===0),v+=Vn(4e-4,.005)}),p=()=>c(.16,b=>{let E=vt(.045,.1),g=9+Math.floor(Math.random()*9);o(b,0,1,vt(.5,1),1,!0);for(let v=0;v<g;v++){let N=Math.pow(Math.random(),1.7)*E;o(b,N,Vn(.1,.8)*(1-.5*N/E),vt(0,.7),1,!1)}}),h=()=>c(.46,b=>{let E=Math.round((7+Math.floor(Math.random()*10))*(s?1.4:1)),g=vt(.07,.13);for(let v=0;v<E;v++){let N=-g*Math.log(1-Math.random()*(1-Math.exp(-.4/g)));o(b,N,Vn(.05,.5)*Math.exp(-N/.3),vt(0,.35),vt(1,1.25),!1)}},.6),d=()=>c(.1,b=>{let E=4+Math.floor(Math.random()*6);for(let g=0;g<E;g++)o(b,Math.random()*.07,Vn(.1,.7),vt(0,.5),vt(.85,1.05),!1)},.7,!0),x=()=>c(.13,b=>{let E=5+Math.floor(Math.random()*9);for(let g=0;g<E;g++)o(b,Math.random()*.1,Vn(.06,.8),vt(0,.25),vt(1.15,1.6),!1);Mn(b,i,"hp",1800,.7)},.55,!0),_=r.kind==="bag"?x:()=>c(.13,b=>{let E=50+Math.floor(Math.random()*40),g=new Float32Array(Math.ceil(.004*i));for(let v=0;v<E;v++){let N=Math.floor(Math.random()*.122*i),P=Math.min(g.length,b.length-N),O=Vn(7e-5,4e-4)*i,B=Vn(.04,1);for(let R=0;R<P;R++)g[R]=(Math.random()*2-1)*Math.exp(-R/O);let W=g.subarray(0,P);Mn(W,i,"bp",Vn(a.sand[0],a.sand[1]),1.3);for(let R=0;R<P;R++)b[N+R]+=W[R]*B}Mn(b,i,"hp",600,.7),Mn(b,i,"lp",7500,.7)},.6,!0),m=()=>c(.05,b=>{o(b,0,1,vt(.3,.7),vt(.7,.9),!1),o(b,Vn(8e-4,.003),vt(.25,.5),vt(0,.3),1,!1)}),u=()=>c(.17,b=>{o(b,0,1,vt(.1,.4),vt(.8,1.1),!1),l(b,0,5e-4,.005,320,.08);let E=vt(.03,.06),g=E,v=vt(.3,.5);for(let N=0;N<2;N++)o(b,g,v,vt(0,.3),vt(.9,1.2),!1),E*=vt(.45,.65),g+=E,v*=vt(.35,.55)}),T=()=>c(.2,b=>{l(b,0,.006,.028,240,1)},.5),I=()=>c(.22,b=>{l(b,0,.001,.022,170,1),o(b,5e-4,.3,1,.6,!1)},.8),w=(b,E)=>{let g=[];for(let v=0;v<b;v++)g.push(E(v));return g};return{small:w(8,()=>f(vt(0,.35))),big:w(6,()=>f(vt(.5,1))),burst:w(4,p),tail:w(4,h),grit:w(5,d),sand:w(5,_),pop:w(4,m),land:w(6,u),squish:w(3,T),drop:w(2,I)}}function nu(i,e){let t=e||{band:[2500,7e3],body:900,q:1.3,snap:1,crunch:.7},n=(d,x)=>d+Math.random()*(x-d),s=(d,x,_,m)=>Mn(d,i,x,_,m);function r(d,x,_,m,u,T,I,w){let b=Math.floor(x*i),E=Math.min(d.length-b,Math.floor(_*i));if(E<=0)return;let g=new Float32Array(E);for(let v=0;v<E;v++)g[v]=(Math.random()*2-1)*Math.exp(-v/(m*i));s(g,T,I,w);for(let v=0;v<E;v++)d[b+v]+=g[v]*u}function a(d,x,_,m,u){let T=Math.floor(x*i),I=Math.min(d.length-T,Math.floor(m*6*i)),w=2*Math.PI*_/i;for(let b=0;b<I;b++)d[T+b]+=Math.sin(w*b)*Math.exp(-b/(m*i))*Math.min(1,b/(3e-4*i))*u}function o(d,x,_){let m=Math.floor(d*i),u=new Float32Array(m);x(u);let T=0;for(let b=0;b<m;b++){let E=Math.abs(u[b]);E>T&&(T=E)}let I=T>0?(_||.9)/T:1,w=Math.min(m>>2,Math.floor(.003*i));for(let b=0;b<m;b++)u[b]*=I*(b>m-w?(m-b)/w:1);return u}let l=d=>o(.03,x=>{let _=2+Math.floor(Math.random()*3),m=0;for(let u=0;u<_;u++){let T=n(t.band[0],t.band[1])*(1.15-.35*d),I=u===0?1:n(.25,.7);r(x,m,.004,n(25e-5,8e-4)*(1+d),I,"bp",T,t.q*n(.7,1.3)),r(x,m,.002,2e-4,I*.35*t.snap,"hp",5e3,.7),m+=n(3e-4,.003)}a(x,0,t.body*n(.85,1.15)*(1.2-.5*d),.0025+.003*d,.35+.4*d)}),c=()=>o(.07,d=>{let x=26+Math.floor(Math.random()*18),_=n(.025,.06);for(let m=0;m<x;m++){let u=Math.pow(Math.random(),1.6)*_;r(d,u,.003,n(2e-4,7e-4),n(.2,1)*(1-u/_*.6),"bp",n(t.band[0]*.6,t.band[1]),t.q)}r(d,0,.05,.012,.25*t.crunch,"bp",t.body*1.4,.9)},.8),f=()=>o(.03,d=>{r(d,0,.003,6e-4,1,"bp",n(1400,2600),1.2),a(d,0,n(500,800),.004,.5)}),p=()=>o(.025,d=>{r(d,0,.004,4e-4,1,"bp",n(2800,5500),1.5),r(d,.0015+Math.random()*.004,.003,3e-4,.4,"bp",n(3e3,6e3),1.5)}),h=()=>o(.32,d=>{let x=d.length,_=new Float32Array(x);for(let m=0;m<x;m++){let u=m/i;_[m]=(Math.random()*2-1)*Math.min(1,u/.035)*Math.exp(-u/.09)}s(_,"bp",n(380,520),.8),s(_,"lp",1600,.7);for(let m=0;m<x;m++)d[m]+=_[m]},.5);return{small:[0,1,2,3,4,5,6,7].map(()=>l(n(0,.35))),big:[0,1,2,3,4,5].map(()=>l(n(.5,1))),crunch:[0,1,2,3].map(c),pop:[0,1,2,3].map(f),land:[0,1,2,3,4,5].map(p),squish:[0,1,2].map(h)}}var dt=null,hr=null,Oi=null,vi=48e3,Bi=null,go="",jl=null,nn="wax",$l=0,iu=-1,su={grit:-1,sand:-1},mo=[],bs=[],ws=["wax","ice","old"];function ur(){if(dt){if(dt.state!=="running"&&dt.resume)try{dt.resume()}catch(t){}return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{dt=new i({latencyHint:"interactive"})}catch(t){try{dt=new i}catch(n){dt=null;return}}vi=dt.sampleRate,hr=dt.createGain(),hr.gain.value=.9;let e=dt.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=8,e.ratio.value=4,e.attack.value=.0015,e.release.value=.08,hr.connect(e),e.connect(dt.destination);try{let t=Math.floor(.06*vi),n=dt.createBuffer(2,t,vi);for(let r=0;r<2;r++){let a=n.getChannelData(r),o=0;for(let l=Math.floor(.0012*vi);l<t;l++)o+=.45*((Math.random()*2-1)*Math.exp(-l/(.011*vi))-o),a[l]=o}let s=dt.createConvolver();s.buffer=n,Oi=dt.createGain(),Oi.gain.value=nn==="old"?0:.16,hr.connect(s),s.connect(Oi),Oi.connect(e)}catch(t){Oi=null}if(dt.state!=="running"&&dt.resume)try{dt.resume()}catch(t){}ec()}function Ql(){return dt?dt.state:"none"}function ru(){return mo.slice()}function dr(){return nn}function ec(){!dt||Bi||$l||($l=setTimeout(()=>{$l=0,Bi||ou()},30))}function au(i,e){jl=i;let t=e+"/"+nn;t!==go&&(Bi=null,go=t,ec())}function xo(i){ws.indexOf(i)<0||i===nn||(nn=i,Oi&&(Oi.gain.value=nn==="old"?0:.16),Bi=null,go=go.split("/")[0]+"/"+nn,ec())}var _o=(i,e)=>i+Math.random()*(e-i);function ou(){let i=nn==="old"?nu(vi,jl):tu(vi,jl,nn),e={};for(let t in i)e[t]=i[t].map(n=>{let s=dt.createBuffer(1,n.length,vi);return s.copyToChannel?s.copyToChannel(n,0):s.getChannelData(0).set(n),s});Bi=e}function hg(i){let e=0;for(let t=0;t<bs.length;t++)bs[t]>i&&(bs[e++]=bs[t]);return bs.length=e,e}function tn(i,e,t,n,s){if(!dt)return!1;if(dt.state!=="running"){if(dt.resume)try{dt.resume()}catch(d){}return!1}Bi||ou();let r=Bi[i];if(!r)return!1;let a=dt.currentTime,o=i==="small"||i==="big"||i==="burst"||i==="crunch";if(hg(a)>=(o?44:28))return!1;let l=dt.createBufferSource();l.buffer=r[Math.floor(Math.random()*r.length)];let c=(s||1)*_o(.92,1.08);l.playbackRate.value=c;let f=dt.createGain();f.gain.value=Math.max(0,Math.min(1.2,e));let p=f;if(dt.createStereoPanner&&n){let d=dt.createStereoPanner();d.pan.value=Math.max(-1,Math.min(1,n)),f.connect(d),p=d}l.connect(f),p.connect(hr);let h=a+Math.max(0,t||0);return l.start(h),bs.push(h+l.buffer.duration/c),mo.push(i),mo.length>400&&mo.splice(0,200),!0}var po=i=>Math.min(1.2,i.e)*(.6+.4*i.sz);function lu(i){let e=i.length,t={grains:0,bursts:0};if(!e||!dt)return t;if(nn==="old"){for(let o=0;o<e&&o<10;o++){let l=i[o];tn(l.sz>.55?"big":"small",.25+.55*po(l),o*(.002+Math.random()*.005),l.pan)&&t.grains++}return e>=4&&tn("crunch",Math.min(.9,.2+e*.06),0,0)&&t.bursts++,t}let n=Math.min(e,4),s=e>n?i.slice().sort((o,l)=>po(l)-po(o)):i,r=0,a=0;for(let o=0;o<e;o++)a+=i[o].pan/e;for(let o=0;o<n;o++){let l=s[o];tn(l.sz>.55?"big":"small",(.3+.5*po(l))*_o(.75,1),r,l.pan)&&t.grains++,r+=.003+Math.random()*.009}return e>n&&tn("burst",Math.min(.95,.35+.035*e),.004,a)&&t.bursts++,(e>=2||Math.random()<.6)&&dt.currentTime-iu>.11&&tn("tail",Math.min(.6,.16+.04*e),.015+r,a*.5)&&(iu=dt.currentTime),t}function cu(i,e,t){if(nn==="old"){t<3&&tn("pop",.22+.3*Math.min(1,i),t*.006,e);return}t<3&&tn("pop",(.2+.28*Math.min(1,i))*_o(.7,1),t*.007+Math.random()*.004,e)}function hu(i,e,t){if(nn==="old"){t<4&&tn("land",.06+.2*Math.min(1,i),t*.004+Math.random()*.004,e);return}t<3&&tn("land",(.08+.2*Math.min(1,i))*_o(.7,1),t*.006+Math.random()*.006,e)}function uu(){if(nn==="old"){tn("pop",.35,0,0,.55),tn("land",.25,.004,0,.7);return}tn("drop",.5,0,0)}function du(i){return nn==="old"?tn("squish",.12+.2*i,0,0,1):tn("squish",.1+.14*i,0,0,1)}function fu(i){return nn==="old"?tn("squish",.18+.25*i,0,0,1.15):!1}function tc(i,e,t){if(nn==="old"||!dt)return!1;let n=dt.currentTime;return n-su[i]<.028||!tn(i,e,0,t)?!1:(su[i]=n,!0)}var fr=null,vo=!1;function pu(i){let e=i&&i.miniToolEnv,t=e&&e.buildVersion;if(typeof t!="number"&&typeof t!="string"||!/^[1-9]\d{6,}$/.test(String(t)))return null;let n=Number(t);return Number.isSafeInteger(n)?n:null}function gu(){return window.xhs&&window.xhs.miniTool||null}function xu(){let i=window.xhs,e=pu(i&&i.launchOptions);if(e!==null)return fr=e,vo=!0,Promise.resolve(e);let t=gu();return!t||typeof t.getLaunchOptions!="function"?(vo=!0,Promise.resolve(null)):Promise.resolve().then(()=>t.getLaunchOptions()).then(n=>(fr=pu(n),vo=!0,fr),()=>(vo=!0,null))}function ug(i){return fr!==null&&Math.floor(fr/1e3)>=i}var mu=0;function zi(i){let e=performance.now();if(e-mu<30)return;mu=e;let t=gu();if(t&&ug(9500)&&typeof t.vibrateShort=="function"){try{let s=t.vibrateShort({type:i==="heavy"?"heavy":i==="medium"?"medium":"light"});s&&s.catch&&s.catch(()=>{})}catch(s){}return}let n=i==="heavy"?26:i==="medium"?14:8;try{navigator.vibrate&&navigator.vibrate(n)}catch(s){}}var yy=4*Math.PI/180;var Ft=()=>window.performance?performance.now():Date.now(),pr=.001,Gn=new URLSearchParams(window.location.search);function dg(){try{return!!document.createElement("canvas").getContext("webgl2")}catch(i){return!1}}function _u(i){return new Promise((e,t)=>{let n=document.createElement("script");n.src=i,n.async=!0,n.onload=()=>e(),n.onerror=()=>t(new Error("cannot load "+i)),document.head.appendChild(n)})}function vu(i,e){return new Promise((t,n)=>{new Ws().load(i,s=>{s.wrapS=s.wrapT=ns,s.colorSpace=e?Ot:In,s.minFilter=En,s.magFilter=Ut,s.anisotropy=4,t(s)},void 0,()=>n(new Error("cannot load "+i)))})}function mr(i){window.__toyFail=i;try{console.warn("crisp-live: "+i)}catch(t){}let e=document.getElementById("hint");e&&(e.textContent="\u8FD9\u53F0\u8BBE\u5907\u6682\u65F6\u663E\u793A\u4E0D\u4E86\u5B83",e.className="hint")}dg()?fg().catch(i=>mr("init: "+(i&&i.message))):mr("no WebGL2");async function fg(){let i=document.getElementById("stage"),e=document.getElementById("cv"),t=document.getElementById("hint"),n=document.getElementById("left"),s=document.getElementById("again"),r=document.querySelectorAll("#chips button"),a=new ho(e),o=a.renderer;o.debug.onShaderError=(S,U,z,j)=>{console.error("shader error",S.getShaderInfoLog(z),S.getShaderInfoLog(j)),mr("shader")};let l=kn.indexOf(Gn.get("item"))>=0?Gn.get("item"):kn[0],c=await vu("tex/noise.webp",!1);c.anisotropy=4;let f={},p=async S=>(f[S]||(f[S]=await vu("tex/"+S+".webp",!0)),f[S]),h=$h(),d={};async function x(S){if(d[S])return d[S];let U=lo[S];if(window.CRISP_V=window.CRISP_V||{},window.CRISP_V[S]||await _u(U.file),!window.CRISP_V[S])throw new Error("model missing "+S);let z=Kh(window.CRISP_V[S]);window.CRISP_V[S]=null;let j=new fo(z,U.feel,h),ae=new Pt(z.coreGeo,jh(U.core,j.tex,c,h)),ye=new Pt(z.shellGeo,eu(U.shell,j.tex,c,h));ye.frustumCulled=!1,ae.frustumCulled=!1;let Ce=new Pt(z.pickGeo,new ti);Ce.visible=!1;let rt=Object.assign(Xl(),h,{uModel:{value:new ft}}),Tt=ql(Jl.pars,Jl.main,rt),je=Object.assign(Xl(),h,{tShard:{value:j.tex},uHolder:ye.material.userData.u.uHolder}),nt=ql(Kl.pars,Kl.main,je);return d[S]={id:S,I:U,V:z,sim:j,core:ae,shell:ye,pickM:Ce,coreCaster:Tt,shellCaster:nt,cu:rt},d[S]}let _=null,m=[0,0,0],u={d0:{p:new D,d:new D(0,-1,0),x:0,v:0,held:!1},d1:{p:new D,d:new D(0,-1,0),x:0,v:0},d2:{p:new D,d:new D(0,-1,0),x:0,v:0,held:!1},d3:{p:new D,d:new D(0,-1,0),x:0,v:0},sq:{x:0,v:0},drop:{y:0,v:0,on:!1,bounces:0}},T=(S,U)=>({d:S,g:U,pr:null,id:null,k:1,speed:0,last:null,squish:!1,work:0,workStep:.3,workRub:0,workT:0}),I=[T(u.d0,u.d1),T(u.d2,u.d3)],w={az:0,w:0,alpha:0},b={x:28,v:0,raw:28,held:!1},E=Math.log(.6),g=Math.log(2.2),v={x:0,v:0,goal:0,raw:0,held:!1,wheelUntil:0},N=S=>Math.max(E,Math.min(g,S)),P=S=>S>g?g+(S-g)*.35/(1+(S-g)*2.5):S<E?E-(E-S)*.35/(1+(E-S)*2.5):S;parseFloat(Gn.get("zoom"))>0&&(v.x=v.goal=v.raw=N(Math.log(parseFloat(Gn.get("zoom")))));let O=0,B=!1,W=!0,R=!0,Z=0,ee=0,K=!1,ce=0,V=!1,te=!1,oe=!1,xe={cracks:0,pops:0,lands:0,grains:0,crunches:0,haptics:0,squish:0,silent:0,grit:0,sand:0};async function ke(S,U){te=!0;let z=await x(S),j=z.I,ae=await p(j.desk.tex);_&&_!==z&&(a.holder.remove(_.core),a.holder.remove(_.pickM),a.scene.remove(_.shell)),z.sim.reset(),z.sim.upload(),a.holder.add(z.core),a.holder.add(z.pickM),a.scene.add(z.shell),a.casters=[{mesh:z.core,caster:z.coreCaster},{mesh:z.shell,caster:z.shellCaster}],_=z,l=S,a.frame=Object.assign({},j.frame),U||(b.x=b.raw=j.elev,w.az=j.yaw,isFinite(parseFloat(Gn.get("elev")))&&(b.x=b.raw=Math.max(12,Math.min(70,parseFloat(Gn.get("elev"))))),isFinite(parseFloat(Gn.get("az")))&&(w.az=parseFloat(Gn.get("az"))*mn));let ye=a.buildEnv(j);for(let rt of[z.core.material,z.shell.material])rt.envMap=ye,rt.needsUpdate=!0;a.makeGround(j,ae),o.toneMappingExposure=j.exposure,_i.value.set(j.agx[0],j.agx[1]),document.body.style.backgroundColor=j.bg.bottom;let Ce=z.V.pickGeo.boundingBox;h.uBodyC.value.set((Ce.min.x+Ce.max.x)*500,(Ce.min.y+Ce.max.y)*500,(Ce.min.z+Ce.max.z)*500),h.uSquash.value.y=Ce.max.y*1e3,z.core.material.userData.u.uHeight.value=Ce.max.y*1e3,m=j.core.shadow||[0,0,0],z.core.material.userData.u.uBodyR.value.set((Ce.max.x-Ce.min.x)*500,(Ce.max.y-Ce.min.y)*500,(Ce.max.z-Ce.min.z)*500),u.d0.x=u.d0.v=u.d1.x=u.d1.v=u.sq.x=u.sq.v=0,u.d0.held=!1,u.d2.x=u.d2.v=u.d3.x=u.d3.v=0,u.d2.held=!1;for(let rt of I)rt.pr=null;au(j.sound,S);for(let rt=0;rt<r.length;rt++)r[rt].className=r[rt].getAttribute("data-item")===S?"on":"";oe=!1,s.className="again",U&&(u.drop.y=.075,u.drop.v=0,u.drop.on=!0,u.drop.bounces=0,w.w=0),ie(),a.updateCamera(),R=!0,te=!1,yt()}function ie(){if(!_)return;let S=_.sim.shellLeft();if(n.textContent="\u58F3 "+Math.round(S*100)+"%",a.shTint){let U=Math.pow(1-S,1.5)*.85;a.shTint.value.set(m[0]*U,m[1]*U,m[2]*U)}if(S<=.15&&!oe){oe=!0,s.className="again on";let U=kn[(kn.indexOf(l)+1)%kn.length];x(U).catch(()=>{})}}let be=new ps,Ie=new qe;function J(S,U){if(!_||u.drop.on)return null;let z=e.getBoundingClientRect();Ie.set((S-z.left)/z.width*2-1,-((U-z.top)/z.height)*2+1),be.setFromCamera(Ie,a.camera),a.holder.updateMatrixWorld(!0);let j=be.intersectObject(_.pickM,!1);if(!j.length)return null;let ae=j[0];return{p:_.pickM.worldToLocal(ae.point.clone()),n:ae.face.normal.clone().normalize(),world:ae.point.clone()}}let re=S=>S.pr&&_&&_.sim.presses.indexOf(S.pr)>=0?S.pr:null,de=new D,Te=0;function me(S,U,z){if(!_)return;Te++,V||(V=!0,t.className="hint off");let j=S.d,ae=S.g;j.x>.25&&(ae.p.copy(j.p),ae.d.copy(j.d),ae.x=j.x,ae.v=j.v),j.p.copy(U.p).multiplyScalar(1e3),j.d.copy(U.n).negate(),j.x=0,j.v=0,j.held=!0,Ve(Ft()),S.pr=_.sim.pressStart(U.p,U.n),S.last={x:0,y:0,t:z,set:!1},S.speed=0,S.squish=!1,S.work=0,S.workRub=0,S.workT=_.sim.time,He()}function ze(S,U,z,j){let ae=re(S),ye=S.last;if(!_||!ae||!ye)return;if(ye.set){let rt=Math.max(.008,(j-ye.t)/1e3),Tt=Math.hypot(U-ye.x,z-ye.y)/rt;S.speed=S.speed*.6+Tt*.4}ye.x=U,ye.y=z,ye.t=j,ye.set=!0;let Ce=J(U,z);Ve(Ft()),Ce?(_.sim.pressMove(Ce.p,Ce.n,S.speed,ae),S.d.p.copy(Ce.p).multiplyScalar(1e3),S.d.d.copy(Ce.n).negate()):ae.speed=S.speed,He()}function Ge(S){!_||!S.d.held||(Ve(Ft()),S.d.held=!1,S.d.x>2.5&&fu(S.d.x/_.I.feel.depthMax)&&xe.squish++,re(S)&&_.sim.pressEnd(S.pr),S.pr=null,He())}function Oe(){for(let S of I)Ge(S)}function at(S){if(!_)return;let U=_.I.feel,z=_.sim;z.step(S)&&(R=R||z.airborne()>0||!0);let j=u.sq,ae=0,ye=!1;for(let nt of I){let mt=nt.d,Xt=nt.g,gn=0,Pn=U.om,si=U.ze,ln=re(nt);if(mt.held&&ln){let Hn=z.freedom(ln.p,U.radius*.8/1e3);gn=U.depthMax*Math.min(1,.3+ln.P*.6)*(.03+.97*Hn)*nt.k,Pn=40,si=.72,!nt.squish&&mt.x>1.2&&(nt.squish=!0,du(Hn)&&xe.squish++)}if(mt.v+=(Pn*Pn*(gn-mt.x)-2*si*Pn*mt.v)*S,mt.x+=mt.v*S,Xt.v+=(U.om*U.om*(0-Xt.x)-2*U.ze*U.om*Xt.v)*S,Xt.x+=Xt.v*S,mt.held&&ln&&(nt.work+=Math.abs(mt.v)*S+(ln.rub-nt.workRub)*600,nt.workRub=ln.rub,nt.work>=nt.workStep)){let Hn=z.under(ln.p,U.radius*.9/1e3),Ts=Math.max(.3,Math.min(1,nt.work/Math.max(.03,z.time-nt.workT)/30));de.copy(ln.p).applyMatrix4(a.holder.matrixWorld).project(a.camera);let As=Math.max(-.6,Math.min(.6,de.x*.6)),Es=_.I.sound.core;Hn.cracked>.05&&tc("grit",(.08+.4*Hn.cracked)*Ts,As)&&xe.grit++,Hn.bare>.15&&tc("sand",(.05+.3*Hn.bare)*Ts*(Es&&Es.level!=null?Es.level:1),As)&&xe.sand++,nt.work=0,nt.workStep=.25+Math.random()*.25,nt.workT=z.time}ae+=mt.x/U.depthMax*(.35+.65*Math.max(0,mt.d.y<0?-mt.d.y:.3)),ye=ye||mt.held,!mt.held&&Math.abs(mt.x)<.003&&Math.abs(mt.v)<.02&&(mt.x=0,mt.v=0),Math.abs(Xt.x)<.003&&Math.abs(Xt.v)<.02&&(Xt.x=0,Xt.v=0)}let Ce=0;for(let nt of z.S)nt&&!nt.cracked&&(Ce+=nt.sh.area);let rt=1-Ce/_.V.totalArea,Tt=U.sq*Math.min(1.5,ae)*rt;j.v+=((ye?60:U.om)*(ye?60:U.om)*(Tt-j.x)-2*(ye?.8:U.ze)*(ye?60:U.om)*j.v)*S,j.x+=j.v*S,Math.abs(j.x-Tt)<2e-5&&Math.abs(j.v)<2e-4&&(j.x=Tt,j.v=0);let je=u.drop;if(je.on&&(je.v-=9.81*S,je.y+=je.v*S,je.y<=0&&(je.y=0,je.v<-.12&&je.bounces<3?(je.bounces===0&&uu(),je.v=-je.v*.3,je.bounces++):(je.v=0,je.on=!1)),R=!0),$e(S),!_e.active){let nt=w.w;w.w*=Math.exp(-S/.9);let mt=6*mn*S;w.w=Math.abs(w.w)<=mt?0:w.w-Math.sign(w.w)*mt,w.az+=w.w*S,w.alpha=(w.w-nt)/S,w.w!==0&&(R=!0)}if(!b.held){let nt=Math.max(12,Math.min(70,b.x));b.v+=(324*(nt-b.x)-2*.9*18*b.v)*S,b.x+=b.v*S,Math.abs(b.x-nt)<.01&&Math.abs(b.v)<.05&&(b.x=nt,b.v=0)}}function $e(S){v.held||(v.wheelUntil&&Ft()>=v.wheelUntil&&(v.wheelUntil=0,v.goal=N(v.goal)),!(v.x===v.goal&&v.v===0)&&(v.v+=(484*(v.goal-v.x)-44*v.v)*S,v.x+=v.v*S,Math.abs(v.x-v.goal)<2e-4&&Math.abs(v.v)<.002&&(v.x=v.goal,v.v=0)))}function St(){if(!_)return!1;let S=_.sim,U=u.d0,z=u.d1,j=u.d2,ae=u.d3,ye=u.sq;if(U.held||U.x!==0||U.v!==0||z.x!==0||z.v!==0||ye.v!==0||Math.abs(ye.x)>1e-6||j.held||j.x!==0||j.v!==0||ae.x!==0||ae.v!==0||u.drop.on||w.w!==0||_e.active||b.v!==0||b.x<12||b.x>70||v.held||v.wheelUntil||v.x!==v.goal||v.v!==0||S.queue.length)return!0;for(let Ce of S.S)if(Ce&&(Ce.cracked&&!Ce.detached&&Ce.crack<1||Ce.detached&&!Ce.gone&&(!Ce.landed||Ce.settle<1||S.time-Ce.landT>Ce.linger)))return!0;return!1}function Ve(S){if(K){Z=S;return}Z||(Z=S);let U=(S-Z)/1e3;Z=S,U>.1&&(U=.1),ee+=U;let z=0;for(;ee>=pr&&z<120;)at(pr),ee-=pr,z++;z&&(W=!0)}let xt=0;function He(){W=!0,ce&&(clearTimeout(ce),ce=0),B||(xt&&_&&!K&&(_.sim.time+=(Ft()-xt)/1e3),xt=0,B=!0,Z=Ft(),ee=0,requestAnimationFrame(F))}function yt(){W=!0,He()}let It=new D;function wt(){if(!_)return;let S=_.sim.events;if(!S.length)return;let U=0,z=0,j=[];for(let ye of S){let Ce=_.sim.S[ye.i];It.fromArray(Ce.sh.c).applyMatrix4(a.holder.matrixWorld).project(a.camera);let rt=Math.max(-.6,Math.min(.6,It.x*.6)),Tt=Math.min(1,ye.size*1e6/90);ye.type==="crack"?(xe.cracks++,j.push({e:ye.e,sz:Tt,pan:rt})):ye.type==="pop"?(xe.pops++,cu(ye.e,rt,z++)):ye.type==="land"&&(xe.lands++,hu(ye.e,rt,U++))}let ae=j.length;if(ae){let ye=lu(j);xe.grains+=ye.grains,xe.crunches+=ye.bursts,!ye.grains&&!ye.bursts&&Ql()==="running"&&xe.silent++}ae?(zi(ae>=4?"medium":"light"),xe.haptics++):z&&(zi("light"),xe.haptics++),S.length=0,ie(),R=!0}function F(){if(document.hidden){B=!1,xt=Ft();return}if(Ve(Ft()),wt(),W&&ot(),St()||K)requestAnimationFrame(F);else{B=!1,xt=Ft();let S=_?_.sim.nextWakeMs():-1;S>0&&(ce=setTimeout(()=>{ce=0,He()},S+5))}}function st(){let S=a.holder;S.rotation.set(0,w.az,0),S.position.set(0,u.drop.y,0),a.elev=b.x,a.zoom=v.x===0?1:Math.exp(v.x),a.updateCamera(),S.updateMatrixWorld(!0),_&&(_.shell.material.userData.u.uHolder.value.copy(S.matrixWorld),_.cu.uModel.value.copy(S.matrixWorld),_.sim.setHolder(S.matrixWorld));let U=u.d0,z=u.d1,j=_?_.I.feel.radius:9;h.uDentP.value[0].set(U.p.x,U.p.y,U.p.z,Math.max(0,U.x)),h.uDentN.value[0].set(U.d.x,U.d.y,U.d.z,j),h.uDentP.value[1].set(z.p.x,z.p.y,z.p.z,Math.max(0,z.x)),h.uDentN.value[1].set(z.d.x,z.d.y,z.d.z,j);let ae=u.d2,ye=u.d3;h.uDentP.value[2].set(ae.p.x,ae.p.y,ae.p.z,Math.max(0,ae.x)),h.uDentN.value[2].set(ae.d.x,ae.d.y,ae.d.z,j),h.uDentP.value[3].set(ye.p.x,ye.p.y,ye.p.z,Math.max(0,ye.x)),h.uDentN.value[3].set(ye.d.x,ye.d.y,ye.d.z,j),h.uSquash.value.x=u.sq.x}function ot(){if(!_||!a.ground)return;st(),_.sim.upload(),R&&(a.renderShadows(),R=!1);let S=a.ground.material.userData.u;S.uFocus.value=a.focusDist,S.uCoc.value=a.coc,o.render(a.scene,a.camera),O++,W=!1}let Be={},_e={active:!1},Ye={on:!1,a:null,b:null,d0:1,z0:0},Ne=null,We=()=>Object.keys(Be).filter(S=>Be[S].kind==="drag");function C(S,U){let z=Be[S],j=Be[U];Ye.on=!0,Ye.a=S,Ye.b=U,Ye.d0=Math.max(12,Math.hypot(z.x-j.x,z.y-j.y)),Ye.z0=v.x,z.pinched=j.pinched=!0,v.held=!0,v.v=0,v.wheelUntil=0,w.w=0,b.raw=b.x,He()}function y(){Ye.on=!1,Ye.a=Ye.b=null,v.held=!1,v.goal=N(v.x),v.raw=v.goal,He()}function k(S){v.x=P(S),v.v=0,v.goal=v.x,He()}function fe(S,U){Ye.on||(v.wheelUntil||(v.raw=v.goal),v.raw=Math.max(E-.6,Math.min(g+.6,v.raw+S)),v.goal=P(v.raw),v.wheelUntil=Ft()+U,V||(V=!0,t.className="hint off"),He())}function ne(){for(let S in Be)delete Be[S];for(let S of I)S.id=null,S.k=1;_e.active=!1,b.held=!1,Ye.on&&y()}function ge(S,U,z,j){Be[S]={kind:"drag",x:U,y:z,x0:U,y0:z,t0:j,moved:0,pinched:!1,hist:[{t:j,x:U,y:z}]},V||(V=!0,t.className="hint off");let ae=We();if(ae.length===2&&!Ye.on){C(ae[0],ae[1]);return}ae.length>1||(_e.active=!0,w.w=0,b.held=!0,b.raw=b.x,He())}let ve=()=>{for(let S in Be)if(Be[S].kind==="drag")return S;return null};function Q(S,U,z,j){let ae=Be[S];if(!ae)return;if(ae.kind==="press"){ze(ae.f,U,z,j);return}if(ae.moved=Math.max(ae.moved,Math.hypot(U-ae.x0,z-ae.y0)),Ye.on){if(ae.x=U,ae.y=z,S===Ye.a||S===Ye.b){let Pn=Be[Ye.a],si=Be[Ye.b];k(Ye.z0+Math.log(Math.max(12,Math.hypot(Pn.x-si.x,Pn.y-si.y))/Ye.d0))}return}if(ve()!==String(S)){ae.x=U,ae.y=z;return}let ye=U-ae.x,Ce=z-ae.y;for(ae.x=U,ae.y=z,ae.hist.push({t:j,x:U,y:z});ae.hist.length>2&&j-ae.hist[0].t>100;)ae.hist.shift();Ve(Ft());let rt=w.w;w.az+=ye*.55*mn,b.raw+=Ce*.22;let Tt=12,je=70;b.x=b.raw<Tt?Tt-(Tt-b.raw)*.3/(1+(Tt-b.raw)*.03):b.raw>je?je+(b.raw-je)*.3/(1+(b.raw-je)*.03):b.raw;let nt=ae.hist,mt=nt[0],Xt=nt[nt.length-1],gn=Math.max(.008,(Xt.t-mt.t)/1e3);w.w=(Xt.x-mt.x)*.55*mn/gn,w.alpha=(w.w-rt)/gn,R=!0,He()}function se(){v.held=!1,v.wheelUntil=0,v.goal=0,v.raw=0,He()}function X(S,U){let z=Be[S];if(delete Be[S],z&&!z.pinched&&z.moved<9&&U-z.t0<300?Ne&&U-Ne.t<350&&Math.hypot(z.x0-Ne.x,z.y0-Ne.y)<40?(Ne=null,Math.abs(v.goal)>1e-4&&(se(),zi("light"))):Ne={t:U,x:z.x0,y:z.y0}:Ne=null,Ye.on&&(S===Ye.a||S===Ye.b)){y();let j=We();if(j.length>=2){C(j[0],j[1]);return}if(j.length===1){let ae=Be[j[0]];ae.hist=[{t:U,x:ae.x,y:ae.y}],b.raw=b.x;return}}ve()||(Ve(Ft()),_e.active=!1,b.held=!1,(!z||U-z.hist[z.hist.length-1].t>60)&&(w.w=0),w.w=Math.max(-25,Math.min(25,w.w)),He())}let A=S=>S&&S.timeStamp>1&&S.timeStamp<Ft()+1e3?S.timeStamp:Ft();function q(S,U,z,j){ur();let ae=I.find(Ce=>Ce.id===null),ye=ae?J(U,z):null;ye?(Be[S]={kind:"press",f:ae},ae.id=S,ae.k=1,me(ae,ye,j),ze(ae,U,z,j)):!ae&&J(U,z)?Be[S]={kind:"idle"}:ge(S,U,z,j)}function G(S,U){let z=Be[S];z&&(ur(),z.kind==="press"?(delete Be[S],z.f.id=null,z.f.k=1,Ge(z.f)):z.kind==="idle"?delete Be[S]:X(S,U))}if(window.PointerEvent)i.addEventListener("pointerdown",S=>{if(!(S.pointerType==="mouse"&&S.button!==0)){S.cancelable&&S.preventDefault();try{i.setPointerCapture(S.pointerId)}catch(U){}q("p"+S.pointerId,S.clientX,S.clientY,A(S))}}),i.addEventListener("pointermove",S=>{Be["p"+S.pointerId]&&Q("p"+S.pointerId,S.clientX,S.clientY,A(S))}),i.addEventListener("pointerup",S=>G("p"+S.pointerId,A(S))),i.addEventListener("pointercancel",S=>G("p"+S.pointerId,A(S)));else{i.addEventListener("touchstart",U=>{U.preventDefault();for(let z of Array.from(U.changedTouches))q("t"+z.identifier,z.clientX,z.clientY,A(U))},{passive:!1}),i.addEventListener("touchmove",U=>{U.preventDefault();for(let z of Array.from(U.changedTouches))Q("t"+z.identifier,z.clientX,z.clientY,A(U))},{passive:!1});let S=U=>{for(let z of Array.from(U.changedTouches))G("t"+z.identifier,A(U))};i.addEventListener("touchend",S),i.addEventListener("touchcancel",S),i.addEventListener("mousedown",U=>q("m",U.clientX,U.clientY,A(U))),window.addEventListener("mousemove",U=>{Be.m&&Q("m",U.clientX,U.clientY,A(U))}),window.addEventListener("mouseup",U=>G("m",A(U)))}i.addEventListener("wheel",S=>{S.cancelable&&S.preventDefault();let U=S.deltaY*(S.deltaMode===1?33:S.deltaMode===2?600:1);U&&(S.ctrlKey?fe(-U*.01,140):fe(-Math.max(-240,Math.min(240,U))*.0016,220))},{passive:!1}),i.addEventListener("contextmenu",S=>S.preventDefault());for(let S=0;S<r.length;S++)r[S].addEventListener("click",function(){let U=this.getAttribute("data-item");!lo[U]||te||(V||(V=!0,t.className="hint off"),ne(),Oe(),zi("light"),ke(U,!0).catch(z=>mr("item: "+z.message)))});let he=document.getElementById("snd"),le={wax:"\u8721\u58F3",ice:"\u8584\u51B0",old:"\u65E7\u7248"},pe=()=>{he&&(he.firstChild.textContent="\u58F0\u97F3 "+le[dr()])};ws.indexOf(Gn.get("snd"))>=0&&xo(Gn.get("snd")),pe(),he&&he.addEventListener("click",()=>{ur(),xo(ws[(ws.indexOf(dr())+1)%ws.length]),pe(),zi("light")}),s.addEventListener("click",()=>{te||(ne(),Oe(),zi("light"),ke(kn[(kn.indexOf(l)+1)%kn.length],!0).catch(S=>mr("item: "+S.message)))});function Ee(){a.setSize(i.clientWidth||window.innerWidth,i.clientHeight||window.innerHeight),R=!0,yt()}let Xe=0;window.addEventListener("resize",()=>{clearTimeout(Xe),Xe=setTimeout(Ee,80)}),document.addEventListener("visibilitychange",()=>{document.hidden?(ne(),Oe()):(Z=0,yt())}),e.addEventListener("webglcontextlost",S=>{S.preventDefault()}),e.addEventListener("webglcontextrestored",()=>{R=!0,yt()}),Ee(),await ke(l,!1),ot(),xu(),setTimeout(()=>{let S=Promise.resolve();for(let U of kn)U!==l&&(S=S.then(()=>_u(lo[U].file)).catch(()=>{}))},1500);let ue=!0,Re=new D,Fe=S=>"hand"+(S?1:0);window.__hand={arm:()=>ur(),held:S=>!!Be[Fe(S)],pressing:S=>{let U=Be[Fe(S)];return!!U&&U.kind==="press"},aim:(S,U,z)=>{if(!_||u.drop.on)return null;if(J(S,U))return{x:S,y:U};let j=e.getBoundingClientRect();Re.setFromMatrixPosition(_.pickM.matrixWorld).project(a.camera);let ae=j.left+(Re.x*.5+.5)*j.width,ye=j.top+(.5-Re.y*.5)*j.height;if(!z&&Math.hypot(S-ae,U-ye)>.45*Math.min(j.width,j.height))return null;for(let Ce=1;Ce<=(z?24:8);Ce++){let rt=z?24:8,Tt=S+(ae-S)*Ce/rt,je=U+(ye-U)*Ce/rt;if(J(Tt,je))return{x:Tt,y:je}}return null},down:(S,U,z,j)=>{let ae=Fe(S);if(Be[ae])return!1;q(ae,U,z,Ft());let ye=Be[ae],Ce=!!ye&&ye.kind==="press";return Ce&&(ye.f.k=Math.max(.2,Math.min(1,j))),Ce},move:(S,U,z,j)=>{let ae=Fe(S),ye=Be[ae];ye&&(ye.kind==="press"&&(ye.f.k=Math.max(.2,Math.min(1,j))),Q(ae,U,z,Ft()),He())},up:S=>{let U=Fe(S);Be[U]&&G(U,Ft())},upAll:()=>{for(let S of[0,1])Be[Fe(S)]&&G(Fe(S),Ft())}},window.__toy={name:"crisp-live",ready:()=>ue&&!!_&&!te,item:()=>l,looping:()=>B,frames:()=>O,shards:()=>_?_.V.nShards:0,cracked:()=>_?_.sim.crackedCount():0,detached:()=>_?_.sim.detachedCount():0,airborne:()=>_?_.sim.airborne():0,shellLeft:()=>_?_.sim.shellLeft():1,againVisible:()=>s.className.indexOf("on")>=0,stats:()=>Object.assign({},xe,{taps:_&&_.sim.taps||0,lastPress:_?_.sim.lastPress:null,presses:Te}),audioState:Ql,audioLog:ru,azimuth:()=>w.az/mn,elevation:()=>b.x,zoom:()=>Math.exp(v.x),dent:()=>u.d0.x,dents:()=>[u.d0.x,u.d2.x],pressCount:()=>_?_.sim.presses.length:0,squash:()=>u.sq.x,dropping:()=>u.drop.on,crackGraph:()=>{if(!_)return null;let S=_.sim.S,U=[];for(let z=0;z<S.length;z++){let j=S[z];!j||!j.cracked||U.push({i:z,c:j.sh.c.map(ae=>ae*1e3),adj:Array.from(j.sh.adj.keys()),detached:j.detached})}return U},flakes:()=>{if(!_)return[];let S=_.V.collider,U=new ft().copy(a.holder.matrixWorld).invert(),z=[];for(let j of _.sim.S){if(!j||!j.detached||j.gone)continue;let ae=j.pos.clone().applyMatrix4(U),ye=Math.sqrt(Math.pow((ae.x-S.c.x)/S.h.x,2)+Math.pow((ae.y-S.c.y)/S.h.y,2)+Math.pow((ae.z-S.c.z)/S.h.z,2));z.push({y:j.pos.y*1e3,e:ye,landed:j.landed,start:j.sh.c.map(Ce=>Ce*1e3),at:ae.toArray().map(Ce=>Ce*1e3)})}return z},screenAt:(S,U,z)=>{if(!_)return null;a.holder.updateMatrixWorld(!0);let j=_.V.pickGeo.boundingBox,ae=new D;j.getCenter(ae);let ye=new D(S,U,z).normalize(),rt=new ps(ae.clone().addScaledVector(ye,.2).applyMatrix4(a.holder.matrixWorld),ye.clone().transformDirection(a.holder.matrixWorld).negate()).intersectObject(_.pickM,!1);if(!rt.length)return null;let Tt=rt[0].point.clone().project(a.camera),je=e.getBoundingClientRect(),nt=je.left+(Tt.x*.5+.5)*je.width,mt=je.top+(-Tt.y*.5+.5)*je.height,Xt=J(nt,mt),gn=nt>je.left+6&&mt>je.top+6&&nt<je.right-6&&mt<je.bottom-6;return{x:nt,y:mt,onToy:!!Xt&&gn}},shellAt:(S,U)=>{let z=J(S,U);if(!z||!_)return 0;let j=0;for(let ae of _.sim.S)ae&&!ae.detached&&Math.hypot(ae.sh.c[0]-z.p.x,ae.sh.c[1]-z.p.y,ae.sh.c[2]-z.p.z)<.009&&j++;return j},whyMoving:()=>({d0:[u.d0.x,u.d0.v,u.d0.held],d1:[u.d1.x,u.d1.v],d2:[u.d2.x,u.d2.v,u.d2.held],d3:[u.d3.x,u.d3.v],sq:[u.sq.x,u.sq.v],drop:u.drop.on,spin:w.w,drag:_e.active,elev:[b.x,b.v],zoom:[v.x,v.goal,v.v,v.held,v.wheelUntil],queue:_?_.sim.queue.length:0,flakes:_?_.sim.S.filter(S=>S&&S.detached&&!S.gone&&(!S.landed||S.settle<1)).length:0,wakeMs:_?_.sim.nextWakeMs():-1}),pause:S=>{K=!!S,S||(Z=0),He()},stepMs:S=>{let U=Math.round(S/(pr*1e3));for(let z=0;z<U;z++)at(pr);wt(),W=!0,R=!0,ot()},hideUi:()=>{document.body.className+=" shot"},sound:()=>dr(),setSound:S=>(xo(S),pe(),dr()),bench:(S,U)=>{let z=o.getContext(),j=new Uint8Array(4);ot(),z.readPixels(0,0,1,1,z.RGBA,z.UNSIGNED_BYTE,j);let ae=Ft();for(let ye=0;ye<S;ye++)R=!!U,W=!0,ot(),z.readPixels(0,0,1,1,z.RGBA,z.UNSIGNED_BYTE,j);return(Ft()-ae)/S},info:S=>{o.info.autoReset=!1,o.info.reset(),R=!!S,W=!0,ot();let U={calls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?o.info.programs.length:0};return o.info.autoReset=!0,U},pixelSig:()=>{ot();let S=o.getContext(),U=o.domElement.width,z=o.domElement.height,j=new Uint8Array(4),ae=[];for(let ye=0;ye<48;ye++)for(let Ce=0;Ce<48;Ce++)S.readPixels(Math.floor((Ce+.5)*U/48),Math.floor((ye+.5)*z/48),1,1,S.RGBA,S.UNSIGNED_BYTE,j),ae.push(j[0]+j[1]+j[2]);return ae},tris:()=>_?_.V.tris:null,shadowDump:()=>{R=!0,ot();let S=new Uint8Array(512*256*4);o.readRenderTargetPixels(a.shA,0,0,512,256,S);let U=0,z=0,j=0,ae=0;for(let ye=0;ye<256;ye++)for(let Ce=0;Ce<512;Ce++){let rt=S[(ye*512+Ce)*4];Ce<256?(U=Math.max(U,rt),rt>20&&j++):(z=Math.max(z,rt),rt>20&&ae++)}return{contactMax:U,contactPx:j,keyMax:z,keyPx:ae}}}}})();
