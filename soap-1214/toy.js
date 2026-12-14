(()=>{var _d=Object.defineProperty,vd=Object.defineProperties;var yd=Object.getOwnPropertyDescriptors;var Yc=Object.getOwnPropertySymbols;var Md=Object.prototype.hasOwnProperty,Sd=Object.prototype.propertyIsEnumerable;var Zc=(i,t,e)=>t in i?_d(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,Qo=(i,t)=>{for(var e in t||(t={}))Md.call(t,e)&&Zc(i,e,t[e]);if(Yc)for(var e of Yc(t))Sd.call(t,e)&&Zc(i,e,t[e]);return i},Jc=(i,t)=>vd(i,yd(t));var Ah=0,Nl=1,Eh=2;var xr=1,Ch=2,Ss=3,Ln=0,Oe=1,Dn=2,Fi=0,bs=1,_r=2,Ul=3,Fl=4,Ya=5;var Oi=100,Rh=101,Ph=102,Ih=103,Za=104,Lh=200,vr=201,Dh=202,Nh=203,Ol=204,Bl=205,Uh=206,Fh=207,Oh=208,Bh=209,zh=210,kh=211,Gh=212,Vh=213,Hh=214,fa=0,pa=1,ma=2,as=3,ga=4,xa=5,_a=6,va=7,zl=0,Wh=1,Xh=2,dn=0,kl=1,Gl=2,Vl=3,Hl=4,Wl=5,yr=6,Xl=7;var ql=300,Bi=301,ws=302,Ja=303,Ka=304,os=1e3,cn=1001,ya=1002,Ne=1003,qh=1004;var Mr=1005;var Ae=1006,$a=1007;var _n=1008;var sn=1009,Yl=1010,Zl=1011,Ts=1012,ja=1013,vn=1014,yn=1015,rn=1016,Qa=1017,to=1018,zi=1020,Jl=35902,Kl=35899,$l=1021,jl=1022,an=1023,Zn=1026,$n=1027,Ql=1028,eo=1029,pi=1030,no=1031;var io=1033,Sr=33776,br=33777,wr=33778,Tr=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Ar=37490,po=37491,mo=37808,go=37809,xo=37810,_o=37811,vo=37812,yo=37813,Mo=37814,So=37815,bo=37816,wo=37817,To=37818,Ao=37819,Eo=37820,Co=37821,Ro=36492,Po=36494,Io=36495,Lo=36283,Do=36284,Er=36285,No=36286;var Xs=2300,Ma=2301,ha=2302,wl=2303,Tl=2400,Al=2401,El=2402;var Yh=3200;var Uo=0,Zh=1,on="",Te="srgb",qs="srgb-linear",Ys="linear",pe="srgb";var ua=7680;var Jh=519,Kh=512,$h=513,jh=514,tc=515,Qh=516,tu=517,ec=518,nc=519,eu=35044,ic=35048;var sc="300 es",hn=2e3,Zs=2001;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=ls("canvas");return i.style.display="block",i}var Kc={},cs=null;function rc(...i){let t="THREE."+i.shift();cs?cs("log",t,...i):console.log(t,...i)}function iu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=iu(i);let t="THREE."+i.shift();if(cs)cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=iu(i);let t="THREE."+i.shift();if(cs)cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ai(...i){let t=i.join(" ");t in Kc||(Kc[t]=!0,qt(...i))}function su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ru={[fa]:fa,[ma]:_a,[ga]:ga,[as]:xa,[pa]:pa,[_a]:ma,[va]:va,[xa]:as},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Sa=180/Math.PI;function As(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function el(i,t,e){return(1-e)*i+e*t}function au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(i,t){if(t.constructor===Float32Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ed(i,t){if(t.constructor===Float32Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dc=class dc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dc.prototype.isVector2=!0;var yt=dc,Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==u||h!==m){let x=l*d+c*u+h*m+f*M;x<0&&(d=-d,u=-u,m=-m,M=-M,x=-x);let p=1-o;if(x<.9995){let _=Math.acos(x),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,l=l*p+d*o,c=c*p+u*o,h=h*p+m*o,f=f*p+M*o}else{l=l*p+d*o,c=c*p+u*o,h=h*p+m*o,f=f*p+M*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fc=class fc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fc.prototype.isVector3=!0;var F=fc,nl=new F,$c=new Pn,pc=class pc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],M=s[0],x=s[3],p=s[6],_=s[1],b=s[4],y=s[7],E=s[2],A=s[5],v=s[8];return r[0]=a*M+o*_+l*E,r[3]=a*x+o*b+l*A,r[6]=a*p+o*y+l*v,r[1]=c*M+h*_+f*E,r[4]=c*x+h*b+f*A,r[7]=c*p+h*y+f*v,r[2]=d*M+u*_+m*E,r[5]=d*x+u*b+m*A,r[8]=d*p+u*y+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=u*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(il.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(il.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pc.prototype.isMatrix3=!0;var $t=pc,il=new $t,jc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===on?Ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:t,whitePoint:n,transfer:Ys,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var ae=Cd();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=ls("canvas")),Xi.width=t.width,Xi.height=t.height;let s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sl(s[a].image)):r.push(sl(s[a]))}else r=sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Pd=0,rl=new F,He=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cn,s=cn,r=Ae,a=_n,o=an,l=sn,c=i.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=As(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=ql;He.DEFAULT_ANISOTROPY=1;var mc=class mc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],M=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(m+x)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(u+1)/2,E=(p+1)/2,A=(h+d)/4,v=(f+M)/4,g=(m+x)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=g/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=g/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(f-M)/_,this.z=(d-h)/_,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mc.prototype.isVector4=!0;var ge=mc,wa=class extends Rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new He({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Js=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qa=class qa{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,M,x)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,M,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=M,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),a=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,M=c*f;e[0]=d+M*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,M=c*f;e[0]=d-M*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,M=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+M,e[1]=l*f,e[5]=M*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=M-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-M*f}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+M,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=M*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,Ld)}lookAt(t,e,n){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ei.crossVectors(n,Qe),ei.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ei.crossVectors(n,Qe)),ei.normalize(),Vr.crossVectors(Qe,ei),s[0]=ei.x,s[4]=Vr.x,s[8]=Qe.x,s[1]=ei.y,s[5]=Vr.y,s[9]=Qe.y,s[2]=ei.z,s[6]=Vr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],M=n[6],x=n[10],p=n[14],_=n[3],b=n[7],y=n[11],E=n[15],A=s[0],v=s[4],g=s[8],I=s[12],C=s[1],P=s[5],z=s[9],q=s[13],T=s[2],N=s[6],B=s[10],D=s[14],Z=s[3],O=s[7],W=s[11],J=s[15];return r[0]=a*A+o*C+l*T+c*Z,r[4]=a*v+o*P+l*N+c*O,r[8]=a*g+o*z+l*B+c*W,r[12]=a*I+o*q+l*D+c*J,r[1]=h*A+f*C+d*T+u*Z,r[5]=h*v+f*P+d*N+u*O,r[9]=h*g+f*z+d*B+u*W,r[13]=h*I+f*q+d*D+u*J,r[2]=m*A+M*C+x*T+p*Z,r[6]=m*v+M*P+x*N+p*O,r[10]=m*g+M*z+x*B+p*W,r[14]=m*I+M*q+x*D+p*J,r[3]=_*A+b*C+y*T+E*Z,r[7]=_*v+b*P+y*N+E*O,r[11]=_*g+b*z+y*B+E*W,r[15]=_*I+b*q+y*D+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],M=t[7],x=t[11],p=t[15],_=l*u-c*d,b=o*u-c*f,y=o*d-l*f,E=a*u-c*h,A=a*d-l*h,v=a*f-o*h;return e*(M*_-x*b+p*y)-n*(m*_-x*E+p*A)+s*(m*b-M*E+p*v)-r*(m*y-M*A+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],M=t[13],x=t[14],p=t[15],_=e*o-n*a,b=e*l-s*a,y=e*c-r*a,E=n*l-s*o,A=n*c-r*o,v=s*c-r*l,g=h*M-f*m,I=h*x-d*m,C=h*p-u*m,P=f*x-d*M,z=f*p-u*M,q=d*p-u*x,T=_*q-b*z+y*P+E*C-A*I+v*g;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/T;return t[0]=(o*q-l*z+c*P)*N,t[1]=(s*z-n*q-r*P)*N,t[2]=(M*v-x*A+p*E)*N,t[3]=(d*A-f*v-u*E)*N,t[4]=(l*C-a*q-c*I)*N,t[5]=(e*q-s*C+r*I)*N,t[6]=(x*y-m*v-p*b)*N,t[7]=(h*v-d*y+u*b)*N,t[8]=(a*z-o*C+c*g)*N,t[9]=(n*C-e*z-r*g)*N,t[10]=(m*A-M*y+p*_)*N,t[11]=(f*y-h*A-u*_)*N,t[12]=(o*I-a*P-l*g)*N,t[13]=(e*P-n*I+s*g)*N,t[14]=(M*b-m*E-x*_)*N,t[15]=(h*E-f*b+d*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,M=a*h,x=a*f,p=o*f,_=l*c,b=l*h,y=l*f,E=n.x,A=n.y,v=n.z;return s[0]=(1-(M+p))*E,s[1]=(u+y)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(u-y)*A,s[5]=(1-(d+p))*A,s[6]=(x+_)*A,s[7]=0,s[8]=(m+b)*v,s[9]=(x-_)*v,s[10]=(1-(d+M))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);let c=1/a,h=1/o,f=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===hn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Zs)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===hn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Zs)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qa.prototype.isMatrix4=!0;var me=qa,qi=new F,pn=new me,Id=new F(0,0,0),Ld=new F(1,1,1),ei=new F,Vr=new F,Qe=new F,th=new me,eh=new Pn,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,nh=new F,Yi=new Pn,Gn=new me,Hr=new F,Bs=new F,Nd=new F,Ud=new Pn,ih=new F(1,0,0),sh=new F(0,1,0),rh=new F(0,0,1),ah={type:"added"},Fd={type:"removed"},Zi={type:"childadded",child:null},al={type:"childremoved",child:null},un=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Jn,n=new Pn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new $t}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Bs,Hr,this.up):Gn.lookAt(Hr,Bs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>Jc(Qo({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>Qo({},o)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new F(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),p=this._getHandJoint(c,M);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Td(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ol(a,r,t+1/3),this.g=ol(a,r,t),this.b=ol(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ae.workingToColorSpace(Ve.copy(this),t),Math.round(ne(Ve.r*255,0,255))*65536+Math.round(ne(Ve.g*255,0,255))*256+Math.round(ne(Ve.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Te){ae.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Wr);let n=el(ni.h,Wr.h,e),s=el(ni.s,Wr.s,e),r=el(ni.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new jt;jt.NAMES=ou;var Ei=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mn=new F,Vn=new F,ll=new F,Hn=new F,Ji=new F,Ki=new F,oh=new F,cl=new F,hl=new F,ul=new F,dl=new ge,fl=new ge,pl=new ge,ai=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Vn.subVectors(n,e),ll.subVectors(t,e);let a=mn.dot(mn),o=mn.dot(Vn),l=mn.dot(ll),c=Vn.dot(Vn),h=Vn.dot(ll),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dl.setScalar(0),fl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dl,r.x),a.addScaledVector(fl,r.y),a.addScaledVector(pl,r.z),a}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Vn.subVectors(t,e),mn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),mn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ji.subVectors(s,n),Ki.subVectors(r,n),cl.subVectors(t,n);let l=Ji.dot(cl),c=Ki.dot(cl);if(l<=0&&c<=0)return e.copy(n);hl.subVectors(t,s);let h=Ji.dot(hl),f=Ki.dot(hl);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ji,a);ul.subVectors(t,r);let u=Ji.dot(ul),m=Ki.dot(ul);if(m>=0&&u<=m)return e.copy(r);let M=u*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ki,o);let x=h*m-u*f;if(x<=0&&f-h>=0&&u-m>=0)return oh.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(oh,o);let p=1/(x+M+d);return a=M*p,o=d*p,e.copy(n).addScaledVector(Ji,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),qr.subVectors(this.max,zs),$i.subVectors(t.a,zs),ji.subVectors(t.b,zs),Qi.subVectors(t.c,zs),ii.subVectors(ji,$i),si.subVectors(Qi,ji),Mi.subVectors($i,Qi);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Mi.z,Mi.y,ii.z,0,-ii.x,si.z,0,-si.x,Mi.z,0,-Mi.x,-ii.y,ii.x,0,-si.y,si.x,0,-Mi.y,Mi.x,0];return!ml(e,$i,ji,Qi,qr)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,$i,ji,Qi,qr))?!1:(Yr.crossVectors(ii,si),e=[Yr.x,Yr.y,Yr.z],ml(e,$i,ji,Qi,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new F,new F,new F,new F,new F,new F,new F,new F],gn=new F,Xr=new oi,$i=new F,ji=new F,Qi=new F,ii=new F,si=new F,Mi=new F,zs=new F,qr=new F,Yr=new F,Si=new F;function ml(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qn=Bd();function Bd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function zd(i){Math.abs(i)>65504&&qt("DataUtils.toHalfFloat(): Value out of range."),i=ne(i,-65504,65504),qn.floatView[0]=i;let t=qn.uint32View[0],e=t>>23&511;return qn.baseTable[e]+((t&8388607)>>qn.shiftTable[e])}function kd(i){let t=i>>10;return qn.uint32View[0]=qn.mantissaTable[qn.offsetTable[t]+(i&1023)]+qn.exponentTable[t],qn.floatView[0]}var li=class{static toHalfFloat(t){return zd(t)}static fromHalfFloat(t){return kd(t)}},Ce=new F,Zr=new yt,Gd=0,Fe=class extends Rn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}};var Ks=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vd=new oi,ks=new F,gl=new F,fs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(gl)),this.expandByPoint(ks.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hd=0,ln=new me,xl=new un,ts=new F,tn=new oi,Gs=new oi,De=new F,Re=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?$s:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(tn.min,Gs.min),tn.expandByPoint(De),De.addVectors(tn.max,Gs.max),tn.expandByPoint(De)):(tn.expandByPoint(Gs.min),tn.expandByPoint(Gs.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),De.add(ts)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let h=new F,f=new F,d=new F,u=new yt,m=new yt,M=new yt,x=new F,p=new F;function _(I,C,P){c[I]=c[C]=c[P]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),M.fromBufferAttribute(r,P),f.sub(h),d.sub(h),m.sub(u),M.sub(u);let z=1/(m.x*M.y-M.x*m.y);isFinite(z)&&(x.copy(f).multiplyScalar(M.y).addScaledVector(d,-m.y).multiplyScalar(z),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(z),o[I].add(x),o[C].add(x),o[P].add(x),l[I].add(p),l[C].add(p),l[P].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,C=b.length;I<C;++I){let P=b[I],z=P.start,q=P.count;for(let T=z,N=z+q;T<N;T+=3)_(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let y=new F,E=new F,A=new F,v=new F;function g(I){A.fromBufferAttribute(s,I),v.copy(A);let C=o[I];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(v,C);let z=E.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,z)}for(let I=0,C=n.count;I<C;++I)c[I]&&g(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),M=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?u=l[M]*o.data.stride+o.offset:u=l[M]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new Fe(d,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _l=new F,Wd=new F,Xd=new $t,xn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_l.subVectors(n,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xd.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qd=0,ci=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=As(),this.name="",this.type="Material",this.blending=bs,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Bl,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xn=new F,vl=new F,Jr=new F,Kr=new F,Ci=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jr),o=Kr.dot(this.direction),l=-Kr.dot(Jr),c=Kr.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let M=1/h;f*=M,d*=M,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vl).addScaledVector(Jr,d),u}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=e.x-a.x,M=e.y-a.y,x=e.z-a.z,p=n.x-a.x,_=n.y-a.y,b=n.z-a.z,y=Math.abs(l),E=Math.abs(c),A=Math.abs(h),v,g,I,C,P,z,q,T,N,B,D,Z;if(y>=E&&y>=A?(I=l,z=f,N=m,Z=p,l>=0?(v=c,g=h,C=d,P=u,q=M,T=x,B=_,D=b):(v=h,g=c,C=u,P=d,q=x,T=M,B=b,D=_)):E>=A?(I=c,z=d,N=M,Z=_,c>=0?(v=h,g=l,C=u,P=f,q=x,T=m,B=b,D=p):(v=l,g=h,C=f,P=u,q=m,T=x,B=p,D=b)):(I=h,z=u,N=x,Z=b,h>=0?(v=l,g=c,C=f,P=d,q=m,T=M,B=p,D=_):(v=c,g=l,C=d,P=f,q=M,T=m,B=_,D=p)),I===0)return null;let O=v/I,W=g/I,J=1/I,lt=C-O*z,it=P-W*z,H=q-O*N,ht=T-W*N,_t=B-O*Z,ft=D-W*Z,ct=_t*ht-ft*H,Tt=lt*ft-it*_t,Vt=H*it-ht*lt;if(s){if(ct<0||Tt<0||Vt<0)return null}else if((ct<0||Tt<0||Vt<0)&&(ct>0||Tt>0||Vt>0))return null;let Pt=ct+Tt+Vt;if(Pt===0)return null;let zt=J*(ct*z+Tt*N+Vt*Z);return(Pt>0?zt<0:zt>0)?null:this.at(zt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lh=new me,bi=new Ci,$r=new fs,ch=new F,jr=new F,Qr=new F,ta=new F,yl=new F,ea=new F,hh=new F,na=new F,ee=class extends un{constructor(t=new Re,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(yl.fromBufferAttribute(f,t),a?ea.addScaledVector(yl,h):ea.addScaledVector(yl.sub(e),h))}e.add(ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!($r.containsPoint(bi.origin)===!1&&(bi.intersectSphere($r,ch)===null||bi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(r).invert(),bi.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let x=d[m],p=a[x.materialIndex],_=Math.max(x.start,u.start),b=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let y=_,E=b;y<E;y+=3){let A=o.getX(y),v=o.getX(y+1),g=o.getX(y+2);s=ia(this,p,t,n,c,h,f,A,v,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let x=m,p=M;x<p;x+=3){let _=o.getX(x),b=o.getX(x+1),y=o.getX(x+2);s=ia(this,a,t,n,c,h,f,_,b,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let x=d[m],p=a[x.materialIndex],_=Math.max(x.start,u.start),b=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let y=_,E=b;y<E;y+=3){let A=y,v=y+1,g=y+2;s=ia(this,p,t,n,c,h,f,A,v,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let x=m,p=M;x<p;x+=3){let _=x,b=x+1,y=x+2;s=ia(this,a,t,n,c,h,f,_,b,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Yd(i,t,e,n,s,r,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ln,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,jr),i.getVertexPosition(l,Qr),i.getVertexPosition(c,ta);let h=Yd(i,t,e,n,jr,Qr,ta,hh);if(h){let f=new F;ai.getBarycoord(hh,jr,Qr,ta,f),s&&(h.uv=ai.getInterpolatedAttribute(s,o,l,c,f,new yt)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,l,c,f,new yt)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};ai.getNormal(jr,Qr,ta,d.normal),h.face=d,h.barycoord=f}return h}var ps=class extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ne,h=Ne,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=new fs,Zd=new yt(.5,.5),sa=new F,Pi=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],M=r[9],x=r[10],p=r[11],_=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,u-h,p-m,E-_).normalize(),s[1].setComponents(c+a,u+h,p+m,E+_).normalize(),s[2].setComponents(c+o,u+f,p+M,E+b).normalize(),s[3].setComponents(c-o,u-f,p-M,E-b).normalize(),n)s[4].setComponents(l,d,x,y).normalize(),s[5].setComponents(c-l,u-d,p-x,E-y).normalize();else if(s[4].setComponents(c-l,u-d,p-x,E-y).normalize(),e===hn)s[5].setComponents(c+l,u+d,p+x,E+y).normalize();else if(e===Zs)s[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);let e=Zd.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uh=new me,Aa=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(uh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var js=class extends He{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends He{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends He{constructor(t,e,n=vn,s,r,a,o=Ne,l=Ne,c,h=Zn,f=1){if(h!==Zn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qs=class extends Kn{constructor(t,e=vn,n=Bi,s,r,a=Ne,o=Ne,l,c=Zn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tr=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ms=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function m(M,x,p,_,b,y,E,A,v,g,I){let C=y/v,P=E/g,z=y/2,q=E/2,T=A/2,N=v+1,B=g+1,D=0,Z=0,O=new F;for(let W=0;W<B;W++){let J=W*P-q;for(let lt=0;lt<N;lt++){let it=lt*C-z;O[M]=it*_,O[x]=J*b,O[p]=T,c.push(O.x,O.y,O.z),O[M]=0,O[x]=0,O[p]=A>0?1:-1,h.push(O.x,O.y,O.z),f.push(lt/v),f.push(1-W/g),D+=1}}for(let W=0;W<g;W++)for(let J=0;J<v;J++){let lt=d+J+N*W,it=d+J+N*(W+1),H=d+(J+1)+N*(W+1),ht=d+(J+1)+N*W;l.push(lt,it,ht),l.push(it,H,ht),Z+=6}o.addGroup(u,Z,I),u+=Z,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},er=class i extends Re{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,m=n*2+r,M=s+1,x=new F,p=new F;for(let _=0;_<=m;_++){let b=0,y=0,E=0,A=0;if(_<=n){let I=_/n,C=I*Math.PI/2;y=-h-t*Math.cos(C),E=t*Math.sin(C),A=-t*Math.cos(C),b=I*f}else if(_<=n+r){let I=(_-n)/r;y=-h+I*e,E=t,A=0,b=f+I*d}else{let I=(_-n-r)/n,C=I*Math.PI/2;y=h+t*Math.sin(C),E=t*Math.cos(C),A=t*Math.sin(C),b=f+d+I*f}let v=Math.max(0,Math.min(1,b/u)),g=0;_===0?g=.5/s:_===m&&(g=-.5/s);for(let I=0;I<=s;I++){let C=I/s,P=C*Math.PI*2,z=Math.sin(P),q=Math.cos(P);p.x=-E*q,p.y=y,p.z=E*z,o.push(p.x,p.y,p.z),x.set(-E*q,A,E*z),x.normalize(),l.push(x.x,x.y,x.z),c.push(C+g,v)}if(_>0){let I=(_-1)*M;for(let C=0;C<s;C++){let P=I+C,z=I+C+1,q=_*M+C,T=_*M+C+1;a.push(P,z,q),a.push(z,T,q)}}}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new me;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ne(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ne(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gs=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ea=class extends gs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function oc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var dh=new F,fh=new F,Ml=new oc,Sl=new oc,bl=new oc,xs=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fh.subVectors(s[0],s[1]).add(s[0]),c=fh);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),M=Math.pow(f.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u);M<1e-4&&(M=1),m<1e-4&&(m=M),x<1e-4&&(x=M),Ml.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,M,x),Sl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,M,x),bl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,M,x)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Sl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),bl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ml.calc(l),Sl.calc(l),bl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ph(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Jd(i,t){let e=1-i;return e*e*t}function Kd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function Hs(i,t,e,n){return Jd(i,t)+Kd(i,e)+$d(i,n)}function jd(i,t){let e=1-i;return e*e*e*t}function Qd(i,t){let e=1-i;return 3*e*e*i*t}function tf(i,t){return 3*(1-i)*i*i*t}function ef(i,t){return i*i*i*t}function Ws(i,t,e,n,s){return jd(i,t)+Qd(i,e)+tf(i,n)+ef(i,s)}var nr=class extends en{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(t,s.x,r.x,a.x,o.x),Ws(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends en{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(t,s.x,r.x,a.x,o.x),Ws(t,s.y,r.y,a.y,o.y),Ws(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ir=class extends en{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends en{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends en{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rr=class extends en{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y),Hs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ar=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ph(o,l.x,c.x,h.x,f.x),ph(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Pa=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:xs,CubicBezierCurve:nr,CubicBezierCurve3:Ca,EllipseCurve:gs,LineCurve:ir,LineCurve3:Ra,QuadraticBezierCurve:sr,QuadraticBezierCurve3:rr,SplineCurve:ar}),Ia=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Li=class extends Ia{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ir(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sr(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new nr(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ar(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new gs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends Li{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Li().fromJSON(s))}return this}};function nf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=lf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],m=i[d+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return or(r,a,e,o,l,c,0),a}function lu(i,t,e,n,s){let r;if(s===vf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=mh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=mh(a/n|0,i[a],i[a+1],r);return r&&_s(r,r.next)&&(cr(r),r=r.next),r}function Ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_s(e,e.next)||we(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function or(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ff(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rf(i,n,s,r):sf(i)){t.push(l.i,i.i,c.i),cr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=af(Ni(i),t),or(i,t,e,n,s,r,2)):a===2&&of(i,t,e,n,s,r):or(Ni(i),t,e,n,s,r,1);break}}}function sf(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&Vs(s,o,r,l,a,c,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),m=Math.min(h,f,d),M=Math.max(o,l,c),x=Math.max(h,f,d),p=Cl(u,m,t,e,n),_=Cl(M,x,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=_;){if(b.x>=u&&b.x<=M&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&Vs(o,h,l,f,c,d,b.x,b.y)&&we(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=u&&y.x<=M&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&Vs(o,h,l,f,c,d,y.x,y.y)&&we(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=u&&b.x<=M&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&Vs(o,h,l,f,c,d,b.x,b.y)&&we(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=M&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&Vs(o,h,l,f,c,d,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function af(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_s(n,s)&&hu(n,e,e.next,s)&&lr(n,s)&&lr(s,n)&&(t.push(n.i,e.i,s.i),cr(e),cr(e.next),e=i=s),e=e.next}while(e!==i);return Ni(e)}function of(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gf(a,o)){let l=uu(a,o);a=Ni(a,a.next),l=Ni(l,l.next),or(a,t,e,n,s,r,0),or(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mf(c))}s.sort(cf);for(let r=0;r<s.length;r++)e=hf(s[r],e);return e}function cf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hf(i,t){let e=uf(i,t);if(!e)return t;let n=uu(e,i);return Ni(n,n.next),Ni(e,e.next)}function uf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(_s(i,e))return e;do{if(_s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);lr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&df(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function df(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function ff(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pf(s)}function pf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Vs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&cu(i,t,e,n,s,r,a,o)}function gf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xf(i,t)&&(lr(i,t)&&lr(t,i)&&_f(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||_s(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _s(i,t){return i.x===t.x&&i.y===t.y}function hu(i,t,e,n){let s=aa(we(i,t,e)),r=aa(we(i,t,n)),a=aa(we(e,n,i)),o=aa(we(e,n,t));return!!(s!==r&&a!==o||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||a===0&&ra(e,i,n)||o===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function xf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function _f(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function uu(i,t){let e=Rl(i.i,i.x,i.y),n=Rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mh(i,t,e,n){let s=Rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pl=class{static triangulate(t,e,n=2){return nf(t,e,n)}},Ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gh(t),xh(n,t);let a=t.length;e.forEach(gh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xh(n,e[l]);let o=Pl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vs=class i extends Re{constructor(t=new Di([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:yf,b,y=!1,E,A,v,g;if(p){b=p.getSpacedPoints(h),y=!0,d=!1;let st=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,st),A=new F,v=new F,g=new F}d||(x=0,u=0,m=0,M=0);let I=o.extractPoints(c),C=I.shape,P=I.holes;if(!Ti.isClockWise(C)){C=C.reverse();for(let st=0,gt=P.length;st<gt;st++){let xt=P[st];Ti.isClockWise(xt)&&(P[st]=xt.reverse())}}function q(st){let xt=10000000000000001e-36,bt=st[0];for(let vt=1;vt<=st.length;vt++){let Ot=vt%st.length,Dt=st[Ot],Xt=Dt.x-bt.x,Yt=Dt.y-bt.y,Wt=Xt*Xt+Yt*Yt,G=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(bt.x),Math.abs(bt.y)),xe=xt*G*G;if(Wt<=xe){st.splice(Ot,1),vt--;continue}bt=Dt}}q(C),P.forEach(q);let T=P.length,N=C;for(let st=0;st<T;st++){let gt=P[st];C=C.concat(gt)}function B(st,gt,xt){return gt||Kt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(gt,xt)}let D=C.length;function Z(st,gt,xt){let bt,vt,Ot,Dt=st.x-gt.x,Xt=st.y-gt.y,Yt=xt.x-st.x,Wt=xt.y-st.y,G=Dt*Dt+Xt*Xt,xe=Dt*Wt-Xt*Yt;if(Math.abs(xe)>Number.EPSILON){let Zt=Math.sqrt(G),ce=Math.sqrt(Yt*Yt+Wt*Wt),Et=gt.x-Xt/Zt,ve=gt.y+Dt/Zt,kt=xt.x-Wt/ce,Jt=xt.y+Yt/ce,R=((kt-Et)*Wt-(Jt-ve)*Yt)/(Dt*Wt-Xt*Yt);bt=Et+Dt*R-st.x,vt=ve+Xt*R-st.y;let S=bt*bt+vt*vt;if(S<=2)return new yt(bt,vt);Ot=Math.sqrt(S/2)}else{let Zt=!1;Dt>Number.EPSILON?Yt>Number.EPSILON&&(Zt=!0):Dt<-Number.EPSILON?Yt<-Number.EPSILON&&(Zt=!0):Math.sign(Xt)===Math.sign(Wt)&&(Zt=!0),Zt?(bt=-Xt,vt=Dt,Ot=Math.sqrt(G)):(bt=Dt,vt=Xt,Ot=Math.sqrt(G/2))}return new yt(bt/Ot,vt/Ot)}let O=[];for(let st=0,gt=N.length,xt=gt-1,bt=st+1;st<gt;st++,xt++,bt++)xt===gt&&(xt=0),bt===gt&&(bt=0),O[st]=Z(N[st],N[xt],N[bt]);let W=[],J,lt=O.concat();for(let st=0,gt=T;st<gt;st++){let xt=P[st];J=[];for(let bt=0,vt=xt.length,Ot=vt-1,Dt=bt+1;bt<vt;bt++,Ot++,Dt++)Ot===vt&&(Ot=0),Dt===vt&&(Dt=0),J[bt]=Z(xt[bt],xt[Ot],xt[Dt]);W.push(J),lt=lt.concat(J)}let it;if(x===0)it=Ti.triangulateShape(N,P);else{let st=[],gt=[];for(let xt=0;xt<x;xt++){let bt=xt/x,vt=u*Math.cos(bt*Math.PI/2),Ot=m*Math.sin(bt*Math.PI/2)+M;for(let Dt=0,Xt=N.length;Dt<Xt;Dt++){let Yt=B(N[Dt],O[Dt],Ot);Tt(Yt.x,Yt.y,-vt),bt===0&&st.push(Yt)}for(let Dt=0,Xt=T;Dt<Xt;Dt++){let Yt=P[Dt];J=W[Dt];let Wt=[];for(let G=0,xe=Yt.length;G<xe;G++){let Zt=B(Yt[G],J[G],Ot);Tt(Zt.x,Zt.y,-vt),bt===0&&Wt.push(Zt)}bt===0&&gt.push(Wt)}}it=Ti.triangulateShape(st,gt)}let H=it.length,ht=m+M;for(let st=0;st<D;st++){let gt=d?B(C[st],lt[st],ht):C[st];y?(v.copy(E.normals[0]).multiplyScalar(gt.x),A.copy(E.binormals[0]).multiplyScalar(gt.y),g.copy(b[0]).add(v).add(A),Tt(g.x,g.y,g.z)):Tt(gt.x,gt.y,0)}for(let st=1;st<=h;st++)for(let gt=0;gt<D;gt++){let xt=d?B(C[gt],lt[gt],ht):C[gt];y?(v.copy(E.normals[st]).multiplyScalar(xt.x),A.copy(E.binormals[st]).multiplyScalar(xt.y),g.copy(b[st]).add(v).add(A),Tt(g.x,g.y,g.z)):Tt(xt.x,xt.y,f/h*st)}for(let st=x-1;st>=0;st--){let gt=st/x,xt=u*Math.cos(gt*Math.PI/2),bt=m*Math.sin(gt*Math.PI/2)+M;for(let vt=0,Ot=N.length;vt<Ot;vt++){let Dt=B(N[vt],O[vt],bt);Tt(Dt.x,Dt.y,f+xt)}for(let vt=0,Ot=P.length;vt<Ot;vt++){let Dt=P[vt];J=W[vt];for(let Xt=0,Yt=Dt.length;Xt<Yt;Xt++){let Wt=B(Dt[Xt],J[Xt],bt);y?Tt(Wt.x,Wt.y+b[h-1].y,b[h-1].x+xt):Tt(Wt.x,Wt.y,f+xt)}}}_t(),ft();function _t(){let st=s.length/3;if(d){let gt=0,xt=D*gt;for(let bt=0;bt<H;bt++){let vt=it[bt];Vt(vt[2]+xt,vt[1]+xt,vt[0]+xt)}gt=h+x*2,xt=D*gt;for(let bt=0;bt<H;bt++){let vt=it[bt];Vt(vt[0]+xt,vt[1]+xt,vt[2]+xt)}}else{for(let gt=0;gt<H;gt++){let xt=it[gt];Vt(xt[2],xt[1],xt[0])}for(let gt=0;gt<H;gt++){let xt=it[gt];Vt(xt[0]+D*h,xt[1]+D*h,xt[2]+D*h)}}n.addGroup(st,s.length/3-st,0)}function ft(){let st=s.length/3,gt=0;ct(N,gt),gt+=N.length;for(let xt=0,bt=P.length;xt<bt;xt++){let vt=P[xt];ct(vt,gt),gt+=vt.length}n.addGroup(st,s.length/3-st,1)}function ct(st,gt){let xt=st.length;for(;--xt>=0;){let bt=xt,vt=xt-1;vt<0&&(vt=st.length-1);for(let Ot=0,Dt=h+x*2;Ot<Dt;Ot++){let Xt=D*Ot,Yt=D*(Ot+1),Wt=gt+bt+Xt,G=gt+vt+Xt,xe=gt+vt+Yt,Zt=gt+bt+Yt;Pt(Wt,G,xe,Zt)}}}function Tt(st,gt,xt){l.push(st),l.push(gt),l.push(xt)}function Vt(st,gt,xt){zt(st),zt(gt),zt(xt);let bt=s.length/3,vt=_.generateTopUV(n,s,bt-3,bt-2,bt-1);Ht(vt[0]),Ht(vt[1]),Ht(vt[2])}function Pt(st,gt,xt,bt){zt(st),zt(gt),zt(bt),zt(gt),zt(xt),zt(bt);let vt=s.length/3,Ot=_.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);Ht(Ot[0]),Ht(Ot[1]),Ht(Ot[3]),Ht(Ot[1]),Ht(Ot[2]),Ht(Ot[3])}function zt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Ht(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pa[s.type]().fromJSON(s)),new i(n,t.options)}},yf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],M=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-f),new yt(d,1-m),new yt(M,1-p)]:[new yt(o,1-l),new yt(h,1-f),new yt(u,1-m),new yt(x,1-p)]}};function Mf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var In=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],M=[],x=[];for(let p=0;p<h;p++){let _=p*d-a;for(let b=0;b<c;b++){let y=b*f-r;m.push(y,-_,0),M.push(0,0,1),x.push(b/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let b=_+c*p,y=_+c*(p+1),E=_+1+c*(p+1),A=_+1+c*p;u.push(b,y,A),u.push(y,E,A)}this.setIndex(u),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(M,3)),this.setAttribute("uv",new le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hr=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,d=new F,u=[],m=[],M=[],x=[];for(let p=0;p<=n;p++){let _=[],b=p/n,y=a+b*o,E=t*Math.cos(y),A=Math.sqrt(t*t-E*E),v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let g=0;g<=e;g++){let I=g/e,C=s+I*r;f.x=-A*Math.cos(C),f.y=E,f.z=A*Math.sin(C),m.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),x.push(I+v,1-b),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let b=h[p][_+1],y=h[p][_],E=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&u.push(b,y,A),(p!==n-1||l<Math.PI)&&u.push(y,E,A)}this.setIndex(u),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(M,3)),this.setAttribute("uv",new le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ur=class i extends Re{constructor(t=new rr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new yt,h=new F,f=[],d=[],u=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(u,2));function M(){for(let b=0;b<e;b++)x(b);x(r===!1?e:0),_(),p()}function x(b){h=t.getPointAt(b/e,h);let y=a.normals[b],E=a.binormals[b];for(let A=0;A<=s;A++){let v=A/s*Math.PI*2,g=Math.sin(v),I=-Math.cos(v);l.x=I*y.x+g*E.x,l.y=I*y.y+g*E.y,l.z=I*y.z+g*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let E=(s+1)*(b-1)+(y-1),A=(s+1)*b+(y-1),v=(s+1)*b+y,g=(s+1)*(b-1)+y;m.push(E,A,g),m.push(A,v,g)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_h(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_h(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=ki(i[e]);for(let s in n)t[s]=n[s]}return t}function _h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var du={clone:ki,merge:Xe},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dr=class extends hi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Da=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=t,o=2*e-n;break;case El:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=t,l=2*n-e;break;case El:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),M=m*m,x=M*m,p=-d*x+2*d*M-d*m,_=(1+d)*x+(-1.5-2*d)*M+(-.5+d)*m+1,b=(-1-u)*x+(1.5+u)*M+.5*m,y=u*x-u*M;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+_*a[c+E]+b*a[l+E]+y*a[f+E];return r}},Fa=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Oa=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ba=class extends ui{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),M=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*M+a[l+x]*m;return r}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let M=a[c+m],x=a[l+m],p=u*d+m*2,_=f[p],b=f[p+1],y=t*d+m*2,E=h[y],A=h[y+1],v=Af(n,e,_,E,s);r[m]=fu(v,M,b,A,x)}return r}};function fu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Tf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Af(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=fu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Tf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=es(e,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:es(t.times,Array),values:es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:es(t.settings.inTangents,Array),outTangents:es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(vh(this.settings.inTangents,t),vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let M=e[f+m];if(M!==e[d+m]||M!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Ma;var di=class extends nn{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Xs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="color";var ka=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="number";var Ga=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends nn{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Xs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var da={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Mh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Mh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}var Ha=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pu=new Ha,ys=class{constructor(t){this.manager=t!==void 0?t:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=new WeakMap,Wa=class extends ys{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=da.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=ns.get(a);f===void 0&&(f=[],ns.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=ls("img");function l(){h(),e&&e(this);let f=ns.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}ns.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),da.remove(`image:${t}`);let d=ns.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(f)}ns.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),da.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var pr=class extends ys{constructor(t){super(t)}load(t,e,n,s){let r=new He,a=new Wa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var la=new F,ca=new Pn,Cn=new F,mr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(la,ca,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ri=new F,Sh=new yt,bh=new yt,Ze=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,bh),e.subVectors(bh,Sh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ui=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var is=-90,ss=1,Ms=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new Ze(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new Ze(is,ss,t,e);a.layers=this.layers,this.add(a);let o=new Ze(is,ss,t,e);o.layers=this.layers,this.add(o);let l=new Ze(is,ss,t,e);l.layers=this.layers,this.add(l);let c=new Ze(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xa=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",Ef=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Cf="[^"+cc.replace("\\.","")+"]",Rf=/((?:WC+[\/:])*)/.source.replace("WC",hc),Pf=/(WCOD+)?/.source.replace("WCOD",Cf),If=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Df=new RegExp("^"+Rf+Pf+If+Lf+"$"),Nf=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ef,"")}static parseTrackName(t){let e=Df.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Il;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var wh=new me,gr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ci(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wh),this}intersectObject(t,e=!0,n=[]){return Ll(t,this,n,e),n.sort(Th),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ll(t[s],this,n,e);return n.sort(Th),n}};function Th(i,t){return i.distance-t.distance}function Ll(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ll(r[a],t,e,!0)}}var gc=class gc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};gc.prototype.isMatrix2=!0;var Dl=gc;function uc(i,t,e,n){let s=Uf(n);switch(e){case $l:return i*t;case Ql:return i*t/s.components*s.byteLength;case eo:return i*t/s.components*s.byteLength;case pi:return i*t*2/s.components*s.byteLength;case no:return i*t*2/s.components*s.byteLength;case jl:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case io:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(t,8)/4;case so:case ao:return Math.max(i,8)*Math.max(t,8)/2;case lo:case co:case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case Ar:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Po:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uf(i){switch(i){case sn:case Yl:return{byteLength:1,components:1};case Ts:case Zl:case rn:return{byteLength:2,components:1};case Qa:case to:return{byteLength:2,components:4};case vn:case ja:case yn:return{byteLength:4,components:1};case Jl:case Kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Of(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],M=f[u];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++d,f[d]=M)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let M=f[u];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Up=`uniform sampler2D dfgLUT;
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
}`,Fp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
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
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,h0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Bf,alphahash_pars_fragment:zf,alphamap_fragment:kf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Hf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:Kf,iridescence_fragment:$f,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:ep,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:xp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:vp,fog_vertex:yp,fog_pars_vertex:Mp,fog_fragment:Sp,fog_pars_fragment:bp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Ep,lights_pars_begin:Cp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Np,lights_physical_pars_fragment:Up,lights_fragment_begin:Fp,lights_fragment_maps:Op,lights_fragment_end:Bp,lightprobes_pars_fragment:zp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Hp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Kp,morphcolor_vertex:$p,morphnormal_vertex:jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:ym,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:bm,skinning_pars_vertex:wm,skinning_vertex:Tm,skinnormal_vertex:Am,specularmap_fragment:Em,specularmap_pars_fragment:Cm,tonemapping_fragment:Rm,tonemapping_pars_fragment:Pm,transmission_fragment:Im,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Nm,uv_vertex:Um,worldpos_vertex:Fm,background_vert:Om,background_frag:Bm,backgroundCube_vert:zm,backgroundCube_frag:km,cube_vert:Gm,cube_frag:Vm,depth_vert:Hm,depth_frag:Wm,distance_vert:Xm,distance_frag:qm,equirect_vert:Ym,equirect_frag:Zm,linedashed_vert:Jm,linedashed_frag:Km,meshbasic_vert:$m,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:t0,meshmatcap_vert:e0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:o0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:h0,points_vert:u0,points_frag:d0,shadow_vert:f0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},It={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Un={basic:{uniforms:Xe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Xe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Xe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Xe([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Xe([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new jt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Xe([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Xe([It.points,It.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Xe([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Xe([It.common,It.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Xe([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Xe([It.sprite,It.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Xe([It.common,It.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Xe([It.lights,It.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Un.physical={uniforms:Xe([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Fo={r:0,b:0,g:0},x0=new me,Ou=new $t;Ou.set(-1,0,0,0,1,0,0,0,1);function _0(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(_){let b=!1,y=u(_);y===null?x(a,o):y&&y.isColor&&(x(y,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(_,b){let y=u(b);y&&y.isCubeTexture?(c===void 0&&(c=new ee(new ms(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ki(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ou),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==pe,(h!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ee(new In(2,2),new Je({name:"BackgroundMaterial",uniforms:ki(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,b){_.getRGB(Fo,lc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,x(a,o)},render:m,addToRenderList:M,dispose:p}}function v0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,z,q,T,N){let B=!1,D=f(P,T,q,z);r!==D&&(r=D,c(r.object)),B=u(P,T,q,N),B&&m(P,T,q,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(P,z,q,T),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,z,q,T){let N=T.wireframe===!0,B=n[z.id];B===void 0&&(B={},n[z.id]=B);let D=P.isInstancedMesh===!0?P.id:0,Z=B[D];Z===void 0&&(Z={},B[D]=Z);let O=Z[q.id];O===void 0&&(O={},Z[q.id]=O);let W=O[N];return W===void 0&&(W=d(l()),O[N]=W),W}function d(P){let z=[],q=[],T=[];for(let N=0;N<e;N++)z[N]=0,q[N]=0,T[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:q,attributeDivisors:T,object:P,attributes:{},index:null}}function u(P,z,q,T){let N=r.attributes,B=z.attributes,D=0,Z=q.getAttributes();for(let O in Z)if(Z[O].location>=0){let J=N[O],lt=B[O];if(lt===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(lt=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(lt=P.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;D++}return r.attributesNum!==D||r.index!==T}function m(P,z,q,T){let N={},B=z.attributes,D=0,Z=q.getAttributes();for(let O in Z)if(Z[O].location>=0){let J=B[O];J===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),N[O]=lt,D++}r.attributes=N,r.attributesNum=D,r.index=T}function M(){let P=r.newAttributes;for(let z=0,q=P.length;z<q;z++)P[z]=0}function x(P){p(P,0)}function p(P,z){let q=r.newAttributes,T=r.enabledAttributes,N=r.attributeDivisors;q[P]=1,T[P]===0&&(i.enableVertexAttribArray(P),T[P]=1),N[P]!==z&&(i.vertexAttribDivisor(P,z),N[P]=z)}function _(){let P=r.newAttributes,z=r.enabledAttributes;for(let q=0,T=z.length;q<T;q++)z[q]!==P[q]&&(i.disableVertexAttribArray(q),z[q]=0)}function b(P,z,q,T,N,B,D){D===!0?i.vertexAttribIPointer(P,z,q,N,B):i.vertexAttribPointer(P,z,q,T,N,B)}function y(P,z,q,T){M();let N=T.attributes,B=q.getAttributes(),D=z.defaultAttributeValues;for(let Z in B){let O=B[Z];if(O.location>=0){let W=N[Z];if(W===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){let J=W.normalized,lt=W.itemSize,it=t.get(W);if(it===void 0)continue;let H=it.buffer,ht=it.type,_t=it.bytesPerElement,ft=ht===i.INT||ht===i.UNSIGNED_INT||W.gpuType===ja;if(W.isInterleavedBufferAttribute){let ct=W.data,Tt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Vt=W.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Pt=0;Pt<O.locationSize;Pt++)p(O.location+Pt,ct.meshPerAttribute);P.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Pt=0;Pt<O.locationSize;Pt++)x(O.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Pt=0;Pt<O.locationSize;Pt++)b(O.location+Pt,lt/O.locationSize,ht,J,Tt*_t,(Vt+lt/O.locationSize*Pt)*_t,ft)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<O.locationSize;ct++)p(O.location+ct,W.meshPerAttribute);P.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<O.locationSize;ct++)x(O.location+ct);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ct=0;ct<O.locationSize;ct++)b(O.location+ct,lt/O.locationSize,ht,J,lt*_t,lt/O.locationSize*ct*_t,ft)}}else if(D!==void 0){let J=D[Z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}_()}function E(){I();for(let P in n){let z=n[P];for(let q in z){let T=z[q];for(let N in T){let B=T[N];for(let D in B)h(B[D].object),delete B[D];delete T[N]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;let z=n[P.id];for(let q in z){let T=z[q];for(let N in T){let B=T[N];for(let D in B)h(B[D].object),delete B[D];delete T[N]}}delete n[P.id]}function v(P){for(let z in n){let q=n[z];for(let T in q){let N=q[T];if(N[P.id]===void 0)continue;let B=N[P.id];for(let D in B)h(B[D].object),delete B[D];delete N[P.id]}}}function g(P){for(let z in n){let q=n[z],T=P.isInstancedMesh===!0?P.id:0,N=q[T];if(N!==void 0){for(let B in N){let D=N[B];for(let Z in D)h(D[Z].object),delete D[Z];delete N[B]}delete q[T],Object.keys(q).length===0&&delete n[z]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:g,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:x,disableUnusedAttributes:_}}function y0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==an&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let g=v===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==sn&&v!==yn&&!g&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:A}}function S0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,M=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let _=r?0:n,b=_*4,y=p.clippingState||null;l.value=y,y=h(m,d,b,u);for(let E=0;E!==b;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let M=f!==null?f.length:0,x=null;if(M!==0){if(x=l.value,m!==!0||x===null){let p=u+M*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,y=u;b!==M;++b,y+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var Pr=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Fi});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===_n&&(e.minFilter=Ae),new Ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},mu=256,b0=3,w0=20,Bu=256,zu=16,T0=3,A0=new F,E0=new jt,Cs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new ee(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=A0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(E0));let x=new Ms(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,au(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ws?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gu(t,!1,!1),n=Math.log2(t)-b0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bi||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C0(),this._integrationMaterial=R0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-T0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function gu(i,t,e){return new Pr(i,{minFilter:_n,generateMipmaps:t,type:rn,colorSpace:qs,depthBuffer:e})}function Ir(i,t,e){return new Je({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Oe,blending:Fi,depthTest:!1,depthWrite:!1})}function C0(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bu}u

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
	`)}function R0(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zu}},`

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
	`)}function P0(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function xu(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _u(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ja||u===Ka)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let M=new Pr(m.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Ja||u===Ka,M=u===Bi||u===ws;if(m||M){let x=e.get(d),p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Cs(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let _=d.image;return m&&_&&_.height>0||M&&_&&l(_)?(n===null&&(n=new Cs(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,u){return u===Ja?d.mapping=Bi:u===Ka&&(d.mapping=ws),d}function l(d){let u=0,m=6;for(let M=0;M<m;M++)d[M]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function L0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function D0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function f(m){let M=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let _=M!==null?M.array.length:x.array.length/3-1,b=x.count>=65535?$s:Ks,y=new b(Math.ceil(_/3)*6,1),E=y.array;if(M!==null){let v=M.array;p=M.version;for(let g=0,I=0;g<_;g+=3){let C=v[g+0],P=v[g+1],z=v[g+2];E[I++]=C,E[I++]=P,E[I++]=P,E[I++]=z,E[I++]=z,E[I++]=C}}else{p=x.version;for(let v=0,g=0;v<_;v+=3){let I=v+0,C=v+1,P=v+2;E[g++]=I,E[g++]=C,E[g++]=C,E[g++]=P,E[g++]=P,E[g++]=I}}y.version=p;let A=r.get(m);A&&t.remove(A),r.set(m,y)}function d(m){let M=r.get(m);if(M){let x=m.index;x!==null&&M.version<x.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function N0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let M=0;for(let x=0;x<u;x++)M+=d[x];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F0(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;u===!0&&(b=1),m===!0&&(b=2),M===!0&&(b=3);let y=o.attributes.position.count*b,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*E*4*f),v=new Js(A,y,E,f);v.type=yn,v.needsUpdate=!0;let g=b*4;for(let C=0;C<f;C++){let P=x[C],z=p[C],q=_[C],T=y*E*4*C;for(let N=0;N<P.count;N++){let B=N*g;u===!0&&(s.fromBufferAttribute(P,N),A[T+B+0]=s.x,A[T+B+1]=s.y,A[T+B+2]=s.z,A[T+B+3]=0),m===!0&&(s.fromBufferAttribute(z,N),A[T+B+4]=s.x,A[T+B+5]=s.y,A[T+B+6]=s.z,A[T+B+7]=0),M===!0&&(s.fromBufferAttribute(q,N),A[T+B+8]=s.x,A[T+B+9]=s.y,A[T+B+10]=s.z,A[T+B+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new yt(y,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let M=0;M<c.length;M++)u+=c[M];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function O0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var B0={[kl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Hl]:"ACES_FILMIC_TONE_MAPPING",[yr]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function z0(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Re;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let f=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ee(h,f),u=new Ui(-1,1,1,-1,0,1),m=null,M=null,x=!1,p,_=null,b=[],y=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<b.length;v++){let g=b[v];g.setSize&&g.setSize(E,A)}},this.setEffects=function(E){b=E,y=b.length>0&&b[0].isRenderPass===!0;let A=a.width,v=a.height;b.length>0&&o===null&&(o=new We(A,v,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new We(A,v,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let g=s===!0&&b.some(I=>I.needsDepthTexture===!0);g!==(a.depthTexture!==null)&&(g===!0&&c===null&&(c=new Kn(A,v),r===!0&&(c.format=$n,c.type=zi)),a.dispose(),a.depthTexture=g?c:null,a.resolveDepthBuffer=g,a.storeMultisampledDepthBuffer=g);for(let I=0;I<b.length;I++){let C=b[I];C.setSize&&C.setSize(A,v),g&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(x||E.toneMapping===dn&&b.length===0)return!1;if(_=A,A!==null){let v=A.width,g=A.height;(a.width!==v||a.height!==g)&&this.setSize(v,g)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=dn,!0},this.hasRenderPass=function(){return y},this.end=function(E,A){E.toneMapping=p,x=!0;let v=a,g=o;for(let I=0;I<b.length;I++){let C=b[I];C.enabled!==!1&&(C.render(E,g,v,A),C.needsSwap!==!1&&(v=g,g=g===o?l:o))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,f.defines={},ae.getTransfer(m)===pe&&(f.defines.SRGB_TRANSFER="");let I=B0[M];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(d,u),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ku=new He,Gu=new Kn(1,1),Vu=new Qs(1),Hu=new Js,Wu=new Ta,Xu=new js,vu=[],yu=[],Mu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Ie(e,n)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),Ie(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),Ie(e,n)}}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=nc,i.needsUpdate=!0),i}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(Gu):r=ku,e.setTexture2D(t||r,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(Vu):r=Xu,e.setTextureCube(t||r,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function rg(i){switch(i){case 5126:return k0;case 35664:return G0;case 35665:return V0;case 35666:return H0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return K0;case 5125:return $0;case 36294:return j0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(i,t){i.uniform1fv(this.addr,t)}function og(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function lg(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function cg(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function hg(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ug(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dg(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fg(i,t){i.uniform1iv(this.addr,t)}function pg(i,t){i.uniform2iv(this.addr,t)}function mg(i,t){i.uniform3iv(this.addr,t)}function gg(i,t){i.uniform4iv(this.addr,t)}function xg(i,t){i.uniform1uiv(this.addr,t)}function _g(i,t){i.uniform2uiv(this.addr,t)}function vg(i,t){i.uniform3uiv(this.addr,t)}function yg(i,t){i.uniform4uiv(this.addr,t)}function Mg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(Gu):a=ku;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wu,r[a])}function bg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(Vu):a=Xu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function wg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function Tg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return _g;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return wg}}var vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function Ag(i,t,e){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),a=xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wu(e,c===void 0?new vc(o,i,t):new yc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Mc(o),wu(e,f)),e=f}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ag(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Eg=37297,Cg=0;function Rg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Au=new $t;function Pg(i){ae._getMatrix(Au,ae.workingColorSpace,i);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ys:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rg(i.getShaderSource(t),o)}else return r}function Ig(i,t){let e=Pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lg={[kl]:"Linear",[Gl]:"Reinhard",[Vl]:"Cineon",[Hl]:"ACESFilmic",[yr]:"AgX",[Xl]:"Neutral",[Wl]:"Custom"};function Dg(i,t){let e=Lg[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new F;function Ng(){ae.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(Bg,zg)}function zg(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(e)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(kg,Gg)}function Gg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vg={[xr]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function Hg(i){return Vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wg={[ws]:"ENVMAP_MODE_REFRACTION"};function Xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qg={[zl]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function Yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qg[i.combine]||"ENVMAP_BLENDING_NONE"}function Zg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xg(e),f=Yg(e),d=Ug(e),u=Fg(r),m=s.createProgram(),M,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rr).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rr).join(`
`),x.length>0&&(x+=`
`)):(M=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),x=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dn?"#define TONE_MAPPING":"",e.toneMapping!==dn?te.tonemapping_pars_fragment:"",e.toneMapping!==dn?Dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Sc(a),a=Cu(a,e),a=Ru(a,e),o=Sc(o),o=Cu(o,e),o=Ru(o,e),a=Pu(a),o=Pu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=p+M+a,b=p+x+o,y=Tu(s,s.VERTEX_SHADER,_),E=Tu(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(y)||"",q=s.getShaderInfoLog(E)||"",T=P.trim(),N=z.trim(),B=q.trim(),D=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,E);else{let O=Eu(s,y,"vertex"),W=Eu(s,E,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+T+`
`+O+`
`+W)}else T!==""?qt("WebGLProgram: Program Info Log:",T):(N===""||B==="")&&(Z=!1);Z&&(C.diagnostics={runnable:D,programLog:T,vertexShader:{log:N,prefix:M},fragmentShader:{log:B,prefix:x}})}s.deleteShader(y),s.deleteShader(E),v=new Es(s,m),g=Og(s,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let g;this.getAttributes=function(){return g===void 0&&A(this),g};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Eg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var Jg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wc(t),e.set(t,n)),n}},wc=class{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}};function Kg(i){return i===pi||i===Ar||i===Er}function $g(i,t,e,n,s,r){let a=new us,o=new bc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,g,I,C,P,z){let q=C.fog,T=P.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||N,B),Z=d[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,J=W!==void 0?W.length:0,lt=0;T.morphAttributes.position!==void 0&&(lt=1),T.morphAttributes.normal!==void 0&&(lt=2),T.morphAttributes.color!==void 0&&(lt=3);let it,H,ht,_t;if(Z){let ut=Un[Z];it=ut.vertexShader,H=ut.fragmentShader}else{it=v.vertexShader,H=v.fragmentShader;let ut=o.getVertexShaderStage(v),Gt=o.getFragmentShaderStage(v);o.update(v,ut,Gt),ht=ut.id,_t=Gt.id}let ft=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Tt=P.isInstancedMesh===!0,Vt=P.isBatchedMesh===!0,Pt=!!v.map,zt=!!v.matcap,Ht=!!D,st=Ht&&D.isPMREMTexture===!0,gt=!!v.aoMap,xt=!!v.lightMap,bt=!!v.bumpMap&&v.wireframe===!1,vt=!!v.normalMap,Ot=!!v.displacementMap,Dt=!!v.emissiveMap,Xt=!!v.metalnessMap,Yt=!!v.roughnessMap,Wt=v.anisotropy>0,G=v.clearcoat>0,xe=v.diffuseRoughness>0,Zt=v.dispersion>0,ce=v.retroreflectivity>0,Et=v.iridescence>0,ve=v.sheen>0,kt=v.transmission>0,Jt=Wt&&!!v.anisotropyMap,R=G&&!!v.clearcoatMap,S=G&&!!v.clearcoatNormalMap,K=G&&!!v.clearcoatRoughnessMap,pt=xe&&!!v.diffuseRoughnessMap,at=Et&&!!v.iridescenceMap,mt=Et&&!!v.iridescenceThicknessMap,St=ve&&!!v.sheenColorMap,tt=ve&&!!v.sheenRoughnessMap,rt=!!v.specularMap,wt=!!v.specularColorMap,U=!!v.specularIntensityMap,ot=kt&&!!v.transmissionMap,et=kt&&!!v.thicknessMap,At=!!v.gradientMap,Mt=!!v.alphaMap,L=v.alphaTest>0,V=!!v.alphaHash,Y=!!v.extensions,X=dn;v.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(X=i.toneMapping);let nt=st?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,dt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:it,fragmentShader:H,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Vt,batchingColor:Vt&&P._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&P.instanceColor!==null,instancingMorph:Tt&&P.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:zt,envMap:Ht,envMapMode:Ht&&D.mapping,envMapPMREM:st,envMapMaxLod:st?nt.length-1:null,envMapSize:st?nt[0].width:null,aoMap:gt,lightMap:xt,bumpMap:bt,normalMap:vt,displacementMap:Ot,emissiveMap:Dt,normalMapObjectSpace:vt&&v.normalMapType===Zh,normalMapTangentSpace:vt&&v.normalMapType===Uo,packedNormalMap:vt&&v.normalMapType===Uo&&Kg(v.normalMap.format),metalnessMap:Xt,roughnessMap:Yt,anisotropy:Wt,anisotropyMap:Jt,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:xe,diffuseRoughnessMap:pt,dispersion:Zt,retroreflection:ce,iridescence:Et,iridescenceMap:at,iridescenceThicknessMap:mt,sheen:ve,sheenColorMap:St,sheenRoughnessMap:tt,specularMap:rt,specularColorMap:wt,specularIntensityMap:U,transmission:kt,transmissionMap:ot,thicknessMap:et,gradientMap:At,opaque:v.transparent===!1&&v.blending===bs&&v.alphaToCoverage===!1,alphaMap:Mt,alphaTest:L,alphaHash:V,combine:v.combine,mapUv:Pt&&u(v.map.channel),aoMapUv:gt&&u(v.aoMap.channel),lightMapUv:xt&&u(v.lightMap.channel),bumpMapUv:bt&&u(v.bumpMap.channel),normalMapUv:vt&&u(v.normalMap.channel),displacementMapUv:Ot&&u(v.displacementMap.channel),emissiveMapUv:Dt&&u(v.emissiveMap.channel),metalnessMapUv:Xt&&u(v.metalnessMap.channel),roughnessMapUv:Yt&&u(v.roughnessMap.channel),anisotropyMapUv:Jt&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(v.sheenRoughnessMap.channel),specularMapUv:rt&&u(v.specularMap.channel),specularColorMapUv:wt&&u(v.specularColorMap.channel),specularIntensityMapUv:U&&u(v.specularIntensityMap.channel),transmissionMapUv:ot&&u(v.transmissionMap.channel),thicknessMapUv:et&&u(v.thicknessMap.channel),alphaMapUv:Mt&&u(v.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(vt||Wt),vertexNormals:!!T.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!T.attributes.uv&&(Pt||Mt),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||T.attributes.normal===void 0&&vt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:lt,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:z.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:X,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===pe,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dn,flipSided:v.side===Oe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Y&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&v.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function M(v){let g=[];if(v.shaderID?g.push(v.shaderID):(g.push(v.customVertexShaderID),g.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)g.push(I),g.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(x(g,v),p(g,v),g.push(i.outputColorSpace)),g.push(v.customProgramCacheKey),g.join()}function x(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapPMREM),v.push(g.envMapMaxLod),v.push(g.envMapSize),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.diffuseRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.numSunLights),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numSunLightShadows),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.numLightProbeGrids),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)}function p(v,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let g=d[v.type],I;if(g){let C=Un[g];I=du.clone(C.uniforms)}else I=v.uniforms;return I}function b(v,g){let I=h.get(g);return I!==void 0?++I.usedTimes:(I=new Zg(i,g,v,s),c.push(I),h.set(g,I)),I}function y(v){if(--v.usedTimes===0){let g=c.indexOf(v);c[g]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:A}}function jg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Du(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,M,x,p){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:x,group:p},i[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=m,_.materialVariant=a(d),_.groupOrder=M,_.renderOrder=d.renderOrder,_.z=x,_.group=p),t++,_}function l(d,u,m,M,x,p,_){_.reversedDepth===!0&&(x=-x);let b=o(d,u,m,M,x,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(d,u,m,M,x,p){let _=o(d,u,m,M,x,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,u){e.length>1&&e.sort(d||Qg),n.length>1&&n.sort(u||Lu),s.length>1&&s.sort(u||Lu)}function f(){for(let d=t,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function tx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Du,i.set(n,[a])):s>=r.length?(a=new Du,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new jt};break;case"SpotLight":e={position:new F,direction:new F,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ix=0;function sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rx(i){let t=new ex,e=nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new me,a=new me;function o(c){let h=0,f=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let u=0,m=0,M=0,x=0,p=0,_=0,b=0,y=0,E=0,A=0,v=0,g=0,I=0,C=0;c.sort(sx);for(let z=0,q=c.length;z<q;z++){let T=c[z],N=T.color,B=T.intensity,D=T.distance,Z=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===pi?Z=T.shadow.map.texture:Z=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=N.r*B,f+=N.g*B,d+=N.b*B;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],B);C++}else if(T.isSunLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,J=e.get(T);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=Z;let lt=W.getViewportCount();for(let it=0;it<lt;it++)n.sunShadowMatrix[M+it]=W.getMatrix(it),n.sunShadowCascade[M+it]=W._cascadeData[it];M+=lt,m++}n.sun[u]=O,u++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,J=e.get(T);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[x]=J,n.directionalShadowMap[x]=Z,n.directionalShadowMatrix[x]=T.shadow.matrix,E++}n.directional[x]=O,x++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(N).multiplyScalar(B),O.distance=D,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[_]=O;let W=T.shadow;if(T.map&&(n.spotLightMap[g]=T.map,g++,W.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[_]=W.matrix,T.castShadow){let J=e.get(T);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=Z,v++}_++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(N).multiplyScalar(B),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[b]=O,b++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let W=T.shadow,J=e.get(T);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=T.shadow.matrix,A++}n.point[p]=O,p++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(B),O.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[y]=O,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.sunLength!==u||P.directionalLength!==x||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==b||P.hemiLength!==y||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==A||P.numSpotShadows!==v||P.numSpotMaps!==g||P.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=x,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+g-I,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,P.sunLength=u,P.directionalLength=x,P.pointLength=p,P.spotLength=_,P.rectAreaLength=b,P.hemiLength=y,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=A,P.numSpotShadows=v,P.numSpotMaps=g,P.numLightProbes=C,n.version=ix++)}function l(c,h){let f=0,d=0,u=0,m=0,M=0,x=0,p=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(y.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function Nu(i){let t=new rx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ax(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nu(i),t.set(s,[o])):r>=a.length?(o=new Nu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`,cx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],hx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Uu=new me,Cr=new F,_c=new F;function ux(i,t,e){let n=new Pi,s=new yt,r=new yt,a=new ge,o=new Da,l=new Na,c={},h=e.maxTextureSize,f={[Ln]:Oe,[Oe]:Ln,[Dn]:Dn},d=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ox,fragmentShader:lx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ee(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let p=this.type;this.render=function(A,v,g){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Ch&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Fi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=p!==this.type;q&&v.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(N=>N.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,N=A.length;T<N;T++){let B=A[T],D=B.shadow;if(D===void 0){qt("WebGLShadowMap:",B,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Z=D.getFrameExtents();s.multiply(Z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,D.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||q===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ss){if(B.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new We(s.x,s.y,{format:pi,type:rn,minFilter:Ae,magFilter:Ae,generateMipmaps:!1}),D.map.texture.name=B.name+".shadowMap",D.map.depthTexture=new Kn(s.x,s.y,yn),D.map.depthTexture.name=B.name+".shadowMapDepth",D.map.depthTexture.format=Zn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ne,D.map.depthTexture.magFilter=Ne}else B.isPointLight?(D.map=new Pr(s.x),D.map.depthTexture=new Qs(s.x,vn)):(D.map=new We(s.x,s.y),D.map.depthTexture=new Kn(s.x,s.y,vn)),D.map.depthTexture.name=B.name+".shadowMap",D.map.depthTexture.format=Zn,this.type===xr?(D.map.depthTexture.compareFunction=O?ec:tc,D.map.depthTexture.minFilter=Ae,D.map.depthTexture.magFilter=Ae):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ne,D.map.depthTexture.magFilter=Ne);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let W=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();B.isPointLight!==!0&&D.updateMatrices(B,g);let J=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:g.layers;for(let lt=0;lt<W;lt++){let it=D.getCamera(lt);if(B.isPointLight){let H=D.camera,ht=D.matrix,_t=B.distance||H.far;_t!==H.far&&(H.far=_t,H.updateProjectionMatrix()),Cr.setFromMatrixPosition(B.matrixWorld),H.position.copy(Cr),_c.copy(H.position),_c.add(cx[lt]),H.up.copy(hx[lt]),H.lookAt(_c),H.updateMatrixWorld(),ht.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Uu.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Uu,H.coordinateSystem,H.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(D.map),i.clear());let H=D.getViewport(lt);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),z.viewport(a)}n=D.getFrustum(lt),y(v,g,it,B,J,this.type)}D.isPointLightShadow!==!0&&this.type===Ss&&_(D,g),D.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(I,C,P)};function _(A,v){let g=t.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new We(s.x,s.y,{format:pi,type:rn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,g,d,M,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,g,u,M,null)}function b(A,v,g,I){let C=null,P=g.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)C=P;else if(C=g.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=C.uuid,q=v.uuid,T=c[z];T===void 0&&(T={},c[z]=T);let N=T[q];N===void 0&&(N=C.clone(),T[q]=N,v.addEventListener("dispose",E)),C=N}if(C.visible=v.visible,C.wireframe=v.wireframe,I===Ss?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:f[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,g.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=g}return C}function y(A,v,g,I,C,P){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Ss)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,A.matrixWorld);let T=t.update(A),N=A.material;if(Array.isArray(N)){let B=T.groups;for(let D=0,Z=B.length;D<Z;D++){let O=B[D],W=N[O.materialIndex];if(W&&W.visible){let J=b(A,W,I,P);A.onBeforeShadow(i,A,v,g,T,J,O),i.renderBufferDirect(g,null,T,J,A,O),A.onAfterShadow(i,A,v,g,T,J,O)}}}else if(N.visible){let B=b(A,N,I,P);A.onBeforeShadow(i,A,v,g,T,B,null),i.renderBufferDirect(g,null,T,B,A,null),A.onAfterShadow(i,A,v,g,T,B,null)}}let q=A.children;for(let T=0,N=q.length;T<N;T++)y(q[T],v,g,I,C,P)}function E(A){A.target.removeEventListener("dispose",E);for(let g in c){let I=c[g],C=A.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function dx(i,t){function e(){let U=!1,ot=new ge,et=null,At=new ge(0,0,0,0);return{setMask:function(Mt){et!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),et=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,L,V,Y,X){X===!0&&(Mt*=Y,L*=Y,V*=Y),ot.set(Mt,L,V,Y),At.equals(ot)===!1&&(i.clearColor(Mt,L,V,Y),At.copy(ot))},reset:function(){U=!1,et=null,At.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,et=null,At=null,Mt=null;return{setReversed:function(L){if(ot!==L){let V=t.get("EXT_clip_control");L?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),ot=L;let Y=Mt;Mt=null,this.setClear(Y)}},getReversed:function(){return ot},setTest:function(L){L?ct(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(L){et!==L&&!U&&(i.depthMask(L),et=L)},setFunc:function(L){if(ot&&(L=ru[L]),At!==L){switch(L){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=L}},setLocked:function(L){U=L},setClear:function(L){Mt!==L&&(Mt=L,ot&&(L=1-L),i.clearDepth(L))},reset:function(){U=!1,et=null,At=null,Mt=null,ot=!1}}}function s(){let U=!1,ot=null,et=null,At=null,Mt=null,L=null,V=null,Y=null,X=null;return{setTest:function(nt){U||(nt?ct(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(nt){ot!==nt&&!U&&(i.stencilMask(nt),ot=nt)},setFunc:function(nt,dt,ut){(et!==nt||At!==dt||Mt!==ut)&&(i.stencilFunc(nt,dt,ut),et=nt,At=dt,Mt=ut)},setOp:function(nt,dt,ut){(L!==nt||V!==dt||Y!==ut)&&(i.stencilOp(nt,dt,ut),L=nt,V=dt,Y=ut)},setLocked:function(nt){U=nt},setClear:function(nt){X!==nt&&(i.clearStencil(nt),X=nt)},reset:function(){U=!1,ot=null,et=null,At=null,Mt=null,L=null,V=null,Y=null,X=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],M=null,x=!1,p=null,_=null,b=null,y=null,E=null,A=null,v=null,g=new jt(0,0,0),I=0,C=!1,P=null,z=null,q=null,T=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=Z>=2);let W=null,J={},lt=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),H=new ge().fromArray(lt),ht=new ge().fromArray(it);function _t(U,ot,et,At){let Mt=new Uint8Array(4),L=i.createTexture();i.bindTexture(U,L),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let V=0;V<et;V++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(ot+V,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return L}let ft={};ft[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(as),bt(!1),vt(Nl),ct(i.CULL_FACE),gt(Fi);function ct(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Tt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Vt(U,ot){return d[U]!==ot?(i.bindFramebuffer(U,ot),d[U]=ot,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Pt(U,ot){let et=m,At=!1;if(U){et=u.get(ot),et===void 0&&(et=[],u.set(ot,et));let Mt=U.textures;if(et.length!==Mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let L=0,V=Mt.length;L<V;L++)et[L]=i.COLOR_ATTACHMENT0+L;et.length=Mt.length,At=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,At=!0);At&&i.drawBuffers(et)}function zt(U){return M!==U?(i.useProgram(U),M=U,!0):!1}let Ht={[Oi]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};Ht[Ih]=i.MIN,Ht[Za]=i.MAX;let st={[Lh]:i.ZERO,[vr]:i.ONE,[Dh]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Uh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Vh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(U,ot,et,At,Mt,L,V,Y,X,nt){if(U===Fi){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),U!==Ya){if(U!==p||nt!==C){if((_!==Oi||E!==Oi)&&(i.blendEquation(i.FUNC_ADD),_=Oi,E=Oi),nt)switch(U){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",U);break}else switch(U){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",U);break}b=null,y=null,A=null,v=null,g.set(0,0,0),I=0,p=U,C=nt}return}Mt=Mt||ot,L=L||et,V=V||At,(ot!==_||Mt!==E)&&(i.blendEquationSeparate(Ht[ot],Ht[Mt]),_=ot,E=Mt),(et!==b||At!==y||L!==A||V!==v)&&(i.blendFuncSeparate(st[et],st[At],st[L],st[V]),b=et,y=At,A=L,v=V),(Y.equals(g)===!1||X!==I)&&(i.blendColor(Y.r,Y.g,Y.b,X),g.copy(Y),I=X),p=U,C=!1}function xt(U,ot){U.side===Dn?Tt(i.CULL_FACE):ct(i.CULL_FACE);let et=U.side===Oe;ot&&(et=!et),bt(et),U.blending===bs&&U.transparent===!1?gt(Fi):gt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let At=U.stencilWrite;o.setTest(At),At&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function vt(U){U!==Ah?(ct(i.CULL_FACE),U!==z&&(U===Nl?i.cullFace(i.BACK):U===Eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),z=U}function Ot(U){U!==q&&(D&&i.lineWidth(U),q=U)}function Dt(U,ot,et){U?(ct(i.POLYGON_OFFSET_FILL),(T!==ot||N!==et)&&(T=ot,N=et,a.getReversed()&&(ot=-ot,et=-et),i.polygonOffset(ot,et))):Tt(i.POLYGON_OFFSET_FILL)}function Xt(U){U?ct(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function Yt(U){U===void 0&&(U=i.TEXTURE0+B-1),W!==U&&(i.activeTexture(U),W=U)}function Wt(U,ot,et){et===void 0&&(W===null?et=i.TEXTURE0+B-1:et=W);let At=J[et];At===void 0&&(At={type:void 0,texture:void 0},J[et]=At),(At.type!==U||At.texture!==ot)&&(W!==et&&(i.activeTexture(et),W=et),i.bindTexture(U,ot||ft[U]),At.type=U,At.texture=ot)}function G(){let U=J[W];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function ce(){try{i.texSubImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function Et(){try{i.texSubImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function Jt(){try{i.texStorage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){Kt("WebGLState:",U)}}function K(){try{i.texImage3D(...arguments)}catch(U){Kt("WebGLState:",U)}}function pt(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function at(U,ot){f[U]!==ot&&(i.pixelStorei(U,ot),f[U]=ot)}function mt(U){H.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),H.copy(U))}function St(U){ht.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function tt(U,ot){let et=c.get(ot);et===void 0&&(et=new WeakMap,c.set(ot,et));let At=et.get(U);At===void 0&&(At=i.getUniformBlockIndex(ot,U.name),i.uniformBlockBinding(ot,At,At),et.set(U,At))}function rt(U,ot,et){let Mt=c.get(ot).get(U);l[Mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,et),l[Mt]=et)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,J={},d={},l={},u=new WeakMap,m=[],M=null,x=!1,p=null,_=null,b=null,y=null,E=null,A=null,v=null,g=new jt(0,0,0),I=0,C=!1,P=null,z=null,q=null,T=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Tt,bindFramebuffer:Vt,drawBuffers:Pt,useProgram:zt,setBlending:gt,setMaterial:xt,setFlipSided:bt,setCullFace:vt,setLineWidth:Ot,setPolygonOffset:Dt,setScissorTest:Xt,activeTexture:Yt,bindTexture:Wt,unbindTexture:G,compressedTexImage2D:xe,compressedTexImage3D:Zt,texImage2D:S,texImage3D:K,pixelStorei:at,getParameter:pt,updateUBOMapping:tt,uniformBlockBinding:rt,texStorage2D:Jt,texStorage3D:R,texSubImage2D:ce,texSubImage3D:Et,compressedTexSubImage2D:ve,compressedTexSubImage3D:kt,scissor:mt,viewport:St,reset:wt}}function fx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,M=new FinalizationRegistry(R=>m.delete(R)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function p(R,S){return x?new OffscreenCanvas(R,S):ls("canvas")}function _(R,S,K){let pt=1,at=Jt(R);if((at.width>K||at.height>K)&&(pt=K/Math.max(at.width,at.height)),pt<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let mt=Math.floor(pt*at.width),St=Math.floor(pt*at.height);d===void 0&&(d=p(mt,St));let tt=S?p(mt,St):d;return tt.width=mt,tt.height=St,tt.getContext("2d").drawImage(R,0,0,mt,St),qt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+mt+"x"+St+")."),tt}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function b(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,S,K,pt,at,mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;pt&&(St=t.get("EXT_texture_norm16"),St||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===i.RED&&(K===i.FLOAT&&(tt=i.R32F),K===i.HALF_FLOAT&&(tt=i.R16F),K===i.UNSIGNED_BYTE&&(tt=i.R8),K===i.UNSIGNED_SHORT&&St&&(tt=St.R16_EXT),K===i.SHORT&&St&&(tt=St.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.R8UI),K===i.UNSIGNED_SHORT&&(tt=i.R16UI),K===i.UNSIGNED_INT&&(tt=i.R32UI),K===i.BYTE&&(tt=i.R8I),K===i.SHORT&&(tt=i.R16I),K===i.INT&&(tt=i.R32I)),S===i.RG&&(K===i.FLOAT&&(tt=i.RG32F),K===i.HALF_FLOAT&&(tt=i.RG16F),K===i.UNSIGNED_BYTE&&(tt=i.RG8),K===i.UNSIGNED_SHORT&&St&&(tt=St.RG16_EXT),K===i.SHORT&&St&&(tt=St.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.RG8UI),K===i.UNSIGNED_SHORT&&(tt=i.RG16UI),K===i.UNSIGNED_INT&&(tt=i.RG32UI),K===i.BYTE&&(tt=i.RG8I),K===i.SHORT&&(tt=i.RG16I),K===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),K===i.UNSIGNED_INT&&(tt=i.RGB32UI),K===i.BYTE&&(tt=i.RGB8I),K===i.SHORT&&(tt=i.RGB16I),K===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),K===i.UNSIGNED_INT&&(tt=i.RGBA32UI),K===i.BYTE&&(tt=i.RGBA8I),K===i.SHORT&&(tt=i.RGBA16I),K===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&St&&(tt=St.RGB16_EXT),K===i.SHORT&&St&&(tt=St.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),S===i.RGBA){let rt=mt?Ys:ae.getTransfer(at);K===i.FLOAT&&(tt=i.RGBA32F),K===i.HALF_FLOAT&&(tt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(tt=rt===pe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&St&&(tt=St.RGBA16_EXT),K===i.SHORT&&St&&(tt=St.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(R,S){let K;return R?S===null||S===vn||S===zi?K=i.DEPTH24_STENCIL8:S===yn?K=i.DEPTH32F_STENCIL8:S===Ts&&(K=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vn||S===zi?K=i.DEPTH_COMPONENT24:S===yn?K=i.DEPTH_COMPONENT32F:S===Ts&&(K=i.DEPTH_COMPONENT16),K}function g(R,S){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ne&&R.minFilter!==Ae?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,m.add(S),M.register(R,S,S)}function C(R){let S=n.get(R).__ref;S!==void 0&&(m.delete(S),M.unregister(S))}function P(R){q(R.target)}function z(R){T(R.target)}function q(R){R.removeEventListener("dispose",P),C(R),B(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function T(R){R.removeEventListener("dispose",z),C(R),Z(R)}function N(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?T(S):q(S))}m.clear(),f.clear()}function B(R){let S=n.get(R);if(S.__webglInit===void 0)return;let K=R.source,pt=u.get(K);if(pt){let at=pt[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&D(R),Object.keys(pt).length===0&&u.delete(K)}n.remove(R)}function D(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let K=R.source,pt=u.get(K);delete pt[S.__cacheKey],a.memory.textures--}function Z(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&q(K),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let mt=0;mt<S.__webglFramebuffer[at].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[at][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let pt=R.textures;for(let at=0,mt=pt.length;at<mt;at++){let St=n.get(pt[at]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(pt[at])}n.remove(R)}let O=0;function W(){O=0}function J(){return O}function lt(R){O=R}function it(){let R=O;return R>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function H(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ht(R,S){let K=n.get(R);if(R.isVideoTexture&&ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let pt=R.image;if(pt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(K,R,S);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function _t(R,S){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){xt(K,R,S);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function ft(R,S){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){xt(K,R,S);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function ct(R,S){let K=n.get(R);if(R.version>0&&K.__version!==R.version){bt(K,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let Tt={[os]:i.REPEAT,[cn]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},Vt={[Ne]:i.NEAREST,[qh]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[Ae]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},Pt={[Kh]:i.NEVER,[nc]:i.ALWAYS,[$h]:i.LESS,[tc]:i.LEQUAL,[jh]:i.EQUAL,[ec]:i.GEQUAL,[Qh]:i.GREATER,[tu]:i.NOTEQUAL};function zt(R,S){if(S.type===yn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ae||S.magFilter===$a||S.magFilter===Mr||S.magFilter===_n||S.minFilter===Ae||S.minFilter===$a||S.minFilter===Mr||S.minFilter===_n)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Tt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Tt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Tt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Vt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Vt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ne||S.minFilter!==Mr&&S.minFilter!==_n||S.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(R,S){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P),I(S));let pt=S.source,at=u.get(pt);at===void 0&&(at={},u.set(pt,at));let mt=H(S);if(mt!==R.__cacheKey){at[mt]===void 0&&(at[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),at[mt].usedTimes++;let St=at[R.__cacheKey];St!==void 0&&(at[R.__cacheKey].usedTimes--,St.usedTimes===0&&D(S)),R.__cacheKey=mt,R.__webglTexture=at[mt].texture}return K}function st(R,S,K){return Math.floor(Math.floor(R/K)/S)}function gt(R,S,K,pt){let mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,pt,S.data);else{mt.sort((U,ot)=>U.start-ot.start);let St=0;for(let U=1;U<mt.length;U++){let ot=mt[St],et=mt[U],At=ot.start+ot.count,Mt=st(et.start,S.width,4),L=st(ot.start,S.width,4);et.start<=At+1&&Mt===L&&st(et.start+et.count-1,S.width,4)===Mt?ot.count=Math.max(ot.count,et.start+et.count-ot.start):(++St,mt[St]=et)}mt.length=St+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,ot=mt.length;U<ot;U++){let et=mt[U],At=Math.floor(et.start/4),Mt=Math.ceil(et.count/4),L=At%S.width,V=Math.floor(At/S.width),Y=Mt,X=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,L),e.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,L,V,Y,X,K,pt,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function xt(R,S,K){let pt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pt=i.TEXTURE_3D);let at=Ht(R,S),mt=S.source;e.bindTexture(pt,R.__webglTexture,i.TEXTURE0+K);let St=n.get(mt);if(mt.version!==St.__version||at===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let X=ae.getPrimaries(ae.workingColorSpace),nt=S.colorSpace===on?null:ae.getPrimaries(S.colorSpace),dt=S.colorSpace===on||X===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=_(S.image,!1,s.maxTextureSize);rt=kt(S,rt);let wt=r.convert(S.format,S.colorSpace),U=r.convert(S.type),ot=A(S.internalFormat,wt,U,S.normalized,S.colorSpace,S.isVideoTexture);zt(pt,S);let et,At=S.mipmaps,Mt=S.isVideoTexture!==!0,L=St.__version===void 0||at===!0,V=mt.dataReady,Y=g(S,rt);if(S.isDepthTexture)ot=v(S.format===$n,S.type),L&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,ot,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,wt,U,null));else if(S.isDataTexture)if(At.length>0){Mt&&L&&e.texStorage2D(i.TEXTURE_2D,Y,ot,At[0].width,At[0].height);for(let X=0,nt=At.length;X<nt;X++)et=At[X],Mt?V&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,et.width,et.height,wt,U,et.data):e.texImage2D(i.TEXTURE_2D,X,ot,et.width,et.height,0,wt,U,et.data);S.generateMipmaps=!1}else Mt?(L&&e.texStorage2D(i.TEXTURE_2D,Y,ot,rt.width,rt.height),V&&gt(S,rt,wt,U)):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,wt,U,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&L&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,ot,At[0].width,At[0].height,rt.depth);for(let X=0,nt=At.length;X<nt;X++)if(et=At[X],S.format!==an)if(wt!==null)if(Mt){if(V)if(S.layerUpdates.size>0){let dt=uc(et.width,et.height,S.format,S.type);for(let ut of S.layerUpdates){let Gt=et.data.subarray(ut*dt/et.data.BYTES_PER_ELEMENT,(ut+1)*dt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ut,et.width,et.height,1,wt,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,et.width,et.height,rt.depth,wt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ot,et.width,et.height,rt.depth,0,et.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,et.width,et.height,rt.depth,wt,U,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,ot,et.width,et.height,rt.depth,0,wt,U,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Mt&&L&&e.texStorage2D(i.TEXTURE_2D,Y,ot,At[0].width,At[0].height);for(let X=0,nt=At.length;X<nt;X++)et=At[X],S.format!==an?wt!==null?Mt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,et.width,et.height,wt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,X,ot,et.width,et.height,0,et.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?V&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,et.width,et.height,wt,U,et.data):e.texImage2D(i.TEXTURE_2D,X,ot,et.width,et.height,0,wt,U,et.data)}else if(S.isDataArrayTexture)if(Mt){if(L&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,ot,rt.width,rt.height,rt.depth),V)if(S.layerUpdates.size>0){let X=uc(rt.width,rt.height,S.format,S.type);for(let nt of S.layerUpdates){let dt=rt.data.subarray(nt*X/rt.data.BYTES_PER_ELEMENT,(nt+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,wt,U,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,U,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,rt.width,rt.height,rt.depth,0,wt,U,rt.data);else if(S.isData3DTexture)Mt?(L&&e.texStorage3D(i.TEXTURE_3D,Y,ot,rt.width,rt.height,rt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,U,rt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,rt.width,rt.height,rt.depth,0,wt,U,rt.data);else if(S.isFramebufferTexture){if(L)if(Mt)e.texStorage2D(i.TEXTURE_2D,Y,ot,rt.width,rt.height);else{let X=rt.width,nt=rt.height;for(let dt=0;dt<Y;dt++)e.texImage2D(i.TEXTURE_2D,dt,ot,X,nt,0,wt,U,null),X>>=1,nt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let X=i.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),rt.parentNode!==X){X.appendChild(rt),f.add(S),X.onpaint=nt=>{let dt=nt.changedElements;for(let ut of f)dt.includes(ut.image)&&(ut.needsUpdate=!0)},X.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let dt=i.RGBA,ut=i.RGBA,Gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,dt,ut,Gt,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(Mt&&L){let X=Jt(At[0]);e.texStorage2D(i.TEXTURE_2D,Y,ot,X.width,X.height)}for(let X=0,nt=At.length;X<nt;X++)et=At[X],Mt?V&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,wt,U,et):e.texImage2D(i.TEXTURE_2D,X,ot,wt,U,et);S.generateMipmaps=!1}else if(Mt){if(L){let X=Jt(rt);e.texStorage2D(i.TEXTURE_2D,Y,ot,X.width,X.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,U,rt)}else e.texImage2D(i.TEXTURE_2D,0,ot,wt,U,rt);b(S)&&S.mipmapsAutoUpdate===!0&&y(pt),St.__version=mt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function bt(R,S,K){if(S.image.length!==6)return;let pt=Ht(R,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let mt=n.get(at);if(at.version!==mt.__version||pt===!0){e.activeTexture(i.TEXTURE0+K);let St=ae.getPrimaries(ae.workingColorSpace),tt=S.colorSpace===on?null:ae.getPrimaries(S.colorSpace),rt=S.colorSpace===on||St===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let wt=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,ot=[];for(let ut=0;ut<6;ut++)!wt&&!U?ot[ut]=_(S.image[ut],!0,s.maxCubemapSize):ot[ut]=U?S.image[ut].image:S.image[ut],ot[ut]=kt(S,ot[ut]);let et=ot[0],At=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),L=A(S.internalFormat,At,Mt,S.normalized,S.colorSpace),V=S.isVideoTexture!==!0,Y=mt.__version===void 0||pt===!0,X=at.dataReady,nt=g(S,et);zt(i.TEXTURE_CUBE_MAP,S);let dt;if(S.isDepthTexture){if(L=v(S.format===$n,S.type),Y)if(V)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,L,et.width,et.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,L,et.width,et.height,0,At,Mt,null)}else if(wt){V&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,L,et.width,et.height);for(let ut=0;ut<6;ut++){dt=ot[ut].mipmaps;for(let Gt=0;Gt<dt.length;Gt++){let ie=dt[Gt];S.format!==an?At!==null?V?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,ie.width,ie.height,At,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,L,ie.width,ie.height,0,ie.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,ie.width,ie.height,At,Mt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,L,ie.width,ie.height,0,At,Mt,ie.data)}}}else{if(dt=S.mipmaps,V&&Y){dt.length>0&&nt++;let ut=Jt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,L,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(U){V?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ot[ut].width,ot[ut].height,At,Mt,ot[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,L,ot[ut].width,ot[ut].height,0,At,Mt,ot[ut].data);for(let Gt=0;Gt<dt.length;Gt++){let qe=dt[Gt].image[ut].image;V?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,qe.width,qe.height,At,Mt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,L,qe.width,qe.height,0,At,Mt,qe.data)}}else{V?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,At,Mt,ot[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,L,At,Mt,ot[ut]);for(let Gt=0;Gt<dt.length;Gt++){let ie=dt[Gt];V?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,At,Mt,ie.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,L,At,Mt,ie.image[ut])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),mt.__version=at.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vt(R,S,K,pt,at,mt){let St=r.convert(K.format,K.colorSpace),tt=r.convert(K.type),rt=A(K.internalFormat,St,tt,K.normalized,K.colorSpace),wt=n.get(S),U=n.get(K);if(U.__renderTarget=S,!wt.__hasExternalTextures){let ot=Math.max(1,S.width>>mt),et=Math.max(1,S.height>>mt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,mt,rt,ot,et,S.depth,0,St,tt,null):e.texImage2D(at,mt,rt,ot,et,0,St,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Et(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,at,U.__webglTexture,0,ce(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,at,U.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(R,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let pt=S.depthTexture,at=pt&&pt.isDepthTexture?pt.type:null,mt=v(S.stencilBuffer,at),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),mt,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{let pt=S.textures;for(let at=0;at<pt.length;at++){let mt=pt[at],St=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),rt=A(mt.internalFormat,St,tt,mt.normalized,mt.colorSpace);Et(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),rt,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(R,S,K){let pt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(S.depthTexture);at.__renderTarget=S;let mt=pt?S.depthTexture.image[0]:S.depthTexture.image;(!at.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),pt?ct(S.depthTexture,0):ht(S.depthTexture,0);let St=at.__webglTexture,tt=ce(S),rt=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,wt=S.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Zn)Et(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,rt,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,rt,St,0);else if(S.depthTexture.format===$n)Et(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,rt,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,rt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(R){let S=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let pt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pt){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pt.removeEventListener("dispose",at)};pt.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=pt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let pt=0;pt<6;pt++)Dt(S.__webglFramebuffer[pt],R,pt);else R.texture.mipmaps.length>0?Dt(S.__webglFramebuffer[0],R,0):Dt(S.__webglFramebuffer,R,0);else if(K){S.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[pt]),S.__webglDepthbuffer[pt]===void 0)S.__webglDepthbuffer[pt]=i.createRenderbuffer(),Ot(S.__webglDepthbuffer[pt],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ot(S.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,S,K){let pt=n.get(R);S!==void 0&&vt(pt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Xt(R)}function Wt(R){let S=R.texture,K=n.get(R),pt=n.get(S);R.addEventListener("dispose",z),I(R);let at=R.textures,mt=R.isWebGLCubeRenderTarget===!0,St=at.length>1;if(St||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=S.version,a.memory.textures++),mt){K.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){K.__webglFramebuffer[tt]=[];for(let rt=0;rt<S.mipmaps.length;rt++)K.__webglFramebuffer[tt][rt]=i.createFramebuffer()}else K.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)K.__webglFramebuffer[tt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(St)for(let tt=0,rt=at.length;tt<rt;tt++){let wt=n.get(at[tt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Et(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let tt=0;tt<at.length;tt++){let rt=at[tt];K.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[tt]);let wt=r.convert(rt.format,rt.colorSpace),U=r.convert(rt.type),ot=A(rt.internalFormat,wt,U,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),et=ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,ot,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,K.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(K.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)vt(K.__webglFramebuffer[tt][rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,rt);else vt(K.__webglFramebuffer[tt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let tt=0,rt=at.length;tt<rt;tt++){let wt=at[tt],U=n.get(wt),ot=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,U.__webglTexture),zt(ot,wt),vt(K.__webglFramebuffer,R,wt,i.COLOR_ATTACHMENT0+tt,ot,0),b(wt)&&y(ot)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,pt.__webglTexture),zt(tt,S),S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)vt(K.__webglFramebuffer[rt],R,S,i.COLOR_ATTACHMENT0,tt,rt);else vt(K.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,tt,0);b(S)?y(tt):S.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Xt(R)}function G(R){let S=R.textures;for(let K=0,pt=S.length;K<pt;K++){let at=S[K];if(b(at)&&at.mipmapsAutoUpdate===!0){let mt=E(R),St=n.get(at).__webglTexture;e.bindTexture(mt,St),y(mt),e.unbindTexture()}}}let xe=[];function Zt(R){if(R.samples>0){if(Et(R)===!1){let S=R.textures,K=R.width,pt=R.height,at=i.COLOR_BUFFER_BIT,mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),tt=S.length>1;if(tt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[wt]);let U=n.get(S[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,K,pt,0,0,K,pt,at,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&xe.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,St.__webglColorRenderbuffer[wt]);let U=n.get(S[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ce(R){return Math.min(s.maxSamples,R.samples)}function Et(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ve(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function kt(R,S){let K=R.colorSpace,pt=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==qs&&K!==on&&(ae.getTransfer(K)===pe?(pt!==an||at!==sn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",K)),S}function Jt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=lt,this.setTexture2D=ht,this.setTexture2DArray=_t,this.setTexture3D=ft,this.setTextureCube=ct,this.rebindTextures=Yt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Et,this.dispose=N}function px(i,t){function e(n,s=on){let r,a=ae.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===jl)return i.RGB;if(n===an)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===Sr||n===br||n===wr||n===Tr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===Ar||n===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uo)return r.COMPRESSED_R11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Ao||n===Eo||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Po||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Do||n===Er||n===No)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,M=typeof XRWebGLBinding!="undefined",x=new Tc,p={},_=e.getContextAttributes(),b=null,y=null,E=[],A=[],v=new yt,g=null,I=null,C=new Ze;C.viewport=new ge;let P=new Ze;P.viewport=new ge;let z=[C,P],q=new Xa,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ht=E[H];return ht===void 0&&(ht=new ds,E[H]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(H){let ht=E[H];return ht===void 0&&(ht=new ds,E[H]=ht),ht.getGripSpace()},this.getHand=function(H){let ht=E[H];return ht===void 0&&(ht=new ds,E[H]=ht),ht.getHandSpace()};function B(H){let ht=A.indexOf(H.inputSource);if(ht===-1)return;let _t=E[ht];_t!==void 0&&(_t.update(H.inputSource,H.frame,c||a),_t.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Z);for(let H=0;H<E.length;H++){let ht=A[H];ht!==null&&(A[H]=null,E[H].disconnect(ht))}T=null,N=null,x.reset();for(let H in p)delete p[H];if(t.setRenderTarget(b),u=null,d=null,f=null,s=null,y=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(v.width,v.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,ft=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=_.stencil?$n:Zn,ft=_.stencil?zi:vn);let Tt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new We(d.textureWidth,d.textureHeight,{format:an,type:sn,depthTexture:new Kn(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new We(u.framebufferWidth,u.framebufferHeight,{format:an,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(H){for(let ht=0;ht<H.removed.length;ht++){let _t=H.removed[ht],ft=A.indexOf(_t);ft>=0&&(A[ft]=null,E[ft].disconnect(_t))}for(let ht=0;ht<H.added.length;ht++){let _t=H.added[ht],ft=A.indexOf(_t);if(ft===-1){for(let Tt=0;Tt<E.length;Tt++)if(Tt>=A.length){A.push(_t),ft=Tt;break}else if(A[Tt]===null){A[Tt]=_t,ft=Tt;break}if(ft===-1)break}let ct=E[ft];ct&&ct.connect(_t)}}function O(H,ht){ht===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ht.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ht=H.near,_t=H.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),q.near=P.near=C.near=ht,q.far=P.far=C.far=_t,(T!==q.near||N!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),T=q.near,N=q.far),q.layers.mask=H.layers.mask|6,C.layers.mask=q.layers.mask&-5,P.layers.mask=q.layers.mask&-3;let ft=H.parent,ct=q.cameras;O(q,ft);for(let Tt=0;Tt<ct.length;Tt++)O(ct[Tt],ft);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),W(H,q,ft)};function W(H,ht,_t){_t===null?H.matrix.copy(ht.matrixWorld):(H.matrix.copy(_t.matrixWorld),H.matrix.invert(),H.matrix.multiply(ht.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ht.projectionMatrix),H.projectionMatrixInverse.copy(ht.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Sa*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(q)},this.getCameraTexture=function(H){return p[H]};let J=null;function lt(H,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){let _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let ft=!1;_t.length!==q.cameras.length&&(q.cameras.length=0,ft=!0);for(let Pt=0;Pt<_t.length;Pt++){let zt=_t[Pt],Ht=null;if(u!==null)Ht=u.getViewport(zt);else{let gt=f.getViewSubImage(d,zt);Ht=gt.viewport,Pt===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let st=z[Pt];st===void 0&&(st=new Ze,st.layers.enable(Pt),st.viewport=new ge,z[Pt]=st),st.matrix.fromArray(zt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(zt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Pt===0&&(q.matrix.copy(st.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ft===!0&&q.cameras.push(st)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Pt=f.getDepthInformation(_t[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(Pt,s.renderState)}if(ct&&ct.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<_t.length;Pt++){let zt=_t[Pt].camera;if(zt){let Ht=p[zt];Ht||(Ht=new tr,p[zt]=Ht);let st=f.getCameraImage(zt);Ht.sourceTexture=st}}}}for(let _t=0;_t<E.length;_t++){let ft=A[_t],ct=E[_t];ft!==null&&ct!==void 0&&ct.update(ft,ht,c||a)}J&&J(H,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let it=new Fu;it.setAnimationLoop(lt),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}},xx=new me,qu=new $t;qu.set(-1,0,0,0,1,0,0,0,1);function _x(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,lc(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&u(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),M(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,_,b):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Oe&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Oe&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,y=_.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qu),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=b*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function u(x,p,_){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function M(x,p){let _=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,t,e,n){let s={},r={};function a(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",x));let E=b.program;n.updateUBOMapping(_,E);let A=t.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let b=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,v=y.length;A<v;A++){let g=y[A];if(Array.isArray(g))for(let I=0,C=g.length;I<C;I++)h(g[I],A,I,E);else h(g,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,y,E){if(d(_,b,y,E)===!0){let A=_.__offset,v=_.value;if(Array.isArray(v)){let g=0;for(let I=0;I<v.length;I++){let C=v[I],P=M(C,!0);f(C,_.__data,g),g+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function f(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function d(_,b,y,E){let A=_.value,v=b+"_"+y;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let g=E[v],I=!1;for(let C=0;C<A.length;C++)u(A[C],g,C)===!0&&(I=!0);return I}return u(A,E,v)}function u(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let E=b[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let b=_.uniforms,y=0,E=16;for(let v=0,g=b.length;v<g;v++){let I=Array.isArray(b[v])?b[v]:[b[v]];for(let C=0,P=I.length;C<P;C++){let z=I[C],q=Array.isArray(z.value)?z.value:[z.value],T=Array.isArray(b[v])||Array.isArray(z.value),N=y;for(let D=0,Z=q.length;D<Z;D++){let O=q[D],W=M(O,T),J=y%E,lt=J%W.boundary,it=J+lt;y+=lt,it!==0&&E-it<W.storage&&(y+=E-it),D===0&&(N=y),y+=W.storage}let B=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new B((y-N)/Float32Array.BYTES_PER_ELEMENT),z.__offset=N}}let A=y%E;return A>0&&(y+=E-A),_.__size=y,_.__cache={},this}function M(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(_){let b=_.target;b.removeEventListener("dispose",x),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Mx(){return Nn===null&&(Nn=new ps(yx,16,16,pi,rn),Nn.name="DFG_LUT",Nn.minFilter=Ae,Nn.magFilter=Ae,Nn.wrapS=cn,Nn.wrapT=cn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var Bo=class{constructor(t={}){let{canvas:e=nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=sn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=u,x=new Set([io,no,eo]),p=new Set([sn,vn,Ts,zi,Qa,to]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,A=null,v=[],g=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,z=null,q=null,T=null,N=null;this._outputColorSpace=Te;let B=0,D=0,Z=null,O=-1,W=null,J=new ge,lt=new ge,it=null,H=new jt(0),ht=0,_t=e.width,ft=e.height,ct=1,Tt=null,Vt=null,Pt=new ge(0,0,_t,ft),zt=new ge(0,0,_t,ft),Ht=!1,st=new Pi,gt=new Aa,xt=!1,bt=!1,vt=new me,Ot=new F,Dt=new ge,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Wt(){return Z===null?ct:1}let G=n;function xe(w,k){return e.getContext(w,k)}let Zt,ce,Et,ve,kt,Jt,R,S,K,pt,at,mt,St,tt,rt,wt,U,ot,et,At,Mt,L,V;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),G===null){let k="webgl2";if(G=xe(k,w),G===null)throw xe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Y()}catch(w){throw e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Kt("WebGLRenderer: "+w.message),w}function Y(){Zt=new L0(G),Zt.init(),Mt=new px(G,Zt),ce=new M0(G,Zt,t,Mt),Et=new dx(G,Zt),ce.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),q=G.createFramebuffer(),T=G.createFramebuffer(),N=G.createFramebuffer(),ve=new U0(G),kt=new jg,Jt=new fx(G,Zt,Et,kt,ce,Mt,ve),R=new I0(C),S=new Of(G),L=new v0(G,S),K=new D0(G,S,ve,L),pt=new O0(G,K,S,L,ve),ot=new F0(G,ce,Jt),rt=new S0(kt),at=new $g(C,R,Zt,ce,L,rt),mt=new _x(C,kt),St=new tx,tt=new ax(Zt),U=new _0(C,R,Et,pt,m,l),wt=new ux(C,pt,ce),V=new vx(G,ve,ce,Et),et=new y0(G,Zt,ve),At=new N0(G,Zt,ve),ve.programs=at.programs,C.capabilities=ce,C.extensions=Zt,C.properties=kt,C.renderLists=St,C.shadowMap=wt,C.state=Et,C.info=ve}M!==sn&&(I=new z0(M,e.width,e.height,o,s,r));let X=new Ac(C,G);this.xr=X,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(w){w!==void 0&&(ct=w,this.setSize(_t,ft,!1))},this.getSize=function(w){return w.set(_t,ft)},this.setSize=function(w,k,Q=!0){if(X.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=w,ft=k,e.width=Math.floor(w*ct),e.height=Math.floor(k*ct),Q===!0&&(e.style.width=w+"px",e.style.height=k+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(_t*ct,ft*ct).floor()},this.setDrawingBufferSize=function(w,k,Q){_t=w,ft=k,ct=Q,e.width=Math.floor(w*Q),e.height=Math.floor(k*Q),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(M===sn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Pt)},this.setViewport=function(w,k,Q,$){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,k,Q,$),Et.viewport(J.copy(Pt).multiplyScalar(Wt()).round())},this.getScissor=function(w){return w.copy(zt)},this.setScissor=function(w,k,Q,$){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,k,Q,$),Et.scissor(lt.copy(zt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){Et.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){Tt=w},this.setTransparentSort=function(w){Vt=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,Q=!0){let $=0;if(w){let j=!1;if(Z!==null){let Rt=Z.texture.format;j=x.has(Rt)}if(j){let Rt=Z.texture.type,Nt=p.has(Rt),Ct=U.getClearColor(),Lt=U.getClearAlpha(),Bt=Ct.r,Qt=Ct.g,se=Ct.b;Nt?(_[0]=Bt,_[1]=Qt,_[2]=se,_[3]=Lt,G.clearBufferuiv(G.COLOR,0,_)):(b[0]=Bt,b[1]=Qt,b[2]=se,b[3]=Lt,G.clearBufferiv(G.COLOR,0,b))}else $|=G.COLOR_BUFFER_BIT}k&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),U.dispose(),St.dispose(),tt.dispose(),Jt.dispose(),kt.dispose(),R.dispose(),pt.dispose(),K.dispose(),L.dispose(),V.dispose(),at.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ke),X.removeEventListener("sessionend",Wi),je.stop()};function nt(w){w.preventDefault(),rc("WebGLRenderer: Context Lost."),P=!0}function dt(){rc("WebGLRenderer: Context Restored."),P=!1;let w=ve.autoReset,k=wt.enabled,Q=wt.autoUpdate,$=wt.needsUpdate,j=wt.type;Y(),ve.autoReset=w,wt.enabled=k,wt.autoUpdate=Q,wt.needsUpdate=$,wt.type=j}function ut(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gt(w){let k=w.target;k.removeEventListener("dispose",Gt),ie(k)}function ie(w){qe(w),kt.remove(w)}function qe(w){let k=kt.get(w).programs;k!==void 0&&(k.forEach(function(Q){at.releaseProgram(Q)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Q,$,j,Rt){k===null&&(k=Xt);let Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ct=md(w,k,Q,$,j);Et.setMaterial($,Nt);let Lt=Q.index,Bt=1;if($.wireframe===!0){if(Lt=K.getWireframeAttribute(Q),Lt===void 0)return;Bt=2}let Qt=Q.drawRange,se=Q.attributes.position,Ut=Qt.start*Bt,re=(Qt.start+Qt.count)*Bt;Rt!==null&&(Ut=Math.max(Ut,Rt.start*Bt),re=Math.min(re,(Rt.start+Rt.count)*Bt)),Lt!==null?(Ut=Math.max(Ut,0),re=Math.min(re,Lt.count)):se!=null&&(Ut=Math.max(Ut,0),re=Math.min(re,se.count));let Ee=re-Ut;if(Ee<0||Ee===1/0)return;L.setup(j,$,Ct,Q,Lt);let ye,_e=et;if(Lt!==null&&(ye=S.get(Lt),_e=At,_e.setIndex(ye)),j.isMesh)$.wireframe===!0?(Et.setLineWidth($.wireframeLinewidth*Wt()),_e.setMode(G.LINES)):_e.setMode(G.TRIANGLES);else if(j.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),Et.setLineWidth(ze*Wt()),j.isLineSegments?_e.setMode(G.LINES):j.isLineLoop?_e.setMode(G.LINE_LOOP):_e.setMode(G.LINE_STRIP)}else j.isPoints?_e.setMode(G.POINTS):j.isSprite&&_e.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))_e.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ze=j._multiDrawStarts,Ft=j._multiDrawCounts,Ye=j._multiDrawCount,fe=Lt?S.get(Lt).bytesPerElement:1,vi=kt.get($).currentProgram.getUniforms();for(let ke=0;ke<Ye;ke++)vi.setValue(G,"_gl_DrawID",ke),_e.render(ze[ke]/fe,Ft[ke])}else if(j.isInstancedMesh)_e.renderInstances(Ut,Ee,j.count);else if(Q.isInstancedBufferGeometry){let ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ft=Math.min(Q.instanceCount,ze);_e.renderInstances(Ut,Ee,Ft)}else _e.render(Ut,Ee)};function ue(w,k,Q,$){z!==null&&w.isNodeMaterial&&z.setObject($,w),xt===!0&&rt.setState(w,Q,!1),w.transparent===!0&&w.side===Dn&&w.forceSinglePass===!1?(w.side=Oe,w.needsUpdate=!0,Os(w,k,$),w.side=Ln,w.needsUpdate=!0,Os(w,k,$),w.side=Dn):Os(w,k,$)}this.compile=function(w,k,Q=null){Q===null&&(Q=w),z!==null&&z.renderStart(w,k,Q),A=tt.get(Q),A.init(k),g.push(A),Q.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),w!==Q&&w.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),bt=this.localClippingEnabled,xt=rt.init(this.clippingPlanes,bt),xt===!0&&rt.setGlobalState(this.clippingPlanes,k),z!==null&&wt.render(A.state.shadowsArray,Q,k);let $=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Rt=j.material;if(Rt)if(Array.isArray(Rt))for(let Nt=0;Nt<Rt.length;Nt++){let Ct=Rt[Nt];ue(Ct,Q,k,j),$.add(Ct)}else ue(Rt,Q,k,j),$.add(Rt)}),A=g.pop(),z!==null&&z.renderEnd(),$},this.compileAsync=function(w,k,Q=null){let $=this.compile(w,k,Q);return new Promise(j=>{function Rt(){if($.forEach(function(Nt){let Lt=kt.get(Nt).currentProgram;(Lt===void 0||Lt.isReady())&&$.delete(Nt)}),$.size===0){j(w);return}setTimeout(Rt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Be=null;function Hi(w){Be&&Be(w)}function Ke(){je.stop()}function Wi(){je.start()}let je=new Fu;je.setAnimationLoop(Hi),typeof self!="undefined"&&je.setContext(self),this.setAnimationLoop=function(w){Be=w,X.setAnimationLoop(w),w===null?je.stop():je.start()},X.addEventListener("sessionstart",Ke),X.addEventListener("sessionend",Wi),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(w,k);let Q=X.enabled===!0&&X.isPresenting===!0,$=I!==null&&(Z===null||Q)&&I.begin(C,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(k),k=X.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,k,Z),A=tt.get(w,g.length),A.init(k),A.state.textureUnits=Jt.getTextureUnits(),g.push(A),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?gt.setFromArrayCamera(k):st.setFromProjectionMatrix(vt,hn,k.reversedDepth),bt=this.localClippingEnabled,xt=rt.init(this.clippingPlanes,bt),E=St.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&zn(Nt,k,-1/0,C.sortObjects)}zn(w,k,0,C.sortObjects),E.finish(),z!==null&&z.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(Tt,Vt),Yt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Yt&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),xt===!0&&rt.beginShadows();let j=A.state.shadowsArray;if(wt.render(j,w,k),xt===!0&&rt.endShadows(),($&&I.hasRenderPass())===!1){let Nt=E.opaque,Ct=E.transmissive;if(A.setupLights(),k.isArrayCamera){let Lt=k.cameras;if(Ct.length>0)for(let Bt=0,Qt=Lt.length;Bt<Qt;Bt++){let se=Lt[Bt];kc(Nt,Ct,w,se)}Yt&&U.render(w);for(let Bt=0,Qt=Lt.length;Bt<Qt;Bt++){let se=Lt[Bt];zc(E,w,se,se.viewport)}}else Ct.length>0&&kc(Nt,Ct,w,k),Yt&&U.render(w),zc(E,w,k)}Z!==null&&D===0&&(Jt.updateMultisampleRenderTarget(Z),Jt.updateRenderTargetMipmap(Z)),$&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,k),L.resetDefaultState(),O=-1,W=null,g.pop(),g.length>0?(A=g[g.length-1],Jt.setTextureUnits(A.state.textureUnits),xt===!0&&rt.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,z!==null&&z.renderEnd()};function zn(w,k,Q,$){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Nt=k.isArrayCamera?gt:st;if(!w.frustumCulled||w.intersectsFrustum(Nt)){$&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let Ct=pt.update(w),Lt=w.material;Lt.visible&&E.push(w,Ct,Lt,Q,Dt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=k.isArrayCamera?gt:st;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let Ct=pt.update(w),Lt=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Dt.copy(Ct.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(Lt)){let Bt=Ct.groups;for(let Qt=0,se=Bt.length;Qt<se;Qt++){let Ut=Bt[Qt],re=Lt[Ut.materialIndex];re&&re.visible&&E.push(w,Ct,re,Q,Dt.z,Ut,k)}}else Lt.visible&&E.push(w,Ct,Lt,Q,Dt.z,null,k)}}}let Rt=w.children;for(let Nt=0,Ct=Rt.length;Nt<Ct;Nt++)zn(Rt[Nt],k,Q,$)}function zc(w,k,Q,$){let{opaque:j,transmissive:Rt,transparent:Nt}=w;A.setupLightsView(Q),xt===!0&&rt.setGlobalState(C.clippingPlanes,Q),$&&Et.viewport(J.copy($)),j.length>0&&kr(j,k,Q),Rt.length>0&&kr(Rt,k,Q),Nt.length>0&&kr(Nt,k,Q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function kc(w,k,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[$.id]===void 0){let Ut=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[$.id]=new We(1,1,{generateMipmaps:!0,type:Ut?rn:sn,minFilter:_n,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Rt=A.state.transmissionRenderTarget[$.id],Nt=$.viewport||J;Rt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let Ct=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(Rt),C.getClearColor(H),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),Yt&&U.render(Q);let Qt=C.toneMapping;C.toneMapping=dn;let se=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),A.setupLightsView($),xt===!0&&rt.setGlobalState(C.clippingPlanes,$),kr(w,Q,$),Jt.updateMultisampleRenderTarget(Rt),Jt.updateRenderTargetMipmap(Rt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let re=0,Ee=k.length;re<Ee;re++){let ye=k[re],{object:_e,geometry:ze,material:Ft,group:Ye}=ye;if(Ft.side===Dn&&_e.layers.test($.layers)){let fe=Ft.side;Ft.side=Oe,Ft.needsUpdate=!0,Gc(_e,Q,$,ze,Ft,Ye),Ft.side=fe,Ft.needsUpdate=!0,Ut=!0}}Ut===!0&&(Jt.updateMultisampleRenderTarget(Rt),Jt.updateRenderTargetMipmap(Rt))}C.setRenderTarget(Ct,Lt,Bt),C.setClearColor(H,ht),se!==void 0&&($.viewport=se),C.toneMapping=Qt}function kr(w,k,Q){let $=k.isScene===!0?k.overrideMaterial:null;for(let j=0,Rt=w.length;j<Rt;j++){let Nt=w[j],{object:Ct,geometry:Lt,group:Bt}=Nt,Qt=Nt.material;Qt.allowOverride===!0&&$!==null&&(Qt=$),Ct.layers.test(Q.layers)&&Gc(Ct,k,Q,Lt,Qt,Bt)}}function Gc(w,k,Q,$,j,Rt){z!==null&&j.isNodeMaterial&&z.setObject(w,j),w.onBeforeRender(C,k,Q,$,j,Rt),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(C,k,Q,$,w,Rt),j.transparent===!0&&j.side===Dn&&j.forceSinglePass===!1?(j.side=Oe,j.needsUpdate=!0,C.renderBufferDirect(Q,k,$,j,w,Rt),j.side=Ln,j.needsUpdate=!0,C.renderBufferDirect(Q,k,$,j,w,Rt),j.side=Dn):C.renderBufferDirect(Q,k,$,j,w,Rt),w.onAfterRender(C,k,Q,$,j,Rt)}function Vc(w){let k=0;for(let Q of w)Q.texture!==null&&k++;return k}function Os(w,k,Q){k.isScene!==!0&&(k=Xt);let $=kt.get(w),j=A.state.lights,Rt=A.state.shadowsArray,Nt=j.state.version,Ct=at.getParameters(w,j.state,Rt,k,Q,A.state.lightProbeGridArray),Lt=at.getProgramCacheKey(Ct),Bt=$.programs;$.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;$.envMap=R.get(w.envMap||$.environment,Qt),$.envMapRotation=$.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",Gt),Bt=new Map,$.programs=Bt,$.programVariants=new Map);let se=Bt.get(Lt);if(se!==void 0){if($.currentProgram===se&&$.lightsStateVersion===Nt)return Wc(w,Ct),se}else Ct.uniforms=at.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,Q,Ct),w.onBeforeCompile(Ct,C),se=at.acquireProgram(Ct,Lt),Bt.set(Lt,se),$.uniforms=Ct.uniforms;let Ut=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),Wc(w,Ct),$.needsLights=xd(w),$.lightsStateVersion=Nt,$.needsLights&&(Ut.ambientLightColor.value=j.state.ambient,Ut.lightProbe.value=j.state.probe,Ut.sunLights.value=j.state.sun,Ut.sunLightShadows.value=j.state.sunShadow,Ut.directionalLights.value=j.state.directional,Ut.directionalLightShadows.value=j.state.directionalShadow,Ut.spotLights.value=j.state.spot,Ut.spotLightShadows.value=j.state.spotShadow,Ut.rectAreaLights.value=j.state.rectArea,Ut.ltc_1.value=j.state.rectAreaLTC1,Ut.ltc_2.value=j.state.rectAreaLTC2,Ut.pointLights.value=j.state.point,Ut.pointLightShadows.value=j.state.pointShadow,Ut.hemisphereLights.value=j.state.hemi,Ut.sunShadowMatrix.value=j.state.sunShadowMatrix,Ut.sunShadowCascade.value=j.state.sunShadowCascade,Ut.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ut.spotLightMatrix.value=j.state.spotLightMatrix,Ut.spotLightMap.value=j.state.spotLightMap,Ut.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=Vc(A.state.lightProbeGridArray),$.currentProgram=se,$.uniformsList=null,se}function pd(w,k,Q,$,j){let Rt=kt.get(w),Nt=Rt.currentProgram.id+","+$+","+j,Ct=Rt.programVariants.get(Nt);return Ct===void 0?(Ct=Os(w,k,Q),Rt.programVariants.set(Nt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=$,Rt.toneMapping=j),Ct}function Hc(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Es.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Wc(w,k){let Q=kt.get(w);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function md(w,k,Q,$,j){k.isScene!==!0&&(k=Xt),Jt.resetTextureUnits();let Rt=k.fog,Nt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,Ct=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ae.workingColorSpace,Lt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Bt=R.get($.envMap||Nt,Lt),Qt=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,se=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ut=!!Q.morphAttributes.position,re=!!Q.morphAttributes.normal,Ee=!!Q.morphAttributes.color,ye=dn;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ye=C.toneMapping);let _e=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ze=_e!==void 0?_e.length:0,Ft=kt.get($),Ye=A.state.lights;if(xt===!0&&(bt===!0||w!==W)){let be=w===W&&$.id===O;rt.setState($,w,be)}let fe=!1,vi=!1;$.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Ye.state.version||j.isBatchedMesh&&Ft.batching===!1||!j.isBatchedMesh&&Ft.batching===!0||j.isBatchedMesh&&Ft.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ft.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ft.instancing===!1||!j.isInstancedMesh&&Ft.instancing===!0||j.isSkinnedMesh&&Ft.skinning===!1||!j.isSkinnedMesh&&Ft.skinning===!0||j.isInstancedMesh&&Ft.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ft.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ft.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ft.instancingMorph===!1&&j.morphTexture!==null||Ft.envMap!==Bt||$.fog===!0&&Ft.fog!==Rt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==rt.numPlanes||Ft.numIntersection!==rt.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==se||Ft.morphTargets!==Ut||Ft.morphNormals!==re||Ft.morphColors!==Ee||Ft.morphTargetsCount!==ze||Ft.numLightProbeGrids!==Vc(A.state.lightProbeGridArray)?fe=!0:(Ft.outputColorSpace!==Ct||Ft.toneMapping!==ye)&&(vi=!0):(fe=!0,Ft.__version=$.version);let ke=Ft.currentProgram;(fe===!0||vi===!0)&&(ke=vi===!0?pd($,k,j,Ct,ye):Os($,k,j),z&&$.isNodeMaterial&&z.onUpdateProgram($,ke,Ft));let Gr=!1,ti=!1,yi=!1,he=ke.getUniforms(),Ue=Ft.uniforms;if(Et.useProgram(ke.program)&&(Gr=!0,ti=!0,yi=!0),$.id!==O&&(O=$.id,ti=!0),Gr||W!==w){Et.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),he.setValue(G,"projectionMatrix",w.projectionMatrix),he.setValue(G,"viewMatrix",w.matrixWorldInverse);let Le=he.map.cameraPosition;Le!==void 0&&Le.setValue(G,Ot.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&he.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&he.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,ti=!0,yi=!0)}if(Ft.needsLights&&(Ye.state.sunShadowMap.length>0&&he.setValue(G,"sunShadowMap",Ye.state.sunShadowMap,Jt),Ye.state.directionalShadowMap.length>0&&he.setValue(G,"directionalShadowMap",Ye.state.directionalShadowMap,Jt),Ye.state.spotShadowMap.length>0&&he.setValue(G,"spotShadowMap",Ye.state.spotShadowMap,Jt),Ye.state.pointShadowMap.length>0&&he.setValue(G,"pointShadowMap",Ye.state.pointShadowMap,Jt)),j.isSkinnedMesh){he.setOptional(G,j,"bindMatrix"),he.setOptional(G,j,"bindMatrixInverse");let be=j.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),he.setValue(G,"boneTexture",be.boneTexture,Jt))}j.isBatchedMesh&&(he.setOptional(G,j,"batchingTexture"),he.setValue(G,"batchingTexture",j._matricesTexture,Jt),he.setOptional(G,j,"batchingIdTexture"),he.setValue(G,"batchingIdTexture",j._indirectTexture,Jt),he.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&he.setValue(G,"batchingColorTexture",j._colorsTexture,Jt));let fn=Q.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ot.update(j,Q,ke),(ti||Ft.receiveShadow!==j.receiveShadow)&&(Ft.receiveShadow=j.receiveShadow,he.setValue(G,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(Ue.envMapIntensity.value=k.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Mx()),ti){if(he.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&gd(Ue,yi),Rt&&$.fog===!0&&mt.refreshFogUniforms(Ue,Rt),mt.refreshMaterialUniforms(Ue,$,ct,ft,A.state.transmissionRenderTarget[w.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let be=y,Le=0;for(let kn of A.state.lightProbeGridArray)kn.texture!==null&&(be.textures[Le]=kn.texture,be.min[Le]=kn.boundingBox.min,be.max[Le]=kn.boundingBox.max,be.resolution[Le]=kn.resolution,Le++);for(let kn in be)be[kn].length=Le;Ue.probesSH.value=be.textures,Ue.probesMin.value=be.min,Ue.probesMax.value=be.max,Ue.probesResolution.value=be.resolution}Es.upload(G,Hc(Ft),Ue,Jt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Es.upload(G,Hc(Ft),Ue,Jt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&he.setValue(G,"center",j.center),he.setValue(G,"modelViewMatrix",j.modelViewMatrix),he.setValue(G,"normalMatrix",j.normalMatrix),he.setValue(G,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let be=$.uniformsGroups;for(let Le=0,kn=be.length;Le<kn;Le++){let qc=be[Le];V.update(qc,ke),V.bind(qc,ke)}}return ke}function gd(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function xd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,k,Q){let $=kt.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=k,kt.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let Q=kt.get(w);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,Q=0){Z=w,B=k,D=Q;let $=null,j=!1,Rt=!1;if(w){let Ct=kt.get(w);if(Ct.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(G.FRAMEBUFFER,Ct.__webglFramebuffer),J.copy(w.viewport),lt.copy(w.scissor),it=w.scissorTest,Et.viewport(J),Et.scissor(lt),Et.setScissorTest(it),O=-1;return}else if(Ct.__webglFramebuffer===void 0)Jt.setupRenderTarget(w);else if(Ct.__hasExternalTextures)Jt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qt=w.depthTexture;if(Ct.__boundDepthTexture!==Qt){if(Qt!==null&&kt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Rt=!0);let Bt=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?$=Bt[k][Q]:$=Bt[k],j=!0):w.samples>0&&Jt.useMultisampledRTT(w)===!1?$=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?$=Bt[Q]:$=Bt,J.copy(w.viewport),lt.copy(w.scissor),it=w.scissorTest}else J.copy(Pt).multiplyScalar(ct).floor(),lt.copy(zt).multiplyScalar(ct).floor(),it=Ht;if(Q!==0&&($=q),Et.bindFramebuffer(G.FRAMEBUFFER,$)&&Et.drawBuffers(w,$),Et.viewport(J),Et.scissor(lt),Et.setScissorTest(it),j){let Ct=kt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,Q)}else if(Rt){let Ct=k;for(let Lt=0;Lt<w.textures.length;Lt++){let Bt=kt.get(w.textures[Lt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Lt,Bt.__webglTexture,Q,Ct)}}else if(w!==null&&Q!==0){let Ct=kt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,Q)}O=-1};function Xc(w){let k=kt.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=ce.textureFormatReadable(w.format),k.__typeReadable=ce.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,Q,$,j,Rt,Nt,Ct=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){Et.bindFramebuffer(G.FRAMEBUFFER,Lt);try{let Bt=w.textures[Ct],Qt=Bt.format,se=Bt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let Ut=Xc(Bt);if(Ut.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-$&&Q>=0&&Q<=w.height-j&&G.readPixels(k,Q,$,j,Mt.convert(Qt),Mt.convert(se),Rt)}finally{let Bt=Z!==null?kt.get(Z).__webglFramebuffer:null;Et.bindFramebuffer(G.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,k,Q,$,j,Rt,Nt,Ct=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(k>=0&&k<=w.width-$&&Q>=0&&Q<=w.height-j){Et.bindFramebuffer(G.FRAMEBUFFER,Lt);let Bt=w.textures[Ct],Qt=Bt.format,se=Bt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let Ut=Xc(Bt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,re),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(k,Q,$,j,Mt.convert(Qt),Mt.convert(se),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ee=Z!==null?kt.get(Z).__webglFramebuffer:null;Et.bindFramebuffer(G.FRAMEBUFFER,Ee);let ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await su(G,ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,re),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(re),G.deleteSync(ye),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,Q=0){let $=Math.pow(2,-Q),j=Math.floor(w.image.width*$),Rt=Math.floor(w.image.height*$),Nt=k!==null?k.x:0,Ct=k!==null?k.y:0;Jt.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Nt,Ct,j,Rt),Et.unbindTexture()},this.copyTextureToTexture=function(w,k,Q=null,$=null,j=0,Rt=0){let Nt,Ct,Lt,Bt,Qt,se,Ut,re,Ee,ye=w.isCompressedTexture?w.mipmaps[Rt]:w.image;if(Q!==null)Nt=Q.max.x-Q.min.x,Ct=Q.max.y-Q.min.y,Lt=Q.isBox3?Q.max.z-Q.min.z:1,Bt=Q.min.x,Qt=Q.min.y,se=Q.isBox3?Q.min.z:0;else{let he=Math.pow(2,-j);Nt=Math.floor(ye.width*he),Ct=Math.floor(ye.height*he),w.isDataArrayTexture?Lt=ye.depth:w.isData3DTexture?Lt=Math.floor(ye.depth*he):Lt=1,Bt=0,Qt=0,se=0}$!==null?(Ut=$.x,re=$.y,Ee=$.z):(Ut=0,re=0,Ee=0);let _e=Mt.convert(k.format),ze=Mt.convert(k.type),Ft;k.isData3DTexture?(Jt.setTexture3D(k,0),Ft=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Jt.setTexture2DArray(k,0),Ft=G.TEXTURE_2D_ARRAY):(Jt.setTexture2D(k,0),Ft=G.TEXTURE_2D),Et.activeTexture(G.TEXTURE0),Et.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),Et.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Et.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Ye=Et.getParameter(G.UNPACK_ROW_LENGTH),fe=Et.getParameter(G.UNPACK_IMAGE_HEIGHT),vi=Et.getParameter(G.UNPACK_SKIP_PIXELS),ke=Et.getParameter(G.UNPACK_SKIP_ROWS),Gr=Et.getParameter(G.UNPACK_SKIP_IMAGES);Et.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),Et.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),Et.pixelStorei(G.UNPACK_SKIP_PIXELS,Bt),Et.pixelStorei(G.UNPACK_SKIP_ROWS,Qt),Et.pixelStorei(G.UNPACK_SKIP_IMAGES,se);let ti=w.isDataArrayTexture||w.isData3DTexture,yi=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let he=kt.get(w),Ue=kt.get(k),fn=kt.get(he.__renderTarget),be=kt.get(Ue.__renderTarget);Et.bindFramebuffer(G.READ_FRAMEBUFFER,fn.__webglFramebuffer),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Le=0;Le<Lt;Le++)ti&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,j,se+Le),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(k).__webglTexture,Rt,Ee+Le)),G.blitFramebuffer(Bt,Qt,Bt+Nt,Qt+Ct,Ut,re,Ut+Nt,re+Ct,G.DEPTH_BUFFER_BIT,G.NEAREST);Et.bindFramebuffer(G.READ_FRAMEBUFFER,null),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||kt.has(w)){let he=kt.get(w),Ue=kt.get(k);Et.bindFramebuffer(G.READ_FRAMEBUFFER,T),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let fn=0;fn<Lt;fn++)ti?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,he.__webglTexture,j,se+fn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,he.__webglTexture,j),yi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.__webglTexture,Rt,Ee+fn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ue.__webglTexture,Rt),j!==0?G.blitFramebuffer(Bt,Qt,Bt+Nt,Qt+Ct,Ut,re,Ut+Nt,re+Ct,G.COLOR_BUFFER_BIT,G.NEAREST):yi?G.copyTexSubImage3D(Ft,Rt,Ut,re,Ee+fn,Bt,Qt,Nt,Ct):G.copyTexSubImage2D(Ft,Rt,Ut,re,Bt,Qt,Nt,Ct);Et.bindFramebuffer(G.READ_FRAMEBUFFER,null),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else yi?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Ft,Rt,Ut,re,Ee,Nt,Ct,Lt,_e,ze,ye.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Ft,Rt,Ut,re,Ee,Nt,Ct,Lt,_e,ye.data):G.texSubImage3D(Ft,Rt,Ut,re,Ee,Nt,Ct,Lt,_e,ze,ye):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Ut,re,Nt,Ct,_e,ze,ye.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Ut,re,ye.width,ye.height,_e,ye.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Ut,re,Nt,Ct,_e,ze,ye);Et.pixelStorei(G.UNPACK_ROW_LENGTH,Ye),Et.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe),Et.pixelStorei(G.UNPACK_SKIP_PIXELS,vi),Et.pixelStorei(G.UNPACK_SKIP_ROWS,ke),Et.pixelStorei(G.UNPACK_SKIP_IMAGES,Gr),Rt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Ft),Et.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&Jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Jt.setTextureCube(w,0):w.isData3DTexture?Jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Jt.setTexture2DArray(w,0):Jt.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){B=0,D=0,Z=null,Et.reset(),L.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var xi={value:new yt(1,1)};te.tonemapping_pars_fragment=te.tonemapping_pars_fragment.replace("vec3 AgXToneMapping( vec3 color ) {",`uniform vec2 agxLook;
vec3 AgXToneMapping( vec3 color ) {`).replace("// v = agxLook(v, look);","if ( agxLook.x > 0.0 ) { color = pow( max( color, vec3( 0.0 ) ), vec3( agxLook.x ) ); float lw = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); color = lw + agxLook.y * ( color - lw ); }");var de=(i,t,e)=>new jt().setRGB(i,t,e,Te),Lr=2,Sx=i=>i.map(t=>Object.assign({},t,{p:t.p.map(e=>e*Lr),w:t.w*Lr,h:t.h*Lr,P:t.P*Lr*Lr})),Dr=i=>{let t=i/100,e=t<=66?255:329.7*Math.pow(t-60,-.1332),n=t<=66?99.47*Math.log(t)-161.12:288.12*Math.pow(t-60,-.0755),s=t>=66?255:t<=19?0:138.5*Math.log(t-10)-305.04,r=de(Math.min(255,Math.max(0,e))/255,Math.min(255,Math.max(0,n))/255,Math.min(255,Math.max(0,s))/255),a=Math.max(r.r,r.g,r.b);return[r.r/a,r.g/a,r.b/a]},mi=(i,t,e)=>Sx([{p:[-.36,.24,.5],w:.46,h:.46,P:14*(t||1),c:Dr(i)},{p:[.44,-.1,.26],w:.14,h:.8,P:3,c:Dr(i+300)},{p:[0,-.66,.16],w:.7,h:.4,P:1.7,c:Dr(i)},{p:[.06,-.06,.7],w:.6,h:.6,P:3.2,c:Dr(i)},{p:[.1,.62,.52],w:.9,h:.34,P:e===void 0?5:e,c:Dr(i+200)}]),Cc=["coat","cream","silver","jelly","candy","lava","galaxy","gold"],gi={cell:.5,belly:5,band:6,inset:.32,depth:.7,blade:60,emblemD:.8,emblemS:1.45},bx={a0:70,pitch:0,l0:2.2,drift:.05,toss:40,flick:1},Go={a0:3.4,pitch:3.6,l0:2.2,drift:.3,toss:30},Ec={a0:4.8,pitch:5.5,l0:2.2,drift:.34,toss:40},Rc={coat:{label:"\u5305\u8863\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.2),agx:[1.1,1.12],envSize:256,shadowStr:.95,lights:mi(5300),keyLight:0,room:{top:[.1,.1,.105],hor:[.11,.11,.115],bottom:[.05,.05,.055]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.19/.9254,.2/.6039,.27/.5478]},deskAvg:[.19,.2,.27],bg:{top:"#9c9db4",bottom:"#a9aabf"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:-.3,elev:47,bar:Object.assign({},gi,{w:58,d:90,n:2.05,dome:8.5,p:2.3,emblem:"leaf",frame:0}),curl:bx,soap:{cut:de(.95,.9,.75),coat:de(.93,.74,.13),coatD:.3,coatRough:.62,grain:.3,skinK:0,rough:.55,cutRough:.24,sss:de(1,.9,.7),sssK:.5},sound:{band:[2200,6e3],body:700,desk:"paper",soft:.7}},cream:{label:"\u5976\u767D\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.3),agx:[1.1,1.1],envSize:256,shadowStr:.95,lights:mi(5200),keyLight:0,room:{top:[.09,.095,.1],hor:[.1,.105,.11],bottom:[.05,.052,.055]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.1/.9254,.17/.6039,.2/.5478]},deskAvg:[.1,.17,.2],bg:{top:"#7d9aa3",bottom:"#8ca8b0"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:.34,elev:47,bar:Object.assign({},gi,{w:54,d:86,n:3.3,dome:6.5,p:2.6,emblem:"flower",frame:.74}),curl:Go,soap:{cut:de(.955,.94,.9),skinK:.55,grain:.07,rough:.5,cutRough:.22,sss:de(1,.95,.85),sssK:.55},sound:{band:[2400,6400],body:750,desk:"paper",soft:.75}},silver:{label:"\u94F6\u76AE\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.15),agx:[1.1,1.1],envSize:256,shadowStr:.95,lights:mi(4900),keyLight:0,room:{top:[.11,.095,.08],hor:[.09,.07,.055],bottom:[.035,.026,.02]},desk:{tex:"walnut",tile:.16,rot:-12,kind:"plane",rough:.52,roughVar:.25,bump:.6,spec:.5},deskAvg:[.0687,.0356,.0189],bg:{top:"#8a6852",bottom:"#9b7a64"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:-.36,elev:46,bar:Object.assign({},gi,{w:56,d:88,n:2.7,dome:7.5,p:2.4,emblem:"moon",frame:0}),curl:Ec,soap:{cut:de(.95,.66,.7),coat:de(.8,.82,.84),coatD:.22,coatMetal:.92,coatRough:.4,grain:.22,skinK:0,rough:.5,cutRough:.22,sss:de(1,.6,.62),sssK:.55},sound:{band:[2300,6200],body:720,desk:"wood",soft:.7}},jelly:{label:"\u6C34\u6676\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.3),agx:[1.1,1.15],envSize:256,shadowStr:.8,contactStr:.6,shadowTint:[.3,.62,.42],lights:mi(5600,.85,1.2),keyLight:0,room:{top:[.1,.1,.1],hor:[.12,.115,.11],bottom:[.06,.057,.052]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.44/.9254,.4/.6039,.34/.5478]},deskAvg:[.44,.4,.34],bg:{top:"#c9bdab",bottom:"#d3c8b8"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:.3,elev:47,bar:Object.assign({},gi,{w:54,d:84,n:3,dome:6,p:2.5,emblem:"waves",frame:0,emblemD:.9}),curl:Go,soap:{cut:de(.5,.9,.58),skinK:.03,grain:.02,mark:.12,rough:.12,cutRough:.08,sss:de(.3,1,.45),sssK:.3,trans:{k:.92,thick:.02,tint:de(.2,.82,.42),dist:.02}},sound:{band:[2e3,5600],body:650,desk:"paper",soft:.85}},candy:{label:"\u5F69\u8679\u7CD6\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.25),agx:[1.1,1.26],envSize:256,shadowStr:.95,lights:mi(5300),keyLight:0,room:{top:[.1,.1,.105],hor:[.11,.11,.115],bottom:[.05,.05,.055]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.36/.9254,.22/.6039,.26/.5478]},deskAvg:[.36,.22,.26],bg:{top:"#c3a3ad",bottom:"#cfb1ba"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:-.32,elev:47,bar:Object.assign({},gi,{w:58,d:88,n:2.3,dome:8.5,p:2.2,emblem:"swirl",frame:0}),curl:Go,soap:{cut:de(.96,.93,.88),coat:de(.97,.95,.94),coatD:.3,coatRough:.45,grain:.1,skinK:0,rough:.45,cutRough:.2,sss:de(1,.86,.8),sssK:.45,fx:{ring:.42,rings:[de(.95,.33,.44),de(.98,.6,.22),de(.98,.85,.3),de(.42,.8,.46),de(.32,.6,.93),de(.62,.44,.88)]}},sound:{band:[2300,6200],body:720,desk:"paper",soft:.72}},lava:{label:"\u7194\u5CA9\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.75),agx:[1.1,1.35],envSize:256,shadowStr:.9,lights:mi(4300,.6,2),keyLight:0,room:{top:[.05,.042,.04],hor:[.05,.036,.03],bottom:[.02,.014,.012]},desk:{tex:"walnut",tile:.16,rot:18,kind:"plane",rough:.6,roughVar:.25,bump:.6,spec:.4},deskAvg:[.0687,.0356,.0189],bg:{top:"#4a3a33",bottom:"#58463d"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:.32,elev:47,bar:Object.assign({},gi,{w:56,d:88,n:2.4,dome:8,p:2.3,emblem:"sun",frame:0}),curl:Ec,soap:{cut:de(.22,.035,.015),coat:de(.06,.052,.05),coatD:.45,coatRough:.85,grain:.6,skinK:0,rough:.8,cutRough:.45,sheen:0,sss:de(1,.4,.1),sssK:.2,fx:{glowK:1.9,glow:de(1,.3,.03)}},sound:{band:[2e3,5600],body:600,desk:"wood",soft:.6}},galaxy:{label:"\u661F\u7A7A\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.2),agx:[1.1,1.15],envSize:256,shadowStr:.95,lights:mi(5600),keyLight:0,room:{top:[.1,.1,.11],hor:[.11,.11,.12],bottom:[.05,.05,.058]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.3/.9254,.29/.6039,.4/.5478]},deskAvg:[.3,.29,.4],bg:{top:"#b0aed0",bottom:"#bdbbd9"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:.3,elev:47,bar:Object.assign({},gi,{w:54,d:86,n:2.8,dome:7,p:2.4,emblem:"star",frame:0}),curl:Go,soap:{cut:de(.07,.06,.24),skinK:.006,grain:.05,mark:.3,rough:.3,cutRough:.14,sheen:0,sss:de(.4,.4,1),sssK:.2,fx:{stars:2.4,rings:[de(.42,.12,.6),de(.06,.38,.62)]}},sound:{band:[2300,6200],body:720,desk:"paper",soft:.75}},gold:{label:"\u91D1\u82AF\u7682",hint:"\u6309\u4F4F\u80A5\u7682\uFF0C\u5F80\u524D\u63A8\u4E00\u5200",exposure:Math.pow(2,-.3),agx:[1.1,1.12],envSize:256,shadowStr:.95,lights:mi(5e3),keyLight:0,room:{top:[.1,.1,.1],hor:[.11,.11,.105],bottom:[.05,.05,.048]},desk:{tex:"paper",tile:.07,rot:23,kind:"sweep",gain:.8,rough:.82,roughVar:.1,bump:.22,spec:.45,albedo:[.06/.9254,.13/.6039,.1/.5478]},deskAvg:[.06,.13,.1],bg:{top:"#6f8f7e",bottom:"#7e9c8c"},frame:{d:.52,ty:.01,shift:.1,coc:110},yaw:-.34,elev:47,bar:Object.assign({},gi,{w:52,d:86,n:3.4,dome:6,p:2.6,emblem:"gem",frame:.76}),curl:Ec,soap:{cut:de(.98,.7,.27),coat:de(.95,.94,.9),coatD:.35,coatRough:.6,grain:.12,skinK:0,rough:.5,cutRough:.2,sss:de(1,.95,.85),sssK:.5,fx:{metal:1}},sound:{band:[2600,6800],body:800,desk:"paper",soft:.6}}};var Mn=Math.PI/180,Pc=2*Math.atan(18/100)/Mn,Yu=i=>i.spread?Math.min(12,1/Math.pow(Math.sin(i.spread*Math.PI/360),2)):1,Nr=i=>new F(i[0],i[2],-i[1]),Vo=i=>{let t=parseInt(i.slice(1),16);return new F((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)},wx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Tx=`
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
}`,Ax=`
uniform vec2 uShear; uniform mat4 uFrame;
varying float vH;
`,Ex=`
  vec4 fp = uFrame * vec4(wp, 1.0);
  vH = fp.y;
  fp.xz -= fp.y * uShear;
  gl_Position = projectionMatrix * vec4(fp.x, -fp.z, -fp.y, 1.0);
`,Cx=`
uniform float uOpacity, uHeightMax, uContact;
varying float vH;
varying float vCastA;
void main(){
  float a = uOpacity * vCastA;
  if (uContact > 0.5) { float t = clamp(1.0 - vH / uHeightMax, 0.0, 1.0); a *= t * t; }
  gl_FragColor = vec4(a, a, a, 1.0);
}`;function Ps(){return{uShear:{value:new yt},uFrame:{value:new me},uOpacity:{value:1},uHeightMax:{value:.03},uContact:{value:0}}}function Is(i,t,e){return new Je({uniforms:e,vertexShader:Ax+i+`
varying float vCastA;
void main(){
 vCastA = 1.0;
`+t+Ex+"}",fragmentShader:Cx,blending:Ya,blendEquation:Za,blendSrc:vr,blendDst:vr,depthTest:!1,depthWrite:!1,side:2})}var Ho=class{constructor(t){let e=new Bo({canvas:t,antialias:!0,alpha:!1,powerPreference:"default",stencil:!1});if(!e.capabilities.isWebGL2)throw new Error("WebGL2 required");e.toneMapping=yr,e.outputColorSpace=Te,this.renderer=e,this.scene=new Ei,this.camera=new Ze(Pc,1,.02,12),this.holder=new Se,this.scene.add(this.holder),this.pmrem=new Cs(e),this.env=null,this.elev=30,this.zoom=1,this.frame={d:.62,ty:.022,shift:-.06,coc:120},this.size=new yt(1,1),this.dpr=1,this._fs=new ee(new In(2,2),null),this._fs.frustumCulled=!1,this._fsScene=new Ei,this._fsScene.add(this._fs),this._fsCam=new Ui(-1,1,1,-1,0,1);let n={minFilter:Ae,magFilter:Ae,depthBuffer:!1};this.shA=new We(512,256,n),this.shB=new We(512,256,n),this.shHalf={contact:.115,key:.17},this.shBlur=new yt(1.6,4.2),this.shCam=new Ui(-1,1,1,-1,-1,1),this._blur=new Je({uniforms:{tIn:{value:null},uDir:{value:new yt},uRad:{value:this.shBlur},uTexel:{value:new yt(1/512,1/256)}},vertexShader:wx,fragmentShader:Tx,depthTest:!1,depthWrite:!1}),this.keyShear=new yt,this.casters=[],this._makeBackdrop(),this.ground=null}setSize(t,e){let n=Math.min(window.devicePixelRatio||1,2,Math.sqrt(2e6/Math.max(1,t*e))),s=parseFloat((window.location.search.match(/[?&]dpr=([\d.]+)/)||[])[1]);s>0&&(n=Math.max(.25,Math.min(2,s))),this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.size.set(t,e),this.dpr=n,this.backdrop.material.uniforms.uRes.value.set(t*n,e*n),this.ground&&this.ground.material.userData.u.uRes.value.set(t*n,e*n),this.updateCamera()}updateCamera(){let t=this.camera,e=this.size.x,n=this.size.y,s=this.frame,r=e/n,a=.5,o=Pc;r>a&&(o=2*Math.atan(Math.tan(Pc*Mn/2)*a/r)/Mn);let l=this.elev*Mn,c=new F(0,s.ty,0),h=new F(0,Math.sin(l),Math.cos(l)),f=s.d/this.zoom;t.position.copy(c).addScaledVector(h,f),t.up.set(0,1,0),t.lookAt(c),t.fov=o,t.aspect=r,t.updateProjectionMatrix(),t.projectionMatrix.elements[9]=2*s.shift,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(!0),this.focusDist=f,this.coc=s.coc*this.zoom}buildEnv(t){let e=new Ei,n=t.room,s=new ee(new hr(5,48,24),new Je({side:Oe,depthWrite:!1,uniforms:{top:{value:new F(...n.top)},hor:{value:new F(...n.hor)},bot:{value:new F(...n.bottom)}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top, hor, bot; varying vec3 vD; void main(){ float y = vD.y; vec3 c = y > 0.0 ? mix(hor, top, smoothstep(0.0, 0.7, y)) : mix(hor, bot, smoothstep(0.0, 0.25, -y)); gl_FragColor = vec4(c, 1.0); }"}));e.add(s);let r=new F(0,this.frame.ty,0);for(let o of t.lights){let l=Nr(o.p).sub(r),c=o.P*Yu(o)/(Math.PI*o.w*o.h),h=new ee(new In(o.w,o.h),new Ri({color:new jt(o.c[0]*c,o.c[1]*c,o.c[2]*c),toneMapped:!1}));h.position.copy(l),h.lookAt(0,0,0),e.add(h)}{let o=this.deskRadiance(t),l=new ee(new In(8,8),new Ri({color:new jt(o.x,o.y,o.z),toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.y=-this.frame.ty,e.add(l)}let a=this.env;return this.env=this.pmrem.fromScene(e,0,.004,12,{size:t.envSize||256}),e.traverse(o=>{o.isMesh&&(o.geometry.dispose(),o.material.dispose())}),a&&a.dispose(),this.env.texture}deskRadiance(t){let e=t.deskAvg,n=new F(...t.room.top).multiplyScalar(.8);for(let s of t.lights){let r=Nr(s.p),a=r.lengthSq(),o=r.y/Math.sqrt(a),l=s.P/(Math.PI*a)*o/Math.PI;n.x+=s.c[0]*l,n.y+=s.c[1]*l,n.z+=s.c[2]*l}return new F(e[0]*n.x,e[1]*n.y,e[2]*n.z).multiplyScalar(.5)}_makeBackdrop(){let t=new Je({uniforms:{uTop:{value:new F},uBot:{value:new F},uRes:{value:new yt(1,1)}},vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
        uniform vec3 uTop, uBot; uniform vec2 uRes;
        float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          vec2 s = gl_FragCoord.xy / uRes;
          vec3 c = mix(uBot, uTop, smoothstep(0.0, 1.0, s.y));
          c += (rnd(gl_FragCoord.xy) - 0.5) / 255.0;
          gl_FragColor = linearToOutputTexel(vec4(sRGBTransferEOTF(vec4(c, 1.0)).rgb, 1.0));
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),e=new ee(new In(2,2),t);e.frustumCulled=!1,e.renderOrder=-10,this.backdrop=e,this.scene.add(e)}makeGround(t,e){this.ground&&(this.scene.remove(this.ground),this.ground.geometry.dispose(),this.ground.material.dispose());let n=t.desk,s=t.bg,r=n.kind==="sweep"?Px(2.4):Rx(),a=new hi({color:16777215,roughness:n.rough,metalness:0,envMap:this.env.texture,dithering:!0}),o=t.lights.length,l=this.frame.ty,c={tDesk:{value:e},uTile:{value:1/n.tile},uRot:{value:new yt(Math.cos(n.rot*Mn),Math.sin(n.rot*Mn))},uBump:{value:n.bump},uRoughBase:{value:n.rough},uRoughVar:{value:n.roughVar},uSpec:{value:n.spec},uLPos:{value:t.lights.map(m=>Nr(m.p))},uLCol:{value:t.lights.map(m=>new F(m.c[0],m.c[1],m.c[2]).multiplyScalar(m.P*Yu(m)*(n.gain||1)/Math.PI))},uLDir:{value:t.lights.map(m=>Nr(m.p).sub(new F(0,l,0)).normalize().negate())},uLSpread:{value:t.lights.map(m=>m.spread?Math.cos(m.spread*Mn/2):-2)},uAmbient:{value:new F(...t.room.top).multiplyScalar(.85).add(new F(...t.room.hor).multiplyScalar(.15))},uAlbedo:{value:new F(...n.albedo||[1,1,1])},tSh:{value:this.shA.texture},uShHalf:{value:new yt(this.shHalf.contact,this.shHalf.key)},uShTint:this.shTint=this.shTint||{value:new F},uShStr:{value:t.shadowStr||.85},uConStr:{value:t.contactStr||.85},uKeyIdx:{value:t.keyLight||0},uFocus:{value:.6},uCoc:{value:120},uBgTop:{value:Vo(s.top)},uBgBot:{value:Vo(s.bottom)},uRes:{value:new yt(1,1)},uFade:{value:new yt(n.fade0||.32,n.fade1||1.2)}};a.userData.u=c,a.defines={NL:o},a.onBeforeCompile=m=>{Object.assign(m.uniforms,c),m.uniforms.agxLook=xi,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN; varying vec2 vDuv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal); vDuv = uv;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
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
          }`)},a.customProgramCacheKey=()=>"desk"+o,e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),e.needsUpdate=!0;let h=new ee(r,a);h.renderOrder=-5,this.ground=h,this.scene.add(h),c.uRes.value.set(this.size.x*this.dpr,this.size.y*this.dpr);let f=this.backdrop.material.uniforms;f.uTop.value.copy(Vo(s.top)),f.uBot.value.copy(Vo(s.bottom));let d=t.lights[t.keyLight||0],u=Nr(d.p).sub(new F(0,l,0)).normalize();return this.keyShear.set(u.x/u.y,u.z/u.y),h}renderShadows(){let t=this.renderer,e=[];for(let l of this.casters)l.mesh.visible&&(e.push([l.mesh,l.mesh.material]),l.mesh.material=l.caster);let n=[this.backdrop.visible,this.ground?this.ground.visible:!1];this.backdrop.visible=!1,this.ground&&(this.ground.visible=!1);let s=t.toneMapping;t.toneMapping=dn;let r=this.shA;t.setRenderTarget(r),t.setClearColor(0,1),t.clear(),t.autoClear=!1;let a=this.shCam;a.position.set(0,0,0),a.quaternion.identity(),a.updateMatrixWorld(!0);let o=[[this.shHalf.contact,1,null],[this.shHalf.key,0,this.keyShear]];for(let l=0;l<2;l++){let[c,h,f]=o[l];a.left=-c,a.right=c,a.top=c,a.bottom=-c,a.updateProjectionMatrix(),r.viewport.set(l*256,0,256,256);for(let[d]of e){let u=d.material.uniforms;u.uShear.value.copy(f||new yt),u.uFrame.value.identity(),u.uContact.value=h,u.uHeightMax.value=.03,d.material.uniformsNeedUpdate=!0}t.setRenderTarget(r),t.render(this.scene,a)}r.viewport.set(0,0,512,256),t.autoClear=!0;for(let[l,c]of e)l.material=c;this.backdrop.visible=n[0],this.ground&&(this.ground.visible=n[1]),this._fs.material=this._blur,this._blur.uniforms.tIn.value=this.shA.texture,this._blur.uniforms.uDir.value.set(1,0),t.setRenderTarget(this.shB),t.render(this._fsScene,this._fsCam),this._blur.uniforms.tIn.value=this.shB.texture,this._blur.uniforms.uDir.value.set(0,1),t.setRenderTarget(this.shA),t.render(this._fsScene,this._fsCam),t.setRenderTarget(null),t.toneMapping=s}};function Rx(){let e=[],n=[],s=[],r=[];for(let o=0;o<=8;o++)for(let l=0;l<=8;l++){let c=-3.2+6.4*l/8,h=-3.2+2*3.2*o/8;e.push(c,0,h),s.push(0,1,0),n.push(c,-h)}for(let o=0;o<8;o++)for(let l=0;l<8;l++){let c=o*9+l,h=c+1,f=c+8+1,d=f+1;r.push(c,f,h,h,f,d)}let a=new Re;return a.setAttribute("position",new le(e,3)),a.setAttribute("normal",new le(s,3)),a.setAttribute("uv",new le(n,2)),a.setIndex(r),a}function Px(i){let t=[],e=.11*i,n=.09*i;for(let u of[-3.2,-1.2,-.6,-.2,0,.06*i,e])t.push([u,0]);for(let u=1;u<=24;u++){let m=Math.PI/2*u/24;t.push([e+n*Math.sin(m),n*(1-Math.cos(m))])}for(let u of[n+.4,n+3.2])t.push([e+n,u]);let s=3.2,r=8,a=[],o=[],l=[],c=[],h=[0];for(let u=1;u<t.length;u++)h.push(h[u-1]+Math.hypot(t[u][0]-t[u-1][0],t[u][1]-t[u-1][1]));let f=h[4];for(let u=0;u<t.length;u++){let[m,M]=t[u],x=t[Math.max(0,u-1)],p=t[Math.min(t.length-1,u+1)],_=p[0]-x[0],b=p[1]-x[1],y=Math.hypot(_,b)||1,E=-b/y,A=_/y;for(let v=0;v<=r;v++){let g=-s+2*s*v/r;a.push(g,M,-m),l.push(0,A,-E),o.push(g,h[u]-f)}}for(let u=0;u<t.length-1;u++)for(let m=0;m<r;m++){let M=u*(r+1)+m,x=M+1,p=M+r+1,_=p+1;c.push(M,x,p,x,_,p)}let d=new Re;return d.setAttribute("position",new le(a,3)),d.setAttribute("normal",new le(l,3)),d.setAttribute("uv",new le(o,2)),d.setIndex(c),d}var Ix=`
uniform sampler2D tNoise;
uniform vec3 uSss, uCut, uCoat; uniform vec4 uCoatP; uniform float uSssK, uRough, uCutRough, uSkinK, uGrain, uMark;
varying vec3 vHome; varying vec3 vObjN;
float soapAO; float soapSkin; float soapThin; float soapMetal; float soapSkinRough; vec3 soapGrain;
vec3 skinColour(vec4 nz, vec4 nf) {
  return uCoatP.x > 0.5 ? uCoat * (0.94 + 0.08 * nz.g + 0.04 * nf.g) : mix(uCut, vec3(1.0), uSkinK * (0.82 + 0.3 * nz.g)) * (0.96 + 0.05 * nf.g);
}
#ifdef SOAP_FX
// Bars that could not be made (S.fx; the first four bars compile without any of this).
// uFx: x how much the core glows, y stars in it, z how metallic it is, w the thickness of one ring (mm, 0 none)
uniform vec4 uFx; uniform vec3 uGlow; uniform vec3 uRing[6];
vec3 fxEmit;
// the core, dep mm below the coat, at p (mm); base = the plain cut colour with its grain
vec3 fxCore(vec3 base, float dep, vec3 p) {
  vec3 c = base;
  fxEmit = vec3(0.0);
  if (uFx.w > 0.0) {
    // layer on layer like a gobstopper: a flat facet through the dome shows them as rings
    float q = max(dep, 0.0) / uFx.w, f = fract(q);
    int i = int(mod(floor(q), 6.0)), j = int(mod(floor(q) + 1.0, 6.0));
    c = mix(uRing[i], uRing[j], smoothstep(0.82, 1.0, f)) * (base / max(uCut, vec3(1e-3)));
  }
  if (uFx.x > 0.0) {
    // molten: a net of bright veins and a few pools in a dull red melt
    float v = texture2D(tNoise, p.xz * 0.012 + p.y * 0.010).g, w = texture2D(tNoise, p.zx * 0.005 + p.y * 0.004).r;
    float vein = 1.0 - smoothstep(0.0, 0.10, abs(v - 0.5));
    float hot = vein * vein + 0.7 * smoothstep(0.56, 0.8, w);
    fxEmit += uGlow * uFx.x * (0.12 + hot) + vec3(1.0, 0.7, 0.2) * uFx.x * 0.22 * hot * hot;
  }
  if (uFx.y > 0.0) {
    // night sky: two clouds of colour, and points of light scattered through the bar (new ones at every depth)
    vec3 k = base / max(uCut, vec3(1e-3));
    c = mix(c, uRing[0] * k, smoothstep(0.50, 0.80, texture2D(tNoise, p.xz * 0.008 + p.y * 0.006).b));
    c = mix(c, uRing[1] * k, smoothstep(0.60, 0.88, texture2D(tNoise, p.zx * 0.011 - p.y * 0.007).r));
    vec3 q = p / 0.7, cell = floor(q);
    vec3 h = fract(sin(vec3(dot(cell, vec3(127.1, 311.7, 74.7)), dot(cell, vec3(269.5, 183.3, 246.1)), dot(cell, vec3(113.5, 271.9, 124.6)))) * 43758.5453);
    float hs = fract(sin(dot(cell, vec3(41.3, 17.9, 93.1))) * 24634.63);
    float d = length(q - cell - 0.2 - 0.6 * h);
    fxEmit += mix(vec3(0.7, 0.82, 1.0), vec3(1.0, 0.9, 0.72), h.x) * uFx.y * step(0.55, hs) * (0.35 + 2.0 * hs * hs * hs) * (1.0 - smoothstep(0.08, 0.24, d));
  }
  return c;
}
#endif
`,Lx={bar:{pars:`
uniform sampler2D tH; attribute vec3 aHk;
varying vec3 vHome; varying vec3 vObjN; varying vec3 vHk;`,main:"if (aHk.z > 0.5) transformed.y = texture2D(tH, aHk.xy).r; vHome = transformed; vObjN = normal; vHk = aHk;"},ribbon:{pars:`attribute vec2 aSide; varying vec3 vHome; varying vec3 vObjN; varying vec2 vSide; varying vec2 vRuv;
#ifdef SOAP_FX
attribute vec2 aDep; varying vec2 vDep;
#endif
`,main:`vHome = position; vObjN = normal; vSide = aSide; vRuv = uv;
#ifdef SOAP_FX
vDep = aDep;
#endif
`}},Dx={bar:{pars:`
uniform sampler2D tH; uniform vec4 uCell; uniform vec4 uFoot; uniform mat3 normalMatrix;
varying vec3 vHk;
vec3 barN; float barCut; float barCore; bool barTop;
`,color:`
{
  vec4 nz = texture2D(tNoise, vHome.xz * 0.013 + vHome.y * 0.009);
  vec4 nf = texture2D(tNoise, vHome.xz * 0.071 + vHome.y * 0.05);
  vec4 ng = texture2D(tNoise, vHome.xz * 0.19 + vHome.y * 0.17);
  barCut = 0.0; barCore = 0.0; barN = vec3(0.0, 1.0, 0.0); soapAO = 1.0; float drag = 0.0;
  barTop = vHk.z > 0.5 && vObjN.y > 0.5;
  if (barTop) {
    vec4 hv = texture2D(tH, vHk.xy);
    float hl = texture2D(tH, vHk.xy - vec2(uCell.x, 0.0)).r, hr = texture2D(tH, vHk.xy + vec2(uCell.x, 0.0)).r;
    float hd = texture2D(tH, vHk.xy - vec2(0.0, uCell.y)).r, hu = texture2D(tH, vHk.xy + vec2(0.0, uCell.y)).r;
    // a 3 x 3 (Sobel) slope: the plain central difference shows every cell along a curved pressed line
    vec2 cx = vec2(uCell.x, 0.0), cy = vec2(0.0, uCell.y);
    float h00 = texture2D(tH, vHk.xy - cx - cy).r, h20 = texture2D(tH, vHk.xy + cx - cy).r, h02 = texture2D(tH, vHk.xy - cx + cy).r, h22 = texture2D(tH, vHk.xy + cx + cy).r;
    barN = vec3(-((h20 + 2.0 * hr + h22) - (h00 + 2.0 * hl + h02)) / (8.0 * uCell.z), 1.0, -((h02 + 2.0 * hu + h22) - (h00 + 2.0 * hd + h20)) / (8.0 * uCell.z));
    float depth = hv.a - hv.r;
    barCut = smoothstep(0.03, 0.12, depth);
    barCore = uCoatP.x > 0.5 ? smoothstep(uCoatP.y * 0.8, uCoatP.y * 1.2 + 0.03, depth) : barCut;
    // a pressed line, or the foot of a step, sits in a hollow
    float lap = (hl + hr + hd + hu - 4.0 * hv.r) / (uCell.z * uCell.z);
    soapAO = 1.0 - 0.5 * clamp(lap * 0.3, 0.0, 1.0);
    // the blade leaves fine chatter across the stroke and long scratches along it
    vec2 dir = hv.gb; float dl = length(dir);
    if (dl > 0.2) {
      dir /= dl;
      float along = dot(vHome.xz, dir), across = dot(vHome.xz, vec2(-dir.y, dir.x));
      float streak = texture2D(tNoise, vec2(across * 0.12, along * 0.004)).r - 0.5;
      float chat = sin(along * 9.0 + nz.r * 9.0);
      barN.xz += barCut * uMark * (vec2(-dir.y, dir.x) * streak * 0.09 + dir * chat * 0.02);
      drag = streak * barCut;
    }
  }
  soapSkin = 1.0 - barCut;
  soapGrain = (ng.rgb - 0.5) * uGrain * soapSkin;
  barN.xz += soapGrain.xz * 2.0;
  if (barTop) {
    // the moulded edge where the dome meets the band is round: lean the normal outwards over the last 1.5 mm
    vec2 q = max(abs(vHome.xz) / uFoot.xy, vec2(1e-4));
    float ro = pow(pow(q.x, uFoot.z) + pow(q.y, uFoot.z), 1.0 / uFoot.z);
    float er = clamp(1.0 - (1.0 - ro) * uFoot.w / 1.5, 0.0, 1.0);
    vec2 og = sign(vHome.xz) * pow(q, vec2(uFoot.z - 1.0)) / uFoot.xy;
    barN.xz += og / max(length(og), 1e-6) * er * er * 1.2 * soapSkin;
  }
  barN = normalize(barN);
  vec3 cutC = uCut * (0.96 + 0.05 * nz.b + 0.02 * nf.r + 0.07 * drag);
  diffuseColor.rgb = mix(skinColour(nz, nf), cutC, barCore);
  soapMetal = uCoatP.z * (1.0 - barCore);
  soapSkinRough = uCoatP.x > 0.5 ? uCoatP.w : uRough;
  soapThin = mix(uCoatP.x > 0.5 ? 0.15 : 1.0, 1.0, barCore);
#ifdef SOAP_FX
  {
    float dep = 0.0;
    if (barTop) { vec4 hd2 = texture2D(tH, vHk.xy); dep = hd2.a - hd2.r; }
    vec3 fc = fxCore(cutC, dep - (uCoatP.x > 0.5 ? uCoatP.y : 0.0), vHome);
    diffuseColor.rgb = mix(skinColour(nz, nf), fc, barCore);
    soapMetal = uCoatP.z * (1.0 - barCore) + uFx.z * barCore;
    fxEmit *= barCore;
    // a crust over a melt: thin cracks glow through it
    if (uFx.x > 0.0) fxEmit += uGlow * uFx.x * 0.8 * (1.0 - barCore) * (1.0 - smoothstep(0.0, 0.022, abs(texture2D(tNoise, vHome.xz * 0.006 + vHome.y * 0.006).r - 0.5)));
  }
#endif
}`,normal:`
if (barTop) normal = normalize(normalMatrix * barN);
else {
  // the band: a little of the grain, and its top leans up into the dome unless a cut has reached the rim
  float up = smoothstep(0.72, 1.0, vHk.z);
  if (up > 0.0) { vec4 hr = texture2D(tH, vHk.xy); up *= 1.0 - smoothstep(0.03, 0.12, hr.a - hr.r); }
  // (built in the bar's own frame: its normal matrix carries the group's scale)
  normal = normalize(normalMatrix * (normalize(vObjN) + soapGrain * 0.6 + vec3(0.0, up * 0.9, 0.0)));
}`},ribbon:{pars:`varying vec2 vSide; varying vec2 vRuv;
#ifdef SOAP_FX
varying vec2 vDep;
#endif
`,color:`
{
  vec4 nz = texture2D(tNoise, vRuv * vec2(0.02, 0.6));
  vec4 nf = texture2D(tNoise, vRuv * vec2(0.004, 2.3));
  // vSide: x = how much of this row was old surface, y = 0 the face that was against the blade, 1 the old
  // surface (it ends up inside the curl), 2 an edge. A slice from inside a facet only has skin along its edges.
  float mid = min(vRuv.y, 1.0 - vRuv.y) * 2.0;
  float sk = step(0.5, vSide.y) * step(0.02, vSide.x) * (1.0 - smoothstep(vSide.x * 1.1 - 0.04, vSide.x * 1.1 + 0.04, mid));
  vec3 cutC = uCut * (0.95 + 0.06 * nz.b + 0.04 * nf.r);
  diffuseColor.rgb = mix(cutC, skinColour(nz, nf), sk);
  soapSkin = sk; soapAO = 1.0; soapGrain = vec3(0.0);
  soapMetal = uCoatP.z * sk;
  soapSkinRough = uCoatP.x > 0.5 ? uCoatP.w : uRough;
  soapThin = mix(1.7, uCoatP.x > 0.5 ? 0.3 : 1.7, sk);
#ifdef SOAP_FX
  {
    // vDep: how deep below the old surface this row was cut, at its rims (x) and in its middle (y)
    float dep = vDep.x + (vDep.y - vDep.x) * (1.0 - (1.0 - mid) * (1.0 - mid));
    if (vSide.y > 0.5 && vSide.y < 1.5) dep -= 0.5;
    vec3 fc = fxCore(cutC, dep - (uCoatP.x > 0.5 ? uCoatP.y : 0.0), vec3(vRuv.x, dep * 3.0, vRuv.y * 30.0));
    diffuseColor.rgb = mix(fc, skinColour(nz, nf), sk);
    soapMetal = uCoatP.z * sk + uFx.z * (1.0 - sk);
    fxEmit *= 1.0 - sk;
  }
#endif
}`}};function Ic(i,t,e,n){let s=new dr({color:16777215,roughness:t.rough,metalness:0,ior:1.45,clearcoat:0,sheen:t.trans?0:t.sheen===void 0?.25:t.sheen,specularIntensity:t.trans?1:.8,sheenRoughness:.6,sheenColor:16777215,side:Ln,dithering:!0});if(t.trans){let l=t.trans;s.transmission=i==="ribbon"?Math.min(1,l.k+.1):l.k,s.ior=1.47,s.thickness=(i==="ribbon"?.0012:l.thick)*1e3,s.attenuationColor=new jt().copy(l.tint),s.attenuationDistance=i==="ribbon"?l.dist*4:l.dist}let r=Object.assign({tNoise:{value:e},uSss:{value:t.sss},uSssK:{value:t.sssK},uRough:{value:t.rough},uCutRough:{value:t.cutRough},uSkinK:{value:t.skinK},uGrain:{value:t.grain||0},uMark:{value:t.mark===void 0?1:t.mark}},n||{});if(t.fx){let l=t.fx,c=f=>new F(f.r,f.g,f.b),h=(l.rings||[]).map(c);for(;h.length<6;)h.push(new F(0,0,0));s.defines=Object.assign({},s.defines,{SOAP_FX:""}),r.uFx={value:new ge(l.glowK||0,l.stars||0,l.metal||0,l.ring||0)},r.uGlow={value:l.glow?c(l.glow):new F(0,0,0)},r.uRing={value:h}}s.userData.u=r;let a=Lx[i],o=Dx[i];return s.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.uniforms.agxLook=xi,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+a.pars).replace("#include <begin_vertex>",`#include <begin_vertex>
`+a.main),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+Ix+o.pars).replace("#include <color_fragment>",`#include <color_fragment>
`+o.color).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(mix(uCutRough, soapSkinRough, soapSkin) + (texture2D(tNoise, vHome.xz * 0.05 + vHome.y * 0.03).a - 0.5) * 0.12, 0.06, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = soapMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(o.normal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef SOAP_FX
totalEmissiveRadiance += fxEmit;
#endif
`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
  reflectedLight.indirectDiffuse += uSssK * soapThin * ( 1.0 - soapMetal ) * uSss * diffuseColor.rgb * getIBLIrradiance( -normal ) * RECIPROCAL_PI;
#endif
  reflectedLight.indirectDiffuse *= soapAO; reflectedLight.indirectSpecular *= soapAO;`)},s.customProgramCacheKey=()=>"soap-"+i+(t.trans?"-t":"")+(t.fx?"-fx":""),s}var Fn={plain:{pars:"",main:"vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;"},block:{pars:"uniform sampler2D tH; attribute vec3 aHk;",main:"vec3 p = position; if (aHk.z > 0.5) p.y = texture2D(tH, aHk.xy).r; vec3 wp = (modelMatrix * vec4(p, 1.0)).xyz;"}};var Lc=.004166666666666667,Wo=class{constructor(t,e){this.max=t,this.n=0,this.cell=e,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.q=new Float32Array(t*4),this.w=new Float32Array(t*3),this.r=new Float32Array(t),this.mu=new Float32Array(t),this.state=new Uint8Array(t),this.rest=new Float32Array(t),this.flat=new Float32Array(t),this.link=new Int32Array(t).fill(-1),this.linkLen=new Float32Array(t),this.cube=new Uint8Array(t),this.rod=new Uint8Array(t),this.con=new Uint8Array(t),this.dim=Math.ceil(300/e),this.head=new Int32Array(this.dim*this.dim),this.next=new Int32Array(t),this.acc=0,this.moving=0,this.events=[],this.wall=104}reset(){this.n=0,this.state.fill(0),this.link.fill(-1),this.acc=0,this.moving=0,this.events.length=0}spawn(t,e,n,s,r,a,o,l,c){let h=-1;if(this.n<this.max)h=this.n++;else for(let u=0;u<this.max;u++)if(!this.state[u]){h=u;break}if(h<0)return-1;let f=h*3,d=h*4;return this.p[f]=t,this.p[f+1]=e,this.p[f+2]=n,this.v[f]=r,this.v[f+1]=a,this.v[f+2]=o,this.q[d]=0,this.q[d+1]=0,this.q[d+2]=0,this.q[d+3]=1,this.w[f]=0,this.w[f+1]=0,this.w[f+2]=0,this.r[h]=s,this.mu[h]=c,this.state[h]=1,this.rest[h]=0,this.flat[h]=0,this.cube[h]=l?1:0,this.link[h]=-1,this.con[h]=0,h}free(t){let e=this.link[t];this.state[t]=0,this.link[t]=-1,e>=0&&(this.state[e]=0,this.link[e]=-1)}join(t,e,n,s){this.link[t]=e,this.link[e]=t,this.linkLen[t]=this.linkLen[e]=n,this.rod[t]=this.rod[e]=s?1:0}wake(t){if(this.state[t]===2){this.state[t]=1,this.rest[t]=0;let e=this.link[t];e>=0&&this.state[e]===2&&(this.state[e]=1,this.rest[e]=0)}}wakeNear(t,e,n){let s=this.p,r=n*n;for(let a=0;a<this.n;a++)if(this.state[a]===2){let o=s[a*3]-t,l=s[a*3+2]-e;o*o+l*l<r&&this.wake(a)}}advance(t,e){this.acc+=t;let n=0;for(;this.acc>=Lc&&n<8;)this.step(Lc,e),this.acc-=Lc,n++;return n===8&&(this.acc=0),n}_cellOf(t,e){let n=this.cell,s=this.dim,r=Math.floor((t+150)/n),a=Math.floor((e+150)/n);return r<0?r=0:r>=s&&(r=s-1),a<0?a=0:a>=s&&(a=s-1),a*s+r}step(t,e){let n=this.p,s=this.v,r=this.w,a=this.q,o=this.r,l=this.state,c=this.n,h=e.blade;h&&this.wakeNear(h.P[0],h.P[2],h.hw+h.len);for(let p=0;p<c;p++){if(l[p]!==1)continue;let _=p*3,b=o[p],y=0;s[_+1]-=9810*t;let E=1-.5*t;s[_]*=E,s[_+1]*=E,s[_+2]*=E,n[_]+=s[_]*t,n[_+1]+=s[_+1]*t,n[_+2]+=s[_+2]*t;let A=n[_],v=n[_+1],g=n[_+2],I=-1,C,P,z,q,T,N=1,B=0,D=0;if(e.rho){N=e.rho(A,g);let O=(N-1)*e.rmin,W=N>1?1/N:1;C=O<b,P=O<=0,z=-O,q=A*W,T=g*W}else B=Math.abs(A)-e.hx,D=Math.abs(g)-e.hz,C=B<b&&D<b,P=B<=0&&D<=0,z=Math.min(-B,-D),q=A<-e.hx?-e.hx:A>e.hx?e.hx:A,T=g<-e.hz?-e.hz:g>e.hz?e.hz:g;if(C){let O=e.topAt(q,T);if(P){if(v-b<O){let W=O+b-v,J=z+b;if(v<O-b*.5&&J<W)if(e.rho){let lt=Math.hypot(A,g)||1,it=A/lt,H=g/lt,ht=(1+b/e.rmin)/Math.max(N,.05),_t=s[_]*it+s[_+2]*H;n[_]=A=A*ht,n[_+2]=g=g*ht,_t<0&&(s[_]-=_t*it,s[_+2]-=_t*H)}else if(-B<-D){let lt=A<0?-1:1;n[_]=A=lt*(e.hx+b),s[_]*lt<0&&(s[_]=0)}else{let lt=g<0?-1:1;n[_+2]=g=lt*(e.hz+b),s[_+2]*lt<0&&(s[_+2]=0)}else n[_+1]=v=v+(W>1.5?1.3:W),s[_+1]<0&&(I=-s[_+1],y|=2)}}else{let W=v<O?v:O,J=A-q,lt=v-W,it=g-T,H=J*J+lt*lt+it*it;if(H<b*b&&H>1e-9){let ht=Math.sqrt(H),_t=J/ht,ft=lt/ht,ct=it/ht,Tt=b-ht;n[_]=A=A+_t*Tt,n[_+1]=v=v+ft*Tt,n[_+2]=g=g+ct*Tt;let Vt=s[_]*_t+s[_+1]*ft+s[_+2]*ct;Vt<0&&(s[_]-=1.15*Vt*_t,s[_+1]-=1.15*Vt*ft,s[_+2]-=1.15*Vt*ct,-Vt>180&&this.events.push({i:p,speed:-Vt,on:2})),y|=2}}}if(v<b&&(n[_+1]=v=b,s[_+1]<0&&(I=Math.max(I,-s[_+1]),y|=1)),I>=0){let O=y&1?1:2;I>140?(s[_+1]=I*.26,this.events.push({i:p,speed:I,on:O})):s[_+1]=0;let W=Math.hypot(s[_],s[_+2]);if(W>0){let lt=this.mu[p]*9810*t+W*2*t,it=W>lt?(W-lt)/W:0;s[_]*=it,s[_+2]*=it}let J=Math.min(1,18*t);r[_]+=(s[_+2]/b-r[_])*J,r[_+1]*=1-J,r[_+2]+=(-s[_]/b-r[_+2])*J}if(h){let O=A-h.P[0],W=v-h.P[1],J=g-h.P[2],lt=-O*h.d[1]+J*h.d[0],it=O*h.d[0]+J*h.d[1];if(Math.abs(lt)<h.hw+b*.5){let H=-it*h.cos+W*h.sin,ht=it*h.sin+W*h.cos;if(H>-b&&H<h.len&&ht<b&&ht>-b*1.3){let _t=h.d[0]*h.sin,ft=h.cos,ct=h.d[1]*h.sin,Tt=b-ht;n[_]=A=A+_t*Tt,n[_+1]=v=v+ft*Tt,n[_+2]=g=g+ct*Tt;let Vt=s[_]-h.vel[0],Pt=s[_+2]-h.vel[1],zt=Vt*_t+s[_+1]*ft+Pt*ct;zt<0&&(s[_]-=zt*_t,s[_+1]-=zt*ft,s[_+2]-=zt*ct);let Ht=Math.min(1,7*t);s[_]+=(h.vel[0]-s[_])*Ht,s[_+2]+=(h.vel[1]-s[_+2])*Ht,y|=8}}}let Z=Math.hypot(A,g);if(Z>this.wall){let O=this.wall/Z;n[_]=A*O,n[_+2]=g*O;let W=(s[_]*A+s[_+2]*g)/Z;W>0&&(s[_]-=W*A/Z,s[_+2]-=W*g/Z)}this.con[p]=y}let f=this.head,d=this.next;f.fill(-1);for(let p=0;p<c;p++){if(!l[p])continue;let _=this._cellOf(n[p*3],n[p*3+2]);d[p]=f[_],f[_]=p}let u=this.dim,m=this.cell;for(let p=0;p<c;p++){if(l[p]!==1)continue;let _=p*3,b=o[p],y=Math.floor((n[_]+150)/m),E=Math.floor((n[_+2]+150)/m);y=y<1?1:y>u-2?u-2:y,E=E<1?1:E>u-2?u-2:E;for(let A=E-1;A<=E+1;A++)for(let v=y-1;v<=y+1;v++)for(let g=f[A*u+v];g>=0;g=d[g]){if(g===p||g===this.link[p])continue;let I=l[g]===1;if(I&&g<p)continue;let C=g*3,P=n[_]-n[C],z=n[_+1]-n[C+1],q=n[_+2]-n[C+2],T=b+o[g],N=P*P+z*z+q*q;if(N>=T*T||N<1e-9)continue;let B=Math.sqrt(N),D=P/B,Z=z/B,O=q/B,W=T-B,J=(s[_]-(I?s[C]:0))*D+(s[_+1]-(I?s[C+1]:0))*Z+(s[_+2]-(I?s[C+2]:0))*O;if(I){let lt=W*.5;if(n[_]+=D*lt,n[_+1]+=Z*lt,n[_+2]+=O*lt,n[C]-=D*lt,n[C+1]-=Z*lt,n[C+2]-=O*lt,J<0){let it=-.55*J;s[_]+=it*D,s[_+1]+=it*Z,s[_+2]+=it*O,s[C]-=it*D,s[C+1]-=it*Z,s[C+2]-=it*O}this.con[g]|=4}else{if(n[_]+=D*W,n[_+1]+=Z*W,n[_+2]+=O*W,J<0){let it=-1.1*J;s[_]+=it*D,s[_+1]+=it*Z,s[_+2]+=it*O,-J>260&&this.events.push({i:p,speed:-J,on:3})}let lt=1-Math.min(1,14*t);s[_]*=lt,s[_+2]*=lt,this.con[p]|=16}this.con[p]|=4,r[_]+=(Math.random()-.5)*.6,r[_+2]+=(Math.random()-.5)*.6}}let M=this._rods||(this._rods=[]);M.length=0;for(let p=0;p<c;p++){let _=this.link[p];_>p&&this.rod[p]&&l[p]&&l[_]&&M.push(p)}for(let p=0;p<M.length;p++)for(let _=p+1;_<M.length;_++){let b=M[p],y=M[_],E=l[b]===1,A=l[y]===1;if(!E&&!A)continue;let v=b*3,g=this.link[b]*3,I=y*3,C=this.link[y]*3,P=o[b]+o[y],z=n[g]-n[v],q=n[g+1]-n[v+1],T=n[g+2]-n[v+2],N=n[C]-n[I],B=n[C+1]-n[I+1],D=n[C+2]-n[I+2],Z=n[v]-n[I],O=n[v+1]-n[I+1],W=n[v+2]-n[I+2],J=z*z+q*q+T*T,lt=N*N+B*B+D*D;if(J<1e-6||lt<1e-6)continue;let it=N*Z+B*O+D*W,H=z*Z+q*O+T*W,ht=z*N+q*B+T*D,_t=J*lt-ht*ht,ft=_t>1e-6?(ht*it-H*lt)/_t:.5;ft=ft<0?0:ft>1?1:ft;let ct=(ht*ft+it)/lt;ct<0?(ct=0,ft=-H/J,ft=ft<0?0:ft>1?1:ft):ct>1&&(ct=1,ft=(ht-H)/J,ft=ft<0?0:ft>1?1:ft);let Tt=Z+z*ft-N*ct,Vt=O+q*ft-B*ct,Pt=W+T*ft-D*ct,zt=Tt*Tt+Vt*Vt+Pt*Pt;if(zt>=P*P||zt<1e-9)continue;let Ht=Math.sqrt(zt),st=Tt/Ht,gt=Vt/Ht,xt=Pt/Ht,bt=P-Ht,vt=E?A?.5:1:0,Ot=A?E?.5:1:0,Dt=(s[v]*(1-ft)+s[g]*ft-(s[I]*(1-ct)+s[C]*ct))*st+(s[v+1]*(1-ft)+s[g+1]*ft-(s[I+1]*(1-ct)+s[C+1]*ct))*gt+(s[v+2]*(1-ft)+s[g+2]*ft-(s[I+2]*(1-ct)+s[C+2]*ct))*xt,Xt=Dt<0?-.55*Dt:0,Yt=1-Math.min(1,14*t);if(vt)for(let Wt of[v,g])n[Wt]+=st*bt*vt,n[Wt+1]+=gt*bt*vt,n[Wt+2]+=xt*bt*vt,s[Wt]+=Xt*st*2*vt,s[Wt+1]+=Xt*gt*2*vt,s[Wt+2]+=Xt*xt*2*vt,A||(s[Wt]*=Yt,s[Wt+2]*=Yt);if(Ot)for(let Wt of[I,C])n[Wt]-=st*bt*Ot,n[Wt+1]-=gt*bt*Ot,n[Wt+2]-=xt*bt*Ot,s[Wt]-=Xt*st*2*Ot,s[Wt+1]-=Xt*gt*2*Ot,s[Wt+2]-=Xt*xt*2*Ot,E||(s[Wt]*=Yt,s[Wt+2]*=Yt);E&&(this.con[b]|=4,this.con[this.link[b]]|=4),A&&(this.con[y]|=4,this.con[this.link[y]]|=4)}let x=0;for(let p=0;p<c;p++){if(l[p]!==1)continue;let _=p*3,b=p*4,y=this.link[p];if(y>p){let g=y*3,I=n[g]-n[_],C=n[g+1]-n[_+1],P=n[g+2]-n[_+2],z=Math.sqrt(I*I+C*C+P*P)||1e-6,q=(z-this.linkLen[p])/z*.5;I*=q,C*=q,P*=q,n[_]+=I,n[_+1]+=C,n[_+2]+=P,n[g]-=I,n[g+1]-=C,n[g+2]-=P;let T=n[g]-n[_],N=n[g+1]-n[_+1],B=n[g+2]-n[_+2],D=Math.sqrt(T*T+N*N+B*B)||1e-6,Z=((s[g]-s[_])*T+(s[g+1]-s[_+1])*N+(s[g+2]-s[_+2])*B)/D*.5;s[_]+=Z*T/D,s[_+1]+=Z*N/D,s[_+2]+=Z*B/D,s[g]-=Z*T/D,s[g+1]-=Z*N/D,s[g+2]-=Z*B/D}n[_+1]<o[p]&&(n[_+1]=o[p]);let E=this.con[p],A=s[_]*s[_]+s[_+1]*s[_+1]+s[_+2]*s[_+2];if(this.cube[p]){let g=1-(E?3.5:.4)*t;r[_]*=g,r[_+1]*=g,r[_+2]*=g;let I=r[_],C=r[_+1],P=r[_+2],z=a[b],q=a[b+1],T=a[b+2],N=a[b+3],B=.5*t,D=z+B*(I*N+C*T-P*q),Z=q+B*(C*N+P*z-I*T),O=T+B*(P*N+I*q-C*z),W=N-B*(I*z+C*q+P*T),J=E&3&&!(E&4)&&A<8100,lt=this.flat[p]+((J?1:0)-this.flat[p])*Math.min(1,(J?9:20)*t);if(this.flat[p]=lt,J){let H=2*(D*Z+W*O),ht=1-2*(D*D+O*O),_t=2*(Z*O-W*D),ft=Math.abs(H),ct=Math.abs(ht),Tt=Math.abs(_t),Vt=0,Pt=0,zt=0;ft>=ct&&ft>=Tt?Vt=H<0?-1:1:ct>=Tt?Pt=ht<0?-1:1:zt=_t<0?-1:1;let Ht=Pt*_t-zt*ht,st=zt*H-Vt*_t,gt=Vt*ht-Pt*H,xt=Math.sqrt(Ht*Ht+st*st+gt*gt);if(xt>1e-5){let bt=Math.asin(Math.min(1,xt))*Math.min(1,12*t),vt=Math.sin(bt/2)/xt,Ot=Math.cos(bt/2),Dt=Ht*vt,Xt=st*vt,Yt=gt*vt,Wt=W*Dt+D*Ot+Z*Yt-O*Xt,G=W*Xt-D*Yt+Z*Ot+O*Dt,xe=W*Yt+D*Xt-Z*Dt+O*Ot,Zt=W*Ot-D*Dt-Z*Xt-O*Yt;D=Wt,Z=G,O=xe,W=Zt}r[_]*=1-Math.min(1,10*t),r[_+1]*=1-Math.min(1,10*t),r[_+2]*=1-Math.min(1,10*t)}let it=Math.sqrt(D*D+Z*Z+O*O+W*W)||1;a[b]=D/it,a[b+1]=Z/it,a[b+2]=O/it,a[b+3]=W/it}E&&A<784?this.rest[p]+=t:this.rest[p]=0;let v=y>=0?this.rest[y]:1;this.rest[p]>.28&&v>.28&&(!this.cube[p]||!(E&3)||E&4||this.flat[p]>.97)?(l[p]=2,s[_]=s[_+1]=s[_+2]=0,r[_]=r[_+1]=r[_+2]=0,y>=0&&(l[y]=2,s[y*3]=s[y*3+1]=s[y*3+2]=0)):x++}this.moving=x}};var On=.6,_i=330,Zu=30,bn=8,Nx=24;function Ju(i){let t=[];for(let e=0;e<i-1;e++){let n=e*bn,s=n+bn;t.push(n,n+1,s,n+1,s+1,s,n+2,s+2,n+3,n+3,s+2,s+3,n+4,s+4,n+5,n+5,s+4,s+5,n+6,n+7,s+6,n+7,s+7,s+6)}return t}var Ux=i=>i<0?0:i>1?1:i,wn=(i,t,e)=>{let n=Ux((e-i)/(t-i));return n*n*(3-2*n)},Sn=(i,t)=>1-wn(0,t*1.25,Math.abs(i));function Fx(i,t,e){if(i==="leaf"){let r=Math.max(Math.hypot(t-12.6,e),Math.hypot(t+12.6,e))-18.1;return Math.max(Sn(r,.85),Sn(t,.7)*(1-wn(8.5,11,Math.abs(e))))}if(i==="flower"){let n=Math.hypot(t,e),s=Math.atan2(e,t),r=4.2+5.3*Math.abs(Math.cos(3*s));return Math.max(Sn(n-r,.85),1-wn(1.4,2.4,n))}if(i==="moon"){let n=Math.hypot(t,e)-8.5,s=Math.hypot(t-3.6,e+1.2)-7.2;return(1-wn(-.5,.5,n))*wn(-.5,.5,s)}if(i==="waves"){let n=0;for(let s=-1;s<=1;s++)n=Math.max(n,Sn(e-s*6.5-1.6*Math.sin(t*.42),.85));return n*(1-wn(9.5,12,Math.abs(t)))}if(i==="swirl"){let n=Math.hypot(t,e),s=n/3.4-Math.atan2(e,t)/(2*Math.PI);return Sn((s-Math.floor(s)-.5)*3.4,.85)*(1-wn(9.5,11,n))*wn(.6,1.6,n)}if(i==="sun"){let n=Math.hypot(t,e),s=Math.atan2(e,t),r=Math.PI/4,a=(s-Math.round(s/r)*r)*n;return Math.max(Sn(n-4.6,.85),Sn(a,.75)*wn(6.4,7.2,n)*(1-wn(10.2,11,n)))}if(i==="star"){let n=Math.hypot(t,e),s=Math.atan2(t,-e);return Sn(n-(10.4-6*Math.pow(Math.abs(Math.sin(2.5*s)),.8)),.85)}if(i==="gem"){let n=(Math.abs(t)/7.2+Math.abs(e)/11-1)*6,s=(Math.abs(t)/3.2+Math.abs(e)/5-1)*2.7;return Math.max(Sn(n,.85),Sn(s,.75))}return 0}var Xo=class{constructor(t,e,n){let s=t.bar,r=t.soap;this.I=t,this.B=s,this.C=t.curl,this.hx=s.w/2,this.hz=s.d/2,this.rmin=Math.min(this.hx,this.hz),this.yRim=this.rimY=s.belly+s.band,this.H=this.yRim+s.dome,this.floor=s.belly+2;let a=s.cell;this.nx=Math.round(s.w/a)+3,this.nz=Math.round(s.d/a)+3,this.ox=-(this.nx-1)/2*a,this.oz=-(this.nz-1)/2*a;let o=this.nx*this.nz;this.h=new Float32Array(o),this.h0=new Float32Array(o),this.inF=new Uint8Array(o),this.data=new Uint16Array(o*4);let l=new ps(this.data,this.nx,this.nz,an,rn);l.minFilter=l.magFilter=Ae,l.wrapS=l.wrapT=cn,l.generateMipmaps=!1,this.tex=l,this.sin=Math.sin(n),this.cos=Math.cos(n),this.group=new Se,this.group.scale.setScalar(.001);let c=u=>new F(u.r,u.g,u.b),h={uCut:{value:c(r.cut)},uCoat:{value:c(r.coat||r.cut)},uCoatP:{value:new ge(r.coat?1:0,r.coatD||.25,r.coatMetal||0,r.coatRough||.6)}};this.mat=Ic("bar",r,e,Object.assign({tH:{value:l},uCell:{value:new ge(1/this.nx,1/this.nz,a,0)},uFoot:{value:new ge(this.hx,this.hz,s.n,this.rmin)}},h)),this.mesh=new ee(this._barGeo(),this.mat),this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.ribMat=Ic("ribbon",r,e,h);let f=new Re;this.rPos=new Float32Array(_i*bn*3),this.rNor=new Float32Array(_i*bn*3),this.rUv=new Float32Array(_i*bn*2),this.rSide=new Float32Array(_i*bn*2),this.rDep=new Float32Array(_i*bn*2);for(let[u,m,M]of[["position",this.rPos,3],["normal",this.rNor,3],["uv",this.rUv,2],["aSide",this.rSide,2],["aDep",this.rDep,2]]){let x=new Fe(m,M);x.setUsage(ic),f.setAttribute(u,x)}f.setIndex(Ju(_i)),f.setDrawRange(0,0),this.ribbon=new ee(f,this.ribMat),this.ribbon.frustumCulled=!1,this.ribbon.visible=!1,this.group.add(this.ribbon),this.samples=[],this.grow=0,this.air=0,this.sign=1,this.kn=0,this.kr=1,this.curls=[],this.bodies=new Wo(Zu*2+4,20),this.events=[];let d=Object.assign(Ps(),{tH:{value:l}});this.casters=[{mesh:this.mesh,caster:Is(Fn.block.pars,Fn.block.main,d)},{mesh:this.ribbon,caster:Is(Fn.plain.pars,Fn.plain.main,Ps())}],this.curlCaster=()=>Is(Fn.plain.pars,Fn.plain.main,Ps()),this.castersDirty=!1,this.world={hx:this.hx,hz:this.hz,rmin:this.rmin,rho:(u,m)=>this.rho(u,m),topAt:(u,m)=>this.topAt(u,m),blade:null},this.yb=this.H,this.cutting=!1,this.rate=0,this.settling=0,this.reset()}setEnv(t){this.env=t;for(let e of[this.mat,this.ribMat])e.envMap=t,e.needsUpdate=!0}rho(t,e){let n=this.B.n;return Math.pow(Math.pow(Math.abs(t)/this.hx,n)+Math.pow(Math.abs(e)/this.hz,n),1/n)}_h0(t,e){let n=this.B,s=this.rho(t,e);if(s>=1)return this.rimY;let r=this.yRim+n.dome*(1-Math.pow(s,n.p));if(n.emblem&&s<.8){let a=n.emblemS||1;r-=n.emblemD*Fx(n.emblem,t/a,e/a)}return n.frame&&(r-=n.emblemD*.8*Sn((s-n.frame)*this.rmin,.8)),r}_barGeo(){let t=this.nx,e=this.nz,n=this.B.cell,s=this.B,r=[],a=[],o=[],l=[],c=new Int32Array(t*e).fill(-1),h=new Uint8Array(t*e);for(let T=0;T<e;T++)for(let N=0;N<t;N++)h[T*t+N]=this.rho(this.ox+N*n,this.oz+T*n)<1?1:0;let f=T=>{if(c[T]>=0)return c[T];let N=this.ox+T%t*n,B=this.oz+Math.floor(T/t)*n;if(!h[T]){let D=this.rho(N,B);N/=D,B/=D}return c[T]=r.length/3,r.push(N,this.rimY,B),a.push(0,1,0),o.push(((N-this.ox)/n+.5)/t,((B-this.oz)/n+.5)/e,1),c[T]},d=new Map,u=(T,N,B)=>{if(!(h[T]||h[N]||h[B]))return;let D=f(T),Z=f(N),O=f(B);l.push(D,Z,O);for(let[W,J]of[[D,Z],[Z,O],[O,D]]){let lt=W<J?W*65536+J:J*65536+W;d.set(lt,(d.get(lt)||0)+1)}};for(let T=0;T<e-1;T++)for(let N=0;N<t-1;N++){let B=T*t+N,D=B+1,Z=B+t,O=Z+1;u(B,Z,D),u(D,Z,O)}let m=l.length,M=new Set;d.forEach((T,N)=>{T===1&&(M.add(Math.floor(N/65536)),M.add(N%65536))});let x=Array.from(M).map(T=>({v:T,x:r[T*3],z:r[T*3+2]}));for(let T of x)T.a=Math.atan2(T.z/this.hz,T.x/this.hx);x.sort((T,N)=>T.a-N.a),this._loop={n:x.length,edges:d,ids:x.map(T=>T.v)};let p=x.length,_=s.n,b=x.map(T=>{let N=Math.sign(T.x)*Math.pow(Math.abs(T.x)/this.hx,_-1)/this.hx,B=Math.sign(T.z)*Math.pow(Math.abs(T.z)/this.hz,_-1)/this.hz,D=Math.hypot(N,B)||1;return[N/D,B/D]}),y=[],E=r.length/3;y.push(E);for(let T=0;T<p;T++){let N=x[T];r.push(N.x,this.rimY,N.z),a.push(b[T][0],0,b[T][1]),o.push(o[N.v*3],o[N.v*3+1],1)}let A=6;for(let T=0;T<=A;T++){let N=T/A*Math.PI/2,B=1-s.inset*(1-Math.cos(N)),D=s.belly*(1-Math.sin(N)),Z=Math.cos(N),O=Math.sin(N);y.push(r.length/3);for(let W=0;W<p;W++){let J=x[W];r.push(J.x*B,D,J.z*B),a.push(b[W][0]*Z,-O,b[W][1]*Z),T===0?o.push(o[J.v*3],o[J.v*3+1],0):o.push(0,0,0)}}for(let T=0;T<y.length-1;T++)for(let N=0;N<p;N++){let B=y[T]+N,D=y[T]+(N+1)%p,Z=y[T+1]+N,O=y[T+1]+(N+1)%p;l.push(B,Z,D,D,Z,O)}E=r.length/3,r.push(0,0,0),a.push(0,-1,0),o.push(0,0,0);let v=y[y.length-1];for(let T=0;T<p;T++)l.push(E,v+T,v+(T+1)%p);let g=new Re;g.setAttribute("position",new le(r,3)),g.setAttribute("normal",new le(a,3)),g.setAttribute("aHk",new le(o,3)),g.setIndex(l);let I=g.attributes.position,C=g.index.array,P=new F,z=new F,q=new F;for(let T=m;T<C.length;T+=3){P.fromBufferAttribute(I,C[T]),z.fromBufferAttribute(I,C[T+1]),q.fromBufferAttribute(I,C[T+2]);let N=z.sub(P).cross(q.sub(P)),B=C[T]*3,D=C[T+1]*3,Z=C[T+2]*3;if(N.x*(a[B]+a[D]+a[Z])+N.y*(a[B+1]+a[D+1]+a[Z+1])+N.z*(a[B+2]+a[D+2]+a[Z+2])<0){let O=C[T+1];C[T+1]=C[T+2],C[T+2]=O}}return g}reset(){let t=this.nx,e=this.nz,n=this.B.cell,s=0;for(let r=0;r<e;r++)for(let a=0;a<t;a++){let o=r*t+a,l=this.ox+a*n,c=this.oz+r*n,h=this._h0(l,c);this.inF[o]=this.rho(l,c)<1?1:0,this.h[o]=this.h0[o]=h,this.inF[o]&&(s+=Math.max(0,h-this.floor));let f=li.toHalfFloat(h);this.data[o*4]=f,this.data[o*4+1]=0,this.data[o*4+2]=0,this.data[o*4+3]=f}this.vol0=this.vol=s,this.tex.needsUpdate=!0;for(let r of this.curls)this.group.remove(r.mesh),r.mesh.geometry.dispose();this.curls.length=0,this.castersDirty=!0,this.bodies.reset(),this.events.length=0,this.samples.length=0,this.grow=0,this.air=0,this.ribbon.visible=!1,this.cutting=!1,this.rate=0,this.strokes=0,this.freed=0,this.settling=0,this.yb=this.H,this.last=null}cellOf(t,e){let n=this.B.cell,s=Math.round((t-this.ox)/n),r=Math.round((e-this.oz)/n);return s=s<0?0:s>=this.nx?this.nx-1:s,r=r<0?0:r>=this.nz?this.nz-1:r,r*this.nx+s}topAt(t,e){return this.h[this.cellOf(t,e)]}inside(t,e,n){return this.rho(t,e)<=1+n/this.rmin}_ahead(t,e,n){let r=2*Math.max(this.hx,this.hz)+4,a=Math.min(n,r),o=-1;for(let l=-.4;l<=r;l+=.75){let c=t[0]+e[0]*l,h=t[1]+e[1]*l;for(let f=-a;f<=a;f+=.75){let d=c+e[1]*f,u=h-e[0]*f;if(Math.abs(d)>=this.hx||Math.abs(u)>=this.hz)continue;let m=this.cellOf(d,u);this.inF[m]&&this.h[m]>o&&(o=this.h[m])}}return o}touch(t,e,n){let s=this._ahead(t,e,n);return this.yb=s<0?this.topAt(t[0],t[1]):Math.max(this.floor,s-this.B.depth),this.kr=(.85+.35*Math.random())*(this.curlK||1),this.kn=0,this.yb}sweep(t,e,n,s,r){let a=this.B.cell,o=this.nx,l=this.nz,c=this.yb,h=this.I.soap.coat?this.I.soap.coatD||.25:.05,f=Math.hypot(e[0]-t[0],e[1]-t[1]),d=Math.max(.6,(e[0]-t[0])*n[0]+(e[1]-t[1])*n[1]+.3),u=Math.min(s,2*Math.max(this.hx,this.hz))+d+1,m=Math.max(0,Math.floor((e[0]-u-this.ox)/a)),M=Math.min(o-1,Math.ceil((e[0]+u-this.ox)/a)),x=Math.max(0,Math.floor((e[1]-u-this.oz)/a)),p=Math.min(l-1,Math.ceil((e[1]+u-this.oz)/a)),_=0,b=0,y=0,E=1e9,A=-1e9,v=1e9,g=0,I=li.toHalfFloat(n[0]),C=li.toHalfFloat(n[1]),P=li.toHalfFloat(c),z=!1;for(let T=x;T<=p;T++)for(let N=m;N<=M;N++){let B=this.ox+N*a-e[0],D=this.oz+T*a-e[1],Z=B*n[0]+D*n[1];if(Z>.25||Z<-d)continue;let O=B*n[1]-D*n[0];if(Math.abs(O)>s)continue;let W=T*o+N,J=this.h[W];if(J>c+.005){if(this.h[W]=c,z=!0,this.data[W*4]=P,this.data[W*4+1]=I,this.data[W*4+2]=C,!this.inF[W])continue;b+=J-c,_++,this.h0[W]-J<h&&y++;let lt=this.h0[W]-c;lt<v&&(v=lt),lt>g&&(g=lt),O<E&&(E=O),O>A&&(A=O)}}z&&(this.tex.needsUpdate=!0),this.vol-=b;let q=_>=3&&b/_>.04;if(this.cutting=q,this.rate=q?f/Math.max(r,1e-4):0,q){this.air=0,this.samples.length||(this.sign=Math.random()<.5?-1:1,this.strokes++),this.grow+=f*.86;let T=Math.max(1.2,A-E+a),N=(A+E)/2;for(;this.grow>=On&&this.samples.length<_i;){this.grow-=On,this.kn=Math.max(-1,Math.min(1,this.kn*.96+(Math.random()-.5)*.3));let B=this.samples,D=B.length,Z=D?B[D-1]:null,O=Math.max(.1,Math.min(this.B.depth,1.6*b/_)),W=Z?Z.w+(T-Z.w)*.5:0,J=Z?Z.off+(N-Z.off)*.5:N,lt=Z?Z.t+(O-Z.t)*.5:.1;if(D>=2){let it=B[D-2],H=B[D-1];H.w=(it.w+2*H.w+W)/4,H.off=(it.off+2*H.off+J)/4,H.t=(it.t+2*H.t+lt)/4}B.push({w:W,off:J,t:lt,skin:y/_,k:this.kr*(1+.22*this.kn),d0:Z?Z.d0+(v-Z.d0)*.5:v,d1:Z?Z.d1+(g-Z.d1)*.5:g})}this.samples.length>=_i&&this.release(e,n,[0,0])}else this.samples.length&&(this.air+=f,this.air>1.6&&this.release(e,n,[0,0]));return _}_shape(t,e){let n=this.samples,s=n.length,r=this.C,a=s*On,o=e[1],l=-e[0],c=r.pitch/Math.PI,h=this.sin,f=this.cos,d=-f,u=h,m=h,M=f,x=r.l0+.3*Math.sqrt(r.a0*r.a0+c*a),p=this.rPos,_=this.rNor,b=this.rUv,y=this.rSide,E=this.rDep,A=d*this.grow,v=u*this.grow,g=0,I=this.grow;for(let P=s-1;P>=0;P--){let z=n[P],q=Math.cos(g),T=Math.sin(g),N=d*q+m*T,B=u*q+M*T,D=d*T-m*q,Z=u*T-M*q,O=z.off+this.sign*r.drift*g,W=z.w/2,J=z.t/2,lt=A-D*(.1+J),it=v-Z*(.1+J);for(let H=0;H<bn;H++){let ht=H===1||H===3||H>=6,_t=H===2||H===3||H===5||H===7,ft=H>=4,ct=(P*bn+H)*3,Tt=(P*bn+H)*2,Vt=O+(ht?W:-W),Pt=_t?-1:1,zt=lt+D*J*Pt,Ht=it+Z*J*Pt;if(p[ct]=t[0]+e[0]*zt+o*Vt,p[ct+1]=t[1]+Ht,p[ct+2]=t[2]+e[1]*zt+l*Vt,ft){let st=ht?1:-1;_[ct]=o*st,_[ct+1]=0,_[ct+2]=l*st}else _[ct]=e[0]*D*Pt,_[ct+1]=Z*Pt,_[ct+2]=e[1]*D*Pt;b[Tt]=P*On,b[Tt+1]=ht?1:0,y[Tt]=z.skin,y[Tt+1]=ft?2:_t?1:0,E[Tt]=z.d0,E[Tt+1]=z.d1}g+=z.k/Math.sqrt(r.a0*r.a0+c*P*On)*wn(x,x+4,I)*On,A+=N*On,v+=B*On,I+=On}let C=this.ribbon.geometry;return C.attributes.position.needsUpdate=!0,C.attributes.normal.needsUpdate=!0,C.attributes.uv.needsUpdate=!0,C.attributes.aSide.needsUpdate=!0,C.attributes.aDep.needsUpdate=!0,C.setDrawRange(0,Math.max(0,(s-1)*Nx)),{Lx:o,Lz:l}}draw(t,e){if(this.samples.length<2){this.ribbon.visible=!1;return}this.last=this._shape(t,e),this.lastE=t.slice(),this.lastD=e.slice(),this.ribbon.visible=!0}release(t,e,n){let s=this.samples;if(s.length<3||!this.last){s.length=0,this.ribbon.visible=!1,this.grow=0;return}for(let it=0;it<2;it++)for(let H=1;H<s.length-1;H++)s[H].w=(s[H-1].w+2*s[H].w+s[H+1].w)/4,s[H].off=(s[H-1].off+2*s[H].off+s[H+1].off)/4,s[H].skin=(s[H-1].skin+2*s[H].skin+s[H+1].skin)/4;for(let it=0;it<6&&it<s.length;it++){let H=s[s.length-1-it];H.t*=.35+.65*it/6}let r=this._shape(this.lastE,this.lastD),a=s.length,o=a*bn,l=0,c=0,h=0,f=0;for(let it of s)l+=it.w;l/=a;for(let it=0;it<o;it++)c+=this.rPos[it*3],h+=this.rPos[it*3+1],f+=this.rPos[it*3+2];c/=o,h/=o,f/=o;let d=this.lastD,u=new Float32Array(o*3),m=new Float32Array(o*3),M=0,x=0,p=0;for(let it=0;it<o;it++){let H=this.rPos[it*3]-c,ht=this.rPos[it*3+1]-h,_t=this.rPos[it*3+2]-f,ft=H*d[0]+_t*d[1];u[it*3]=H*r.Lx+_t*r.Lz,u[it*3+1]=ht,u[it*3+2]=ft,M+=ft*ft,x+=ht*ht,p+=ft*ht;let ct=this.rNor[it*3],Tt=this.rNor[it*3+1],Vt=this.rNor[it*3+2];m[it*3]=ct*r.Lx+Vt*r.Lz,m[it*3+1]=Tt,m[it*3+2]=ct*d[0]+Vt*d[1]}M/=o,x/=o,p/=o;let _=M+x,b=Math.sqrt(Math.max(0,_*_/4-(M*x-p*p))),y=Math.sqrt(2*(_/2+b)),E=Math.sqrt(2*Math.max(0,_/2-b)),A=.5*Math.atan2(2*p,M-x),v=new Re;v.setAttribute("position",new Fe(u,3)),v.setAttribute("normal",new Fe(m,3)),v.setAttribute("uv",new Fe(this.rUv.slice(0,o*2),2)),v.setAttribute("aSide",new Fe(this.rSide.slice(0,o*2),2)),v.setAttribute("aDep",new Fe(this.rDep.slice(0,o*2),2)),v.setIndex(Ju(a));let g=new ee(v,this.ribMat);if(g.frustumCulled=!1,g.matrixAutoUpdate=!1,this.group.add(g),this.curls.length>=Zu){let it=this.curls.shift();this.group.remove(it.mesh),it.mesh.geometry.dispose(),this.bodies.free(it.a),this.bodies.free(it.b)}let I=Math.max(1,E),C=y>1.6*I,P=Math.max(.4,l/2-I*.55),z=this.C.toss||25,q=this.bodies,T=(Math.random()-.5)*1.1,N=z*(.7+.9*Math.random()),B=Math.cos(T),D=Math.sin(T),Z=n[0]*.5+(e[0]*B-e[1]*D)*N,O=20,W=n[1]*.5+(e[1]*B+e[0]*D)*N;if(this.C.flick&&C){let it=(Math.random()-.5)*.5,H=Math.cos(it),ht=Math.sin(it),_t=e[0]*H-e[1]*ht,ft=e[1]*H+e[0]*ht,ct=0;for(;ct<140&&this.rho(c+_t*ct,f+ft*ct)<1;)ct+=2;let Tt=ct+y*.9+4+Math.random()*10,Vt=Math.hypot(c+_t*Tt,f+ft*Tt);Vt>80&&(Tt*=80/Vt),O=240;let Pt=(O+Math.sqrt(O*O+2*9810*Math.max(0,h-I)))/9810;Z=_t*Tt/Pt,W=ft*Tt/Pt}let J=q.spawn(c-r.Lx*P,h,f-r.Lz*P,I,Z,O,W,!1,C?.45:.16),lt=q.spawn(c+r.Lx*P,h,f+r.Lz*P,I,Z,O,W,!1,C?.45:.16);J>=0&&lt>=0&&q.join(J,lt,2*P,!C),this.curls.push({mesh:g,a:J,b:lt,R:I,roll:0,spin:0,flat:C,ang:A,e1:y,e2:E,size:Math.max(y,l/2),lift:0,stacked:!1,caster:this.curlCaster()}),this.castersDirty=!0,this.events.push({type:"free",x:c,z:f,len:a*On}),this.freed++,s.length=0,this.grow=0,this.air=0,this.ribbon.visible=!1,this.last=null}lift(t,e,n){this.samples.length&&this.release(t,e,n),this.cutting=!1,this.rate=0}allCasters(){return this.casters.concat(this.curls.map(t=>({mesh:t.mesh,caster:t.caster})))}step(t,e){this.world.blade=e;let n=this.bodies,s=n.advance(t,this.world);for(let a of n.events)this.events.push({type:"land",x:n.p[a.i*3],z:n.p[a.i*3+2],speed:a.speed,on:a.on,curl:!0});n.events.length=0;let r=0;for(let a of this.curls){if(a.a<0||a.b<0)continue;let o=n.state[a.a]===1,l=!o||n.con[a.a]|n.con[a.b];if(a.flat){if(a.spin*=Math.exp(-10*t),a.roll+=a.spin*t,l){let p=a.ang-a.roll;p-=Math.PI*Math.round(p/Math.PI),Math.abs(p)>.004&&(a.roll+=p*Math.min(1,9*t),a.placed=!1,r++)}if(o)a.stacked=!1;else if(!a.stacked){let p=(n.p[a.a*3]+n.p[a.b*3])/2,_=(n.p[a.a*3+2]+n.p[a.b*3+2])/2,b=0;for(let y of this.curls){if(y===a||!y.flat||!y.stacked||y.a<0||y.b<0)continue;let E=(n.p[y.a*3]+n.p[y.b*3])/2,A=(n.p[y.a*3+2]+n.p[y.b*3+2])/2;Math.hypot(p-E,_-A)<.75*(a.size+y.size)&&(b=Math.max(b,y.lift+.8))}a.lift=b,a.stacked=!0,a.placed=!1,r++}continue}if(!o)continue;let c=a.a*3,h=a.b*3,f=n.p[h]-n.p[c],d=n.p[h+2]-n.p[c+2],u=Math.hypot(f,d)||1;f/=u,d/=u;let m=(n.v[c]+n.v[h])/2,M=(n.v[c+2]+n.v[h+2])/2,x=(m*-d+M*f)/a.R;a.spin+=(x-a.spin)*Math.min(1,(l?20:.5)*t),a.roll+=a.spin*t}return this.settling=r,s}upload(){let t=this.bodies,e=new me,n=!1;for(let s of this.curls){if(s.a<0||s.b<0||s.placed&&t.state[s.a]===2)continue;let r=s.a*3,a=s.b*3,o=new F(t.p[a]-t.p[r],t.p[a+1]-t.p[r+1],t.p[a+2]-t.p[r+2]);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize();let l=new F().crossVectors(o,new F(0,1,0));l.lengthSq()<1e-6&&l.set(0,0,1),l.normalize();let c=new F().crossVectors(l,o),h=Math.cos(s.roll),f=Math.sin(s.roll),d=c.clone().multiplyScalar(h).addScaledVector(l,f),u=l.clone().multiplyScalar(h).addScaledVector(c,-f);e.makeBasis(o,d,u),e.setPosition((t.p[r]+t.p[a])/2,(t.p[r+1]+t.p[a+1])/2+(s.lift||0),(t.p[r+2]+t.p[a+2])/2),s.mesh.matrix.copy(e),s.mesh.matrixWorldNeedsUpdate=!0,s.placed=!0,n=!0}return n}moving(){return this.bodies.moving>0||this.settling>0}left(){return this.vol0>0?Math.max(0,this.vol/this.vol0):0}done(){return this.left()<.6}stats(){let t=this.bodies,e=0,n=0,s=0,r=0,a=1e9,o=0,l=0,c=0,h=0;for(let u=0;u<t.n;u++){if(!t.state[u])continue;t.state[u]===2&&e++;let m=t.p[u*3],M=t.p[u*3+1],x=t.p[u*3+2];m===m&&M===M&&x===x||n++,M<t.r[u]-.3&&s++,r=Math.max(r,Math.hypot(m,x))}let f={};for(let u=0;u<this.h.length;u++){if(!this.inF[u])continue;this.h[u]<a&&(a=this.h[u]);let m=this.h0[u]-this.h[u];if(m>.05){o++;let M=Math.round(this.h[u]*1e3);f[M]||(f[M]=1,c++)}m>l&&(l=m)}for(let u of this.curls)if(u.flat&&u.a>=0&&t.state[u.a]===2){let m=u.ang-u.roll;m-=Math.PI*Math.round(m/Math.PI),h=Math.max(h,Math.abs(m))}let d=0;for(let u of this.curls)u.a>=0&&u.b>=0&&this.rho((t.p[u.a*3]+t.p[u.b*3])/2,(t.p[u.a*3+2]+t.p[u.b*3+2])/2)<1&&d++;return{onBar:d,floor:this.floor,depth:this.B.depth,curls:this.curls.length,flats:this.curls.filter(u=>u.flat).length,freed:this.freed,strokes:this.strokes,samples:this.samples.length,asleep:e,moving:t.moving,bad:n,low:s,maxR:r,minH:a,cutCells:o,maxCut:l,levels:c,tilt:h,yb:this.yb,left:this.left(),loop:this._loop.n}}};var Ur=["black","steel","wide","peeler","moon","beam","feather","ice"];var $e=8;function jn(i,t,e,n){let s=new Di;i.forEach((l,c)=>c?s.lineTo(l[0],l[1]):s.moveTo(l[0],l[1])),s.closePath();for(let l of t||[]){let c=new Li;c.absarc(l[0],l[1],l[2],0,Math.PI*2,!0),s.holes.push(c)}let r=new vs(s,{depth:e,bevelEnabled:!1,curveSegments:12});r.rotateX(-Math.PI/2),r.translate(0,-e,0);let a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,(a.getX(l)-n[0])/(n[1]-n[0]),-a.getZ(l)/n[2]);return r}function Gi(i,t,e,n,s,r,a){let o=new Di,l=t-i-2*a,c=n-e-2*a;o.moveTo(i+a,e),o.lineTo(i+a+l,e),o.absarc(i+a+l,e+a,a,-Math.PI/2,0,!1),o.lineTo(t,e+a+c),o.absarc(i+a+l,e+a+c,a,0,Math.PI/2,!1),o.lineTo(i+a,n),o.absarc(i+a,e+a+c,a,Math.PI/2,Math.PI,!1),o.lineTo(i,e+a),o.absarc(i+a,e+a,a,Math.PI,Math.PI*1.5,!1);let h=Math.min(a,(r-s)*.3),f=new vs(o,{depth:r-s-2*h,bevelEnabled:!0,bevelThickness:h,bevelSize:h*.8,bevelSegments:3,curveSegments:6});return f.rotateX(-Math.PI/2),f.translate(0,s+h,0),f}function Ox(i){let t=Math.round(i.w*$e),e=Math.round(i.h*$e),n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d");s.fillStyle=i.body,s.fillRect(0,0,t,e);for(let d=0;d<e*1.6;d++)s.fillStyle="rgba("+(Math.random()<.5?"255,255,255":"0,0,0")+","+i.grind*(.4+Math.random())+")",s.fillRect(0,Math.random()*e,t,1);s.lineWidth=1;for(let d=0;d<14;d++){let u=Math.random()*t,m=Math.random()*e*.8;s.strokeStyle="rgba(255,255,255,"+(.04+Math.random()*.06)+")",s.beginPath(),s.moveTo(u,m),s.lineTo(u+(Math.random()-.5)*160,m+(Math.random()-.5)*30),s.stroke()}if(i.marks&&i.marks(s,t,e),i.pitch){let d=i.rake*$e;for(let u=-d;u<t+d;u+=i.pitch*$e)s.lineWidth=1.5,s.strokeStyle=i.score||"rgba(0,0,0,0.6)",s.beginPath(),s.moveTo(u,e),s.lineTo(u+d,0),s.stroke(),s.lineWidth=1,s.strokeStyle="rgba(255,255,255,0.22)",s.beginPath(),s.moveTo(u+2,e),s.lineTo(u+d+2,0),s.stroke()}let r=i.bevel*$e,a=s.createLinearGradient(0,e,0,e-r);a.addColorStop(0,i.bevelC[0]),a.addColorStop(.12,i.bevelC[0]),a.addColorStop(.16,i.bevelC[1]),a.addColorStop(1,i.bevelC[2]||i.bevelC[1]),s.fillStyle=a,s.fillRect(0,e-r,t,r);for(let d=0;d<t;d+=2)s.fillStyle="rgba("+(Math.random()<.5?"255,255,255":"0,0,0")+","+(.03+Math.random()*.05)+")",s.fillRect(d,e-r,1+Math.random()*2,r);s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(0,e-r-1,t,1.5);let o=new Ii(n);o.colorSpace=Te,o.anisotropy=8;let l=document.createElement("canvas");l.width=t>>1,l.height=e>>1;let c=l.getContext("2d"),h=d=>Math.round(Math.max(0,Math.min(1,d))*255);c.fillStyle="rgb(0,"+h(i.rough)+","+h(i.metal)+")",c.fillRect(0,0,l.width,l.height);for(let d=0;d<l.height*2;d++)c.fillStyle="rgba(0,"+(Math.random()<.5?255:0)+","+h(i.metal)+",0.08)",c.fillRect(0,Math.random()*l.height,l.width,1);c.fillStyle="rgb(0,"+h(i.bevelRough||.3)+","+h(i.bevelMetal===void 0?.5:i.bevelMetal)+")",c.fillRect(0,l.height-r/2,l.width,r/2);let f=new Ii(l);return f.colorSpace=on,f.anisotropy=4,{map:o,orm:f}}function Tn(i){let t=new hi(Object.assign({color:16777215,transparent:!0},i));return t.onBeforeCompile=e=>{e.uniforms.agxLook=xi},t}function Ls(i,t){let e=Ox(i);return Tn(Object.assign({map:e.map,roughnessMap:e.orm,metalnessMap:e.orm,roughness:1,metalness:1},t||{}))}function Dc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ii(n);return s.colorSpace=Te,s.anisotropy=8,s}var Bx=(i,t,e)=>(n,s,r)=>{n.fillStyle="rgba(214,216,220,0.85)";let a=0;for(let o=i*$e;o<=t*$e;o+=e*$e,a++)n.fillRect(o,r*.16,1.6,(a%5?.09:.17)*r);n.fillRect(i*$e,r*.16,(t-i)*$e,1.4)},zx={black(){let i=new Se,t=19,e=-58,n=50,s=new ee(jn([[e,0],[n,0],[n,t],[e+10.5,t]],null,.6,[e,n,t]),Ls({w:n-e,h:t,body:"#16171a",grind:.03,bevel:2.6,bevelC:["#f4f6f8","#b9bec6","#70757d"],rake:10.5,pitch:11.5,score:"rgba(0,0,0,0.8)",rough:.46,metal:.4,bevelRough:.28,bevelMetal:.45})),r=new ee(Gi(n-8,n+22,-.8,t+1.6,-1.4,1,.5),Tn({color:9278105,metalness:.7,roughness:.42})),a=new ee(Gi(n+12,n+122,-2.6,t+3.6,-1.9,8.6,2.6),Tn({color:2303272,metalness:0,roughness:.62})),o=new ee(Gi(n+34,n+116,-3.1,t+4.1,.6,6.4,1.8),Tn({color:14263572,metalness:0,roughness:.55})),l=new ee(Gi(n+40,n+55,t*.5-4,t*.5+4,8.2,10.6,1),Tn({color:1513498,metalness:0,roughness:.5}));return i.add(s,r,a,o,l),{group:i,meshes:[s,r,a,o,l],hw:60,halfW:54,len:t,curlK:1}},steel(){let i=new Se,t=18,e=-60,n=60,s=new ee(jn([[e,0],[n,0],[n,t],[e+10,t]],[[n-6,t*.5,2.1]],.5,[e,n,t]),Ls({w:n-e,h:t,body:"#8a9098",grind:.05,bevel:2.2,bevelC:["#ffffff","#dfe3e8","#9aa0a8"],rake:10,pitch:10.5,score:"rgba(20,22,26,0.7)",rough:.36,metal:.62,bevelRough:.24,bevelMetal:.4}));return i.add(s),{group:i,meshes:[s],hw:60,halfW:60,len:t,curlK:1}},wide(){let i=new Se,t=19,e=31,n=16,s=[[-e,0],[e,0],[n,t],[7.5,t],[7.5,t-3.2],[4.5,t-3.2],[4.5,t],[-4.5,t],[-4.5,t-3.2],[-7.5,t-3.2],[-7.5,t],[-n,t]],r=new ee(jn(s,null,.65,[-e,e,t]),Ls({w:2*e,h:t,body:"#18191c",grind:.03,bevel:3,bevelC:["#f4f6f8","#aeb3bb","#666b73"],rake:0,pitch:0,rough:.46,metal:.4,bevelRough:.26,bevelMetal:.45,marks:Bx(17,45,2)}));return i.add(r),{group:i,meshes:[r],hw:e,halfW:e,len:t,curlK:1.1}},peeler(){let i=new Se,t=10,e=21,n=new ee(jn([[-e,0],[e,0],[e,t],[-e,t]],null,.6,[-e,e,t]),Ls({w:2*e,h:t,body:"#a3a9b0",grind:.05,bevel:1.8,bevelC:["#ffffff","#e3e7eb","#a9aeb5"],rake:0,pitch:0,rough:.3,metal:.65,bevelRough:.22,bevelMetal:.4,marks:(c,h,f)=>{c.fillStyle="#2a2c30",c.fillRect(h*.07,f*.34,h*.86,f*.16),c.fillStyle="rgba(255,255,255,0.5)",c.fillRect(h*.07,f*.5,h*.86,1.5)}})),s=Tn({color:1776671,metalness:0,roughness:.42}),r=[n],a=new Se;for(let c of[-1,1]){let h=new ee(Gi(c*(e+1.6)-1.8,c*(e+1.6)+1.8,-.8,t+2,-1.6,3.4,.9),s);a.add(h),r.push(h);let f=new xs([new F(c*(e+1.6),1.2,-t),new F(c*(e+1.2),2.4,-t-12),new F(c*9,5.5,-t-27),new F(c*2.5,8.5,-t-38),new F(0,10.5,-t-48)]),d=new ee(new ur(f,20,2.7,8,!1),s);a.add(d),r.push(d)}let o=new er(6.2,58,6,14);o.scale(1,1,.78),o.rotateX(-(Math.PI/2-.2)),o.translate(0,17,-t-72);let l=new ee(o,s);return a.add(l),r.push(l),i.add(n,a),{group:i,meshes:r,hw:e,halfW:e+3,len:t,curlK:1.5}},moon(){let i=new Se,t=34,e=21,n="#f0b62e",s=[[-t,0],[t,0]];for(let o=1;o<28;o++){let l=Math.PI*o/28;s.push([t*Math.cos(l),e*Math.sin(l)])}let r=(o,l,c)=>{let h="rgba(74,46,6,0.62)",f=(u,m,M)=>{o.beginPath();for(let x=0;x<8;x++){let p=x*Math.PI/4,_=x%2?M*.3:M;o.lineTo(u+_*Math.sin(p),m+_*Math.cos(p))}o.closePath(),o.fill()},d=o.createLinearGradient(0,c,l,0);[[0,"#9a6200"],[.28,"#f2b600"],[.44,"#ffe98a"],[.52,"#ffcc22"],[.78,"#b87a00"],[1,"#eeb000"]].forEach(u=>d.addColorStop(u[0],u[1])),o.fillStyle=d,o.fillRect(0,0,l,c),o.fillStyle=h,o.beginPath(),o.arc(l*.5,c*.42,c*.2,0,Math.PI*2),o.fill(),o.fillStyle="#ffd84a",o.beginPath(),o.arc(l*.5+c*.09,c*.38,c*.17,0,Math.PI*2),o.fill(),o.fillStyle=h;for(let[u,m,M]of[[.3,.52,.075],[.69,.5,.085],[.2,.74,.05],[.8,.72,.055],[.4,.74,.04],[.61,.76,.04]])f(l*u,c*m,c*M)},a=new ee(jn(s,null,.7,[-t,t,e]),Ls({w:2*t,h:e,body:n,grind:0,bevel:2.6,bevelC:["#fff7da","#f1d070","#b48522"],rake:0,pitch:0,rough:.2,metal:.9,bevelRough:.12,bevelMetal:.9,marks:r}));return i.add(a),{group:i,meshes:[a],hw:t,halfW:t,len:e,curlK:1.15}},beam(){let i=new Se,t=60,e=6.5,n=9,s=Dc(64,64,(f,d,u)=>{let m=f.createLinearGradient(0,0,0,u);m.addColorStop(0,"#0a9cff"),m.addColorStop(.3,"#bdf0ff"),m.addColorStop(.5,"#ffffff"),m.addColorStop(.7,"#bdf0ff"),m.addColorStop(1,"#0a9cff"),f.fillStyle=m,f.fillRect(0,0,d,u)}),r=Dc(256,64,(f,d,u)=>{f.fillStyle="#000",f.fillRect(0,0,d,u);for(let M=0;M<u;M++){let x=Math.exp(-Math.pow((M+.5-u/2)/(u*.2),2))*255;f.fillStyle="rgb("+Math.round(x*.25)+","+Math.round(x*.72)+","+Math.round(x)+")",f.fillRect(0,M,d,1)}let m=f.createLinearGradient(0,0,d,0);m.addColorStop(0,"#000"),m.addColorStop(.06,"rgba(0,0,0,0)"),m.addColorStop(.94,"rgba(0,0,0,0)"),m.addColorStop(1,"#000"),f.fillStyle=m,f.fillRect(0,0,d,u)}),a=new ee(jn([[-t,0],[t,0],[t,e],[-t,e]],null,.5,[-t,t,e]),Tn({color:0,emissive:16777215,emissiveMap:s,emissiveIntensity:2.4,roughness:1,metalness:0,envMapIntensity:0})),o=jn([[-t-n,0],[t+n,0],[t+n,e+2*n],[-t-n,e+2*n]],null,.05,[-t-n,t+n,e+2*n]);o.translate(0,.5,n);let l=new ee(o,Tn({color:0,emissive:16777215,emissiveMap:r,emissiveIntensity:.55,roughness:1,metalness:0,envMapIntensity:0,blending:_r,depthWrite:!1}));l.renderOrder=2;let c=new ee(Gi(t+1,t+40,-1.8,e+1.8,-2.8,3.2,1.3),Tn({color:3159099,metalness:.85,roughness:.38})),h=new ee(Gi(t-2,t+4,-2.6,e+2.6,-3.3,3.7,.9),Tn({color:11186360,metalness:.9,roughness:.3}));return i.add(a,c,h,l),{group:i,meshes:[a,c,h],extra:[l],hw:t,halfW:t,len:e,curlK:.9}},feather(){let i=new Se,t=46,e=17,n=6.6,s=-t-6,r=t+30,a=[[-t,0],[t,0],[t+4,n-1],[r,n-.6],[r,n+.6],[t+4,n+1]];for(let c=1;c<=22;c++){let h=c/22;a.push([t+4-h*(t+4-s),(n+1)*(1-h)+2.4*h+(e-n-.4)*Math.pow(Math.sin(Math.PI*h),.75)])}let o=Dc(Math.round((r-s)*$e),Math.round(e*$e),(c,h,f)=>{let d=M=>(M-s)*$e,u=M=>f-M*$e;c.fillStyle="#f6f3ec",c.fillRect(0,0,h,f);let m=c.createLinearGradient(0,0,d(-t+34),0);m.addColorStop(0,"rgba(52,60,78,0.85)"),m.addColorStop(.55,"rgba(96,104,120,0.3)"),m.addColorStop(1,"rgba(120,126,140,0)"),c.fillStyle=m,c.fillRect(0,0,h,f);for(let M=d(t+6);M>-80;M-=2.5){let x=Math.random()<.07;c.strokeStyle=x?"rgba(70,66,64,0.5)":"rgba(128,120,112,"+(.12+Math.random()*.14)+")",c.lineWidth=x?1.6:1,c.beginPath(),c.moveTo(M-46,u(0)),c.quadraticCurveTo(M-12,u(n*.55),M,u(n)),c.quadraticCurveTo(M-16,u(n+(e-n)*.55),M-64,u(e)),c.stroke()}c.fillStyle="#e4d9c2",c.beginPath(),c.moveTo(d(r),u(n-.7)),c.lineTo(d(s),u(n-.08)),c.lineTo(d(s),u(n+.08)),c.lineTo(d(r),u(n+.7)),c.closePath(),c.fill(),c.strokeStyle="rgba(90,76,52,0.45)",c.lineWidth=1,c.beginPath(),c.moveTo(d(r),u(n-.7)),c.lineTo(d(s),u(n-.08)),c.stroke()}),l=new ee(jn(a,null,.45,[s,r,e]),Tn({map:o,roughness:.82,metalness:0}));return i.add(l),{group:i,meshes:[l],hw:t,halfW:t,len:e,curlK:1.3}},ice(){let i=new Se,t=42,e=20,n=-t-7,s=t+9,r=[[-t,0],[t,0],[s,5],[t+3,13],[22,e-2],[5,e-5.5],[-16,e],[-33,e-6],[n,7]],a=(c,h,f)=>{let d=c.createLinearGradient(0,0,0,f*.7);d.addColorStop(0,"rgba(255,255,255,0.85)"),d.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=d,c.fillRect(0,0,h,f*.7),c.lineWidth=1.5;for(let u=0;u<9;u++){let m=Math.random()*h,M=Math.random()*f*.5;c.strokeStyle="rgba(255,255,255,"+(.35+Math.random()*.4)+")",c.beginPath(),c.moveTo(m,M);for(let x=0;x<4;x++)m+=(Math.random()-.5)*110,M+=Math.random()*f*.22,c.lineTo(m,M);c.stroke()}},o=Ls({w:s-n,h:e,body:"#a9dcf2",grind:.015,bevel:3.6,bevelC:["#ffffff","#e9f8ff","#c4eaf8"],rake:0,pitch:0,rough:.12,metal:0,bevelRough:.05,bevelMetal:0,marks:a});o.userData.op=.72;let l=new ee(jn(r,null,1.5,[n,s,e]),o);return i.add(l),{group:i,meshes:[l],hw:t,halfW:t+2,len:e,curlK:1}}};function Ku(i){let t=zx[i]();t.id=i,t.mats=[];for(let e of t.meshes.concat(t.extra||[]))t.mats.indexOf(e.material)<0&&t.mats.push(e.material);return t}var qo=(i,t)=>i+Math.random()*(t-i),Fr=(i,t)=>i*Math.pow(t/i,Math.random());function Ds(i,t,e,n,s){let r=2*Math.PI*Math.min(n,t*.45)/t,a=Math.cos(r),o=Math.sin(r)/(2*s),l,c,h,f=1+o,d=-2*a,u=1-o;e==="lp"?(l=(1-a)/2,c=1-a,h=l):e==="hp"?(l=(1+a)/2,c=-(1+a),h=l):(l=o,c=0,h=-o),l/=f,c/=f,h/=f,d/=f,u/=f;let m=0,M=0,x=0,p=0;for(let _=0;_<i.length;_++){let b=i[_],y=l*b+c*m+h*M-d*x-u*p;M=m,m=b,p=x,x=y,i[_]=y}return i}function Yo(i,t){let e=0;for(let n=0;n<i.length;n++){let s=i[n]<0?-i[n]:i[n];s>e&&(e=s)}if(e>0){let n=t/e;for(let s=0;s<i.length;s++)i[s]*=n}return i}var $u={paper:{f:[700,1500],q:1.3,ms:5,click:.18,level:.75},stone:{f:[2200,4600],q:3.2,ms:3,click:.55,level:1},wood:{f:[420,900],q:3.6,ms:9,click:.3,level:.95}};function ju(i,t){let e=t||{band:[2300,6200],body:850,desk:"paper"},n=d=>Math.max(8,Math.floor(d*i/1e3)),s=(d,u,m,M)=>{let x=new Float32Array(d);for(let p=0;p<u;p++){let _=p===0?0:Math.floor(qo(.3,m)*i/1e3),b=p===0?M:M*Fr(.12,.8),y=Math.max(2,Math.floor(qo(.12,.3)*i/1e3));for(let E=0;E<y&&_+E<d;E++)x[_+E]+=b*(Math.random()*2-1)*(1-E/y)}return x},r=(d,u,m,M,x)=>{let p=new Float32Array(d.length);for(let _=0;_<m;_++){let b=Ds(d.slice(),i,"bp",Fr(u[0],u[1]),qo(M,x)),y=qo(.6,1);for(let E=0;E<b.length;E++)p[E]+=b[E]*y}return p},a=(d,u)=>{let m=n(40),M=new Float32Array(m),x=n(u?1.6:.7);for(let E=0;E<x;E++)M[E]=(Math.random()*2-1)*(1-E/x);let p=Ds(M.slice(),i,"bp",Fr(d.f[0],d.f[1]),d.q),_=Ds(M.slice(),i,"bp",Fr(d.f[0],d.f[1])*1.7,d.q),b=Ds(M.slice(),i,"hp",3e3,.7),y=d.ms/1e3*i;for(let E=0;E<m;E++)p[E]=(p[E]+.5*_[E]+d.click*b[E])*Math.exp(-E/y);return Yo(p,.8*d.level)},o=()=>{let d=Math.floor(1.3*i),u=Math.floor(.12*i),m=d+u,M=new Float32Array(m),x=1,p=0;for(let I=0;I<m;I++)p+=9e-4*(Math.random()*2-1-p),x=.75+9*p,M[I]=(Math.random()*2-1)*(x<.3?.3:x);Ds(M,i,"hp",e.band[0]*1.1,.8),Ds(M,i,"lp",Math.min(12e3,e.band[1]*1.35),.7);let _=new Float32Array(m),b=e.soft||0,y=Math.floor(430*(1-.8*b)*m/i);for(let I=0;I<y;I++){let C=Math.floor(Math.random()*(m-16)),P=Fr(.05,1),z=3+Math.floor(Math.random()*6);for(let q=0;q<z;q++)_[C+q]+=P*(Math.random()*2-1)*(1-q/z)}let E=r(_,e.band,5,3.5,8),A=new Float32Array(d),v=0,g=0;for(let I=0;I<m;I++)v=Math.max(v,Math.abs(M[I])),g=Math.max(g,Math.abs(E[I]));for(let I=0;I<m;I++)M[I]=(.42+.3*b)*M[I]/(v||1)+(.8-.45*b)*E[I]/(g||1);for(let I=0;I<d;I++)A[I]=M[I];for(let I=0;I<u;I++){let C=I/u;A[I]=A[I]*Math.sqrt(C)+M[d+I]*Math.sqrt(1-C)}return Yo(A,.7)},l=()=>{let d=n(30),u=s(d,2,3,1),m=r(u,[e.band[0]*.6,e.band[0]*1.3],3,2,4);return Yo(m,.5)},c=()=>{let d=n(36),u=s(d,3,9,1),m=r(u,[e.band[0]*1.2,e.band[1]*1.3],3,4,8);return Yo(m,.45)},h=(d,u)=>{let m=[];for(let M=0;M<d;M++)m.push(u(M));return m},f=$u[e.desk]||$u.paper;return{scrape:[o()],bite:h(3,l),free:h(4,c),land:h(6,()=>a(f,!1)),landSoap:h(5,()=>a({f:[1100,2300],q:1.6,ms:4,click:.12,level:.55},!0))}}var oe=null,Us=null,Vi=48e3,Qn=null,Qu="",ed=null,Nc=0,Bn=null,Fs=0,td=0,Or=[],Ns=[];function Br(){if(oe){if(oe.state!=="running"&&oe.resume)try{oe.resume()}catch(e){}return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{oe=new i({latencyHint:"interactive"})}catch(e){try{oe=new i}catch(n){oe=null;return}}Vi=oe.sampleRate,Us=oe.createGain(),Us.gain.value=.9;let t=oe.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=8,t.ratio.value=4,t.attack.value=.0015,t.release.value=.08,Us.connect(t),t.connect(oe.destination);try{let e=Math.floor(.06*Vi),n=oe.createBuffer(2,e,Vi);for(let a=0;a<2;a++){let o=n.getChannelData(a),l=0;for(let c=Math.floor(.0012*Vi);c<e;c++)l+=.45*((Math.random()*2-1)*Math.exp(-c/(.011*Vi))-l),o[c]=l}let s=oe.createConvolver();s.buffer=n;let r=oe.createGain();r.gain.value=.14,Us.connect(s),s.connect(r),r.connect(t)}catch(e){}if(oe.state!=="running"&&oe.resume)try{oe.resume()}catch(e){}sd()}function nd(){return oe?oe.state:"none"}function id(){return Or.slice()}function sd(){!oe||Qn||Nc||(Nc=setTimeout(()=>{Nc=0,Qn||ad()},30))}function rd(i,t){ed=i,t!==Qu&&(Qn=null,Qu=t,od(),sd())}function ad(){let i=ju(Vi,ed),t={};for(let e in i)t[e]=i[e].map(n=>{let s=oe.createBuffer(1,n.length,Vi);return s.copyToChannel?s.copyToChannel(n,0):s.getChannelData(0).set(n),s});Qn=t}function kx(i){let t=0;for(let e=0;e<Ns.length;e++)Ns[e]>i&&(Ns[t++]=Ns[e]);return Ns.length=t,t}var Gx=(i,t)=>i+Math.random()*(t-i);function Zo(i,t,e,n,s){if(!oe)return!1;if(oe.state!=="running"){if(oe.resume)try{oe.resume()}catch(d){}return!1}Qn||ad();let r=Qn[i];if(!r)return!1;let a=oe.currentTime;if(kx(a)>=(i==="cut"?40:26))return!1;let o=oe.createBufferSource();o.buffer=r[Math.floor(Math.random()*r.length)];let l=(s||1)*Gx(.93,1.07);o.playbackRate.value=l;let c=oe.createGain();c.gain.value=Math.max(0,Math.min(1.2,t));let h=c;if(oe.createStereoPanner&&n){let d=oe.createStereoPanner();d.pan.value=Math.max(-1,Math.min(1,n)),c.connect(d),h=d}o.connect(c),h.connect(Us);let f=a+Math.max(0,e||0);return o.start(f),Ns.push(f+o.buffer.duration/l),Or.push(i),Or.length>600&&Or.splice(0,300),!0}function od(){if(Bn){try{Bn.src.stop()}catch(i){}try{Bn.g.disconnect()}catch(i){}Bn=null,Fs=0}}function Jo(i,t){if(!oe||oe.state!=="running"||!Qn||!Qn.scrape)return;let e=oe.currentTime;if(i<=.001){Bn&&(Fs>0?(Bn.g.gain.setTargetAtTime(0,e,.03),Fs=0,td=e):e-td>1.2&&od());return}if(!Bn){let n=oe.createBufferSource();n.buffer=Qn.scrape[0],n.loop=!0;let s=oe.createGain();s.gain.value=0,n.connect(s),s.connect(Us),n.start(e,Math.random()*n.buffer.duration),Bn={src:n,g:s}}Fs<=0&&Or.push("scrape"),Fs=i,Bn.g.gain.setTargetAtTime(Math.min(1,i),e,.03),Bn.src.playbackRate.setTargetAtTime(Math.max(.5,Math.min(1.6,t||1)),e,.06)}function ld(){return Fs}var zr=null,Ko=!1;function cd(i){let t=i&&i.miniToolEnv,e=t&&t.buildVersion;if(typeof e!="number"&&typeof e!="string"||!/^[1-9]\d{6,}$/.test(String(e)))return null;let n=Number(e);return Number.isSafeInteger(n)?n:null}function ud(){return window.xhs&&window.xhs.miniTool||null}function dd(){let i=window.xhs,t=cd(i&&i.launchOptions);if(t!==null)return zr=t,Ko=!0,Promise.resolve(t);let e=ud();return!e||typeof e.getLaunchOptions!="function"?(Ko=!0,Promise.resolve(null)):Promise.resolve().then(()=>e.getLaunchOptions()).then(n=>(zr=cd(n),Ko=!0,zr),()=>(Ko=!0,null))}function Vx(i){return zr!==null&&Math.floor(zr/1e3)>=i}var hd=0;function Uc(i){let t=performance.now();if(t-hd<30)return;hd=t;let e=ud();if(e&&Vx(9500)&&typeof e.vibrateShort=="function"){try{let s=e.vibrateShort({type:i==="heavy"?"heavy":i==="medium"?"medium":"light"});s&&s.catch&&s.catch(()=>{})}catch(s){}return}let n=i==="heavy"?26:i==="medium"?14:8;try{navigator.vibrate&&navigator.vibrate(n)}catch(s){}}var DM=4*Math.PI/180;var An=()=>window.performance?performance.now():Date.now(),En=new URLSearchParams(window.location.search),Fc=(()=>{let i=parseFloat(En.get("finger"));return i>=0&&i<=140?i:76})(),Hx=44,Wx=24,Oc=En.get("grab")==="1",Bc=En.get("tap")==="1",$o=13*Mn;function Xx(){try{return!!document.createElement("canvas").getContext("webgl2")}catch(i){return!1}}function fd(i,t){return new Promise((e,n)=>{new pr().load(i,s=>{s.wrapS=s.wrapT=os,s.colorSpace=t?Te:on,s.minFilter=_n,s.magFilter=Ae,s.anisotropy=4,e(s)},void 0,()=>n(new Error("cannot load "+i)))})}function jo(i){window.__toyFail=i;try{console.warn("soap: "+i)}catch(e){}let t=document.getElementById("hint");t&&(t.textContent="\u8FD9\u53F0\u8BBE\u5907\u6682\u65F6\u663E\u793A\u4E0D\u4E86\u5B83",t.className="hint")}Xx()?qx().catch(i=>jo("init: "+(i&&i.message))):jo("no WebGL2");async function qx(){let i=document.getElementById("stage"),t=document.getElementById("cv"),e=document.getElementById("hint"),n=document.getElementById("left"),s=document.getElementById("again"),r=document.querySelectorAll("#chips button"),a=document.querySelectorAll("#knives button"),o=document.getElementById("knives"),l=new Ho(t),c=l.renderer;l.shHalf.key=.13,l.shBlur.set(.8,1.15),c.debug.onShaderError=(L,V,Y,X)=>{console.error("shader error",L.getShaderInfoLog(Y),L.getShaderInfoLog(X)),jo("shader")};let h=Cc.indexOf(En.get("item"))>=0?En.get("item"):Cc[0],f=await fd("tex/noise.webp",!1),d={},u=async L=>(d[L]||(d[L]=await fd("tex/"+L+".webp",!0)),d[L]);function m(L){let V=L.parentNode;V&&V.scrollWidth>V.clientWidth&&(V.scrollLeft=L.offsetLeft-(V.clientWidth-L.offsetWidth)/2)}let M=new Se,x=new Se;x.rotation.x=$o,M.add(x),M.visible=!1;let p={},_=null,b=[],y=null,E=(()=>{try{return window.localStorage.getItem("shave.knife")}catch(L){return null}})(),A=Ur.indexOf(En.get("knife"))>=0?En.get("knife"):Ur.indexOf(E)>=0?E:Ur[0];function v(L,V){if(!(Ur.indexOf(L)<0)){if(ce(),!p[L]){let Y=Ku(L);Y.casters=Y.meshes.map(X=>({mesh:X,caster:Is(Fn.plain.pars,Fn.plain.main,Ps())})),p[L]=Y}_&&x.remove(_.group),_=p[L],A=L,x.add(_.group),b=_.casters;for(let Y of _.mats)Y.envMap!==y&&(Y.envMap=y,Y.needsUpdate=!0);g.t=0,M.visible=!1,P&&(g.hw=Math.min(P.I.bar.blade,_.hw),P.soap.curlK=_.curlK,ct());for(let Y=0;Y<a.length;Y++){let X=a[Y].getAttribute("data-knife")===L;a[Y].className=X?"on":"",X&&m(a[Y])}if(V)try{window.localStorage.setItem("shave.knife",L)}catch(Y){}J=!0,S()}}let g={held:!1,known:!1,P:[0,0],y:0,d:[0,1],target:[0,0],start:[0,0],vel:[0,0],t:0,back:0,hw:14,id:null,px:null,py:0},I={};function C(L){if(I[L])return I[L];let V=Rc[L],Y=new Xo(V,f,$o);return I[L]={id:L,I:V,soap:Y},I[L]}let P=null,z={az:0,w:0},q={x:38},T=Math.log(.6),N=Math.log(2.2),B={x:0,goal:0},D=L=>Math.max(T,Math.min(N,L)),Z=0,O=!1,W=!0,J=!0,lt=0,it=!1,H=!1,ht=!1,_t="",ft={cuts:0,lands:0,bites:0,frees:0,haptics:0,strokes:0,autos:0};function ct(){l.casters=(P.soap.allCasters?P.soap.allCasters():P.soap.casters).concat(b),P.soap.castersDirty&&(P.soap.castersDirty=!1)}async function Tt(L){H=!0;let V=C(L),Y=V.I,X=await u(Y.desk.tex);P&&P!==V&&l.holder.remove(P.soap.group),V.soap.reset(),V.soap.group.add(M),l.holder.add(V.soap.group),P=V,h=L,g.held=!1,g.known=!1,g.t=0,M.visible=!1,g.id=null,g.hw=Math.min(Y.bar.blade,_.hw),V.soap.curlK=_.curlK,l.frame=Object.assign({},Y.frame),q.x=Y.elev,z.az=Y.yaw,z.w=0,isFinite(parseFloat(En.get("elev")))&&(q.x=Math.max(14,Math.min(72,parseFloat(En.get("elev"))))),isFinite(parseFloat(En.get("az")))&&(z.az=parseFloat(En.get("az"))*Mn);let nt=l.buildEnv(Y);V.soap.setEnv(nt),y=nt;for(let dt of _.mats)dt.envMap=nt,dt.needsUpdate=!0;l.shTint&&l.shTint.value.set(0,0,0),l.makeGround(Y,X),Y.shadowTint&&l.shTint.value.set(Y.shadowTint[0],Y.shadowTint[1],Y.shadowTint[2]),c.toneMappingExposure=Y.exposure,xi.value.set(Y.agx[0],Y.agx[1]),document.body.style.backgroundColor=Y.bg.bottom,rd(Y.sound,L),ct();for(let dt=0;dt<r.length;dt++){let ut=r[dt].getAttribute("data-item")===L;r[dt].className=ut?"on":"",ut&&m(r[dt])}e.textContent=Bc?"\u8F7B\u70B9\u80A5\u7682\uFF0C\u5200\u81EA\u5DF1\u63A8\u4E00\u5200":Oc?"\u5728\u80A5\u7682\u65C1\u8FB9\u6309\u4F4F\uFF0C\u5F80\u524D\u63A8":Y.hint,e.className="hint",ht=!1,s.className="again",Pt(),l.updateCamera(),J=!0,Xt(),H=!1,S()}function Vt(){P&&(P.soap.reset(),g.held=!1,g.known=!1,g.id=null,s.className="again",ct(),Pt(),J=!0,S())}function Pt(){if(!P)return;let L="\u5269 "+Math.round(P.soap.left()*100)+"%";L!==_t&&(n.textContent=L,_t=L),P.soap.done()&&s.className.indexOf("on")<0&&(s.className="again on")}let zt=new gr,Ht=new yt,st=new me,gt=new Ci,xt=new F;function bt(L,V,Y){let X=t.getBoundingClientRect();if(Ht.set((L-X.left)/X.width*2-1,-((V-X.top)/X.height)*2+1),zt.setFromCamera(Ht,l.camera),P.soap.group.updateMatrixWorld(!0),st.copy(P.soap.group.matrixWorld).invert(),gt.copy(zt.ray).applyMatrix4(st),Math.abs(gt.direction.y)<1e-6)return null;let nt=(Y-gt.origin.y)/gt.direction.y;return nt<=0?null:(gt.at(nt,xt),[xt.x,xt.z])}function vt(L,V){return P.soap.topAt(L,V)}function Ot(L,V,Y){let X=xt.set(L,V,Y).applyMatrix4(P.soap.group.matrixWorld).project(l.camera),nt=t.getBoundingClientRect();return{x:nt.left+(X.x*.5+.5)*nt.width,y:nt.top+(-X.y*.5+.5)*nt.height}}let Dt=Fc;function Xt(){if(!P)return;pt();let L=P.soap,V=Ot(0,L.topAt(0,L.hz),L.hz),Y=o?o.getBoundingClientRect().top:window.innerHeight;Dt=Math.max(Math.min(Fc,Hx),Math.min(Fc,Y-Wx-V.y))}function Yt(L,V,Y){let X=P.soap,nt=bt(L,V,X.H),dt=22;return!nt||Y&&!X.inside(nt[0],nt[1],Y)?null:{p:[Math.max(-X.hx-dt,Math.min(X.hx+dt,nt[0])),Math.max(-X.hz-dt,Math.min(X.hz+dt,nt[1]))],y:X.H}}function Wt(L,V){let Y=P.soap,X=bt(L,V,Y.H);if(!X||Math.abs(X[1])>Y.hz+8||Math.abs(X[0])>Y.hx+70)return null;let nt=Ot((X[0]<0?-1:1)*Math.max(0,Y.hx-g.hw),Y.H,Math.max(-Y.hz,Math.min(Y.hz,X[1]))),dt=xe(nt.x,nt.y)||Yt(nt.x,nt.y,0);return dt?{hit:dt,ox:L-nt.x,oy:V-nt.y}:null}function G(L){let V=P.soap,Y=Ot(0,V.H,-V.hz).y<Ot(0,V.H,V.hz).y?-1:1,X=[L,-Y*(V.hz+6)];g.held=!0,g.known=!1,g.id="auto",g.t=0,g.px=null,g.P=X.slice(),g.start=X.slice(),g.target=X.slice(),g.y=V.H,g.vel=[0,0],g.auto={a:X,b:[L,Y*(V.hz+6)],t:0,ms:700},ft.autos++,R()}function xe(L,V){if(!P)return null;let Y=P.soap,X=bt(L,V,Y.H);if(!X)return null;if(Y.inside(X[0],X[1],2)){let nt=vt(X[0],X[1]),dt=bt(L,V,nt);if(dt&&Y.inside(dt[0],dt[1],2.5))return{p:dt,y:nt}}if(X=bt(L,V,Y.H*.5),X&&Y.inside(X[0],X[1],0)){let nt=vt(X[0],X[1]),dt=bt(L,V,nt);if(dt&&Y.inside(dt[0],dt[1],2.5))return{p:dt,y:nt}}return null}let Zt={P:[0,0,0],d:[0,1],sin:Math.sin($o),cos:Math.cos($o),hw:16,len:20,vel:[0,0]};function ce(){g.held&&(g.held=!1,g.id=null,P&&P.soap.lift(g.P,g.d,g.vel),R())}function Et(L){let V=P.soap;if(g.t+=((g.held&&g.known?1:0)-g.t)*Math.min(1,(g.held?22:14)*L),!g.held)return g.auto=null,g.vel[0]=g.vel[1]=0,null;if(g.auto){let ue=g.auto;ue.t=Math.min(1,ue.t+L*1e3/ue.ms);let Be=ue.t*ue.t*(3-2*ue.t);if(g.target=[ue.a[0]+(ue.b[0]-ue.a[0])*Be,ue.a[1]+(ue.b[1]-ue.a[1])*Be],ue.t>=1&&Math.hypot(g.P[0]-ue.b[0],g.P[1]-ue.b[1])<.5)return ce(),null}let Y=[g.P[0],g.P[1]],X=Math.min(1,45*L),nt=[Y[0]+(g.target[0]-Y[0])*X,Y[1]+(g.target[1]-Y[1])*X],dt=nt[0]-Y[0],ut=nt[1]-Y[1],Gt=Math.hypot(dt,ut);if(!g.known){let ue=nt[0]-g.start[0],Be=nt[1]-g.start[1],Hi=Math.hypot(ue,Be);if(g.P=nt,Hi<1.5)return null;g.d=[ue/Hi,Be/Hi],g.known=!0,g.back=0,g.y=V.touch(g.start,g.d,g.hw);let Ke=g.px===null?null:bt(g.px,g.py,g.y);if(Ke){Ke[0]=Math.max(-V.hx-22,Math.min(V.hx+22,Ke[0])),Ke[1]=Math.max(-V.hz-22,Math.min(V.hz+22,Ke[1]));let je=Ke[0]-g.target[0],zn=Ke[1]-g.target[1];g.start[0]+=je,g.start[1]+=zn,nt[0]+=je,nt[1]+=zn,g.target=Ke}return V.sweep(g.start,nt,g.d,g.hw,L),Zo("bite",.5,0,nt[0]/60)&&ft.bites++,Uc("light"),ft.haptics++,null}if(Gt>.02){let ue=dt/Gt,Be=ut/Gt;if(ue*g.d[0]+Be*g.d[1]<-.2)g.back+=Gt,g.back>3&&(V.lift(Y,g.d,[0,0]),g.d=[ue,Be],g.back=0,V.touch(nt,g.d,g.hw));else{g.back=Math.max(0,g.back-Gt);let Ke=Math.min(1,Gt/4),Wi=g.d[0]+(ue-g.d[0])*Ke,je=g.d[1]+(Be-g.d[1])*Ke,zn=Math.hypot(Wi,je)||1;g.d=[Wi/zn,je/zn]}}let ie=Math.min(1,25*L);return g.vel[0]+=(dt/L-g.vel[0])*ie,g.vel[1]+=(ut/L-g.vel[1])*ie,g.P=nt,dt*g.d[0]+ut*g.d[1]>0?V.sweep(Y,nt,g.d,g.hw,L):(V.cutting=!1,V.rate=0),g.y+=(V.yb-g.y)*Math.min(1,40*L),V.draw([nt[0],g.y,nt[1]],g.d),Zt.P[0]=nt[0],Zt.P[1]=g.y,Zt.P[2]=nt[1],Zt.d=g.d,Zt.vel=g.vel,Zt.hw=_.halfW,Zt.len=_.len,Zt}function ve(){if(!P)return;let L=P.soap,V=L.events;if(!V.length)return;let Y=0;for(let X of V){let nt=Math.max(-.7,Math.min(.7,X.x/70));X.type==="land"?(Y++,Y<=5&&Zo(X.on===1?"land":"landSoap",Math.min(.75,X.speed/950)*(X.curl?.3:1),Math.random()*.012,nt,X.curl?1.3:1)&&ft.lands++):X.type==="free"&&(Zo("free",.45,0,nt,1)&&ft.frees++,Uc("light"),ft.haptics++)}V.length=0}function kt(L){if(!P)return;let V=P.soap,Y=Et(L);V.step(L,Y),!St.active&&Math.abs(z.w)>1e-4&&(z.az+=z.w*L,z.w*=Math.exp(-5*L),Math.abs(z.w)<.02&&(z.w=0)),Math.abs(B.goal-B.x)>1e-4?B.x+=(B.goal-B.x)*Math.min(1,14*L):B.x=B.goal;let X=0,nt=1;g.held&&g.known&&V.cutting&&(X=.22+.6*Math.min(1,V.rate/240),nt=.82+.5*Math.min(1,V.rate/320),ht||(ht=!0,e.className="hint off")),Jo(X,nt),V.castersDirty&&ct()}function Jt(){return P?g.held||g.t>.004||P.soap.moving()||St.active||Math.abs(z.w)>1e-4||Math.abs(B.goal-B.x)>1e-4||ld()>0:!1}function R(){W=!0,O||(O=!0,lt=0,requestAnimationFrame(K))}function S(){W=!0,R()}function K(){if(document.hidden){O=!1;return}let L=An();if(!it){let V=lt?(L-lt)/1e3:.016666666666666666;lt=L,V>.05&&(V=.05),V>0&&(kt(V),W=!0,J=!0),ve(),Pt()}W&&at(),Jt()||it?requestAnimationFrame(K):(O=!1,lt=0,Jo(0,1))}function pt(){l.holder.rotation.set(0,z.az,0),l.elev=q.x,l.zoom=B.x===0?1:Math.exp(B.x),l.updateCamera();let L=g.t>.004&&g.known;if(M.visible=L,L){M.position.set(g.P[0],g.y+(1-g.t)*7,g.P[1]),M.rotation.set(0,Math.atan2(g.d[0],g.d[1]),0);let V=Math.min(1,g.t*1.15);for(let Y of _.mats)Y.opacity=Y.userData.op===void 0?V:V*Y.userData.op}l.holder.updateMatrixWorld(!0)}function at(){if(!P||!l.ground)return;pt(),P.soap.upload(),J&&(l.renderShadows(),J=!1);let L=l.ground.material.userData.u;L.uFocus.value=l.focusDist,L.uCoc.value=l.coc,c.render(l.scene,l.camera),Z++,W=!1}let mt={},St={active:!1},tt={on:!1,d0:1,z0:0},rt=()=>Object.keys(mt).filter(L=>mt[L].kind==="view");function wt(L,V,Y,X,nt){if(!P||H||mt[L])return;Br();let dt=null,ut=0,Gt=0;if(!g.held){if(dt=X?xe(V,Y-X):null,dt)ut=X;else if(dt=xe(V,Y),X){let ie=Yt(V,Y-X,dt?0:8);ie&&(dt=ie,ut=X)}if(!dt&&Oc&&nt){let ie=Wt(V,Y);ie&&(dt=ie.hit,Gt=ie.ox,ut=ie.oy)}}if(dt)mt[L]={kind:"cut",x:V,y:Y,ox:Gt,oy:ut,t0:An(),still:!0},g.held=!0,g.known=!1,g.id=L,g.t=0,g.P=dt.p.slice(),g.start=dt.p.slice(),g.target=dt.p.slice(),g.y=dt.y,g.vel=[0,0],g.px=V-Gt,g.py=Y-ut;else{mt[L]={kind:"view",x:V,y:Y,t:An()};let ie=rt();if(ie.length===2){let qe=mt[ie[0]],ue=mt[ie[1]];tt.on=!0,tt.d0=Math.max(20,Math.hypot(qe.x-ue.x,qe.y-ue.y)),tt.z0=B.goal,St.active=!1}else ie.length===1&&(St.active=!0,z.w=0)}R()}function U(L,V,Y){let X=mt[L];if(!(!X||!P)){if(X.kind==="cut"){let nt=P.soap;X.still&&Math.hypot(V-X.x,Y-X.y)>10&&(X.still=!1),V-=X.ox,Y-=X.oy,g.px=V,g.py=Y;let dt=bt(V,Y,g.y);dt&&(g.target=[Math.max(-nt.hx-22,Math.min(nt.hx+22,dt[0])),Math.max(-nt.hz-22,Math.min(nt.hz+22,dt[1]))])}else if(tt.on){X.x=V,X.y=Y;let nt=rt();if(nt.length>=2){let dt=mt[nt[0]],ut=mt[nt[1]];B.goal=D(tt.z0+Math.log(Math.max(20,Math.hypot(dt.x-ut.x,dt.y-ut.y))/tt.d0))}}else if(St.active){let nt=V-X.x,dt=Y-X.y,ut=An(),Gt=Math.max(1,ut-X.t)/1e3;z.az+=nt*.0085,z.w=z.w*.6+.4*(nt*.0085/Gt),q.x=Math.max(14,Math.min(72,q.x+dt*.22)),X.x=V,X.y=Y,X.t=ut}R()}}function ot(L){let V=mt[L];if(V){if(delete mt[L],V.kind==="cut"){let Y=Bc&&V.still&&!g.known&&An()-V.t0<320&&P&&!H?xe(V.x,V.y)||xe(V.x,V.y-V.oy):null;ce(),Y&&G(Y.p[0])}else{let Y=rt();tt.on&&Y.length<2&&(tt.on=!1),Y.length?tt.on||(St.active=!0,mt[Y[0]].t=An()):(St.active=!1,An()-V.t>90&&(z.w=0))}R()}}function et(){for(let L in mt)delete mt[L];St.active=!1,tt.on=!1,ce()}if(window.PointerEvent)i.addEventListener("pointerdown",L=>{if(!(L.pointerType==="mouse"&&L.button!==0)){try{i.setPointerCapture(L.pointerId)}catch(V){}wt("p"+L.pointerId,L.clientX,L.clientY,L.pointerType==="touch"?Dt:0,L.pointerType==="touch")}}),i.addEventListener("pointermove",L=>U("p"+L.pointerId,L.clientX,L.clientY)),i.addEventListener("pointerup",L=>ot("p"+L.pointerId)),i.addEventListener("pointercancel",L=>ot("p"+L.pointerId));else{i.addEventListener("touchstart",V=>{V.preventDefault();for(let Y of Array.from(V.changedTouches))wt("t"+Y.identifier,Y.clientX,Y.clientY,Dt,!0)},{passive:!1}),i.addEventListener("touchmove",V=>{V.preventDefault();for(let Y of Array.from(V.changedTouches))U("t"+Y.identifier,Y.clientX,Y.clientY)},{passive:!1});let L=V=>{for(let Y of Array.from(V.changedTouches))ot("t"+Y.identifier)};i.addEventListener("touchend",L),i.addEventListener("touchcancel",L),i.addEventListener("mousedown",V=>wt("m",V.clientX,V.clientY,0,!1)),window.addEventListener("mousemove",V=>U("m",V.clientX,V.clientY)),window.addEventListener("mouseup",()=>ot("m"))}i.addEventListener("wheel",L=>{L.preventDefault(),B.goal=D(B.goal-L.deltaY*(L.ctrlKey?.012:.0022)),R()},{passive:!1}),i.addEventListener("contextmenu",L=>L.preventDefault());for(let L=0;L<r.length;L++)r[L].addEventListener("click",function(){let V=this.getAttribute("data-item");H||!Rc[V]||(Br(),V===h?Vt():Tt(V).catch(Y=>jo("show: "+(Y&&Y.message))))});s.addEventListener("click",()=>{Br(),Vt()});for(let L=0;L<a.length;L++)a[L].addEventListener("click",function(){H||(Br(),v(this.getAttribute("data-knife"),!0))});function At(){l.setSize(i.clientWidth||window.innerWidth,i.clientHeight||window.innerHeight),Xt(),J=!0,S()}let Mt=0;window.addEventListener("resize",()=>{clearTimeout(Mt),Mt=setTimeout(At,80)}),document.addEventListener("visibilitychange",()=>{document.hidden?(et(),Jo(0,1)):(lt=0,S())}),window.addEventListener("blur",et),t.addEventListener("webglcontextlost",L=>{L.preventDefault()}),t.addEventListener("webglcontextrestored",()=>{J=!0,S()}),At(),v(A,!1),await Tt(h),at(),dd(),window.__toy={name:"shave",ready:()=>!!P&&!H,item:()=>h,knife:()=>A,setKnife:L=>v(L,!1),bladeHw:()=>g.hw,finger:()=>Dt,ways:()=>({grab:Oc,tap:Bc}),edgeAt:()=>(pt(),Ot(g.P[0],g.y,g.P[1])),looping:()=>O,frames:()=>Z,stats:()=>Object.assign({},ft,P?P.soap.stats():{}),left:()=>P?P.soap.left():1,againVisible:()=>s.className.indexOf("on")>=0,blade:()=>({held:g.held,known:g.known,t:g.t,P:g.P.slice(),y:g.y,d:g.d.slice()}),audioState:nd,audioLog:id,azimuth:()=>z.az/Mn,elevation:()=>q.x,zoom:()=>Math.exp(B.x),screenAt:(L,V)=>{if(!P)return null;pt();let Y=P.soap,X=L*Y.hx,nt=V*Y.hz,dt=new F(X,Y.topAt(X,nt),nt).applyMatrix4(Y.group.matrixWorld).project(l.camera),ut=t.getBoundingClientRect();return{x:ut.left+(dt.x*.5+.5)*ut.width,y:ut.top+(-dt.y*.5+.5)*ut.height}},pause:L=>{it=!!L,lt=0,R()},stepMs:L=>{let V=Math.max(1,Math.round(L/8.333333333333334));for(let Y=0;Y<V;Y++)kt(1/120);ve(),Pt(),W=!0,J=!0,at()},stroke:(L,V,Y,X,nt,dt)=>{let ut=P.soap,Gt=[L*ut.hx,V*ut.hz],ie=[Y*ut.hx,X*ut.hz];g.held=!0,g.known=!1,g.id="script",g.t=0,g.px=null,g.P=Gt.slice(),g.start=Gt.slice(),g.target=Gt.slice(),g.y=ut.topAt(Gt[0],Gt[1]),g.vel=[0,0];let qe=Math.max(2,Math.round(nt/(1e3/120)));for(let ue=1;ue<=qe;ue++){let Be=ue/qe;g.target=[Gt[0]+(ie[0]-Gt[0])*Be,Gt[1]+(ie[1]-Gt[1])*Be],kt(1/120)}dt||ce(),ve(),Pt(),W=!0,J=!0,at()},hideUi:()=>{document.body.className+=" shot"},bench:(L,V)=>{let Y=c.getContext(),X=new Uint8Array(4);at(),Y.readPixels(0,0,1,1,Y.RGBA,Y.UNSIGNED_BYTE,X);let nt=An();for(let dt=0;dt<L;dt++)J=!!V,W=!0,at(),Y.readPixels(0,0,1,1,Y.RGBA,Y.UNSIGNED_BYTE,X);return(An()-nt)/L},simBench:L=>{let V=An();for(let Y=0;Y<L;Y++)P.soap.step(1/60,null);return(An()-V)/L},info:L=>{c.info.autoReset=!1,c.info.reset(),J=!!L,W=!0,at();let V={calls:c.info.render.calls,triangles:c.info.render.triangles};return c.info.autoReset=!0,V},shadowDump:()=>{J=!0,at();let L=new Uint8Array(512*256*4);c.readRenderTargetPixels(l.shA,0,0,512,256,L);let V=0,Y=0,X=0,nt=0;for(let dt=0;dt<256;dt++)for(let ut=0;ut<512;ut++){let Gt=L[(dt*512+ut)*4];ut<256?(V=Math.max(V,Gt),Gt>20&&X++):(Y=Math.max(Y,Gt),Gt>20&&nt++)}return{contactMax:V,contactPx:X,keyMax:Y,keyPx:nt,casters:l.casters.length}},pixelSig:()=>{at();let L=c.getContext(),V=c.domElement.width,Y=c.domElement.height,X=new Uint8Array(4),nt=[];for(let dt=0;dt<48;dt++)for(let ut=0;ut<48;ut++)L.readPixels(Math.floor((ut+.5)*V/48),Math.floor((dt+.5)*Y/48),1,1,L.RGBA,L.UNSIGNED_BYTE,X),nt.push(X[0]+X[1]+X[2]);return nt}}}})();
