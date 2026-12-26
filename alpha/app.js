var id=0,Vc=1,sd=2;var sa=1,rd=2,lr=3,Ji=0,bn=1,si=2,vs=0,cr=1,ra=2,Hc=3,Wc=4,ad=5;var ys=100,od=101,ld=102,cd=103,hd=104,ud=200,dd=201,fd=202,pd=203,Xc=204,qc=205,md=206,gd=207,_d=208,xd=209,vd=210,yd=211,Md=212,Sd=213,bd=214,ho=0,qs=1,uo=2,Ys=3,fo=4,po=5,mo=6,go=7,Yc=0,wd=1,Td=2,ri=0,Zc=1,Jc=2,$c=3,Kc=4,jc=5,Qc=6,aa=7;var eh=300,Ms=301,hr=302,qo=303,Yo=304,Vi=1e3,ei=1001,_o=1002,en=1003,Ad=1004;var oa=1005;var Lt=1006,Zo=1007;var Dn=1008;var An=1009,th=1010,nh=1011,ur=1012,Jo=1013,Zn=1014,Nn=1015,Jn=1016,$o=1017,Ko=1018,Ss=1020,ih=35902,sh=35899,rh=1021,ah=1022,$n=1023,yi=1026,Ti=1027,la=1028,jo=1029,$i=1030,Qo=1031;var el=1033,ca=33776,ha=33777,ua=33778,da=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,fa=37490,hl=37491,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,vl=37816,yl=37817,Ml=37818,Sl=37819,bl=37820,wl=37821,Tl=36492,Al=36494,El=36495,Cl=36283,Rl=36284,pa=36285,Pl=36286;var Ir=2300,xo=2301,oo=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402;var Ed=3200;var Il=0,Cd=1,Ai="",bt="srgb",Lr="srgb-linear",Dr="linear",gt="srgb";var lo=7680;var Rd=519,Pd=512,Id=513,Ld=514,oh=515,Dd=516,Nd=517,lh=518,ch=519,Ud=35044;var hh="300 es",On=2e3,Zs=2001;function Gp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fd(){let n=Js("canvas");return n.style.display="block",n}var Su={},$s=null;function uh(...n){let e="THREE."+n.shift();$s?$s("log",e,...n):console.log(e,...n)}function Od(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Od(n);let e="THREE."+n.shift();if($s)$s("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=Od(n);let e="THREE."+n.shift();if($s)$s("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fs(...n){let e=n.join(" ");e in Su||(Su[e]=!0,Ge(...n))}function Bd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var kd={[ho]:ho,[uo]:mo,[fo]:fo,[Ys]:po,[qs]:qs,[mo]:uo,[go]:go,[po]:Ys},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Er=Math.PI/180,Ks=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function dh(n,e){return(n%e+e)%e}function Hp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Wp(n,e,t){return n!==e?(t-n)/(e-n):0}function Cr(n,e,t){return(1-t)*n+t*e}function Xp(n,e,t,i){return Cr(n,e,1-Math.exp(-t*i))}function qp(n,e=1){return e-Math.abs(dh(n,e*2)-e)}function Yp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function $p(n,e){return n+Math.random()*(e-n)}function Kp(n){return n*(.5-Math.random())}function jp(n){n!==void 0&&(bu=n);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qp(n){return n*Er}function em(n){return n*Ks}function tm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function im(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ph(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(n,e){if(e.constructor===Float32Array)return n;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gd(n,e){if(e.constructor===Float32Array)return n;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ei={DEG2RAD:Er,RAD2DEG:Ks,generateUUID:bs,clamp:et,euclideanModulo:dh,mapLinear:Hp,inverseLerp:Wp,lerp:Cr,damp:Xp,pingpong:qp,smoothstep:Yp,smootherstep:Zp,randInt:Jp,randFloat:$p,randFloatSpread:Kp,seededRandom:jp,degToRad:Qp,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:fh,setQuaternionFromProperEuler:im,normalize:Gd,denormalize:zd},yh=class yh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yh.prototype.isVector2=!0;var ue=yh,ni=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*y;p<0&&(u=-u,d=-d,m=-m,y=-y,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+y*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-o*d,e[t+2]=c*m+h*d+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mh=class Mh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;var k=Mh,oc=new k,wu=new ni,Sh=class Sh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],y=s[0],p=s[3],g=s[6],v=s[1],S=s[4],_=s[7],b=s[2],w=s[5],x=s[8];return r[0]=a*y+o*v+l*b,r[3]=a*p+o*S+l*w,r[6]=a*g+o*_+l*x,r[1]=c*y+h*v+f*b,r[4]=c*p+h*S+f*w,r[7]=c*g+h*_+f*x,r[2]=u*y+d*v+m*b,r[5]=u*p+d*S+m*w,r[8]=u*g+d*_+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var Ye=Sh,lc=new Ye,Tu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),n}var ot=sm();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=Js("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rm=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var am=0,hc=new k,Xt=class n extends ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ei,s=ei,r=Lt,a=Dn,o=$n,l=An,c=n.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=bs(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=eh;Xt.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(d+1)/2,b=(g+1)/2,w=(h+u)/4,x=(f+y)/4,A=(m+p)/4;return S>_&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=x/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=x/r,s=A/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var Et=bh,yo=class extends ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends yo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Nr=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xo=class Xo{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,y,p)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u+y*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u-y*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,lm)}lookAt(e,t,i){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Fi.crossVectors(i,Cn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Fi.crossVectors(i,Cn)),Fi.normalize(),Oa.crossVectors(Cn,Fi),s[0]=Fi.x,s[4]=Oa.x,s[8]=Cn.x,s[1]=Fi.y,s[5]=Oa.y,s[9]=Cn.y,s[2]=Fi.z,s[6]=Oa.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],y=i[6],p=i[10],g=i[14],v=i[3],S=i[7],_=i[11],b=i[15],w=s[0],x=s[4],A=s[8],F=s[12],C=s[1],I=s[5],D=s[9],B=s[13],P=s[2],G=s[6],H=s[10],V=s[14],Q=s[3],E=s[7],U=s[11],L=s[15];return r[0]=a*w+o*C+l*P+c*Q,r[4]=a*x+o*I+l*G+c*E,r[8]=a*A+o*D+l*H+c*U,r[12]=a*F+o*B+l*V+c*L,r[1]=h*w+f*C+u*P+d*Q,r[5]=h*x+f*I+u*G+d*E,r[9]=h*A+f*D+u*H+d*U,r[13]=h*F+f*B+u*V+d*L,r[2]=m*w+y*C+p*P+g*Q,r[6]=m*x+y*I+p*G+g*E,r[10]=m*A+y*D+p*H+g*U,r[14]=m*F+y*B+p*V+g*L,r[3]=v*w+S*C+_*P+b*Q,r[7]=v*x+S*I+_*G+b*E,r[11]=v*A+S*D+_*H+b*U,r[15]=v*F+S*B+_*V+b*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],p=e[11],g=e[15],v=l*d-c*u,S=o*d-c*f,_=o*u-l*f,b=a*d-c*h,w=a*u-l*h,x=a*f-o*h;return t*(y*v-p*S+g*_)-i*(m*v-p*b+g*w)+s*(m*S-y*b+g*x)-r*(m*_-y*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],p=e[14],g=e[15],v=t*o-i*a,S=t*l-s*a,_=t*c-r*a,b=i*l-s*o,w=i*c-r*o,x=s*c-r*l,A=h*y-f*m,F=h*p-u*m,C=h*g-d*m,I=f*p-u*y,D=f*g-d*y,B=u*g-d*p,P=v*B-S*D+_*I+b*C-w*F+x*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return e[0]=(o*B-l*D+c*I)*G,e[1]=(s*D-i*B-r*I)*G,e[2]=(y*x-p*w+g*b)*G,e[3]=(u*w-f*x-d*b)*G,e[4]=(l*C-a*B-c*F)*G,e[5]=(t*B-s*C+r*F)*G,e[6]=(p*_-m*x-g*S)*G,e[7]=(h*x-u*_+d*S)*G,e[8]=(a*D-o*C+c*A)*G,e[9]=(i*C-t*D-r*A)*G,e[10]=(m*w-y*_+g*v)*G,e[11]=(f*_-h*w-d*v)*G,e[12]=(o*F-a*I-l*A)*G,e[13]=(t*I-i*F+s*A)*G,e[14]=(y*S-m*b-p*v)*G,e[15]=(h*b-f*S+u*v)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,y=a*h,p=a*f,g=o*f,v=l*c,S=l*h,_=l*f,b=i.x,w=i.y,x=i.z;return s[0]=(1-(y+g))*b,s[1]=(d+_)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(u+g))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(m+S)*x,s[9]=(p-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,f=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,t.setFromRotationMatrix(Hn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=On,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===On)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zs)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=On,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===On)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zs)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xo.prototype.isMatrix4=!0;var wt=Xo,Ls=new k,Hn=new wt,om=new k(0,0,0),lm=new k(1,1,1),Fi=new k,Oa=new k,Cn=new k,Eu=new wt,Cu=new ni,Yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cm=0,Ru=new k,Ds=new ni,pi=new wt,Ba=new k,Sr=new k,hm=new k,um=new ni,Pu=new k(1,0,0),Iu=new k(0,1,0),Lu=new k(0,0,1),Du={type:"added"},dm={type:"removed"},Ns={type:"childadded",child:null},uc={type:"childremoved",child:null},dn=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Yn,i=new ni,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ye}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Sr,Ba,this.up):pi.lookAt(Ba,Sr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(pi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dm),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new k(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ka={h:0,s:0,l:0};function dc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=dh(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=dc(a,r,e+1/3),this.g=dc(a,r,e),this.b=dc(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=Vd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ot.workingToColorSpace(un.copy(this),e),Math.round(et(un.r*255,0,255))*65536+Math.round(et(un.g*255,0,255))*256+Math.round(et(un.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=bt){ot.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(ka);let i=Cr(Oi.h,ka.h,t),s=Cr(Oi.s,ka.s,t),r=Cr(Oi.l,ka.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Je;Je.NAMES=Vd;var ps=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new k,mi=new k,fc=new k,gi=new k,Us=new k,Fs=new k,Nu=new k,pc=new k,mc=new k,gc=new k,_c=new Et,xc=new Et,vc=new Et,Gi=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wn.subVectors(s,t),mi.subVectors(i,t),fc.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(mi),l=Wn.dot(fc),c=mi.dot(mi),h=mi.dot(fc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return _c.setScalar(0),xc.setScalar(0),vc.setScalar(0),_c.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,i),vc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(e,t,i,s){return Wn.subVectors(i,t),mi.subVectors(e,t),Wn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Wn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,i),Fs.subVectors(r,i),pc.subVectors(e,i);let l=Us.dot(pc),c=Fs.dot(pc);if(l<=0&&c<=0)return t.copy(i);mc.subVectors(e,s);let h=Us.dot(mc),f=Fs.dot(mc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Us,a);gc.subVectors(e,r);let d=Us.dot(gc),m=Fs.dot(gc);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Fs,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Nu.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Nu,o);let g=1/(p+y+u);return a=y*g,o=u*g,t.copy(i).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),za.copy(i.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),Ga.subVectors(this.max,br),Os.subVectors(e.a,br),Bs.subVectors(e.b,br),ks.subVectors(e.c,br),Bi.subVectors(Bs,Os),ki.subVectors(ks,Bs),ls.subVectors(Os,ks);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ls.z,ls.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ls.z,0,-ls.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ls.y,ls.x,0];return!yc(t,Os,Bs,ks,Ga)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,Os,Bs,ks,Ga))?!1:(Va.crossVectors(Bi,ki),t=[Va.x,Va.y,Va.z],yc(t,Os,Bs,ks,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new k,new k,new k,new k,new k,new k,new k,new k],Xn=new k,za=new Hi,Os=new k,Bs=new k,ks=new k,Bi=new k,ki=new k,ls=new k,br=new k,Ga=new k,Va=new k,cs=new k;function yc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cs.fromArray(n,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new k,Ha=new ue,pm=0,Mn=class extends ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ud,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var Ur=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fr=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},mm=new Hi,wr=new k,Mc=new k,ms=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Mc)),this.expandByPoint(wr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gm=0,Fn=new wt,Sc=new dn,zs=new k,Rn=new Hi,Tr=new Hi,Qt=new k,kt=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gp(e)?Fr:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Rn.min,Tr.min),Rn.expandByPoint(Qt),Qt.addVectors(Rn.max,Tr.max),Rn.expandByPoint(Qt)):(Rn.expandByPoint(Tr.min),Rn.expandByPoint(Tr.max))}Rn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qt.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),Qt.add(zs)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new k,l[F]=new k;let h=new k,f=new k,u=new k,d=new ue,m=new ue,y=new ue,p=new k,g=new k;function v(F,C,I){c[F]=c[C]=c[I]=1,h.fromBufferAttribute(i,F),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,I),d.fromBufferAttribute(r,F),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,I),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(D),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(D),o[F].add(p),o[C].add(p),o[I].add(p),l[F].add(g),l[C].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,C=S.length;F<C;++F){let I=S[F],D=I.start,B=I.count;for(let P=D,G=D+B;P<G;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new k,b=new k,w=new k,x=new k;function A(F){w.fromBufferAttribute(s,F),x.copy(w);let C=o[F];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),b.crossVectors(x,C);let D=b.dot(l[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,D)}for(let F=0,C=i.count;F<C;++F)c[F]&&A(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Mn(u,h,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bc=new k,_m=new k,xm=new Ye,qn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=bc.subVectors(i,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xm.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vm=0,Mi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=cr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new qn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new k,wc=new k,Wa=new k,Xa=new k,tr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wc).addScaledVector(Wa,u),d}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,y=t.y-a.y,p=t.z-a.z,g=i.x-a.x,v=i.y-a.y,S=i.z-a.z,_=Math.abs(l),b=Math.abs(c),w=Math.abs(h),x,A,F,C,I,D,B,P,G,H,V,Q;if(_>=b&&_>=w?(F=l,D=f,G=m,Q=g,l>=0?(x=c,A=h,C=u,I=d,B=y,P=p,H=v,V=S):(x=h,A=c,C=d,I=u,B=p,P=y,H=S,V=v)):b>=w?(F=c,D=u,G=y,Q=v,c>=0?(x=h,A=l,C=d,I=f,B=p,P=m,H=S,V=g):(x=l,A=h,C=f,I=d,B=m,P=p,H=g,V=S)):(F=h,D=d,G=p,Q=S,h>=0?(x=l,A=c,C=f,I=u,B=m,P=y,H=g,V=v):(x=c,A=l,C=u,I=f,B=y,P=m,H=v,V=g)),F===0)return null;let E=x/F,U=A/F,L=1/F,Z=C-E*D,re=I-U*D,W=B-E*G,ie=P-U*G,se=H-E*Q,be=V-U*Q,le=se*ie-be*W,Ce=Z*be-re*se,Xe=W*re-ie*Z;if(s){if(le<0||Ce<0||Xe<0)return null}else if((le<0||Ce<0||Xe<0)&&(le>0||Ce>0||Xe>0))return null;let Re=le+Ce+Xe;if(Re===0)return null;let ke=L*(le*D+Ce*G+Xe*Q);return(Re>0?ke<0:ke>0)?null:this.at(ke/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uu=new wt,hs=new tr,qa=new ms,Fu=new k,Ya=new k,Za=new k,Ja=new k,Tc=new k,$a=new k,Ou=new k,Ka=new k,Tt=class extends dn{constructor(e=new kt,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Tc.fromBufferAttribute(f,e),a?$a.addScaledVector(Tc,h):$a.addScaledVector(Tc.sub(t),h))}t.add($a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(qa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(qa,Fu)===null||hs.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,b=S;_<b;_+=3){let w=o.getX(_),x=o.getX(_+1),A=o.getX(_+2);s=ja(this,g,e,i,c,h,f,w,x,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let v=o.getX(p),S=o.getX(p+1),_=o.getX(p+2);s=ja(this,a,e,i,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,b=S;_<b;_+=3){let w=_,x=_+1,A=_+2;s=ja(this,g,e,i,c,h,f,w,x,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let v=p,S=p+1,_=p+2;s=ja(this,a,e,i,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ym(n,e,t,i,s,r,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ji,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:n}}function ja(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ya),n.getVertexPosition(l,Za),n.getVertexPosition(c,Ja);let h=ym(n,e,t,i,Ya,Za,Ja,Ou);if(h){let f=new k;Gi.getBarycoord(Ou,Ya,Za,Ja,f),s&&(h.uv=Gi.getInterpolatedAttribute(s,o,l,c,f,new ue)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,o,l,c,f,new ue)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,l,c,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Gi.getNormal(Ya,Za,Ja,u.normal),h.face=u,h.barycoord=f}return h}var ii=class extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=en,h=en,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var us=new ms,Mm=new ue(.5,.5),Qa=new k,Wi=class{constructor(e=new qn,t=new qn,i=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],p=r[10],g=r[11],v=r[12],S=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,g-m,b-v).normalize(),s[1].setComponents(c+a,d+h,g+m,b+v).normalize(),s[2].setComponents(c+o,d+f,g+y,b+S).normalize(),s[3].setComponents(c-o,d-f,g-y,b-S).normalize(),i)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,d-u,g-p,b-_).normalize();else if(s[4].setComponents(c-l,d-u,g-p,b-_).normalize(),t===On)s[5].setComponents(c+l,d+u,g+p,b+_).normalize();else if(t===Zs)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=Mm.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bu=new wt,So=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wi),i[s].setFromProjectionMatrix(Bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bo=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new wt,Nc=new tr,eo=new ms,to=new k,Or=class extends dn{constructor(e=new kt,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;ku.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,y=d;m<y;m++){let p=c.getX(m);to.fromBufferAttribute(f,p),zu(to,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,y=d;m<y;m++)to.fromBufferAttribute(f,m),zu(to,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zu(n,e,t,i,s,r,a){let o=Nc.distanceSqToPoint(n);if(o<t){let l=new k;Nc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends Xt{constructor(e,t,i,s,r=Lt,a=Lt,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var kr=class extends Xt{constructor(e=[],t=Ms,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sn=class extends Xt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends Xt{constructor(e,t,i=Zn,s,r,a,o=en,l=en,c,h=yi,f=1){if(h!==yi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zr=class extends Si{constructor(e,t=Zn,i=Ms,s,r,a=en,o=en,l,c=yi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gr=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class n extends kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function m(y,p,g,v,S,_,b,w,x,A,F){let C=_/x,I=b/A,D=_/2,B=b/2,P=w/2,G=x+1,H=A+1,V=0,Q=0,E=new k;for(let U=0;U<H;U++){let L=U*I-B;for(let Z=0;Z<G;Z++){let re=Z*C-D;E[y]=re*v,E[p]=L*S,E[g]=P,c.push(E.x,E.y,E.z),E[y]=0,E[p]=0,E[g]=w>0?1:-1,h.push(E.x,E.y,E.z),f.push(Z/x),f.push(1-U/A),V+=1}}for(let U=0;U<A;U++)for(let L=0;L<x;L++){let Z=u+L+G*U,re=u+L+G*(U+1),W=u+(L+1)+G*(U+1),ie=u+(L+1)+G*U;l.push(Z,re,ie),l.push(re,W,ie),Q+=6}o.addGroup(d,Q,F),d+=Q,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vr=class n extends kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],p=i/2,g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function v(){let _=new k,b=new k,w=0,x=(t-e)/i;for(let A=0;A<=r;A++){let F=[],C=A/r,I=C*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,P=B*l+o,G=Math.sin(P),H=Math.cos(P);b.x=I*G,b.y=-C*i+p,b.z=I*H,f.push(b.x,b.y,b.z),_.set(G,x,H).normalize(),u.push(_.x,_.y,_.z),d.push(B,1-C),F.push(m++)}y.push(F)}for(let A=0;A<s;A++)for(let F=0;F<r;F++){let C=y[F][A],I=y[F+1][A],D=y[F+1][A+1],B=y[F][A+1];(e>0||F!==0)&&(h.push(C,I,B),w+=3),(t>0||F!==r-1)&&(h.push(I,D,B),w+=3)}c.addGroup(g,w,0),g+=w}function S(_){let b=m,w=new ue,x=new k,A=0,F=_===!0?e:t,C=_===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,p*C,0),u.push(0,C,0),d.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let P=D/s*l+o,G=Math.cos(P),H=Math.sin(P);x.x=F*H,x.y=p*C,x.z=F*G,f.push(x.x,x.y,x.z),u.push(0,C,0),w.x=G*.5+.5,w.y=H*.5*C+.5,d.push(w.x,w.y),m++}for(let D=0;D<s;D++){let B=b+D,P=I+D;_===!0?h.push(P,P+1,B):h.push(P+1,P,B),A+=3}c.addGroup(g,A,_===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new wt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends In{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wo=class extends nr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Gu=new k,Vu=new k,Ac=new mh,Ec=new mh,Cc=new mh,bi=class extends In{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vu.subVectors(s[0],s[1]).add(s[0]),c=Vu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Ac.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,y,p),Ec.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,y,p),Cc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ec.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Cc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Ac.calc(l),Ec.calc(l),Cc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Sm(n,e){let t=1-n;return t*t*e}function bm(n,e){return 2*(1-n)*n*e}function wm(n,e){return n*n*e}function Rr(n,e,t,i){return Sm(n,e)+bm(n,t)+wm(n,i)}function Tm(n,e){let t=1-n;return t*t*t*e}function Am(n,e){let t=1-n;return 3*t*t*n*e}function Em(n,e){return 3*(1-n)*n*n*e}function Cm(n,e){return n*n*n*e}function Pr(n,e,t,i,s){return Tm(n,e)+Am(n,t)+Em(n,i)+Cm(n,s)}var Hr=class extends In{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends In{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y),Pr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wr=class extends In{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends In{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends In{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends In{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y),Rr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Hu(o,l.x,c.x,h.x,f.x),Hu(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Eo=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:bi,CubicBezierCurve:Hr,CubicBezierCurve3:To,EllipseCurve:nr,LineCurve:Wr,LineCurve3:Ao,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:qr,SplineCurve:Yr}),Co=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Eo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gs=class extends Co{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wr(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Xr(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Hr(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Yr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new nr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_s=class extends gs{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new gs().fromJSON(s))}return this}};function Rm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Hd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Nm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=n[u],m=n[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Zr(r,a,t,o,l,c,0),a}function Hd(n,e,t,i,s){let r;if(s===Xm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Wu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Wu(a/i|0,n[a],n[a+1],r);return r&&ir(r,r.next)&&($r(r),r=r.next),r}function xs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ir(t,t.next)||It(t.prev,t,t.next)===0)){if($r(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Zr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&km(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Im(n,i,s,r):Pm(n)){e.push(l.i,n.i,c.i),$r(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Lm(xs(n),e),Zr(n,e,t,i,s,r,2)):a===2&&Dm(n,e,t,i,s,r):Zr(xs(n),e,t,i,s,r,1);break}}}function Pm(n){let e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Ar(s,o,r,l,a,c,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Im(n,e,t,i){let s=n.prev,r=n,a=n.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),y=Math.max(o,l,c),p=Math.max(h,f,u),g=Uc(d,m,e,t,i),v=Uc(y,p,e,t,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=g&&_&&_.z<=v;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Ar(o,h,l,f,c,u,S.x,S.y)&&It(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Ar(o,h,l,f,c,u,_.x,_.y)&&It(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Ar(o,h,l,f,c,u,S.x,S.y)&&It(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Ar(o,h,l,f,c,u,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ir(i,s)&&Xd(i,t,t.next,s)&&Jr(i,s)&&Jr(s,i)&&(e.push(i.i,t.i,s.i),$r(t),$r(t.next),t=n=s),t=t.next}while(t!==n);return xs(t)}function Dm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vm(a,o)){let l=qd(a,o);a=xs(a,a.next),l=xs(l,l.next),Zr(a,e,t,i,s,r,0),Zr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Nm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Hd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Gm(c))}s.sort(Um);for(let r=0;r<s.length;r++)t=Fm(s[r],t);return t}function Um(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Fm(n,e){let t=Om(n,e);if(!t)return e;let i=qd(t,n);return xs(i,i.next),xs(t,t.next)}function Om(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ir(n,t))return t;do{if(ir(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Wd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Jr(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Bm(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Bm(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function km(n,e,t,i){let s=n;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Uc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Gm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ar(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Wd(n,e,t,i,s,r,a,o)}function Vm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Hm(n,e)&&(Jr(n,e)&&Jr(e,n)&&Wm(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||ir(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ir(n,e){return n.x===e.x&&n.y===e.y}function Xd(n,e,t,i){let s=io(It(n,e,t)),r=io(It(n,e,i)),a=io(It(t,i,n)),o=io(It(t,i,e));return!!(s!==r&&a!==o||s===0&&no(n,t,e)||r===0&&no(n,i,e)||a===0&&no(t,n,i)||o===0&&no(t,e,i))}function no(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function io(n){return n>0?1:n<0?-1:0}function Hm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Jr(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function Wm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function qd(n,e){let t=Fc(n.i,n.x,n.y),i=Fc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Wu(n,e,t,i){let s=Fc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $r(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Oc=class{static triangulate(e,t,i=2){return Rm(e,t,i)}},ds=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Xu(e),qu(i,e);let a=e.length;t.forEach(Xu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,qu(i,t[l]);let o=Oc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function qu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var sr=class n extends kt{constructor(e=new _s([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:qm,S,_=!1,b,w,x,A;if(g){S=g.getSpacedPoints(h),_=!0,u=!1;let K=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,K),w=new k,x=new k,A=new k}u||(p=0,d=0,m=0,y=0);let F=o.extractPoints(c),C=F.shape,I=F.holes;if(!ds.isClockWise(C)){C=C.reverse();for(let K=0,ce=I.length;K<ce;K++){let de=I[K];ds.isClockWise(de)&&(I[K]=de.reverse())}}function B(K){let de=10000000000000001e-36,Ae=K[0];for(let pe=1;pe<=K.length;pe++){let He=pe%K.length,Ie=K[He],$e=Ie.x-Ae.x,st=Ie.y-Ae.y,ut=$e*$e+st*st,z=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Ae.x),Math.abs(Ae.y)),Gt=de*z*z;if(ut<=Gt){K.splice(He,1),pe--;continue}Ae=Ie}}B(C),I.forEach(B);let P=I.length,G=C;for(let K=0;K<P;K++){let ce=I[K];C=C.concat(ce)}function H(K,ce,de){return ce||We("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ce,de)}let V=C.length;function Q(K,ce,de){let Ae,pe,He,Ie=K.x-ce.x,$e=K.y-ce.y,st=de.x-K.x,ut=de.y-K.y,z=Ie*Ie+$e*$e,Gt=Ie*ut-$e*st;if(Math.abs(Gt)>Number.EPSILON){let it=Math.sqrt(z),Mt=Math.sqrt(st*st+ut*ut),ye=ce.x-$e/it,Ut=ce.y+Ie/it,ze=de.x-ut/Mt,qe=de.y+st/Mt,R=((ze-ye)*ut-(qe-Ut)*st)/(Ie*ut-$e*st);Ae=ye+Ie*R-K.x,pe=Ut+$e*R-K.y;let M=Ae*Ae+pe*pe;if(M<=2)return new ue(Ae,pe);He=Math.sqrt(M/2)}else{let it=!1;Ie>Number.EPSILON?st>Number.EPSILON&&(it=!0):Ie<-Number.EPSILON?st<-Number.EPSILON&&(it=!0):Math.sign($e)===Math.sign(ut)&&(it=!0),it?(Ae=-$e,pe=Ie,He=Math.sqrt(z)):(Ae=Ie,pe=$e,He=Math.sqrt(z/2))}return new ue(Ae/He,pe/He)}let E=[];for(let K=0,ce=G.length,de=ce-1,Ae=K+1;K<ce;K++,de++,Ae++)de===ce&&(de=0),Ae===ce&&(Ae=0),E[K]=Q(G[K],G[de],G[Ae]);let U=[],L,Z=E.concat();for(let K=0,ce=P;K<ce;K++){let de=I[K];L=[];for(let Ae=0,pe=de.length,He=pe-1,Ie=Ae+1;Ae<pe;Ae++,He++,Ie++)He===pe&&(He=0),Ie===pe&&(Ie=0),L[Ae]=Q(de[Ae],de[He],de[Ie]);U.push(L),Z=Z.concat(L)}let re;if(p===0)re=ds.triangulateShape(G,I);else{let K=[],ce=[];for(let de=0;de<p;de++){let Ae=de/p,pe=d*Math.cos(Ae*Math.PI/2),He=m*Math.sin(Ae*Math.PI/2)+y;for(let Ie=0,$e=G.length;Ie<$e;Ie++){let st=H(G[Ie],E[Ie],He);Ce(st.x,st.y,-pe),Ae===0&&K.push(st)}for(let Ie=0,$e=P;Ie<$e;Ie++){let st=I[Ie];L=U[Ie];let ut=[];for(let z=0,Gt=st.length;z<Gt;z++){let it=H(st[z],L[z],He);Ce(it.x,it.y,-pe),Ae===0&&ut.push(it)}Ae===0&&ce.push(ut)}}re=ds.triangulateShape(K,ce)}let W=re.length,ie=m+y;for(let K=0;K<V;K++){let ce=u?H(C[K],Z[K],ie):C[K];_?(x.copy(b.normals[0]).multiplyScalar(ce.x),w.copy(b.binormals[0]).multiplyScalar(ce.y),A.copy(S[0]).add(x).add(w),Ce(A.x,A.y,A.z)):Ce(ce.x,ce.y,0)}for(let K=1;K<=h;K++)for(let ce=0;ce<V;ce++){let de=u?H(C[ce],Z[ce],ie):C[ce];_?(x.copy(b.normals[K]).multiplyScalar(de.x),w.copy(b.binormals[K]).multiplyScalar(de.y),A.copy(S[K]).add(x).add(w),Ce(A.x,A.y,A.z)):Ce(de.x,de.y,f/h*K)}for(let K=p-1;K>=0;K--){let ce=K/p,de=d*Math.cos(ce*Math.PI/2),Ae=m*Math.sin(ce*Math.PI/2)+y;for(let pe=0,He=G.length;pe<He;pe++){let Ie=H(G[pe],E[pe],Ae);Ce(Ie.x,Ie.y,f+de)}for(let pe=0,He=I.length;pe<He;pe++){let Ie=I[pe];L=U[pe];for(let $e=0,st=Ie.length;$e<st;$e++){let ut=H(Ie[$e],L[$e],Ae);_?Ce(ut.x,ut.y+S[h-1].y,S[h-1].x+de):Ce(ut.x,ut.y,f+de)}}}se(),be();function se(){let K=s.length/3;if(u){let ce=0,de=V*ce;for(let Ae=0;Ae<W;Ae++){let pe=re[Ae];Xe(pe[2]+de,pe[1]+de,pe[0]+de)}ce=h+p*2,de=V*ce;for(let Ae=0;Ae<W;Ae++){let pe=re[Ae];Xe(pe[0]+de,pe[1]+de,pe[2]+de)}}else{for(let ce=0;ce<W;ce++){let de=re[ce];Xe(de[2],de[1],de[0])}for(let ce=0;ce<W;ce++){let de=re[ce];Xe(de[0]+V*h,de[1]+V*h,de[2]+V*h)}}i.addGroup(K,s.length/3-K,0)}function be(){let K=s.length/3,ce=0;le(G,ce),ce+=G.length;for(let de=0,Ae=I.length;de<Ae;de++){let pe=I[de];le(pe,ce),ce+=pe.length}i.addGroup(K,s.length/3-K,1)}function le(K,ce){let de=K.length;for(;--de>=0;){let Ae=de,pe=de-1;pe<0&&(pe=K.length-1);for(let He=0,Ie=h+p*2;He<Ie;He++){let $e=V*He,st=V*(He+1),ut=ce+Ae+$e,z=ce+pe+$e,Gt=ce+pe+st,it=ce+Ae+st;Re(ut,z,Gt,it)}}}function Ce(K,ce,de){l.push(K),l.push(ce),l.push(de)}function Xe(K,ce,de){ke(K),ke(ce),ke(de);let Ae=s.length/3,pe=v.generateTopUV(i,s,Ae-3,Ae-2,Ae-1);Ve(pe[0]),Ve(pe[1]),Ve(pe[2])}function Re(K,ce,de,Ae){ke(K),ke(ce),ke(Ae),ke(ce),ke(de),ke(Ae);let pe=s.length/3,He=v.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);Ve(He[0]),Ve(He[1]),Ve(He[3]),Ve(He[1]),Ve(He[2]),Ve(He[3])}function ke(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ve(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ym(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Eo[s.type]().fromJSON(s)),new n(i,e.options)}},qm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-f),new ue(u,1-m),new ue(y,1-g)]:[new ue(o,1-l),new ue(h,1-f),new ue(d,1-m),new ue(p,1-g)]}};function Ym(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kr=class n extends kt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new k,u=new ue,d=new k,m=new k,y=new k,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let v=0;v<=t;v++){let S=i+v*h*s,_=Math.sin(S),b=Math.cos(S);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*_,f.y=e[w].y,f.z=e[w].x*b,a.push(f.x,f.y,f.z),u.x=v/t,u.y=w/(e.length-1),o.push(u.x,u.y);let x=l[3*w+0]*_,A=l[3*w+1],F=l[3*w+0]*b;c.push(x,A,F)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let _=S+v*e.length,b=_,w=_+e.length,x=_+e.length+1,A=_+1;r.push(b,w,A),r.push(x,A,w)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var fn=class n extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let S=0;S<c;S++){let _=S*f-r;m.push(_,-v,0),y.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,_=v+c*(g+1),b=v+1+c*(g+1),w=v+1+c*g;d.push(S,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var jr=class n extends kt{constructor(e=new qr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new ue,h=new k,f=[],u=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function y(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),v(),g()}function p(S){h=e.getPointAt(S/t,h);let _=a.normals[S],b=a.binormals[S];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,A=Math.sin(x),F=-Math.cos(x);l.x=F*_.x+A*b.x,l.y=F*_.y+A*b.y,l.z=F*_.z+A*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let _=1;_<=s;_++){let b=(s+1)*(S-1)+(_-1),w=(s+1)*S+(_-1),x=(s+1)*S+_,A=(s+1)*(S-1)+_;m.push(b,w,A),m.push(w,x,A)}}function v(){for(let S=0;S<=t;S++)for(let _=0;_<=s;_++)c.x=S/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Eo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Yu(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=ws(n[t]);for(let s in i)e[s]=i[s]}return e}function Yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Yd={clone:ws,merge:pn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ro=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rr=class extends Bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Po=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function so(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var qi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends qi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,o=2*t-i;break;case Dc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,l=2*i-t;break;case Dc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,p=y*m,g=-u*p+2*u*y-u*m,v=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*m+1,S=(-1-d)*p+(1.5+d)*y+.5*m,_=d*p-d*y;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+v*a[c+b]+S*a[l+b]+_*a[f+b];return r}},Do=class extends qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},No=class extends qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Uo=class extends qi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),y=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let y=a[c+m],p=a[l+m],g=d*u+m*2,v=f[g],S=f[g+1],_=e*u+m*2,b=h[_],w=h[_+1],x=jm(i,t,v,b,s);r[m]=Zd(x,y,S,w,p)}return r}};function Zd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Km(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Zd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Km(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),so(e.settings)&&(i.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break;case Pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;so(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;so(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,so(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ju(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=xo;var Yi=class extends Ln{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Ir;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Fo.prototype.ValueTypeName="color";var Oo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Oo.prototype.ValueTypeName="number";var Bo=class extends qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ln{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ir;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};ko.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&($u(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!$u(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function $u(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var zo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new zo,ar=class{constructor(e){this.manager=e!==void 0?e:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,Go=class extends ar{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=co.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Vs.get(a);f===void 0&&(f=[],Vs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Js("img");function l(){h(),t&&t(this);let f=Vs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),co.remove(`image:${e}`);let u=Vs.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wi=class extends ar{constructor(e){super(e)}load(e,t,i,s){let r=new Xt,a=new Go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Vo=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Rc=new wt,Ku=new k,ju=new k,Ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ku),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ro=new k,ao=new ni,Qn=new k,ea=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,ao,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ro,ao,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new k,Qu=new ue,ed=new ue,yn=class extends ea{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ed),t.subVectors(ed,Qu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ta=class extends ea{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bc=class extends Ho{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends Vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hs=-90,Ws=1,or=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Hs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new yn(Hs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new yn(Hs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new yn(Hs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new yn(Hs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new yn(Hs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wo=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",Qm=new RegExp("["+_h+"]","g"),xh="[^"+_h+"]",e0="[^"+_h.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",xh),n0=/(WCOD+)?/.source.replace("WCOD",e0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),r0=new RegExp("^"+t0+n0+i0+s0+"$"),a0=["material","materials","bones","map"],kc=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){let t=r0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=kc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);var td=new wt,ia=class{constructor(e,t,i=0,s=1/0){this.ray=new tr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(e,t=!0,i=[]){return zc(e,this,i,t),i.sort(nd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)zc(e[s],this,i,t);return i.sort(nd),i}};function nd(n,e){return n.distance-e.distance}function zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zc(r[a],e,t,!0)}}var wh=class wh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};wh.prototype.isMatrix2=!0;var Gc=wh;function vh(n,e,t,i){let s=o0(i);switch(t){case rh:return n*e;case la:return n*e/s.components*s.byteLength;case jo:return n*e/s.components*s.byteLength;case $i:return n*e*2/s.components*s.byteLength;case Qo:return n*e*2/s.components*s.byteLength;case ah:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case el:return n*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(e,8)/4;case tl:case il:return Math.max(n,8)*Math.max(e,8)/2;case rl:case al:case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:case fa:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pa:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o0(n){switch(n){case An:case th:return{byteLength:1,components:1};case ur:case nh:case Jn:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case Zn:case Jo:case Nn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function c0(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let y=f[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,E_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,D_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,F_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:_0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:M0,bsdfs:S0,iridescence_fragment:b0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:C0,color_fragment:R0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:L0,common:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:G0,envmap_common_pars_fragment:V0,envmap_pars_fragment:H0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:_g,map_particle_fragment:xg,map_particle_pars_fragment:vg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:bg,morphnormal_vertex:wg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:Eg,normal_fragment_maps:Cg,normal_pars_fragment:Rg,normal_pars_vertex:Pg,normal_vertex:Ig,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:kg,project_vertex:zg,dithering_fragment:Gg,dithering_pars_fragment:Vg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Zg,skinbase_vertex:Jg,skinning_pars_vertex:$g,skinning_vertex:Kg,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:e_,tonemapping_fragment:t_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:a_,uv_vertex:o_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:d_,cube_vert:f_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:__,distance_frag:x_,equirect_vert:v_,equirect_frag:y_,linedashed_vert:M_,linedashed_frag:S_,meshbasic_vert:b_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:E_,meshmatcap_frag:C_,meshnormal_vert:R_,meshnormal_frag:P_,meshphong_vert:I_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:O_,points_frag:B_,shadow_vert:k_,shadow_frag:z_,sprite_vert:G_,sprite_frag:V_},Te={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},oi={basic:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Je(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:pn([Te.common,Te.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:pn([Te.lights,Te.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};oi.physical={uniforms:pn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ll={r:0,b:0,g:0},H_=new wt,vf=new Ye;vf.set(-1,0,0,0,1,0,0,0,1);function W_(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=v.backgroundBlurriness>0;S=e.get(S,_)}return S}function m(v){let S=!1,_=d(v);_===null?p(a,o):_&&_.isColor&&(p(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,S){let _=d(S);_&&_.isCubeTexture?(c===void 0&&(c=new Tt(new Xi(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:ws(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vf),c.material.toneMapped=ot.getTransfer(_.colorSpace)!==gt,(h!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Tt(new fn(2,2),new qt({name:"BackgroundMaterial",uniforms:ws(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,S){v.getRGB(Ll,gh(n)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:y,dispose:g}}function X_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(I,D,B,P,G){let H=!1,V=f(I,P,B,D);r!==V&&(r=V,c(r.object)),H=d(I,P,B,G),H&&m(I,P,B,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(I,D,B,P),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,D,B,P){let G=P.wireframe===!0,H=i[D.id];H===void 0&&(H={},i[D.id]=H);let V=I.isInstancedMesh===!0?I.id:0,Q=H[V];Q===void 0&&(Q={},H[V]=Q);let E=Q[B.id];E===void 0&&(E={},Q[B.id]=E);let U=E[G];return U===void 0&&(U=u(l()),E[G]=U),U}function u(I){let D=[],B=[],P=[];for(let G=0;G<t;G++)D[G]=0,B[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,D,B,P){let G=r.attributes,H=D.attributes,V=0,Q=B.getAttributes();for(let E in Q)if(Q[E].location>=0){let L=G[E],Z=H[E];if(Z===void 0&&(E==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),E==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),L===void 0||L.attribute!==Z||Z&&L.data!==Z.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function m(I,D,B,P){let G={},H=D.attributes,V=0,Q=B.getAttributes();for(let E in Q)if(Q[E].location>=0){let L=H[E];L===void 0&&(E==="instanceMatrix"&&I.instanceMatrix&&(L=I.instanceMatrix),E==="instanceColor"&&I.instanceColor&&(L=I.instanceColor));let Z={};Z.attribute=L,L&&L.data&&(Z.data=L.data),G[E]=Z,V++}r.attributes=G,r.attributesNum=V,r.index=P}function y(){let I=r.newAttributes;for(let D=0,B=I.length;D<B;D++)I[D]=0}function p(I){g(I,0)}function g(I,D){let B=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;B[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),G[I]!==D&&(n.vertexAttribDivisor(I,D),G[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let B=0,P=D.length;B<P;B++)D[B]!==I[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function S(I,D,B,P,G,H,V){V===!0?n.vertexAttribIPointer(I,D,B,G,H):n.vertexAttribPointer(I,D,B,P,G,H)}function _(I,D,B,P){y();let G=P.attributes,H=B.getAttributes(),V=D.defaultAttributeValues;for(let Q in H){let E=H[Q];if(E.location>=0){let U=G[Q];if(U===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){let L=U.normalized,Z=U.itemSize,re=e.get(U);if(re===void 0)continue;let W=re.buffer,ie=re.type,se=re.bytesPerElement,be=ie===n.INT||ie===n.UNSIGNED_INT||U.gpuType===Jo;if(U.isInterleavedBufferAttribute){let le=U.data,Ce=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Xe=U.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Re=0;Re<E.locationSize;Re++)g(E.location+Re,le.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Re=0;Re<E.locationSize;Re++)p(E.location+Re);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Re=0;Re<E.locationSize;Re++)S(E.location+Re,Z/E.locationSize,ie,L,Ce*se,(Xe+Z/E.locationSize*Re)*se,be)}else{if(U.isInstancedBufferAttribute){for(let le=0;le<E.locationSize;le++)g(E.location+le,U.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let le=0;le<E.locationSize;le++)p(E.location+le);n.bindBuffer(n.ARRAY_BUFFER,W);for(let le=0;le<E.locationSize;le++)S(E.location+le,Z/E.locationSize,ie,L,Z*se,Z/E.locationSize*le*se,be)}}else if(V!==void 0){let L=V[Q];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(E.location,L);break;case 3:n.vertexAttrib3fv(E.location,L);break;case 4:n.vertexAttrib4fv(E.location,L);break;default:n.vertexAttrib1fv(E.location,L)}}}}v()}function b(){F();for(let I in i){let D=i[I];for(let B in D){let P=D[B];for(let G in P){let H=P[G];for(let V in H)h(H[V].object),delete H[V];delete P[G]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let B in D){let P=D[B];for(let G in P){let H=P[G];for(let V in H)h(H[V].object),delete H[V];delete P[G]}}delete i[I.id]}function x(I){for(let D in i){let B=i[D];for(let P in B){let G=B[P];if(G[I.id]===void 0)continue;let H=G[I.id];for(let V in H)h(H[V].object),delete H[V];delete G[I.id]}}}function A(I){for(let D in i){let B=i[D],P=I.isInstancedMesh===!0?I.id:0,G=B[P];if(G!==void 0){for(let H in G){let V=G[H];for(let Q in V)h(V[Q].object),delete V[Q];delete G[H]}delete B[P],Object.keys(B).length===0&&delete i[D]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function q_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Y_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==$n&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==An&&x!==Nn&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:b,samples:w}}function Z_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new qn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,S=v*4,_=g.clippingState||null;l.value=_,_=h(m,u,S,d);for(let b=0;b!==S;++b)_[b]=t[b];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=d+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,_=d;S!==y;++S,_+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var _a=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:vs});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Lt),new or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},$d=256,J_=3,$_=20,yf=256,Mf=16,K_=3,j_=new k,Q_=new Je,fr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new or(1,10,null),this._boxMesh=new Tt(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=j_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Q_));let p=new or(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($d,fh(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===hr?this._setSize(e.image.length===0?$d:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kd(e,!1,!1),i=Math.log2(e)-J_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ms||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=tx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-K_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Kd(n,e,t){return new _a(n,{minFilter:Dn,generateMipmaps:e,type:Jn,colorSpace:Lr,depthBuffer:t})}function xa(n,e,t){return new qt({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:bn,blending:vs,depthTest:!1,depthWrite:!1})}function ex(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function tx(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mf}},`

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
	`)}function nx(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function jd(){return xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qd(){return xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ix(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qo||d===Yo)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new _a(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===qo||d===Yo,y=d===Ms||d===hr;if(m||y){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new fr(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new fr(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===qo?u.mapping=Ms:d===Yo&&(u.mapping=hr),u}function l(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function sx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fs("WebGLRenderer: "+i+" extension not supported."),s}}}function rx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function f(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=y!==null?y.array.length:p.array.length/3-1,S=p.count>=65535?Fr:Ur,_=new S(Math.ceil(v/3)*6,1),b=_.array;if(y!==null){let x=y.array;g=y.version;for(let A=0,F=0;A<v;A+=3){let C=x[A+0],I=x[A+1],D=x[A+2];b[F++]=C,b[F++]=I,b[F++]=I,b[F++]=D,b[F++]=D,b[F++]=C}}else{g=p.version;for(let x=0,A=0;x<v;x+=3){let F=x+0,C=x+1,I=x+2;b[A++]=F,b[A++]=C,b[A++]=C,b[A++]=I,b[A++]=I,b[A++]=F}}_.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,_)}function u(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ax(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ox(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function lx(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let _=o.attributes.position.count*S,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*b*4*f),x=new Nr(w,_,b,f);x.type=Nn,x.needsUpdate=!0;let A=S*4;for(let C=0;C<f;C++){let I=p[C],D=g[C],B=v[C],P=_*b*4*C;for(let G=0;G<I.count;G++){let H=G*A;d===!0&&(s.fromBufferAttribute(I,G),w[P+H+0]=s.x,w[P+H+1]=s.y,w[P+H+2]=s.z,w[P+H+3]=0),m===!0&&(s.fromBufferAttribute(D,G),w[P+H+4]=s.x,w[P+H+5]=s.y,w[P+H+6]=s.z,w[P+H+7]=0),y===!0&&(s.fromBufferAttribute(B,G),w[P+H+8]=s.x,w[P+H+9]=s.y,w[P+H+10]=s.z,w[P+H+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ue(_,b)},i.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function cx(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var hx={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[aa]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function ux(n,e,t,i,s,r){let a=new Pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new kt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let f=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Tt(h,f),d=new ta(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,v=null,S=[],_=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let x=0;x<S.length;x++){let A=S[x];A.setSize&&A.setSize(b,w)}},this.setEffects=function(b){S=b,_=S.length>0&&S[0].isRenderPass===!0;let w=a.width,x=a.height;S.length>0&&o===null&&(o=new Pn(w,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(w,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(F=>F.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Si(w,x),r===!0&&(c.format=Ti,c.type=Ss)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let F=0;F<S.length;F++){let C=S[F];C.setSize&&C.setSize(w,x),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,w){if(p||b.toneMapping===ri&&S.length===0)return!1;if(v=w,w!==null){let x=w.width,A=w.height;(a.width!==x||a.height!==A)&&this.setSize(x,A)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ri,!0},this.hasRenderPass=function(){return _},this.end=function(b,w){b.toneMapping=g,p=!0;let x=a,A=o;for(let F=0;F<S.length;F++){let C=S[F];C.enabled!==!1&&(C.render(b,A,x,w),C.needsSwap!==!1&&(x=A,A=A===o?l:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,f.defines={},ot.getTransfer(m)===gt&&(f.defines.SRGB_TRANSFER="");let F=hx[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Sf=new Xt,bf=new Si(1,1),wf=new zr(1),Tf=new Nr,Af=new Mo,Ef=new kr,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function pr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function gx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;rf.set(i),n.uniformMatrix2fv(this.addr,!1,rf),Zt(t,i)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;sf.set(i),n.uniformMatrix3fv(this.addr,!1,sf),Zt(t,i)}}function xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),Zt(t,i)}}function vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function bx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Fl(n){return n.version===0&&(n.compareFunction=ch,n.needsUpdate=!0),n}function Ex(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fl(bf):r=Sf,t.setTexture2D(e||r,s)}function Cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Af,s)}function Rx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fl(wf):r=Ef,t.setTextureCube(e||r,s)}function Px(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Tf,s)}function Ix(n){switch(n){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return _x;case 35676:return xx;case 5124:case 35670:return vx;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return wx;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(n,e){n.uniform1fv(this.addr,e)}function Dx(n,e){let t=pr(e,this.size,2);n.uniform2fv(this.addr,t)}function Nx(n,e){let t=pr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ux(n,e){let t=pr(e,this.size,4);n.uniform4fv(this.addr,t)}function Fx(n,e){let t=pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ox(n,e){let t=pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bx(n,e){let t=pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kx(n,e){n.uniform1iv(this.addr,e)}function zx(n,e){n.uniform2iv(this.addr,e)}function Gx(n,e){n.uniform3iv(this.addr,e)}function Vx(n,e){n.uniform4iv(this.addr,e)}function Hx(n,e){n.uniform1uiv(this.addr,e)}function Wx(n,e){n.uniform2uiv(this.addr,e)}function Xx(n,e){n.uniform3uiv(this.addr,e)}function qx(n,e){n.uniform4uiv(this.addr,e)}function Yx(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Fl(bf):a=Sf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zx(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Af,r[a])}function Jx(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Fl(wf):a=Ef;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $x(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tf,r[a])}function Kx(n){switch(n){case 5126:return Lx;case 35664:return Dx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return kx;case 35667:case 35671:return zx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Hx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}var Eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}},Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Th=/(\w+)(\])?(\[|\.)?/g;function af(n,e){n.seq.push(e),n.map[e.id]=e}function jx(n,e,t){let i=n.name,s=i.length;for(Th.lastIndex=0;;){let r=Th.exec(i),a=Th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){af(t,c===void 0?new Eh(o,n,e):new Ch(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Rh(o),af(t,f)),t=f}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function of(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qx=37297,ev=0;function tv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var lf=new Ye;function nv(n){ot._getMatrix(lf,ot.workingColorSpace,n);let e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tv(n.getShaderSource(e),o)}else return r}function iv(n,e){let t=nv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[Zc]:"Linear",[Jc]:"Reinhard",[$c]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[aa]:"Neutral",[jc]:"Custom"};function rv(n,e){let t=sv[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new k;function av(){ot.getLuminanceCoefficients(Dl);let n=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function lv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ga(n){return n!==""}function hf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(hv,uv)}function uv(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ph(t)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(dv,fv)}function fv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var pv={[sa]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function mv(n){return pv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[hr]:"ENVMAP_MODE_REFRACTION"};function _v(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function vv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xv[n.combine]||"ENVMAP_BLENDING_NONE"}function yv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_v(t),f=vv(t),u=ov(t),d=lv(r),m=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(y=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?tt.tonemapping_pars_fragment:"",t.toneMapping!==ri?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=Ph(a),a=hf(a,t),a=uf(a,t),o=Ph(o),o=hf(o,t),o=uf(o,t),a=df(a),o=df(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+y+a,S=g+p+o,_=of(s,s.VERTEX_SHADER,v),b=of(s,s.FRAGMENT_SHADER,S);s.attachShader(m,_),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",P=I.trim(),G=D.trim(),H=B.trim(),V=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,b);else{let E=cf(s,_,"vertex"),U=cf(s,b,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+E+`
`+U)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(G===""||H==="")&&(Q=!1);Q&&(C.diagnostics={runnable:V,programLog:P,vertexShader:{log:G,prefix:y},fragmentShader:{log:H,prefix:p}})}s.deleteShader(_),s.deleteShader(b),x=new dr(s,m),A=cv(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,Qx)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=b,this}var Mv=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function Sv(n){return n===$i||n===fa||n===pa}function bv(n,e,t,i,s,r){let a=new Qs,o=new Ih,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,A,F,C,I,D){let B=C.fog,P=I.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||G,H),Q=u[x.type],E=i.precision;x.precision!==null&&(E=i.getMaxPrecision(x.precision),E!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",E,"instead."));let U=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,L=U!==void 0?U.length:0,Z=0;P.morphAttributes.position!==void 0&&(Z=1),P.morphAttributes.normal!==void 0&&(Z=2),P.morphAttributes.color!==void 0&&(Z=3);let re,W,ie,se;if(Q){let we=oi[Q];re=we.vertexShader,W=we.fragmentShader}else{re=x.vertexShader,W=x.fragmentShader;let we=o.getVertexShaderStage(x),xt=o.getFragmentShaderStage(x);o.update(x,we,xt),ie=we.id,se=xt.id}let be=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),Ce=I.isInstancedMesh===!0,Xe=I.isBatchedMesh===!0,Re=!!x.map,ke=!!x.matcap,Ve=!!V,K=Ve&&V.isPMREMTexture===!0,ce=!!x.aoMap,de=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,He=!!x.displacementMap,Ie=!!x.emissiveMap,$e=!!x.metalnessMap,st=!!x.roughnessMap,ut=x.anisotropy>0,z=x.clearcoat>0,Gt=x.diffuseRoughness>0,it=x.dispersion>0,Mt=x.retroreflectivity>0,ye=x.iridescence>0,Ut=x.sheen>0,ze=x.transmission>0,qe=ut&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,oe=Gt&&!!x.diffuseRoughnessMap,ne=ye&&!!x.iridescenceMap,me=ye&&!!x.iridescenceThicknessMap,Me=Ut&&!!x.sheenColorMap,j=Ut&&!!x.sheenRoughnessMap,ee=!!x.specularMap,_e=!!x.specularColorMap,N=!!x.specularIntensityMap,te=ze&&!!x.transmissionMap,$=ze&&!!x.thicknessMap,xe=!!x.gradientMap,fe=!!x.alphaMap,ge=x.alphaTest>0,Fe=!!x.alphaHash,Qe=!!x.extensions,he=ri;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(he=n.toneMapping);let Be=K?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,je={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:W,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:E,batching:Xe,batchingColor:Xe&&I._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&I.instanceColor!==null,instancingMorph:Ce&&I.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:ke,envMap:Ve,envMapMode:Ve&&V.mapping,envMapPMREM:K,envMapMaxLod:K?Be.length-1:null,envMapSize:K?Be[0].width:null,aoMap:ce,lightMap:de,bumpMap:Ae,normalMap:pe,displacementMap:He,emissiveMap:Ie,normalMapObjectSpace:pe&&x.normalMapType===Cd,normalMapTangentSpace:pe&&x.normalMapType===Il,packedNormalMap:pe&&x.normalMapType===Il&&Sv(x.normalMap.format),metalnessMap:$e,roughnessMap:st,anisotropy:ut,anisotropyMap:qe,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Gt,diffuseRoughnessMap:oe,dispersion:it,retroreflection:Mt,iridescence:ye,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:Ut,sheenColorMap:Me,sheenRoughnessMap:j,specularMap:ee,specularColorMap:_e,specularIntensityMap:N,transmission:ze,transmissionMap:te,thicknessMap:$,gradientMap:xe,opaque:x.transparent===!1&&x.blending===cr&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ge,alphaHash:Fe,combine:x.combine,mapUv:Re&&d(x.map.channel),aoMapUv:ce&&d(x.aoMap.channel),lightMapUv:de&&d(x.lightMap.channel),bumpMapUv:Ae&&d(x.bumpMap.channel),normalMapUv:pe&&d(x.normalMap.channel),displacementMapUv:He&&d(x.displacementMap.channel),emissiveMapUv:Ie&&d(x.emissiveMap.channel),metalnessMapUv:$e&&d(x.metalnessMap.channel),roughnessMapUv:st&&d(x.roughnessMap.channel),anisotropyMapUv:qe&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:ee&&d(x.specularMap.channel),specularColorMapUv:_e&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:te&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:fe&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||ut),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Re||fe),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:Z,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===si,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function y(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)A.push(F),A.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(p(A,x),g(A,x),A.push(n.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function p(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let A=u[x.type],F;if(A){let C=oi[A];F=Yd.clone(C.uniforms)}else F=x.uniforms;return F}function S(x,A){let F=h.get(A);return F!==void 0?++F.usedTimes:(F=new yv(n,A,x,s),c.push(F),h.set(A,F)),F}function _(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:w}}function wv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Tv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,y,p,g){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function l(u,d,m,y,p,g,v){v.reversedDepth===!0&&(p=-p);let S=o(u,d,m,y,p,g);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(u,d,m,y,p,g){let v=o(u,d,m,y,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||Tv),i.length>1&&i.sort(d||pf),s.length>1&&s.sort(d||pf)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Av(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new mf,n.set(i,[a])):s>=r.length?(a=new mf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ev(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Je};break;case"SpotLight":t={position:new k,direction:new k,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Cv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Rv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){let e=new Ev,t=Cv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new wt,a=new wt;function o(c){let h=0,f=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,m=0,y=0,p=0,g=0,v=0,S=0,_=0,b=0,w=0,x=0,A=0,F=0,C=0;c.sort(Pv);for(let D=0,B=c.length;D<B;D++){let P=c[D],G=P.color,H=P.intensity,V=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===$i?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*H,f+=G.g*H,u+=G.b*H;else if(P.isLightProbe){for(let E=0;E<9;E++)i.probe[E].addScaledVector(P.sh.coefficients[E],H);C++}else if(P.isSunLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,L=t.get(P);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=L,i.sunShadowMap[m]=Q;let Z=U.getViewportCount();for(let re=0;re<Z;re++)i.sunShadowMatrix[y+re]=U.getMatrix(re),i.sunShadowCascade[y+re]=U._cascadeData[re];y+=Z,m++}i.sun[d]=E,d++}else if(P.isDirectionalLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,L=t.get(P);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=P.shadow.matrix,b++}i.directional[p]=E,p++}else if(P.isSpotLight){let E=e.get(P);E.position.setFromMatrixPosition(P.matrixWorld),E.color.copy(G).multiplyScalar(H),E.distance=V,E.coneCos=Math.cos(P.angle),E.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),E.decay=P.decay,i.spot[v]=E;let U=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,U.updateMatrices(P),P.castShadow&&F++),i.spotLightMatrix[v]=U.matrix,P.castShadow){let L=t.get(P);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=Q,x++}v++}else if(P.isRectAreaLight){let E=e.get(P);E.color.copy(G).multiplyScalar(H),E.halfWidth.set(P.width*.5,0,0),E.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=E,S++}else if(P.isPointLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),E.distance=P.distance,E.decay=P.decay,P.castShadow){let U=P.shadow,L=t.get(P);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,L.shadowCameraNear=U.camera.near,L.shadowCameraFar=U.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=P.shadow.matrix,w++}i.point[g]=E,g++}else if(P.isHemisphereLight){let E=e.get(P);E.skyColor.copy(P.color).multiplyScalar(H),E.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[_]=E,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==S||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==A||I.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-F,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=C,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=S,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=A,I.numLightProbes=C,i.version=Rv++)}function l(c,h){let f=0,u=0,d=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let _=c[v];if(_.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function gf(n){let e=new Iv(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gf(n),e.set(s,[o])):r>=a.length?(o=new gf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Uv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Fv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],_f=new wt,ma=new k,Ah=new k;function Ov(n,e,t){let i=new Wi,s=new ue,r=new ue,a=new Et,o=new Po,l=new Io,c={},h=t.maxTextureSize,f={[Ji]:bn,[bn]:Ji,[si]:si},u=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Dv,fragmentShader:Nv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let g=this.type;this.render=function(w,x,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===rd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let F=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(vs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=w.length;P<G;P++){let H=w[P],V=H.shadow;if(V===void 0){Ge("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let E=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=E,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===lr){if(H.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Pn(s.x,s.y,{format:$i,type:Jn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new Si(s.x,s.y,Nn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=yi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en}else H.isPointLight?(V.map=new _a(s.x),V.map.depthTexture=new zr(s.x,Zn)):(V.map=new Pn(s.x,s.y),V.map.depthTexture=new Si(s.x,s.y,Zn)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=yi,this.type===sa?(V.map.depthTexture.compareFunction=E?lh:oh,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let U=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,A);let L=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:A.layers;for(let Z=0;Z<U;Z++){let re=V.getCamera(Z);if(H.isPointLight){let W=V.camera,ie=V.matrix,se=H.distance||W.far;se!==W.far&&(W.far=se,W.updateProjectionMatrix()),ma.setFromMatrixPosition(H.matrixWorld),W.position.copy(ma),Ah.copy(W.position),Ah.add(Uv[Z]),W.up.copy(Fv[Z]),W.lookAt(Ah),W.updateMatrixWorld(),ie.makeTranslation(-ma.x,-ma.y,-ma.z),_f.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(_f,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(V.map),n.clear());let W=V.getViewport(Z);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(a)}i=V.getFrustum(Z),_(x,A,re,H,L,this.type)}V.isPointLightShadow!==!0&&this.type===lr&&v(V,A),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(F,C,I)};function v(w,x){let A=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(s.x,s.y,{format:$i,type:Jn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,A,u,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,A,d,y,null)}function S(w,x,A,F){let C=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)C=I;else if(C=A.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=C.uuid,B=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let G=P[B];G===void 0&&(G=C.clone(),P[B]=G,x.addEventListener("dispose",b)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,F===lr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,A.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=n.properties.get(C);D.light=A}return C}function _(w,x,A,F,C,I){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===lr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let P=e.update(w),G=w.material;if(Array.isArray(G)){let H=P.groups;for(let V=0,Q=H.length;V<Q;V++){let E=H[V],U=G[E.materialIndex];if(U&&U.visible){let L=S(w,U,F,I);w.onBeforeShadow(n,w,x,A,P,L,E),n.renderBufferDirect(A,null,P,L,w,E),w.onAfterShadow(n,w,x,A,P,L,E)}}}else if(G.visible){let H=S(w,G,F,I);w.onBeforeShadow(n,w,x,A,P,H,null),n.renderBufferDirect(A,null,P,H,w,null),w.onAfterShadow(n,w,x,A,P,H,null)}}let B=w.children;for(let P=0,G=B.length;P<G;P++)_(B[P],x,A,F,C,I)}function b(w){w.target.removeEventListener("dispose",b);for(let A in c){let F=c[A],C=w.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function Bv(n,e){function t(){let N=!1,te=new Et,$=null,xe=new Et(0,0,0,0);return{setMask:function(fe){$!==fe&&!N&&(n.colorMask(fe,fe,fe,fe),$=fe)},setLocked:function(fe){N=fe},setClear:function(fe,ge,Fe,Qe,he){he===!0&&(fe*=Qe,ge*=Qe,Fe*=Qe),te.set(fe,ge,Fe,Qe),xe.equals(te)===!1&&(n.clearColor(fe,ge,Fe,Qe),xe.copy(te))},reset:function(){N=!1,$=null,xe.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,$=null,xe=null,fe=null;return{setReversed:function(ge){if(te!==ge){let Fe=e.get("EXT_clip_control");ge?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),te=ge;let Qe=fe;fe=null,this.setClear(Qe)}},getReversed:function(){return te},setTest:function(ge){ge?le(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(ge){$!==ge&&!N&&(n.depthMask(ge),$=ge)},setFunc:function(ge){if(te&&(ge=kd[ge]),xe!==ge){switch(ge){case ho:n.depthFunc(n.NEVER);break;case qs:n.depthFunc(n.ALWAYS);break;case uo:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case fo:n.depthFunc(n.EQUAL);break;case po:n.depthFunc(n.GEQUAL);break;case mo:n.depthFunc(n.GREATER);break;case go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=ge}},setLocked:function(ge){N=ge},setClear:function(ge){fe!==ge&&(fe=ge,te&&(ge=1-ge),n.clearDepth(ge))},reset:function(){N=!1,$=null,xe=null,fe=null,te=!1}}}function s(){let N=!1,te=null,$=null,xe=null,fe=null,ge=null,Fe=null,Qe=null,he=null;return{setTest:function(Be){N||(Be?le(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(Be){te!==Be&&!N&&(n.stencilMask(Be),te=Be)},setFunc:function(Be,je,we){($!==Be||xe!==je||fe!==we)&&(n.stencilFunc(Be,je,we),$=Be,xe=je,fe=we)},setOp:function(Be,je,we){(ge!==Be||Fe!==je||Qe!==we)&&(n.stencilOp(Be,je,we),ge=Be,Fe=je,Qe=we)},setLocked:function(Be){N=Be},setClear:function(Be){he!==Be&&(n.clearStencil(Be),he=Be)},reset:function(){N=!1,te=null,$=null,xe=null,fe=null,ge=null,Fe=null,Qe=null,he=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,p=!1,g=null,v=null,S=null,_=null,b=null,w=null,x=null,A=new Je(0,0,0),F=0,C=!1,I=null,D=null,B=null,P=null,G=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,E=n.getParameter(n.VERSION);E.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(E)[1]),V=Q>=1):E.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),V=Q>=2);let U=null,L={},Z=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),W=new Et().fromArray(Z),ie=new Et().fromArray(re);function se(N,te,$,xe){let fe=new Uint8Array(4),ge=n.createTexture();n.bindTexture(N,ge),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<$;Fe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(te+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ge}let be={};be[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(Ys),Ae(!1),pe(Vc),le(n.CULL_FACE),ce(vs);function le(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ce(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Xe(N,te){return u[N]!==te?(n.bindFramebuffer(N,te),u[N]=te,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=te),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Re(N,te){let $=m,xe=!1;if(N){$=d.get(te),$===void 0&&($=[],d.set(te,$));let fe=N.textures;if($.length!==fe.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Fe=fe.length;ge<Fe;ge++)$[ge]=n.COLOR_ATTACHMENT0+ge;$.length=fe.length,xe=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,xe=!0);xe&&n.drawBuffers($)}function ke(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let Ve={[ys]:n.FUNC_ADD,[od]:n.FUNC_SUBTRACT,[ld]:n.FUNC_REVERSE_SUBTRACT};Ve[cd]=n.MIN,Ve[hd]=n.MAX;let K={[ud]:n.ZERO,[dd]:n.ONE,[fd]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[vd]:n.SRC_ALPHA_SATURATE,[_d]:n.DST_COLOR,[md]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[gd]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[Md]:n.ONE_MINUS_CONSTANT_COLOR,[Sd]:n.CONSTANT_ALPHA,[bd]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(N,te,$,xe,fe,ge,Fe,Qe,he,Be){if(N===vs){p===!0&&(Ce(n.BLEND),p=!1);return}if(p===!1&&(le(n.BLEND),p=!0),N!==ad){if(N!==g||Be!==C){if((v!==ys||b!==ys)&&(n.blendEquation(n.FUNC_ADD),v=ys,b=ys),Be)switch(N){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",N);break}else switch(N){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",N);break}S=null,_=null,w=null,x=null,A.set(0,0,0),F=0,g=N,C=Be}return}fe=fe||te,ge=ge||$,Fe=Fe||xe,(te!==v||fe!==b)&&(n.blendEquationSeparate(Ve[te],Ve[fe]),v=te,b=fe),($!==S||xe!==_||ge!==w||Fe!==x)&&(n.blendFuncSeparate(K[$],K[xe],K[ge],K[Fe]),S=$,_=xe,w=ge,x=Fe),(Qe.equals(A)===!1||he!==F)&&(n.blendColor(Qe.r,Qe.g,Qe.b,he),A.copy(Qe),F=he),g=N,C=!1}function de(N,te){N.side===si?Ce(n.CULL_FACE):le(n.CULL_FACE);let $=N.side===bn;te&&($=!$),Ae($),N.blending===cr&&N.transparent===!1?ce(vs):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;o.setTest(xe),xe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){I!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),I=N)}function pe(N){N!==id?(le(n.CULL_FACE),N!==D&&(N===Vc?n.cullFace(n.BACK):N===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),D=N}function He(N){N!==B&&(V&&n.lineWidth(N),B=N)}function Ie(N,te,$){N?(le(n.POLYGON_OFFSET_FILL),(P!==te||G!==$)&&(P=te,G=$,a.getReversed()&&(te=-te,$=-$),n.polygonOffset(te,$))):Ce(n.POLYGON_OFFSET_FILL)}function $e(N){N?le(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function st(N){N===void 0&&(N=n.TEXTURE0+H-1),U!==N&&(n.activeTexture(N),U=N)}function ut(N,te,$){$===void 0&&(U===null?$=n.TEXTURE0+H-1:$=U);let xe=L[$];xe===void 0&&(xe={type:void 0,texture:void 0},L[$]=xe),(xe.type!==N||xe.texture!==te)&&(U!==$&&(n.activeTexture($),U=$),n.bindTexture(N,te||be[N]),xe.type=N,xe.texture=te)}function z(){let N=L[U];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Gt(){try{n.compressedTexImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function ye(){try{n.texSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function qe(){try{n.texStorage2D(...arguments)}catch(N){We("WebGLState:",N)}}function R(){try{n.texStorage3D(...arguments)}catch(N){We("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function q(){try{n.texImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function oe(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function ne(N,te){f[N]!==te&&(n.pixelStorei(N,te),f[N]=te)}function me(N){W.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function Me(N){ie.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ie.copy(N))}function j(N,te){let $=c.get(te);$===void 0&&($=new WeakMap,c.set(te,$));let xe=$.get(N);xe===void 0&&(xe=n.getUniformBlockIndex(te,N.name),n.uniformBlockBinding(te,xe,xe),$.set(N,xe))}function ee(N,te,$){let fe=c.get(te).get(N);l[fe]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,$),l[fe]=$)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},U=null,L={},u={},l={},d=new WeakMap,m=[],y=null,p=!1,g=null,v=null,S=null,_=null,b=null,w=null,x=null,A=new Je(0,0,0),F=0,C=!1,I=null,D=null,B=null,P=null,G=null,W.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ce,bindFramebuffer:Xe,drawBuffers:Re,useProgram:ke,setBlending:ce,setMaterial:de,setFlipSided:Ae,setCullFace:pe,setLineWidth:He,setPolygonOffset:Ie,setScissorTest:$e,activeTexture:st,bindTexture:ut,unbindTexture:z,compressedTexImage2D:Gt,compressedTexImage3D:it,texImage2D:M,texImage3D:q,pixelStorei:ne,getParameter:oe,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:qe,texStorage3D:R,texSubImage2D:Mt,texSubImage3D:ye,compressedTexSubImage2D:Ut,compressedTexSubImage3D:ze,scissor:me,viewport:Me,reset:_e}}function kv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):Js("canvas")}function v(R,M,q){let oe=1,ne=qe(R);if((ne.width>q||ne.height>q)&&(oe=q/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(oe*ne.width),Me=Math.floor(oe*ne.height);u===void 0&&(u=g(me,Me));let j=M?g(me,Me):u;return j.width=me,j.height=Me,j.getContext("2d").drawImage(R,0,0,me,Me),Ge("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+Me+")."),j}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function S(R){return R.generateMipmaps}function _(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,M,q,oe,ne,me=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(q===n.FLOAT&&(j=n.R32F),q===n.HALF_FLOAT&&(j=n.R16F),q===n.UNSIGNED_BYTE&&(j=n.R8),q===n.UNSIGNED_SHORT&&Me&&(j=Me.R16_EXT),q===n.SHORT&&Me&&(j=Me.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.R8UI),q===n.UNSIGNED_SHORT&&(j=n.R16UI),q===n.UNSIGNED_INT&&(j=n.R32UI),q===n.BYTE&&(j=n.R8I),q===n.SHORT&&(j=n.R16I),q===n.INT&&(j=n.R32I)),M===n.RG&&(q===n.FLOAT&&(j=n.RG32F),q===n.HALF_FLOAT&&(j=n.RG16F),q===n.UNSIGNED_BYTE&&(j=n.RG8),q===n.UNSIGNED_SHORT&&Me&&(j=Me.RG16_EXT),q===n.SHORT&&Me&&(j=Me.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RG8UI),q===n.UNSIGNED_SHORT&&(j=n.RG16UI),q===n.UNSIGNED_INT&&(j=n.RG32UI),q===n.BYTE&&(j=n.RG8I),q===n.SHORT&&(j=n.RG16I),q===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGB8UI),q===n.UNSIGNED_SHORT&&(j=n.RGB16UI),q===n.UNSIGNED_INT&&(j=n.RGB32UI),q===n.BYTE&&(j=n.RGB8I),q===n.SHORT&&(j=n.RGB16I),q===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),q===n.UNSIGNED_INT&&(j=n.RGBA32UI),q===n.BYTE&&(j=n.RGBA8I),q===n.SHORT&&(j=n.RGBA16I),q===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&Me&&(j=Me.RGB16_EXT),q===n.SHORT&&Me&&(j=Me.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let ee=me?Dr:ot.getTransfer(ne);q===n.FLOAT&&(j=n.RGBA32F),q===n.HALF_FLOAT&&(j=n.RGBA16F),q===n.UNSIGNED_BYTE&&(j=ee===gt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Me&&(j=Me.RGBA16_EXT),q===n.SHORT&&Me&&(j=Me.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(R,M){let q;return R?M===null||M===Zn||M===Ss?q=n.DEPTH24_STENCIL8:M===Nn?q=n.DEPTH32F_STENCIL8:M===ur&&(q=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zn||M===Ss?q=n.DEPTH_COMPONENT24:M===Nn?q=n.DEPTH_COMPONENT32F:M===ur&&(q=n.DEPTH_COMPONENT16),q}function A(R,M){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==Lt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function F(R){let M=new WeakRef(R);i.get(R).__ref=M,m.add(M),y.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function I(R){B(R.target)}function D(R){P(R.target)}function B(R){R.removeEventListener("dispose",I),C(R),H(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function P(R){R.removeEventListener("dispose",D),C(R),Q(R)}function G(){for(let R of m){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):B(M))}m.clear(),f.clear()}function H(R){let M=i.get(R);if(M.__webglInit===void 0)return;let q=R.source,oe=d.get(q);if(oe){let ne=oe[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&V(R),Object.keys(oe).length===0&&d.delete(q)}i.remove(R)}function V(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let q=R.source,oe=d.get(q);delete oe[M.__cacheKey],a.memory.textures--}function Q(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&B(q),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let me=0;me<M.__webglFramebuffer[ne].length;me++)n.deleteFramebuffer(M.__webglFramebuffer[ne][me]);else n.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[ne]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let oe=R.textures;for(let ne=0,me=oe.length;ne<me;ne++){let Me=i.get(oe[ne]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(oe[ne])}i.remove(R)}let E=0;function U(){E=0}function L(){return E}function Z(R){E=R}function re(){let R=E;return R>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function W(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ie(R,M){let q=i.get(R);if(R.isVideoTexture&&Ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let oe=R.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{de(q,R,M);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function se(R,M){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){de(q,R,M);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function be(R,M){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){de(q,R,M);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function le(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){Ae(q,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let Ce={[Vi]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[_o]:n.MIRRORED_REPEAT},Xe={[en]:n.NEAREST,[Ad]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[Lt]:n.LINEAR,[Zo]:n.LINEAR_MIPMAP_NEAREST,[Dn]:n.LINEAR_MIPMAP_LINEAR},Re={[Pd]:n.NEVER,[ch]:n.ALWAYS,[Id]:n.LESS,[oh]:n.LEQUAL,[Ld]:n.EQUAL,[lh]:n.GEQUAL,[Dd]:n.GREATER,[Nd]:n.NOTEQUAL};function ke(R,M){if(M.type===Nn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Lt||M.magFilter===Zo||M.magFilter===oa||M.magFilter===Dn||M.minFilter===Lt||M.minFilter===Zo||M.minFilter===oa||M.minFilter===Dn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ce[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ce[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ce[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Xe[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Xe[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Re[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==oa&&M.minFilter!==Dn||M.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ve(R,M){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",I),F(M));let oe=M.source,ne=d.get(oe);ne===void 0&&(ne={},d.set(oe,ne));let me=W(M);if(me!==R.__cacheKey){ne[me]===void 0&&(ne[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ne[me].usedTimes++;let Me=ne[R.__cacheKey];Me!==void 0&&(ne[R.__cacheKey].usedTimes--,Me.usedTimes===0&&V(M)),R.__cacheKey=me,R.__webglTexture=ne[me].texture}return q}function K(R,M,q){return Math.floor(Math.floor(R/q)/M)}function ce(R,M,q,oe){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,oe,M.data);else{me.sort((N,te)=>N.start-te.start);let Me=0;for(let N=1;N<me.length;N++){let te=me[Me],$=me[N],xe=te.start+te.count,fe=K($.start,M.width,4),ge=K(te.start,M.width,4);$.start<=xe+1&&fe===ge&&K($.start+$.count-1,M.width,4)===fe?te.count=Math.max(te.count,$.start+$.count-te.start):(++Me,me[Me]=$)}me.length=Me+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,te=me.length;N<te;N++){let $=me[N],xe=Math.floor($.start/4),fe=Math.ceil($.count/4),ge=xe%M.width,Fe=Math.floor(xe/M.width),Qe=fe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(n.TEXTURE_2D,0,ge,Fe,Qe,he,q,oe,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function de(R,M,q){let oe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=n.TEXTURE_3D);let ne=Ve(R,M),me=M.source;t.bindTexture(oe,R.__webglTexture,n.TEXTURE0+q);let Me=i.get(me);if(me.version!==Me.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let he=ot.getPrimaries(ot.workingColorSpace),Be=M.colorSpace===Ai?null:ot.getPrimaries(M.colorSpace),je=M.colorSpace===Ai||he===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=v(M.image,!1,s.maxTextureSize);ee=ze(M,ee);let _e=r.convert(M.format,M.colorSpace),N=r.convert(M.type),te=w(M.internalFormat,_e,N,M.normalized,M.colorSpace,M.isVideoTexture);ke(oe,M);let $,xe=M.mipmaps,fe=M.isVideoTexture!==!0,ge=Me.__version===void 0||ne===!0,Fe=me.dataReady,Qe=A(M,ee);if(M.isDepthTexture)te=x(M.format===Ti,M.type),ge&&(fe?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,_e,N,null));else if(M.isDataTexture)if(xe.length>0){fe&&ge&&t.texStorage2D(n.TEXTURE_2D,Qe,te,xe[0].width,xe[0].height);for(let he=0,Be=xe.length;he<Be;he++)$=xe[he],fe?Fe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,$.width,$.height,_e,N,$.data):t.texImage2D(n.TEXTURE_2D,he,te,$.width,$.height,0,_e,N,$.data);M.generateMipmaps=!1}else fe?(ge&&t.texStorage2D(n.TEXTURE_2D,Qe,te,ee.width,ee.height),Fe&&ce(M,ee,_e,N)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,_e,N,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,te,xe[0].width,xe[0].height,ee.depth);for(let he=0,Be=xe.length;he<Be;he++)if($=xe[he],M.format!==$n)if(_e!==null)if(fe){if(Fe)if(M.layerUpdates.size>0){let je=vh($.width,$.height,M.format,M.type);for(let we of M.layerUpdates){let xt=$.data.subarray(we*je/$.data.BYTES_PER_ELEMENT,(we+1)*je/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,we,$.width,$.height,1,_e,xt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,$.width,$.height,ee.depth,_e,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,te,$.width,$.height,ee.depth,0,$.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,$.width,$.height,ee.depth,_e,N,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,te,$.width,$.height,ee.depth,0,_e,N,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&ge&&t.texStorage2D(n.TEXTURE_2D,Qe,te,xe[0].width,xe[0].height);for(let he=0,Be=xe.length;he<Be;he++)$=xe[he],M.format!==$n?_e!==null?fe?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,$.width,$.height,_e,$.data):t.compressedTexImage2D(n.TEXTURE_2D,he,te,$.width,$.height,0,$.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Fe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,$.width,$.height,_e,N,$.data):t.texImage2D(n.TEXTURE_2D,he,te,$.width,$.height,0,_e,N,$.data)}else if(M.isDataArrayTexture)if(fe){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,te,ee.width,ee.height,ee.depth),Fe)if(M.layerUpdates.size>0){let he=vh(ee.width,ee.height,M.format,M.type);for(let Be of M.layerUpdates){let je=ee.data.subarray(Be*he/ee.data.BYTES_PER_ELEMENT,(Be+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,_e,N,je)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,N,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,_e,N,ee.data);else if(M.isData3DTexture)fe?(ge&&t.texStorage3D(n.TEXTURE_3D,Qe,te,ee.width,ee.height,ee.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,N,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,_e,N,ee.data);else if(M.isFramebufferTexture){if(ge)if(fe)t.texStorage2D(n.TEXTURE_2D,Qe,te,ee.width,ee.height);else{let he=ee.width,Be=ee.height;for(let je=0;je<Qe;je++)t.texImage2D(n.TEXTURE_2D,je,te,he,Be,0,_e,N,null),he>>=1,Be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let he=n.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ee.parentNode!==he){he.appendChild(ee),f.add(M),he.onpaint=Be=>{let je=Be.changedElements;for(let we of f)je.includes(we.image)&&(we.needsUpdate=!0)},he.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let je=n.RGBA,we=n.RGBA,xt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,we,xt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(fe&&ge){let he=qe(xe[0]);t.texStorage2D(n.TEXTURE_2D,Qe,te,he.width,he.height)}for(let he=0,Be=xe.length;he<Be;he++)$=xe[he],fe?Fe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,_e,N,$):t.texImage2D(n.TEXTURE_2D,he,te,_e,N,$);M.generateMipmaps=!1}else if(fe){if(ge){let he=qe(ee);t.texStorage2D(n.TEXTURE_2D,Qe,te,he.width,he.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,N,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,_e,N,ee);S(M)&&M.mipmapsAutoUpdate===!0&&_(oe),Me.__version=me.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ae(R,M,q){if(M.image.length!==6)return;let oe=Ve(R,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let me=i.get(ne);if(ne.version!==me.__version||oe===!0){t.activeTexture(n.TEXTURE0+q);let Me=ot.getPrimaries(ot.workingColorSpace),j=M.colorSpace===Ai?null:ot.getPrimaries(M.colorSpace),ee=M.colorSpace===Ai||Me===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,te=[];for(let we=0;we<6;we++)!_e&&!N?te[we]=v(M.image[we],!0,s.maxCubemapSize):te[we]=N?M.image[we].image:M.image[we],te[we]=ze(M,te[we]);let $=te[0],xe=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),ge=w(M.internalFormat,xe,fe,M.normalized,M.colorSpace),Fe=M.isVideoTexture!==!0,Qe=me.__version===void 0||oe===!0,he=ne.dataReady,Be=A(M,$);ke(n.TEXTURE_CUBE_MAP,M);let je;if(M.isDepthTexture){if(ge=x(M.format===Ti,M.type),Qe)if(Fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,$.width,$.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,$.width,$.height,0,xe,fe,null)}else if(_e){Fe&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ge,$.width,$.height);for(let we=0;we<6;we++){je=te[we].mipmaps;for(let xt=0;xt<je.length;xt++){let Kt=je[xt];M.format!==$n?xe!==null?Fe?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,0,0,Kt.width,Kt.height,xe,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,ge,Kt.width,Kt.height,0,Kt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,0,0,Kt.width,Kt.height,xe,fe,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,ge,Kt.width,Kt.height,0,xe,fe,Kt.data)}}}else{if(je=M.mipmaps,Fe&&Qe){je.length>0&&Be++;let we=qe(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ge,we.width,we.height)}for(let we=0;we<6;we++)if(N){Fe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,te[we].width,te[we].height,xe,fe,te[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,te[we].width,te[we].height,0,xe,fe,te[we].data);for(let xt=0;xt<je.length;xt++){let Ni=je[xt].image[we].image;Fe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,0,0,Ni.width,Ni.height,xe,fe,Ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,ge,Ni.width,Ni.height,0,xe,fe,Ni.data)}}else{Fe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,xe,fe,te[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,xe,fe,te[we]);for(let xt=0;xt<je.length;xt++){let Kt=je[xt];Fe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,0,0,xe,fe,Kt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,ge,xe,fe,Kt.image[we])}}}S(M)&&M.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),me.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pe(R,M,q,oe,ne,me){let Me=r.convert(q.format,q.colorSpace),j=r.convert(q.type),ee=w(q.internalFormat,Me,j,q.normalized,q.colorSpace),_e=i.get(M),N=i.get(q);if(N.__renderTarget=M,!_e.__hasExternalTextures){let te=Math.max(1,M.width>>me),$=Math.max(1,M.height>>me);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,ee,te,$,M.depth,0,Me,j,null):t.texImage2D(ne,me,ee,te,$,0,Me,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ye(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ne,N.__webglTexture,0,Mt(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ne,N.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(R,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let oe=M.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,me=x(M.stencilBuffer,ne),Me=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(M),me,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(M),me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,R)}else{let oe=M.textures;for(let ne=0;ne<oe.length;ne++){let me=oe[ne],Me=r.convert(me.format,me.colorSpace),j=r.convert(me.type),ee=w(me.internalFormat,Me,j,me.normalized,me.colorSpace);ye(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(M),ee,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(M),ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(R,M,q){let oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(M.depthTexture);ne.__renderTarget=M;let me=oe?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||me.width!==M.width||me.height!==M.height)&&(me.width=M.width,me.height=M.height,M.depthTexture.needsUpdate=!0),oe?le(M.depthTexture,0):ie(M.depthTexture,0);let Me=ne.__webglTexture,j=Mt(M),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,_e=M.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===yi)ye(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ee,Me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ee,Me,0);else if(M.depthTexture.format===Ti)ye(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ee,Me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ee,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(R){let M=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=oe}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)Ie(M.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Ie(M.__webglFramebuffer[0],R,0):Ie(M.__webglFramebuffer,R,0);else if(q){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=n.createRenderbuffer(),He(M.__webglDepthbuffer[oe],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),He(M.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(R,M,q){let oe=i.get(R);M!==void 0&&pe(oe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&$e(R)}function ut(R){let M=R.texture,q=i.get(R),oe=i.get(M);R.addEventListener("dispose",D),F(R);let ne=R.textures,me=R.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=M.version,a.memory.textures++),me){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let ee=0;ee<M.mipmaps.length;ee++)q.__webglFramebuffer[j][ee]=n.createFramebuffer()}else q.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)q.__webglFramebuffer[j]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Me)for(let j=0,ee=ne.length;j<ee;j++){let _e=i.get(ne[j]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ye(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let ee=ne[j];q.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let _e=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),te=w(ee.internalFormat,_e,N,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),$=Mt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,q.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),He(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),ke(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)pe(q.__webglFramebuffer[j][ee],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else pe(q.__webglFramebuffer[j],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(M)?_(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let j=0,ee=ne.length;j<ee;j++){let _e=ne[j],N=i.get(_e),te=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),ke(te,_e),pe(q.__webglFramebuffer,R,_e,n.COLOR_ATTACHMENT0+j,te,0),S(_e)&&_(te)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),ke(j,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)pe(q.__webglFramebuffer[ee],R,M,n.COLOR_ATTACHMENT0,j,ee);else pe(q.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,j,0);S(M)?_(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&$e(R)}function z(R){let M=R.textures;for(let q=0,oe=M.length;q<oe;q++){let ne=M[q];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let me=b(R),Me=i.get(ne).__webglTexture;t.bindTexture(me,Me),_(me),t.unbindTexture()}}}let Gt=[];function it(R){if(R.samples>0){if(ye(R)===!1){let M=R.textures,q=R.width,oe=R.height,ne=n.COLOR_BUFFER_BIT,me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),j=M.length>1;if(j)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let N=i.get(M[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,q,oe,0,0,q,oe,ne,n.NEAREST),l===!0&&(Gt.length=0,Gt.push(n.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Gt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let N=i.get(M[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Mt(R){return Math.min(s.maxSamples,R.samples)}function ye(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ut(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function ze(R,M){let q=R.colorSpace,oe=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Lr&&q!==Ai&&(ot.getTransfer(q)===gt?(oe!==$n||ne!==An)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",q)),M}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=Z,this.setTexture2D=ie,this.setTexture2DArray=se,this.setTexture3D=be,this.setTextureCube=le,this.rebindTextures=st,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=G}function zv(n,e){function t(i,s=Ai){let r,a=ot.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===$o)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===th)return n.BYTE;if(i===nh)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===Jo)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===ah)return n.RGB;if(i===$n)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===la)return n.RED;if(i===jo)return n.RED_INTEGER;if(i===$i)return n.RG;if(i===Qo)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===da)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===fa||i===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===al)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ll)return r.COMPRESSED_R11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fa)return r.COMPRESSED_RG11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===yl||i===Ml||i===Sl||i===bl||i===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Rl||i===pa||i===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:Gv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",p=new Dh,g={},v=t.getContextAttributes(),S=null,_=null,b=[],w=[],x=new ue,A=null,F=null,C=new yn;C.viewport=new Et;let I=new yn;I.viewport=new Et;let D=[C,I],B=new Wo,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ie=b[W];return ie===void 0&&(ie=new er,b[W]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(W){let ie=b[W];return ie===void 0&&(ie=new er,b[W]=ie),ie.getGripSpace()},this.getHand=function(W){let ie=b[W];return ie===void 0&&(ie=new er,b[W]=ie),ie.getHandSpace()};function H(W){let ie=w.indexOf(W.inputSource);if(ie===-1)return;let se=b[ie];se!==void 0&&(se.update(W.inputSource,W.frame,c||a),se.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let W=0;W<b.length;W++){let ie=w[W];ie!==null&&(w[W]=null,b[W].disconnect(ie))}P=null,G=null,p.reset();for(let W in g)delete g[W];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,_=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),F!==null){let W=F.camera;W.fov=F.fov,W.zoom=F.zoom,W.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,be=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?Ti:yi,be=v.stencil?Ss:Zn);let Ce={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:$n,type:An,depthTexture:new Si(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Pn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:An,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(W){for(let ie=0;ie<W.removed.length;ie++){let se=W.removed[ie],be=w.indexOf(se);be>=0&&(w[be]=null,b[be].disconnect(se))}for(let ie=0;ie<W.added.length;ie++){let se=W.added[ie],be=w.indexOf(se);if(be===-1){for(let Ce=0;Ce<b.length;Ce++)if(Ce>=w.length){w.push(se),be=Ce;break}else if(w[Ce]===null){w[Ce]=se,be=Ce;break}if(be===-1)break}let le=b[be];le&&le.connect(se)}}function E(W,ie){ie===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ie.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ie=W.near,se=W.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(se=p.depthFar)),B.near=I.near=C.near=ie,B.far=I.far=C.far=se,(P!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,G=B.far),B.layers.mask=W.layers.mask|6,C.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let be=W.parent,le=B.cameras;E(B,be);for(let Ce=0;Ce<le.length;Ce++)E(le[Ce],be);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&W.isPerspectiveCamera&&(F={camera:W,fov:W.fov,zoom:W.zoom}),U(W,B,be)};function U(W,ie,se){se===null?W.matrix.copy(ie.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(ie.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ks*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(W){return g[W]};let L=null;function Z(W,ie){if(h=ie.getViewerPose(c||a),m=ie,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let be=!1;se.length!==B.cameras.length&&(B.cameras.length=0,be=!0);for(let Re=0;Re<se.length;Re++){let ke=se[Re],Ve=null;if(d!==null)Ve=d.getViewport(ke);else{let ce=f.getViewSubImage(u,ke);Ve=ce.viewport,Re===0&&(e.setRenderTargetTextures(_,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(_))}let K=D[Re];K===void 0&&(K=new yn,K.layers.enable(Re),K.viewport=new Et,D[Re]=K),K.matrix.fromArray(ke.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ke.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Re===0&&(B.matrix.copy(K.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),be===!0&&B.cameras.push(K)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Re=f.getDepthInformation(se[0]);Re&&Re.isValid&&Re.texture&&p.init(Re,s.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Re=0;Re<se.length;Re++){let ke=se[Re].camera;if(ke){let Ve=g[ke];Ve||(Ve=new Gr,g[ke]=Ve);let K=f.getCameraImage(ke);Ve.sourceTexture=K}}}}for(let se=0;se<b.length;se++){let be=w[se],le=b[se];be!==null&&le!==void 0&&le.update(be,ie,c||a)}L&&L(W,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}let re=new xf;re.setAnimationLoop(Z),this.setAnimationLoop=function(W){L=W},this.dispose=function(){}}},Hv=new wt,Cf=new Ye;Cf.set(-1,0,0,0,1,0,0,0,1);function Wv(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,gh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===bn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===bn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,_=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xv(n,e,t,i){let s={},r={};function a(v,S){let _=S.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,S){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",p));let b=S.program;i.updateUBOMapping(v,b);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=n.createBuffer(),_=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],_=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,x=_.length;w<x;w++){let A=_[w];if(Array.isArray(A))for(let F=0,C=A.length;F<C;F++)h(A[F],w,F,b);else h(A,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,_,b){if(u(v,S,_,b)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let A=0;for(let F=0;F<x.length;F++){let C=x[F],I=y(C,!0);f(C,v.__data,A),A+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function u(v,S,_,b){let w=v.value,x=S+"_"+_;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let A=b[x],F=!1;for(let C=0;C<w.length;C++)d(w[C],A,C)===!0&&(F=!0);return F}return d(w,b,x)}function d(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let b=S[_];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let S=v.uniforms,_=0,b=16;for(let x=0,A=S.length;x<A;x++){let F=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,I=F.length;C<I;C++){let D=F[C],B=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[x])||Array.isArray(D.value),G=_;for(let V=0,Q=B.length;V<Q;V++){let E=B[V],U=y(E,P),L=_%b,Z=L%U.boundary,re=L+Z;_+=Z,re!==0&&b-re<U.storage&&(_+=b-re),V===0&&(G=_),_+=U.storage}let H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((_-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function y(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let S=v.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Yv(){return ai===null&&(ai=new ii(qv,16,16,$i,Jn),ai.name="DFG_LUT",ai.minFilter=Lt,ai.magFilter=Lt,ai.wrapS=ei,ai.wrapT=ei,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Nl=class{constructor(e={}){let{canvas:t=Fd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=An}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=d,p=new Set([el,Qo,jo]),g=new Set([An,Zn,ur,Ss,$o,Ko]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,w=null,x=[],A=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,D=null,B=null,P=null,G=null;this._outputColorSpace=bt;let H=0,V=0,Q=null,E=-1,U=null,L=new Et,Z=new Et,re=null,W=new Je(0),ie=0,se=t.width,be=t.height,le=1,Ce=null,Xe=null,Re=new Et(0,0,se,be),ke=new Et(0,0,se,be),Ve=!1,K=new Wi,ce=new So,de=!1,Ae=!1,pe=new wt,He=new k,Ie=new Et,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ut(){return Q===null?le:1}let z=i;function Gt(T,O){return t.getContext(T,O)}let it,Mt,ye,Ut,ze,qe,R,M,q,oe,ne,me,Me,j,ee,_e,N,te,$,xe,fe,ge,Fe;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let O="webgl2";if(z=Gt(O,T),z===null)throw Gt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(T){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",we,!1),We("WebGLRenderer: "+T.message),T}function Qe(){it=new sx(z),it.init(),fe=new zv(z,it),Mt=new Y_(z,it,e,fe),ye=new Bv(z,it),Mt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),B=z.createFramebuffer(),P=z.createFramebuffer(),G=z.createFramebuffer(),Ut=new ox(z),ze=new wv,qe=new kv(z,it,ye,ze,Mt,fe,Ut),R=new ix(C),M=new c0(z),ge=new X_(z,M),q=new rx(z,M,Ut,ge),oe=new cx(z,q,M,ge,Ut),te=new lx(z,Mt,qe),ee=new Z_(ze),ne=new bv(C,R,it,Mt,ge,ee),me=new Wv(C,ze),Me=new Av,j=new Lv(it),N=new W_(C,R,ye,oe,m,l),_e=new Ov(C,oe,Mt),Fe=new Xv(z,Ut,Mt,ye),$=new q_(z,it,Ut),xe=new ax(z,it,Ut),Ut.programs=ne.programs,C.capabilities=Mt,C.extensions=it,C.properties=ze,C.renderLists=Me,C.shadowMap=_e,C.state=ye,C.info=Ut}y!==An&&(F=new ux(y,t.width,t.height,o,s,r));let he=new Nh(C,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(se,be,!1))},this.getSize=function(T){return T.set(se,be)},this.setSize=function(T,O,J=!0){if(he.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}se=T,be=O,t.width=Math.floor(T*le),t.height=Math.floor(O*le),J===!0&&(t.style.width=T+"px",t.style.height=O+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(se*le,be*le).floor()},this.setDrawingBufferSize=function(T,O,J){se=T,be=O,le=J,t.width=Math.floor(T*J),t.height=Math.floor(O*J),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(y===An){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,O,J,X){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,O,J,X),ye.viewport(L.copy(Re).multiplyScalar(ut()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,O,J,X){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,O,J,X),ye.scissor(Z.copy(ke).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(T){ye.setScissorTest(Ve=T)},this.setOpaqueSort=function(T){Ce=T},this.setTransparentSort=function(T){Xe=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,J=!0){let X=0;if(T){let Y=!1;if(Q!==null){let Se=Q.texture.format;Y=p.has(Se)}if(Y){let Se=Q.texture.type,Le=g.has(Se),ve=N.getClearColor(),Ee=N.getClearAlpha(),Ue=ve.r,Ze=ve.g,rt=ve.b;Le?(v[0]=Ue,v[1]=Ze,v[2]=rt,v[3]=Ee,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=Ue,S[1]=Ze,S[2]=rt,S[3]=Ee,z.clearBufferiv(z.COLOR,0,S))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),Me.dispose(),j.dispose(),qe.dispose(),ze.dispose(),R.dispose(),oe.dispose(),q.dispose(),ge.dispose(),Fe.dispose(),ne.dispose(),he.dispose(),he.removeEventListener("sessionstart",du),he.removeEventListener("sessionend",fu),rs.stop()};function Be(T){T.preventDefault(),uh("WebGLRenderer: Context Lost."),I=!0}function je(){uh("WebGLRenderer: Context Restored."),I=!1;let T=Ut.autoReset,O=_e.enabled,J=_e.autoUpdate,X=_e.needsUpdate,Y=_e.type;Qe(),Ut.autoReset=T,_e.enabled=O,_e.autoUpdate=J,_e.needsUpdate=X,_e.type=Y}function we(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){let O=T.target;O.removeEventListener("dispose",xt),Kt(O)}function Kt(T){Ni(T),ze.remove(T)}function Ni(T){let O=ze.get(T).programs;O!==void 0&&(O.forEach(function(J){ne.releaseProgram(J)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,J,X,Y,Se){O===null&&(O=$e);let Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=Bp(T,O,J,X,Y);ye.setMaterial(X,Le);let Ee=J.index,Ue=1;if(X.wireframe===!0){if(Ee=q.getWireframeAttribute(J),Ee===void 0)return;Ue=2}let Ze=J.drawRange,rt=J.attributes.position,De=Ze.start*Ue,at=(Ze.start+Ze.count)*Ue;Se!==null&&(De=Math.max(De,Se.start*Ue),at=Math.min(at,(Se.start+Se.count)*Ue)),Ee!==null?(De=Math.max(De,0),at=Math.min(at,Ee.count)):rt!=null&&(De=Math.max(De,0),at=Math.min(at,rt.count));let Vt=at-De;if(Vt<0||Vt===1/0)return;ge.setup(Y,X,ve,J,Ee);let At,St=$;if(Ee!==null&&(At=M.get(Ee),St=xe,St.setIndex(At)),Y.isMesh)X.wireframe===!0?(ye.setLineWidth(X.wireframeLinewidth*ut()),St.setMode(z.LINES)):St.setMode(z.TRIANGLES);else if(Y.isLine){let ln=X.linewidth;ln===void 0&&(ln=1),ye.setLineWidth(ln*ut()),Y.isLineSegments?St.setMode(z.LINES):Y.isLineLoop?St.setMode(z.LINE_LOOP):St.setMode(z.LINE_STRIP)}else Y.isPoints?St.setMode(z.POINTS):Y.isSprite&&St.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(it.get("WEBGL_multi_draw"))St.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ln=Y._multiDrawStarts,Ne=Y._multiDrawCounts,vn=Y._multiDrawCount,pt=Ee?M.get(Ee).bytesPerElement:1,as=ze.get(X).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)as.setValue(z,"_gl_DrawID",cn),St.render(ln[cn]/pt,Ne[cn])}else if(Y.isInstancedMesh)St.renderInstances(De,Vt,Y.count);else if(J.isInstancedBufferGeometry){let ln=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,ln);St.renderInstances(De,Vt,Ne)}else St.render(De,Vt)};function uu(T,O,J,X){D!==null&&T.isNodeMaterial&&D.setObject(X,T),de===!0&&ee.setState(T,J,!1),T.transparent===!0&&T.side===si&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,Mr(T,O,X),T.side=Ji,T.needsUpdate=!0,Mr(T,O,X),T.side=si):Mr(T,O,X)}this.compile=function(T,O,J=null){J===null&&(J=T),D!==null&&D.renderStart(T,O,J),w=j.get(J),w.init(O),A.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Ae=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Ae),de===!0&&ee.setGlobalState(this.clippingPlanes,O),D!==null&&_e.render(w.state.shadowsArray,J,O);let X=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Se=Y.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let ve=Se[Le];uu(ve,J,O,Y),X.add(ve)}else uu(Se,J,O,Y),X.add(Se)}),w=A.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(T,O,J=null){let X=this.compile(T,O,J);return new Promise(Y=>{function Se(){if(X.forEach(function(Le){let Ee=ze.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&X.delete(Le)}),X.size===0){Y(T);return}setTimeout(Se,10)}it.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let rc=null;function Fp(T){rc&&rc(T)}function du(){rs.stop()}function fu(){rs.start()}let rs=new xf;rs.setAnimationLoop(Fp),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(T){rc=T,he.setAnimationLoop(T),T===null?rs.stop():rs.start()},he.addEventListener("sessionstart",du),he.addEventListener("sessionend",fu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(T,O);let J=he.enabled===!0&&he.isPresenting===!0,X=F!==null&&(Q===null||J)&&F.begin(C,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,Q),w=j.get(T,A.length),w.init(O),w.state.textureUnits=qe.getTextureUnits(),A.push(w),pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ce.setFromArrayCamera(O):K.setFromProjectionMatrix(pe,On,O.reversedDepth),Ae=this.localClippingEnabled,de=ee.init(this.clippingPlanes,Ae),b=Me.get(T,x.length),b.init(),x.push(b),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Le=C.xr.getDepthSensingMesh();Le!==null&&ac(Le,O,-1/0,C.sortObjects)}ac(T,O,0,C.sortObjects),b.finish(),D!==null&&D.updateLights(w.state.lightsArray),C.sortObjects===!0&&b.sort(Ce,Xe),st=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,st&&N.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),de===!0&&ee.beginShadows();let Y=w.state.shadowsArray;if(_e.render(Y,T,O),de===!0&&ee.endShadows(),(X&&F.hasRenderPass())===!1){let Le=b.opaque,ve=b.transmissive;if(w.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(ve.length>0)for(let Ue=0,Ze=Ee.length;Ue<Ze;Ue++){let rt=Ee[Ue];mu(Le,ve,T,rt)}st&&N.render(T);for(let Ue=0,Ze=Ee.length;Ue<Ze;Ue++){let rt=Ee[Ue];pu(b,T,rt,rt.viewport)}}else ve.length>0&&mu(Le,ve,T,O),st&&N.render(T),pu(b,T,O)}Q!==null&&V===0&&(qe.updateMultisampleRenderTarget(Q),qe.updateRenderTargetMipmap(Q)),X&&F.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),ge.resetDefaultState(),E=-1,U=null,A.pop(),A.length>0?(w=A[A.length-1],qe.setTextureUnits(w.state.textureUnits),de===!0&&ee.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,D!==null&&D.renderEnd()};function ac(T,O,J,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Le=O.isArrayCamera?ce:K;if(!T.frustumCulled||T.intersectsFrustum(Le)){X&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let ve=oe.update(T),Ee=T.material;Ee.visible&&b.push(T,ve,Ee,J,Ie.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Le=O.isArrayCamera?ce:K;if(!T.frustumCulled||T.intersectsFrustum(Le)){let ve=oe.update(T),Ee=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ie.copy(ve.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Ee)){let Ue=ve.groups;for(let Ze=0,rt=Ue.length;Ze<rt;Ze++){let De=Ue[Ze],at=Ee[De.materialIndex];at&&at.visible&&b.push(T,ve,at,J,Ie.z,De,O)}}else Ee.visible&&b.push(T,ve,Ee,J,Ie.z,null,O)}}}let Se=T.children;for(let Le=0,ve=Se.length;Le<ve;Le++)ac(Se[Le],O,J,X)}function pu(T,O,J,X){let{opaque:Y,transmissive:Se,transparent:Le}=T;w.setupLightsView(J),de===!0&&ee.setGlobalState(C.clippingPlanes,J),X&&ye.viewport(L.copy(X)),Y.length>0&&Ua(Y,O,J),Se.length>0&&Ua(Se,O,J),Le.length>0&&Ua(Le,O,J),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function mu(T,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let De=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Pn(1,1,{generateMipmaps:!0,type:De?Jn:An,minFilter:Dn,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Se=w.state.transmissionRenderTarget[X.id],Le=X.viewport||L;Se.setSize(Le.z*C.transmissionResolutionScale,Le.w*C.transmissionResolutionScale);let ve=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ue=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(W),ie=C.getClearAlpha(),ie<1&&C.setClearColor(16777215,.5),C.clear(),st&&N.render(J);let Ze=C.toneMapping;C.toneMapping=ri;let rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),de===!0&&ee.setGlobalState(C.clippingPlanes,X),Ua(T,J,X),qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se),it.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let at=0,Vt=O.length;at<Vt;at++){let At=O[at],{object:St,geometry:ln,material:Ne,group:vn}=At;if(Ne.side===si&&St.layers.test(X.layers)){let pt=Ne.side;Ne.side=bn,Ne.needsUpdate=!0,gu(St,J,X,ln,Ne,vn),Ne.side=pt,Ne.needsUpdate=!0,De=!0}}De===!0&&(qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se))}C.setRenderTarget(ve,Ee,Ue),C.setClearColor(W,ie),rt!==void 0&&(X.viewport=rt),C.toneMapping=Ze}function Ua(T,O,J){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Se=T.length;Y<Se;Y++){let Le=T[Y],{object:ve,geometry:Ee,group:Ue}=Le,Ze=Le.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),ve.layers.test(J.layers)&&gu(ve,O,J,Ee,Ze,Ue)}}function gu(T,O,J,X,Y,Se){D!==null&&Y.isNodeMaterial&&D.setObject(T,Y),T.onBeforeRender(C,O,J,X,Y,Se),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(C,O,J,X,T,Se),Y.transparent===!0&&Y.side===si&&Y.forceSinglePass===!1?(Y.side=bn,Y.needsUpdate=!0,C.renderBufferDirect(J,O,X,Y,T,Se),Y.side=Ji,Y.needsUpdate=!0,C.renderBufferDirect(J,O,X,Y,T,Se),Y.side=si):C.renderBufferDirect(J,O,X,Y,T,Se),T.onAfterRender(C,O,J,X,Y,Se)}function _u(T){let O=0;for(let J of T)J.texture!==null&&O++;return O}function Mr(T,O,J){O.isScene!==!0&&(O=$e);let X=ze.get(T),Y=w.state.lights,Se=w.state.shadowsArray,Le=Y.state.version,ve=ne.getParameters(T,Y.state,Se,O,J,w.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(ve),Ue=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=R.get(T.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",xt),Ue=new Map,X.programs=Ue,X.programVariants=new Map);let rt=Ue.get(Ee);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Le)return vu(T,ve),rt}else ve.uniforms=ne.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,J,ve),T.onBeforeCompile(ve,C),rt=ne.acquireProgram(ve,Ee),Ue.set(Ee,rt),X.uniforms=ve.uniforms;let De=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=ee.uniform),vu(T,ve),X.needsLights=zp(T),X.lightsStateVersion=Le,X.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.lightProbe.value=Y.state.probe,De.sunLights.value=Y.state.sun,De.sunLightShadows.value=Y.state.sunShadow,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.sunShadowMatrix.value=Y.state.sunShadowMatrix,De.sunShadowCascade.value=Y.state.sunShadowCascade,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=_u(w.state.lightProbeGridArray),X.currentProgram=rt,X.uniformsList=null,rt}function Op(T,O,J,X,Y){let Se=ze.get(T),Le=Se.currentProgram.id+","+X+","+Y,ve=Se.programVariants.get(Le);return ve===void 0?(ve=Mr(T,O,J),Se.programVariants.set(Le,ve)):(Se.currentProgram=ve,Se.uniformsList=null,Se.outputColorSpace=X,Se.toneMapping=Y),ve}function xu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function vu(T,O){let J=ze.get(T);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Bp(T,O,J,X,Y){O.isScene!==!0&&(O=$e),qe.resetTextureUnits();let Se=O.fog,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,ve=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ot.workingColorSpace,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ue=R.get(X.envMap||Le,Ee),Ze=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,rt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,Vt=!!J.morphAttributes.color,At=ri;X.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(At=C.toneMapping);let St=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ln=St!==void 0?St.length:0,Ne=ze.get(X),vn=w.state.lights;if(de===!0&&(Ae===!0||T!==U)){let Pt=T===U&&X.id===E;ee.setState(X,T,Pt)}let pt=!1,as=!1;X.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==vn.state.version||Y.isBatchedMesh&&Ne.batching===!1||!Y.isBatchedMesh&&Ne.batching===!0||Y.isBatchedMesh&&Ne.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ne.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ne.instancing===!1||!Y.isInstancedMesh&&Ne.instancing===!0||Y.isSkinnedMesh&&Ne.skinning===!1||!Y.isSkinnedMesh&&Ne.skinning===!0||Y.isInstancedMesh&&Ne.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ne.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ne.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ne.instancingMorph===!1&&Y.morphTexture!==null||Ne.envMap!==Ue||X.fog===!0&&Ne.fog!==Se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==rt||Ne.morphTargets!==De||Ne.morphNormals!==at||Ne.morphColors!==Vt||Ne.morphTargetsCount!==ln||Ne.numLightProbeGrids!==_u(w.state.lightProbeGridArray)?pt=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==At)&&(as=!0):(pt=!0,Ne.__version=X.version);let cn=Ne.currentProgram;(pt===!0||as===!0)&&(cn=as===!0?Op(X,O,Y,ve,At):Mr(X,O,Y),D&&X.isNodeMaterial&&D.onUpdateProgram(X,cn,Ne));let Fa=!1,Ui=!1,os=!1,ht=cn.getUniforms(),sn=Ne.uniforms;if(ye.useProgram(cn.program)&&(Fa=!0,Ui=!0,os=!0),X.id!==E&&(E=X.id,Ui=!0),Fa||U!==T){ye.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",T.projectionMatrix),ht.setValue(z,"viewMatrix",T.matrixWorldInverse);let jt=ht.map.cameraPosition;jt!==void 0&&jt.setValue(z,He.setFromMatrixPosition(T.matrixWorld)),Mt.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),U!==T&&(U=T,Ui=!0,os=!0)}if(Ne.needsLights&&(vn.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",vn.state.sunShadowMap,qe),vn.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,qe),vn.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",vn.state.spotShadowMap,qe),vn.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",vn.state.pointShadowMap,qe)),Y.isSkinnedMesh){ht.setOptional(z,Y,"bindMatrix"),ht.setOptional(z,Y,"bindMatrixInverse");let Pt=Y.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ht.setValue(z,"boneTexture",Pt.boneTexture,qe))}Y.isBatchedMesh&&(ht.setOptional(z,Y,"batchingTexture"),ht.setValue(z,"batchingTexture",Y._matricesTexture,qe),ht.setOptional(z,Y,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",Y._indirectTexture,qe),ht.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",Y._colorsTexture,qe));let Vn=J.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&te.update(Y,J,cn),(Ui||Ne.receiveShadow!==Y.receiveShadow)&&(Ne.receiveShadow=Y.receiveShadow,ht.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(sn.envMapIntensity.value=O.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Yv()),Ui){if(ht.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ne.needsLights&&kp(sn,os),Se&&X.fog===!0&&me.refreshFogUniforms(sn,Se),me.refreshMaterialUniforms(sn,X,le,be,w.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Pt=_,jt=0;for(let fi of w.state.lightProbeGridArray)fi.texture!==null&&(Pt.textures[jt]=fi.texture,Pt.min[jt]=fi.boundingBox.min,Pt.max[jt]=fi.boundingBox.max,Pt.resolution[jt]=fi.resolution,jt++);for(let fi in Pt)Pt[fi].length=jt;sn.probesSH.value=Pt.textures,sn.probesMin.value=Pt.min,sn.probesMax.value=Pt.max,sn.probesResolution.value=Pt.resolution}dr.upload(z,xu(Ne),sn,qe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(dr.upload(z,xu(Ne),sn,qe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(z,"center",Y.center),ht.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ht.setValue(z,"normalMatrix",Y.normalMatrix),ht.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Pt=X.uniformsGroups;for(let jt=0,fi=Pt.length;jt<fi;jt++){let Mu=Pt[jt];Fe.update(Mu,cn),Fe.bind(Mu,cn)}}return cn}function kp(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function zp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,O,J){let X=ze.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=O,ze.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let J=ze.get(T);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,J=0){Q=T,H=O,V=J;let X=null,Y=!1,Se=!1;if(T){let ve=ze.get(T);if(ve.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),L.copy(T.viewport),Z.copy(T.scissor),re=T.scissorTest,ye.viewport(L),ye.scissor(Z),ye.setScissorTest(re),E=-1;return}else if(ve.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(ve.__hasExternalTextures)qe.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ze=T.depthTexture;if(ve.__boundDepthTexture!==Ze){if(Ze!==null&&ze.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}let Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let Ue=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[O])?X=Ue[O][J]:X=Ue[O],Y=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?X=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?X=Ue[J]:X=Ue,L.copy(T.viewport),Z.copy(T.scissor),re=T.scissorTest}else L.copy(Re).multiplyScalar(le).floor(),Z.copy(ke).multiplyScalar(le).floor(),re=Ve;if(J!==0&&(X=B),ye.bindFramebuffer(z.FRAMEBUFFER,X)&&ye.drawBuffers(T,X),ye.viewport(L),ye.scissor(Z),ye.setScissorTest(re),Y){let ve=ze.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,J)}else if(Se){let ve=O;for(let Ee=0;Ee<T.textures.length;Ee++){let Ue=ze.get(T.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,Ue.__webglTexture,J,ve)}}else if(T!==null&&J!==0){let ve=ze.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,J)}E=-1};function yu(T){let O=ze.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Mt.textureFormatReadable(T.format),O.__typeReadable=Mt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,J,X,Y,Se,Le,ve=0){if(!(T&&T.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ye.bindFramebuffer(z.FRAMEBUFFER,Ee);try{let Ue=T.textures[ve],Ze=Ue.format,rt=Ue.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let De=yu(Ue);if(De.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&J>=0&&J<=T.height-Y&&z.readPixels(O,J,X,Y,fe.convert(Ze),fe.convert(rt),Se)}finally{let Ue=Q!==null?ze.get(Q).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,O,J,X,Y,Se,Le,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(O>=0&&O<=T.width-X&&J>=0&&J<=T.height-Y){ye.bindFramebuffer(z.FRAMEBUFFER,Ee);let Ue=T.textures[ve],Ze=Ue.format,rt=Ue.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let De=yu(Ue);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,at),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(O,J,X,Y,fe.convert(Ze),fe.convert(rt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Vt=Q!==null?ze.get(Q).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,Vt);let At=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bd(z,At,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,at),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(at),z.deleteSync(At),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,J=0){let X=Math.pow(2,-J),Y=Math.floor(T.image.width*X),Se=Math.floor(T.image.height*X),Le=O!==null?O.x:0,ve=O!==null?O.y:0;qe.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Le,ve,Y,Se),ye.unbindTexture()},this.copyTextureToTexture=function(T,O,J=null,X=null,Y=0,Se=0){let Le,ve,Ee,Ue,Ze,rt,De,at,Vt,At=T.isCompressedTexture?T.mipmaps[Se]:T.image;if(J!==null)Le=J.max.x-J.min.x,ve=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Ue=J.min.x,Ze=J.min.y,rt=J.isBox3?J.min.z:0;else{let ht=Math.pow(2,-Y);Le=Math.floor(At.width*ht),ve=Math.floor(At.height*ht),T.isDataArrayTexture?Ee=At.depth:T.isData3DTexture?Ee=Math.floor(At.depth*ht):Ee=1,Ue=0,Ze=0,rt=0}X!==null?(De=X.x,at=X.y,Vt=X.z):(De=0,at=0,Vt=0);let St=fe.convert(O.format),ln=fe.convert(O.type),Ne;O.isData3DTexture?(qe.setTexture3D(O,0),Ne=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Ne=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Ne=z.TEXTURE_2D),ye.activeTexture(z.TEXTURE0),ye.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ye.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ye.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let vn=ye.getParameter(z.UNPACK_ROW_LENGTH),pt=ye.getParameter(z.UNPACK_IMAGE_HEIGHT),as=ye.getParameter(z.UNPACK_SKIP_PIXELS),cn=ye.getParameter(z.UNPACK_SKIP_ROWS),Fa=ye.getParameter(z.UNPACK_SKIP_IMAGES);ye.pixelStorei(z.UNPACK_ROW_LENGTH,At.width),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At.height),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Ue),ye.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,rt);let Ui=T.isDataArrayTexture||T.isData3DTexture,os=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ht=ze.get(T),sn=ze.get(O),Vn=ze.get(ht.__renderTarget),Pt=ze.get(sn.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let jt=0;jt<Ee;jt++)Ui&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,Y,rt+jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,Se,Vt+jt)),z.blitFramebuffer(Ue,Ze,Ue+Le,Ze+ve,De,at,De+Le,at+ve,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||ze.has(T)){let ht=ze.get(T),sn=ze.get(O);ye.bindFramebuffer(z.READ_FRAMEBUFFER,P),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Vn=0;Vn<Ee;Vn++)Ui?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,Y,rt+Vn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,Y),os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,Se,Vt+Vn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,Se),Y!==0?z.blitFramebuffer(Ue,Ze,Ue+Le,Ze+ve,De,at,De+Le,at+ve,z.COLOR_BUFFER_BIT,z.NEAREST):os?z.copyTexSubImage3D(Ne,Se,De,at,Vt+Vn,Ue,Ze,Le,ve):z.copyTexSubImage2D(Ne,Se,De,at,Ue,Ze,Le,ve);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else os?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ne,Se,De,at,Vt,Le,ve,Ee,St,ln,At.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,Se,De,at,Vt,Le,ve,Ee,St,At.data):z.texSubImage3D(Ne,Se,De,at,Vt,Le,ve,Ee,St,ln,At):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,De,at,Le,ve,St,ln,At.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,De,at,At.width,At.height,St,At.data):z.texSubImage2D(z.TEXTURE_2D,Se,De,at,Le,ve,St,ln,At);ye.pixelStorei(z.UNPACK_ROW_LENGTH,vn),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,as),ye.pixelStorei(z.UNPACK_SKIP_ROWS,cn),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,Fa),Se===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ne),ye.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),ye.unbindTexture()},this.resetState=function(){H=0,V=0,Q=null,ye.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function Ol(n,e,t){let i={currentFrame:{value:null},slip:{value:new ue}},s=new qt({uniforms:i,toneMapped:!1,vertexShader:`
      varying vec2 coord;
      void main() {
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D currentFrame;
      uniform vec2 slip;
      void main() {
        vec2 p=coord+slip;
        if(min(p.x,p.y)<0. || max(p.x,p.y)>1.)discard;
        gl_FragColor=texture2D(currentFrame,p);
      }`}),r,a,o,l,c,h=!1,f,u=new Promise(v=>{f=v}),d=()=>r.yt?"../media/yt-"+r.yt:"media/"+r.src,m=()=>d()+(r.kind==="phone"?"-start.webp":".webp");function y(v){r=v,a=new wi().load(m(),S=>{if(h)return S.dispose();S.anisotropy=4,t(S),f(),e()}),i.currentFrame.value=a}function p(){if(o||h||r.still)return;let v=o=document.createElement("video");v.muted=v.defaultMuted=!0,v.playsInline=!0,v.loop=!0,v.preload="auto",v.poster=m(),v.src=d()+".mp4?v=full2",l=new Br(v);let S=l,_=()=>{v!==o||h||(i.currentFrame.value!==S&&(i.currentFrame.value=S,n()),e())};if(v.requestVideoFrameCallback){let b=()=>{v!==o||h||(_(),c=v.requestVideoFrameCallback(b))};c=v.requestVideoFrameCallback(b)}else v.addEventListener("loadeddata",_,{once:!0});for(let b of["playing","pause","volumechange","error"])v.addEventListener(b,()=>{v===o&&!h&&n()});document.hidden||v.play().catch(()=>{v===o&&!h&&n()})}function g(){if(!o)return;let v=o;o=null,i.currentFrame.value=a,v.cancelVideoFrameCallback?.(c),v.pause(),v.removeAttribute("src"),v.load(),l.dispose(),l=null}return{material:s,select:y,start:p,stop:g,slide(v,S){i.slip.value.set(v,S)},get ready(){return Promise.race([u,new Promise(v=>setTimeout(v,900))])},get video(){return o},update(){return!!(o&&!o.requestVideoFrameCallback&&!o.paused)},end(){g(),h=!0,a?.dispose(),s.dispose()}}}var Zv={solstice:["inca","incabotanica.com",0,157,1600,576,0],aguaje:["inca","incabotanica.com",0,157,1600,576,0],winter:["desi","www.desistore.cz",112,415,1376,502,121],aqua:["sacred","www.sacred-gallery.com",120,893,1360,333,560]},rn=1600,Bl=1039,kl=144;function Jv(n,e,t,i){let[s,r,a,o,l,c,h]=Zv[n.src],f=e.indexOf(n),u=l/n.ar,d=kl+o-h,m=new Et((a-.7)/rn,(d-.7)/Bl,(l+1.4)/rn,(u+1.4)/Bl),y=document.createElement("canvas");y.width=2400,y.height=1559;let p=y.getContext("2d");p.scale(1.5,1.5),p.fillStyle="#f9f9fa",p.fillRect(0,0,rn,Bl);let g=(w,x,A,F,C,I)=>{p.beginPath(),p.roundRect(w,x,A,F,C),p.fillStyle=I,p.fill()};p.fillStyle="#232327",p.fillRect(0,0,rn,kl),p.fillStyle="#17171b",p.fillRect(0,0,rn,38),p.textAlign="left",p.font="600 17px -apple-system, system-ui",p.fillStyle="#f8f8fa",p.fillText("Safari     File     Edit     View     History",26,25),p.fillStyle="#aaaab0",p.fillText("B\xE1rt Brabec",rn-143,25),["#ff6258","#ffc12f","#26cc42"].forEach((w,x)=>g(24+26*x,58,16,16,8,w)),p.font="32px system-ui",p.fillStyle="#b4b4ba",p.fillText("\u2039    \u203A",135,74),g(404,46,792,39,11,"#3b3b40"),p.textAlign="center",p.font="500 21px system-ui",p.fillStyle="#f6f6f7",p.fillText(r,800,73),p.font="30px system-ui",p.fillText("+",1556,76);for(let w=0;w<e.length;w++){let x=e[w],A=rn*w/e.length;w===f&&g(A+5,95,rn/e.length-10,46,12,"#515157"),g(A+36,109,18,18,5,x.bg[0]),p.font=(w===f?"650":"500")+" 21px system-ui",p.fillStyle=w===f?"#fff":"#c3c3c9",p.fillText(x.name[t]+"  \xB7  "+x.client,A+rn/e.length/2+12,125,rn/e.length-100)}let v=new Sn(y);v.anisotropy=4;let S=new Image,_=!1;S.src="media/store-"+s+".webp?v=real1";let b=S.decode().then(()=>{if(_)return;let w=S.naturalWidth/rn,x=Bl-d-u;p.drawImage(S,0,h*w,rn*w,(o-h)*w,0,kl,rn,d-kl),p.drawImage(S,0,o*w,rn*w,u*w,0,d,rn,u),x>0&&p.drawImage(S,0,(o+c)*w,rn*w,x*w,0,d+u,rn,x),v.needsUpdate=!0,i()}).catch(()=>{});return{box:m,map:v,ready:b,end(){_=!0,v.dispose(),y.width=y.height=1}}}function Rf(n,e,t,i,s,r){let a={slip:{value:new ue},progress:{value:1},signX:{value:1},waiting:{value:0}};for(let m of["oldPage","newPage","oldAd","newAd","oldBox","newBox"])a[m]={value:null};let o=new qt({uniforms:a,toneMapped:!1,vertexShader:`varying vec2 p0;
   void main(){p0=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p0;
   uniform vec2 slip;
   uniform sampler2D oldPage,newPage,oldAd,newAd;
   uniform vec4 oldBox,newBox;
   uniform float progress,signX,waiting;
   vec4 layer(sampler2D page,sampler2D ad,vec4 rect,vec2 point){
    vec2 v=(point-rect.xy)/rect.zw;
    if(min(v.x,v.y)>=0. && max(v.x,v.y)<=1.)return texture2D(ad,vec2(v.x,1.-v.y));
    return texture2D(page,vec2(point.x,1.-point.y));
   }
   void main(){
    vec2 p=p0+slip;
    if(p.x<0. || p.x>1.)discard;
    float t=progress;
    if(p.y<.139){
     gl_FragColor=texture2D(newPage,vec2(p.x,1.-p.y));
     if(p.y>.134 && p.x<.18+.82*t && (t<1. || waiting>.5))gl_FragColor=vec4(.15,.55,1.,1.);
    }else if(waiting>.5){
     gl_FragColor=layer(oldPage,oldAd,oldBox,p);
    }else if(t<1.){
     vec2 a=p+vec2(.036*t*signX,0.), b=p-vec2(.085*(1.-t)*signX,0.);
     gl_FragColor=mix(layer(oldPage,oldAd,oldBox,a),layer(newPage,newAd,newBox,b),smoothstep(.0,.84,t));
    }else gl_FragColor=layer(newPage,newAd,newBox,p);
   }`}),l,c,h=0,f=!1,u=!1;function d(m,y=1){c&&a.waiting.value?l.end():(c?.end(),c=l),c?.feed.video?.pause();let p=Ol(e,t,s),g=Jv(m,i,r,t),v=l={feed:p,frame:g,end(){p.end(),g.end()}};p.select(m),u&&p.start(),a.newPage.value=g.map,a.newBox.value=g.box,a.oldPage.value=(c||l).frame.map,a.oldBox.value=(c||l).frame.box,a.oldAd.value=(c||l).feed.material.uniforms.currentFrame.value,a.signX.value=y,a.progress.value=c?0:1,a.waiting.value=c?1:0,h=0,v.ready=Promise.all([p.ready,Promise.race([g.ready,new Promise(S=>setTimeout(S,700))])]).then(()=>{l!==v||f||(a.waiting.value=0,c&&(h=performance.now()),t())})}return{material:o,select:d,slide(m){a.slip.value.set(m,0)},start(){u=!0,l?.feed.start()},stop(){u=!1,l?.feed.stop()},tab(m){return m&&m.y>.86&&m.y<.914?i[Math.floor(m.x*i.length)]:null},get video(){return l?.feed.video},get ready(){return l?.ready},update(m){if(!l)return!1;if(a.newAd.value=l.feed.material.uniforms.currentFrame.value,h){let y=n()?1:Math.min(1,Math.max(0,(m-h)/390));return a.progress.value=1-(1-y)**3,y===1&&(h=0,c.end(),c=null,a.oldPage.value=a.newPage.value,a.oldAd.value=a.newAd.value),!0}return l.feed.update()},end(){f=!0,c?.end(),l?.end(),o.dispose()}}}var Pf="https://incabotanica.com",zl="https://desistore.cz",If={"3d":["3D","3D"],banner:["Banner","Banner"],phone:["Video","Video"],post:["P\u0159\xEDsp\u011Bvek","Post"],film:["YouTube","YouTube"],app:["Aplikace","App"],me:["J\xE1","Me"]},Dt=[{id:"vanoce",g:"banner",kind:"wide",src:"solstice",ar:3840/1100,tall:720/934,name:["V\xE1noce","Christmas"],client:"Inca Botanica",bg:["#0e6a5f","#04302f"],ink:"#ffcf9a",line:["Pohybliv\xE1 v\xE1no\u010Dn\xED reklama na \xFAvodn\xED str\xE1nce e-shopu.","A moving Christmas ad on the shop\u2019s front page."],href:Pf,go:"incabotanica.com"},{id:"polevka",g:"phone",kind:"phone",src:"soup",sound:1,name:["Pol\xE9vka","Soup"],client:"DESISTORE",bg:["#e2502f","#7f1a10"],ink:"#ffe0c2",line:["Reklamn\xED video. Animovan\xE9 rty prov\xE1zej\xED termosku s pol\xE9vkou a\u017E do parku.","An ad. Animated lips follow a soup flask all the way to the park."]},{id:"swiss-peak",g:"3d",kind:"model",src:"peak",turn:-.42,name:["Swiss Peak","Swiss Peak"],client:"DESISTORE",bg:["#17b3a1","#0a5f58"],ink:"#d4fff6",line:["Ta\u0161ka na notebook, vymodelovan\xE1 a\u017E po stehy a zuby zipu. P\u0159ibli\u017Ete si ji.","A laptop bag, modelled down to the stitches and zipper teeth. Zoom in."],href:zl,go:"desistore.cz"},{id:"aguaje",g:"banner",kind:"wide",src:"aguaje",ar:3840/1100,tall:720/956,name:["Aguaje","Aguaje"],client:"Inca Botanica",bg:["#f0952e","#a84a08"],ink:"#fff0d0",line:["Pohybliv\xE1 reklama na webu e-shopu.","A moving ad on an online shop."],href:Pf,go:"incabotanica.com"},{id:"adele",g:"phone",kind:"phone",src:"adele",sound:1,name:["Adele","Adele"],client:"Hitr\xE1dio",bg:["#4a5cc7","#1c2463"],ink:"#e2e6ff",line:["Video k narozenin\xE1m zp\u011Bva\u010Dky Adele, s titulky.","A birthday video about the singer Adele, with captions."]},{id:"quokka",g:"3d",kind:"model",src:"whim",turn:0,name:["Quokka","Quokka"],client:"DESISTORE",bg:["#e9a23b","#9a5410"],ink:"#fff1cf",line:["Termosky na j\xEDdlo, kter\xE9 jsem vytvo\u0159il v po\u010D\xEDta\u010Di ve 3D.","Food flasks I built on the computer in 3D."],href:zl,go:"desistore.cz"},{id:"darky",g:"banner",kind:"wide",src:"winter",ar:2064/752,name:["D\xE1rky","Gifts"],client:"DESISTORE",bg:["#3f8a68","#123d2c"],ink:"#ffc65c",line:["V\xE1no\u010Dn\xED reklama na e-shop, cel\xE1 vytvo\u0159en\xE1 ve 3D.","A Christmas ad for an online shop, made entirely in 3D."],href:zl,go:"desistore.cz"},{id:"matcha",g:"phone",kind:"phone",src:"sale",sound:1,name:["Matcha","Matcha"],client:"DESISTORE",bg:["#86c232","#35610c"],ink:"#f3ffd6",line:["Reklamn\xED video na soci\xE1ln\xED s\xEDt\u011B: t\u0159i d\u016Fvody, pro\u010D p\xEDt matchu.","A social media ad: three reasons to drink matcha."]},{id:"mineral-steel",g:"3d",kind:"model",src:"steel",turn:0,name:["Steel","Steel"],client:"DESISTORE",bg:["#3d8fd1","#153f78"],ink:"#dcf0ff",line:["Lahve vytvo\u0159en\xE9 ve 3D pro zimn\xED reklamu.","Bottles built in 3D for a winter ad."],href:zl,go:"desistore.cz"},{id:"aquas",g:"banner",kind:"wide",still:1,src:"aqua",ar:3200/780,tallStill:1,name:["Aquas","Aquas"],client:"Sacred Gallery",bg:["#d9a7b0","#7d4457"],ink:"#fff3ee",line:["Reklamn\xED obr\xE1zek na web: \u0161est v\u016Fn\xED na jedn\xE9 v\u011Btvi.","A web ad: six fragrances on one branch."]},{id:"music-taste",g:"film",kind:"film",yt:"Wduf4I4ZcaQ",ar:16/9,name:["Hudba","Music"],client:"YouTube \xB7 2:34",bg:["#a13bd0","#3d0f5c"],ink:"#d7ff5e",line:["Moje vlastn\xED video na YouTube o hudb\u011B.","My own YouTube video about music."]},{id:"chladek",g:"post",kind:"card",src:"des05",ar:.8,name:["Chl\xE1dek","Chill"],client:"DESISTORE",bg:["#5fd0c4","#0f8a82"],ink:"#004a4d",line:["Pohybliv\xFD p\u0159\xEDsp\u011Bvek na Instagram.","An animated Instagram post."]},{id:"prales",g:"phone",kind:"phone",src:"jungle",name:["Prales","Jungle"],client:"Inca Botanica",bg:["#7d8f5a","#343f22"],ink:"#ffd3e6",line:["Reklamn\xED video: pr\u016Flet mezi listy a kv\u011Bty. Bez zvuku.","An ad: a flight through leaves and flowers. No sound."]},{id:"mac-tweaks",g:"app",kind:"app",still:1,file:"../assets/mac-tweaks.webp",ar:1520/1240,name:["Mac Tweaks","Mac Tweaks"],client:"macOS",bg:["#5a78f0","#1b2c86"],ink:"#e6ecff",line:["Program pro po\u010D\xEDta\u010De Mac, kter\xFD jsem napsal.","A program for Mac computers that I wrote."],href:"https://github.com/uonknomew/mac-tweaks",go:"GitHub"},{id:"langos",g:"phone",kind:"phone",src:"langos",sound:1,name:["Lango\u0161","Lango\u0161"],client:"Hitr\xE1dio",bg:["#2f8fe0","#0d4384"],ink:"#fff2a8",line:["Kr\xE1tk\xE9 video pro r\xE1dio o pokut\u011B za lango\u0161.","A short radio video about a fine for fried dough."]},{id:"napij-se",g:"post",kind:"card",src:"des06",ar:.8,name:["Napij se","Drink up"],client:"DESISTORE",bg:["#ff9dbd","#c43a6b"],ink:"#7a0c35",line:["Pohybliv\xFD p\u0159\xEDsp\u011Bvek na Instagram.","An animated Instagram post."]},{id:"gaming",g:"film",kind:"film",yt:"AaTNxyxXPhg",ar:16/9,name:["Hry","Gaming"],client:"YouTube \xB7 5:32",bg:["#4b5563","#14181f"],ink:"#ff5a4d",line:["Moje vlastn\xED video na YouTube o hran\xED her.","My own YouTube video about gaming."]},{id:"ochutnavka",g:"phone",kind:"phone",src:"smile",sound:1,name:["Ochutn\xE1vka","Taste test"],client:"DESISTORE",bg:["#4fae8b","#1b5742"],ink:"#eafff4",line:["Kr\xE1tk\xE1 reklamn\xED sc\xE9nka s matchou, nato\u010Den\xE1 venku.","A short matcha ad, filmed outside."]},{id:"rlcraft",g:"film",kind:"film",yt:"rtrBymCGBMI",ar:16/9,name:["RLCraft","RLCraft"],client:"YouTube \xB7 5:53",bg:["#8b6bd6","#35206e"],ink:"#ffe066",line:["Moje vlastn\xED video ze hry Minecraft.","My own Minecraft video."]},{id:"bart",g:"me",kind:"mark",src:"mark",name:["Brabec","Brabec"],client:"B\xE1rt",bg:["#101626","#040509"],ink:"#fcfcff",line:["D\u011Bl\xE1m reklamy, videa a 3D pro firmy. Napi\u0161te mi.","I make ads, videos and 3D for businesses. Write to me."],me:1}];var{PI:Kn,sin:mr,cos:Nf,min:Fh}=Math,Gl=n=>n<0?0:n>1?1:n,ae=(n,e,t)=>{let i=Gl((n-e)/(t-e));return i*i*i*(i*(i*6-15)+10)},Jt=(n,e,t)=>{let i=Gl((n-e)/(t-e));return i*i*(3-2*i)},Qi=(n,e,t)=>n+(e-n)*t,ya=n=>.56+n.w*n.fit/2,ji=n=>({o:1-Jt(n,0,.45)}),Uh=n=>({o:Jt(n,.5,1)}),Oh={time:1.6,bg:"pan",a:n=>{let e=ae(n,0,1);return{y:1.15*e,rx:-.24*e}},b:n=>{let e=1-ae(n,0,1);return{y:-1.15*e,rx:.24*e}},na:n=>({y:-.8*ae(n,0,1)}),nb:n=>({y:.95*(1-ae(n,0,1))})},Uf={time:1.95,a:n=>({lid:-.9*ae(n,0,.55),pull:ae(n,0,.5),rx:1.12*ae(n,.04,.7),y:-1.3*ae(n,.22,.92)}),b:n=>({rx:1.05*(1-ae(n,.3,1)),y:.98*(1-ae(n,.16,.92)),away:1+.5*(1-ae(n,.2,1))}),na:n=>({y:.5*ae(n,0,.6),...ji(n)}),nb:n=>({sy:Qi(.25,1,ae(n,.35,1)),o:Jt(n,.35,.75)})},Ff={time:1.75,top:"a",a:(n,e)=>{let t=ae(n,0,.86);return{away:Qi(1,.36,t),x:-(.6+e.a.w*e.a.fit*1.45)*t,y:-.34*t,ry:.16*t}},b:n=>{let e=1-ae(n,.05,1);return{away:1+2.3*e,x:.25*e}},na:n=>({x:-1.45*ae(n,0,.8),s:1+.5*ae(n,0,.8),o:1-Jt(n,.2,.46)}),nb:n=>({s:Qi(.4,1,ae(n,.1,1)),o:Jt(n,.44,.86)})},va=n=>.25*mr(Kn*Jt(n,0,1)),Lf=(n,e,t)=>({x:n*Nf(va(e)),y:-n*mr(va(e))*t.ratio,rz:-va(e)}),Of={time:1.9,a:(n,e)=>Lf(ya(e.a)*1.12*ae(n,.1,.86)**1.25,n,e),b:(n,e)=>Lf(-ya(e.b)*1.12*(1-ae(n,.2,1)),n,e),na:n=>({r:va(n),x:1.05*ae(n,.06,.75),y:.3*ae(n,.06,.75)}),nb:n=>({r:va(n),x:-1.05*(1-ae(n,.3,1)),y:-.3*(1-ae(n,.3,1))})},Bh={time:1.8,a:(n,e)=>{let t=Fh(0,Bh.b(n,e).x-e.b.w*e.b.fit/2-e.a.w*e.a.fit/2),i=Gl(-t*9);return{x:Fh(t,-ya(e.a)*ae(n,.36,1)),rz:.05*i*(1-ae(n,.5,.8)),pivot:-1}},b:(n,e)=>{let t=1-ae(n,0,.94);return{x:ya(e.b)*t,spin:[6.5*t,6.5*t]}},na:n=>({x:-1.02*ae(n,0,.94)}),nb:n=>({x:1.02*(1-ae(n,0,.94))})},Bf={time:1.95,top:"a",a:(n,e)=>({ry:-2.7*ae(n,0,.92),x:(ya(e.a)+.2)*ae(n,.22,.95),away:1-.22*mr(Kn*ae(n,0,1))}),b:n=>{let e=1-ae(n,.06,1);return{ry:Kn*e,away:1+1.35*e,x:-.2*mr(Kn*e)}},na:n=>({x:.5*ae(n,0,.5),...ji(n)}),nb:n=>({x:-.24*(1-ae(n,.35,1)),o:Jt(n,.45,.9)})},Ma={vanoce:{time:2.15,top:"a",a:n=>({lid:ae(n,0,.56),pull:ae(n,0,.5),rx:.2*ae(n,0,.5),y:-.95*ae(n,.46,.96)}),b:n=>{let e=1-ae(n,.3,1);return{away:1+.95*e,y:-.03*e}},na:ji,nb:n=>({y:.2*(1-ae(n,.3,.85)),o:Jt(n,.28,.62)})},polevka:{time:1.85,top:"b",a:n=>({away:1+1.5*ae(n,0,.66),y:-.02*ae(n,0,.66)}),b:n=>{let e=Gl((n-.3)/.7);return{lift:1.15*(1-ae(n,.06,.74)),rz:.085*mr(Kn*3*e)*(1-e)**1.4,pivot:1}},na:n=>({s:1-.35*ae(n,0,.6),...ji(n)}),nb:n=>({y:-.62*(1-ae(n,.14,.82))})},"swiss-peak":{time:2.5,top:"a",a:n=>({y:-1.02*ae(n,.26,.7)}),b:(n,e)=>{let t=ae(n,.56,1);return{pull:1-t,away:Qi(e.b.w/(.82*e.a.w),1,t),y:(.27*ae(n,.03,.42)-.02-.2*ae(n,.4,.74))*(1-t)*Fh(1,.1+e.ratio),fold:1-ae(n,.4,.84)}},na:n=>({y:.7*ae(n,.28,.74),o:1-Jt(n,.4,.7)}),nb:Uh},aguaje:Ff,adele:{time:1.8,top:"b",a:(n,e)=>{let t=ae(n,0,.8);return{away:1+1.7*t,x:-e.b.w*.265*t}},b:n=>{let e=1-ae(n,.06,.92);return{gap:.82*e,spin:[-3.1*e,3.1*e]}},na:n=>({clip:`inset(-20% ${50*ae(n,0,.6)}%)`}),nb:n=>({clip:`inset(-20% ${50*(1-ae(n,.4,1))}%)`})},quokka:Oh,darky:Uf,matcha:Bh,"mineral-steel":{time:2.05,top:"a",bg:"wipe",a:(n,e)=>{let t=Qi(1,.2,ae(n,0,.46)),i=e.a.w*.285;return{away:t,x:Qi(0,.62-i/.2,ae(n,0,.46))-1.75*Jt(n,.4,1),y:-.1*ae(n,0,.4),spin:[-1.4*n,-1.4*n]}},b:n=>({away:1+.07*(1-ae(n,.4,1))}),wipe:(n,e)=>n<.4?1.1:.5+Ma["mineral-steel"].a(n,e).x+e.a.w*.285/Ma["mineral-steel"].a(n,e).away,na:()=>({}),nb:()=>({})},aquas:{time:1.6,same:n=>ae(n,.28,1),swipe:"x",slide:n=>ae(n,0,.6),top:"b",a:()=>({}),b:()=>({}),na:ji,nb:n=>({s:Qi(1.3,1,ae(n,.3,1)),o:Jt(n,.35,.8)})},"music-taste":{time:1.85,top:"b",a:n=>{let e=ae(n,0,.84);return{away:1+5.4*e,y:-.01*e}},b:n=>{let e=1-ae(n,0,.96);return{away:Qi(1,.3,e),y:-1.8*e,x:.34*e,ry:-.7*e}},na:n=>({s:1-.75*ae(n,0,.7),...ji(n)}),nb:n=>({s:1+1.3*(1-ae(n,.2,1)),o:Jt(n,.3,.8)})},chladek:{time:1.25,same:n=>ae(n,0,1),swipe:"y",slide:n=>ae(n,0,.92),top:"b",a:()=>({}),b:()=>({}),na:n=>({y:-.2*ae(n,0,.7),o:1-Jt(n,.05,.5)}),nb:n=>({y:.2*(1-ae(n,.3,1)),o:Jt(n,.5,.95)})},prales:{time:2.15,a:n=>({off:1.25*ae(n,0,.56)+.75*ae(n,.34,.72),y:-.75*ae(n,.34,.72)}),b:n=>({y:-.8*(1-ae(n,.3,.66)),open:1-ae(n,.48,1),hide:n<.3}),na:n=>({y:-.45*ae(n,0,.5),...ji(n)}),nb:Uh},"mac-tweaks":{time:2,a:n=>({tile:ae(n,0,.56)}),b:n=>({y:-1.1*(1-ae(n,.2,.66)),roll:Kn/2*(1-ae(n,.56,1))}),na:ji,nb:n=>({r:.1*(1-ae(n,.5,1)),y:.32*(1-ae(n,.36,.92)),o:Jt(n,.4,.75)})},langos:{time:1.95,same:n=>ae(n,0,1),a:n=>({ry:2*Kn*ae(n,0,1),hide:n>=.5}),b:n=>({ry:2*Kn*ae(n,0,1),hide:n<.5}),na:n=>({sx:Nf(Kn/2*ae(n,.08,.5)),o:1-Jt(n,.24,.36)}),nb:n=>({sx:mr(Kn/2*ae(n,.5,.92)),o:Jt(n,.64,.76)})},"napij-se":Of,gaming:Bf,ochutnavka:{time:1.9,bg:"blocks",top:"b",a:()=>({}),b:()=>({}),blocks:n=>n,na:()=>({}),nb:()=>({})},rlcraft:{time:2.4,top:"a",a:n=>{let e=ae(n,0,1)*.6+n*n*.4;return{away:1+2.7*e,x:.74*e**1.3,y:.7*e**1.5,rx:-.95*e,ry:1.5*e,rz:.75*e,lid:.3*e}},b:()=>({}),na:n=>({r:-.06*ae(n,0,.7),y:-.12*ae(n,0,.7),s:1-.3*ae(n,0,.7),o:1-Jt(n,.1,.62)}),nb:Uh}},$v=Object.keys(Ma),kh=$v.map(n=>Ma[n].time),Df=[Ff,Oh,Bf,Of,Uf,Bh],kf=(n,e,t,i)=>e===n+1?Ma[t[n]]:i?Oh:Df[(n*5+e*3)%Df.length],zf={mac:n=>({lid:1-ae(n,0,.8),pull:1-ae(n,.2,1),rx:.3*(1-ae(n,.2,1))}),phone:n=>({y:-1.1*(1-ae(n,0,.6)),roll:Kn/2*(1-ae(n,.5,1))}),app:n=>({open:1-ae(n,0,1)}),model:n=>({lift:1.1*(1-ae(n,0,.9))}),none:()=>({})},Gf=n=>({o:Jt(n,.4,1)});var es=6.4,Vl=Dt.length,Vf=n=>Math.min(1,Math.max(0,n)),kn=[],Hl=0;for(let n=0;n<Vl;n++)kn.push(Hl),Hl+=es+(kh[n]||0);var Wl=Hl,zh=Hl/Vl,mt=n=>.5-.5*Math.cos(Math.PI*Vf(n)),Ci=(n,e,t)=>n+(e-n)*t;function Gh(n){let e=Vl-1;for(;e>0&&kn[e]>n;)e--;let t=n-kn[e];return{i:e,u:Vf(t/es),at:e+(e<Vl-1?mt((t-es)/kh[e]):0)}}var Kv={vanoce:n=>({zoom:1+.034*mt(n)}),polevka:n=>({yaw:-.3*Math.sin(Math.PI*mt(n)),zoom:1+.02*mt(n)}),"swiss-peak":n=>({yaw:Ci(Ci(-.3,.92,mt(n/.58)),-.12,mt((n-.58)/.42)),tilt:.15-.1*Math.sin(Math.PI*n)}),aguaje:n=>({yaw:Ci(.055,-.055,mt(n)),zoom:1.012}),adele:n=>({yaw:Ci(.24,-.2,mt(n)),tilt:.02}),quokka:n=>({tilt:.27,spin:[2.5*mt(n),-2.5*mt(n)]}),darky:n=>({zoom:1.045-.045*mt(n)}),matcha:n=>({yaw:.2-.2*mt((n-.24)/.16)-.2*mt((n-.6)/.16),zoom:1+.012*mt((n-.24)/.16)+.012*mt((n-.6)/.16)}),"mineral-steel":n=>({yaw:Ci(.32,-.34,mt(n)),tilt:Ci(.5,.03,mt(n/.8)),zoom:1-.05*Math.sin(Math.PI*mt(n/.8))}),aquas:n=>({tilt:.06*Math.sin(Math.PI*mt(n))}),"music-taste":n=>({yaw:Ci(-.3,.3,mt(n)),tilt:.13}),chladek:n=>({tilt:.1-.1*mt(n/.7)}),prales:n=>({zoom:1+.1*mt(n)}),"mac-tweaks":()=>({}),langos:n=>({zoom:1.075-.075*mt(n/.75),yaw:.1*(1-mt(n/.75))}),"napij-se":n=>({roll:.085*Math.sin(Math.PI*mt(n/.5))-.05*Math.sin(Math.PI*mt((n-.5)/.5))}),gaming:n=>({tilt:Ci(.42,.09,mt(n/.85)),zoom:1+.045*mt(n/.85)}),ochutnavka:n=>({tilt:Ci(-.13,.07,mt(n)),yaw:-.09}),rlcraft:n=>({tilt:.06,yaw:.17-.1*mt(n),zoom:1+.07*mt(n)}),bart:()=>({})};function gr(n,e){return{yaw:0,tilt:0,zoom:1,roll:0,spin:null,...Kv[n.id](e)}}var Hf=[[[[275,-938],[286,-916],[297,-917],[312,-914],[327,-902],[333,-892],[344,-882],[355,-861],[363,-840],[361,-827],[364,-814],[364,-805],[360,-791],[353,-790],[359,-781],[357,-772],[340,-774],[333,-770],[325,-772],[321,-768],[327,-763],[331,-738],[324,-737],[314,-742],[312,-741],[315,-732],[315,-714],[319,-705],[324,-704],[320,-697],[324,-679],[322,-678],[318,-688],[305,-706],[301,-725],[298,-707],[302,-701],[304,-685],[299,-666],[297,-666],[295,-671],[298,-693],[290,-768],[286,-780],[272,-803],[270,-793],[274,-787],[269,-753],[259,-726],[254,-723],[253,-757],[255,-766],[250,-783],[244,-710],[232,-705],[224,-705],[200,-694],[192,-693],[200,-703],[213,-712],[231,-736],[235,-738],[240,-746],[238,-748],[227,-748],[221,-732],[207,-713],[202,-712],[194,-706],[190,-708],[193,-717],[200,-721],[195,-725],[196,-727],[208,-730],[217,-741],[217,-746],[213,-739],[204,-734],[199,-734],[199,-737],[209,-759],[220,-804],[225,-808],[230,-807],[232,-817],[240,-831],[229,-833],[221,-841],[213,-824],[210,-810],[202,-801],[193,-785],[169,-758],[167,-749],[174,-745],[176,-739],[195,-758],[196,-768],[200,-776],[205,-777],[208,-773],[204,-762],[189,-736],[169,-718],[161,-717],[162,-713],[167,-711],[174,-714],[186,-726],[193,-726],[187,-719],[188,-708],[179,-693],[156,-673],[172,-677],[216,-697],[240,-703],[242,-701],[243,-683],[246,-684],[251,-694],[256,-682],[253,-656],[255,-653],[259,-654],[259,-651],[258,-648],[254,-649],[251,-646],[248,-633],[242,-638],[241,-645],[237,-647],[237,-658],[227,-658],[225,-672],[220,-675],[216,-632],[195,-643],[188,-641],[179,-646],[176,-643],[215,-619],[215,-600],[192,-616],[181,-619],[188,-610],[216,-589],[219,-582],[218,-572],[224,-573],[232,-548],[226,-528],[205,-564],[203,-565],[200,-561],[216,-534],[224,-512],[228,-510],[241,-486],[245,-471],[242,-459],[237,-454],[238,-443],[233,-435],[235,-427],[240,-436],[242,-433],[237,-414],[237,-400],[234,-377],[230,-378],[225,-393],[226,-399],[232,-403],[232,-420],[227,-418],[225,-432],[221,-431],[219,-433],[220,-444],[217,-449],[215,-462],[213,-463],[213,-447],[211,-447],[209,-454],[210,-473],[222,-498],[224,-510],[220,-507],[209,-483],[197,-482],[191,-495],[189,-510],[190,-513],[199,-516],[197,-518],[189,-519],[186,-524],[181,-561],[177,-531],[155,-546],[148,-547],[171,-528],[173,-519],[181,-511],[187,-486],[186,-483],[182,-491],[180,-489],[187,-473],[190,-450],[178,-476],[173,-463],[186,-418],[197,-397],[211,-334],[206,-316],[196,-295],[203,-302],[210,-318],[216,-311],[215,-301],[217,-279],[213,-277],[211,-283],[208,-280],[202,-250],[204,-251],[209,-265],[216,-270],[220,-248],[222,-274],[235,-287],[237,-287],[247,-272],[246,-290],[253,-300],[257,-320],[260,-324],[264,-316],[267,-300],[264,-276],[271,-281],[272,-288],[273,-286],[269,-235],[271,-237],[277,-270],[281,-271],[282,-276],[287,-275],[292,-257],[294,-279],[302,-267],[308,-268],[309,-272],[308,-263],[310,-252],[313,-251],[315,-255],[319,-240],[318,-234],[314,-230],[331,-207],[335,-184],[337,-186],[337,-207],[334,-209],[332,-227],[335,-225],[338,-211],[340,-220],[348,-214],[355,-214],[345,-220],[338,-229],[334,-262],[336,-266],[340,-267],[343,-264],[343,-254],[350,-259],[355,-259],[351,-248],[357,-245],[363,-247],[363,-236],[369,-245],[376,-239],[375,-237],[367,-236],[372,-231],[358,-228],[359,-226],[378,-223],[374,-221],[369,-214],[375,-209],[374,-207],[366,-205],[360,-195],[363,-192],[356,-185],[354,-172],[364,-164],[367,-157],[386,-142],[387,-135],[394,-123],[391,-119],[389,-102],[384,-95],[379,-96],[377,-92],[373,-90],[369,-83],[368,-70],[362,-62],[363,-50],[359,-42],[355,-14],[356,-8],[352,-1],[353,10],[349,13],[349,33],[352,40],[344,55],[346,64],[343,77],[338,76],[334,85],[335,94],[318,115],[317,122],[311,124],[308,137],[304,135],[302,142],[295,146],[290,162],[291,182],[288,183],[284,180],[287,185],[282,191],[281,204],[270,206],[273,213],[270,223],[275,233],[266,249],[261,247],[264,253],[255,258],[255,266],[248,266],[247,270],[251,272],[240,276],[239,280],[233,283],[238,303],[224,281],[214,275],[211,276],[213,295],[208,309],[211,328],[207,331],[203,341],[196,345],[196,356],[199,360],[198,367],[205,364],[205,375],[211,377],[216,375],[216,393],[212,398],[214,403],[207,401],[210,409],[206,415],[206,423],[199,431],[196,443],[197,452],[195,454],[191,449],[188,451],[189,456],[194,458],[197,464],[191,466],[192,486],[187,495],[182,499],[180,516],[173,520],[171,530],[165,534],[161,547],[155,552],[154,559],[148,563],[141,563],[129,590],[136,600],[143,603],[149,602],[148,597],[152,600],[161,594],[220,536],[235,534],[242,543],[239,547],[242,553],[242,565],[238,574],[239,576],[244,574],[239,595],[242,600],[237,606],[240,615],[237,620],[235,634],[240,640],[236,642],[238,657],[250,672],[260,669],[270,680],[274,677],[279,683],[281,683],[279,675],[287,672],[288,679],[282,683],[286,684],[297,683],[298,677],[304,676],[308,669],[324,668],[330,664],[328,671],[338,669],[344,662],[347,663],[350,661],[353,657],[352,651],[355,655],[358,654],[368,638],[375,633],[378,639],[384,639],[387,646],[394,641],[400,658],[404,651],[403,642],[413,647],[418,646],[419,635],[427,624],[425,613],[429,614],[438,604],[444,605],[447,600],[452,602],[454,600],[455,589],[452,584],[454,580],[452,571],[456,572],[459,566],[457,558],[463,550],[460,546],[471,543],[477,533],[482,537],[485,534],[491,536],[495,532],[501,532],[509,528],[513,529],[538,525],[543,527],[546,531],[553,528],[562,536],[580,531],[582,533],[587,533],[588,539],[603,536],[623,543],[644,543],[655,550],[659,546],[666,546],[667,552],[682,553],[691,560],[696,561],[700,567],[706,565],[711,570],[732,574],[735,578],[771,585],[780,590],[800,591],[813,597],[815,595],[812,593],[770,567],[720,538],[703,532],[661,525],[555,512],[460,505],[352,492],[338,489],[321,481],[311,473],[305,464],[302,442],[305,422],[340,356],[367,289],[384,224],[408,105],[418,87],[438,64],[449,47],[468,-7],[494,-99],[498,-124],[496,-155],[498,-170],[502,-182],[518,-209],[525,-243],[536,-324],[543,-413],[552,-461],[560,-483],[582,-506],[586,-518],[581,-566],[589,-601],[587,-610],[565,-638],[561,-653],[563,-657],[562,-666],[556,-684],[526,-722],[519,-748],[493,-799],[464,-821],[443,-849],[402,-849],[393,-851],[384,-857],[374,-868],[365,-891],[327,-918],[316,-939]],[[279,-759],[286,-724],[287,-676],[274,-740],[277,-759]],[[310,-686],[316,-659],[319,-660],[318,-666],[320,-668],[344,-629],[346,-599],[345,-597],[343,-599],[340,-618],[337,-618],[335,-569],[333,-571],[331,-591],[323,-628],[321,-629],[321,-621],[316,-623],[317,-607],[313,-603],[311,-616],[307,-625],[307,-640],[314,-650],[310,-653],[308,-679],[308,-688],[310,-689]],[[480,-357],[494,-343],[487,-334],[495,-330],[498,-313],[489,-289],[482,-306],[480,-306],[481,-293],[477,-288],[478,-285],[483,-285],[478,-280],[476,-272],[476,-265],[480,-258],[478,-256],[475,-260],[474,-269],[467,-277],[461,-293],[454,-298],[458,-301],[455,-322],[461,-328],[472,-328],[474,-325],[468,-321],[475,-320],[477,-314],[483,-315],[479,-320],[484,-334],[479,-337],[475,-354],[478,-359]]],[[[229,-794],[220,-756],[225,-761],[230,-776]]],[[[242,-780],[238,-764],[241,-768]]],[[[297,-757],[300,-742],[307,-744],[308,-747]]],[[[168,-738],[169,-730],[173,-729],[178,-735]]],[[[-348,-683],[-355,-683],[-356,-677],[-362,-676],[-366,-669],[-382,-668],[-388,-664],[-386,-669],[-387,-671],[-396,-669],[-402,-662],[-406,-663],[-411,-657],[-410,-652],[-413,-655],[-416,-654],[-426,-638],[-433,-633],[-436,-639],[-443,-639],[-445,-646],[-452,-641],[-457,-659],[-462,-651],[-461,-642],[-470,-647],[-475,-646],[-477,-635],[-485,-624],[-483,-613],[-487,-614],[-496,-604],[-502,-605],[-505,-600],[-510,-602],[-512,-600],[-510,-571],[-514,-572],[-517,-566],[-515,-558],[-521,-550],[-519,-546],[-529,-543],[-535,-533],[-540,-537],[-543,-534],[-549,-536],[-553,-532],[-559,-532],[-567,-528],[-571,-529],[-596,-525],[-602,-527],[-604,-531],[-611,-528],[-620,-536],[-638,-531],[-640,-533],[-645,-533],[-646,-539],[-662,-536],[-681,-543],[-702,-543],[-713,-550],[-717,-546],[-724,-546],[-726,-552],[-740,-553],[-749,-560],[-754,-561],[-758,-567],[-764,-565],[-769,-570],[-790,-574],[-793,-578],[-829,-585],[-838,-590],[-858,-591],[-869,-597],[-873,-596],[-828,-567],[-778,-538],[-761,-532],[-719,-525],[-613,-512],[-518,-505],[-410,-492],[-397,-489],[-379,-481],[-369,-473],[-361,-458],[-360,-438],[-365,-417],[-401,-349],[-427,-281],[-448,-200],[-466,-105],[-476,-87],[-496,-64],[-507,-47],[-526,7],[-552,99],[-556,124],[-554,155],[-556,170],[-560,182],[-576,209],[-584,243],[-594,324],[-601,413],[-610,461],[-618,483],[-640,506],[-644,518],[-639,566],[-647,601],[-645,610],[-623,638],[-619,653],[-621,657],[-620,666],[-614,684],[-584,722],[-577,748],[-551,799],[-522,821],[-501,849],[-460,849],[-451,851],[-442,857],[-433,868],[-423,891],[-385,918],[-374,939],[-333,938],[-344,916],[-355,917],[-371,913],[-400,885],[-413,861],[-421,842],[-419,827],[-423,811],[-419,791],[-411,790],[-417,781],[-416,772],[-398,774],[-391,770],[-383,772],[-379,768],[-385,763],[-389,738],[-383,737],[-370,741],[-373,732],[-373,714],[-377,705],[-382,704],[-378,697],[-381,678],[-363,706],[-359,725],[-356,707],[-360,701],[-362,685],[-357,666],[-355,666],[-353,671],[-356,693],[-349,768],[-344,780],[-330,803],[-328,793],[-333,787],[-327,753],[-317,726],[-312,723],[-311,757],[-313,766],[-308,783],[-302,710],[-290,705],[-282,705],[-258,694],[-250,693],[-258,703],[-271,712],[-289,736],[-294,738],[-298,746],[-296,748],[-285,748],[-279,732],[-265,713],[-260,712],[-252,706],[-248,708],[-251,717],[-258,721],[-253,725],[-254,727],[-266,730],[-275,741],[-275,746],[-271,739],[-263,734],[-257,734],[-257,737],[-267,759],[-278,804],[-283,808],[-288,807],[-290,817],[-298,831],[-287,833],[-279,841],[-271,824],[-270,812],[-259,800],[-251,785],[-227,758],[-225,751],[-232,745],[-233,740],[-235,740],[-253,758],[-254,768],[-260,777],[-266,774],[-262,762],[-247,736],[-227,718],[-219,716],[-221,712],[-225,711],[-232,714],[-244,726],[-251,726],[-245,719],[-246,708],[-237,693],[-215,676],[-214,672],[-274,697],[-298,703],[-301,701],[-301,683],[-304,684],[-309,694],[-314,681],[-311,656],[-313,653],[-317,654],[-317,651],[-316,648],[-312,649],[-309,646],[-306,633],[-300,638],[-299,645],[-295,647],[-295,658],[-285,658],[-283,672],[-278,675],[-274,632],[-253,643],[-246,641],[-237,646],[-234,643],[-273,619],[-273,600],[-250,616],[-239,619],[-246,610],[-274,589],[-277,582],[-276,572],[-282,573],[-290,548],[-284,528],[-263,564],[-261,565],[-258,561],[-274,534],[-282,512],[-286,510],[-300,486],[-303,471],[-300,459],[-295,454],[-297,443],[-291,435],[-294,427],[-298,436],[-300,433],[-295,414],[-296,400],[-292,377],[-289,378],[-283,393],[-284,399],[-290,403],[-290,420],[-285,418],[-283,432],[-279,431],[-277,433],[-278,444],[-275,449],[-273,462],[-271,463],[-271,447],[-269,447],[-267,454],[-268,473],[-281,498],[-282,510],[-278,507],[-267,483],[-255,482],[-249,495],[-247,510],[-248,513],[-257,516],[-255,518],[-247,519],[-244,524],[-239,561],[-235,531],[-213,546],[-206,547],[-229,528],[-231,519],[-239,511],[-245,486],[-244,483],[-240,491],[-238,489],[-245,473],[-248,450],[-236,476],[-231,463],[-244,418],[-255,397],[-269,334],[-264,316],[-254,295],[-262,302],[-268,318],[-274,311],[-273,301],[-275,279],[-271,277],[-269,283],[-266,280],[-260,250],[-263,251],[-267,265],[-274,270],[-278,248],[-280,274],[-293,287],[-295,287],[-305,272],[-304,290],[-311,300],[-315,320],[-318,324],[-322,316],[-325,300],[-322,276],[-329,281],[-330,288],[-331,286],[-327,235],[-329,237],[-335,270],[-339,271],[-340,276],[-345,275],[-350,257],[-352,279],[-360,267],[-366,268],[-367,272],[-366,263],[-368,252],[-371,251],[-373,255],[-377,240],[-377,234],[-373,230],[-389,207],[-393,184],[-395,186],[-396,207],[-392,209],[-390,227],[-393,225],[-396,211],[-398,220],[-406,214],[-413,214],[-404,220],[-396,229],[-392,262],[-394,266],[-398,267],[-401,264],[-401,254],[-408,259],[-413,259],[-409,248],[-415,245],[-422,247],[-421,236],[-428,245],[-434,239],[-433,237],[-425,236],[-430,231],[-416,228],[-417,226],[-436,223],[-432,221],[-427,214],[-433,209],[-432,207],[-424,205],[-418,195],[-421,192],[-414,185],[-412,172],[-422,164],[-425,157],[-444,142],[-445,135],[-452,123],[-449,119],[-447,102],[-442,95],[-437,96],[-435,92],[-431,90],[-427,83],[-426,70],[-420,62],[-422,50],[-417,42],[-413,14],[-414,8],[-410,1],[-411,-10],[-407,-13],[-407,-33],[-410,-40],[-402,-55],[-404,-64],[-401,-77],[-396,-76],[-392,-85],[-393,-94],[-376,-115],[-375,-122],[-370,-124],[-366,-137],[-362,-135],[-360,-142],[-353,-146],[-348,-162],[-349,-182],[-346,-183],[-342,-180],[-345,-185],[-340,-191],[-339,-204],[-329,-206],[-331,-213],[-328,-223],[-333,-233],[-325,-245],[-324,-249],[-319,-247],[-322,-253],[-313,-258],[-314,-266],[-306,-266],[-305,-270],[-309,-272],[-299,-276],[-297,-280],[-291,-283],[-296,-303],[-282,-281],[-272,-275],[-269,-276],[-271,-295],[-267,-309],[-269,-328],[-265,-330],[-261,-341],[-254,-345],[-254,-356],[-257,-360],[-256,-367],[-263,-364],[-263,-375],[-270,-377],[-274,-375],[-275,-393],[-270,-397],[-272,-404],[-268,-400],[-265,-401],[-269,-409],[-264,-415],[-264,-423],[-257,-431],[-254,-443],[-255,-452],[-253,-454],[-249,-449],[-247,-451],[-247,-456],[-252,-458],[-255,-464],[-249,-467],[-250,-486],[-245,-495],[-240,-499],[-238,-516],[-231,-520],[-229,-530],[-223,-534],[-219,-547],[-213,-551],[-212,-559],[-207,-563],[-199,-563],[-187,-588],[-194,-600],[-202,-603],[-207,-602],[-206,-597],[-210,-600],[-219,-594],[-278,-536],[-293,-534],[-300,-543],[-297,-547],[-300,-553],[-300,-565],[-296,-574],[-297,-576],[-302,-574],[-297,-595],[-300,-600],[-296,-606],[-298,-615],[-295,-620],[-294,-634],[-298,-640],[-294,-642],[-296,-657],[-308,-672],[-318,-669],[-328,-680],[-332,-677],[-337,-683],[-339,-683],[-337,-675],[-345,-672],[-346,-679],[-340,-683]],[[-534,257],[-532,269],[-525,277],[-517,295],[-512,298],[-516,301],[-513,322],[-519,328],[-530,328],[-532,325],[-526,321],[-533,320],[-535,314],[-541,315],[-537,320],[-542,334],[-537,337],[-533,353],[-537,359],[-547,346],[-552,343],[-546,334],[-553,330],[-556,313],[-547,289],[-540,306],[-538,306],[-539,293],[-535,288],[-537,285],[-541,285],[-536,280],[-534,270],[-539,257]],[[-392,570],[-381,628],[-379,629],[-379,621],[-374,623],[-375,607],[-371,603],[-369,616],[-365,625],[-365,640],[-372,650],[-368,653],[-366,678],[-367,689],[-374,659],[-377,660],[-376,666],[-378,668],[-402,629],[-404,598],[-401,599],[-398,617],[-395,619],[-394,570]],[[-344,676],[-332,740],[-335,760],[-339,755],[-344,724],[-346,679]]],[[[243,-677],[241,-666],[243,-662],[247,-673],[246,-677]]],[[[311,-641],[312,-632],[315,-629],[314,-639]]],[[[247,-269],[252,-258],[254,-260],[251,-267],[249,-270]]],[[[297,-256],[289,-243],[297,-249],[302,-247],[300,-256]]],[[[-341,-176],[-344,-172],[-339,-170],[-337,-176]]],[[[279,171],[280,177],[286,174],[285,170]]],[[[-351,246],[-355,249],[-360,247],[-357,256],[-354,255],[-347,246],[-348,243]]],[[[-311,258],[-309,267],[-306,270],[-308,260]]],[[[-373,630],[-373,637],[-370,641],[-370,632]]],[[[-302,663],[-305,673],[-303,678],[-300,676],[-299,666]]],[[[-231,729],[-236,735],[-227,738],[-228,729]]],[[[-361,742],[-366,746],[-356,757],[-358,742]]],[[[-280,757],[-288,776],[-288,795],[-278,760],[-278,756]]],[[[-298,765],[-301,780],[-295,766]]]];function Wf(n){let e=document.createElement("canvas"),t=12,i=279.5,s=115,r=-99.3;e.width=i*t,e.height=s*t;let a=e.getContext("2d");a.scale(t,t),a.translate(i/2,-r),a.lineJoin=a.lineCap="round",a.textBaseline="middle";let o=[],l=[],c=[],h=[],f=Math.PI*2;function u(C,I,D,B){let P=-1;for(let[G,H,V]of[[0,6.76,.18],[.07,7.53,.39],[.19,7.79,1.8],[.37,7.88,1.12],[.75,7.9,1],[1.5,7.87,.98],[3.3,7.77,.91]]){let Q=o.length/3,E=D/2-G,U=B/2-G,L=Math.min(E,U,Math.max(.35,1.78-G*.44));for(let Z=0;Z<4;Z++){let re=Z===0||Z===3?1:-1,W=Z<2?1:-1;for(let ie=0;ie<=6;ie++){let se=(Z+ie/6)*f/4,be=C+re*(E-L)+Math.cos(se)*L,le=I+W*(U-L)+Math.sin(se)*L;o.push(be,H,le);let Ce=V*(1-(le-I)/B*.22);l.push(Ce,Ce,Ce),c.push(.5+be/i,1-(le-r)/s)}}if(P>=0)for(let Z=0;Z<28;Z++){let re=(Z+1)%28;h.push(P+Z,Q+Z,P+re,P+re,Q+Z,Q+re)}P=Q}for(let G=1;G<27;G++)h.push(P,P+G+1,P+G)}let d="#f7f7fa";function m(C,I,D=0,B=0,P="center",G=400){a.fillStyle=d,a.textAlign=P,a.font=G+" "+I+"px Arial, sans-serif",a.fillText(C,D,B)}function y(...C){a.beginPath(),a.moveTo(C[0],C[1]);for(let I=2;I<C.length;I+=2)a.lineTo(C[I],C[I+1]);a.stroke()}function p(C,I,D,B=!1,P=0,G=f){a.beginPath(),a.arc(C,I,D,P,G),B?a.fill():a.stroke()}function g(C,I,D,B){a.save(),a.translate(C,I),a.rotate(B),a.beginPath(),a.moveTo(D,0),a.lineTo(-D*.75,D),a.lineTo(-D*.75,-D),a.closePath(),a.fill(),a.restore()}function v(C){if(m("F"+C,2.1,0,5.03),a.translate(0,-1.12),C<3){let I=C===1?1.1:1.55;p(0,0,I);for(let D=0;D<8;D++)y(0,I+.61,0,I*1.6+.54),a.rotate(f/8)}else if(C===3)for(let I of[[-2.95,-2.16,3.54,1.9],[1.3,-2.16,1.6,1.9],[-2.95,.57,1.9,1.6],[-.35,.57,3.25,1.6]])a.beginPath(),a.roundRect(...I,.3),a.stroke();else if(C===4)p(-.53,-.44,1.91),y(.83,.94,2.63,2.74);else if(C===5)a.beginPath(),a.roundRect(-1,-2.92,2,3.98,1),a.stroke(),p(0,0,1.99,!1,-.15,Math.PI+.15),y(0,2,0,3.04),y(-1,3.04,1,3.04);else if(C===6)a.beginPath(),a.arc(0,0,2.56,.14,4.59),a.bezierCurveTo(-.72,-.16,.41,.83,2.54,.35),a.stroke();else if(C===8)g(-1.28,0,1.96,0),a.fillRect(1,-1.96,.6,3.92),a.fillRect(2.44,-1.96,.6,3.92);else if(C===7||C===9)for(let I of[-1.62,1.62])g(I,0,1.9,C===7?Math.PI:0);else{a.translate(C===10?1.14:0,0),y(-.5,-1.99,-2,-.81,-3,-.81,-3,.81,-2,.81,-.5,1.99,-.5,-1.99);for(let I=0;I<(C===10?0:C===11?1:3);I++)p(-1.02,0,1.86+1.11*I,!1,-.65,.65)}}function S(C,I){if(a.save(),a.translate(I,-4.16),C==="control"&&y(-1.23,.61,0,-.62,1.23,.61),C==="option"&&(y(-1.68,-1,-.41,-1,.71,1,1.66,1),y(.44,-1,1.66,-1)),C==="command"){a.strokeRect(-.72,-.72,1.44,1.44);for(let D=0;D<4;D++)p(1.27,1.27,.55,!1,Math.PI,Math.PI*2.5),a.rotate(f/4)}a.restore()}function _(C,I,D,B,P=!1){let G=(I-C)/2.7,H=P?7.68:16.3,V=((C+I)/2-650)/2.7,Q=(313+D*50.1-551.5)/2.7;u(V,Q,G,H),a.save(),a.translate(V,Q),a.lineWidth=.285,a.fillStyle=a.strokeStyle=d;let E=G/2-1.59;if(typeof B=="number")v(B);else if(B==="touch")a.fillStyle="#111114",p(0,0,5.48,!0),a.strokeStyle="#4b4a4b",a.lineWidth=.17,p(0,0,5.58),a.fillStyle="#222226",p(0,.1,5.11,!0);else if(B==="fn"){m("fn",2.55,E,-4.54,"right"),a.translate(-4.52,4.5),p(0,0,1.99),a.beginPath(),a.ellipse(0,0,1,2,0,0,f),a.stroke(),y(-2,0,2,0);for(let U of[-1,1])y(-1.6,U*1.06,1.6,U*1.06)}else if(B.length>2){let U=B==="delete"||B==="return"||B==="shift"&&V>0,L=["control","option","command"].includes(B);L&&S(B,V<0?E-1.92:1.92-E),B==="caps lock"&&(a.fillStyle="#454549",p(-E+1.22,-4.73,.69,!0)),m(B,L?2.45:2.73,L?0:U?E:-E,4.98,L?"center":U?"right":"left")}else B.length===2?(m(B[0],3.72,0,-3.15),m(B[1],3.72,0,3.03)):B&&(m(B,5.18,0,.24),(B==="J"||B==="F")&&(a.fillStyle="#0c0c0d",a.fillRect(-2.2,5.67,4.4,.51),a.fillStyle="#454548",a.fillRect(-2.2,5.6,4.4,.21)));a.restore()}let b=a.createLinearGradient(0,-100,0,17);b.addColorStop(0,"#262629"),b.addColorStop(1,"#19191b"),a.fillStyle=b,a.fillRect(-i/2,r,i,s);function w(C,I,D){Array.from(D).forEach((B,P)=>_(C+P*51.3,C+45+P*51.3,I,B))}_(281,352,0,"esc"),w(358,0,[1,2,3,4,5,6,7,8,9,10,11,12,"touch"]),w(281,1,["~`","!1","@2","#3","$4","%5","^6","&7","*8","(9",")0","_-","+="]),_(949,1019,1,"delete"),_(281,352,2,"tab"),w(358,2,[..."QWERTYUIOP","{[","}]","|\\"]),_(281,365,3,"caps lock"),w(371,3,[..."ASDFGHJKL",":;",`"'`]),_(935,1019,3,"return"),_(281,391,4,"shift"),w(397,4,[..."ZXCVBNM","<,",">.","?/"]),_(909,1019,4,"shift"),w(281,5,["fn","control","option"]),_(435,493,5,"command"),_(499,750,5,""),_(756,814,5,"command"),_(820,865,5,"option");for(let[C,I,D]of[[871,5.25,Math.PI],[922,4.78,-Math.PI/2],[922,5.25,Math.PI/2],[973,5.25,0]])_(C,C+45,I,"",!0),a.fillStyle=d,g((C+22.5-650)/2.7,(313+I*50.1-551.5)/2.7,1.07,D);let x=new Sn(e);x.colorSpace=bt,x.anisotropy=8;let A=new kt;A.setAttribute("position",new lt(o,3)),A.setAttribute("uv",new lt(c,2)),A.setAttribute("color",new lt(l,3)),A.setIndex(h),A.computeVertexNormals();let F=new Bn({map:x,vertexColors:!0,roughness:.57,metalness:.04,emissiveMap:x,emissive:16777215,emissiveIntensity:.3});n.add(new Tt(A,F))}var Ft=(n,e=.25,t=.32)=>new Bn({color:n,metalness:e,roughness:t}),jv=526604;function Vh(n,e=!1){return n.onBeforeCompile=t=>{t.vertexShader=`varying vec3 localPoint;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPoint=position;`),t.fragmentShader=`varying vec3 localPoint;
`+t.fragmentShader.replace("#include <opaque_fragment>",(e?`
      float t=localPoint.x/70.+localPoint.y/160.+normal.x*.64;
      float shine=1.-smoothstep(.09,.24,abs(t-.21));
      outgoingLight=mix(outgoingLight,vec3(.99,.967,.94),.46)*(.79+.1*t)+.18*shine;
    `:`
      float t=localPoint.y/251.-localPoint.x/600.;
      float shine=1.-smoothstep(.0,.32,abs(t-.28+normal.x*.7));
      outgoingLight=outgoingLight*clamp(.86+.33*t,.55,1.3)+.011*shine;
    `)+`
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>e?"frost":"anodized",n}function Xf(n){let e=new vt,t=Ft(13290448,.83,.285),i=Ft(16447214,.12,.19),s=Ft(jv,.32,.115),r=Ft(1513241,.08,.56),a=Ft(15658737,.9,.155),o=Ft(725025,.56,.14),l=Ft(6524106,.41,.19),c=(g,v,S,_,b,w)=>{let x=new Tt(v,S);return x.position.set(_,b,w),g.add(x),x},h=new Map,f=(g,v,S,_,b,w,x,A,F,C=0)=>{let I=[w,x,A,F,C].join(",");if(h.has(I))return c(g,h.get(I),v,S,_,b);let D=w/2-C,B=x/2-C,P=Math.max(.001,Math.min(F-C,D,B)),G=new _s;G.moveTo(D-P,B);for(let V=0;V<4;V++)G.absarc((V===0||V===3?1:-1)*(D-P),(V<2?1:-1)*(B-P),P,V*Math.PI/2,(V+1)*Math.PI/2);G.closePath();let H=new sr(G,{depth:A-C*2,bevelEnabled:C>0,bevelThickness:C,bevelSize:C,bevelSegments:F<3?2:4,curveSegments:F<3?4:12});return h.set(I,H.translate(0,0,-A/2+C)),c(g,H,v,S,_,b)};return{root:e,metal:t,satin:i,glass:s,rubber:r,steel:a,optic:o,glint:l,panel:f,flat:(...g)=>{let v=f(...g);return v.rotation.x=-Math.PI/2,v},circle:(g,v,S,_,b,w,x,A="z")=>{let F=c(g,new Vr(w,w,x,64),v,S,_,b);return A==="z"&&(F.rotation.x=Math.PI/2),A==="x"&&(F.rotation.z=Math.PI/2),F},print:(g,v,S,_,b,w,x)=>c(g,new fn(b,w),x,v,S,_),logo:(g,v,S,_)=>{let b=C=>C.map(([I,D])=>new ue(I,D)),w=Hf.map(([C,...I])=>{let D=new _s(b(C));return D.holes=I.map(B=>new gs(b(B))),D}),x=new sr(w,{depth:2.4,bevelSegments:2,bevelThickness:1.55,bevelSize:.72}),A=Ft(4737098,1,.12);A.onBeforeCompile=C=>{C.vertexShader=`varying vec2 stamp;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stamp=position.xy/2048.;`),C.fragmentShader=`varying vec2 stamp;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 ray=reflect(normalize(-vViewPosition),normal);
        float s=dot(stamp,vec2(.65,.46))+dot(ray,vec3(.82,.48,.0));
        float a=smoothstep(.22,.255,s)*(1.-smoothstep(.26,.65,s));
        float b=1.-smoothstep(.02,.045,abs(s+.48));
        float edge=pow(1.-abs(normal.z),2.);
        outgoingLight=outgoingLight*.28+vec3(.94,.97,1.)*(.018+.64*a+.37*b+.16*edge+.055*abs(s));
        #include <opaque_fragment>`)};let F=c(g,x,A,0,v,S);F.name="Polished inlay",F.scale.setScalar(_/2048),F.rotation.y=Math.PI},ink:(g,v,S)=>{let _=document.createElement("canvas");_.width=g,_.height=v,S(_.getContext("2d"));let b=new Sn(_);return b.anisotropy=8,b.colorSpace=bt,new Tn({map:b,toneMapped:!1,transparent:!0})}}}async function qf(n,e,t,i){let{root:s,metal:r,satin:a,glass:o,rubber:l,steel:c,optic:h,glint:f,panel:u,flat:d,circle:m,print:y,logo:p,ink:g}=Xf(i),v=Ft(15854562,.72,.24),S=Ft(197381,.04,.47),_=new vt,b=new vt;s.add(_,b),_.position.set(0,6.6,10),_.rotation.x=-.061,u(_,v,0,0,0,71.5,146.7,7.65,12.35,.58);let w=Vh(Ft(16776440,.04,.16),!0);u(_,w,0,0,-3.35,70.42,145.6,.96,11.82,.38),u(_,o,0,0,3.39,70.55,145.72,1.3,11.82,.45),t&&await t();let x=new Tn({color:328966,toneMapped:!1});u(_,x,0,0,4.049,64.65,139.8,.045,9.3);let A=y(_,0,0,4.09,64.55,64.55/e,n),F=g(800,200,E=>{E.fillStyle="#020204",E.beginPath(),E.moveTo(0,0),E.lineTo(800,0),E.lineTo(800,24),E.bezierCurveTo(696,24,778,195,655,195),E.lineTo(145,195),E.bezierCurveTo(22,195,104,24,0,24),E.fill()});y(_,0,67.38,4.125,30,6.32,F),m(_,S,-9.17,67.1,4.149,1.9,.04),m(_,h,-9.17,67.1,4.18,1.42,.04),m(_,f,-9.45,67.36,4.22,.23,.045),u(_,l,0,71.13,4.105,12,.83,.09,.4),y(_,0,71.13,4.17,11.4,.61,g(342,18,E=>{E.fillStyle="#07070a";for(let U=3;U<342;U+=6)for(let L=3;L<18;L+=6)E.fillRect(U,L,4,4)}));let C=new Tn({color:16448250,toneMapped:!1});u(_,C,0,-67.61,4.105,23.2,.87,.04,.43),y(_,0,66.3,4.127,59,7,g(1200,140,E=>{E.fillStyle=E.strokeStyle="#fff",E.font="600 58px system-ui",E.fillText("9:41",90,92);let U=(L,Z,re,W,ie)=>{E.beginPath(),E.roundRect(L,Z,re,W,ie),E.fill()};for(let L=0;L<4;L++)U(931+L*14,94-11*(L+1),10,11*(L+1),3);E.lineWidth=7;for(let L of[6,18,31])E.beginPath(),E.arc(1020,91,L,Math.PI*1.24,Math.PI*1.76),E.stroke();E.lineWidth=3,E.beginPath(),E.roundRect(1060,59,76,36,9),E.stroke(),U(1065,64,61,26,5),U(1139,70,4,14,2)})),t&&await t();let I=Ft(16776695,.03,.35),D=Ft(14801872,.58,.23),B=Ft(263176,.18,.3);u(_,w,17.75,55.2,-4.24,30.92,30.53,1.82,8.94,.86),u(_,I,17.75,55.2,-5.04,30.1,29.7,.45,8.5,.2);let P=Ft(1052696,.14,.42),G=Ft(16446182,.8,.2),H=Ft(1119008,.25,.12);H.transparent=!0,H.opacity=.115,H.depthWrite=!1;let V=Ft(263185,.42,.09);V.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 r=reflect(normalize(-vViewPosition),normal);
      float a=length(r.xy-vec2(-.18,.23));
      float b=length(r.xy-vec2(.19,-.17));
      outgoingLight=outgoingLight*.42+vec3(.022,.035,.092)*pow(abs(r.x),2.)
          +vec3(.13,.21,.53)*(1.-smoothstep(.01,.125,a))
          +vec3(.064,.046,.16)*(1.-smoothstep(.025,.175,b));
      #include <opaque_fragment>`)};for(let[E,U,L]of[[23.82,61.35,.86],[11.57,49,1]]){let Z=(re,W)=>{let ie=W.map(([be,le])=>new ue(be,le)),se=new Tt(new Kr(ie,80),re);se.position.set(E,U,-5.24),se.rotation.x=-Math.PI/2,_.add(se)};Z(D,[[7.67,0],[7.54,.06],[7.33,.105],[7.22,.19],[7.2,.3]]),Z(G,[[7.22,.11],[7.22,1.31],[7.19,1.42],[7.1,1.51],[6.98,1.56],[6.27,1.56],[6.2,1.49],[6.18,1.32]]),Z(c,[[7.155,1.46],[7.1,1.525],[7.01,1.565],[6.92,1.56]]),Z(P,[[6.23,.09],[6.21,1.44],[6.14,1.51],[5.98,1.51],[5.93,1.4],[5.92,.1]]),m(_,B,E,U,-5.34,6.12,.13),Z(o,[[5.97,.45],[5.97,1.36],[5.85,1.4],[4.36*L,1.4],[4.11*L,1.29],[3.91*L,.94],[3.6*L,.72]]),Z(h,[[3.96*L,1.05],[3.72*L,.92],[3.35*L,.82],[3.22*L,.61]]),Z(V,[[3.58*L,.55],[3.12*L,.76],[2.5*L,.91],[1.75*L,1.035],[1.1*L,1.11],[.5*L,1.15],[0,1.16]]),Z(H,[[6.03,1.39],[5.98,1.47],[5.76,1.49],[0,1.49]])}m(_,D,9.9,63.15,-5.26,3.06,.22),m(_,C,9.9,63.15,-5.39,2.77,.1),y(_,9.9,63.15,-5.48,5.32,5.32,g(200,200,E=>{let U=E.createLinearGradient(0,0,200,0);for(let[L,Z]of[[0,"#fcf5dd"],[.47,"#ffe0ab"],[.53,"#fff5ce"],[1,"#faf9ef"]])U.addColorStop(L,Z);E.fillStyle=U,E.beginPath(),E.arc(100,100,100,0,Math.PI*2),E.fill(),E.strokeStyle="#ffffff91";for(let L=14;L<100;L+=4)E.beginPath(),E.arc(100,100,L,0,Math.PI*2),E.stroke()})).rotation.y=Math.PI,m(_,D,25.17,47.5,-5.3,1.21,.17),m(_,Ft(4539976),25.17,47.5,-5.41,1.03,.12);for(let[E,U,L]of[[1,15,17.9],[-1,39,6.3],[-1,24,10.2],[-1,10,10.2]])u(_,l,E*35.75,U,0,3.15,L+.19,.14,1.42,.05).rotation.y=Math.PI/2,u(_,v,E*35.96,U,0,2.92,L,.75,1.35,.23).rotation.y=Math.PI/2;t&&await t();for(let E of[-35.74,35.74])for(let U of[-55,55])u(_,a,E,U,0,6.9,1.17,.09,.19).rotation.y=Math.PI/2;d(_,c,0,-73.38,0,8.76,3,.16,1.46),d(_,l,0,-73.5,0,8.35,2.6,.11,1.26);for(let E of[-1,1])m(_,D,E*5.93,-73.39,0,.68,.2,"y");for(let E of[-1,1])for(let U=0;U<(E===1?6:3);U++)m(_,l,E*(8.4+U*2.35),-73.38,0,.68,.2,"y");t&&await t();let Q=new vt;return Q.position.copy(_.position),Q.rotation.copy(_.rotation),b.add(Q),m(Q,a,0,0,-5.05,27.8,1.7),m(Q,r,0,0,-7.8,28.1,4.4),m(Q,c,0,0,-10,27.45,.42),m(Q,a,0,0,-10.4,26.95,.49),m(Q,r,0,0,-14,10.7,7),u(b,r,0,-34,-8,17,99,7,7.9,2.9).rotation.x=.023,m(b,l,0,-82.4,-5,36,1.9,"y"),m(b,r,0,-79.1,-5,37.8,5.1,"y"),m(b,c,0,-76.55,-5,37.42,.48,"y"),m(b,a,0,-75.99,-5,36.89,.81,"y"),p(_,0,-3.9,26),s.scale.setScalar(.0117),s.userData={face:A,h:1.955,w:.91,r:.54,device:"phone",rig(E,U){_.position.y=6.6+E.off*U/.0117,_.rotation.z=E.roll},pose(E,U){let L=Ei.smoothstep(Math.cos(E)*Math.cos(U),-.15,.6);b.visible=L>0,b.position.z=-15*(1-L),b.position.y=-39*(1-L),b.scale.setScalar(L)}},s}async function Yf(n,e,t,i,s){let{root:r,metal:a,glass:o,rubber:l,steel:c,optic:h,glint:f,panel:u,flat:d,circle:m,print:y,logo:p,ink:g}=Xf(s);Vh(a).color.set(3552824),a.roughness=.38,a.metalness=.73;let v=Ft(592138,.21,.53),S=Vh(Ft(3947583,.62,.47)),_=Ft(5658202,.8,.25),b=new vt,w=new vt;r.add(b,w),b.position.set(0,-120,71),w.position.set(0,-112,-49),w.rotation.x=-.16,d(b,a,0,0,0,355.7,248.1,11.9,15,4.5),i&&await i(),d(b,a,0,4,0,355.8,248.1,4.95,15,.95),u(b,S,0,3.8,123.99,54,4,.26,2),u(b,_,0,2.1,124.15,52,.5,.1,.25);for(let I of[-152,152])for(let D of[-100,100])m(b,l,I,-6.7,D,11,2.6,"y");u(b,v,0,7.3,-121,280,5.5,6,2.7,1.3),i&&await i(),d(b,v,0,6.56,-41.8,279.5,115,.55,5),d(b,v,0,6.55,68.5,160.8,100.8,.28,5.1),d(b,S,0,6.63,68.5,160,100,.35,4.7,.15);for(let[I,D,B,P,G]of[[1,-94,15,4.7,.7],[1,-71,9,3.3,1.65],[1,-41,28,2.8,.4],[-1,-94,13,3.5,1.6],[-1,-70,9,3.3,1.65],[-1,-51,9,3.3,1.65],[-1,-22,4,4,2]])u(b,_,I*177.94,1,D,B+.68,P+.68,.15,G+.34).rotation.y=Math.PI/2,u(b,v,I*178.05,1,D,B,P,.14,G).rotation.y=Math.PI/2,B===9&&(u(b,S,I*178.14,1,D,6.66,.72,.08,.2).rotation.y=Math.PI/2);i&&await i();let x=g(420,1284,I=>{I.fillStyle="#060608";for(let D=0;D<36;D++)for(let B=0;B<125;B++)I.beginPath(),I.arc(D*11.4+(B%2?7.2:1.5),B*10.25+5,3.8,0,2*Math.PI),I.fill()});for(let I of[-159,159])y(b,I,6.56,-41.8,35,107,x).rotation.x=-Math.PI/2;Wf(b),i&&await i(),u(w,a,0,122,0,355.7,245.5,5.25,12.3,1.92),u(w,o,0,122,2.54,354.1,244.3,1.15,11.3,.5),u(w,v,0,124.4,3.12,346,224.1,.14,7);let A=y(w,0,124.4,3.34,344.6,e>2?223.78:344.6/e,n);i&&await i(),u(w,o,0,234.1,3.38,35.7,8.2,.33,2.9),m(w,h,0,233.5,3.58,2,.22),m(w,f,.33,233.8,3.74,.61,.11),p(w,122,-2.72,61),r.scale.setScalar(.00885);let F=new k(0,-113,-51),C=b.position.clone().sub(F);return r.userData={face:A,h:2.32,w:3.17,r:1.75,device:"mac",rig({lid:I,fold:D}){w.rotation.x=I<0?-.16+1.3*I:-.16+(Math.PI/2+.16)*I;let B=-D*(Math.PI/2+.13);b.rotation.x=B,b.position.copy(C).applyAxisAngle(b.up.set(1,0,0),B).add(F),D&&(b.position.z+=9*D)}},r}var li=Math.PI*2,Zf=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n,i)),_r=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),Wh=(n,e,t)=>n+(e-n)*t,Ts=(n,e,t=0,i)=>new Bn({color:n,roughness:e,metalness:t,...i});function xr(n,e,t,i,s,r,a=!0){let o=[],l=[],c=[],h=i+1;for(let d=0;d<s.length;d++)for(let m=0;m<=i;m++){let[y,p,g,v=m/i,S=d/(s.length-1)]=r(m/i,s[d],d,m);if(o.push(y,p,g),l.push(v,S),!d||!m)continue;let _=d*h+m;c.push(_-h-1,_-h,_,_-h-1,_,_-1)}let f=new kt;if(f.setAttribute("position",new lt(o,3)),f.setAttribute("uv",new lt(l,2)),f.setIndex(c),f.computeVertexNormals(),a){let d=f.attributes.normal,m=new k,y=new k;for(let p=0;p<d.count;p+=h)m.fromBufferAttribute(d,p).add(y.fromBufferAttribute(d,p+i)).normalize(),d.setXYZ(p,m.x,m.y,m.z),d.setXYZ(p+i,m.x,m.y,m.z)}let u=new Tt(f,t);return u.name=e,u.castShadow=!0,u.receiveShadow=!0,n.add(u),u}function ts(n,e,t,i,s=144){let r=[0];for(let o=1;o<i.length;o++){let[l,c]=i[o],[h,f]=i[o-1];r[o]=r[o-1]+Math.hypot(l-h,c-f)}let a=xr(n,e,t,s,i,(o,[l,c],h)=>[l*Math.sin((o-.5)*li),c,l*Math.cos((o-.5)*li),o,r[h]/r.at(-1)]);if(t.anisotropy){let o=new Float32Array(4*a.geometry.attributes.position.count);for(let l=0;l<o.length;l+=4){let c=(l/4%(s+1)/s-.5)*li;o.set([Math.cos(c),0,-Math.sin(c),1],l)}a.geometry.setAttribute("tangent",new Mn(o,4))}return a}function Hh(n,e,t){let i=n%1<.5?1:-1,s=t-e,r=e*li/4,a=2*(s+r),o=n%.5*2*a;if(o>=r&&o<=a-r)return[i*e,i*(s+r-o)];let l=Math.min(o,a-o)/e;return[i*e*Math.sin(l),i*(o<r?1:-1)*(s+e*Math.cos(l))]}function qh(n,e,t,i,s,r,a=0){let o=Ts(i,.34,s,{alphaMap:e,transparent:!0,depthWrite:!1,alphaTest:.015,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,...a&&{bumpMap:e,bumpScale:a}}),l=xr(n,"Quokka",o,64,[0,1],(c,h)=>[...r((c-.5)*t,(h-.5)*t*704/2544),c,h],!1);l.castShadow=!1}function Xh(n,e,t,i,s,r,a,o){qh(n,e,s,r,a,(l,c)=>[t*Math.sin(l/t),i+c,t*Math.cos(l/t)],o)}function Qv(n){let e=n?192:64,t=512,i=new Uint8Array(4*e*t),s=997,r=()=>(s=s*16807%2147483647)/2147483647-.5,a=Array.from({length:e},r);for(let l=0;l<t;l++){let c=r();for(let h=0;h<e;h++){let f=(l*e+h)*4;if(n){let u=h+.52*Math.sin(l*.022+h*.12),d=Math.floor(u+e),m=u+e-d,p=Wh(a[d%e],a[(d+1)%e],m)*24+Math.sin(.33*u)*5+Math.sin(.085*u)*7+r()*12;i.set([226+p*.76,178+p,129+p,255],f)}else{let u=204+c*47+r()*15;i.set([u,u,u,255],f)}}}let o=new ii(i,e,t);return o.wrapS=o.wrapT=Vi,o.generateMipmaps=!0,o.minFilter=Dn,o.magFilter=Lt,n?o.colorSpace=bt:o.repeat.set(3,2),o.needsUpdate=!0,o}function Jf(n,e,t,i,s){let r=new rr({map:e,roughness:t?.5:.36,clearcoat:t?.22:.47,clearcoatRoughness:t?.31:.2}),a=Ts(t?13947856:12567753,.37,t?.14:.89);ts(n,"Recessed base",a,t?[[0,3.2],[37,3.2],[41,3.12],[43.5,2.9],[44.5,2.55],[45,2.1],[46,.6],[46.5,.19],[47,0],[48,.02],[49,.35]]:[[0,2.6],[18,2.6],[23,2.53],[23.6,2.4],[24.3,2],[25,1.2],[25.8,.25],[26.6,0],[27.6,.05],[28.3,.45]]);let l=t?[[49,.35],[50.2,.75],[51.4,1.5],[53.2,3.4],[54.8,6],[55.95,9.2],[56.6,12.8],[56.8,17],[56.8,24],[56.8,53],[56.8,71],[56.8,76.4],[56.8,79.8],[56.8,80.8],[56.73,81.1],[56.6,81.25]]:[[28.3,.45],[28.9,1.1],[29.6,2.3],[31,4.4],[32.6,6.7],[34,8.9],[34.95,11.2],[35.4,13.8],[35.5,16.5],[35.5,i-49.4],[35.42,i-49.24],[35.2,i-49.06]],c=ts(n,"Glazed print",r,l,192);if(t){let h=c.geometry.attributes.position,f=new Float32Array(h.count*3),u=e.name==="autumn"?1:-1;for(let d=0;d<h.count;d++){let m=h.getX(d)*u,y=h.getY(d),p=.43*Math.exp(-Math.max(0,81-y)/2.45),g=.34*Math.exp(-y/6),v=.23*_r((m-29)/28);f.fill((1-p-g)*(1-v),d*3,d*3+3)}c.geometry.setAttribute("color",new Mn(f,3)),r.vertexColors=!0}ts(n,"Edge under seal",a,t?[[56.6,81.25],[56.1,81.4],[54,81.4]]:[[35.2,i-49.06],[34.8,i-48.98],[33,i-48.98]]),t?Xh(n,s,56.84,e.name==="autumn"?32.6:35.2,31,12040376,.85):Xh(n,s,35.54,i===231?32:28,34.65,14868953,.86)}async function ey(n,e,t,i,s,r){Jf(n,e,!0,106.7,t),ts(n,"Seal",Ts(1447447,.71),[[54,80.8],[56.15,80.9],[56.3,81.3],[56.3,82.6],[54,82.8]]),r&&await r();let a=new rr({color:s,roughness:.48,metalness:.91,anisotropy:.48,anisotropyRotation:Math.PI/2,roughnessMap:i,bumpMap:i,bumpScale:6e-5});ts(n,"Radially brushed lid",a,[[55.6,83.4],[56.3,82],[56.8,81.85],[57.15,82],[57.35,82.4],[57.35,83],...Zf(14,o=>[54.85+2.5*Math.cos(o*li/4),104.1+2.5*Math.sin(o*li/4)]),[54,106.6],[23.4,106.6],[22.6,106.64],[22,106.78],[21.5,106.82],[21,106.72],[20.6,106.45],[20.3,106.05],[19.9,105.5],[19.5,105.05],[19,104.72],[18.4,104.55],[17.6,104.5],[17,104.5],[1,104.5],[0,104.5]],192),qh(n,t,29.3,15130324,.65,(o,l)=>[o,104.55,-l])}function ty(n,e,t){let i=[[-34.8,-1.7,.01],[-34.6,-1.7,3.1],[-33.7,-1.65,5.7],[-32,-1.5,7.4],[-29.8,-1.3,8.2],[-27.6,-.65,8.9],[-25.3,-.08,10.1],[-23,0,11.7],[-20.2,0,13.1],[-17,0,13.75],[-13,0,13.95],[0,0,13.95],[13,0,13.95],[17,0,13.7],[20.4,0,12.7],[23,0,11.2],[25.2,0,10.1],[27.5,0,9.7],[31.5,0,9.4],[36,-1,9.15],[40.2,-4.1,8.87],[43.2,-9.2,8.8],[44.4,-15.4,8.8],[43.9,-22,8.8],[42,-29,8.9],[39.6,-35,9.15],[37.6,-39.4,9.3],[36.6,-41.3,9.3],[35.8,-42.25,9.3],[34.7,-42.83,9.3],[32,-43,9.3]],s=new bi(i.map(a=>new k(...a))),r=Zf(150,a=>{let{x:o,y:l,z:c}=s.getPoint(a),h=s.getTangent(a),f=Math.atan2(h.y,h.x),u=4-1.1*_r((-o-24)/9)-1.7*_r((o-27.5)/8),d=Math.min(c*.95,u*.42,1.35),m=c-d,y=[[-m,0],[-m*.88,0],[0,0],[m*.88,0]];function p(g,v,S){for(let _=0;_<=6;_++){let b=(S+_/6)*li/4;y.push([g+d*Math.cos(b),v+d*Math.sin(b)])}}p(m,d,-1),p(m,u-d,0);for(let g=1;g<16;g++){let v=1-g/8;y.push([m*v,u-.7*_r((o-29)/7)*(1-v**6)])}return p(-m,u-d,1),p(-m,d,2),y.map(([g,v])=>[g,t+l-v*Math.cos(f),-o-v*Math.sin(f)])});xr(n,"Silicone cap and carry loop",e,r[0].length-1,r,(a,o,l,c)=>o[c])}function ny(n,e,t,i,s,r){Jf(n,e,!1,s,t);let a=Ts(15461095,.36),o=Ts(r,.49);ts(n,"Seal",Ts(1447447,.71),[[34.2,s-50],[34.2,s-34]]),ts(n,"Lip",a,[[33.5,s-49],[35,s-49],[35.3,s-48.88],[35.42,s-48.6],[35.42,s-47.85],[35.3,s-47.63],[33.5,s-47.55]]),ts(n,"Silicone collar",o,[[34,s-47.45],[35.3,s-47.4],[35.5,s-47.27],[35.59,s-47.05],[35.62,s-46.75],[35.62,s-36.4],[35.59,s-36.1],[35.5,s-35.88],[35.3,s-35.75],[34,s-35.7]]),Xh(n,t,35.655,s-41.48,35.8,o.color.clone().multiplyScalar(.63),0,-.004);let l=new bi([[35.15,0,35.2],[33.3,5,35],[30.3,9.3,34],[24.6,14.8,31.2],[17.2,20.3,27.8],[13.9,24,25.9],[12.75,27,24.6],[12.4,31.6,24]].map(f=>new k(...f))),c=[new k(33.8,0,33.8),...l.getPoints(64),new k(11.9,32.2,23.5)];xr(n,"Moulded shoulder",a,144,c,(f,{x:u,y:d,z:m})=>{let[y,p]=Hh(f,u,m),g=_r((d-7)/14.5),v=Wh(u*Math.sin(f*li),y,g),S=Wh(m*Math.cos(f*li),p,g),_=(Math.atan2(Math.abs(v),Math.abs(S))*360/li-39)/13,w=1-2.3*Math.exp(-_*_-((d-20)/5.6)**2)*(1-_r((d-27)/4))/Math.hypot(v,S);return[v*w,s-35.55+d,S*w]}),ty(n,o,s);let h=Ts(16777215,.48,0,{map:i,bumpMap:i,bumpScale:12e-5});xr(n,"Bamboo inlay",h,96,[[.25,-.6],[.1,.09],[0,.28],[-.1,.42],[-.3,.5],[-10.2,.5]],(f,[u,d])=>{let[m,y]=Hh(f,10.2+u,20.6+u);return[m,s+d,y,.5+m/21,.5+y/42]}),qh(n,t,35.3,8738102,0,(f,u)=>[-u,s+.56,-f],-.004),xr(n,"Magnet",h,96,[[0,-.6],[0,.75],[.1,1.05],[.35,1.3],[.8,1.42],[1.3,1.45],[8.6,1.45]],(f,[u,d])=>{let[m,y]=Hh(f,8.6-u,20.5-u),p=35.5+d,g=m/35.5+Math.PI;return[p*Math.sin(g),(s-49.4)/2+4-y,p*Math.cos(g),.5+m/18,.5+y/42]})}async function $f(n,e){let t=new vt,i=new wi,s=[];function r(v){let S;return s.push(new Promise((_,b)=>{S=i.load("materials/"+n+"-"+v+".webp",_,void 0,b)})),s.at(-1).catch(()=>{}),S.name=v,S.anisotropy=4,v!=="brand"&&(S.colorSpace=bt),S}let a=n==="steel",o=a?.00905:.0106,l=(a?231.5:106.82)*o,c=r("brand"),h=Qv(a),f=document.createElement("canvas");f.width=f.height=256;let u=f.getContext("2d"),d=u.createRadialGradient(128,128,0,128,128,128);for(let[v,S]of[[0,.76],[.46,.65],[.54,.4],[.64,.15],[.8,.048],[1,0]])d.addColorStop(v,"rgba(0,0,0,"+S+")");u.fillStyle=d,u.fillRect(0,0,256,256);let m=new Tn({map:new Sn(f),transparent:!0,depthWrite:!1}),y=a?107:183,p=new fn(y,y);for(let v of[-1,1]){e&&await e();let S=new vt,_=v<0;a?ny(S,r(_?"geo":"season"),c,h,_?231:192,_?2257039:9910587):await ey(S,r(_?"autumn":"tropical"),c,h,_?12551766:6719591,e);let b=new Tt(p,m);b.rotation.x=-Math.PI/2,b.position.y=-.12,S.add(b),S.scale.setScalar(o),S.position.set(v*(a?.43:.68),-l/2,v*.073),S.rotation.y=a?-.61:v*.04,t.add(S)}let g=t.children.map(v=>({o:v,x:v.position.x,turn:v.rotation.y}));return t.userData={h:l,w:a?1.51:2.58,r:1.35,ready:Promise.all(s),rig({gap:v,spin:S},_){g.forEach(({o:b,x:w,turn:x},A)=>{b.position.x=w+Math.sign(w)*v*_,b.rotation.y=x+(S?S[A]:0)})}},t}var Sa=new k;function zn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Sa.copy(e),Sa[i]=0,Sa.normalize();let c=.5*a/(a+o),h=1-Sa.angleTo(n)/l;return Math.sign(Sa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Xl=class n extends Xi{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,h=new k(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,y=new k,p=.5/a;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/m)){case 0:y.set(1,0,0),d[v+0]=zn(y,c,"z","y",r,i),d[v+1]=1-zn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[v+0]=1-zn(y,c,"z","y",r,i),d[v+1]=1-zn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[v+0]=1-zn(y,c,"x","z",r,e),d[v+1]=zn(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[v+0]=1-zn(y,c,"x","z",r,e),d[v+1]=1-zn(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[v+0]=1-zn(y,c,"x","y",r,e),d[v+1]=1-zn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[v+0]=zn(y,c,"x","y",r,e),d[v+1]=1-zn(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Kf(n){let t=new Uint8Array(262144),i=261,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=Float32Array.from({length:64},()=>s()-.5);for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=4*(l+o*256),h=l>>2,f=o>>2,u=(l%4-1.5)/1.5,d=(o%4-1.5)/1.5,m=n?(h+2*f)%4<2:(2*h+f)%4===0,p=(1-(m?u*u:d*d)*.44)*(211+59*(s()-.5)+49*(m?r[h]:r[f])+12*r[(h+f*3)%64]+(n?15*(h%2):0));t[c]=t[c+1]=t[c+2]=Math.min(255,p),t[c+3]=255}let a=new ii(t,256,256);return a.wrapS=a.wrapT=Vi,a.generateMipmaps=!0,a.minFilter=Dn,a.magFilter=Lt,a.anisotropy=4,a.colorSpace=bt,a.needsUpdate=!0,a}function iy(){let n=document.createElement("canvas");n.width=512,n.height=128;let e=n.getContext("2d");e.setTransform(8,0,-1.7,8,24,0),e.strokeStyle=e.fillStyle="#eeeef0",e.lineWidth=1.1,e.beginPath(),e.arc(7.7,8,6.8,0,Math.PI*2),e.stroke(),e.fill(new Path2D("M5.5 2h4.4v4H14v4H9.9v4H5.5v-4h-4V6h4Z")),e.font="900 10px Arial, sans-serif";for(let[i,s]of[["SWISS",7.4],["PEAK",15]])e.save(),e.translate(16.4,s),e.scale((i==="SWISS"?43:39)/e.measureText(i).width,.91),e.fillText(i,0,0),e.restore();e.lineWidth=.42,e.beginPath(),e.arc(57,11.5,1.3,0,2*Math.PI),e.stroke();let t=new Sn(n);return t.colorSpace=bt,t}function jf(){let n=new vt,e=new vt,t=k,i=Math.PI;n.add(e);let s=2.6/695;e.scale.setScalar(s),e.position.y=-232*s,n.userData={w:695*s,h:464*s,r:1.28};let r=Kf(!1),a=Kf(!0),o=(E,U,L=0,Z={})=>new Bn({color:E,roughness:U,metalness:L,vertexColors:!0,...Z}),l=o(6645353,.78,0,{map:r,bumpMap:r,bumpScale:.0012}),c=o(3750203,.83,0,{map:a,bumpMap:a,bumpScale:.0016}),h=o(2302501,.75),f=o(1644570,.63),u=o(6908272,.25,.95),d=o(3750204,.4,.55),m=o(6908266,.9),y=o(16777215,.63,0,{map:iy(),transparent:!0,alphaTest:.01,depthWrite:!1}),p=new Map;function g(E){return p.has(E)||p.set(E,{xyz:[],uv:[],rgb:[],idx:[]}),p.get(E)}function v(E,U,L,Z,re=!1){let{xyz:W,uv:ie,rgb:se,idx:be}=g(E),le=W.length/3,Ce=U+1;for(let Xe=0;Xe<=L;Xe++)for(let Re=0;Re<=U;Re++){let[ke,Ve,K,ce=0,de=0,Ae=1]=Z(Re/U,Xe/L,Re,Xe);if(W.push(ke,Ve,K),ie.push(ce,de),se.push(Ae,Ae,Ae),!Re||!Xe)continue;let pe=le+Xe*Ce+Re,He=pe-Ce-1,Ie=He+1,$e=pe-1;re?be.push(He,$e,Ie,Ie,$e,pe):be.push(He,Ie,$e,Ie,pe,$e)}}function S(E,U){let{xyz:L,uv:Z,rgb:re,idx:W}=g(E),ie=L.length/3;for(let se of U.attributes.position.array)L.push(se);for(let se of U.attributes.uv.array)Z.push(se);for(let se=0;se<U.attributes.position.count;se++)re.push(1,1,1),U.index||W.push(se+ie);if(U.index)for(let se of U.index.array)W.push(ie+se);U.dispose()}function _(E,U,L,Z,re,W,ie,se=1,be=0){S(E,new Xl(re,W,ie,2,se).rotateZ(be).translate(U,L,Z))}let b=(E,U=!1)=>new bi(E.map(L=>new t(...L)),U);function w(E,U,L,Z=48,re=!1){S(E,new jr(b(U,re),Z,L,7,re))}function x(E,U,L=5,Z=.46){let re=b(U),W=Math.floor(re.getLength()/L),ie=new t(0,0,1);for(let se=0;se<W;se++){let be=re.getPointAt(se/W),le=re.getPointAt((se+.67)/W),Ce=le.clone().sub(be).normalize(),Xe=new t().crossVectors(Ce,ie).normalize().multiplyScalar(Z),Re=new t().crossVectors(Xe,Ce);v(E,4,1,(ke,Ve)=>{let K=ke*2*i;return(Ve?le:be).clone().addScaledVector(Re,Math.cos(K)).addScaledVector(Xe,Math.sin(K)).toArray()})}}let A=E=>1-.025*(E/393)**2;function F(E,U=0){let L=48-U*.7,Z=280-U-L,re=196.5-U-L,W=E*8,ie=Math.floor(W)%8,se=W-Math.floor(W),be=Math.floor(ie/2),le=be*i/2,Ce,Xe;return ie%2?(Ce=(be===0||be===3?Z:-Z)+L*Math.cos(le+se*i/2),Xe=(be<2?re:-re)+L*Math.sin(le+se*i/2)):(Ce=[Z+L,Z*(1-2*se),-Z-L,Z*(2*se-1)][be],Xe=[re*(2*se-1),re+L,re*(1-2*se),-re-L][be]),Xe+=196.5,[Ce*A(Xe),Xe]}let C=(E,U)=>(1-(E/280)**2)*(1-((U-196.5)/196.5)**2),I=(E,U)=>39.5+8*C(E,U)+.78*Math.sin(E*.039+U*.035)+.39*Math.sin(U*.055-E*.02),D=[[-38,16],[-37,11],[-34,7],[-30,4],[-25,2],[-17,.5],[-8,0],[0,.5],[12,0],[23,1.5],[30,4],[35,8],[38,16]];v(l,160,D.length-1,(E,U,L,Z)=>{let[re,W]=D[Z],[ie,se]=F(E,W);return[ie,se,re,E*27,re/64,1-.34*Math.exp(-re*re/64)]});for(let E of[-1,1]){v(l,160,26,(L,Z)=>{let[re,W]=F(L,16),ie=re*(1-Z),se=W*(1-Z)+Z*196.5,be=38+(I(ie,se)-38)*Math.min(1,Z*8);return[ie,se,E*be,ie/82,se/82,Math.min(1,.58+Z*6)]},E<0);let U=Array.from({length:80},(L,Z)=>[...F(Z/80,13),E*37.4]);if(w(h,U,2.4,185,!0),E>0)for(let L of[-1,1]){let Z=[[L*244,17,39],[L*241,34,40],[L*241,80,40]];w(h,Z,1.1,14)}}v(y,14,4,(E,U)=>{let L=150+E*56,Z=37+U*14+L*.015;return[L,Z,I(L,Z)+.88,E,U]});function B(E,U){let L=(E-.5)*545,Z=59+9*(L/270)**2+U*(179-17*(L/270)**2)+1.4*Math.sin(L*.018),re=I(L,Z)+5+3*Math.sin(U*i)-9*(L/272)**18;return[L,Z,re,L/79,Z/79,.72+.28*Math.sin(U*i)**.3]}v(l,90,18,B);for(let E of[0,1])v(h,2,18,(U,L)=>{let[Z,re,W]=B(E,L);return[Z,re,W-15*U]},!E);for(let E of[0,1]){let U=Array.from({length:28},(L,Z)=>B(Z/27,E).slice(0,3));w(h,U,1.6,72),x(m,U.map(([L,Z,re])=>[L,Z+(E?-4:4),re+1])),v(h,90,1,(L,Z)=>{let[re,W,ie]=B(L,E);return[re,W,ie-8*Z]},!E)}let P=[[-241,231],[-239,299],[-229,344],[-205,361],[-146,365],[0,365],[150,365],[205,361],[229,342],[239,290],[240,231]].map(([E,U])=>[E,U,I(E,U)+.4]),G=Array.from({length:61},(E,U)=>[...F(.06+.505*U/60),0]);for(let E of[-1,1]){let U=G.map(([L,Z])=>[L+Math.sign(L)*Math.max(0,Math.abs(L)-228)/90,Z+.5*Math.max(0,(Z-345)/48),E*8]);w(h,U,1.3,136),x(m,U.map(([L,Z,re])=>[L+Math.sign(L)*Math.max(0,Math.abs(L)-228)/64,Z+Math.max(0,(Z-345)/48),re+E*3]),4.4,.43)}for(let E of[P,G])w(f,E,5.25,145),x(d,E.map(([U,L,Z])=>Z?[U,L,Z+4.75]:[U+Math.sign(U)*Math.max(0,Math.abs(U)-228)/12,L+4*Math.max(0,(L-345)/48),Z]),3.5,1.53);_(u,-241,246,48,10,15,6,2),w(u,[[-245,245,49],[-245,234,54],[-241,230,55],[-237,234,54],[-237,245,49]],1.5,20),_(f,-241,216,54,10,32,5,1.7,-.018);for(let E of[-1,1])_(u,9*E,399,0,16,5,10,1.8),w(u,[[5*E,401,0],[10*E,405,0],[20*E,402,0],[21*E,398,0]],1.7,15),_(u,34*E,399,0,28,3,9,1.4);let H=E=>Math.min(1,Math.max(0,E)),V=E=>H(E)**2*(3-2*H(E));function Q(E,U,L,Z,re=c,W=46,ie=!0){let se=b(E),be=se.getLength(),le=Array.from({length:W+1},(Xe,Re)=>{let ke=Re/W,Ve=se.getPointAt(ke),K=se.getTangentAt(ke),ce=new t(...Z(Ve,ke));ce.addScaledVector(K,-K.dot(ce)).normalize();let de=new t().crossVectors(K,ce).normalize(),Ae=typeof U=="function"?U(Ve):U,pe=typeof L=="function"?L(Ve):L;return(He,Ie)=>Ve.clone().addScaledVector(ce,Ae*.5*He).addScaledVector(de,pe*.5*Ie).toArray()}),Ce=[[-1,0],[-.98,-.84],[-.93,-1],[0,-1.12],[.93,-1],[.98,-.84],[1,0],[.98,.84],[.93,1],[0,1.12],[-.93,1],[-.98,.84],[-1,0]];v(re,12,W,(Xe,Re,ke,Ve)=>{let[K,ce]=Ce[ke];return[...le[Ve](K,ce),K*(+U||42)/98,Re*be/49]});for(let Xe of[0,W])v(re,12,1,(Re,ke,Ve)=>le[Xe](...Ce[Ve].map(K=>K*(1-ke))),!Xe);if(ie)for(let Xe of[-.85,.85])for(let Re of[-1.04,1.04])x(m,le.map(ke=>ke(Xe,Re)),5.2,.34)}Q([[-299,198,0],[-309,164,-6],[-329,111,-26],[-354,55,-47],[-351,21,-62],[-327,6,-77],[-286,4,-82],[0,3,-95],[270,4,-86],[307,9,-75],[327,25,-63],[334,48,-53],[328,92,-34],[299,198,0]],42,4,({x:E,y:U})=>[Math.sign(E)*Math.sin(i*Math.min(1,U/198)**(E<0?2:1))*.86,0,1],c,168),Q([[-263,195,-37],[-235,195,-48],[0,193,-57],[235,195,-48],[263,195,-37]],54,4,()=>[0,1,0]);for(let E of[-1,1])Q([[-107,381,25],[-102,403,23],[-89,423,20],[-70,439,16],[-44,447,13],[0,449,13],[44,447,13],[70,439,16],[89,423,20],[102,403,23],[107,381,25]].map(([L,Z,re])=>[L,Z,E*re]),({y:L})=>23+25*V((433-L)/37),7,({x:L,y:Z})=>[L/115,H((Z-395)/52),-.27*E*V((Z-392)/18)*V((444-Z)/18)],c,72),Q([[-78,435,17*E],[-64,442,15*E],[-40,447,13*E],[0,449,13*E],[40,447,13*E],[64,442,15*E],[78,435,17*E]],27,({x:L})=>13+7*V((78-Math.abs(L))/27),()=>[0,1,0],c,38),Q([[E*108,392,-25],[E*108,388,-37],[E*108,376,-41],[E*108,350,-43]],45,5,()=>[1,0,0],c,16),x(m,[[E*126,353,-46],[E*90,353,-46]]),_(c,278*E,279,0,19,24,39,4),w(u,[[284*E,290,-21],[289*E,290,-20],[290*E,286,0],[289*E,290,20],[284*E,290,21],[284*E,268,18],[287*E,263,0],[284*E,268,-18]],2.2,38,!0),w(u,[[286*E,244,0],[283*E,254,-3],[287*E,268,-3],[293*E,267,0],[295*E,258,1],[293*E,246,1]],2.2,36,!0),_(u,293*E,231,0,10,26,10,2.5,E*.23),_(u,294*E,221,0,14,5,14,2),w(u,[[296*E,219,0],[296*E,215,-23],[299*E,196,-23],[299*E,196,0],[299*E,196,23],[296*E,215,23]],1.8,42,!0),Q([[299*E,197,0],[301*E,190,-1],[304*E,179,-3]],44,6,()=>[0,0,1],c,8,!1);_(f,-280,125,1,14,46,22,6),_(u,-287,126,1,1,17,9,.5),_(f,-287.7,126,1,1,15,7,.4),_(h,-288.5,126,3,1,12,2,.4);for(let[E,{xyz:U,uv:L,rgb:Z,idx:re}]of p){let W=new kt;W.setAttribute("position",new lt(U,3)),W.setAttribute("uv",new lt(L,2)),W.setAttribute("color",new lt(Z,3)),W.setIndex(re),W.computeVertexNormals();let ie=new Tt(W,E);ie.castShadow=ie.receiveShadow=!0,e.add(ie)}return n}var Qf=`
  float landing(vec2 p) {
    return 1.09 + .41 * p.y * sign(p.x);
  }
`,sy=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,ry=`
  uniform sampler2D artwork;
  uniform float age, shown;
  varying vec2 vUv;
  `+Qf+`
  void main() {
    vec4 ink = texture2D(artwork, vUv);
    vec2 p = vUv * 2. - 1.;
    float t = age - landing(p);
    ink.a *= smoothstep(-.09, .24, t);
    ink.rgb += vec3(.34, .44, .6) * exp(-86. * t*t);
    ink.a *= shown;
    gl_FragColor = ink;
    #include <colorspace_fragment>
  }
`,ay=`
  attribute vec3 seed;
  varying vec4 light;
  uniform float age, clock, pixel;
  `+Qf+`
  void main() {
    vec3 p = position;
    float phase = seed.x * 6.2831853;
    vec3 ice = vec3(.55, .74, 1.);
    vec3 silver = mix(ice, vec3(1.), seed.y);
    #if defined(GATHER)
      float wing = sign(p.x);
      float t = landing(p.xy) + .21 * (seed.y - .5);
      float run = clamp((t - age) / (.42 + .48*t), 0., 1.);
      float arc = .68 * (seed.z - .5) + .46 * p.y + run * (1.7 + seed.x);
      float radius = (1.25 + 2.4 * seed.z) * run * run;
      p.xy += wing * radius * vec2(sin(arc), -cos(arc));
      p.z += run * (seed.x * 3. - 1.) + radius * .12;
      float shine = smoothstep(.01,.26,age) * (1. - smoothstep(t, t + .26, age));
      vec3 tint = seed.x > .93 ? vec3(1.,.37,.19) : silver;
      light = vec4(tint, shine * (.27 + .48 * seed.y));
      gl_PointSize = pixel * (1.5 + 2.8 * seed.x * seed.x + run);
    #elif defined(GLINT)
      float flash = pow(max(0., cos(.98 * clock + phase)), 42.);
      light = vec4(silver, smoothstep(1.16, 1.6, age) * (.13 + .83 * flash));
      gl_PointSize = pixel * (14. + 27. * flash);
    #else
      float shimmer = .8 + .2 * sin(clock * (.52 + seed.y) + phase);
      float power = seed.z * seed.z * seed.z;
      light = vec4(silver, (.19 + power * .72) * shimmer);
      gl_PointSize = max(1., pixel * (1.3 + power * 2.8));
    #endif
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`,oy=`
  varying vec4 light;
  uniform float shown;
  void main() {
    vec2 q = abs(gl_PointCoord * 2. - 1.);
    float r2 = dot(q,q);
    #ifdef GLINT
      float star = exp(-128. * q.x*q.y) * pow(max(0.,1. - length(q)),2.);
      float intensity = star + .43 * exp(-12. * r2);
    #else
      float intensity = exp(-4.8*r2);
    #endif
    gl_FragColor = vec4(light.rgb, light.a * intensity * shown);
    #include <colorspace_fragment>
  }
`;function ly(n,e,t){let i=document.createElement("canvas"),s=256;i.width=i.height=s;let r=i.getContext("2d");if(!r)return[];r.drawImage(n,0,0,s,s);let a;try{a=r.getImageData(0,0,s,s).data}catch{return[]}let o=[],l=[];for(let c=0;c<s*s;c++)a[c*4+3]>128&&o.push(c);if(o.length)for(let c=0;c<t;c++){let h=o[Math.floor(e()*o.length)];l.push((h%s+e())*2/s-1,1-(Math.floor(h/s)+e())*2/s,0)}return l}function ep(n){let e=new vt,t=new vt,i=new vt;t.position.y=1,t.rotation.x=-Math.atan(.1),e.add(t),t.add(i);let s={shown:{value:1},age:{value:0},clock:{value:0},pixel:{value:1},artwork:{value:null}},r={transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:s},a=137,o=()=>(a=a*16807%2147483647)/2147483647,l=innerWidth<720;function c(C,I,D){let B=new kt;B.setAttribute("position",new lt(I,3));let P=Float32Array.from(I,(V,Q)=>C==="GLINT"&&Q%3===0?Q/I.length:o());B.setAttribute("seed",new Mn(P,3));let G=new qt({...r,defines:{[C]:1},blending:ra,vertexShader:ay,fragmentShader:oy}),H=new Or(B,G);return H.renderOrder=D,H.frustumCulled=!1,H}let h=[];for(let C=0;C<(l?1050:2100);C++)h.push((o()-.5)*(l?7:16),(o()-.5)*11,-.4-o()*3.4);let f=c("STARS",h,0);t.add(f);let u=new Tt(new fn(2,2),new qt({...r,vertexShader:sy,fragmentShader:ry}));u.renderOrder=1;let d=c("GLINT",[-.48,.61,0,.39,-.55,0,-.32,-.51,0,.28,.44,0],3);i.visible=!1,i.add(u,d);let m,y=!1,p,g,v=0,S=0,_=0,b=0,w,x=new Promise(C=>{w=C}),A=new wi;function F(C){if(y){C.dispose();return}if(C.colorSpace=bt,s.artwork.value=C,!n){let I=ly(C.image,o,l?2400:4800);I.length&&(m=c("GATHER",I,2),i.add(m))}i.visible=!0,w(C)}return A.load("../assets/mark.webp",F,void 0,()=>{y||A.load("../assets/mark-sm.webp",F,void 0,()=>w(null))}),e.userData={h:2,w:2,artwork:x,aim(C,I){v=C,S=I},replay(){p=void 0},show(C){s.shown.value=C},update(C,I=n){n=I;let D=Math.min(.05,Math.max(0,(C-(g??C))/1e3));g=C,i.visible&&p===void 0&&(p=C),n&&(p=C-2e3);let B=Math.min(2,(C-(p??C))/1e3);if(s.age.value=B,s.pixel.value=Math.min(devicePixelRatio||1,2)*(l?.82:1),m&&(m.visible=B<1.9),d.visible=!n,n){i.rotation.set(0,0,0),f.rotation.set(0,0,0);return}let P=s.clock.value+=D,G=1-Math.exp(-6*D);_+=(v-_)*G,b+=(S-b)*G,i.rotation.set(.09*b+.021*Math.sin(.56*P),.14*_+.043*Math.sin(.41*P),0),f.rotation.set(.09*b,.13*_,.005*P)},end(){y=!0,w(null),s.artwork.value?.dispose(),e.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()})}},e}function tp(n,e){let t=document.createElement("div");t.className="macDemo";let i=[[e("P\xE1tek 9.30","Friday 9:30"),e("Kalend\xE1\u0159","Calendar")],["Studio A",e("Mapy","Maps")],[e("Stativ","Tripod"),e("Zpr\xE1vy","Messages")]],s=u=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${u}"/></svg>`,r=e("Vymazat pozn\xE1mku","Clear note");t.innerHTML=`
    <div class="mdScene">
      <div class="mdNote">
        <div class="mdBar">
          <i aria-hidden="true"></i>
          <span>${e("Pozn\xE1mky","Notes")}</span>
          <button type="button" aria-label="${r}" title="${r}" disabled>
            ${s("M4 5v6h6M4 11a8 8 0 1 1 2 7")}
          </button>
        </div>
        <div class="mdSheet">
          <strong>${e("Nat\xE1\u010Den\xED","Video shoot")}</strong>
          <div class="mdText" role="status" aria-atomic="true"></div>
          <span class="mdPrompt">${e("Vyberte text ze schr\xE1nky","Pick a clip to paste")}</span>
        </div>
      </div>
      <div class="mdShelf" role="group" aria-label="${e("Uk\xE1zka historie schr\xE1nky","Clipboard history demo")}">
        <div class="mdTitle">
          ${s("M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 2h6a1 1 0 0 1 1 1v3H8V3a1 1 0 0 1 1-1ZM8 12h8M8 16h5")}
          ${e("Schr\xE1nka","Clipboard")}<small>${e("Uk\xE1zka","Demo")}</small>
        </div>
        ${i.map(([u,d])=>`
          <button class="mdClip" type="button" aria-pressed="false">
            <span>${u}</span>
            <small aria-hidden="true">${d}</small>
            ${s("M12 5v14M5 12h14")}
          </button>`).join("")}
      </div>
    </div>`,n.replaceChildren(t);let a=t.querySelector(".mdText"),o=t.querySelector(".mdBar button"),l=t.querySelectorAll(".mdClip"),c=new Map;function h(u,d){u.setAttribute("aria-pressed",String(d)),u.querySelector("path").setAttribute("d",d?"M4 12l5 5L20 6":"M12 5v14M5 12h14"),o.disabled=c.size===0}function f(u){c.get(u).remove(),c.delete(u),h(u,!1)}o.onclick=()=>{for(let u of c.keys())f(u);l[0].focus({preventScroll:!0})},l.forEach((u,d)=>{u.onclick=()=>{if(c.has(u))return f(u);let m=document.createElement("div");if(m.textContent=i[d][0],a.append(m),c.set(u,m),h(u,!0),!m.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let y=u.querySelector("span").getBoundingClientRect(),p=m.getBoundingClientRect();m.animate([{transform:`translate(${y.left-p.left}px, ${y.top-p.top}px)`,opacity:0},{opacity:1,offset:.22},{transform:"translate(0,0)"}],{duration:420,easing:"cubic-bezier(.16,1,.3,1)"})}})}function np(n){let e=document.querySelector("header .brand");if(!e||e.querySelector(".brandName"))return;let t="B\xE1rt",i=n("Bartolom\u011Bj","Bartholomew"),s=document.createElement("span"),r=document.createElement("span");s.className="brandName",s.dataset.long=i+" Brabec",s.setAttribute("aria-hidden","true"),s.append(r),r.textContent="B\xE1rt Brabec",e.setAttribute("aria-label",r.textContent),e.replaceChildren(e.querySelector("img"),s);let a=matchMedia("(prefers-reduced-motion: reduce)"),o="folio-signature",l=["translateY(.26em)","rotateX(-72deg)","scale(.92)","translateY(-.22em)"],c=t,h=0,f=0,u=!1,d,m;function y(){clearTimeout(d),!(u||document.hidden||document.querySelector("dialog[open]"))&&(d=setTimeout(g,c===t?4800:c===i?3900:7900))}function p(_,b=""){c=_;let w=_==="uonknomew"||_==="extermit";s.dataset.secret=w?_:b,r.textContent=w?_:_+" Brabec",_==="extermit"&&r.replaceChildren(...Array.from("ExtermiT",(x,A)=>{let F=document.createElement("i");return F.textContent=x,F.style.setProperty("--angle",[-7,6,-3,10,-8,5,-12,8][A]+"deg"),F.style.setProperty("--fall",[.04,-.01,.07,-.04,.025,.08,-.02,.12][A]+"em"),F})),m?.cancel(),!u&&r.animate&&(m=r.animate([{opacity:.15,filter:"blur(.12em)",transform:l[f++%l.length]},{opacity:1,filter:"blur(0px)",transform:"none"}],{duration:_==="extermit"?800:430,easing:"cubic-bezier(.16,.76,.19,1)"})),y()}function g(){if(u||document.hidden||document.querySelector("dialog[open]"))return;if(c!==t)return p(t);let _=Math.random();if(h++&&_<.012)return p("extermit");p(h>1&&_<.105?"uonknomew":i)}function v(){u=a.matches;try{u||=localStorage.getItem(o)==="still"}catch{}u?p(t):y()}let S="";addEventListener("keydown",_=>{if(!(u||_.altKey||_.ctrlKey||_.metaKey||_.repeat||_.key.length!==1||_.target.closest?.("input,textarea,select,[contenteditable],dialog")||document.querySelector("dialog[open]"))){S=(S+_.key.toLowerCase()).slice(-9);for(let b of["extermit","uonknomew","stutter"])S.endsWith(b)&&(p(b==="stutter"?t:b,b),S="")}}),document.addEventListener("visibilitychange",y),document.addEventListener("close",y,!0),a.addEventListener("change",v),addEventListener("storage",_=>{_.key===o&&v()}),addEventListener("pageshow",v),v()}var ip={inca:{n:96,w:2.65,h:1.5042,x:.0813,y:-.375,oy:.86,ow:2.419,oh:1.19,r:1.419},peak:{n:96,w:2.6083,h:1.925,x:.0563,y:-.1563,oy:.86,ow:2.474,oh:1.657,r:1.373},whim:{n:96,w:2.6417,h:1.5292,x:.1062,y:-.35,oy:.86,ow:2.382,oh:1.208,r:1.448},steel:{n:96,w:1.5708,h:1.8542,x:.1083,y:-.0583,oy:.86,ow:1.433,oh:1.72,r:.935},mark:{n:96,w:1.6375,h:1.8333,x:.0417,y:-.0479,oy:.86,ow:1.536,oh:1.72,r:.876}};var Pe=n=>document.querySelector(n),Cs=document.documentElement,jh=new URLSearchParams(location.search),pp;try{pp=localStorage.getItem("folio-language")}catch{}var Qh=/^(cs|cz|sk)/i.test(jh.get("lang")||pp||navigator.language),wn=Qh?0:1,Ke=(n,e)=>Qh?n:e;if(jh.get("lang"))try{localStorage.setItem("folio-language",Qh?"cs":"en")}catch{}Cs.lang=Ke("cs","en");var Pi=jh.has("embed");Pi&&Cs.classList.add("embed");var Zl=!1;Pe("#cover b").textContent=Ke("Bartolom\u011Bj Brabec","Bartholomew Brabec");Pe("#cover p").innerHTML=Ke("D\u011Bl\xE1m reklamy, videa a 3D pro firmy.<br>Tady jsou uk\xE1zky m\xE9 pr\xE1ce.","I make ads, videos and 3D for businesses.<br>This page shows my work.");Pe("#tag").textContent=Ke("Uk\xE1zky m\xE9 pr\xE1ce: reklamy, videa a 3D","My work: ads, videos and 3D");Pe("#normal").textContent=Ke("P\u0159ehled","Overview");Pe(".version").setAttribute("aria-label",Ke("Verze webu","Website version"));Pe("#lang").textContent=Ke("EN","CZ");Pe("#lang").href="?lang="+Ke("en","cs");Pe("#hello span").textContent=Ke("Napi\u0161te mi","Say hello");Pe("#hello").setAttribute("aria-label",Pe("#hello span").textContent);Pe("#sms").textContent=Ke("Jen SMS, pros\xEDm nevolejte","Text only, no calls please");Pe("#hint span").textContent=Ke("Ta\u017Een\xEDm oto\u010D\xEDte","Drag to rotate");Pe("#close").textContent=Ke("Zav\u0159\xEDt","Close");Pe("#stage").setAttribute("aria-label",Ke("3D n\xE1hled. Ta\u017Een\xEDm nebo \u0161ipkami nahoru a dol\u016F ot\xE1\u010D\xEDte. Kl\xE1vesami plus a minus m\u011Bn\xEDte velikost.","3D view. Drag or use up and down to rotate. Use plus and minus to zoom."));np(Ke);var mn=matchMedia("(prefers-reduced-motion:reduce)").matches;var on=Pe("#stage"),Rt=(()=>{try{return new Nl({canvas:on,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch(n){throw Pi?parent.document.querySelector("#show3D")?.remove():location.replace("../?klasika"),n}})();Rt.toneMapping=aa;Rt.toneMappingExposure=1.02;var Ps=new ps,Ot=new yn(26,1,.1,60);Rt.autoClear=!1;var cy=(n,e,t)=>{let i=new ps;i.background=new Je(...n);for(let[a,o,l,c,h,f,u=16777215]of e){let d=new Tt(new fn(c,h),new Tn({color:new Je(u).multiplyScalar(f),side:2}));d.position.set(a,o,l),d.lookAt(0,0,0),i.add(d)}let s=new fr(Rt),r=s.fromScene(i,t).texture;return s.dispose(),r};Ps.environment=cy([.3,.305,.32],[[-7,5,5,6,8,3.4,16774890],[8,3,3,3,9,2.8,15660031],[0,9,0,10,7,2.6],[1,1,-9,9,3,1.2],[0,-8,0,20,20,.3],[-3,.5,9,1.2,8,1.5],[4.5,0,8,.5,9,1.7]],.03);var mp=new na(16775406,2.1);mp.position.set(-3.2,5.6,4.2);Ps.add(mp);var hy=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createRadialGradient(128,128,60,128,128,128);t.addColorStop(0,"#000b"),t.addColorStop(.5,"#0005"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,256,256);let i=new fn(4.5,4.5),s=new Sn(n);return()=>{let r=new Tt(i,new Tn({map:s,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}})(),sp=Math.PI*2,Jh=(n,e)=>(n%e+e)%e,Yh={};function uy(n){if(Yh[n])return Yh[n];let e=ip[n],t=new Map,i=new Map;function s(r,a=!1){let o=a?i:t;if(!o.has(r)){let c=`spin/${n}/${a?"hd/"+r/2:"s/"+r}.webp`,h=fetch(c).then(f=>{if(!f.ok)throw Error(c);return f.blob()}).catch(f=>{throw o.get(r)===h&&o.delete(r),f});o.set(r,h)}let l=o.get(r);return o.delete(r),o.set(r,l),o.size>(a?6:32)&&o.delete(o.keys().next().value),l}return Yh[n]={m:e,load:s}}var rp=n=>createImageBitmap(n,{premultiplyAlpha:"premultiply",colorSpaceConversion:"none",imageOrientation:"flipY"});function dy(n){let e=uy(n.src),{m:t}=e,i=new vt,s=new Xt,r=new Tn({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0}),a=new Tt(new fn(t.w,t.h),r);s.colorSpace=bt,s.premultiplyAlpha=!1,s.flipY=!1,s.generateMipmaps=!1,s.minFilter=s.magFilter=Lt,a.renderOrder=5,i.add(a);let o=Math.atan(.1);a.rotation.x=-o,a.position.set(t.x,t.oy+t.y*Math.cos(o),-t.y*Math.sin(o));let l=-1,c=0,h=!1,f=!1,u=!1,d=!1,m;function y(v,S,_){let b=s.image;b&&(v.width!==b.width||v.height!==b.height)&&s.dispose(),s.image=v,s.needsUpdate=!0,l=S,f=_,_t(),b?.close()}async function p(){if(!(u||d)){u=!0;try{for(;!d&&(l!==c||h&&!f);){let v=c,S=h&&l===v;try{let _=await e.load(v,S);if(d||S&&(!h||v!==c))continue;let b=await rp(_);d||v!==c&&(h||c===l)?b.close():y(b,v,S)}catch{if(v===c)break}}}finally{u=!1}}}async function g(v){for(let S of[1,-1,2,-2]){if(d||!h||c!==v)return;await e.load(Jh(v+S,t.n)).catch(()=>{})}}return i.userData={h:t.oh,w:t.ow,r:t.r-.1,spin:{step:sp/(t.n/2),turn(v,S){let _=Jh(Math.round(v/sp*t.n),t.n),b=S&&_%2===0;c===_&&h===b||(c=_,h=b,clearTimeout(m),p(),b&&(m=setTimeout(()=>g(_),180)))}},end(){d=!0,clearTimeout(m),s.image?.close(),s.dispose(),r.dispose(),a.geometry.dispose()}},e.load(0).then(rp).then(v=>(y(v,0,!1),i)).catch(v=>{throw i.userData.end(),v})}var ap=()=>matchMedia("(max-width:760px), (max-aspect-ratio:4/5)").matches&&!matchMedia("(max-height:520px) and (orientation:landscape)").matches,eu=()=>innerHeight>innerWidth*1.05;function Jl(n){if(!n)return;if(n.removeFromParent(),n.userData.end)return n.userData.end();n.userData.feed?.end();let e=new Set;n.traverse(t=>{t.geometry&&e.add(t.geometry);for(let i of[].concat(t.material||[]))if(i!==n.userData.feed?.material){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s)}});for(let t of e)t.dispose()}async function gp(n,e){if(n.me){let r=ep(mn);return r.position.y=-1,r}if(n.kind==="app"){tp(Gn,Ke);let r=new vt;return r.userData.app=!0,r}if(n.kind==="model")return n.src==="peak"?jf():$f(n.src,e);let t=r=>Rt.initTexture(r),i=n.kind==="wide"?Rf(()=>mn,Ia,_t,Dt.filter(r=>r.kind==="wide"),t,wn):Ol(Ia,_t,t),s=n.kind==="phone"||n.kind==="card"?await qf(i.material,n.ar||9/16,e,_t):await Yf(i.material,n.ar,n.go||n.client,e,_t);return s.userData.feed=i,Object.defineProperty(s.userData,"video",{get:()=>i.video}),i.select(n),s}var ct=new Map,Gn=Pe("#demo"),$l=Dt.length,Oe=-1,yt=-1,an=0,tn=0,En=null,$t=0,vr=0,ft=null,ui=!1,Ra=!1,ci=!1,_n=0,Bt=0,nn=1,Wt=1,Ii=0,Li=0,Di=!1,Un=0,_p,dt=null,Es=!0,Kl=!1,fy=Pe("#bg"),Ql=Pe("#name"),py=Pe("#shade"),xn=n=>ct.get(n)?.obj;function ec(n){let e=ct.get(n);if(e)return e;let t=Dt[n],i=new vt,s=new vt,r=hy();i.add(s,r),i.visible=!1,Ps.add(i);let a=document.createElement("i"),o=document.createElement("span");a.style.visibility=o.style.visibility="hidden",fy.append(a),Ql.append(o);let l={i:n,it:t,root:i,turn:s,blob:r,bg:a,name:o,obj:null,u:0,close:t.kind==="wide",fit:1,shift:0,ready:null};return xp(l),ct.set(n,l),l}function xp(n){let{it:e}=n;n.bg.style.setProperty("--a",e.bg[0]),n.bg.style.setProperty("--b",e.bg[1]),n.bg.classList.toggle("nightSky",!!e.me),n.name.replaceChildren(Object.assign(document.createElement("b"),{textContent:e.name[wn]})),n.name.style.color=e.ink,n.name.classList.toggle("wide",n.close),n.name.classList.toggle("none",!!e.me||e.kind==="app"),Sp(n)}function Rs(n){ct.delete(n.i),n.gone=!0,n.obj?.userData.app&&(Gn.hidden=!0,Gn.replaceChildren()),Jl(n.obj),n.obj=null,n.root.removeFromParent(),n.blob.material.dispose(),n.bg.remove(),n.name.remove()}var op=Promise.resolve();function yr(n,e=!1){let t=ec(n);if(e&&(t.urgent=!0),t.ready)return t.ready;let i=async()=>{do{if(t.urgent||t.gone)return;await new Promise(requestAnimationFrame)}while(ft||Math.abs($t-Math.round($t))>.01)},s=async()=>{if(t.gone)return;let r;try{if(await i(),r=await gp(t.it,i),await r.userData.ready,t.gone)throw null;let a=await r.userData.artwork;await i(),t.turn.add(r),t.obj=r,t.quiet=!0,t.gone||await Rt.compileAsync(t.root,Ot,Ps);let o=new Set(a?[a]:[]);r.traverse(l=>{for(let c of[].concat(l.material||[]))for(let h of Object.values(c))h?.isTexture&&h.image?.width&&o.add(h)});for(let l of o){if(await i(),t.gone)break;Rt.initTexture(l)}if(t.urgent&&await r.userData.feed?.ready,t.gone)return;sc(t),my(t),t.quiet=!1,Cs.dataset.ready="1",t.i===Oe&&Ia(),_t()}catch(a){if(t.obj&&(t.obj=null),Jl(r),t.gone)return;console.error(a),t.failed=!0,_t()}};return t.ready=op=op.then(s),t.ready}function my(n){if(!n.obj.userData.app){for(let e of ct.values())e.root.visible=e===n;n.obj.traverse(e=>{e._c=e.frustumCulled,e.frustumCulled=!1}),Ot.position.set(0,0,n.cam.z),Ot.near=.1,Ot.far=60,Ot.updateProjectionMatrix(),Ot.updateMatrixWorld(),Rt.setScissorTest(!0),Rt.setScissor(0,0,1,1),Rt.render(Ps,Ot),Rt.setScissorTest(!1),n.root.visible=!1,n.obj.traverse(e=>{e.frustumCulled=e._c}),nt&&Oe>=0&&gn(Oe)&&Rp(Ap(),performance.now())}}var gn=n=>{let e=ct.get(n);return!!e?.obj&&!e.quiet},vp=!matchMedia("(pointer:coarse)").matches;function tc(){let n=vp?[0,1,-1,2,3]:[0,1,-1],e=new Set(n.map(t=>Oe+t).filter(t=>t>=0&&t<$l));if(e.add(yt),ft)for(let t of ft.keys())e.add(t);for(let t of[...ct.values()])!e.has(t.i)&&Math.abs(tu(t))>=1&&Rs(t);if(gn(Oe))for(let t of n){let i=Oe+t;i>=0&&i<$l&&yr(i)}}var tu=n=>{if(!ft)return n.i-$t;let e=ft.get(n.i);return e===void 0?9:e-$t},yp=Pe("#transport"),jl=Pe("#tour"),gy=Pe("#tour i"),lp;yp.setAttribute("aria-label",Ke("Prohl\xEDdka projekt\u016F","Project tour"));Pe("#roster").setAttribute("aria-label",Ke("V\u0161echny projekty","All projects"));for(let[n,e,t]of[["#prev",-1,Ke("P\u0159edchoz\xED projekt","Previous project")],["#next",1,Ke("Dal\u0161\xED projekt","Next project")]]){let i=Pe(n);i.setAttribute("aria-label",t),i.title=t,i.onclick=()=>is(yt+e,!1,e)}function nu(n){ui=n,Pe("#tourIcon").setAttribute("d",n?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 3l15 9-15 9Z"),Pe("#tour span").textContent=n?Ke("Pozastavit","Pause tour"):Ke("Prohl\xEDdka","Play tour"),jl.setAttribute("aria-label",n?Ke("Pozastavit prohl\xEDdku","Pause tour"):Ke("Spustit prohl\xEDdku","Play tour")),jl.classList.toggle("running",n)}function zt(){ui&&(nu(!1),yt>=0&&history.replaceState(null,"","#"+Dt[yt].id))}jl.onclick=()=>{if(ui)return zt();an>=Wl-.05&&is(0,!0,1),history.replaceState(null,"",location.pathname+location.search),nu(!0),_t()};document.addEventListener("pointerdown",n=>{n.target!==on&&!n.target.closest("#tour, .clickSound")&&zt()},!0);document.addEventListener("focusin",n=>{n.target!==jl&&!n.target.matches(".clickSound")&&n.target.matches(":focus-visible")&&zt()});document.addEventListener("click",n=>{n.target.closest("#acts, #hello, #roster")&&zt()},!0);matchMedia("(prefers-reduced-motion:reduce)").addEventListener("change",n=>{mn=n.matches,mn&&zt(),_t()});function Mp(n,e=3400){clearTimeout(lp),Pe("#hint span").textContent=n,Pe("#hint").classList.add("on"),lp=setTimeout(()=>Pe("#hint").classList.remove("on"),e)}var cp=new Set,iu=Dt.map((n,e)=>{let t=document.createElement("button");return t.type="button",t.setAttribute("aria-label",n.name[wn]+", "+n.client),t.dataset.name=n.name[wn]+(n.me?"":" \xB7 "+If[n.g][wn]),n.kind==="model"&&(t.className="cut"),t.style.backgroundImage=`url(tiles/${n.id}.webp)`,t.onclick=()=>is(e),Pe("#roster").append(t),mn||t.animate([{translate:"0px 8px",opacity:0},{translate:"0px 0px",opacity:1}],{duration:420,delay:e*14,fill:"backwards",easing:"cubic-bezier(.18,.75,.19,1)"}),t});function Sp(n){let e=n.name,t=e.firstChild;e.style.fontSize="100px";let i=t.offsetWidth||1,s=eu();e.style.fontSize=Math.min(100*innerWidth*(s?.86:.74)/i,innerHeight*(s?.22:.39))+"px"}var bp={peak:[.24,.35,2.52,-.76,.12,.19],whim:[.5,-.09,2.05,.62,.22,.21],steel:[.37,.19,2.54,-.43,.68,.14],phone:[.17,Math.PI-.29,3.35,.19,.68,-.081]},hi,jn;function nc(){hi=jn=null,Cs.classList.remove("inspecting"),Pe("#acts .inspect")?.setAttribute("aria-pressed","false")}function wp(){let n=ct.get(Oe);if(!n?.obj||n.obj.userData.spin||ft)return;let{it:e}=n,t=bp[e.kind==="phone"?"phone":e.src];if(!t)return;Pe("#hint").classList.remove("on"),zt(),ss();let[i,s,r,a,o,l]=t,c=n.cam.z,h=new k(a,o,l).applyEuler(new Yn(i,s,0,"XYZ")),f=innerHeight*r/(2*Math.tan(Ot.fov*Math.PI/360)*(c-h.z)),[u,d,m,y,p]=hi?[...hi,0,0]:[i,s,r,h.x*f,-h.y*f];hi=hi?null:[_n,Bt,Wt],Cs.classList.toggle("inspecting",!!hi),Pe("#acts .inspect").setAttribute("aria-pressed",String(!!hi));let g=Bt+Math.atan2(Math.sin(d-Bt),Math.cos(d-Bt));jn={start:performance.now(),from:[_n,Bt,nn,Ii,Li],to:[u,g,m,y,p]},_t()}function _y(n){let e=mn?1:Ei.clamp((n-jn.start)/760,0,1),t=1-(1-e)**4*(1+4*e),{from:i,to:s}=jn;[_n,Bt,nn,Ii,Li]=i.map((r,a)=>r+(s[a]-r)*t),Wt=nn,Es=!0,e===1&&(jn=null)}var di=document.createElement("div");di.id="sceneNotice";di.setAttribute("role","status");di.hidden=!0;on.after(di);var hp;function Pa(n){clearTimeout(hp),di.hidden=!0,on.setAttribute("aria-busy",String(n)),n&&(hp=setTimeout(()=>{di.textContent=Ke("Na\u010D\xEDt\xE1m n\xE1hled\u2026","Loading preview\u2026"),di.hidden=!1},320))}function ss(){Di||(Di=!0,Un=0)}function xy(){if(!Di)return;Di=!1,nc(),Un=1,_p=[_n-Math.PI*2*Math.round(_n/(Math.PI*2)),Bt-Math.PI*2*Math.round(Bt/(Math.PI*2)),nn,Ii,Li];let n=ct.get(Oe);n&&(n.close=n.it.kind==="wide",n.name.classList.toggle("wide",n.close))}function is(n,e,t=0){if(e||zt(),n=Jh(n,$l),n===yt&&!ct.get(n)?.failed)return;Pe("#film").open&&Pe("#film").close(),ct.get(n)?.failed&&Rs(ct.get(n)),tn=0,Kl=!1,e||Pe("#hint").classList.remove("on");let i=yt,s=t||(n>i?1:-1);if(!ft){ft=new Map;for(let a of ct.values())Math.abs(a.i-$t)<1&&ft.set(a.i,a.i);ft.has(i)||ft.set(i,i)}if(!ft.has(n)){let a=ft.get(i)+s;for(let o;o=[...ft].find(([,l])=>l===a),!!o;a+=s)if(Math.abs(a-$t)>=.98){ft.delete(o[0]);break}ft.set(n,a)}yt=n;let r=ec(n);if(r.u=0,!gn(n))for(let a of[...ct.values()])a!==r&&a.i!==Oe&&!gn(a.i)&&!ft.has(a.i)&&Rs(a);yr(n,!0),ic(),e||history.replaceState(null,"","#"+Dt[n].id),_t()}function ic(){iu.forEach((n,e)=>n.setAttribute("aria-pressed",e===yt)),Pe("#lang").href="?lang="+Ke("en","cs")+"#"+Dt[yt].id}function vy(n){let e=ct.get(Oe);if(ft||!e?.obj||n===Oe)return is(n);zt();let t=ct.get(n);t&&Rs(t);let i=n>Oe?1:-1;ct.delete(Oe),e.i=n,e.it=Dt[n],e.u=0,ct.set(n,e),xp(e),e.obj.userData.feed.select(e.it,i),Oe=yt=n,an=kn[n],$t=n,tn=0,sc(e),ic(),su(),history.replaceState(null,"","#"+e.it.id);for(let s of[...ct.values()])s!==e&&Math.abs(s.i-n)>3&&Rs(s);tc(),_t()}function Tp(n){if(n===Oe)return;let e=ct.get(Oe),t=ec(n);e&&(e.view=[_n,Bt,nn,Ii,Li]),e&&Di&&(Di=!1,nc()),Oe=n,!ft&&yt!==n&&(yt=n,ic(),ui||yy()),Un=0;let i=gr(t.it,t.u);[_n,Bt,nn,Ii,Li]=[i.tilt,i.yaw,i.zoom*t.fit,0,0],Wt=nn,t.close=t.it.kind==="wide",t.name.classList.toggle("wide",t.close),dt=null,on.classList.remove("drag"),su(),tc()}var up;function yy(){clearTimeout(up),up=setTimeout(()=>{!ui&&yt>=0&&history.replaceState(null,"","#"+Dt[yt].id)},260)}var ql=!1;function su(){let n=ct.get(Oe),{it:e}=n;ql=!!n.studio,document.querySelector("meta[name=theme-color]").content=e.bg[1],Ql.setAttribute("aria-label",e.name[wn]),Cs.classList.toggle("shorts",e.kind==="phone"),Cs.classList.toggle("cover",Oe===0&&!Pi),Pe("#client").textContent=e.me?"B\xE1rt Brabec":e.name[wn]+" \xB7 "+e.client,Pe("#line").textContent=e.line[wn];let t=Pe("#acts");t.replaceChildren();let i=(s,r,a,o)=>{let l=document.createElement(s);return l.textContent=r,a&&(l.className=a),o(l),t.append(l),l};if(!ql&&(bp[e.src]||e.kind==="phone")&&i("button","","inspect",s=>{s.setAttribute("aria-pressed","false"),s.title=Ke("Prohl\xE9dnout detail","Inspect detail"),s.setAttribute("aria-label",s.title),s.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"><circle cx="10" cy="10" r="7.5"/><path d="M15.5 15.5 21 21M7 10h6"/><path d="M10 7v6"/></svg>',s.onclick=wp}),(e.kind==="phone"||e.kind==="card")&&(i("button",Ke("P\u0159ehr\xE1t","Watch"),"watch",s=>s.onclick=Dp),e.sound&&i("button","","quiet audio",s=>s.onclick=()=>{let r=xn(Oe)?.userData.video;r&&(r.muted=!r.muted,r.muted||(r.currentTime=0,ru(r)),Ia())})),e.src==="peak"){if(e.href){let s=document.createElement("a");s.href=e.href,s.target="_blank",s.rel="noopener",s.textContent=e.client+" \u2197",Pe("#client").replaceChildren(e.name[wn]+" \xB7 ",s)}Pe("#line").textContent=ql?Ke("Ta\u017Een\xEDm do stran si prohl\xE9dn\u011Bte \u0161vy a l\xE1tku.","Drag sideways to see the stitching and fabric."):Ke("Ta\u0161ka, kterou jsem vytvo\u0159il v po\u010D\xEDta\u010Di. Oto\u010Dte si ji prstem nebo my\u0161\xED.","A bag I built on the computer. Turn it around."),i("button",ql?Ke("Zp\u011Bt do 3D","Free rotation"):"Studio 360\xB0","studioView",s=>s.onclick=My)}e.me&&!mn&&i("button",Ke("Znovu","Replay"),"quiet",s=>s.onclick=()=>{xn(Oe)?.userData.replay?.(),_t()}),e.kind==="wide"&&i("button",Ke("Zv\u011Bt\u0161it","Expand"),"expand",s=>s.onclick=Lp),e.yt&&i("button",Ke("Pustit cel\xE9 video","Watch the whole video"),"",s=>s.onclick=()=>Np(e)),e.href&&e.src!=="peak"&&i("a",e.go+" \u2197",e.sound||e.kind==="wide"?"quiet":"",s=>{s.href=e.href,s.target="_blank",s.rel="noopener"}),e.me&&i("button",Ke("Napi\u0161te mi","Say hello"),"",s=>s.onclick=r=>{r.stopPropagation(),Na(!0)}),Ia()}async function My(){let n=ct.get(Oe);if(!n?.obj||n.busy)return;zt(),nc(),n.busy=!0,Pa(!0);let e=!n.studio;try{let t=await(e?dy(n.it).then(i=>(i.position.y=-i.userData.h/2,i)):gp(n.it));if(n.gone)return Jl(t);if(Jl(n.obj),n.turn.add(n.obj=t),n.studio=e,sc(n),n.i===Oe){ss();let i=gr(n.it,0);[_n,Bt,nn,Ii,Li]=[i.tilt,e?0:i.yaw,1,0,0],Wt=1,su(),e&&!cp.has("studio")&&(cp.add("studio"),Mp(Ke("Ta\u017Een\xEDm do stran oto\u010D\xEDte","Drag sideways to turn"))),mn||on.animate([{opacity:0},{opacity:1}],{duration:260,easing:"ease-out"})}}catch(t){console.error(t)}n.busy=!1,Pa(!1),_t()}function Sy(n){Pa(!1),Kl=!0,zt();let e=document.createElement("button");e.textContent=Ke("Zkusit na\u010D\xEDst znovu","Retry preview"),e.onclick=()=>{let t=n.i;Rs(n),di.hidden=!0,Kl=!1,t===Oe&&(ec(t),yr(t,!0)),_t()},di.replaceChildren(e),di.hidden=!1}function Ia(){let n=xn(Oe)?.userData.video,e=Pe("#acts .audio");if(!e)return;let t=n?.muted??!0,i=t?Ke("Pustit zvuk","Turn on sound"):Ke("Ztlumit","Mute");e.title=i,e.setAttribute("aria-label",i),e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z M16 9'+(t?"l6 6m0-6-6 6":"q3 3 0 6M19 6q6 6 0 12")+'"/></svg>'}function ru(n){n?.play().catch(()=>{!n.muted&&n===xn(Oe)?.userData.video&&!Pe("#film").open&&(n.muted=!0,n.play().catch(()=>{}))})}var nt;function au(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,2,Math.sqrt(56e5/(n*e)));(on.width!==Math.floor(n*t)||on.height!==Math.floor(e*t))&&(Rt.setPixelRatio(t),Rt.setSize(n,e,!1));let i=yp.getBoundingClientRect().top,s=Pe("#info").getBoundingClientRect();nt={w:n,h:e,name:Ql.offsetTop,bar:i,info:s.bottom-Math.max(s.height,ap()?104:0),compact:ap(),portrait:eu(),cover:Pe("#cover").offsetTop+Pe("#cover").offsetHeight+10}}function sc(n){let e=n.obj?.userData;if(!e)return;nt||au();let{w:t,h:i}=nt,{h:s=2,w:r=2,device:a}=e,{it:o}=n,c=Pi&&!nt.compact&&o.kind==="wide"?16:(n.i===0&&!Pi?nt.cover:nt.name)+(e.app||o.me?10:a==="phone"?Math.min(i*.047,t*.084):Math.min(.105*i,.11*t)),h=Math.min(nt.bar,nt.compact||e.app?nt.info:i)-10,f=Math.max(110,h-c),u=(c+h)/2;if(e.app){let y=Math.min(510,f-24),p=Math.min(830,t*.9,Math.max(300,y*1.95));Gn.style.height=y+"px",Gn.style.width=p+"px",Gn.style.top=u-y/2-7+"px",n.wide=p/t,n.box={w:p,x:t/2,y:u-7};return}let d=Math.min(f/(s+(a==="phone"?.035:a==="mac"?.73:o.src==="whim"?.51:o.src==="steel"?.32:.19)),t*(nt.portrait?.92:.69)/(r+.16)),m=i/(2*d*Math.tan(Ot.fov*Math.PI/360));if(n.cam={z:m,px:d,baseY:i/2-u},n.fit=1,n.shift=0,o.kind==="wide"&&!(Pi&&!nt.compact)){let y=d*3.05*m/(m+.57),p=Math.min(t*(nt.portrait?.74:nt.compact?.83:.8),f*1.73);n.fit=Math.max(1,p/y),n.fit>1&&(n.shift=Math.max(0,.419*p+nt.name+7-u)/(n.fit-1))}n.wide=(o.me?2:r)*d/t,n.blob.position.y=-s*.5-.025,n.blob.scale.set(r*.32,r*.18,1),n.i===Oe&&!Di&&(nn=Wt=gr(o,n.u).zoom*n.fit),Es=!0}var $h=0,Kh=0;function _t(n=!0){n&&(Es=!0),$h||($h=requestAnimationFrame(Ly))}function by(n){let e=$t,t=an;if(En!==null)return En+=n/(ft||tn?.5:1.7),En>=1&&(En=null),!0;if(ft){let u=gn(yt)?ft.get(yt):Math.round($t);if(ci=!gn(yt),mn&&!ci)$t=u,vr=0;else{let m=$t-u,y=vr+4.6*m,p=Math.exp(-4.6*n);$t=u+(m+y*n)*p,vr=(vr-4.6*y*n)*p}return!ci&&Math.abs($t-u)<.008&&Math.abs(vr)<.05&&(ft=null,vr=0,$t=yt,an=kn[yt],wy()),$t!==e||ci}let i=tn*(1-Math.exp(-9*n));tn-=i,Math.abs(tn)<.004&&(tn=0);let s=an+i;ui&&!Ra&&tn>=0&&(s+=n*(an<es?.5:1));let r=Gh(an);if(!ui&&!Ra&&!tn&&r.at!==r.i){let u=r.at-r.i>.5;s+=(u?1:-1)*n*1.25,u?s=Math.min(s,kn[r.i+1]):s=Math.max(s,kn[r.i]+es)}s=Math.min(Wl,Math.max(0,s));let a=kn[r.i],o=a+es;ci=!1,s>o&&r.i<$l-1&&!gn(r.i+1)&&an<=o&&(s=o,ci=!0,yr(r.i+1,!0)),s<a&&r.i>0&&!gn(r.i-1)&&(s=a,ci=!0,yr(r.i-1,!0)),ci&&(tn=0),an=s,an>=Wl&&ui&&zt();let l=Gh(an);$t=mn?Math.round(l.at):l.at;let c=ct.get(l.i),h=ct.get(l.i+1),f=ct.get(l.i-1);return c&&(c.u=mn?0:l.u),h&&(h.u=0),f&&(f.u=mn?0:1),an!==t&&xy(),an!==t||$t!==e||ci||ui||!!tn}function wy(){let n=ct.get(yt);n&&(n.u=0),tc()}function Ap(){let n=[];for(let e of ct.values()){let t=tu(e),i=Math.abs(t)<.995;i?n.push([e,t]):e.on&&Ay(e),i&&!e.on&&Ty(e)}return n.sort((e,t)=>Math.abs(t[1])-Math.abs(e[1]))}function Ty(n){n.on=!0,n.bg.style.visibility=n.name.style.visibility="visible"}function Ay(n){n.on=!1,n.view=null,n.root.visible=!1,n.bg.style.visibility=n.name.style.visibility="hidden";let e=n.obj?.userData;e?.feed?.stop(),n.playing=!1,e?.app&&(Gn.hidden=!0),e?.replay?.(),n.studio&&Rs(n)}var Aa={x:0,y:0,away:1,rx:0,ry:0,rz:0,pivot:0,lift:0,pull:0,lid:0,fold:0,off:0,roll:0,gap:0,spin:null,open:0,tile:0,hide:!1},Ea={x:0,y:0,o:1,s:1,sx:1,sy:1,r:0,clip:""};function Ey(n){let e={f:0,move:null,order:n.map(t=>t[0])};for(let[t]of n)t.move=Aa,t.word=Ea;if(n.length===2){let[t,i]=n.slice().sort((c,h)=>c[1]-h[1]),s=Math.min(1,Math.max(0,-t[1])),r=[t[0],i[0]],a=r.some(c=>c.it.me),o={ratio:nt.w/nt.h,a:{w:t[0].wide||.5,fit:t[0].fit},b:{w:i[0].wide||.5,fit:i[0].fit}},l=kf(t[0].i,i[0].i,Cy,a);t[0].move={...Aa,...l.a(s,o)},i[0].move={...Aa,...l.b(s,o)},t[0].word={...Ea,...l.na(s,o)},i[0].word={...Ea,...l.nb(s,o)},l.top&&(e.order=l.top==="a"?r.reverse():r),Object.assign(e,{f:s,move:l,a:t[0],b:i[0],line:l.wipe?.(s,o)})}else if(n.length&&En!==null){let[t]=n[0],i=t.obj?.userData||{};t.move={...Aa,...zf[i.device||(i.app?"app":t.it.me?"none":"model")](En)},t.word={...Ea,...Gf(En)}}return e}var Cy=Dt.map(n=>n.id),Ep,As=(n,e,t)=>{n["_"+e]!==t&&(n["_"+e]=t,n.style[e]=t)},ba;function Cp(){let{w:n,h:e}=nt,t=Math.ceil(Math.max(n,e)/17),i=Math.ceil(n/t),s=Math.ceil(e/t);if(ba?.w===n&&ba.h===e)return ba;ba?.map.dispose();let r=new Float32Array(i*s).map((o,l)=>{let c=l%i,h=Math.floor(l/i),f=Math.sin(c*127.1+h*311.7)*43758.5453;return .05+.57*h/Math.max(1,s-1)+.31*(f-Math.floor(f))}),a=new ii(r,i,s,la,Nn);return a.needsUpdate=!0,ba={w:n,h:e,size:t,cols:i,rows:s,order:r,map:a}}function dp(n,e,t){let{size:i,cols:s,rows:r,order:a,h:o,w:l}=Cp(),c=t?`M-9 ${-e-9}H${l+9}V${o+9}H-9Z`:"";for(let h=0;h<r;h++)for(let f=0;f<s;f++)a[h*s+f]<n&&(c+=`M${f*i} ${o-(h+1)*i-e}h${i}v${i}h${-i}z`);return`path(evenodd,"${c||"M0 0"}")`}var Ry=(()=>{let n={f:{value:0},side:{value:0},size:{value:1},order:{value:null}},e=new Tt(new fn(2,2),new qt({uniforms:n,colorWrite:!1,depthFunc:qs,vertexShader:"void main(){gl_Position=vec4(position.xy,-1.,1.);}",fragmentShader:`uniform float f,side,size;uniform sampler2D order;
      void main(){
        bool in_=texelFetch(order,ivec2(gl_FragCoord.xy/size),0).r<f;
        if(in_==(side>.5))discard;
        gl_FragColor=vec4(0.);
      }`}));e.frustumCulled=!1;let t=new ps;return t.add(e),(i,s)=>{let r=Cp();n.f.value=i,n.side.value=s?1:0,n.order.value=r.map,n.size.value=r.size*Rt.getPixelRatio(),Rt.render(t,Ot)}})();function Py(n,e){let{w:t,h:i}=nt,{move:s,f:r,a,b:o,line:l}=e,c=r*r*(3-2*r),h=0;for(let[d,m]of n){let y=d===o,p=1-Math.abs(m),g="none",v="none",S=1,_=d.word.clip||"none";if(s?.bg==="pan")v=`translate3d(0,${((y?1-r*r*r*(r*(r*6-15)+10):-r*r*r*(r*(r*6-15)+10))*100).toFixed(2)}%,0)`;else if(s?.bg==="wipe"){let w=Math.max(0,Math.min(1,l))*100;y&&(g=`inset(0 0 0 ${w.toFixed(2)}%)`),_=y?`inset(-30% 0 -30% ${w.toFixed(2)}%)`:`inset(-30% ${(100-w).toFixed(2)}% -30% 0)`}else s?.bg==="blocks"?(y&&(g=dp(r,0)),_=dp(r,Ql.offsetTop,!y)):y&&(S=Math.min(1,Math.max(0,(c-.06)/.88)));As(d.bg,"zIndex",y?1:0),As(d.bg,"opacity",S),As(d.bg,"transform",v),As(d.bg,"clipPath",g);let b=d.word;As(d.name,"transform",b===Ea?"none":`translate3d(${(b.x*t).toFixed(1)}px,${(b.y*i).toFixed(1)}px,0) rotate(${b.r.toFixed(4)}rad) scale(${(b.s*b.sx).toFixed(4)},${(b.s*b.sy).toFixed(4)})`),As(d.name,"opacity",b.o),As(d.name,"clipPath",_),d.close&&(h+=p*p*(3-2*p))}py.style.opacity=Math.min(1,h)*(En===null?1:En);let f=n.length?Math.abs(n[n.length-1][1]):0,u=En===null?Math.max(0,1-f*2.6):Math.max(0,En*2-1);Pe("#info").style.opacity=u,Pe("#info").style.visibility=u?"visible":"hidden"}function Zh(n){let e=gr(n.it,n.u),[t,i,s,r,a]=n.i===Oe?[_n,Bt,nn,Ii,Li]:n.view||[e.tilt,e.yaw,e.zoom*n.fit,0,0];return{tilt:t,yaw:i,scale:s,px:r,py:a,shift:n.shift,p:e}}var wa=new k;function Iy(n,e){let t=n.obj?.userData;if(!t||!gn(n.i))return;let i=tu(n),s=n.i===Oe,r=n.move,{move:a,f:o,a:l,b:c,line:h}=Ep;if(t.app){Gn.hidden=!!r.hide,Gn.inert=!!i||En!==null;let P=r===Aa?"translateX(-50%)":"";if(r.tile){let G=r.tile,H=iu[n.i].getBoundingClientRect();P=`translate(calc(-50% + ${((H.x+H.width/2-n.box.x)*G).toFixed(1)}px),${((H.y+H.height/2-n.box.y)*G*G).toFixed(1)}px) scale(${(1+(H.width/n.box.w-1)*G).toFixed(4)})`}else P||(P=`translate(calc(-50% + ${(r.x*nt.w).toFixed(1)}px),${(-r.y*nt.h).toFixed(1)}px) perspective(1500px) rotateZ(${(-r.rz).toFixed(4)}rad) rotateX(${(-r.rx-1.5*r.open).toFixed(4)}rad) rotateY(${r.ry.toFixed(4)}rad) scale(${(1/r.away).toFixed(4)})`);Gn.style.transformOrigin=r.open?"50% 100%":"",Gn.style.transform=P,Gn.style.opacity=r.tile>.86?((1-r.tile)/.14).toFixed(3):"";return}if(r.hide){n.root.visible=!1;return}let f=Zh(n);if(a?.same&&l.obj&&c.obj&&!c.quiet&&!l.quiet){let P=a.same(o),G=Zh(l),H=Zh(c);for(let V of["tilt","yaw","scale","px","py"])f[V]=G[V]+(H[V]-G[V])*P;f.shift=G.shift||H.shift,f.roll=G.p.roll*(1-P)+H.p.roll*P}let{tilt:u,yaw:d,scale:m,px:y,py:p}=f;if(r.pull&&(m+=(Math.min(1,m)-m)*r.pull),!(s&&Di)){let P=s&&Un&&n.extra?Un:0,G=n.extra,H=f.roll??f.p.roll,V=f.p.spin||[0,0];n.extra=P?{roll:H+(G.roll-H)*Math.min(1,P),spin:V.map((Q,E)=>Q+(G.spin[E]-Q)*P)}:{roll:H,spin:V}}let{z:g,px:v,baseY:S}=n.cam,_=t.spin,b=v*m/r.away;t.rig?.({...r,roll:r.roll+n.extra.roll,spin:n.extra.spin.map((P,G)=>P+(r.spin?.[G]||0))},nt[t.device==="phone"?"h":"w"]/b),_&&_.turn(d,s&&!dt&&!i),n.root.position.set(r.x*nt.w/b,r.y*nt.h/b,-(r.away-1)*g),n.turn.rotation.set(_?0:u+r.rx,_?0:d+r.ry,r.rz,"ZXY");let w=r.pivot*(t.h||2)/2;n.turn.position.set(0,w,0),w&&n.turn.position.sub(wa.set(0,w,0).applyEuler(n.turn.rotation)),n.turn.position.y+=r.lift*nt.h/b;let x=t.device==="mac"&&!n.close?.056*innerHeight*Ei.smoothstep(u,.35,1.3):0,A=r.x||r.y||r.rx?2:0;Ot.position.set(0,0,g),Ot.near=n.it.me?.1:Math.max(.1,g*r.away-3-A),Ot.far=n.it.me?60:g*r.away+4+A,Ot.zoom=m,Ot.setViewOffset(nt.w,nt.h,y,S-f.shift*Math.max(0,m-1)+x+p,nt.w,nt.h),Ot.updateProjectionMatrix(),Ot.updateMatrixWorld();let F=Math.abs(u+r.rx);n.blob.visible=!_&&!n.it.me&&!(s&&hi)&&F<.55&&!r.fold,n.blob.material.opacity=(.39-.39*Ei.smoothstep(F,.08,.55))*Ei.clamp(1.7-.7*r.away,0,1)*Math.max(0,1-1.6*Math.abs(r.lift)-1.6*Math.abs(r.off)-3*Math.abs(r.pivot?0:r.rz)-4*Math.abs(r.gap)),t.show?.(1-Ei.smoothstep(Math.abs(i),.25,.95)),a&&Math.cos(d)>.8?t.pose?.(0,0):t.pose?.(u+r.rx,d+r.ry),Math.abs(i)<.62&&t.update?.(e,mn);for(let P of ct.values())P.root.visible=P===n;Rt.clearDepth();let C=n===c,I=t.face,D=t.feed,B=!1;if(a?.swipe&&D?.slide){let P=a.slide(o),{width:G,height:H}=I.geometry.parameters;if(n.root.updateMatrixWorld(!0),a.swipe==="x"){if(D.slide(C?P-1:P,0),I.localToWorld(wa.set((.5-P)*G,0,0)).project(Ot),C){B=!0;let V=Math.max(0,(wa.x+1)/2*nt.w);Rt.setScissor(V,0,Math.max(0,nt.w-V),nt.h)}}else D.slide(0,(C?1-P:-P)*139.8/H),I.localToWorld(wa.set(0,(P-.5)*139.8,0)).project(Ot),C&&(B=!0,Rt.setScissor(0,0,nt.w,Math.max(0,(wa.y+1)/2*nt.h)))}else D?.slide?.(0,0);if(a?.wipe&&C){let P=Math.max(0,Math.min(1,h))*nt.w;if(P>=nt.w)return;B=!0,Rt.setScissor(P,0,nt.w-P,nt.h)}a?.blocks&&Ry(o,C),Rt.setScissorTest(B),Rt.render(Ps,Ot),Rt.setScissorTest(!1)}function Rp(n,e){let t=Ep=Ey(n);Py(n,t),Rt.clear();for(let i of t.order)Iy(i,e)}function Ly(n){$h=0;let e=Math.max(.001,Math.min(.05,(n-Kh)/1e3));if(Kh=n,document.hidden||Zl)return;let t=by(e);jn&&_y(n);let i=Ap(),s=i[i.length-1]?.[0];s&&s.i!==Oe&&Tp(s.i);let r=ct.get(Oe),a=r?.obj?.userData;if(r&&!Di){let f=gr(r.it,r.u),u=[f.tilt,f.yaw,f.zoom*r.fit,0,0];Un&&(Un*=Math.exp(-5.5*e),Un<.002&&(Un=0)),[_n,Bt,nn,Ii,Li]=Un?u.map((d,m)=>d+(_p[m]-d)*Un):u,Wt=nn}else r&&!jn&&(a?.spin&&!dt&&(Bt=Math.round(Bt/a.spin.step)*a.spin.step),nn+=(Wt-nn)*(mn?1:1-Math.exp(-13*e)),Math.abs(nn-Wt)<1e-4?nn=Wt:Es=!0);ci||!gn(Oe)?Ta||(Ta=!0,Pa(!0)):Ta&&(Ta=!1,Pa(!1));let o=ct.get(gn(yt)||!ft?Oe:yt);o?.failed&&!Kl&&Sy(o);let l=!1;for(let[f,u]of i){let d=f.obj?.userData.feed;!d||!gn(f.i)||(!f.playing&&Math.abs(u)<.72&&(f.playing=!0,d.start()),d.video&&(d.video.volume=Math.max(0,1-Math.abs(u)*1.4)),d.update(n)&&(l=!0))}(t||Es||l||a?.update||Un||jn)&&nt&&(Rp(i,n),gy.style.transform="scaleX("+(r?.u||0)+")");let h=t||Es||l||a?.update||Un||jn||nn!==Wt||Ta;Es=!1,h&&_t(!1)}var Ta=!1,ou=.0125;function lu(n){ft||(Math.sign(n)!==Math.sign(tn)&&(tn=0),tn=Math.max(-zh*2.5,Math.min(zh*2.5,tn+n)),Pe("#hint").classList.remove("on"),_t())}addEventListener("wheel",n=>{if(Pe("dialog[open]")||Pi&&!n.ctrlKey)return;n.preventDefault();let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(n.ctrlKey)return La()?(zt(),ss(),Da(),Wt=cu(Wt*Math.exp(-n.deltaY*e*.012)),_t()):void 0;let t=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;t&&lu(t*ou)},{passive:!1});var fp=new ia;function Pp(n){let e=xn(Oe)?.userData.face;return e?(fp.setFromCamera({x:n.clientX*2/innerWidth-1,y:1-n.clientY*2/innerHeight},Ot),fp.intersectObject(e,!1)[0]?.uv||!1):!1}var La=()=>gn(Oe)&&!Dt[Oe].me&&!xn(Oe).userData.app;function Da(n=!1){let e=ct.get(Oe);e?.close&&(e.close=!1,e.name.classList.remove("wide"),n&&(Wt=1))}var Ri=new Map,Ip=0,cu=n=>Math.max(.7,Math.min(3.4,n));on.addEventListener("pointerdown",n=>{if(!n.button&&(Na(!1),Pe("#hint").classList.remove("on"),!!gn(Oe)&&(jn&&hi&&(jn=null),on.setPointerCapture(n.pointerId),Ri.set(n.pointerId,n),Ra=!0,tn=0,dt={x:n.clientX,y:n.clientY,a:_n,b:Bt,screen:!ft&&Pp(n),last:n.clientY,time:n.timeStamp,speed:0,mode:"tap",id:Oe,touch:n.pointerType==="touch"},Ri.size>1&&La()))){let[e,t]=Ri.values();zt(),ss(),Da(),Ip=Math.max(1,Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY))/Wt,dt.mode="pinch"}});on.addEventListener("pointermove",n=>{if(xn(Oe)?.userData.aim?.(2*n.clientX/innerWidth-1,2*n.clientY/innerHeight-1),!dt||!Ri.has(n.pointerId))return;if(Ri.set(n.pointerId,n),dt.mode==="pinch"){if(Ri.size===2){let[i,s]=Ri.values();Wt=cu(Math.hypot(i.clientX-s.clientX,i.clientY-s.clientY)/Ip),_t()}return}let e=n.clientX-dt.x,t=n.clientY-dt.y;if(dt.mode==="tap"&&Math.hypot(e,t)>(dt.touch?7:3)){dt.touch&&Math.abs(t)>Math.abs(e)*1.1?dt.mode=Pi?"none":"scroll":La()&&!ft?(dt.mode="rotate",zt(),ss(),dt.a=_n,dt.b=Bt):dt.mode="none",dt.x=n.clientX,dt.y=n.clientY,on.classList.toggle("drag",dt.mode==="rotate");return}if(dt.mode==="scroll"){let i=dt.last-n.clientY,s=Math.max(1,n.timeStamp-dt.time);dt.speed+=(i/s-dt.speed)*(1-Math.exp(-s/28)),dt.last=n.clientY,dt.time=n.timeStamp,lu(i*ou*2.1)}if(dt.mode==="rotate"){Da(!0);let i=4.2/Math.min(innerWidth,innerHeight,900)/Math.sqrt(nn);Bt=dt.b+e*i,_n=Math.max(-Math.PI/2,Math.min(Math.PI/2,dt.a+t*i)),_t()}});function Dy(n){if(Ri.delete(n.pointerId),Ri.size)return;Ra=!1;let e=dt;if(dt=null,on.classList.remove("drag"),_t(),!(!e||n.type!=="pointerup")){if(e.mode==="scroll"){let t=e.speed*Math.exp(-Math.max(0,n.timeStamp-e.time-14)/42);lu(t*ou*2.1*260)}if(e.mode==="tap"&&e.screen&&e.id===Oe){let t=Dt[Oe];if(t.kind==="wide"){let i=xn(Oe).userData.feed.tab(e.screen);i?vy(Dt.indexOf(i)):Lp()}else t.yt?Np(t):xn(Oe)?.userData.device==="phone"&&Dp()}}}for(let n of["pointerup","pointercancel","lostpointercapture"])on.addEventListener(n,Dy);on.addEventListener("dblclick",n=>{!La()||ft||Pp(n)||(zt(),ss(),Da(),Wt=Wt>1.2?1:2.2,_t())});addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey||Pe("dialog[open]"))){if(n.key==="Escape"){if(hi){wp();return}zt(),Na(!1);return}if(n.target===on&&La()&&!ft&&["ArrowDown","ArrowUp","+","=","-","Home"].includes(n.key)){n.preventDefault(),zt(),ss(),Da(n.key.startsWith("Arrow"));let e=n.key==="ArrowDown"?1:-1,t=xn(Oe).userData.spin;n.key==="Home"?(nc(),Ii=Li=0,Wt=1,_n=Bt=0):n.key.startsWith("Arrow")?t||n.shiftKey?Bt+=e*(t?.step||Math.PI/12):_n+=e*Math.PI/12:Wt=cu(Wt*(n.key==="-"?1/1.2:1.2)),_t();return}if(n.key==="ArrowRight")is(yt+1,!1,1);else if(n.key==="ArrowLeft")is(yt-1,!1,-1);else return;iu[yt].focus({preventScroll:!0}),n.preventDefault()}});function Na(n){Pe("#card").hidden=!n,Pe("#hello").setAttribute("aria-expanded",n)}Pe("#hello").onclick=n=>{n.stopPropagation(),Na(Pe("#card").hidden)};document.addEventListener("click",n=>{n.target.closest("#card")||Na(!1)});var Nt=Pe("#film"),Yl=null,Ca=Pe("#layout");function Lp(){let n=Dt[Oe];if(Nt.open||n.kind!=="wide")return;zt(),xn(Oe)?.userData.video?.pause(),Nt.classList.remove("vertical"),Nt.classList.add("banner"),Nt.setAttribute("aria-label",n.name[wn]);let e=!!(n.tall||n.tallStill);Ca.hidden=!e;function t(i){let s="media/"+n.src+(i?"-m":""),r=i?n.tall||2:n.ar;Nt.style.setProperty("--video-aspect",r),Ca.textContent=i?Ke("Na po\u010D\xEDta\u010Di","Desktop view"):Ke("Na telefonu","Phone view"),Ca.onclick=()=>t(!i);let a=document.createElement(n.still?"img":"video");n.still?(a.alt=n.line[wn],a.src=s+".webp"):(a.muted=a.defaultMuted=a.playsInline=a.loop=a.controls=!0,a.poster=s+".webp",a.src=s+".mp4?v=full2"),Pe("#film video")?.pause(),Pe("#film div").replaceChildren(a),n.still||a.play().catch(()=>{})}t(e&&eu()),Nt.showModal()}function Dp(){let n=xn(Oe)?.userData.video;if(!n||Nt.open)return;zt();let e=Dt[Oe];Yl={v:n,muted:n.muted},Nt.classList.add("vertical"),Nt.style.setProperty("--video-aspect",e.ar||9/16),Nt.setAttribute("aria-label",e.name[wn]),Pe("#film div").replaceChildren(n),n.controls=!0,n.loop=!1,n.currentTime=0,n.muted=!e.sound,Nt.showModal(),n.play().catch(()=>{})}function Np(n){if(Nt.open)return;zt(),xn(Oe)?.userData.video?.pause(),Nt.classList.remove("vertical");let e=document.createElement("iframe");e.title=n.line[wn],e.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",e.allowFullscreen=!0,e.referrerPolicy="strict-origin-when-cross-origin",e.src="https://www.youtube-nocookie.com/embed/"+n.yt+"?autoplay=1&rel=0&playsinline=1",Nt.setAttribute("aria-label",n.line[wn]),Pe("#film div").replaceChildren(e),Nt.showModal()}Pe("#close").onclick=()=>Nt.close();Nt.onclick=n=>{n.target===Nt&&Nt.close()};Nt.onclose=()=>{if(Nt.classList.contains("banner")&&(Pe("#film video")?.pause(),Nt.classList.remove("banner"),Ca.hidden=!0,Ca.onclick=null),Pe("#film div").replaceChildren(),Yl){let{v:n,muted:e}=Yl;n.controls=!1,n.muted=e,n.loop=!0,Yl=null}document.hidden||ru(xn(Oe)?.userData.video),_t()};function Up(){au();for(let n of ct.values())Sp(n),sc(n);_t()}addEventListener("resize",Up);function hu(){Kh=performance.now();let n=xn(Oe)?.userData.video;document.hidden||Zl||Pe("#folioShare[open]")?n?.pause():Nt.open||(ru(n),_t())}document.addEventListener("visibilitychange",hu);document.addEventListener("viewerchange",hu);Pi&&(new IntersectionObserver(([n])=>{Zl=!n.isIntersecting,hu(),Zl||_t()}).observe(on),document.addEventListener("click",n=>{let e=n.target.closest("a[href]");e&&!e.target&&!/^(#|mailto:|sms:)/.test(e.getAttribute("href"))&&(e.target="_top")},!0));addEventListener("hashchange",()=>{let n=Dt.findIndex(e=>"#"+e.id===location.hash);n>=0&&is(n)});var ns=Math.max(0,Dt.findIndex(n=>"#"+n.id===location.hash));nu(!mn&&!location.hash);an=kn[ns];$t=ns;yt=ns;Tp(ns);ic();au();yr(ns,!0).then(()=>{!mn&&gn(ns)&&Oe===ns&&!ft&&an===kn[ns]&&(En=0),tc(),Mp(vp?Ke("Kole\u010Dkem prohl\xEDdku zrychl\xEDte nebo vr\xE1t\xEDte","Scroll to speed up the tour or rewind it"):Ke("Tahem nahoru a dol\u016F prohl\xEDdku posouv\xE1te","Swipe up or down to move through the tour"),5200),_t()});document.fonts.ready.then(Up);window.__stage={pick:is,ITEMS:Dt,R:Rt,scene:Ps,cam:Ot,share(){return zt(),{id:Dt[yt].id,title:Dt[yt].name[wn]}},get obj(){return xn(Oe)},get angle(){return Bt},set(n,e=0){ss(),Bt=n,_n=e,_t()},get state(){return{clock:an,at:$t,cur:Oe,dest:yt,touring:ui,pushed:tn,route:!!ft,u:ct.get(Oe)?.u,built:[...ct.keys()].filter(gn)}},START:kn,DWELL:es,seek(n,e=!1){En=null,an=n,tn=0,ft=null,Ra=e,_t()}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
