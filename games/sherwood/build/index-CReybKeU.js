(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xl="186",eu=0,nh=1,tu=2,Xr=1,jd=2,Pa=3,ls=0,En=1,vi=2,Ki=0,Ia=1,xc=2,ih=3,sh=4,nu=5,Ys=100,iu=101,su=102,au=103,ru=104,ou=200,cu=201,lu=202,hu=203,Jd=204,Yd=205,du=206,fu=207,uu=208,pu=209,mu=210,gu=211,bu=212,xu=213,_u=214,_c=0,vc=1,Mc=2,Ga=3,Sc=4,yc=5,wc=6,Tc=7,_l=0,vu=1,Mu=2,wi=0,$d=1,Zd=2,Qd=3,ef=4,tf=5,nf=6,vl=7,ah="attached",Su="detached",sf=300,Ts=301,ia=302,wo=303,To=304,uo=306,sa=1e3,Si=1001,to=1002,sn=1003,af=1004,La=1005,ln=1006,Kr=1007,Wi=1008,On=1009,rf=1010,of=1011,Ha=1012,Ml=1013,Ti=1014,Jn=1015,Ei=1016,Sl=1017,yl=1018,Va=1020,cf=35902,lf=35899,hf=1021,df=1022,zn=1023,Ji=1026,Ss=1027,wl=1028,Tl=1029,Es=1030,El=1031,Al=1033,jr=33776,Jr=33777,Yr=33778,$r=33779,Ec=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Lc=37492,Dc=37496,Ic=37488,Nc=37489,no=37490,Fc=37491,Uc=37808,kc=37809,Oc=37810,zc=37811,Bc=37812,Gc=37813,Hc=37814,Vc=37815,Wc=37816,qc=37817,Xc=37818,Kc=37819,jc=37820,Jc=37821,Yc=36492,$c=36494,Zc=36495,Qc=36283,el=36284,io=36285,tl=36286,ff=2200,nl=2201,yu=2202,Wa=2300,qa=2301,Eo=2302,rh=2303,$s=2400,Zs=2401,so=2402,Rl=2500,wu=2501,Tu=0,uf=1,il=2,Eu=3200,Xa=0,Au=1,cs="",dn="srgb",Gn="srgb-linear",ao="linear",kt="srgb",Ao=7680,Ru=519,Cu=512,Pu=513,Lu=514,Cl=515,Du=516,Iu=517,Pl=518,Nu=519,pf=35044,oh="300 es",yi=2e3,Ka=2001;function Fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Uu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){const i=ja("canvas");return i.style.display="block",i}const ch={};function ro(...i){const e="THREE."+i.shift();console.log(e,...i)}function mf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=mf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=mf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ea(...i){const e=i.join(" ");e in ch||(ch[e]=!0,je(...i))}function Ou(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const zu={[_c]:vc,[Mc]:wc,[Sc]:Tc,[Ga]:yc,[vc]:_c,[wc]:Mc,[Tc]:Sc,[yc]:Ga};class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lh=1234567;const Na=Math.PI/180,aa=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Ll(i,e){return(i%e+e)%e}function Bu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gu(i,e,t){return i!==e?(t-i)/(e-i):0}function Fa(i,e,t){return(1-t)*i+t*e}function Hu(i,e,t,n){return Fa(i,e,1-Math.exp(-t*n))}function Vu(i,e=1){return e-Math.abs(Ll(i,e*2)-e)}function Wu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ku(i,e){return i+Math.random()*(e-i)}function ju(i){return i*(.5-Math.random())}function Ju(i){i!==void 0&&(lh=i);let e=lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yu(i){return i*Na}function $u(i){return i*aa}function Zu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),d=a((e-n)/2),f=r((e-n)/2),p=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const sl={DEG2RAD:Na,RAD2DEG:aa,generateUUID:oi,clamp:ft,euclideanModulo:Ll,mapLinear:Bu,inverseLerp:Gu,lerp:Fa,damp:Hu,pingpong:Vu,smoothstep:Wu,smootherstep:qu,randInt:Xu,randFloat:Ku,randFloatSpread:ju,seededRandom:Ju,degToRad:Yu,radToDeg:$u,isPowerOfTwo:Zu,ceilPowerOfTwo:Qu,floorPowerOfTwo:ep,setQuaternionFromProperEuler:tp,normalize:Ot,denormalize:ai},Jl=class Jl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jl.prototype.isVector2=!0;let ke=Jl;class un{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=a[r+0],p=a[r+1],g=a[r+2],M=a[r+3];if(d!==M||l!==f||c!==p||h!==g){let x=l*f+c*p+h*g+d*M;x<0&&(f=-f,p=-p,g=-g,M=-M,x=-x);let m=1-o;if(x<.9995){const S=Math.acos(x),C=Math.sin(S);m=Math.sin(m*S)/C,o=Math.sin(o*S)/C,l=l*m+f*o,c=c*m+p*o,h=h*m+g*o,d=d*m+M*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+g*o,d=d*m+M*o;const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=a[r],f=a[r+1],p=a[r+2],g=a[r+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(a/2),f=l(n/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Yl=class Yl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),d=2*(a*n-r*t);return this.x=t+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yl.prototype.isVector3=!0;let B=Yl;const Ro=new B,hh=new un,$l=class $l{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],M=s[0],x=s[3],m=s[6],S=s[1],C=s[4],y=s[7],E=s[2],A=s[5],I=s[8];return a[0]=r*M+o*S+l*E,a[3]=r*x+o*C+l*A,a[6]=r*m+o*y+l*I,a[1]=c*M+h*S+d*E,a[4]=c*x+h*C+d*A,a[7]=c*m+h*y+d*I,a[2]=f*M+p*S+g*E,a[5]=f*x+p*C+g*A,a[8]=f*m+p*y+g*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,f=o*l-h*a,p=c*a-r*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*r)*M,e[3]=f*M,e[4]=(h*t-s*l)*M,e[5]=(s*a-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(r*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(e,t)),this}rotate(e){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$l.prototype.isMatrix3=!0;let at=$l;const Co=new at,dh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){const i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===kt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===kt&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ea("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ea("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:ao,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const St=np();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Is;class ip{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=ja("canvas")),Is.width=e.width,Is.height=e.height;const s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ja("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ji(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sp=0;class Dl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Po(s[r].image)):a.push(Po(s[r]))}else a=Po(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ip.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let ap=0;const Lo=new B;class pn extends us{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,n=Si,s=Si,a=ln,r=Wi,o=zn,l=On,c=pn.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=oi(),this.name="",this.source=new Dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sa:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sa:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=sf;pn.DEFAULT_ANISOTROPY=1;const Zl=class Zl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],M=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+M)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,y=(p+1)/2,E=(m+1)/2,A=(h+f)/4,I=(d+M)/4,w=(g+x)/4;return C>y&&C>E?C<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(C),s=A/n,a=I/n):y>E?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=A/s,a=w/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=I/a,s=w/a),this.set(n,s,a,t),this}let S=Math.sqrt((x-g)*(x-g)+(d-M)*(d-M)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(d-M)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zl.prototype.isVector4=!0;let zt=Zl;class rp extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},a=new pn(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends rp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gf extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class op extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fo=class fo{constructor(e,t,n,s,a,r,o,l,c,h,d,f,p,g,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,d,f,p,g,M,x)}set(e,t,n,s,a,r,o,l,c,h,d,f,p,g,M,x){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=p,m[7]=g,m[11]=M,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),a=1/Ns.setFromMatrixColumn(e,1).length(),r=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const f=r*h,p=r*d,g=o*h,M=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,p=l*d,g=c*h,M=c*d;t[0]=f+M*o,t[4]=g*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-g,t[6]=M+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,p=l*d,g=c*h,M=c*d;t[0]=f-M*o,t[4]=-r*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*h,t[9]=M-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,p=r*d,g=o*h,M=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+M,t[1]=l*d,t[5]=M*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,p=r*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-f*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-M*d}else if(e.order==="XZY"){const f=r*l,p=r*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+M,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,lp)}lookAt(e,t,n){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Qi.crossVectors(n,Un),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Qi.crossVectors(n,Un)),Qi.normalize(),hr.crossVectors(Un,Qi),s[0]=Qi.x,s[4]=hr.x,s[8]=Un.x,s[1]=Qi.y,s[5]=hr.y,s[9]=Un.y,s[2]=Qi.z,s[6]=hr.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],M=n[6],x=n[10],m=n[14],S=n[3],C=n[7],y=n[11],E=n[15],A=s[0],I=s[4],w=s[8],D=s[12],O=s[1],W=s[5],X=s[9],Y=s[13],R=s[2],N=s[6],F=s[10],z=s[14],L=s[3],G=s[7],U=s[11],ee=s[15];return a[0]=r*A+o*O+l*R+c*L,a[4]=r*I+o*W+l*N+c*G,a[8]=r*w+o*X+l*F+c*U,a[12]=r*D+o*Y+l*z+c*ee,a[1]=h*A+d*O+f*R+p*L,a[5]=h*I+d*W+f*N+p*G,a[9]=h*w+d*X+f*F+p*U,a[13]=h*D+d*Y+f*z+p*ee,a[2]=g*A+M*O+x*R+m*L,a[6]=g*I+M*W+x*N+m*G,a[10]=g*w+M*X+x*F+m*U,a[14]=g*D+M*Y+x*z+m*ee,a[3]=S*A+C*O+y*R+E*L,a[7]=S*I+C*W+y*N+E*G,a[11]=S*w+C*X+y*F+E*U,a[15]=S*D+C*Y+y*z+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],M=e[7],x=e[11],m=e[15],S=l*p-c*f,C=o*p-c*d,y=o*f-l*d,E=r*p-c*h,A=r*f-l*h,I=r*d-o*h;return t*(M*S-x*C+m*y)-n*(g*S-x*E+m*A)+s*(g*C-M*E+m*I)-a*(g*y-M*A+x*I)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],M=e[13],x=e[14],m=e[15],S=t*o-n*r,C=t*l-s*r,y=t*c-a*r,E=n*l-s*o,A=n*c-a*o,I=s*c-a*l,w=h*M-d*g,D=h*x-f*g,O=h*m-p*g,W=d*x-f*M,X=d*m-p*M,Y=f*m-p*x,R=S*Y-C*X+y*W+E*O-A*D+I*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/R;return e[0]=(o*Y-l*X+c*W)*N,e[1]=(s*X-n*Y-a*W)*N,e[2]=(M*I-x*A+m*E)*N,e[3]=(f*A-d*I-p*E)*N,e[4]=(l*O-r*Y-c*D)*N,e[5]=(t*Y-s*O+a*D)*N,e[6]=(x*y-g*I-m*C)*N,e[7]=(h*I-f*y+p*C)*N,e[8]=(r*X-o*O+c*w)*N,e[9]=(n*O-t*X-a*w)*N,e[10]=(g*A-M*y+m*S)*N,e[11]=(d*y-h*A-p*S)*N,e[12]=(o*D-r*W-l*w)*N,e[13]=(t*W-n*D+s*w)*N,e[14]=(M*C-g*E-x*S)*N,e[15]=(h*E-d*C+f*S)*N,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,f=a*c,p=a*h,g=a*d,M=r*h,x=r*d,m=o*d,S=l*c,C=l*h,y=l*d,E=n.x,A=n.y,I=n.z;return s[0]=(1-(M+m))*E,s[1]=(p+y)*E,s[2]=(g-C)*E,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+m))*A,s[6]=(x+S)*A,s[7]=0,s[8]=(g+C)*I,s[9]=(x-S)*I,s[10]=(1-(f+M))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Ns.set(s[0],s[1],s[2]).length();const o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ei.copy(this);const c=1/r,h=1/o,d=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=yi,l=!1){const c=this.elements,h=2*a/(t-e),d=2*a/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let g,M;if(l)g=a/(r-a),M=r*a/(r-a);else if(o===yi)g=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===Ka)g=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=yi,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,M;if(l)g=1/(r-a),M=r/(r-a);else if(o===yi)g=-2/(r-a),M=-(r+a)/(r-a);else if(o===Ka)g=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fo.prototype.isMatrix4=!0;let st=fo;const Ns=new B,ei=new st,cp=new B(0,0,0),lp=new B(1,1,1),Qi=new B,hr=new B,Un=new B,uh=new st,ph=new un;class $n{constructor(e=0,t=0,n=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Il{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hp=0;const mh=new B,Fs=new un,Ni=new st,dr=new B,ma=new B,dp=new B,fp=new un,gh=new B(1,0,0),bh=new B(0,1,0),xh=new B(0,0,1),_h={type:"added"},up={type:"removed"},Us={type:"childadded",child:null},Do={type:"childremoved",child:null};class Jt extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new B,t=new $n,n=new un,s=new B(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new at}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(bh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(bh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ma,dr,this.up):Ni.lookAt(dr,ma,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),Us.child=e,this.dispatchEvent(Us),Us.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),Do.child=e,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),f=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new B(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fn extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pp={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,n),m=this._getHandJoint(c,M);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},fr={h:0,s:0,l:0};function No(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Ll(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=No(r,a,e+1/3),this.g=No(r,a,e),this.b=No(r,a,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return St.workingToColorSpace(wn.copy(this),e),Math.round(ft(wn.r*255,0,255))*65536+Math.round(ft(wn.g*255,0,255))*256+Math.round(ft(wn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(wn.copy(this),t);const n=wn.r,s=wn.g,a=wn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=dn){St.workingToColorSpace(wn.copy(this),e);const t=wn.r,n=wn.g,s=wn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(fr);const n=Fa(es.h,fr.h,t),s=Fa(es.s,fr.s,t),a=Fa(es.l,fr.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Be;Be.NAMES=bf;class Nl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new Nl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mp extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ti=new B,Fi=new B,Fo=new B,Ui=new B,ks=new B,Os=new B,vh=new B,Uo=new B,ko=new B,Oo=new B,zo=new zt,Bo=new zt,Go=new zt;class ri{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){ti.subVectors(s,t),Fi.subVectors(n,t),Fo.subVectors(e,t);const r=ti.dot(ti),o=ti.dot(Fi),l=ti.dot(Fo),c=Fi.dot(Fi),h=Fi.dot(Fo),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ui.x),l.addScaledVector(r,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return zo.setScalar(0),Bo.setScalar(0),Go.setScalar(0),zo.fromBufferAttribute(e,t),Bo.fromBufferAttribute(e,n),Go.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(zo,a.x),r.addScaledVector(Bo,a.y),r.addScaledVector(Go,a.z),r}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Fi.subVectors(e,t),ti.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ti.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return ri.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;ks.subVectors(s,n),Os.subVectors(a,n),Uo.subVectors(e,n);const l=ks.dot(Uo),c=Os.dot(Uo);if(l<=0&&c<=0)return t.copy(n);ko.subVectors(e,s);const h=ks.dot(ko),d=Os.dot(ko);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(ks,r);Oo.subVectors(e,a);const p=ks.dot(Oo),g=Os.dot(Oo);if(g>=0&&p<=g)return t.copy(a);const M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Os,o);const x=h*g-p*d;if(x<=0&&d-h>=0&&p-g>=0)return vh.subVectors(a,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(vh,o);const m=1/(x+M+f);return r=M*m,o=f*m,t.copy(n).addScaledVector(ks,r).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ci{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ni):ni.fromBufferAttribute(a,r),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),pr.subVectors(this.max,ga),zs.subVectors(e.a,ga),Bs.subVectors(e.b,ga),Gs.subVectors(e.c,ga),ts.subVectors(Bs,zs),ns.subVectors(Gs,Bs),ms.subVectors(zs,Gs);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-ms.z,ms.y,ts.z,0,-ts.x,ns.z,0,-ns.x,ms.z,0,-ms.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-ms.y,ms.x,0];return!Ho(t,zs,Bs,Gs,pr)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,zs,Bs,Gs,pr))?!1:(mr.crossVectors(ts,ns),t=[mr.x,mr.y,mr.z],Ho(t,zs,Bs,Gs,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new B,new B,new B,new B,new B,new B,new B,new B],ni=new B,ur=new Ci,zs=new B,Bs=new B,Gs=new B,ts=new B,ns=new B,ms=new B,ga=new B,pr=new B,mr=new B,gs=new B;function Ho(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){gs.fromArray(i,a);const o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const on=new B,gr=new ke;let gp=0;class mn extends us{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pf,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),a=Ot(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class xf extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class _f extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const bp=new Ci,ba=new B,Vo=new B;class Pi{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bp.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);const t=ba.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ba,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Vo)),this.expandByPoint(ba.copy(e.center).sub(Vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xp=0;const Xn=new st,Wo=new Jt,Hs=new B,kn=new Ci,xa=new Ci,_n=new B;class $t extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fu(e)?_f:xf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new at().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Wo.lookAt(e),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(kn.min,xa.min),kn.expandByPoint(_n),_n.addVectors(kn.max,xa.max),kn.expandByPoint(_n)):(kn.expandByPoint(xa.min),kn.expandByPoint(xa.max))}kn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)_n.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(_n));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),_n.add(Hs)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new B,l[w]=new B;const c=new B,h=new B,d=new B,f=new ke,p=new ke,g=new ke,M=new B,x=new B;function m(w,D,O){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,O),f.fromBufferAttribute(a,w),p.fromBufferAttribute(a,D),g.fromBufferAttribute(a,O),h.sub(c),d.sub(c),p.sub(f),g.sub(f);const W=1/(p.x*g.y-g.x*p.y);isFinite(W)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(W),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(W),o[w].add(M),o[D].add(M),o[O].add(M),l[w].add(x),l[D].add(x),l[O].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,D=S.length;w<D;++w){const O=S[w],W=O.start,X=O.count;for(let Y=W,R=W+X;Y<R;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const C=new B,y=new B,E=new B,A=new B;function I(w){E.fromBufferAttribute(s,w),A.copy(E);const D=o[w];C.copy(D),C.sub(E.multiplyScalar(E.dot(D))).normalize(),y.crossVectors(A,D);const W=y.dot(l[w])<0?-1:1;r.setXYZW(w,C.x,C.y,C.z,W)}for(let w=0,D=S.length;w<D;++w){const O=S[w],W=O.start,X=O.count;for(let Y=W,R=W+X;Y<R;Y+=3)I(e.getX(Y+0)),I(e.getX(Y+1)),I(e.getX(Y+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new B,a=new B,r=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),M=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,M),r.fromBufferAttribute(t,x),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let m=0;m<h;m++)f[g++]=c[p++]}return new mn(f,h,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],d=a[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _p{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pf,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Rn=new B;class Fl{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),a=Ot(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const qo=new B,vp=new B,Mp=new at;class rs{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qo.subVectors(n,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(qo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mp.getNormalMatrix(e),s=this.coplanarPoint(qo).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sp=0;class Yn extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ia,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Yd,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new rs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Oi=new B,Xo=new B,br=new B,xr=new B;class Za{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xo.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(Xo);const a=e.distanceTo(t)*.5,r=-this.direction.dot(br),o=xr.dot(this.direction),l=-xr.dot(br),c=xr.lengthSq(),h=Math.abs(1-r*r);let d,f,p,g;if(h>0)if(d=r*l-o,f=r*o-l,g=a*h,d>=0)if(f>=-g)if(f<=g){const M=1/h;d*=M,f*=M,p=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xo).addScaledVector(br,f),p}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);const n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,f=e.y-r.y,p=e.z-r.z,g=t.x-r.x,M=t.y-r.y,x=t.z-r.z,m=n.x-r.x,S=n.y-r.y,C=n.z-r.z,y=Math.abs(l),E=Math.abs(c),A=Math.abs(h);let I,w,D,O,W,X,Y,R,N,F,z,L;if(y>=E&&y>=A?(D=l,X=d,N=g,L=m,l>=0?(I=c,w=h,O=f,W=p,Y=M,R=x,F=S,z=C):(I=h,w=c,O=p,W=f,Y=x,R=M,F=C,z=S)):E>=A?(D=c,X=f,N=M,L=S,c>=0?(I=h,w=l,O=p,W=d,Y=x,R=g,F=C,z=m):(I=l,w=h,O=d,W=p,Y=g,R=x,F=m,z=C)):(D=h,X=p,N=x,L=C,h>=0?(I=l,w=c,O=d,W=f,Y=g,R=M,F=m,z=S):(I=c,w=l,O=f,W=d,Y=M,R=g,F=S,z=m)),D===0)return null;const G=I/D,U=w/D,ee=1/D,me=O-G*X,Pe=W-U*X,lt=Y-G*N,rt=R-U*N,nt=F-G*L,ae=z-U*L,de=nt*rt-ae*lt,Fe=me*ae-Pe*nt,Je=lt*Pe-rt*me;if(s){if(de<0||Fe<0||Je<0)return null}else if((de<0||Fe<0||Je<0)&&(de>0||Fe>0||Je>0))return null;const Ie=de+Fe+Je;if(Ie===0)return null;const Qe=ee*(de*X+Fe*N+Je*L);return(Ie>0?Qe<0:Qe>0)?null:this.at(Qe/Ie,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mh=new st,bs=new Za,_r=new Pi,Sh=new B,vr=new B,Mr=new B,Sr=new B,Ko=new B,yr=new B,yh=new B,wr=new B;class gt extends Jt{constructor(e=new $t,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){yr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Ko.fromBufferAttribute(d,e),r?yr.addScaledVector(Ko,h):yr.addScaledVector(Ko.sub(t),h))}t.add(yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(a),bs.copy(e.ray).recast(e.near),!(_r.containsPoint(bs.origin)===!1&&(bs.intersectSphere(_r,Sh)===null||bs.origin.distanceToSquared(Sh)>(e.far-e.near)**2))&&(Mh.copy(a).invert(),bs.copy(e.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,M=f.length;g<M;g++){const x=f[g],m=r[x.materialIndex],S=Math.max(x.start,p.start),C=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let y=S,E=C;y<E;y+=3){const A=o.getX(y),I=o.getX(y+1),w=o.getX(y+2);s=Tr(this,m,e,n,c,h,d,A,I,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let x=g,m=M;x<m;x+=3){const S=o.getX(x),C=o.getX(x+1),y=o.getX(x+2);s=Tr(this,r,e,n,c,h,d,S,C,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,M=f.length;g<M;g++){const x=f[g],m=r[x.materialIndex],S=Math.max(x.start,p.start),C=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=S,E=C;y<E;y+=3){const A=y,I=y+1,w=y+2;s=Tr(this,m,e,n,c,h,d,A,I,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let x=g,m=M;x<m;x+=3){const S=x,C=x+1,y=x+2;s=Tr(this,r,e,n,c,h,d,S,C,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function yp(i,e,t,n,s,a,r,o){let l;if(e.side===En?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===ls,o),l===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:i}}function Tr(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,vr),i.getVertexPosition(l,Mr),i.getVertexPosition(c,Sr);const h=yp(i,e,t,n,vr,Mr,Sr,yh);if(h){const d=new B;ri.getBarycoord(yh,vr,Mr,Sr,d),s&&(h.uv=ri.getInterpolatedAttribute(s,o,l,c,d,new ke)),a&&(h.uv1=ri.getInterpolatedAttribute(a,o,l,c,d,new ke)),r&&(h.normal=ri.getInterpolatedAttribute(r,o,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new B,materialIndex:0};ri.getNormal(vr,Mr,Sr,f.normal),h.face=f,h.barycoord=d}return h}const _a=new zt,wh=new zt,Th=new zt,wp=new zt,Eh=new st,Er=new B,jo=new Pi,Ah=new st,Jo=new Za;class vf extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Er),this.boundingBox.expandByPoint(Er)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Er),this.boundingSphere.expandByPoint(Er)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(s),e.ray.intersectsSphere(jo)!==!1&&(Ah.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(Ah),!(this.boundingBox!==null&&Jo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Su?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;wh.fromBufferAttribute(s.attributes.skinIndex,e),Th.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(_a.copy(t),t.set(0,0,0,0)):(_a.set(...t,1),t.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=Th.getComponent(a);if(r!==0){const o=wh.getComponent(a);Eh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(wp.copy(_a).applyMatrix4(Eh),r)}}return t.isVector4&&(t.w=_a.w),t.applyMatrix4(this.bindMatrixInverse)}}class Mf extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class po extends pn{constructor(e=null,t=1,n=1,s,a,r,o,l,c=sn,h=sn,d,f){super(null,r,o,l,c,h,s,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rh=new st,Tp=new st;class Ul{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:Tp;Rh.multiplyMatrices(o,t[a]),Rh.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ul(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new po(t,e,e,zn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(je("Skeleton: No bone found with UUID:",a),r=new Mf),this.bones.push(r),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ys extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vs=new st,Ch=new st,Ar=[],Ph=new Ci,Ep=new st,va=new gt,Ma=new Pi;class Gi extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Ph.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Ph)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Ma.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Vs),Ch.multiplyMatrices(n,Vs),va.matrixWorld=Ch,va.raycast(e,Ar);for(let r=0,o=Ar.length;r<o;r++){const l=Ar[r];l.instanceId=a,l.object=this,t.push(l)}Ar.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(s*this.count),s,this.count,wl,Jn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xs=new Pi,Ap=new ke(.5,.5),Rr=new B;class kl{constructor(e=new rs,t=new rs,n=new rs,s=new rs,a=new rs,r=new rs){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],f=a[6],p=a[7],g=a[8],M=a[9],x=a[10],m=a[11],S=a[12],C=a[13],y=a[14],E=a[15];if(s[0].setComponents(c-r,p-h,m-g,E-S).normalize(),s[1].setComponents(c+r,p+h,m+g,E+S).normalize(),s[2].setComponents(c+o,p+d,m+M,E+C).normalize(),s[3].setComponents(c-o,p-d,m-M,E-C).normalize(),n)s[4].setComponents(l,f,x,y).normalize(),s[5].setComponents(c-l,p-f,m-x,E-y).normalize();else if(s[4].setComponents(c-l,p-f,m-x,E-y).normalize(),t===yi)s[5].setComponents(c+l,p+f,m+x,E+y).normalize();else if(t===Ka)s[5].setComponents(l,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=Ap.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sf extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oo=new B,co=new B,Lh=new st,Sa=new Za,Cr=new Pi,Yo=new B,Dh=new B;class Ol extends Jt{constructor(e=new $t,t=new Sf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)oo.fromBufferAttribute(t,s-1),co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oo.distanceTo(co);e.setAttribute("lineDistance",new _t(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=a,e.ray.intersectsSphere(Cr)===!1)return;Lh.copy(s).invert(),Sa.copy(e.ray).applyMatrix4(Lh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let M=p,x=g-1;M<x;M+=c){const m=h.getX(M),S=h.getX(M+1),C=Pr(this,e,Sa,l,m,S,M);C&&t.push(C)}if(this.isLineLoop){const M=h.getX(g-1),x=h.getX(p),m=Pr(this,e,Sa,l,M,x,g-1);m&&t.push(m)}}else{const p=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let M=p,x=g-1;M<x;M+=c){const m=Pr(this,e,Sa,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Pr(this,e,Sa,l,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Pr(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(oo.fromBufferAttribute(o,s),co.fromBufferAttribute(o,a),t.distanceSqToSegment(oo,co,Yo,Dh)>n)return;Yo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yo);if(!(c<e.near||c>e.far))return{distance:c,point:Dh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Ih=new B,Nh=new B;class Rp extends Ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Ih.fromBufferAttribute(t,s),Nh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ih.distanceTo(Nh);e.setAttribute("lineDistance",new _t(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cp extends Ol{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class yf extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fh=new st,al=new Za,Lr=new Pi,Dr=new B;class Pp extends Jt{constructor(e=new $t,t=new yf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=a,e.ray.intersectsSphere(Lr)===!1)return;Fh.copy(s).invert(),al.copy(e.ray).applyMatrix4(Fh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=f,M=p;g<M;g++){const x=c.getX(g);Dr.fromBufferAttribute(d,x),Uh(Dr,x,l,s,e,t,this)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=f,M=p;g<M;g++)Dr.fromBufferAttribute(d,g),Uh(Dr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Uh(i,e,t,n,s,a,r){const o=al.distanceSqToPoint(i);if(o<t){const l=new B;al.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class wf extends pn{constructor(e=[],t=Ts,n,s,a,r,o,l,c,h){super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Lp extends pn{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ja extends pn{constructor(e,t,n=Ti,s,a,r,o=sn,l=sn,c,h=Ji,d=1){if(h!==Ji&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Dp extends Ja{constructor(e,t=Ti,n=Ts,s,a,r=sn,o=sn,l,c=Ji){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Tf extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hs extends $t{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(M,x,m,S,C,y,E,A,I,w,D){const O=y/I,W=E/w,X=y/2,Y=E/2,R=A/2,N=I+1,F=w+1;let z=0,L=0;const G=new B;for(let U=0;U<F;U++){const ee=U*W-Y;for(let me=0;me<N;me++){const Pe=me*O-X;G[M]=Pe*S,G[x]=ee*C,G[m]=R,c.push(G.x,G.y,G.z),G[M]=0,G[x]=0,G[m]=A>0?1:-1,h.push(G.x,G.y,G.z),d.push(me/I),d.push(1-U/w),z+=1}}for(let U=0;U<w;U++)for(let ee=0;ee<I;ee++){const me=f+ee+N*U,Pe=f+ee+N*(U+1),lt=f+(ee+1)+N*(U+1),rt=f+(ee+1)+N*U;l.push(me,Pe,rt),l.push(Pe,lt,rt),L+=6}o.addGroup(p,L,D),p+=L,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zl extends $t{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,f=t,p=2*d+f,g=n*2+a,M=s+1,x=new B,m=new B;for(let S=0;S<=g;S++){let C=0,y=0,E=0,A=0;if(S<=n){const D=S/n,O=D*Math.PI/2;y=-h-e*Math.cos(O),E=e*Math.sin(O),A=-e*Math.cos(O),C=D*d}else if(S<=n+a){const D=(S-n)/a;y=-h+D*t,E=e,A=0,C=d+D*f}else{const D=(S-n-a)/n,O=D*Math.PI/2;y=h+e*Math.sin(O),E=e*Math.cos(O),A=e*Math.sin(O),C=d+f+D*d}const I=Math.max(0,Math.min(1,C/p));let w=0;S===0?w=.5/s:S===g&&(w=-.5/s);for(let D=0;D<=s;D++){const O=D/s,W=O*Math.PI*2,X=Math.sin(W),Y=Math.cos(W);m.x=-E*Y,m.y=y,m.z=E*X,o.push(m.x,m.y,m.z),x.set(-E*Y,A,E*X),x.normalize(),l.push(x.x,x.y,x.z),c.push(O+w,I)}if(S>0){const D=(S-1)*M;for(let O=0;O<s;O++){const W=D+O,X=D+O+1,Y=S*M+O,R=S*M+O+1;r.push(W,X,Y),r.push(X,R,Y)}}}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Bn extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new B,h=new ke;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class li extends $t{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],f=[],p=[];let g=0;const M=[],x=n/2;let m=0;S(),r===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(p,2));function S(){const y=new B,E=new B;let A=0;const I=(t-e)/n;for(let w=0;w<=a;w++){const D=[],O=w/a,W=O*(t-e)+e;for(let X=0;X<=s;X++){const Y=X/s,R=Y*l+o,N=Math.sin(R),F=Math.cos(R);E.x=W*N,E.y=-O*n+x,E.z=W*F,d.push(E.x,E.y,E.z),y.set(N,I,F).normalize(),f.push(y.x,y.y,y.z),p.push(Y,1-O),D.push(g++)}M.push(D)}for(let w=0;w<s;w++)for(let D=0;D<a;D++){const O=M[D][w],W=M[D+1][w],X=M[D+1][w+1],Y=M[D][w+1];(e>0||D!==0)&&(h.push(O,W,Y),A+=3),(t>0||D!==a-1)&&(h.push(W,X,Y),A+=3)}c.addGroup(m,A,0),m+=A}function C(y){const E=g,A=new ke,I=new B;let w=0;const D=y===!0?e:t,O=y===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,x*O,0),f.push(0,O,0),p.push(.5,.5),g++;const W=g;for(let X=0;X<=s;X++){const R=X/s*l+o,N=Math.cos(R),F=Math.sin(R);I.x=D*F,I.y=x*O,I.z=D*N,d.push(I.x,I.y,I.z),f.push(0,O,0),A.x=N*.5+.5,A.y=F*.5*O+.5,p.push(A.x,A.y),g++}for(let X=0;X<s;X++){const Y=E+X,R=W+X;y===!0?h.push(R,R+1,Y):h.push(R+1,R,Y),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class As extends li{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new As(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bl extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(a.slice(),3)),this.setAttribute("uv",new _t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const C=new B,y=new B,E=new B;for(let A=0;A<t.length;A+=3)p(t[A+0],C),p(t[A+1],y),p(t[A+2],E),l(C,y,E,S)}function l(S,C,y,E){const A=E+1,I=[];for(let w=0;w<=A;w++){I[w]=[];const D=S.clone().lerp(y,w/A),O=C.clone().lerp(y,w/A),W=A-w;for(let X=0;X<=W;X++)X===0&&w===A?I[w][X]=D:I[w][X]=D.clone().lerp(O,X/W)}for(let w=0;w<A;w++)for(let D=0;D<2*(A-w)-1;D++){const O=Math.floor(D/2);D%2===0?(f(I[w][O+1]),f(I[w+1][O]),f(I[w][O])):(f(I[w][O+1]),f(I[w+1][O+1]),f(I[w+1][O]))}}function c(S){const C=new B;for(let y=0;y<a.length;y+=3)C.x=a[y+0],C.y=a[y+1],C.z=a[y+2],C.normalize().multiplyScalar(S),a[y+0]=C.x,a[y+1]=C.y,a[y+2]=C.z}function h(){const S=new B;for(let C=0;C<a.length;C+=3){S.x=a[C+0],S.y=a[C+1],S.z=a[C+2];const y=x(S)/2/Math.PI+.5,E=m(S)/Math.PI+.5;r.push(y,1-E)}g(),d()}function d(){for(let S=0;S<r.length;S+=6){const C=r[S+0],y=r[S+2],E=r[S+4],A=Math.max(C,y,E),I=Math.min(C,y,E);A>.9&&I<.1&&(C<.2&&(r[S+0]+=1),y<.2&&(r[S+2]+=1),E<.2&&(r[S+4]+=1))}}function f(S){a.push(S.x,S.y,S.z)}function p(S,C){const y=S*3;C.x=e[y+0],C.y=e[y+1],C.z=e[y+2]}function g(){const S=new B,C=new B,y=new B,E=new B,A=new ke,I=new ke,w=new ke;for(let D=0,O=0;D<a.length;D+=9,O+=6){S.set(a[D+0],a[D+1],a[D+2]),C.set(a[D+3],a[D+4],a[D+5]),y.set(a[D+6],a[D+7],a[D+8]),A.set(r[O+0],r[O+1]),I.set(r[O+2],r[O+3]),w.set(r[O+4],r[O+5]),E.copy(S).add(C).add(y).divideScalar(3);const W=x(E);M(A,O+0,S,W),M(I,O+2,C,W),M(w,O+4,y,W)}}function M(S,C,y,E){E<0&&S.x===1&&(r[C]=S.x-1),y.x===0&&y.z===0&&(r[C]=E/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.vertices,e.indices,e.radius,e.detail)}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],f=n[s+1]-h,p=(r-h)/f;return(s+p)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new ke:new B);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new B,s=[],a=[],r=[],o=new B,l=new st;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new B)}a[0]=new B,r[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ft(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(s[p],a[p])}if(t===!0){let p=Math.acos(ft(a[0].dot(a[e]),-1,1));p/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ef extends Yi{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ke){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ip extends Ef{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,d){let f=(r-a)/c-(o-a)/(c+h)+(o-r)/h,p=(o-r)/h-(l-r)/(h+d)+(l-o)/d;f*=h,p*=h,s(r,o,f,p)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const kh=new B,Oh=new B,$o=new Gl,Zo=new Gl,Qo=new Gl;class Np extends Yi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(Oh.subVectors(s[0],s[1]).add(s[0]),c=Oh);const d=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(kh.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=kh),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p);M<1e-4&&(M=1),g<1e-4&&(g=M),x<1e-4&&(x=M),$o.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,M,x),Zo.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,M,x),Qo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,M,x)}else this.curveType==="catmullrom"&&($o.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Zo.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Qo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set($o.calc(l),Zo.calc(l),Qo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function zh(i,e,t,n,s){const a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function Fp(i,e){const t=1-i;return t*t*e}function Up(i,e){return 2*(1-i)*i*e}function kp(i,e){return i*i*e}function Ua(i,e,t,n){return Fp(i,e)+Up(i,t)+kp(i,n)}function Op(i,e){const t=1-i;return t*t*t*e}function zp(i,e){const t=1-i;return 3*t*t*i*e}function Bp(i,e){return 3*(1-i)*i*i*e}function Gp(i,e){return i*i*i*e}function ka(i,e,t,n,s){return Op(i,e)+zp(i,t)+Bp(i,n)+Gp(i,s)}class Hp extends Yi{constructor(e=new ke,t=new ke,n=new ke,s=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ke){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ka(e,s.x,a.x,r.x,o.x),ka(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vp extends Yi{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ka(e,s.x,a.x,r.x,o.x),ka(e,s.y,a.y,r.y,o.y),ka(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wp extends Yi{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qp extends Yi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xp extends Yi{constructor(e=new ke,t=new ke,n=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ke){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Ua(e,s.x,a.x,r.x),Ua(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qa extends Yi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Ua(e,s.x,a.x,r.x),Ua(e,s.y,a.y,r.y),Ua(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kp extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){const n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(zh(o,l.x,c.x,h.x,d.x),zh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ke().fromArray(s))}return this}}var jp=Object.freeze({__proto__:null,ArcCurve:Ip,CatmullRomCurve3:Np,CubicBezierCurve:Hp,CubicBezierCurve3:Vp,EllipseCurve:Ef,LineCurve:Wp,LineCurve3:qp,QuadraticBezierCurve:Xp,QuadraticBezierCurve3:Qa,SplineCurve:Kp});class ds extends Bl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ds(e.radius,e.detail)}}class Hl extends $t{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,d=new B,f=new ke,p=new B,g=new B,M=new B;let x=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:x=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-x,p.z=m*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:x=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-x,p.z=m*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(g)}for(let S=0;S<=t;S++){const C=n+S*h*s,y=Math.sin(C),E=Math.cos(C);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*y,d.y=e[A].y,d.z=e[A].x*E,r.push(d.x,d.y,d.z),f.x=S/t,f.y=A/(e.length-1),o.push(f.x,f.y);const I=l[3*A+0]*y,w=l[3*A+1],D=l[3*A+0]*E;c.push(I,w,D)}}for(let S=0;S<t;S++)for(let C=0;C<e.length-1;C++){const y=C+S*e.length,E=y,A=y+e.length,I=y+e.length+1,w=y+1;a.push(E,A,w),a.push(I,w,A)}this.setIndex(a),this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.points,e.segments,e.phiStart,e.phiLength)}}class Nn extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],M=[],x=[];for(let m=0;m<h;m++){const S=m*f-r;for(let C=0;C<c;C++){const y=C*d-a;g.push(y,-S,0),M.push(0,0,1),x.push(C/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const C=S+c*m,y=S+c*(m+1),E=S+1+c*(m+1),A=S+1+c*m;p.push(C,y,A),p.push(y,E,A)}this.setIndex(p),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(M,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vl extends $t{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/s,p=new B,g=new ke;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){const m=a+x/n*r;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let M=0;M<s;M++){const x=M*(n+1);for(let m=0;m<n;m++){const S=m+x,C=S,y=S+n+1,E=S+n+2,A=S+1;o.push(C,y,A),o.push(y,E,A)}}this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ai extends $t{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new B,f=new B,p=[],g=[],M=[],x=[];for(let m=0;m<=n;m++){const S=[],C=m/n,y=r+C*o,E=e*Math.cos(y),A=Math.sqrt(e*e-E*E);let I=0;m===0&&r===0?I=.5/t:m===n&&l===Math.PI&&(I=-.5/t);for(let w=0;w<=t;w++){const D=w/t,O=s+D*a;d.x=-A*Math.cos(O),d.y=E,d.z=A*Math.sin(O),g.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),x.push(D+I,1-C),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const C=h[m][S+1],y=h[m][S],E=h[m+1][S],A=h[m+1][S+1];(m!==0||r>0)&&p.push(C,y,A),(m!==n-1||l<Math.PI)&&p.push(y,E,A)}this.setIndex(p),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(M,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fs extends $t{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],f=new B,p=new B,g=new B;for(let M=0;M<=n;M++){const x=r+M/n*o;for(let m=0;m<=s;m++){const S=m/s*a;p.x=(e+t*Math.cos(x))*Math.cos(S),p.y=(e+t*Math.cos(x))*Math.sin(S),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),g.subVectors(p,f).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let x=1;x<=s;x++){const m=(s+1)*M+x-1,S=(s+1)*(M-1)+x-1,C=(s+1)*(M-1)+x,y=(s+1)*M+x;l.push(m,S,y),l.push(S,C,y)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class er extends $t{constructor(e=new Qa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new B,l=new B,c=new ke;let h=new B;const d=[],f=[],p=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(p,2));function M(){for(let C=0;C<t;C++)x(C);x(a===!1?t:0),S(),m()}function x(C){h=e.getPointAt(C/t,h);const y=r.normals[C],E=r.binormals[C];for(let A=0;A<=s;A++){const I=A/s*Math.PI*2,w=Math.sin(I),D=-Math.cos(I);l.x=D*y.x+w*E.x,l.y=D*y.y+w*E.y,l.z=D*y.z+w*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let C=1;C<=t;C++)for(let y=1;y<=s;y++){const E=(s+1)*(C-1)+(y-1),A=(s+1)*C+(y-1),I=(s+1)*C+y,w=(s+1)*(C-1)+y;g.push(E,A,w),g.push(A,I,w)}}function S(){for(let C=0;C<=t;C++)for(let y=0;y<=s;y++)c.x=C/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new er(new jp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ra(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Bh(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){const e={};for(let t=0;t<i.length;t++){const n=ra(i[t]);for(const s in n)e[s]=n[s]}return e}function Bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Af(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const Yp={clone:ra,merge:Cn};var $p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qp extends Ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oa extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Li extends oa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Rf extends Yn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Gh extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class e0 extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t0 extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function n0(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Hh(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=i[o+l]}return s}function i0(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class ca{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];e:{t:{let r;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break t}r=t.length;break n}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break t}r=n,n=0;break n}break e}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class s0 extends ca{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$s,endingEnd:$s}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Zs:a=e,o=2*t-n;break;case so:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zs:r=e,l=2*n-t;break;case so:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),M=g*g,x=M*g,m=-f*x+2*f*M-f*g,S=(1+f)*x+(-1.5-2*f)*M+(-.5+f)*g+1,C=(-1-p)*x+(1.5+p)*M+.5*g,y=p*x-p*M;for(let E=0;E!==o;++E)a[E]=m*r[h+E]+S*r[c+E]+C*r[l+E]+y*r[d+E];return a}}class Cf extends ca{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*h;return a}}class a0 extends ca{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class r0 extends ca{interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){const g=(n-t)/(s-t),M=1-g;for(let x=0;x!==o;++x)a[x]=r[c+x]*M+r[l+x]*g;return a}const f=o*2,p=e-1;for(let g=0;g!==o;++g){const M=r[c+g],x=r[l+g],m=p*f+g*2,S=d[m],C=d[m+1],y=e*f+g*2,E=h[y],A=h[y+1],I=c0(n,t,S,E,s);a[g]=Pf(I,M,C,A,x)}return a}}function Pf(i,e,t,n,s){const a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function o0(i,e,t,n,s){const a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function c0(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){const o=Pf(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=o0(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class hi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zr(e.settings)&&(n.settings={inTangents:os(e.settings.inTangents,Array),outTangents:os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new a0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new r0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zr(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){et("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Uu(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){const M=t[d+g];if(M!==t[f+g]||M!==t[p+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const d=o*n,f=r*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Vh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=qa;class la extends hi{constructor(e,t,n){super(e,t,n)}}la.prototype.ValueTypeName="bool";la.prototype.ValueBufferType=Array;la.prototype.DefaultInterpolation=Wa;la.prototype.InterpolantFactoryMethodLinear=void 0;la.prototype.InterpolantFactoryMethodSmooth=void 0;class Lf extends hi{constructor(e,t,n,s){super(e,t,n,s)}}Lf.prototype.ValueTypeName="color";class Ya extends hi{constructor(e,t,n,s){super(e,t,n,s)}}Ya.prototype.ValueTypeName="number";class l0 extends ca{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(a,0,r,c-o,r,c,l);return a}}class $a extends hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new l0(this.times,this.values,this.getValueSize(),e)}}$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;class ha extends hi{constructor(e,t,n){super(e,t,n)}}ha.prototype.ValueTypeName="string";ha.prototype.ValueBufferType=Array;ha.prototype.DefaultInterpolation=Wa;ha.prototype.InterpolantFactoryMethodLinear=void 0;ha.prototype.InterpolantFactoryMethodSmooth=void 0;class lo extends hi{constructor(e,t,n,s){super(e,t,n,s)}}lo.prototype.ValueTypeName="vector";class rl{constructor(e="",t=-1,n=[],s=Rl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(d0(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(hi.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=n0(l);l=Hh(l,1,h),c=Hh(c,1,h),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new Ya(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(a);if(h&&h.length>1){const d=h[1];let f=s[d];f||(s[d]=f=[]),f.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function h0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ya;case"vector":case"vector2":case"vector3":case"vector4":return lo;case"color":return Lf;case"quaternion":return $a;case"bool":case"boolean":return la;case"string":return ha}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function d0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=h0(i.type);if(i.times===void 0){const n=[],s=[];i0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Zr(i.settings)&&(t.settings={inTangents:os(i.settings.inTangents,Float32Array),outTangents:os(i.settings.outTangents,Float32Array)}),t}const qi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class f0{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const u0=new f0;class da{constructor(e){this.manager=e!==void 0?e:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}da.DEFAULT_MATERIAL_NAME="__DEFAULT";const zi={};class p0 extends Error{constructor(e,t){super(e),this.response=t}}class Df extends da{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=qi.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:s});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=zi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0;let M=0;const x=new ReadableStream({start(m){S();function S(){d.read().then(({done:C,value:y})=>{if(C)m.close();else{M+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:p});for(let A=0,I=h.length;A<I;A++){const w=h[A];w.onProgress&&w.onProgress(E)}m.enqueue(y),S()}},C=>{m.error(C)})}}});return new Response(x)}else throw new p0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{qi.add(`file:${e}`,c);const h=zi[e];delete zi[e];for(let d=0,f=h.length;d<f;d++){const p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let d=0,f=h.length;d<f;d++){const p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ws=new WeakMap;class m0 extends da{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=qi.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let d=Ws.get(r);d===void 0&&(d=[],Ws.set(r,d)),d.push({onLoad:t,onError:s})}return r}const o=ja("img");function l(){h(),t&&t(this);const d=Ws.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}Ws.delete(this),a.manager.itemEnd(e)}function c(d){h(),s&&s(d),qi.remove(`image:${e}`);const f=Ws.get(this)||[];for(let p=0;p<f.length;p++){const g=f[p];g.onError&&g.onError(d)}Ws.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class g0 extends da{constructor(e){super(e)}load(e,t,n,s){const a=new pn,r=new m0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class mo extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class b0 extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ec=new st,qh=new B,Xh=new B;class Wl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Ka||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ir=new B,Nr=new un,pi=new B;class If extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ir,Nr,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Nr,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ir,Nr,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Nr,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const is=new B,Kh=new ke,jh=new ke;class Pn extends If{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class x0 extends Wl{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=aa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class _0 extends mo{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new x0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class v0 extends Wl{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}}class M0 extends mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new v0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class go extends If{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class S0 extends Wl{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nf extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new S0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Oa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const tc=new WeakMap;class y0 extends da{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=qi.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{tc.has(r)===!0?(s&&s(tc.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),tc.set(l,c),qi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const qs=-90,Xs=1;class w0 extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(qs,Xs,e,t);s.layers=this.layers,this.add(s);const a=new Pn(qs,Xs,e,t);a.layers=this.layers,this.add(a);const r=new Pn(qs,Xs,e,t);r.layers=this.layers,this.add(r);const o=new Pn(qs,Xs,e,t);o.layers=this.layers,this.add(o);const l=new Pn(qs,Xs,e,t);l.layers=this.layers,this.add(l);const c=new Pn(qs,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class T0 extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class E0{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,a,r;switch(t){case"quaternion":s=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,a=e*s+s;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==s;++o)n[a+o]=n[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(n,a,0,o,s)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-a,t)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let a=n,r=s;a!==r;++a)t[a]=t[s+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,a){if(s>=.5)for(let r=0;r!==a;++r)e[t+r]=e[n+r]}_slerp(e,t,n,s){un.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,a){const r=this._workIndex*a;un.multiplyQuaternionsFlat(e,r,e,t,e,n),un.slerpFlat(e,t,e,t,e,r,s)}_lerp(e,t,n,s,a){const r=1-s;for(let o=0;o!==a;++o){const l=t+o;e[l]=e[l]*r+e[n+o]*s}}_lerpAdditive(e,t,n,s,a){for(let r=0;r!==a;++r){const o=t+r;e[o]=e[o]+e[n+r]*s}}}const ql="\\[\\]\\.:\\/",A0=new RegExp("["+ql+"]","g"),Xl="[^"+ql+"]",R0="[^"+ql.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",Xl),P0=/(WCOD+)?/.source.replace("WCOD",R0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),I0=new RegExp("^"+C0+P0+L0+D0+"$"),N0=["material","materials","bones","map"];class F0{constructor(e,t,n){const s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Nt{constructor(e,t,n){this.path=t,this.parsedPath=n||Nt.parseTrackName(t),this.node=Nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Nt.Composite(e,t,n):new Nt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(e){const t=I0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);N0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Nt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Nt.Composite=F0;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class U0{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const a=t.tracks,r=a.length,o=new Array(r),l={endingStart:$s,endingEnd:$s};for(let c=0;c!==r;++c){const h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=nl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,a=e._clip.duration,r=a/s,o=s/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,a=s.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const l=(e-a)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case wu:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulateAdditive(o);break;case Rl:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,a=this._loopCount;const r=n===yu;if(e===0)return a===-1?s:r&&(a&1)===1?t-s:s;if(n===ff){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,a+=Math.abs(o);const l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=a,this.time=s;if(r&&(a&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Zs,s.endingEnd=Zs):(e?s.endingStart=this.zeroSlopeAtStart?Zs:$s:s.endingStart=so,t?s.endingEnd=this.zeroSlopeAtEnd?Zs:$s:s.endingEnd=so)}_scheduleFading(e,t,n){const s=this._mixer,a=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,l=r.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=n,this}}const k0=new Float32Array(1);class O0 extends us{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,a=s.length,r=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==a;++d){const f=s[d],p=f.name;let g=h[p];if(g!==void 0)++g.referenceCount,r[d]=g;else{if(g=r[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}const M=t&&t._propertyBindings[d].binding.parsedPath;g=new E0(Nt.create(n,p,M),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),r[d]=g}o[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,a=this._actionsByClip[s];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const a=t[n];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,a=this._actionsByClip;let r=a[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=r;else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const a=e._clip.uuid,r=this._actionsByClip,o=r[a],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete d[f],l.length===0&&delete r[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const a=t[n];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,a=this._bindings;let r=s[t];r===void 0&&(r={},s[t]=r),r[n]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,a=n.path,r=this._bindingsByRootAndName,o=r[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[a],Object.keys(o).length===0&&delete r[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Cf(new Float32Array(2),new Float32Array(2),1,k0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,a=t[s];e.__cacheIndex=s,t[s]=e,a.__cacheIndex=n,t[n]=a}clipAction(e,t,n){const s=t||this._root,a=s.uuid;let r=typeof e=="string"?rl.findByName(s,e):e;const o=r!==null?r.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Rl),l!==void 0){const d=l.actionByRoot[a];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new U0(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(e,t){const n=t||this._root,s=n.uuid,a=typeof e=="string"?rl.findByName(n,e):e,r=a?a.uuid:e,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,a=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,a,r);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,a=s[n];if(a!==void 0){const r=a.knownActions;for(let o=0,l=r.length;o!==l;++o){const c=r[o];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const o=n[r].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,a=s[t];if(a!==void 0)for(const r in a){const o=a[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Jh=new st;class z0{constructor(e,t,n=0,s=1/0){this.ray=new Za(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(e,t=!0,n=[]){return ol(e,this,n,t),n.sort(Yh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)ol(e[s],this,n,t);return n.sort(Yh),n}}function Yh(i,e){return i.distance-e.distance}function ol(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)ol(a[r],e,t,!0)}}const Ql=class Ql{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};Ql.prototype.isMatrix2=!0;let $h=Ql;function Zh(i,e,t,n){const s=B0(n);switch(t){case hf:return i*e;case wl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case Es:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case df:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case jr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(e,8)/4;case Ec:case Rc:return Math.max(i,8)*Math.max(e,8)/2;case Pc:case Lc:case Ic:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:case no:case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yc:case $c:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qc:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B0(i){switch(i){case On:case rf:return{byteLength:1,components:1};case Ha:case of:case Ei:return{byteLength:2,components:1};case Sl:case yl:return{byteLength:2,components:4};case Ti:case Ml:case Jn:return{byteLength:4,components:1};case cf:case lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ff(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function G0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],M=d[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const M=d[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Gm=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`uniform float scale;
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 diffuse;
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
}`,sb=`#define LAMBERT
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
}`,ab=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,rb=`#define MATCAP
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
}`,ob=`#define MATCAP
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
}`,cb=`#define NORMAL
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
}`,lb=`#define NORMAL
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
}`,hb=`#define PHONG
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
}`,db=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,fb=`#define STANDARD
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
}`,ub=`#define STANDARD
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
}`,pb=`#define TOON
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
}`,mb=`#define TOON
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
}`,gb=`uniform float size;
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
}`,bb=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,_b=`uniform vec3 color;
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
}`,vb=`uniform float rotation;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:H0,alphahash_pars_fragment:V0,alphamap_fragment:W0,alphamap_pars_fragment:q0,alphatest_fragment:X0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:J0,batching_pars_vertex:Y0,batching_vertex:$0,begin_vertex:Z0,beginnormal_vertex:Q0,bsdfs:em,iridescence_fragment:tm,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:am,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:cm,color_pars_vertex:lm,color_vertex:hm,common:dm,cube_uv_reflection_fragment:fm,defaultnormal_vertex:um,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:bm,colorspace_fragment:xm,colorspace_pars_fragment:_m,envmap_fragment:vm,envmap_common_pars_fragment:Mm,envmap_pars_fragment:Sm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Nm,envmap_vertex:wm,fog_vertex:Tm,fog_pars_vertex:Em,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Im,lights_toon_fragment:Fm,lights_toon_pars_fragment:Um,lights_phong_fragment:km,lights_phong_pars_fragment:Om,lights_physical_fragment:zm,lights_physical_pars_fragment:Bm,lights_fragment_begin:Gm,lights_fragment_maps:Hm,lights_fragment_end:Vm,lightprobes_pars_fragment:Wm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Jm,map_pars_fragment:Ym,map_particle_fragment:$m,map_particle_pars_fragment:Zm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:ag,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:hg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:bg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:vg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ig,tonemapping_fragment:Ng,tonemapping_pars_fragment:Fg,transmission_fragment:Ug,transmission_pars_fragment:kg,uv_pars_fragment:Og,uv_pars_vertex:zg,uv_vertex:Bg,worldpos_vertex:Gg,background_vert:Hg,background_frag:Vg,backgroundCube_vert:Wg,backgroundCube_frag:qg,cube_vert:Xg,cube_frag:Kg,depth_vert:jg,depth_frag:Jg,distance_vert:Yg,distance_frag:$g,equirect_vert:Zg,equirect_frag:Qg,linedashed_vert:eb,linedashed_frag:tb,meshbasic_vert:nb,meshbasic_frag:ib,meshlambert_vert:sb,meshlambert_frag:ab,meshmatcap_vert:rb,meshmatcap_frag:ob,meshnormal_vert:cb,meshnormal_frag:lb,meshphong_vert:hb,meshphong_frag:db,meshphysical_vert:fb,meshphysical_frag:ub,meshtoon_vert:pb,meshtoon_frag:mb,points_vert:gb,points_frag:bb,shadow_vert:xb,shadow_frag:_b,sprite_vert:vb,sprite_frag:Mb},Le={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},_i={basic:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Cn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Cn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Be(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Cn([Le.points,Le.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Cn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Cn([Le.common,Le.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Cn([Le.sprite,Le.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Cn([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Cn([Le.lights,Le.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};_i.physical={uniforms:Cn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Fr={r:0,b:0,g:0},Sb=new st,Uf=new at;Uf.set(-1,0,0,0,1,0,0,0,1);function yb(i,e,t,n,s,a){const r=new Be(0);let o=s===!0?0:1,l,c,h=null,d=0,f=null;function p(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){const y=S.backgroundBlurriness>0;C=e.get(C,y)}return C}function g(S){let C=!1;const y=p(S);y===null?x(r,o):y&&y.isColor&&(x(y,1),C=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,C){const y=p(C);y&&(y.isCubeTexture||y.mapping===uo)?(c===void 0&&(c=new gt(new hs(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:ra(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=St.getTransfer(y.colorSpace)!==kt,(h!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new gt(new Nn(2,2),new Ri({name:"BackgroundMaterial",uniforms:ra(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=St.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,C){S.getRGB(Fr,Af(i)),t.buffers.color.setClear(Fr.r,Fr.g,Fr.b,C,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,C=1){r.set(S),o=C,x(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,x(r,o)},render:g,addToRenderList:M,dispose:m}}function wb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(W,X,Y,R,N){let F=!1;const z=d(W,R,Y,X);a!==z&&(a=z,c(a.object)),F=p(W,R,Y,N),F&&g(W,R,Y,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,y(W,X,Y,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function d(W,X,Y,R){const N=R.wireframe===!0;let F=n[X.id];F===void 0&&(F={},n[X.id]=F);const z=W.isInstancedMesh===!0?W.id:0;let L=F[z];L===void 0&&(L={},F[z]=L);let G=L[Y.id];G===void 0&&(G={},L[Y.id]=G);let U=G[N];return U===void 0&&(U=f(l()),G[N]=U),U}function f(W){const X=[],Y=[],R=[];for(let N=0;N<t;N++)X[N]=0,Y[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Y,attributeDivisors:R,object:W,attributes:{},index:null}}function p(W,X,Y,R){const N=a.attributes,F=X.attributes;let z=0;const L=Y.getAttributes();for(const G in L)if(L[G].location>=0){const ee=N[G];let me=F[G];if(me===void 0&&(G==="instanceMatrix"&&W.instanceMatrix&&(me=W.instanceMatrix),G==="instanceColor"&&W.instanceColor&&(me=W.instanceColor)),ee===void 0||ee.attribute!==me||me&&ee.data!==me.data)return!0;z++}return a.attributesNum!==z||a.index!==R}function g(W,X,Y,R){const N={},F=X.attributes;let z=0;const L=Y.getAttributes();for(const G in L)if(L[G].location>=0){let ee=F[G];ee===void 0&&(G==="instanceMatrix"&&W.instanceMatrix&&(ee=W.instanceMatrix),G==="instanceColor"&&W.instanceColor&&(ee=W.instanceColor));const me={};me.attribute=ee,ee&&ee.data&&(me.data=ee.data),N[G]=me,z++}a.attributes=N,a.attributesNum=z,a.index=R}function M(){const W=a.newAttributes;for(let X=0,Y=W.length;X<Y;X++)W[X]=0}function x(W){m(W,0)}function m(W,X){const Y=a.newAttributes,R=a.enabledAttributes,N=a.attributeDivisors;Y[W]=1,R[W]===0&&(i.enableVertexAttribArray(W),R[W]=1),N[W]!==X&&(i.vertexAttribDivisor(W,X),N[W]=X)}function S(){const W=a.newAttributes,X=a.enabledAttributes;for(let Y=0,R=X.length;Y<R;Y++)X[Y]!==W[Y]&&(i.disableVertexAttribArray(Y),X[Y]=0)}function C(W,X,Y,R,N,F,z){z===!0?i.vertexAttribIPointer(W,X,Y,N,F):i.vertexAttribPointer(W,X,Y,R,N,F)}function y(W,X,Y,R){M();const N=R.attributes,F=Y.getAttributes(),z=X.defaultAttributeValues;for(const L in F){const G=F[L];if(G.location>=0){let U=N[L];if(U===void 0&&(L==="instanceMatrix"&&W.instanceMatrix&&(U=W.instanceMatrix),L==="instanceColor"&&W.instanceColor&&(U=W.instanceColor)),U!==void 0){const ee=U.normalized,me=U.itemSize,Pe=e.get(U);if(Pe===void 0)continue;const lt=Pe.buffer,rt=Pe.type,nt=Pe.bytesPerElement,ae=rt===i.INT||rt===i.UNSIGNED_INT||U.gpuType===Ml;if(U.isInterleavedBufferAttribute){const de=U.data,Fe=de.stride,Je=U.offset;if(de.isInstancedInterleavedBuffer){for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie,de.meshPerAttribute);W.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)x(G.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ie=0;Ie<G.locationSize;Ie++)C(G.location+Ie,me/G.locationSize,rt,ee,Fe*nt,(Je+me/G.locationSize*Ie)*nt,ae)}else{if(U.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)m(G.location+de,U.meshPerAttribute);W.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let de=0;de<G.locationSize;de++)x(G.location+de);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let de=0;de<G.locationSize;de++)C(G.location+de,me/G.locationSize,rt,ee,me*nt,me/G.locationSize*de*nt,ae)}}else if(z!==void 0){const ee=z[L];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(G.location,ee);break;case 3:i.vertexAttrib3fv(G.location,ee);break;case 4:i.vertexAttrib4fv(G.location,ee);break;default:i.vertexAttrib1fv(G.location,ee)}}}}S()}function E(){D();for(const W in n){const X=n[W];for(const Y in X){const R=X[Y];for(const N in R){const F=R[N];for(const z in F)h(F[z].object),delete F[z];delete R[N]}}delete n[W]}}function A(W){if(n[W.id]===void 0)return;const X=n[W.id];for(const Y in X){const R=X[Y];for(const N in R){const F=R[N];for(const z in F)h(F[z].object),delete F[z];delete R[N]}}delete n[W.id]}function I(W){for(const X in n){const Y=n[X];for(const R in Y){const N=Y[R];if(N[W.id]===void 0)continue;const F=N[W.id];for(const z in F)h(F[z].object),delete F[z];delete N[W.id]}}}function w(W){for(const X in n){const Y=n[X],R=W.isInstancedMesh===!0?W.id:0,N=Y[R];if(N!==void 0){for(const F in N){const z=N[F];for(const L in z)h(z[L].object),delete z[L];delete N[F]}delete Y[R],Object.keys(Y).length===0&&delete n[X]}}}function D(){O(),r=!0,a!==s&&(a=s,c(a.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:x,disableUnusedAttributes:S}}function Tb(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Eb(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(I){return!(I!==zn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const w=I===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==On&&I!==Jn&&!w&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:y,maxSamples:E,samples:A}}function Ab(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new rs,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||a&&!x)a?h(null):c();else{const S=a?0:n,C=S*4;let y=m.clippingState||null;l.value=y,y=h(g,f,C,p);for(let E=0;E!==C;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){const M=d!==null?d.length:0;let x=null;if(M!==0){if(x=l.value,g!==!0||x===null){const m=p+M*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let C=0,y=p;C!==M;++C,y+=4)r.copy(d[C]).applyMatrix4(S,o),r.normal.toArray(x,y),x[y+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}const Qs=4,Rb=6,Cb=20,Pb=256,ya=new go,Qh=new Be;let nc=null,ic=0,sc=0,ac=!1;const Lb=new B,_s=new B;class ed{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=Lb}=a;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=ac,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Ei,format:zn,colorSpace:Gn,depthBuffer:!1},s=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Db(a)),this._blurMaterial=Nb(a,e,t),this._ggxMaterial=Ib(a,e,t)}return s}_compileMaterial(e){const t=new gt(new $t,e);this._renderer.compile(t,ya)}_sceneToCubeUV(e,t,n,s,a){const l=new Pn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Qh),d.toneMapping=wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new gt(new hs,new vn({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,x=M.material;let m=!1;const S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,m=!0):(x.color.copy(Qh),m=!0);for(let C=0;C<6;C++){const y=C%3;y===0?(l.up.set(0,c[C],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[C],a.y,a.z)):y===1?(l.up.set(0,0,c[C]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[C],a.z)):(l.up.set(0,c[C],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[C]));const E=this._cubeSize;Ks(s,y*E,C>2?E:0,E,E),d.setRenderTarget(s),m&&d.render(M,l),d.render(e,l)}d.toneMapping=p,d.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ts||e.mapping===ia;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Ks(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,ya)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),f=c*1.25,p=d*f,{_lodMax:g}=this,M=this._sizeLods[n],x=3*M*(n>g-Qs?n-g+Qs:0),m=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,Ks(a,x,m,3*M,2*M),s.setRenderTarget(a),s.render(o,ya),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,Ks(e,x,m,3*M,2*M),s.setRenderTarget(e),s.render(o,ya)}_blur(e,t,n,s){const a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,n,r),this._blurPass(a,e,n,n,r)}_blurPass(e,t,n,s,a){const r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const h=this._sizeLods[s],d=3*h*(s>this._lodMax-Qs?s-this._lodMax+Qs:0),f=4*(this._cubeSize-h);Ks(t,d,f,3*h,2*h),r.setRenderTarget(t),r.render(l,ya)}}function Db(i){const e=[],t=[];let n=i;const s=i-Qs+1+Rb;for(let a=0;a<s;a++){const r=Math.pow(2,n);e.push(r);const o=1/(r-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,f=6,p=3,g=new Float32Array(p*f*d),M=new Float32Array(p*f*d);for(let m=0;m<d;m++){const S=m%3*2/3-1,C=m>2?0:-1,y=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];g.set(y,p*f*m);for(let E=0;E<f;E++){const A=h[E*2]*2-1,I=h[E*2+1]*2-1;m===0?_s.set(1,I,A):m===1?_s.set(-A,1,-I):m===2?_s.set(-A,I,1):m===3?_s.set(-1,I,-A):m===4?_s.set(-A,-1,I):_s.set(A,I,-1),_s.toArray(M,(m*f+E)*p)}}const x=new $t;x.setAttribute("position",new mn(g,p)),x.setAttribute("outputDirection",new mn(M,p)),t.push(new gt(x,null)),n>Qs&&n--}return{lodMeshes:t,sizeLods:e}}function td(i,e,t){const n=new ci(i,e,t);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ib(i,e,t){return new Ri({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Pb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Nb(i,e,t){return new Ri({name:"SphericalGaussianBlur",defines:{SAMPLES:Cb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function nd(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function id(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function bo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class kf extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),a=new Ri({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Ki});a.uniforms.tEquirect.value=t;const r=new gt(s,a),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=ln),new w0(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}function Fb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?r(f):a(f)}function a(f){if(f&&f.isTexture){const p=f.mapping;if(p===wo||p===To)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const M=new kf(g.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture){const p=f.mapping,g=p===wo||p===To,M=p===Ts||p===ia;if(g||M){let x=t.get(f);const m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ed(i)),x=g?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{const S=f.image;return g&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new ed(i)),x=g?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,p){return p===wo?f.mapping=Ts:p===To&&(f.mapping=ia),f}function l(f){let p=0;const g=6;for(let M=0;M<g;M++)f[M]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(f){const p=f.target;p.removeEventListener("dispose",h);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ub(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ea("WebGLRenderer: "+n+" extension not supported."),s}}}function kb(i,e,t,n){const s={},a=new WeakMap;function r(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const p=a.get(f);p&&(e.remove(p),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){const f=[],p=d.index,g=d.attributes.position;let M=0;if(g===void 0)return;if(p!==null){const S=p.array;M=p.version;for(let C=0,y=S.length;C<y;C+=3){const E=S[C+0],A=S[C+1],I=S[C+2];f.push(E,A,A,I,I,E)}}else{const S=g.array;M=g.version;for(let C=0,y=S.length/3-1;C<y;C+=3){const E=C+0,A=C+1,I=C+2;f.push(E,A,A,I,I,E)}}const x=new(g.count>=65535?_f:xf)(f,1);x.version=M;const m=a.get(d);m&&e.remove(m),a.set(d,x)}function h(d){const f=a.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Ob(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,a,d*r),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,a,d*r,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,d,0,p);let M=0;for(let x=0;x<p;x++)M+=f[x];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:et("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bb(i,e,t){const n=new WeakMap,s=new zt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let O=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",O)};var p=O;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),M===!0&&(y=2),x===!0&&(y=3);let E=o.attributes.position.count*y,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const I=new Float32Array(E*A*4*d),w=new gf(I,E,A,d);w.type=Jn,w.needsUpdate=!0;const D=y*4;for(let W=0;W<d;W++){const X=m[W],Y=S[W],R=C[W],N=E*A*4*W;for(let F=0;F<X.count;F++){const z=F*D;g===!0&&(s.fromBufferAttribute(X,F),I[N+z+0]=s.x,I[N+z+1]=s.y,I[N+z+2]=s.z,I[N+z+3]=0),M===!0&&(s.fromBufferAttribute(Y,F),I[N+z+4]=s.x,I[N+z+5]=s.y,I[N+z+6]=s.z,I[N+z+7]=0),x===!0&&(s.fromBufferAttribute(R,F),I[N+z+8]=s.x,I[N+z+9]=s.y,I[N+z+10]=s.z,I[N+z+11]=R.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new ke(E,A)},n.set(o,f),o.addEventListener("dispose",O)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function Gb(i,e,t,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,d=c.geometry,f=e.get(c,d);if(a.get(f)!==h&&(e.update(f),a.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return f}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const Hb={[$d]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[Qd]:"CINEON_TONE_MAPPING",[ef]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function Vb(i,e,t,n,s,a){const r=new ci(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new $t;c.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new _t([0,2,0,0,2,0],2));const h=new Qp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gt(c,h),f=new go(-1,1,1,-1,0,1);let p=null,g=null,M=!1,x,m=null,S=[],C=!1;this.setSize=function(y,E){r.setSize(y,E),o!==null&&o.setSize(y,E),l!==null&&l.setSize(y,E);for(let A=0;A<S.length;A++){const I=S[A];I.setSize&&I.setSize(y,E)}},this.setEffects=function(y){S=y,C=S.length>0&&S[0].isRenderPass===!0;const E=r.width,A=r.height;S.length>0&&o===null&&(o=new ci(E,A,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new ci(E,A,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<S.length;I++){const w=S[I];w.setSize&&w.setSize(E,A)}},this.begin=function(y,E){if(M||y.toneMapping===wi&&S.length===0)return!1;if(m=E,E!==null){const A=E.width,I=E.height;(r.width!==A||r.height!==I)&&this.setSize(A,I)}return C===!1&&y.setRenderTarget(r),x=y.toneMapping,y.toneMapping=wi,!0},this.hasRenderPass=function(){return C},this.end=function(y,E){y.toneMapping=x,M=!0;let A=r,I=o;for(let w=0;w<S.length;w++){const D=S[w];D.enabled!==!1&&(D.render(y,I,A,E),D.needsSwap!==!1&&(A=I,I=I===o?l:o))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,h.defines={},St.getTransfer(p)===kt&&(h.defines.SRGB_TRANSFER="");const w=Hb[g];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,y.setRenderTarget(m),y.render(d,f),m=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Of=new pn,cl=new Ja(1,1),zf=new gf,Bf=new op,Gf=new wf,sd=[],ad=[],rd=new Float32Array(16),od=new Float32Array(9),cd=new Float32Array(4);function fa(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=sd[s];if(a===void 0&&(a=new Float32Array(s),sd[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xo(i,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function Xb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function Kb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function jb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(gn(t,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),bn(t,n)}}function Jb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(gn(t,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),bn(t,n)}}function Yb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(gn(t,n))return;rd.set(n),i.uniformMatrix4fv(this.addr,!1,rd),bn(t,n)}}function $b(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function Qb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function tx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function ax(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(cl.compareFunction=t.isReversedDepthBuffer()?Pl:Cl,a=cl):a=Of,t.setTexture2D(e||a,s)}function rx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function ox(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gf,s)}function cx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function lx(i){switch(i){case 5126:return Wb;case 35664:return qb;case 35665:return Xb;case 35666:return Kb;case 35674:return jb;case 35675:return Jb;case 35676:return Yb;case 5124:case 35670:return $b;case 35667:case 35671:return Zb;case 35668:case 35672:return Qb;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return cx}}function hx(i,e){i.uniform1fv(this.addr,e)}function dx(i,e){const t=fa(e,this.size,2);i.uniform2fv(this.addr,t)}function fx(i,e){const t=fa(e,this.size,3);i.uniform3fv(this.addr,t)}function ux(i,e){const t=fa(e,this.size,4);i.uniform4fv(this.addr,t)}function px(i,e){const t=fa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mx(i,e){const t=fa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gx(i,e){const t=fa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bx(i,e){i.uniform1iv(this.addr,e)}function xx(i,e){i.uniform2iv(this.addr,e)}function _x(i,e){i.uniform3iv(this.addr,e)}function vx(i,e){i.uniform4iv(this.addr,e)}function Mx(i,e){i.uniform1uiv(this.addr,e)}function Sx(i,e){i.uniform2uiv(this.addr,e)}function yx(i,e){i.uniform3uiv(this.addr,e)}function wx(i,e){i.uniform4uiv(this.addr,e)}function Tx(i,e,t){const n=this.cache,s=e.length,a=xo(t,s);gn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=cl:r=Of;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Ex(i,e,t){const n=this.cache,s=e.length,a=xo(t,s);gn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Bf,a[r])}function Ax(i,e,t){const n=this.cache,s=e.length,a=xo(t,s);gn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Gf,a[r])}function Rx(i,e,t){const n=this.cache,s=e.length,a=xo(t,s);gn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||zf,a[r])}function Cx(i){switch(i){case 5126:return hx;case 35664:return dx;case 35665:return fx;case 35666:return ux;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return bx;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return vx;case 5125:return Mx;case 36294:return Sx;case 36295:return yx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}class Px{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}}class Lx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cx(t.type)}}class Dx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function ld(i,e){i.seq.push(e),i.map[e.id]=e}function Ix(i,e,t){const n=i.name,s=n.length;for(rc.lastIndex=0;;){const a=rc.exec(n),r=rc.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){ld(t,c===void 0?new Px(o,i,e):new Lx(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Dx(o),ld(t,d)),t=d}}}class Qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Ix(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function hd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Nx=37297;let Fx=0;function Ux(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const dd=new at;function kx(i){St._getMatrix(dd,St.workingColorSpace,i);const e=`mat3( ${dd.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case ao:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Ux(i.getShaderSource(e),o)}else return a}function Ox(i,e){const t=kx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const zx={[$d]:"Linear",[Zd]:"Reinhard",[Qd]:"Cineon",[ef]:"ACESFilmic",[nf]:"AgX",[vl]:"Neutral",[tf]:"Custom"};function Bx(i,e){const t=zx[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ur=new B;function Gx(){St.getLuminanceCoefficients(Ur);const i=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Vx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Da(i){return i!==""}function ud(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(qx,Kx)}const Xx=new Map;function Kx(i,e){let t=dt[e];if(t===void 0){const n=Xx.get(e);if(n!==void 0)t=dt[n],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ll(t)}const jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(jx,Jx)}function Jx(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Yx={[Xr]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function $x(i){return Yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zx={[Ts]:"ENVMAP_TYPE_CUBE",[ia]:"ENVMAP_TYPE_CUBE",[uo]:"ENVMAP_TYPE_CUBE_UV"};function Qx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Zx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const e_={[ia]:"ENVMAP_MODE_REFRACTION"};function t_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const n_={[_l]:"ENVMAP_BLENDING_MULTIPLY",[vu]:"ENVMAP_BLENDING_MIX",[Mu]:"ENVMAP_BLENDING_ADD"};function i_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n_[i.combine]||"ENVMAP_BLENDING_NONE"}function s_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function a_(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=$x(t),c=Qx(t),h=t_(t),d=i_(t),f=s_(t),p=Hx(t),g=Vx(a),M=s.createProgram();let x,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(x=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?dt.tonemapping_pars_fragment:"",t.toneMapping!==wi?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),r=ll(r),r=ud(r,t),r=pd(r,t),o=ll(o),o=ud(o,t),o=pd(o,t),r=md(r),o=md(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=S+x+r,y=S+m+o,E=hd(s,s.VERTEX_SHADER,C),A=hd(s,s.FRAGMENT_SHADER,y);s.attachShader(M,E),s.attachShader(M,A),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(W){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(M)||"",Y=s.getShaderInfoLog(E)||"",R=s.getShaderInfoLog(A)||"",N=X.trim(),F=Y.trim(),z=R.trim();let L=!0,G=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,E,A);else{const U=fd(s,E,"vertex"),ee=fd(s,A,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+N+`
`+U+`
`+ee)}else N!==""?je("WebGLProgram: Program Info Log:",N):(F===""||z==="")&&(G=!1);G&&(W.diagnostics={runnable:L,programLog:N,vertexShader:{log:F,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(E),s.deleteShader(A),w=new Qr(s,M),D=Wx(s,M)}let w;this.getUniforms=function(){return w===void 0&&I(this),w};let D;this.getAttributes=function(){return D===void 0&&I(this),D};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(M,Nx)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fx++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=A,this}let r_=0;class o_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new c_(e),t.set(e,n)),n}}class c_{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}}function l_(i){return i===Es||i===no||i===io}function h_(i,e,t,n,s,a){const r=new Il,o=new o_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer;let f=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function M(w,D,O,W,X,Y){const R=W.fog,N=X.geometry,F=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,z=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,L=e.get(w.envMap||F,z),G=L&&L.mapping===uo?L.image.height:null,U=p[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&je("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ee=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,me=ee!==void 0?ee.length:0;let Pe=0;N.morphAttributes.position!==void 0&&(Pe=1),N.morphAttributes.normal!==void 0&&(Pe=2),N.morphAttributes.color!==void 0&&(Pe=3);let lt,rt,nt,ae;if(U){const vt=_i[U];lt=vt.vertexShader,rt=vt.fragmentShader}else{lt=w.vertexShader,rt=w.fragmentShader;const vt=o.getVertexShaderStage(w),Et=o.getFragmentShaderStage(w);o.update(w,vt,Et),nt=vt.id,ae=Et.id}const de=i.getRenderTarget(),Fe=i.state.buffers.depth.getReversed(),Je=X.isInstancedMesh===!0,Ie=X.isBatchedMesh===!0,Qe=!!w.map,Bt=!!w.matcap,Ye=!!L,ut=!!w.aoMap,Ft=!!w.lightMap,it=!!w.bumpMap&&w.wireframe===!1,wt=!!w.normalMap,Ct=!!w.displacementMap,Gt=!!w.emissiveMap,bt=!!w.metalnessMap,Yt=!!w.roughnessMap,j=w.anisotropy>0,rn=w.clearcoat>0,Tt=w.dispersion>0,k=w.retroreflectivity>0,T=w.iridescence>0,Z=w.sheen>0,te=w.transmission>0,re=j&&!!w.anisotropyMap,be=rn&&!!w.clearcoatMap,Se=rn&&!!w.clearcoatNormalMap,oe=rn&&!!w.clearcoatRoughnessMap,he=T&&!!w.iridescenceMap,xe=T&&!!w.iridescenceThicknessMap,qe=Z&&!!w.sheenColorMap,Ee=Z&&!!w.sheenRoughnessMap,_e=!!w.specularMap,Ge=!!w.specularColorMap,Ke=!!w.specularIntensityMap,Ze=te&&!!w.transmissionMap,J=te&&!!w.thicknessMap,we=!!w.gradientMap,le=!!w.alphaMap,Me=w.alphaTest>0,De=!!w.alphaHash,fe=!!w.extensions;let Xe=wi;w.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const He={shaderID:U,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:rt,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:ae,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ie,batchingColor:Ie&&X._colorsTexture!==null,instancing:Je,instancingColor:Je&&X.instanceColor!==null,instancingMorph:Je&&X.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Qe,matcap:Bt,envMap:Ye,envMapMode:Ye&&L.mapping,envMapCubeUVHeight:G,aoMap:ut,lightMap:Ft,bumpMap:it,normalMap:wt,displacementMap:Ct,emissiveMap:Gt,normalMapObjectSpace:wt&&w.normalMapType===Au,normalMapTangentSpace:wt&&w.normalMapType===Xa,packedNormalMap:wt&&w.normalMapType===Xa&&l_(w.normalMap.format),metalnessMap:bt,roughnessMap:Yt,anisotropy:j,anisotropyMap:re,clearcoat:rn,clearcoatMap:be,clearcoatNormalMap:Se,clearcoatRoughnessMap:oe,dispersion:Tt,retroreflection:k,iridescence:T,iridescenceMap:he,iridescenceThicknessMap:xe,sheen:Z,sheenColorMap:qe,sheenRoughnessMap:Ee,specularMap:_e,specularColorMap:Ge,specularIntensityMap:Ke,transmission:te,transmissionMap:Ze,thicknessMap:J,gradientMap:we,opaque:w.transparent===!1&&w.blending===Ia&&w.alphaToCoverage===!1,alphaMap:le,alphaTest:Me,alphaHash:De,combine:w.combine,mapUv:Qe&&g(w.map.channel),aoMapUv:ut&&g(w.aoMap.channel),lightMapUv:Ft&&g(w.lightMap.channel),bumpMapUv:it&&g(w.bumpMap.channel),normalMapUv:wt&&g(w.normalMap.channel),displacementMapUv:Ct&&g(w.displacementMap.channel),emissiveMapUv:Gt&&g(w.emissiveMap.channel),metalnessMapUv:bt&&g(w.metalnessMap.channel),roughnessMapUv:Yt&&g(w.roughnessMap.channel),anisotropyMapUv:re&&g(w.anisotropyMap.channel),clearcoatMapUv:be&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(w.sheenRoughnessMap.channel),specularMapUv:_e&&g(w.specularMap.channel),specularColorMapUv:Ge&&g(w.specularColorMap.channel),specularIntensityMapUv:Ke&&g(w.specularIntensityMap.channel),transmissionMapUv:Ze&&g(w.transmissionMap.channel),thicknessMapUv:J&&g(w.thicknessMap.channel),alphaMapUv:le&&g(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(wt||j),vertexNormals:!!N.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!N.attributes.uv&&(Qe||le),fog:!!R,useFog:w.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||N.attributes.normal===void 0&&wt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Fe,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Pe,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Qe&&w.map.isVideoTexture===!0&&St.getTransfer(w.map.colorSpace)===kt,decodeVideoTextureEmissive:Gt&&w.emissiveMap.isVideoTexture===!0&&St.getTransfer(w.emissiveMap.colorSpace)===kt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vi,flipSided:w.side===En,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:fe&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&w.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function x(w){const D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(const O in w.defines)D.push(O),D.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(m(D,w),S(D,w),D.push(i.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function m(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numSunLights),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numSunLightShadows),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function S(w,D){r.disableAll(),D.instancing&&r.enable(0),D.instancingColor&&r.enable(1),D.instancingMorph&&r.enable(2),D.matcap&&r.enable(3),D.envMap&&r.enable(4),D.normalMapObjectSpace&&r.enable(5),D.normalMapTangentSpace&&r.enable(6),D.clearcoat&&r.enable(7),D.iridescence&&r.enable(8),D.alphaTest&&r.enable(9),D.vertexColors&&r.enable(10),D.vertexAlphas&&r.enable(11),D.vertexUv1s&&r.enable(12),D.vertexUv2s&&r.enable(13),D.vertexUv3s&&r.enable(14),D.vertexTangents&&r.enable(15),D.anisotropy&&r.enable(16),D.alphaHash&&r.enable(17),D.batching&&r.enable(18),D.dispersion&&r.enable(19),D.retroreflection&&r.enable(24),D.batchingColor&&r.enable(20),D.gradientMap&&r.enable(21),D.packedNormalMap&&r.enable(22),D.vertexNormals&&r.enable(23),w.push(r.mask),r.disableAll(),D.fog&&r.enable(0),D.useFog&&r.enable(1),D.flatShading&&r.enable(2),D.logarithmicDepthBuffer&&r.enable(3),D.reversedDepthBuffer&&r.enable(4),D.skinning&&r.enable(5),D.morphTargets&&r.enable(6),D.morphNormals&&r.enable(7),D.morphColors&&r.enable(8),D.premultipliedAlpha&&r.enable(9),D.shadowMapEnabled&&r.enable(10),D.doubleSided&&r.enable(11),D.flipSided&&r.enable(12),D.useDepthPacking&&r.enable(13),D.dithering&&r.enable(14),D.transmission&&r.enable(15),D.sheen&&r.enable(16),D.opaque&&r.enable(17),D.pointsUvs&&r.enable(18),D.decodeVideoTexture&&r.enable(19),D.decodeVideoTextureEmissive&&r.enable(20),D.alphaToCoverage&&r.enable(21),D.numLightProbeGrids>0&&r.enable(22),D.hasPositionAttribute&&r.enable(23),w.push(r.mask)}function C(w){const D=p[w.type];let O;if(D){const W=_i[D];O=Yp.clone(W.uniforms)}else O=w.uniforms;return O}function y(w,D){let O=h.get(D);return O!==void 0?++O.usedTimes:(O=new a_(i,D,w,s),c.push(O),h.set(D,O)),O}function E(w){if(--w.usedTimes===0){const D=c.indexOf(w);c[D]=c[c.length-1],c.pop(),h.delete(w.cacheKey),w.destroy()}}function A(w){o.remove(w)}function I(){o.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:C,acquireProgram:y,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:I}}function d_(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xd(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,M,x,m){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:g,materialVariant:r(f),groupOrder:M,renderOrder:f.renderOrder,z:x,group:m},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=g,S.materialVariant=r(f),S.groupOrder=M,S.renderOrder=f.renderOrder,S.z=x,S.group=m),e++,S}function l(f,p,g,M,x,m,S){S.reversedDepth===!0&&(x=-x);const C=o(f,p,g,M,x,m);g.transmission>0?n.push(C):g.transparent===!0?s.push(C):t.push(C)}function c(f,p,g,M,x,m){const S=o(f,p,g,M,x,m);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(f,p){t.length>1&&t.sort(f||f_),n.length>1&&n.sort(p||bd),s.length>1&&s.sort(p||bd)}function d(){for(let f=e,p=i.length;f<p;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function u_(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new xd,i.set(n,[r])):s>=a.length?(r=new xd,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function p_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Be};break;case"SpotLight":t={position:new B,direction:new B,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function m_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let g_=0;function b_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x_(i){const e=new p_,t=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,a=new st,r=new st;function o(c){let h=0,d=0,f=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let p=0,g=0,M=0,x=0,m=0,S=0,C=0,y=0,E=0,A=0,I=0,w=0,D=0,O=0;c.sort(b_);for(let X=0,Y=c.length;X<Y;X++){const R=c[X],N=R.color,F=R.intensity,z=R.distance;let L=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Es?L=R.shadow.map.texture:L=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*F,d+=N.g*F,f+=N.b*F;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],F);O++}else if(R.isSunLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const U=R.shadow,ee=t.get(R);ee.shadowIntensity=U.intensity,ee.shadowBias=U.bias,ee.shadowNormalBias=U.normalBias,ee.shadowRadius=U.radius,ee.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=L;const me=U.getViewportCount();for(let Pe=0;Pe<me;Pe++)n.sunShadowMatrix[M+Pe]=U.getMatrix(Pe),n.sunShadowCascade[M+Pe]=U._cascadeData[Pe];M+=me,g++}n.sun[p]=G,p++}else if(R.isDirectionalLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const U=R.shadow,ee=t.get(R);ee.shadowIntensity=U.intensity,ee.shadowBias=U.bias,ee.shadowNormalBias=U.normalBias,ee.shadowRadius=U.radius,ee.shadowMapSize=U.mapSize,n.directionalShadow[x]=ee,n.directionalShadowMap[x]=L,n.directionalShadowMatrix[x]=R.shadow.matrix,E++}n.directional[x]=G,x++}else if(R.isSpotLight){const G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(N).multiplyScalar(F),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[S]=G;const U=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,U.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[S]=U.matrix,R.castShadow){const ee=t.get(R);ee.shadowIntensity=U.intensity,ee.shadowBias=U.bias,ee.shadowNormalBias=U.normalBias,ee.shadowRadius=U.radius,ee.shadowMapSize=U.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=L,I++}S++}else if(R.isRectAreaLight){const G=e.get(R);G.color.copy(N).multiplyScalar(F),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[C]=G,C++}else if(R.isPointLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const U=R.shadow,ee=t.get(R);ee.shadowIntensity=U.intensity,ee.shadowBias=U.bias,ee.shadowNormalBias=U.normalBias,ee.shadowRadius=U.radius,ee.shadowMapSize=U.mapSize,ee.shadowCameraNear=U.camera.near,ee.shadowCameraFar=U.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=R.shadow.matrix,A++}n.point[m]=G,m++}else if(R.isHemisphereLight){const G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(F),G.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[y]=G,y++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const W=n.hash;(W.sunLength!==p||W.directionalLength!==x||W.pointLength!==m||W.spotLength!==S||W.rectAreaLength!==C||W.hemiLength!==y||W.numSunShadows!==g||W.numDirectionalShadows!==E||W.numPointShadows!==A||W.numSpotShadows!==I||W.numSpotMaps!==w||W.numLightProbes!==O)&&(n.sun.length=p,n.directional.length=x,n.spot.length=S,n.rectArea.length=C,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=O,W.sunLength=p,W.directionalLength=x,W.pointLength=m,W.spotLength=S,W.rectAreaLength=C,W.hemiLength=y,W.numSunShadows=g,W.numDirectionalShadows=E,W.numPointShadows=A,W.numSpotShadows=I,W.numSpotMaps=w,W.numLightProbes=O,n.version=g_++)}function l(c,h){let d=0,f=0,p=0,g=0,M=0,x=0;const m=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){const y=c[S];if(y.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),d++}else if(y.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(y.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){const E=n.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const E=n.hemi[x];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function _d(i){const e=new x_(i),t=[],n=[],s=[];function a(f){d.camera=f,t.length=0,n.length=0,s.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function l(f){s.push(f)}function c(){e.setup(t)}function h(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function __(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new _d(i),e.set(s,[o])):a>=r.length?(o=new _d(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`,S_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],y_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],vd=new st,wa=new B,oc=new B;function w_(i,e,t){let n=new kl;const s=new ke,a=new ke,r=new zt,o=new e0,l=new t0,c={},h=t.maxTextureSize,d={[ls]:En,[En]:ls,[vi]:vi},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:v_,fragmentShader:M_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new gt(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let m=this.type;this.render=function(A,I,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===jd&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);const D=i.getRenderTarget(),O=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ki),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Y=m!==this.type;Y&&I.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=A.length;R<N;R++){const F=A[R],z=F.shadow;if(z===void 0){je("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const L=z.getFrameExtents();s.multiply(L),a.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/L.x),s.x=a.x*L.x,z.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/L.y),s.y=a.y*L.y,z.mapSize.y=a.y));const G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||Y===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Pa){if(F.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ci(s.x,s.y,{format:Es,type:Ei,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Ja(s.x,s.y,Jn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Ji,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=sn,z.map.depthTexture.magFilter=sn}else F.isPointLight?(z.map=new kf(s.x),z.map.depthTexture=new Dp(s.x,Ti)):(z.map=new ci(s.x,s.y),z.map.depthTexture=new Ja(s.x,s.y,Ti)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Ji,this.type===Xr?(z.map.depthTexture.compareFunction=G?Pl:Cl,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=sn,z.map.depthTexture.magFilter=sn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const U=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,w);for(let ee=0;ee<U;ee++){const me=z.getCamera(ee);if(F.isPointLight){const Pe=z.camera,lt=z.matrix,rt=F.distance||Pe.far;rt!==Pe.far&&(Pe.far=rt,Pe.updateProjectionMatrix()),wa.setFromMatrixPosition(F.matrixWorld),Pe.position.copy(wa),oc.copy(Pe.position),oc.add(S_[ee]),Pe.up.copy(y_[ee]),Pe.lookAt(oc),Pe.updateMatrixWorld(),lt.makeTranslation(-wa.x,-wa.y,-wa.z),vd.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(vd,Pe.coordinateSystem,Pe.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(z.map),i.clear());const Pe=z.getViewport(ee);r.set(a.x*Pe.x,a.y*Pe.y,a.x*Pe.z,a.y*Pe.w),X.viewport(r)}n=z.getFrustum(ee),y(I,w,me,F,this.type)}z.isPointLightShadow!==!0&&this.type===Pa&&S(z,w),z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(D,O,W)};function S(A,I){const w=e.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new ci(s.x,s.y,{format:Es,type:Ei}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,w,f,M,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,w,p,M,null)}function C(A,I,w,D){let O=null;const W=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)O=W;else if(O=w.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const X=O.uuid,Y=I.uuid;let R=c[X];R===void 0&&(R={},c[X]=R);let N=R[Y];N===void 0&&(N=O.clone(),R[Y]=N,I.addEventListener("dispose",E)),O=N}if(O.visible=I.visible,O.wireframe=I.wireframe,D===Pa?O.side=I.shadowSide!==null?I.shadowSide:I.side:O.side=I.shadowSide!==null?I.shadowSide:d[I.side],O.alphaMap=I.alphaMap,O.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,O.map=I.map,O.clipShadows=I.clipShadows,O.clippingPlanes=I.clippingPlanes,O.clipIntersection=I.clipIntersection,O.displacementMap=I.displacementMap,O.displacementScale=I.displacementScale,O.displacementBias=I.displacementBias,O.wireframeLinewidth=I.wireframeLinewidth,O.linewidth=I.linewidth,w.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const X=i.properties.get(O);X.light=w}return O}function y(A,I,w,D,O){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===Pa)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const Y=e.update(A),R=A.material;if(Array.isArray(R)){const N=Y.groups;for(let F=0,z=N.length;F<z;F++){const L=N[F],G=R[L.materialIndex];if(G&&G.visible){const U=C(A,G,D,O);A.onBeforeShadow(i,A,I,w,Y,U,L),i.renderBufferDirect(w,null,Y,U,A,L),A.onAfterShadow(i,A,I,w,Y,U,L)}}}else if(R.visible){const N=C(A,R,D,O);A.onBeforeShadow(i,A,I,w,Y,N,null),i.renderBufferDirect(w,null,Y,N,A,null),A.onAfterShadow(i,A,I,w,Y,N,null)}}const X=A.children;for(let Y=0,R=X.length;Y<R;Y++)y(X[Y],I,w,D,O)}function E(A){A.target.removeEventListener("dispose",E);for(const w in c){const D=c[w],O=A.target.uuid;O in D&&(D[O].dispose(),delete D[O])}}}function T_(i,e){function t(){let J=!1;const we=new zt;let le=null;const Me=new zt(0,0,0,0);return{setMask:function(De){le!==De&&!J&&(i.colorMask(De,De,De,De),le=De)},setLocked:function(De){J=De},setClear:function(De,fe,Xe,He,vt){vt===!0&&(De*=He,fe*=He,Xe*=He),we.set(De,fe,Xe,He),Me.equals(we)===!1&&(i.clearColor(De,fe,Xe,He),Me.copy(we))},reset:function(){J=!1,le=null,Me.set(-1,0,0,0)}}}function n(){let J=!1,we=!1,le=null,Me=null,De=null;return{setReversed:function(fe){if(we!==fe){const Xe=e.get("EXT_clip_control");fe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),we=fe;const He=De;De=null,this.setClear(He)}},getReversed:function(){return we},setTest:function(fe){fe?de(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(fe){le!==fe&&!J&&(i.depthMask(fe),le=fe)},setFunc:function(fe){if(we&&(fe=zu[fe]),Me!==fe){switch(fe){case _c:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Ga:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=fe}},setLocked:function(fe){J=fe},setClear:function(fe){De!==fe&&(De=fe,we&&(fe=1-fe),i.clearDepth(fe))},reset:function(){J=!1,le=null,Me=null,De=null,we=!1}}}function s(){let J=!1,we=null,le=null,Me=null,De=null,fe=null,Xe=null,He=null,vt=null;return{setTest:function(Et){J||(Et?de(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Et){we!==Et&&!J&&(i.stencilMask(Et),we=Et)},setFunc:function(Et,Fn,Hn){(le!==Et||Me!==Fn||De!==Hn)&&(i.stencilFunc(Et,Fn,Hn),le=Et,Me=Fn,De=Hn)},setOp:function(Et,Fn,Hn){(fe!==Et||Xe!==Fn||He!==Hn)&&(i.stencilOp(Et,Fn,Hn),fe=Et,Xe=Fn,He=Hn)},setLocked:function(Et){J=Et},setClear:function(Et){vt!==Et&&(i.clearStencil(Et),vt=Et)},reset:function(){J=!1,we=null,le=null,Me=null,De=null,fe=null,Xe=null,He=null,vt=null}}}const a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f={},p=new WeakMap,g=[],M=null,x=!1,m=null,S=null,C=null,y=null,E=null,A=null,I=null,w=new Be(0,0,0),D=0,O=!1,W=null,X=null,Y=null,R=null,N=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,L=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=L>=1):G.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=L>=2);let U=null,ee={};const me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),lt=new zt().fromArray(me),rt=new zt().fromArray(Pe);function nt(J,we,le,Me){const De=new Uint8Array(4),fe=i.createTexture();i.bindTexture(J,fe),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<le;Xe++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(we+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return fe}const ae={};ae[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(i.DEPTH_TEST),r.setFunc(Ga),it(!1),wt(nh),de(i.CULL_FACE),ut(Ki);function de(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function Fe(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function Je(J,we){return f[J]!==we?(i.bindFramebuffer(J,we),f[J]=we,J===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=we),J===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Ie(J,we){let le=g,Me=!1;if(J){le=p.get(we),le===void 0&&(le=[],p.set(we,le));const De=J.textures;if(le.length!==De.length||le[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Xe=De.length;fe<Xe;fe++)le[fe]=i.COLOR_ATTACHMENT0+fe;le.length=De.length,Me=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Me=!0);Me&&i.drawBuffers(le)}function Qe(J){return M!==J?(i.useProgram(J),M=J,!0):!1}const Bt={[Ys]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};Bt[au]=i.MIN,Bt[ru]=i.MAX;const Ye={[ou]:i.ZERO,[cu]:i.ONE,[lu]:i.SRC_COLOR,[Jd]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[du]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[Yd]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(J,we,le,Me,De,fe,Xe,He,vt,Et){if(J===Ki){x===!0&&(Fe(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),J!==nu){if(J!==m||Et!==O){if((S!==Ys||E!==Ys)&&(i.blendEquation(i.FUNC_ADD),S=Ys,E=Ys),Et)switch(J){case Ia:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",J);break}else switch(J){case Ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",J);break}C=null,y=null,A=null,I=null,w.set(0,0,0),D=0,m=J,O=Et}return}De=De||we,fe=fe||le,Xe=Xe||Me,(we!==S||De!==E)&&(i.blendEquationSeparate(Bt[we],Bt[De]),S=we,E=De),(le!==C||Me!==y||fe!==A||Xe!==I)&&(i.blendFuncSeparate(Ye[le],Ye[Me],Ye[fe],Ye[Xe]),C=le,y=Me,A=fe,I=Xe),(He.equals(w)===!1||vt!==D)&&(i.blendColor(He.r,He.g,He.b,vt),w.copy(He),D=vt),m=J,O=!1}function Ft(J,we){J.side===vi?Fe(i.CULL_FACE):de(i.CULL_FACE);let le=J.side===En;we&&(le=!le),it(le),J.blending===Ia&&J.transparent===!1?ut(Ki):ut(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),a.setMask(J.colorWrite);const Me=J.stencilWrite;o.setTest(Me),Me&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Gt(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(J){W!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),W=J)}function wt(J){J!==eu?(de(i.CULL_FACE),J!==X&&(J===nh?i.cullFace(i.BACK):J===tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),X=J}function Ct(J){J!==Y&&(z&&i.lineWidth(J),Y=J)}function Gt(J,we,le){J?(de(i.POLYGON_OFFSET_FILL),(R!==we||N!==le)&&(R=we,N=le,r.getReversed()&&(we=-we),i.polygonOffset(we,le))):Fe(i.POLYGON_OFFSET_FILL)}function bt(J){J?de(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Yt(J){J===void 0&&(J=i.TEXTURE0+F-1),U!==J&&(i.activeTexture(J),U=J)}function j(J,we,le){le===void 0&&(U===null?le=i.TEXTURE0+F-1:le=U);let Me=ee[le];Me===void 0&&(Me={type:void 0,texture:void 0},ee[le]=Me),(Me.type!==J||Me.texture!==we)&&(U!==le&&(i.activeTexture(le),U=le),i.bindTexture(J,we||ae[J]),Me.type=J,Me.texture=we)}function rn(){const J=ee[U];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(J){et("WebGLState:",J)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(J){et("WebGLState:",J)}}function T(){try{i.texSubImage2D(...arguments)}catch(J){et("WebGLState:",J)}}function Z(){try{i.texSubImage3D(...arguments)}catch(J){et("WebGLState:",J)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(J){et("WebGLState:",J)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(J){et("WebGLState:",J)}}function be(){try{i.texStorage2D(...arguments)}catch(J){et("WebGLState:",J)}}function Se(){try{i.texStorage3D(...arguments)}catch(J){et("WebGLState:",J)}}function oe(){try{i.texImage2D(...arguments)}catch(J){et("WebGLState:",J)}}function he(){try{i.texImage3D(...arguments)}catch(J){et("WebGLState:",J)}}function xe(J){return d[J]!==void 0?d[J]:i.getParameter(J)}function qe(J,we){d[J]!==we&&(i.pixelStorei(J,we),d[J]=we)}function Ee(J){lt.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),lt.copy(J))}function _e(J){rt.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),rt.copy(J))}function Ge(J,we){let le=c.get(we);le===void 0&&(le=new WeakMap,c.set(we,le));let Me=le.get(J);Me===void 0&&(Me=i.getUniformBlockIndex(we,J.name),le.set(J,Me))}function Ke(J,we){const Me=c.get(we).get(J);l.get(we)!==Me&&(i.uniformBlockBinding(we,Me,J.__bindingPointIndex),l.set(we,Me))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},U=null,ee={},f={},p=new WeakMap,g=[],M=null,x=!1,m=null,S=null,C=null,y=null,E=null,A=null,I=null,w=new Be(0,0,0),D=0,O=!1,W=null,X=null,Y=null,R=null,N=null,lt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:Fe,bindFramebuffer:Je,drawBuffers:Ie,useProgram:Qe,setBlending:ut,setMaterial:Ft,setFlipSided:it,setCullFace:wt,setLineWidth:Ct,setPolygonOffset:Gt,setScissorTest:bt,activeTexture:Yt,bindTexture:j,unbindTexture:rn,compressedTexImage2D:Tt,compressedTexImage3D:k,texImage2D:oe,texImage3D:he,pixelStorei:qe,getParameter:xe,updateUBOMapping:Ge,uniformBlockBinding:Ke,texStorage2D:be,texStorage3D:Se,texSubImage2D:T,texSubImage3D:Z,compressedTexSubImage2D:te,compressedTexSubImage3D:re,scissor:Ee,viewport:_e,reset:Ze}}function E_(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,d=new Set;let f;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(k,T){return g?new OffscreenCanvas(k,T):ja("canvas")}function x(k,T,Z){let te=1;const re=Tt(k);if((re.width>Z||re.height>Z)&&(te=Z/Math.max(re.width,re.height)),te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const be=Math.floor(te*re.width),Se=Math.floor(te*re.height);f===void 0&&(f=M(be,Se));const oe=T?M(be,Se):f;return oe.width=be,oe.height=Se,oe.getContext("2d").drawImage(k,0,0,be,Se),je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+be+"x"+Se+")."),oe}else return"data"in k&&je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),k;return k}function m(k){return k.generateMipmaps}function S(k){i.generateMipmap(k)}function C(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(k,T,Z,te,re,be=!1){if(k!==null){if(i[k]!==void 0)return i[k];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Se;te&&(Se=e.get("EXT_texture_norm16"),Se||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8),Z===i.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),Z===i.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8),Z===i.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),Z===i.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),Z===i.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),T===i.RGBA){const he=be?ao:St.getTransfer(re);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=he===kt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),Z===i.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function E(k,T){let Z;return k?T===null||T===Ti||T===Va?Z=i.DEPTH24_STENCIL8:T===Jn?Z=i.DEPTH32F_STENCIL8:T===Ha&&(Z=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===Va?Z=i.DEPTH_COMPONENT24:T===Jn?Z=i.DEPTH_COMPONENT32F:T===Ha&&(Z=i.DEPTH_COMPONENT16),Z}function A(k,T){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==sn&&k.minFilter!==ln?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function I(k){const T=k.target;T.removeEventListener("dispose",I),D(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function w(k){const T=k.target;T.removeEventListener("dispose",w),W(T)}function D(k){const T=n.get(k);if(T.__webglInit===void 0)return;const Z=k.source,te=p.get(Z);if(te){const re=te[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(k),Object.keys(te).length===0&&p.delete(Z)}n.remove(k)}function O(k){const T=n.get(k);i.deleteTexture(T.__webglTexture);const Z=k.source,te=p.get(Z);delete te[T.__cacheKey],r.memory.textures--}function W(k){const T=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let re=0;re<T.__webglFramebuffer[te].length;re++)i.deleteFramebuffer(T.__webglFramebuffer[te][re]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=k.textures;for(let te=0,re=Z.length;te<re;te++){const be=n.get(Z[te]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),r.memory.textures--),n.remove(Z[te])}n.remove(k)}let X=0;function Y(){X=0}function R(){return X}function N(k){X=k}function F(){const k=X;return k>=s.maxTextures&&je("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,k}function z(k){const T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function L(k,T){const Z=n.get(k);if(k.isVideoTexture&&j(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Z.__version!==k.version){const te=k.image;if(te===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(Z,k,T);return}}else k.isExternalTexture&&(Z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function G(k,T){const Z=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Fe(Z,k,T);return}else k.isExternalTexture&&(Z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function U(k,T){const Z=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Fe(Z,k,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function ee(k,T){const Z=n.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&Z.__version!==k.version){Je(Z,k,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}const me={[sa]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},Pe={[sn]:i.NEAREST,[af]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},lt={[Cu]:i.NEVER,[Nu]:i.ALWAYS,[Pu]:i.LESS,[Cl]:i.LEQUAL,[Lu]:i.EQUAL,[Pl]:i.GEQUAL,[Du]:i.GREATER,[Iu]:i.NOTEQUAL};function rt(k,T){if(T.type===Jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ln||T.magFilter===Kr||T.magFilter===La||T.magFilter===Wi||T.minFilter===ln||T.minFilter===Kr||T.minFilter===La||T.minFilter===Wi)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,me[T.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,me[T.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,me[T.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Pe[T.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Pe[T.minFilter]),T.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,lt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==La&&T.minFilter!==Wi||T.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function nt(k,T){let Z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",I));const te=T.source;let re=p.get(te);re===void 0&&(re={},p.set(te,re));const be=z(T);if(be!==k.__cacheKey){re[be]===void 0&&(re[be]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),re[be].usedTimes++;const Se=re[k.__cacheKey];Se!==void 0&&(re[k.__cacheKey].usedTimes--,Se.usedTimes===0&&O(T)),k.__cacheKey=be,k.__webglTexture=re[be].texture}return Z}function ae(k,T,Z){return Math.floor(Math.floor(k/Z)/T)}function de(k,T,Z,te){const be=k.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,te,T.data);else{be.sort((qe,Ee)=>qe.start-Ee.start);let Se=0;for(let qe=1;qe<be.length;qe++){const Ee=be[Se],_e=be[qe],Ge=Ee.start+Ee.count,Ke=ae(_e.start,T.width,4),Ze=ae(Ee.start,T.width,4);_e.start<=Ge+1&&Ke===Ze&&ae(_e.start+_e.count-1,T.width,4)===Ke?Ee.count=Math.max(Ee.count,_e.start+_e.count-Ee.start):(++Se,be[Se]=_e)}be.length=Se+1;const oe=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let qe=0,Ee=be.length;qe<Ee;qe++){const _e=be[qe],Ge=Math.floor(_e.start/4),Ke=Math.ceil(_e.count/4),Ze=Ge%T.width,J=Math.floor(Ge/T.width),we=Ke,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,Ze,J,we,le,Z,te,T.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Fe(k,T,Z){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);const re=nt(k,T),be=T.source;t.bindTexture(te,k.__webglTexture,i.TEXTURE0+Z);const Se=n.get(be);if(be.version!==Se.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const le=St.getPrimaries(St.workingColorSpace),Me=T.colorSpace===cs?null:St.getPrimaries(T.colorSpace),De=T.colorSpace===cs||le===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let he=x(T.image,!1,s.maxTextureSize);he=rn(T,he);const xe=a.convert(T.format,T.colorSpace),qe=a.convert(T.type);let Ee=y(T.internalFormat,xe,qe,T.normalized,T.colorSpace,T.isVideoTexture);rt(te,T);let _e;const Ge=T.mipmaps,Ke=T.isVideoTexture!==!0,Ze=Se.__version===void 0||re===!0,J=be.dataReady,we=A(T,he);if(T.isDepthTexture)Ee=E(T.format===Ss,T.type),Ze&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,Ee,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ee,he.width,he.height,0,xe,qe,null));else if(T.isDataTexture)if(Ge.length>0){Ke&&Ze&&t.texStorage2D(i.TEXTURE_2D,we,Ee,Ge[0].width,Ge[0].height);for(let le=0,Me=Ge.length;le<Me;le++)_e=Ge[le],Ke?J&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,xe,qe,_e.data):t.texImage2D(i.TEXTURE_2D,le,Ee,_e.width,_e.height,0,xe,qe,_e.data);T.generateMipmaps=!1}else Ke?(Ze&&t.texStorage2D(i.TEXTURE_2D,we,Ee,he.width,he.height),J&&de(T,he,xe,qe)):t.texImage2D(i.TEXTURE_2D,0,Ee,he.width,he.height,0,xe,qe,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ke&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ee,Ge[0].width,Ge[0].height,he.depth);for(let le=0,Me=Ge.length;le<Me;le++)if(_e=Ge[le],T.format!==zn)if(xe!==null)if(Ke){if(J)if(T.layerUpdates.size>0){const De=Zh(_e.width,_e.height,T.format,T.type);for(const fe of T.layerUpdates){const Xe=_e.data.subarray(fe*De/_e.data.BYTES_PER_ELEMENT,(fe+1)*De/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,fe,_e.width,_e.height,1,xe,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,he.depth,xe,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ee,_e.width,_e.height,he.depth,0,_e.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,he.depth,xe,qe,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ee,_e.width,_e.height,he.depth,0,xe,qe,_e.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ke&&Ze&&t.texStorage2D(i.TEXTURE_2D,we,Ee,Ge[0].width,Ge[0].height);for(let le=0,Me=Ge.length;le<Me;le++)_e=Ge[le],T.format!==zn?xe!==null?Ke?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,xe,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ee,_e.width,_e.height,0,_e.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?J&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,xe,qe,_e.data):t.texImage2D(i.TEXTURE_2D,le,Ee,_e.width,_e.height,0,xe,qe,_e.data)}else if(T.isDataArrayTexture)if(Ke){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ee,he.width,he.height,he.depth),J)if(T.layerUpdates.size>0){const le=Zh(he.width,he.height,T.format,T.type);for(const Me of T.layerUpdates){const De=he.data.subarray(Me*le/he.data.BYTES_PER_ELEMENT,(Me+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,he.width,he.height,1,xe,qe,De)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,xe,qe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,he.width,he.height,he.depth,0,xe,qe,he.data);else if(T.isData3DTexture)Ke?(Ze&&t.texStorage3D(i.TEXTURE_3D,we,Ee,he.width,he.height,he.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,xe,qe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,he.width,he.height,he.depth,0,xe,qe,he.data);else if(T.isFramebufferTexture){if(Ze)if(Ke)t.texStorage2D(i.TEXTURE_2D,we,Ee,he.width,he.height);else{let le=he.width,Me=he.height;for(let De=0;De<we;De++)t.texImage2D(i.TEXTURE_2D,De,Ee,le,Me,0,xe,qe,null),le>>=1,Me>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),he.parentNode!==le){le.appendChild(he),d.add(T),le.onpaint=Me=>{const De=Me.changedElements;for(const fe of d)De.includes(fe.image)&&(fe.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{const De=i.RGBA,fe=i.RGBA,Xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,fe,Xe,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(Ke&&Ze){const le=Tt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,we,Ee,le.width,le.height)}for(let le=0,Me=Ge.length;le<Me;le++)_e=Ge[le],Ke?J&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe,qe,_e):t.texImage2D(i.TEXTURE_2D,le,Ee,xe,qe,_e);T.generateMipmaps=!1}else if(Ke){if(Ze){const le=Tt(he);t.texStorage2D(i.TEXTURE_2D,we,Ee,le.width,le.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,qe,he)}else t.texImage2D(i.TEXTURE_2D,0,Ee,xe,qe,he);m(T)&&S(te),Se.__version=be.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Je(k,T,Z){if(T.image.length!==6)return;const te=nt(k,T),re=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Z);const be=n.get(re);if(re.version!==be.__version||te===!0){t.activeTexture(i.TEXTURE0+Z);const Se=St.getPrimaries(St.workingColorSpace),oe=T.colorSpace===cs?null:St.getPrimaries(T.colorSpace),he=T.colorSpace===cs||Se===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const xe=T.isCompressedTexture||T.image[0].isCompressedTexture,qe=T.image[0]&&T.image[0].isDataTexture,Ee=[];for(let fe=0;fe<6;fe++)!xe&&!qe?Ee[fe]=x(T.image[fe],!0,s.maxCubemapSize):Ee[fe]=qe?T.image[fe].image:T.image[fe],Ee[fe]=rn(T,Ee[fe]);const _e=Ee[0],Ge=a.convert(T.format,T.colorSpace),Ke=a.convert(T.type),Ze=y(T.internalFormat,Ge,Ke,T.normalized,T.colorSpace),J=T.isVideoTexture!==!0,we=be.__version===void 0||te===!0,le=re.dataReady;let Me=A(T,_e);rt(i.TEXTURE_CUBE_MAP,T);let De;if(xe){J&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ze,_e.width,_e.height);for(let fe=0;fe<6;fe++){De=Ee[fe].mipmaps;for(let Xe=0;Xe<De.length;Xe++){const He=De[Xe];T.format!==zn?Ge!==null?J?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,0,0,He.width,He.height,Ge,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,Ze,He.width,He.height,0,He.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,0,0,He.width,He.height,Ge,Ke,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe,Ze,He.width,He.height,0,Ge,Ke,He.data)}}}else{if(De=T.mipmaps,J&&we){De.length>0&&Me++;const fe=Tt(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ze,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(qe){J?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ee[fe].width,Ee[fe].height,Ge,Ke,Ee[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ze,Ee[fe].width,Ee[fe].height,0,Ge,Ke,Ee[fe].data);for(let Xe=0;Xe<De.length;Xe++){const vt=De[Xe].image[fe].image;J?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,0,0,vt.width,vt.height,Ge,Ke,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,Ze,vt.width,vt.height,0,Ge,Ke,vt.data)}}else{J?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ge,Ke,Ee[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ze,Ge,Ke,Ee[fe]);for(let Xe=0;Xe<De.length;Xe++){const He=De[Xe];J?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,0,0,Ge,Ke,He.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Xe+1,Ze,Ge,Ke,He.image[fe])}}}m(T)&&S(i.TEXTURE_CUBE_MAP),be.__version=re.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Ie(k,T,Z,te,re,be){const Se=a.convert(Z.format,Z.colorSpace),oe=a.convert(Z.type),he=y(Z.internalFormat,Se,oe,Z.normalized,Z.colorSpace),xe=n.get(T),qe=n.get(Z);if(qe.__renderTarget=T,!xe.__hasExternalTextures){const Ee=Math.max(1,T.width>>be),_e=Math.max(1,T.height>>be);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,be,he,Ee,_e,T.depth,0,Se,oe,null):t.texImage2D(re,be,he,Ee,_e,0,Se,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,re,qe.__webglTexture,0,bt(T)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,re,qe.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(k,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,k),T.depthBuffer){const te=T.depthTexture,re=te&&te.isDepthTexture?te.type:null,be=E(T.stencilBuffer,re),Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(T),be,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(T),be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,k)}else{const te=T.textures;for(let re=0;re<te.length;re++){const be=te[re],Se=a.convert(be.format,be.colorSpace),oe=a.convert(be.type),he=y(be.internalFormat,Se,oe,be.normalized,be.colorSpace);Yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(T),he,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(T),he,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,he,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(k,T,Z){const te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(T.depthTexture);if(re.__renderTarget=T,(!re.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),te){if(re.__webglInit===void 0&&(re.__webglInit=!0,T.depthTexture.addEventListener("dispose",I)),re.__webglTexture===void 0){re.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T.depthTexture);const xe=a.convert(T.depthTexture.format),qe=a.convert(T.depthTexture.type);let Ee;T.depthTexture.format===Ji?Ee=i.DEPTH_COMPONENT24:T.depthTexture.format===Ss&&(Ee=i.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ee,T.width,T.height,0,xe,qe,null)}}else L(T.depthTexture,0);const be=re.__webglTexture,Se=bt(T),oe=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,he=T.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ji)Yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,be,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,be,0);else if(T.depthTexture.format===Ss)Yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,be,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(k){const T=n.get(k),Z=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){const te=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",re)};te.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=te}if(k.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let te=0;te<6;te++)Bt(T.__webglFramebuffer[te],k,te);else{const te=k.texture.mipmaps;te&&te.length>0?Bt(T.__webglFramebuffer[0],k,0):Bt(T.__webglFramebuffer,k,0)}else if(Z){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),Qe(T.__webglDepthbuffer[te],k,!1);else{const re=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,be)}}else{const te=k.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qe(T.__webglDepthbuffer,k,!1);else{const re=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,be)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(k,T,Z){const te=n.get(k);T!==void 0&&Ie(te.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ye(k)}function Ft(k){const T=k.texture,Z=n.get(k),te=n.get(T);k.addEventListener("dispose",w);const re=k.textures,be=k.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,r.memory.textures++),be){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let he=0;he<T.mipmaps.length;he++)Z.__webglFramebuffer[oe][he]=i.createFramebuffer()}else Z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Se)for(let oe=0,he=re.length;oe<he;oe++){const xe=n.get(re[oe]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&Yt(k)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<re.length;oe++){const he=re[oe];Z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);const xe=a.convert(he.format,he.colorSpace),qe=a.convert(he.type),Ee=y(he.internalFormat,xe,qe,he.normalized,he.colorSpace,k.isXRRenderTarget===!0),_e=bt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Ee,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(Z.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Ie(Z.__webglFramebuffer[oe][he],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,he);else Ie(Z.__webglFramebuffer[oe],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(T)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let oe=0,he=re.length;oe<he;oe++){const xe=re[oe],qe=n.get(xe);let Ee=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Ee=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,qe.__webglTexture),rt(Ee,xe),Ie(Z.__webglFramebuffer,k,xe,i.COLOR_ATTACHMENT0+oe,Ee,0),m(xe)&&S(Ee)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(oe=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,te.__webglTexture),rt(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Ie(Z.__webglFramebuffer[he],k,T,i.COLOR_ATTACHMENT0,oe,he);else Ie(Z.__webglFramebuffer,k,T,i.COLOR_ATTACHMENT0,oe,0);m(T)&&S(oe),t.unbindTexture()}k.depthBuffer&&Ye(k)}function it(k){const T=k.textures;for(let Z=0,te=T.length;Z<te;Z++){const re=T[Z];if(m(re)){const be=C(k),Se=n.get(re).__webglTexture;t.bindTexture(be,Se),S(be),t.unbindTexture()}}}const wt=[],Ct=[];function Gt(k){if(k.samples>0){if(Yt(k)===!1){const T=k.textures,Z=k.width,te=k.height;let re=i.COLOR_BUFFER_BIT;const be=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(k),oe=T.length>1;if(oe)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const he=k.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);const qe=n.get(T[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,Z,te,0,0,Z,te,re,i.NEAREST),l===!0&&(wt.length=0,Ct.length=0,wt.push(i.COLOR_ATTACHMENT0+xe),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&(wt.push(be),Ct.push(be),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);const qe=n.get(T[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const T=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function bt(k){return Math.min(s.maxSamples,k.samples)}function Yt(k){const T=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function j(k){const T=r.render.frame;h.get(k)!==T&&(h.set(k,T),k.update())}function rn(k,T){const Z=k.colorSpace,te=k.format,re=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Z!==Gn&&Z!==cs&&(St.getTransfer(Z)===kt?(te!==zn||re!==On)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",Z)),T}function Tt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=Y,this.getTextureUnits=R,this.setTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=G,this.setTexture3D=U,this.setTextureCube=ee,this.rebindTextures=ut,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Yt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function A_(i,e){function t(n,s=cs){let a;const r=St.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rf)return i.BYTE;if(n===of)return i.SHORT;if(n===Ha)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===df)return i.RGB;if(n===zn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===jr||n===Jr||n===Yr||n===$r)if(r===kt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===jr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===jr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Ac||n===Rc||n===Cc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Lc||n===Dc||n===Ic||n===Nc||n===no||n===Fc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Pc||n===Lc)return r===kt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Dc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return a.COMPRESSED_R11_EAC;if(n===Nc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===no)return a.COMPRESSED_RG11_EAC;if(n===Fc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===kc||n===Oc||n===zc||n===Bc||n===Gc||n===Hc||n===Vc||n===Wc||n===qc||n===Xc||n===Kc||n===jc||n===Jc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Uc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return r===kt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===$c||n===Zc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Yc)return r===kt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===el||n===io||n===tl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Qc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===el)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Va?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`;class P_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Tf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ri({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L_ extends us{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",x=new P_,m={},S=t.getContextAttributes();let C=null,y=null;const E=[],A=[],I=new ke;let w=null,D=null;const O=new Pn;O.viewport=new zt;const W=new Pn;W.viewport=new zt;const X=[O,W],Y=new T0;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let de=E[ae];return de===void 0&&(de=new Io,E[ae]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ae){let de=E[ae];return de===void 0&&(de=new Io,E[ae]=de),de.getGripSpace()},this.getHand=function(ae){let de=E[ae];return de===void 0&&(de=new Io,E[ae]=de),de.getHandSpace()};function F(ae){const de=A.indexOf(ae.inputSource);if(de===-1)return;const Fe=E[de];Fe!==void 0&&(Fe.update(ae.inputSource,ae.frame,c||r),Fe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",L);for(let ae=0;ae<E.length;ae++){const de=A[ae];de!==null&&(A[ae]=null,E[ae].disconnect(de))}R=null,N=null,x.reset();for(const ae in m)delete m[ae];if(e.setRenderTarget(C),p=null,f=null,d=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),D!==null){const ae=D.camera;ae.fov=D.fov,ae.zoom=D.zoom,ae.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){a=ae,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",L),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Je=null,Ie=null;S.depth&&(Ie=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=S.stencil?Ss:Ji,Je=S.stencil?Va:Ti);const Qe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ci(f.textureWidth,f.textureHeight,{format:zn,type:On,depthTexture:new Ja(f.textureWidth,f.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ci(p.framebufferWidth,p.framebufferHeight,{format:zn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(ae){for(let de=0;de<ae.removed.length;de++){const Fe=ae.removed[de],Je=A.indexOf(Fe);Je>=0&&(A[Je]=null,E[Je].disconnect(Fe))}for(let de=0;de<ae.added.length;de++){const Fe=ae.added[de];let Je=A.indexOf(Fe);if(Je===-1){for(let Qe=0;Qe<E.length;Qe++)if(Qe>=A.length){A.push(Fe),Je=Qe;break}else if(A[Qe]===null){A[Qe]=Fe,Je=Qe;break}if(Je===-1)break}const Ie=E[Je];Ie&&Ie.connect(Fe)}}const G=new B,U=new B;function ee(ae,de,Fe){G.setFromMatrixPosition(de.matrixWorld),U.setFromMatrixPosition(Fe.matrixWorld);const Je=G.distanceTo(U),Ie=de.projectionMatrix.elements,Qe=Fe.projectionMatrix.elements,Bt=Ie[14]/(Ie[10]-1),Ye=Ie[14]/(Ie[10]+1),ut=(Ie[9]+1)/Ie[5],Ft=(Ie[9]-1)/Ie[5],it=(Ie[8]-1)/Ie[0],wt=(Qe[8]+1)/Qe[0],Ct=Bt*it,Gt=Bt*wt,bt=Je/(-it+wt),Yt=bt*-it;if(de.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(Yt),ae.translateZ(bt),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Ie[10]===-1)ae.projectionMatrix.copy(de.projectionMatrix),ae.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const j=Bt+bt,rn=Ye+bt,Tt=Ct-Yt,k=Gt+(Je-Yt),T=ut*Ye/rn*j,Z=Ft*Ye/rn*j;ae.projectionMatrix.makePerspective(Tt,k,T,Z,j,rn),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function me(ae,de){de===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(de.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let de=ae.near,Fe=ae.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(Fe=x.depthFar)),Y.near=W.near=O.near=de,Y.far=W.far=O.far=Fe,(R!==Y.near||N!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),R=Y.near,N=Y.far),Y.layers.mask=ae.layers.mask|6,O.layers.mask=Y.layers.mask&-5,W.layers.mask=Y.layers.mask&-3;const Je=ae.parent,Ie=Y.cameras;me(Y,Je);for(let Qe=0;Qe<Ie.length;Qe++)me(Ie[Qe],Je);Ie.length===2?ee(Y,O,W):Y.projectionMatrix.copy(O.projectionMatrix),D===null&&ae.isPerspectiveCamera&&(D={camera:ae,fov:ae.fov,zoom:ae.zoom}),Pe(ae,Y,Je)};function Pe(ae,de,Fe){Fe===null?ae.matrix.copy(de.matrixWorld):(ae.matrix.copy(Fe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(de.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(de.projectionMatrix),ae.projectionMatrixInverse.copy(de.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=aa*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ae){l=ae,f!==null&&(f.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Y)},this.getCameraTexture=function(ae){return m[ae]};let lt=null;function rt(ae,de){if(h=de.getViewerPose(c||r),g=de,h!==null){const Fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Je=!1;Fe.length!==Y.cameras.length&&(Y.cameras.length=0,Je=!0);for(let Ye=0;Ye<Fe.length;Ye++){const ut=Fe[Ye];let Ft=null;if(p!==null)Ft=p.getViewport(ut);else{const wt=d.getViewSubImage(f,ut);Ft=wt.viewport,Ye===0&&(e.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(y))}let it=X[Ye];it===void 0&&(it=new Pn,it.layers.enable(Ye),it.viewport=new zt,X[Ye]=it),it.matrix.fromArray(ut.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ut.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Ye===0&&(Y.matrix.copy(it.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Je===!0&&Y.cameras.push(it)}const Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const Ye=d.getDepthInformation(Fe[0]);Ye&&Ye.isValid&&Ye.texture&&x.init(Ye,s.renderState)}if(Ie&&Ie.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Ye=0;Ye<Fe.length;Ye++){const ut=Fe[Ye].camera;if(ut){let Ft=m[ut];Ft||(Ft=new Tf,m[ut]=Ft);const it=d.getCameraImage(ut);Ft.sourceTexture=it}}}}for(let Fe=0;Fe<E.length;Fe++){const Je=A[Fe],Ie=E[Fe];Je!==null&&Ie!==void 0&&Ie.update(Je,de,c||r)}lt&&lt(ae,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}const nt=new Ff;nt.setAnimationLoop(rt),this.setAnimationLoop=function(ae){lt=ae},this.dispose=function(){}}}const D_=new st,Hf=new at;Hf.set(-1,0,0,0,1,0,0,0,1);function I_(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Af(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,C,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(x,m):m.isMeshLambertMaterial?(a(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(x,m),d(x,m)):m.isMeshPhongMaterial?(a(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,y)):m.isMeshMatcapMaterial?(a(x,m),g(x,m)):m.isMeshDepthMaterial?a(x,m):m.isMeshDistanceMaterial?(a(x,m),M(x,m)):m.isMeshNormalMaterial?a(x,m):m.isLineBasicMaterial?(r(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,S,C):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===En&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===En&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const S=e.get(m),C=S.envMap,y=S.envMapRotation;C&&(x.envMap.value=C,x.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hf),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function r(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,S,C){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=C*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function M(x,m){const S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){const A=E.program;n.uniformBlockBinding(y,A)}function c(y,E){let A=s[y.id];A===void 0&&(x(y),A=h(y),s[y.id]=A,y.addEventListener("dispose",S));const I=E.program;n.updateUBOMapping(y,I);const w=e.render.frame;a[y.id]!==w&&(f(y),a[y.id]=w)}function h(y){const E=d();y.__bindingPointIndex=E;const A=i.createBuffer(),I=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,I,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,A),A}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const E=s[y.id],A=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,D=A.length;w<D;w++){const O=A[w];if(Array.isArray(O))for(let W=0,X=O.length;W<X;W++)p(O[W],w,W,I);else p(O,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,E,A,I){if(M(y,E,A,I)===!0){const w=y.__offset,D=y.value;if(Array.isArray(D)){let O=0;for(let W=0;W<D.length;W++){const X=D[W],Y=m(X);g(X,y.__data,O),typeof X!="number"&&typeof X!="boolean"&&!X.isMatrix3&&!ArrayBuffer.isView(X)&&(O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(D,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function g(y,E,A){typeof y=="number"||typeof y=="boolean"?E[0]=y:y.isMatrix3?(E[0]=y.elements[0],E[1]=y.elements[1],E[2]=y.elements[2],E[3]=0,E[4]=y.elements[3],E[5]=y.elements[4],E[6]=y.elements[5],E[7]=0,E[8]=y.elements[6],E[9]=y.elements[7],E[10]=y.elements[8],E[11]=0):ArrayBuffer.isView(y)?E.set(new y.constructor(y.buffer,y.byteOffset,E.length)):y.toArray(E,A)}function M(y,E,A,I){const w=y.value,D=E+"_"+A;if(I[D]===void 0)return typeof w=="number"||typeof w=="boolean"?I[D]=w:ArrayBuffer.isView(w)?I[D]=w.slice():I[D]=w.clone(),!0;{const O=I[D];if(typeof w=="number"||typeof w=="boolean"){if(O!==w)return I[D]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(O.equals(w)===!1)return O.copy(w),!0}}return!1}function x(y){const E=y.uniforms;let A=0;const I=16;for(let D=0,O=E.length;D<O;D++){const W=Array.isArray(E[D])?E[D]:[E[D]];for(let X=0,Y=W.length;X<Y;X++){const R=W[X],N=Array.isArray(R.value)?R.value:[R.value];for(let F=0,z=N.length;F<z;F++){const L=N[F],G=m(L),U=A%I,ee=U%G.boundary,me=U+ee;A+=ee,me!==0&&I-me<G.storage&&(A+=I-me),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=A,A+=G.storage}}}const w=A%I;return w>0&&(A+=I-w),y.__size=A,y.__cache={},this}function m(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),E}function S(y){const E=y.target;E.removeEventListener("dispose",S);const A=r.indexOf(E.__bindingPointIndex);r.splice(A,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function C(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:l,update:c,dispose:C}}const F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function U_(){return mi===null&&(mi=new po(F_,16,16,Es,Ei),mi.name="DFG_LUT",mi.minFilter=ln,mi.magFilter=ln,mi.wrapS=Si,mi.wrapT=Si,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class k_{constructor(e={}){const{canvas:t=ku(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=On}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const M=p,x=new Set([Al,El,Tl]),m=new Set([On,Ti,Ha,Va,Sl,yl]),S=new Uint32Array(4),C=new Int32Array(4),y=new B;let E=null,A=null;const I=[],w=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let W=!1,X=null,Y=null,R=null,N=null;this._outputColorSpace=dn;let F=0,z=0,L=null,G=-1,U=null;const ee=new zt,me=new zt;let Pe=null;const lt=new Be(0);let rt=0,nt=t.width,ae=t.height,de=1,Fe=null,Je=null;const Ie=new zt(0,0,nt,ae),Qe=new zt(0,0,nt,ae);let Bt=!1;const Ye=new kl;let ut=!1,Ft=!1;const it=new st,wt=new B,Ct=new zt,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Yt(){return L===null?de:1}let j=n;function rn(P,K){return t.getContext(P,K)}let Tt,k,T,Z,te,re,be,Se,oe,he,xe,qe,Ee,_e,Ge,Ke,Ze,J,we,le,Me,De,fe;try{const P={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xl}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",Fn,!1),j===null){const K="webgl2";if(j=rn(K,P),j===null)throw rn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(P){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Fn,!1),et("WebGLRenderer: "+P.message),P}function Xe(){Tt=new Ub(j),Tt.init(),Me=new A_(j,Tt),k=new Eb(j,Tt,e,Me),T=new T_(j,Tt),k.reversedDepthBuffer&&f&&T.buffers.depth.setReversed(!0),Y=j.createFramebuffer(),R=j.createFramebuffer(),N=j.createFramebuffer(),Z=new zb(j),te=new d_,re=new E_(j,Tt,T,te,k,Me,Z),be=new Fb(O),Se=new G0(j),De=new wb(j,Se),oe=new kb(j,Se,Z,De),he=new Gb(j,oe,Se,De,Z),J=new Bb(j,k,re),Ge=new Ab(te),xe=new h_(O,be,Tt,k,De,Ge),qe=new I_(O,te),Ee=new u_,_e=new __(Tt),Ze=new yb(O,be,T,he,g,l),Ke=new w_(O,he,k),fe=new N_(j,Z,k,T),we=new Tb(j,Tt,Z),le=new Ob(j,Tt,Z),Z.programs=xe.programs,O.capabilities=k,O.extensions=Tt,O.properties=te,O.renderLists=Ee,O.shadowMap=Ke,O.state=T,O.info=Z}M!==On&&(D=new Vb(M,t.width,t.height,o,s,a));const He=new L_(O,j);this.xr=He,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const P=Tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(P){P!==void 0&&(de=P,this.setSize(nt,ae,!1))},this.getSize=function(P){return P.set(nt,ae)},this.setSize=function(P,K,se=!0){if(He.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=P,ae=K,t.width=Math.floor(P*de),t.height=Math.floor(K*de),se===!0&&(t.style.width=P+"px",t.style.height=K+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(nt*de,ae*de).floor()},this.setDrawingBufferSize=function(P,K,se){nt=P,ae=K,de=se,t.width=Math.floor(P*se),t.height=Math.floor(K*se),this.setViewport(0,0,P,K)},this.setEffects=function(P){if(M===On){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let K=0;K<P.length;K++)if(P[K].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ee)},this.getViewport=function(P){return P.copy(Ie)},this.setViewport=function(P,K,se,Q){P.isVector4?Ie.set(P.x,P.y,P.z,P.w):Ie.set(P,K,se,Q),T.viewport(ee.copy(Ie).multiplyScalar(de).round())},this.getScissor=function(P){return P.copy(Qe)},this.setScissor=function(P,K,se,Q){P.isVector4?Qe.set(P.x,P.y,P.z,P.w):Qe.set(P,K,se,Q),T.scissor(me.copy(Qe).multiplyScalar(de).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(P){T.setScissorTest(Bt=P)},this.setOpaqueSort=function(P){Fe=P},this.setTransparentSort=function(P){Je=P},this.getClearColor=function(P){return P.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,se=!0){let Q=0;if(P){let $=!1;if(L!==null){const Te=L.texture.format;$=x.has(Te)}if($){const Te=L.texture.type,Ue=m.has(Te),Re=Ze.getClearColor(),Oe=Ze.getClearAlpha(),We=Re.r,ct=Re.g,pt=Re.b;Ue?(S[0]=We,S[1]=ct,S[2]=pt,S[3]=Oe,j.clearBufferuiv(j.COLOR,0,S)):(C[0]=We,C[1]=ct,C[2]=pt,C[3]=Oe,j.clearBufferiv(j.COLOR,0,C))}else Q|=j.COLOR_BUFFER_BIT}K&&(Q|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&j.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),X=P},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Fn,!1),Ze.dispose(),Ee.dispose(),_e.dispose(),te.dispose(),be.dispose(),he.dispose(),De.dispose(),fe.dispose(),xe.dispose(),He.dispose(),He.removeEventListener("sessionstart",Ls),He.removeEventListener("sessionend",sr),Zn.stop()};function vt(P){P.preventDefault(),ro("WebGLRenderer: Context Lost."),W=!0}function Et(){ro("WebGLRenderer: Context Restored."),W=!1;const P=Z.autoReset,K=Ke.enabled,se=Ke.autoUpdate,Q=Ke.needsUpdate,$=Ke.type;Xe(),Z.autoReset=P,Ke.enabled=K,Ke.autoUpdate=se,Ke.needsUpdate=Q,Ke.type=$}function Fn(P){et("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Hn(P){const K=P.target;K.removeEventListener("dispose",Hn),ir(K)}function ir(P){Cs(P),te.remove(P)}function Cs(P){const K=te.get(P).programs;K!==void 0&&(K.forEach(function(se){xe.releaseProgram(se)}),P.isShaderMaterial&&xe.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,se,Q,$,Te){K===null&&(K=Gt);const Ue=$.isMesh&&$.matrixWorld.determinantAffine()<0,Re=lr(P,K,se,Q,$);T.setMaterial(Q,Ue);let Oe=se.index,We=1;if(Q.wireframe===!0){if(Oe=oe.getWireframeAttribute(se),Oe===void 0)return;We=2}const ct=se.drawRange,pt=se.attributes.position;let ze=ct.start*We,At=(ct.start+ct.count)*We;Te!==null&&(ze=Math.max(ze,Te.start*We),At=Math.min(At,(Te.start+Te.count)*We)),Oe!==null?(ze=Math.max(ze,0),At=Math.min(At,Oe.count)):pt!=null&&(ze=Math.max(ze,0),At=Math.min(At,pt.count));const Qt=At-ze;if(Qt<0||Qt===1/0)return;De.setup($,Q,Re,se,Oe);let Ht,Ut=we;if(Oe!==null&&(Ht=Se.get(Oe),Ut=le,Ut.setIndex(Ht)),$.isMesh)Q.wireframe===!0?(T.setLineWidth(Q.wireframeLinewidth*Yt()),Ut.setMode(j.LINES)):Ut.setMode(j.TRIANGLES);else if($.isLine){let xn=Q.linewidth;xn===void 0&&(xn=1),T.setLineWidth(xn*Yt()),$.isLineSegments?Ut.setMode(j.LINES):$.isLineLoop?Ut.setMode(j.LINE_LOOP):Ut.setMode(j.LINE_STRIP)}else $.isPoints?Ut.setMode(j.POINTS):$.isSprite&&Ut.setMode(j.TRIANGLES);if($.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ut.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const xn=$._multiDrawStarts,Ne=$._multiDrawCounts,Mn=$._multiDrawCount,Mt=Oe?Se.get(Oe).bytesPerElement:1,Dn=te.get(Q).currentProgram.getUniforms();for(let Wn=0;Wn<Mn;Wn++)Dn.setValue(j,"_gl_DrawID",Wn),Ut.render(xn[Wn]/Mt,Ne[Wn])}else if($.isInstancedMesh)Ut.renderInstances(ze,Qt,$.count);else if(se.isInstancedBufferGeometry){const xn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ne=Math.min(se.instanceCount,xn);Ut.renderInstances(ze,Qt,Ne)}else Ut.render(ze,Qt)};function ua(P,K,se,Q){X!==null&&P.isNodeMaterial&&X.setObject(Q,P),ut===!0&&Ge.setState(P,se,!1),P.transparent===!0&&P.side===vi&&P.forceSinglePass===!1?(P.side=En,P.needsUpdate=!0,$i(P,K,Q),P.side=ls,P.needsUpdate=!0,$i(P,K,Q),P.side=vi):$i(P,K,Q)}this.compile=function(P,K,se=null){se===null&&(se=P),X!==null&&X.renderStart(P,K,se),A=_e.get(se),A.init(K),w.push(A),se.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),P!==se&&P.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),X!==null&&X.updateLights(A.state.lightsArray),Ft=this.localClippingEnabled,ut=Ge.init(this.clippingPlanes,Ft),ut===!0&&Ge.setGlobalState(this.clippingPlanes,K),X!==null&&Ke.render(A.state.shadowsArray,se,K);const Q=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Te=$.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){const Re=Te[Ue];ua(Re,se,K,$),Q.add(Re)}else ua(Te,se,K,$),Q.add(Te)}),A=w.pop(),X!==null&&X.renderEnd(),Q},this.compileAsync=function(P,K,se=null){const Q=this.compile(P,K,se);return new Promise($=>{function Te(){if(Q.forEach(function(Ue){const Oe=te.get(Ue).currentProgram;(Oe===void 0||Oe.isReady())&&Q.delete(Ue)}),Q.size===0){$(P);return}setTimeout(Te,10)}Tt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ps=null;function So(P){Ps&&Ps(P)}function Ls(){Zn.stop()}function sr(){Zn.start()}const Zn=new Ff;Zn.setAnimationLoop(So),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(P){Ps=P,He.setAnimationLoop(P),P===null?Zn.stop():Zn.start()},He.addEventListener("sessionstart",Ls),He.addEventListener("sessionend",sr),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;X!==null&&X.renderStart(P,K);const se=He.enabled===!0&&He.isPresenting===!0,Q=D!==null&&(L===null||se)&&D.begin(O,L);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(K),K=He.getCamera()),P.isScene===!0&&P.onBeforeRender(O,P,K,L),A=_e.get(P,w.length),A.init(K),A.state.textureUnits=re.getTextureUnits(),w.push(A),it.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Ye.setFromProjectionMatrix(it,yi,K.reversedDepth),Ft=this.localClippingEnabled,ut=Ge.init(this.clippingPlanes,Ft),E=Ee.get(P,I.length),E.init(),I.push(E),He.enabled===!0&&He.isPresenting===!0){const Ue=O.xr.getDepthSensingMesh();Ue!==null&&Zt(Ue,K,-1/0,O.sortObjects)}Zt(P,K,0,O.sortObjects),E.finish(),X!==null&&X.updateLights(A.state.lightsArray),O.sortObjects===!0&&E.sort(Fe,Je),bt=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,bt&&Ze.addToRenderList(E,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ut===!0&&Ge.beginShadows();const $=A.state.shadowsArray;if(Ke.render($,P,K),ut===!0&&Ge.endShadows(),(Q&&D.hasRenderPass())===!1){const Ue=E.opaque,Re=E.transmissive;if(A.setupLights(),K.isArrayCamera){const Oe=K.cameras;if(Re.length>0)for(let We=0,ct=Oe.length;We<ct;We++){const pt=Oe[We];ps(Ue,Re,P,pt)}bt&&Ze.render(P);for(let We=0,ct=Oe.length;We<ct;We++){const pt=Oe[We];Di(E,P,pt,pt.viewport)}}else Re.length>0&&ps(Ue,Re,P,K),bt&&Ze.render(P),Di(E,P,K)}L!==null&&z===0&&(re.updateMultisampleRenderTarget(L),re.updateRenderTargetMipmap(L)),Q&&D.end(O),P.isScene===!0&&P.onAfterRender(O,P,K),De.resetDefaultState(),G=-1,U=null,w.pop(),w.length>0?(A=w[w.length-1],re.setTextureUnits(A.state.textureUnits),ut===!0&&Ge.setGlobalState(O.clippingPlanes,A.state.camera)):A=null,I.pop(),I.length>0?E=I[I.length-1]:E=null,X!==null&&X.renderEnd()};function Zt(P,K,se,Q){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLightProbeGrid)A.pushLightProbeGrid(P);else if(P.isLight)A.pushLight(P),P.castShadow&&A.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(Ye)){Q&&Ct.setFromMatrixPosition(P.matrixWorld).applyMatrix4(it);const Ue=he.update(P),Re=P.material;Re.visible&&E.push(P,Ue,Re,se,Ct.z,null,K)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||P.intersectsFrustum(Ye))){const Ue=he.update(P),Re=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ct.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ct.copy(Ue.boundingSphere.center)),Ct.applyMatrix4(P.matrixWorld).applyMatrix4(it)),Array.isArray(Re)){const Oe=Ue.groups;for(let We=0,ct=Oe.length;We<ct;We++){const pt=Oe[We],ze=Re[pt.materialIndex];ze&&ze.visible&&E.push(P,Ue,ze,se,Ct.z,pt,K)}}else Re.visible&&E.push(P,Ue,Re,se,Ct.z,null,K)}}const Te=P.children;for(let Ue=0,Re=Te.length;Ue<Re;Ue++)Zt(Te[Ue],K,se,Q)}function Di(P,K,se,Q){const{opaque:$,transmissive:Te,transparent:Ue}=P;A.setupLightsView(se),ut===!0&&Ge.setGlobalState(O.clippingPlanes,se),Q&&T.viewport(ee.copy(Q)),$.length>0&&Vn($,K,se),Te.length>0&&Vn(Te,K,se),Ue.length>0&&Vn(Ue,K,se),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function ps(P,K,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Q.id]===void 0){const ze=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Q.id]=new ci(1,1,{generateMipmaps:!0,type:ze?Ei:On,minFilter:Wi,samples:Math.max(4,k.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Te=A.state.transmissionRenderTarget[Q.id],Ue=Q.viewport||ee;Te.setSize(Ue.z*O.transmissionResolutionScale,Ue.w*O.transmissionResolutionScale);const Re=O.getRenderTarget(),Oe=O.getActiveCubeFace(),We=O.getActiveMipmapLevel();O.setRenderTarget(Te),O.getClearColor(lt),rt=O.getClearAlpha(),rt<1&&O.setClearColor(16777215,.5),O.clear(),bt&&Ze.render(se);const ct=O.toneMapping;O.toneMapping=wi;const pt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),A.setupLightsView(Q),ut===!0&&Ge.setGlobalState(O.clippingPlanes,Q),Vn(P,se,Q),re.updateMultisampleRenderTarget(Te),re.updateRenderTargetMipmap(Te),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let At=0,Qt=K.length;At<Qt;At++){const Ht=K[At],{object:Ut,geometry:xn,material:Ne,group:Mn}=Ht;if(Ne.side===vi&&Ut.layers.test(Q.layers)){const Mt=Ne.side;Ne.side=En,Ne.needsUpdate=!0,ar(Ut,se,Q,xn,Ne,Mn),Ne.side=Mt,Ne.needsUpdate=!0,ze=!0}}ze===!0&&(re.updateMultisampleRenderTarget(Te),re.updateRenderTargetMipmap(Te))}O.setRenderTarget(Re,Oe,We),O.setClearColor(lt,rt),pt!==void 0&&(Q.viewport=pt),O.toneMapping=ct}function Vn(P,K,se){const Q=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Te=P.length;$<Te;$++){const Ue=P[$],{object:Re,geometry:Oe,group:We}=Ue;let ct=Ue.material;ct.allowOverride===!0&&Q!==null&&(ct=Q),Re.layers.test(se.layers)&&ar(Re,K,se,Oe,ct,We)}}function ar(P,K,se,Q,$,Te){X!==null&&$.isNodeMaterial&&X.setObject(P,$),P.onBeforeRender(O,K,se,Q,$,Te),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(O,K,se,Q,P,Te),$.transparent===!0&&$.side===vi&&$.forceSinglePass===!1?($.side=En,$.needsUpdate=!0,O.renderBufferDirect(se,K,Q,$,P,Te),$.side=ls,$.needsUpdate=!0,O.renderBufferDirect(se,K,Q,$,P,Te),$.side=vi):O.renderBufferDirect(se,K,Q,$,P,Te),P.onAfterRender(O,K,se,Q,$,Te)}function $i(P,K,se){K.isScene!==!0&&(K=Gt);const Q=te.get(P),$=A.state.lights,Te=A.state.shadowsArray,Ue=$.state.version,Re=xe.getParameters(P,$.state,Te,K,se,A.state.lightProbeGridArray),Oe=xe.getProgramCacheKey(Re);let We=Q.programs;Q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?K.environment:null,Q.fog=K.fog;const ct=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Q.envMap=be.get(P.envMap||Q.environment,ct),Q.envMapRotation=Q.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,We===void 0&&(P.addEventListener("dispose",Hn),We=new Map,Q.programs=We);let pt=We.get(Oe);if(pt!==void 0){if(Q.currentProgram===pt&&Q.lightsStateVersion===Ue)return or(P,Re),pt}else Re.uniforms=xe.getUniforms(P),X!==null&&P.isNodeMaterial&&X.build(P,se,Re),P.onBeforeCompile(Re,O),pt=xe.acquireProgram(Re,Oe),We.set(Oe,pt),Q.uniforms=Re.uniforms;const ze=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ze.clippingPlanes=Ge.uniform),or(P,Re),Q.needsLights=yo(P),Q.lightsStateVersion=Ue,Q.needsLights&&(ze.ambientLightColor.value=$.state.ambient,ze.lightProbe.value=$.state.probe,ze.sunLights.value=$.state.sun,ze.sunLightShadows.value=$.state.sunShadow,ze.directionalLights.value=$.state.directional,ze.directionalLightShadows.value=$.state.directionalShadow,ze.spotLights.value=$.state.spot,ze.spotLightShadows.value=$.state.spotShadow,ze.rectAreaLights.value=$.state.rectArea,ze.ltc_1.value=$.state.rectAreaLTC1,ze.ltc_2.value=$.state.rectAreaLTC2,ze.pointLights.value=$.state.point,ze.pointLightShadows.value=$.state.pointShadow,ze.hemisphereLights.value=$.state.hemi,ze.sunShadowMatrix.value=$.state.sunShadowMatrix,ze.sunShadowCascade.value=$.state.sunShadowCascade,ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ze.spotLightMatrix.value=$.state.spotLightMatrix,ze.spotLightMap.value=$.state.spotLightMap,ze.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.lightProbeGrid=A.state.lightProbeGridArray.length>0,Q.currentProgram=pt,Q.uniformsList=null,pt}function rr(P){if(P.uniformsList===null){const K=P.currentProgram.getUniforms();P.uniformsList=Qr.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function or(P,K){const se=te.get(P);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function cr(P,K){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;y.setFromMatrixPosition(K.matrixWorld);for(let se=0,Q=P.length;se<Q;se++){const $=P[se];if($.texture!==null&&$.boundingBox.containsPoint(y))return $}return null}function lr(P,K,se,Q,$){K.isScene!==!0&&(K=Gt),re.resetTextureUnits();const Te=K.fog,Ue=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?K.environment:null,Re=L===null?O.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:St.workingColorSpace,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,We=be.get(Q.envMap||Ue,Oe),ct=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pt=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!se.morphAttributes.position,At=!!se.morphAttributes.normal,Qt=!!se.morphAttributes.color;let Ht=wi;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ht=O.toneMapping);const Ut=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,xn=Ut!==void 0?Ut.length:0,Ne=te.get(Q),Mn=A.state.lights;if(ut===!0&&(Ft===!0||P!==U)){const Dt=P===U&&Q.id===G;Ge.setState(Q,P,Dt)}let Mt=!1;Q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Mn.state.version||Ne.outputColorSpace!==Re||$.isBatchedMesh&&Ne.batching===!1||!$.isBatchedMesh&&Ne.batching===!0||$.isBatchedMesh&&Ne.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ne.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ne.instancing===!1||!$.isInstancedMesh&&Ne.instancing===!0||$.isSkinnedMesh&&Ne.skinning===!1||!$.isSkinnedMesh&&Ne.skinning===!0||$.isInstancedMesh&&Ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ne.instancingMorph===!1&&$.morphTexture!==null||Ne.envMap!==We||Q.fog===!0&&Ne.fog!==Te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Ge.numPlanes||Ne.numIntersection!==Ge.numIntersection)||Ne.vertexAlphas!==ct||Ne.vertexTangents!==pt||Ne.morphTargets!==ze||Ne.morphNormals!==At||Ne.morphColors!==Qt||Ne.toneMapping!==Ht||Ne.morphTargetsCount!==xn||!!Ne.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Mt=!0):(Mt=!0,Ne.__version=Q.version);let Dn=Ne.currentProgram;Mt===!0&&(Dn=$i(Q,K,$),X&&Q.isNodeMaterial&&X.onUpdateProgram(Q,Dn,Ne));let Wn=!1,qn=!1,Zi=!1;const Pt=Dn.getUniforms(),Xt=Ne.uniforms;if(T.useProgram(Dn.program)&&(Wn=!0,qn=!0,Zi=!0),Q.id!==G&&(G=Q.id,qn=!0),Ne.needsLights){const Dt=cr(A.state.lightProbeGridArray,$);Ne.lightProbeGrid!==Dt&&(Ne.lightProbeGrid=Dt,qn=!0)}if(Wn||U!==P){T.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Pt.setValue(j,"projectionMatrix",P.projectionMatrix),Pt.setValue(j,"viewMatrix",P.matrixWorldInverse);const Qn=Pt.map.cameraPosition;Qn!==void 0&&Qn.setValue(j,wt.setFromMatrixPosition(P.matrixWorld)),k.logarithmicDepthBuffer&&Pt.setValue(j,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Pt.setValue(j,"isOrthographic",P.isOrthographicCamera===!0),U!==P&&(U=P,qn=!0,Zi=!0)}if(Ne.needsLights&&(Mn.state.sunShadowMap.length>0&&Pt.setValue(j,"sunShadowMap",Mn.state.sunShadowMap,re),Mn.state.directionalShadowMap.length>0&&Pt.setValue(j,"directionalShadowMap",Mn.state.directionalShadowMap,re),Mn.state.spotShadowMap.length>0&&Pt.setValue(j,"spotShadowMap",Mn.state.spotShadowMap,re),Mn.state.pointShadowMap.length>0&&Pt.setValue(j,"pointShadowMap",Mn.state.pointShadowMap,re)),$.isSkinnedMesh){Pt.setOptional(j,$,"bindMatrix"),Pt.setOptional(j,$,"bindMatrixInverse");const Dt=$.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Pt.setValue(j,"boneTexture",Dt.boneTexture,re))}$.isBatchedMesh&&(Pt.setOptional(j,$,"batchingTexture"),Pt.setValue(j,"batchingTexture",$._matricesTexture,re),Pt.setOptional(j,$,"batchingIdTexture"),Pt.setValue(j,"batchingIdTexture",$._indirectTexture,re),Pt.setOptional(j,$,"batchingColorTexture"),$._colorsTexture!==null&&Pt.setValue(j,"batchingColorTexture",$._colorsTexture,re));const ui=se.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&J.update($,se,Dn),(qn||Ne.receiveShadow!==$.receiveShadow)&&(Ne.receiveShadow=$.receiveShadow,Pt.setValue(j,"receiveShadow",$.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&K.environment!==null&&(Xt.envMapIntensity.value=K.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=U_()),qn){if(Pt.setValue(j,"toneMappingExposure",O.toneMappingExposure),Ne.needsLights&&fi(Xt,Zi),Te&&Q.fog===!0&&qe.refreshFogUniforms(Xt,Te),qe.refreshMaterialUniforms(Xt,Q,de,ae,A.state.transmissionRenderTarget[P.id]),Ne.needsLights&&Ne.lightProbeGrid){const Dt=Ne.lightProbeGrid;Xt.probesSH.value=Dt.texture,Xt.probesMin.value.copy(Dt.boundingBox.min),Xt.probesMax.value.copy(Dt.boundingBox.max),Xt.probesResolution.value.copy(Dt.resolution)}Qr.upload(j,rr(Ne),Xt,re)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Qr.upload(j,rr(Ne),Xt,re),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Pt.setValue(j,"center",$.center),Pt.setValue(j,"modelViewMatrix",$.modelViewMatrix),Pt.setValue(j,"normalMatrix",$.normalMatrix),Pt.setValue(j,"modelMatrix",$.matrixWorld),Q.uniformsGroups!==void 0){const Dt=Q.uniformsGroups;for(let Qn=0,Ii=Dt.length;Qn<Ii;Qn++){const Ds=Dt[Qn];fe.update(Ds,Dn),fe.bind(Ds,Dn)}}return Dn}function fi(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.sunLights.needsUpdate=K,P.sunLightShadows.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function yo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,K,se){const Q=te.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),te.get(P.texture).__webglTexture=K,te.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,K){const se=te.get(P);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(P,K=0,se=0){L=P,F=K,z=se;let Q=null,$=!1,Te=!1;if(P){const Re=te.get(P);if(Re.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(j.FRAMEBUFFER,Re.__webglFramebuffer),ee.copy(P.viewport),me.copy(P.scissor),Pe=P.scissorTest,T.viewport(ee),T.scissor(me),T.setScissorTest(Pe),G=-1;return}else if(Re.__webglFramebuffer===void 0)re.setupRenderTarget(P);else if(Re.__hasExternalTextures)re.rebindTextures(P,te.get(P.texture).__webglTexture,te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ct=P.depthTexture;if(Re.__boundDepthTexture!==ct){if(ct!==null&&te.has(ct)&&(P.width!==ct.image.width||P.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Te=!0);const We=te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(We[K])?Q=We[K][se]:Q=We[K],$=!0):P.samples>0&&re.useMultisampledRTT(P)===!1?Q=te.get(P).__webglMultisampledFramebuffer:Array.isArray(We)?Q=We[se]:Q=We,ee.copy(P.viewport),me.copy(P.scissor),Pe=P.scissorTest}else ee.copy(Ie).multiplyScalar(de).floor(),me.copy(Qe).multiplyScalar(de).floor(),Pe=Bt;if(se!==0&&(Q=Y),T.bindFramebuffer(j.FRAMEBUFFER,Q)&&T.drawBuffers(P,Q),T.viewport(ee),T.scissor(me),T.setScissorTest(Pe),$){const Re=te.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re.__webglTexture,se)}else if(Te){const Re=K;for(let Oe=0;Oe<P.textures.length;Oe++){const We=te.get(P.textures[Oe]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Oe,We.__webglTexture,se,Re)}}else if(P!==null&&se!==0){const Re=te.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Re.__webglTexture,se)}G=-1};function pa(P){const K=te.get(P);return(K.__readFormat!==P.format||K.__readType!==P.type)&&(K.__readFormat=P.format,K.__readType=P.type,K.__formatReadable=k.textureFormatReadable(P.format),K.__typeReadable=k.textureTypeReadable(P.type)),K}this.readRenderTargetPixels=function(P,K,se,Q,$,Te,Ue,Re=0){if(!(P&&P.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){T.bindFramebuffer(j.FRAMEBUFFER,Oe);try{const We=P.textures[Re],ct=We.format,pt=We.type;P.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Re);const ze=pa(We);if(ze.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-Q&&se>=0&&se<=P.height-$&&j.readPixels(K,se,Q,$,Me.convert(ct),Me.convert(pt),Te)}finally{const We=L!==null?te.get(L).__webglFramebuffer:null;T.bindFramebuffer(j.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(P,K,se,Q,$,Te,Ue,Re=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(K>=0&&K<=P.width-Q&&se>=0&&se<=P.height-$){T.bindFramebuffer(j.FRAMEBUFFER,Oe);const We=P.textures[Re],ct=We.format,pt=We.type;P.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Re);const ze=pa(We);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const At=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,At),j.bufferData(j.PIXEL_PACK_BUFFER,Te.byteLength,j.STREAM_READ),j.readPixels(K,se,Q,$,Me.convert(ct),Me.convert(pt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const Qt=L!==null?te.get(L).__webglFramebuffer:null;T.bindFramebuffer(j.FRAMEBUFFER,Qt);const Ht=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Ou(j,Ht,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,At),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Te),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(At),j.deleteSync(Ht),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,K=null,se=0){const Q=Math.pow(2,-se),$=Math.floor(P.image.width*Q),Te=Math.floor(P.image.height*Q),Ue=K!==null?K.x:0,Re=K!==null?K.y:0;re.setTexture2D(P,0),j.copyTexSubImage2D(j.TEXTURE_2D,se,0,0,Ue,Re,$,Te),T.unbindTexture()},this.copyTextureToTexture=function(P,K,se=null,Q=null,$=0,Te=0){let Ue,Re,Oe,We,ct,pt,ze,At,Qt;const Ht=P.isCompressedTexture?P.mipmaps[Te]:P.image;if(se!==null)Ue=se.max.x-se.min.x,Re=se.max.y-se.min.y,Oe=se.isBox3?se.max.z-se.min.z:1,We=se.min.x,ct=se.min.y,pt=se.isBox3?se.min.z:0;else{const Xt=Math.pow(2,-$);Ue=Math.floor(Ht.width*Xt),Re=Math.floor(Ht.height*Xt),P.isDataArrayTexture?Oe=Ht.depth:P.isData3DTexture?Oe=Math.floor(Ht.depth*Xt):Oe=1,We=0,ct=0,pt=0}Q!==null?(ze=Q.x,At=Q.y,Qt=Q.z):(ze=0,At=0,Qt=0);const Ut=Me.convert(K.format),xn=Me.convert(K.type);let Ne;K.isData3DTexture?(re.setTexture3D(K,0),Ne=j.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(re.setTexture2DArray(K,0),Ne=j.TEXTURE_2D_ARRAY):(re.setTexture2D(K,0),Ne=j.TEXTURE_2D),T.activeTexture(j.TEXTURE0),T.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,K.flipY),T.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),T.pixelStorei(j.UNPACK_ALIGNMENT,K.unpackAlignment);const Mn=T.getParameter(j.UNPACK_ROW_LENGTH),Mt=T.getParameter(j.UNPACK_IMAGE_HEIGHT),Dn=T.getParameter(j.UNPACK_SKIP_PIXELS),Wn=T.getParameter(j.UNPACK_SKIP_ROWS),qn=T.getParameter(j.UNPACK_SKIP_IMAGES);T.pixelStorei(j.UNPACK_ROW_LENGTH,Ht.width),T.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ht.height),T.pixelStorei(j.UNPACK_SKIP_PIXELS,We),T.pixelStorei(j.UNPACK_SKIP_ROWS,ct),T.pixelStorei(j.UNPACK_SKIP_IMAGES,pt);const Zi=P.isDataArrayTexture||P.isData3DTexture,Pt=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){const Xt=te.get(P),ui=te.get(K),Dt=te.get(Xt.__renderTarget),Qn=te.get(ui.__renderTarget);T.bindFramebuffer(j.READ_FRAMEBUFFER,Dt.__webglFramebuffer),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let Ii=0;Ii<Oe;Ii++)Zi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,te.get(P).__webglTexture,$,pt+Ii),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,te.get(K).__webglTexture,Te,Qt+Ii)),j.blitFramebuffer(We,ct,Ue,Re,ze,At,Ue,Re,j.DEPTH_BUFFER_BIT,j.NEAREST);T.bindFramebuffer(j.READ_FRAMEBUFFER,null),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||te.has(P)){const Xt=te.get(P),ui=te.get(K);T.bindFramebuffer(j.READ_FRAMEBUFFER,R),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,N);for(let Dt=0;Dt<Oe;Dt++)Zi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Xt.__webglTexture,$,pt+Dt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Xt.__webglTexture,$),Pt?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ui.__webglTexture,Te,Qt+Dt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ui.__webglTexture,Te),$!==0?j.blitFramebuffer(We,ct,Ue,Re,ze,At,Ue,Re,j.COLOR_BUFFER_BIT,j.NEAREST):Pt?j.copyTexSubImage3D(Ne,Te,ze,At,Qt+Dt,We,ct,Ue,Re):j.copyTexSubImage2D(Ne,Te,ze,At,We,ct,Ue,Re);T.bindFramebuffer(j.READ_FRAMEBUFFER,null),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Pt?P.isDataTexture||P.isData3DTexture?j.texSubImage3D(Ne,Te,ze,At,Qt,Ue,Re,Oe,Ut,xn,Ht.data):K.isCompressedArrayTexture?j.compressedTexSubImage3D(Ne,Te,ze,At,Qt,Ue,Re,Oe,Ut,Ht.data):j.texSubImage3D(Ne,Te,ze,At,Qt,Ue,Re,Oe,Ut,xn,Ht):P.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Te,ze,At,Ue,Re,Ut,xn,Ht.data):P.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Te,ze,At,Ht.width,Ht.height,Ut,Ht.data):j.texSubImage2D(j.TEXTURE_2D,Te,ze,At,Ue,Re,Ut,xn,Ht);T.pixelStorei(j.UNPACK_ROW_LENGTH,Mn),T.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Mt),T.pixelStorei(j.UNPACK_SKIP_PIXELS,Dn),T.pixelStorei(j.UNPACK_SKIP_ROWS,Wn),T.pixelStorei(j.UNPACK_SKIP_IMAGES,qn),Te===0&&K.generateMipmaps&&j.generateMipmap(Ne),T.unbindTexture()},this.initRenderTarget=function(P){te.get(P).__webglFramebuffer===void 0&&re.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?re.setTextureCube(P,0):P.isData3DTexture?re.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?re.setTexture2DArray(P,0):re.setTexture2D(P,0),T.unbindTexture()},this.resetState=function(){F=0,z=0,L=null,T.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}function O_(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new $t;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const d=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in a){const d=Md(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const p=[];for(let M=0;M<r[h].length;++M)p.push(r[h][M][f]);const g=Md(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Md(i){let e,t,n,s=-1,a=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new mn(r,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){const M=h.getComponent(f,g);o.setComponent(f+d,g,M)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function z_(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),a=n?n.count:s.count;let r=0;const o=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let S=0,C=o.length;S<C;S++){const y=o[S],E=i.attributes[y];l[y]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const A=i.morphAttributes[y];A&&(c[y]||(c[y]=[]),A.forEach((I,w)=>{const D=new I.array.constructor(I.count*I.itemSize);c[y][w]=new I.constructor(D,I.itemSize,I.normalized)}))}const p=e*.5,g=Math.log10(1/e),M=Math.pow(10,g),x=p*M;for(let S=0;S<a;S++){const C=n?n.getX(S):S;let y="";for(let E=0,A=o.length;E<A;E++){const I=o[E],w=i.getAttribute(I),D=w.itemSize;for(let O=0;O<D;O++)y+=`${Math.trunc(w[d[O]](C)*M+x)},`}if(y in t)h.push(t[y]);else{for(let E=0,A=o.length;E<A;E++){const I=o[E],w=i.getAttribute(I),D=i.morphAttributes[I],O=w.itemSize,W=l[I],X=c[I];for(let Y=0;Y<O;Y++){const R=d[Y],N=f[Y];if(W[N](r,w[R](C)),D)for(let F=0,z=D.length;F<z;F++)X[F][N](r,D[F][R](C))}}t[y]=r,h.push(r),r++}}const m=i.clone();for(const S in i.attributes){const C=l[S];if(m.setAttribute(S,new C.constructor(C.array.slice(0,r*C.itemSize),C.itemSize,C.normalized)),S in c)for(let y=0;y<c[S].length;y++){const E=c[S][y];m.morphAttributes[S][y]=new E.constructor(E.array.slice(0,r*E.itemSize),E.itemSize,E.normalized)}}return m.setIndex(h),m}function Sd(i,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===il||e===uf){let t=i.getIndex();if(t===null){const a=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===il)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const Ta=new B;function Kn(i,e,t,n,s,a){const r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;Ta.copy(e),Ta[n]=0,Ta.normalize();const c=.5*r/(r+o),h=1-Ta.angleTo(i)/l;return Math.sign(Ta[t])===1?h*c:o/(r+o)+c+c*(1-h)}class Kl extends hs{constructor(e=1,t=1,n=1,s=2,a=.1){const r=s*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:a},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new B,c=new B,h=new B(e,t,n).divideScalar(2).subScalar(a),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,M=new B,x=.5/r;for(let m=0,S=0;m<d.length;m+=3,S+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*a,d[m+1]=h.y*Math.sign(l.y)+c.y*a,d[m+2]=h.z*Math.sign(l.z)+c.z*a,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:M.set(1,0,0),p[S+0]=Kn(M,c,"z","y",a,n),p[S+1]=1-Kn(M,c,"y","z",a,t);break;case 1:M.set(-1,0,0),p[S+0]=1-Kn(M,c,"z","y",a,n),p[S+1]=1-Kn(M,c,"y","z",a,t);break;case 2:M.set(0,1,0),p[S+0]=1-Kn(M,c,"x","z",a,e),p[S+1]=Kn(M,c,"z","x",a,n);break;case 3:M.set(0,-1,0),p[S+0]=1-Kn(M,c,"x","z",a,e),p[S+1]=1-Kn(M,c,"z","x",a,n);break;case 4:M.set(0,0,1),p[S+0]=1-Kn(M,c,"x","y",a,e),p[S+1]=1-Kn(M,c,"y","x",a,t);break;case 5:M.set(0,0,-1),p[S+0]=Kn(M,c,"x","y",a,e),p[S+1]=1-Kn(M,c,"y","x",a,t);break}}static fromJSON(e){return new Kl(e.width,e.height,e.depth,e.segments,e.radius)}}const Vf=(()=>{const i=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),e=new po(i,3,1,zn);return e.minFilter=e.magFilter=sn,e.generateMipmaps=!1,e.needsUpdate=!0,e})(),nn=new Rf({vertexColors:!0,gradientMap:Vf});function za(i={}){return new Rf({gradientMap:Vf,...i})}const Ea=new Map;function hl(i,e=!1){const t=i+(e?"s":"");if(e&&!Ea.has(t)){const n=new vn({color:1840144,side:En});n.onBeforeCompile=s=>{s.vertexShader=`attribute float inkw;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  mvPosition.xyz -= normalize(transformedNormal) * ${i.toFixed(4)} * inkw;
  gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>"ink"+t,Ea.set(t,n)}if(!Ea.has(t)){const n=new vn({color:1840144,side:En});n.onBeforeCompile=s=>{s.vertexShader=`attribute float inkw;
`+s.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + normalize(normal) * ${i.toFixed(4)} * inkw;`)},n.customProgramCacheKey=()=>"ink"+i,Ea.set(t,n)}return Ea.get(t)}hl(.028);function Hi(i,e=.028,t=.02){const n=hl(e),s=hl(t,!0),a=[];i.traverse(r=>{var o;(r.isMesh||r.isInstancedMesh)&&!r.userData.ink&&!r.userData.noInk&&r.material!==dl&&!((o=r.material)!=null&&o.customProgramCacheKey&&String(r.material.customProgramCacheKey()).startsWith("ink"))&&a.push(r)});for(const r of a){r.geometry.attributes.inkw||r.geometry.setAttribute("inkw",new mn(new Float32Array(r.geometry.attributes.position.count).fill(1),1));let o;r.isInstancedMesh?(o=new Gi(r.geometry,n,r.count),o.instanceMatrix=r.instanceMatrix,o.position.copy(r.position),o.rotation.copy(r.rotation),o.scale.copy(r.scale),r.parent.add(o)):r.isSkinnedMesh?(o=new vf(r.geometry,s),o.position.copy(r.position),o.quaternion.copy(r.quaternion),o.scale.copy(r.scale),r.parent.add(o),o.bind(r.skeleton,r.bindMatrix),o.frustumCulled=!1,o.userData.inkOf=r):(o=new gt(r.geometry,n),r.add(o)),o.userData.ink=!0,r.userData.ink=!0,o.castShadow=!1,o.receiveShadow=!1,o.raycast=()=>{}}return i}const Ln={make:null},dl=new oa({vertexColors:!0,roughness:.4,emissive:16777215,emissiveIntensity:.9});function Mi(i=1){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const q={skin:15905932,skinD:14260852,robin:4171834,boot:4861468,leather:10115626,blue:3105488,blueD:2246298,gold:16762938,steel:13160668,steelD:8292246,mail:10134448,red:15222842,white:16777215,black:1841698,wood:12089406,woodD:8014374,woodL:14196832,bark:8015408,teal:2792090,fur:10512960,furD:7226408,canvas:15787208,canvasR:14834246,darkSteel:4870240,stone1:10133674,stone2:8817814,stone3:11843778,flowerY:16767050,flowerR:16734826,flowerW:16777215,flowerB:8031487},kr=new Be;function $e(i,e,{grad:t=0,gradColor:n=null}={}){i=(i.index,i);const s=i.attributes.position,a=new Float32Array(s.count*3);kr.set(e);const r=n!=null?new Be(n):null;i.computeBoundingBox();const o=i.boundingBox,l=o.max.y-o.min.y||1;for(let h=0;h<s.count;h++){let d=kr.r,f=kr.g,p=kr.b;if(t){const g=(s.getY(h)-o.min.y)/l,M=1-t+t*g;d*=M,f*=M,p*=M}if(r){const g=(s.getY(h)-o.min.y)/l;d=d+(r.r-d)*g,f=f+(r.g-f)*g,p=p+(r.b-p)*g}a[h*3]=d,a[h*3+1]=f,a[h*3+2]=p}i.setAttribute("color",new mn(a,3)),i.computeBoundingSphere();const c=i.boundingSphere.radius<.075?0:i.boundingSphere.radius<.12?.5:1;i.setAttribute("inkw",new mn(new Float32Array(s.count).fill(c),1));for(const h of Object.keys(i.attributes))["position","normal","color","inkw"].includes(h)||i.deleteAttribute(h);return i}function tt(i,e=[0,0,0],t=[0,0,0],n=[1,1,1]){return i.applyMatrix4(new st().compose(new B(...e),new un().setFromEuler(new $n(...t)),new B(...Array.isArray(n)?n:[n,n,n]))),i}const ge=(i,e,t,n=[1,1,1],s=18)=>tt($e(new Ai(i,s,Math.ceil(s*.7)),e),t,[0,0,0],n),en=(i,e,t,n,s=[0,0,0],a=[1,1,1])=>tt($e(new zl(i,e,6,14),t),n,s,a),Ce=(i,e,t,n,s,a=[0,0,0],r=16)=>tt($e(new li(i,e,t,r),n),s,a),ot=(i,e,t,n,s=[0,0,0],a=16)=>tt($e(new As(i,e,a),t),n,s),Ve=(i,e,t,n,s,a=[0,0,0],r=.04)=>tt($e(new Kl(i,e,t,3,Math.min(r,i/2.2,e/2.2,t/2.2)),n),s,a),qt=(i,e,t,n,s=[0,0,0],a=Math.PI*2)=>tt($e(new fs(i,e,8,24,a),t),n,s);function Lt(i){const e=i.filter(Boolean).map(t=>t.index?t.toNonIndexed():t);return O_(e,!1)}function Vt(i,e=nn){const t=new gt(Lt(i),e);return t.castShadow=!0,t.receiveShadow=!0,t}function Rs(i){const e=new fn,t=new fn;e.add(t);const n={},s=()=>i.leg?Vt(i.leg()):Vt([en(.085,.2,i.pants,[0,-.17,0]),Ve(.17,.12,.26,i.boot,[0,-.36,.04],[0,0,0],.05)]);n.legL=s(),n.legL.position.set(-.11,.42,0),n.legR=s(),n.legR.position.set(.11,.42,0),n.body=Vt(i.body()),n.body.position.set(0,.42,0),n.head=Vt(i.head()),n.head.position.set(0,.5,0),i.headScale&&n.head.scale.setScalar(i.headScale),n.body.add(n.head);const a=r=>i.arm?Vt(i.arm(r)):Vt([en(.07,.22,i.sleeve,[0,-.15,0]),...i.cuff?[Ce(.085,.085,.09,i.cuff,[0,-.25,0])]:[],ge(.085,i.hand||q.skin,[0,-.36,.01])]);return n.armL=a(-1),n.armL.position.set(-.27,.44,0),n.armR=a(1),n.armR.position.set(.27,.44,0),n.body.add(n.armL,n.armR),t.add(n.legL,n.legR,n.body),i.extra&&i.extra(n,t),e.userData.parts=n,e.userData.rig=t,e}function tr(i=.205,e=.2,t=.075,n=1,s=q.black){return[ge(.055*n,q.white,[-t,e,i],[1,1.25,.6]),ge(.055*n,q.white,[t,e,i],[1,1.25,.6]),ge(.03*n,s,[-t,e-.005,i+.03],[1,1.25,.6]),ge(.03*n,s,[t,e-.005,i+.03],[1,1.25,.6]),ge(.011*n,q.white,[-t+.012,e+.02,i+.045]),ge(.011*n,q.white,[t+.012,e+.02,i+.045])]}function _o(i=q.skin,{nose:e=!0,ears:t=!0}={}){return[ge(.23,i,[0,.21,0],[1,.95,.95],24),...e?[ge(.04,q.skinD,[0,.16,.22])]:[],...t?[ge(.05,i,[-.22,.2,0],[.6,1,1]),ge(.05,i,[.22,.2,0],[.6,1,1])]:[],...tr(.205,.23)]}function vo(i,{belt:e=q.leather,buckle:t=q.gold,flare:n=null,wide:s=1}={}){return[en(.19*s,.14,i,[0,.27,0],[0,0,0],[1,1,.85]),Ce(.2*s,(n?.27:.21)*s,.16,n||i,[0,.07,0]),qt(.205*s,.035,e,[0,.15,0],[Math.PI/2,0,0]),Ve(.08,.06,.03,t,[0,.15,.2*s],[0,0,0],.01)]}function B_(){if(Ln.make)return Ln.make("robin");const i=5147182,e=3499295,t=6989884,n=11817500,s=14185262,a=8013350,r=5123096,o=7305786,l=(c,h,d,f,p=.09,g=0)=>{const M=[];for(let x=0;x<d;x++){const m=x/d*Math.PI*2+.2;M.push(ot(.045,p,f,[Math.sin(m)*c,h-p/2,Math.cos(m)*c],[Math.PI+Math.cos(m)*g,0,-Math.sin(m)*g],6))}return M};return Rs({headScale:1.16,leg:()=>[en(.08,.08,3942944,[0,-.08,0]),en(.07,.1,o,[0,-.2,0]),Ce(.1,.09,.16,a,[0,-.3,.01]),Ce(.115,.115,.05,r,[0,-.22,.01]),Ve(.16,.1,.25,a,[0,-.38,.05],[0,0,0],.045)],arm:()=>[ge(.09,i,[0,-.04,0],[1,1.1,1]),en(.06,.2,q.skin,[0,-.17,0]),Ce(.075,.07,.12,a,[0,-.27,0]),qt(.072,.012,r,[0,-.22,0],[Math.PI/2,0,0]),ge(.075,q.skin,[0,-.37,.01])],body:()=>[en(.18,.14,i,[0,.27,0],[0,0,0],[1,1,.85]),Ce(.19,.25,.18,i,[0,.06,0]),...l(.23,-.02,11,e,.1,.35),qt(.2,.035,a,[0,.13,0],[Math.PI/2,0,0]),Ve(.09,.075,.03,14212324,[0,.13,.2],[0,0,0],.01),Ve(.05,.035,.035,r,[0,.13,.205],[0,0,0],.008),Ve(.11,.1,.06,a,[.17,.06,.12],[0,-.5,0],.025),tt($e(new fs(.22,.022,6,28),r),[0,.26,0],[Math.PI/2-.15,.75,0],[1,1.35,.85]),ot(.29,.16,i,[0,.42,-.01],[0,0,0],22),...l(.27,.35,12,e,.08,.9),Ce(.075,.06,.4,a,[.07,.32,-.21],[.3,0,-.35]),qt(.075,.012,r,[.12,.45,-.24],[Math.PI/2+.3,0,-.35]),...[[.15,.55,-.27],[.19,.57,-.29],[.12,.58,-.25]].flatMap(([c,h,d])=>[Ce(.01,.01,.14,q.woodL,[c,h,d],[.3,0,-.35]),ot(.035,.07,15920352,[c+.03,h+.09,d-.03],[.3,0,-.35],4)])],head:()=>[ge(.23,q.skin,[0,.2,0],[1,.95,.95],24),ge(.035,q.skinD,[0,.15,.22]),ge(.05,q.skin,[-.22,.19,0],[.6,1,1]),ge(.05,q.skin,[.22,.19,0],[.6,1,1]),...[-1,1].flatMap(c=>[ge(.052,q.white,[c*.08,.21,.195],[1,1.25,.55]),ge(.036,6961688,[c*.08,.205,.222],[1,1.25,.55]),ge(.02,q.black,[c*.08,.205,.235],[1,1.25,.5]),ge(.011,q.white,[c*.08+.014,.23,.245])]),en(.013,.06,8008720,[-.08,.3,.2],[0,0,Math.PI/2-.25]),en(.013,.06,8008720,[.08,.3,.2],[0,0,Math.PI/2+.25]),tt($e(new fs(.05,.011,5,12,Math.PI*.75),6957594),[.02,.1,.205],[0,0,Math.PI+.35]),...[[-.13,.14],[-.11,.12],[-.15,.12],[.13,.14],[.11,.12],[.15,.12]].map(([c,h])=>ge(.008,12085824,[c,h,.19])),ge(.035,15764090,[-.14,.13,.17],[1.2,.7,.4]),ge(.035,15764090,[.14,.13,.17],[1.2,.7,.4]),ge(.235,n,[0,.27,-.03],[1.02,.9,1]),...[[-.15,.36,.15,.9,-.6],[-.06,.4,.17,1.1,-.2],[.04,.4,.18,1.1,.15],[.13,.37,.16,.9,.55],[-.1,.44,.08,.3,-.4],[.09,.45,.07,.3,.4]].map(([c,h,d,f,p],g)=>ot(.075,.19,g%2?s:n,[c,h,d],[Math.PI/2+f,0,p],7)),ot(.045,.14,n,[-.2,.15,.06],[.2,0,-.25],6),ot(.045,.14,n,[.2,.15,.06],[.2,0,.25],6),tt($e(new Ai(.27,24,16,0,Math.PI*2,0,Math.PI*.55),i),[0,.22,-.12],[-1,0,0],[1.05,1,1.05]),qt(.24,.045,t,[0,.33,-.02],[Math.PI/2-1,0,0]),ot(.14,.34,i,[0,.2,-.42],[-2.4,0,0],16)],extra:c=>{const h=new Qa(new B(0,.5,-.02),new B(0,0,.32),new B(0,-.5,-.02)),d=new gt(Lt([$e(new er(h,20,.024,6),9063970),Ce(.004,.004,1,q.white,[0,0,-.02]),Ce(.032,.032,.12,r,[0,0,.16])]),nn);d.castShadow=!0,d.position.set(0,-.36,.05),c.armL.add(d),c.bow=d}})}function jl({tabard:i=q.blue,tabardD:e=q.blueD,helm:t="kettle",sleeve:n=q.mail,beard:s=!0}={}){return{pants:3817046,boot:3024416,sleeve:n,cuff:q.leather,hand:q.leather,body:()=>[...vo(q.mail,{flare:i}),Ve(.26,.3,.06,i,[0,.18,.17],[0,0,0],.03),Ve(.26,.3,.06,i,[0,.18,-.17],[0,0,0],.03),tt($e(new Bn(.06,5),q.gold),[0,.24,.205]),ge(.1,q.steelD,[-.22,.36,0],[1.2,.7,1.1]),ge(.1,q.steelD,[.22,.36,0],[1.2,.7,1.1])],head:()=>{const a=[..._o(q.skin)];return s&&a.push(ge(.13,8014378,[0,.08,.1],[1.1,.6,.8]),...tr(.205,.23)),t==="kettle"&&a.push(Ce(.24,.25,.14,q.steel,[0,.38,0],[0,0,0],20),ge(.24,q.steel,[0,.44,0],[1,.55,1]),Ce(.37,.37,.025,q.steelD,[0,.32,0],[0,0,0],24)),t==="hood"&&a.push(tt($e(new Ai(.255,24,16,0,Math.PI*2,0,Math.PI*.55),e),[0,.23,-.02]),Ce(.2,.22,.08,q.steelD,[0,.42,0]),qt(.24,.03,e,[0,.27,.03],[Math.PI/2-.15,0,0])),t==="great"&&a.push(Ce(.26,.26,.42,q.steel,[0,.22,0],[0,0,0],20),ge(.26,q.steel,[0,.43,0],[1,.4,1]),Ve(.36,.035,.04,q.black,[0,.24,.24]),Ve(.04,.16,.04,q.steelD,[0,.12,.26]),en(.05,.22,q.red,[0,.58,-.04],[Math.PI/2-.4,0,0])),a}}}function G_(){if(Ln.make)return Ln.make("guard");const i=jl({});return i.extra=e=>{const t=Vt([Ce(.022,.022,1.7,q.wood,[0,.3,0]),ot(.06,.22,q.steel,[0,1.25,0],[0,0,0],4),qt(.04,.02,q.red,[0,1.1,0],[Math.PI/2,0,0])]);t.position.set(0,-.36,.06),e.armR.add(t),e.weapon=t},Rs(i)}function H_(){if(Ln.make)return Ln.make("crossbow");const i=jl({tabard:q.teal,tabardD:2059886,helm:"hood",beard:!1});return i.extra=e=>{const t=Vt([Ve(.07,.07,.55,q.woodD,[0,0,.12]),tt($e(new fs(.28,.018,6,16,Math.PI*.8),q.steelD),[0,0,.42],[Math.PI/2,0,Math.PI*.1]),Ce(.004,.004,.5,q.white,[0,.02,.3],[0,0,Math.PI/2])]);t.position.set(0,-.36,.08),e.armR.add(t),e.weapon=t},Rs(i)}function V_(){if(Ln.make)return Ln.make("knight");const i=jl({helm:"great",sleeve:q.steel,beard:!1}),e=i.body;i.body=()=>[...e(),ge(.22,q.steel,[0,.3,.02],[1,.9,.85])],i.extra=n=>{const s=Vt([tt($e(new li(.28,.28,.06,24,1,!1),q.blue),[0,0,0],[Math.PI/2,0,0],[1,1.25,1]),tt($e(new fs(.28,.03,6,24),q.steelD),[0,0,.03],[0,0,0],[1,1.25,1]),Ve(.06,.34,.03,q.gold,[0,0,.05]),Ve(.24,.06,.03,q.gold,[0,.06,.05])]);s.position.set(-.05,-.38,.2),n.armL.add(s),n.shield=s;const a=Vt([Ce(.025,.025,.14,q.leather,[0,0,0]),Ve(.22,.04,.05,q.gold,[0,.08,0]),Ve(.07,.7,.02,q.steel,[0,.45,0])]);a.position.set(0,-.38,.06),a.rotation.x=1.2,n.armR.add(a),n.weapon=a};const t=Rs(i);return t.userData.rig.scale.setScalar(1.15),t}function Wf(){const i=new fn,e=new fn;i.add(e);const t={};t.body=Vt([en(.17,.4,q.fur,[0,0,0],[Math.PI/2,0,0]),qt(.15,.03,q.red,[0,.03,.27],[0,0,0])]),t.body.position.set(0,.4,0),t.head=Vt([ge(.16,q.fur,[0,.08,.08]),en(.08,.12,q.furD,[0,.03,.22],[Math.PI/2,0,0]),ge(.035,q.black,[0,.06,.33]),ot(.06,.14,q.furD,[-.1,.24,.02],[0,0,.3]),ot(.06,.14,q.furD,[.1,.24,.02],[0,0,-.3]),...tr(.18,.13,.065,.8)]),t.head.position.set(0,.12,.3),t.body.add(t.head),t.tail=Vt([en(.035,.22,q.furD,[0,.1,0],[.6,0,0])]),t.tail.position.set(0,.06,-.35),t.body.add(t.tail);const n=()=>Vt([en(.05,.22,q.furD,[0,-.15,0]),ge(.06,q.furD,[0,-.3,.02],[1,.7,1.2])]);return t.legL=n(),t.legL.position.set(-.1,.36,.22),t.legR=n(),t.legR.position.set(.1,.36,.22),t.legL2=n(),t.legL2.position.set(-.1,.36,-.22),t.legR2=n(),t.legR2.position.set(.1,.36,-.22),e.add(t.body,t.legL,t.legR,t.legL2,t.legR2),i.userData.parts=t,i.userData.rig=e,i}function yd(i=0){if(Ln.make)return Ln.make("villager",{seed:typeof i=="number"?i:void 0});const e=[14205080,13131850,5933760,10141802,14721088],t=[8014370,3811866,14725200,10504736],n=e[i%e.length],s=t[i*3%t.length];return Rs({pants:6969928,boot:q.boot,sleeve:n,body:()=>[...vo(n,{flare:i%2?15261904:n,belt:q.leather,buckle:q.leather})],head:()=>[..._o(),i%2?tt($e(new Ai(.25,20,14,0,Math.PI*2,0,Math.PI*.5),s),[0,.24,-.02]):ge(.24,s,[0,.3,-.04],[1,.6,1]),...i%2?[en(.06,.25,s,[0,.08,-.15],[.3,0,0])]:[]]})}function W_(i){if(Ln.make)return Ln.make(i);const e={warden:{cloth:4876842,mantle:8018482,hat:"fur",weapon:"spear",scale:1.55},taxman:{cloth:8010394,mantle:16762938,hat:"tall",weapon:"bag",scale:1.7,fat:!0},gisborne:{cloth:3817034,mantle:6964264,hat:"horse",weapon:"sword",scale:1.65},sheriff:{cloth:2763316,mantle:11016746,hat:"sheriff",weapon:"sword",scale:1.6},prince:{cloth:6957722,mantle:12853306,hat:"crown",weapon:"scepter",scale:1.5,ermine:!0}}[i],t=Rs({pants:2763312,boot:q.black,sleeve:e.cloth,cuff:e.mantle,hand:q.leather,body:()=>[...vo(e.cloth,{flare:e.mantle,wide:e.fat?1.35:1,buckle:q.gold}),ot(.36,.25,e.mantle,[0,.42,-.04],[0,0,0],20),...e.ermine?[qt(.27,.075,16052458,[0,.4,0],[Math.PI/2,0,0]),...[0,1,2,3,4,5,6,7].map(n=>ge(.022,q.black,[Math.sin(n*.8)*.3,.42,Math.cos(n*.8)*.3],[1,1.6,1])),qt(.2,.03,q.gold,[0,.15,0],[Math.PI/2,0,0])]:[]],head:()=>{const n=[..._o(q.skinD)];return n.push(ge(.03,q.red,[-.075,.27,.2]),ge(.03,q.red,[.075,.27,.2])),i==="prince"?n.push(en(.014,.12,6961690,[-.06,.12,.215],[0,0,1.2]),en(.014,.12,6961690,[.06,.12,.215],[0,0,-1.2]),ot(.05,.1,6961690,[0,0,.17],[Math.PI+.4,0,0])):i!=="taxman"&&n.push(ge(.14,i==="sheriff"?2759184:6974058,[0,.07,.11],[1.1,.7,.8])),e.hat==="fur"&&n.push(Ce(.25,.26,.18,6965802,[0,.42,0]),ge(.25,6965802,[0,.5,0],[1,.4,1]),ot(.05,.16,15261904,[-.18,.62,0],[0,0,.5]),ot(.05,.16,15261904,[.18,.62,0],[0,0,-.5])),e.hat==="tall"&&n.push(Ce(.2,.22,.34,4856410,[0,.52,0]),Ce(.3,.3,.03,4856410,[0,.36,0]),qt(.205,.03,q.gold,[0,.42,0],[Math.PI/2,0,0])),e.hat==="horse"&&n.push(tt($e(new Ai(.27,20,14,0,Math.PI*2,0,Math.PI*.55),6964264),[0,.22,-.03]),ot(.05,.14,4860440,[-.15,.5,-.04]),ot(.05,.14,4860440,[.15,.5,-.04]),en(.05,.3,3810324,[0,.4,-.22],[1.2,0,0])),e.hat==="crown"&&n.push(tt($e(new li(.27,.24,.2,20,1,!0),q.gold),[.03,.43,0],[0,0,-.18]),...[0,1,2,3,4,5].map(s=>ot(.05,.14,q.gold,[.03+Math.sin(s*1.047)*.25-.05,.56+Math.sin(s*1.047)*.04,Math.cos(s*1.047)*.25],[0,0,-.18],4)),ge(.04,q.red,[.03,.43,.26]),ge(.032,3836671,[-.2,.47,.14]),ge(.032,2803818,[.24,.4,.14]),ge(.24,8002090,[.02,.42,0],[1,.35,1])),e.hat==="sheriff"&&n.push(Ce(.18,.24,.16,1710624,[0,.48,0]),Ce(.4,.4,.03,1710624,[0,.4,0],[.15,0,0]),en(.025,.3,q.red,[.18,.6,-.05],[.3,0,-.7]),ge(.04,q.gold,[0,.48,.18])),n},extra:n=>{let s;e.weapon==="spear"?s=Vt([Ce(.03,.03,1.8,q.wood,[0,.3,0]),ot(.08,.3,q.steel,[0,1.35,0],[0,0,0],4)]):e.weapon==="scepter"?s=Vt([Ce(.025,.025,.9,q.gold,[0,.3,0]),ge(.09,q.red,[0,.78,0]),qt(.09,.02,q.gold,[0,.72,0],[Math.PI/2,0,0]),ot(.04,.12,q.gold,[0,.9,0],[0,0,0],4)]):e.weapon==="bag"?s=Vt([ge(.2,13148256,[0,-.15,0],[1,1.1,1]),ge(.06,q.gold,[0,.05,0]),Ce(.06,.08,.06,10517056,[0,.02,0])]):(s=Vt([Ce(.03,.03,.18,q.black,[0,0,0]),Ve(.3,.05,.06,i==="sheriff"?q.gold:q.red,[0,.1,0]),Ve(.09,.95,.025,14673648,[0,.6,0])]),s.rotation.x=1.2),s.position.set(0,-.38,.06),n.armR.add(s),n.weapon=s;const a=Vt([Ve(.5,.75,.04,e.mantle,[0,-.37,0],[0,0,0],.02)]);a.position.set(0,.42,-.2),a.rotation.x=.12,n.body.add(a),n.cape=a}});return t.userData.rig.scale.setScalar(e.scale),t}function cc(i){if(Ln.make&&["john","marian","tuck"].includes(i))return Ln.make(i);if(i==="hamster")return q_();if(i==="wolf"){const n=Wf();return n.traverse(s=>{if(s.isMesh){const a=s.geometry.attributes.color;for(let r=0;r<a.count;r++){const o=a.getX(r),l=a.getY(r),c=a.getZ(r),h=(o+l+c)/3;o>l*1.1&&a.setXYZ(r,h*.95,h,h*1.08)}}}),n.userData.rig.scale.setScalar(1.15),n}const e={john:{cloth:9075258,hat:6973994,beard:5913114,scale:1.22},tuck:{cloth:8020552,hat:null,beard:null,scale:1.12,bald:!0,fat:!0},will:{cloth:13777466,hat:10100254,beard:null,scale:1},marian:{cloth:3836600,hat:null,beard:null,scale:1,hair:14184490,crown:!0},alan:{cloth:9063096,hat:5909114,beard:null,scale:1},much:{cloth:14733480,hat:12099696,beard:null,scale:.95}}[i],t=Rs({pants:5916210,boot:q.boot,sleeve:e.cloth,body:()=>[...vo(e.cloth,{flare:e.crown?2779800:e.cloth,wide:e.fat?1.3:1}),...i==="much"?[ge(.2,15788240,[0,.3,-.24])]:[]],head:()=>{const n=[..._o()];return e.beard&&n.push(ge(.15,e.beard,[0,.07,.1],[1.1,.75,.8]),...tr(.205,.23)),e.bald&&n.push(qt(.22,.05,9071178,[0,.22,-.02],[Math.PI/2+.3,0,0])),e.hair&&n.push(tt($e(new Ai(.26,20,14,0,Math.PI*2,0,Math.PI*.55),e.hair),[0,.23,-.02]),en(.11,.3,e.hair,[0,.05,-.14],[.2,0,0])),e.crown&&n.push(Ce(.12,.13,.07,q.gold,[0,.47,0]),ot(.025,.06,q.gold,[0,.53,.11]),ot(.025,.06,q.gold,[.1,.53,.04]),ot(.025,.06,q.gold,[-.1,.53,.04]),ge(.02,q.red,[0,.48,.13])),e.hat&&n.push(tt($e(new Ai(.255,20,14,0,Math.PI*2,0,Math.PI*.5),e.hat),[0,.24,-.02]),ot(.12,.22,e.hat,[0,.46,-.1],[-.9,0,0])),n},extra:n=>{if(i==="john"){const s=Vt([Ce(.03,.03,1.8,q.woodD,[0,.25,0])]);s.position.set(0,-.38,.06),n.armR.add(s),n.weapon=s}if(i==="will"){const s=Vt([Ce(.015,.015,.08,q.leather,[0,0,0]),ot(.03,.2,q.steel,[0,.14,0],[0,0,0],4)]);s.position.set(0,-.38,.06),s.rotation.x=1.4,n.armR.add(s)}if(i==="tuck"){const s=Vt([Ce(.07,.06,.14,q.woodL,[0,0,0]),ge(.07,q.white,[0,.07,0],[1,.5,1])]);s.position.set(0,-.4,.08),n.armR.add(s)}if(i==="alan"){const s=Vt([ge(.13,q.woodL,[0,0,0],[1,1.2,.5]),Ce(.02,.02,.35,q.woodD,[0,.28,0]),ge(.035,q.black,[0,0,.065])]);s.position.set(.05,-.35,.16),s.rotation.z=.8,n.armR.add(s)}if(i==="marian"){const s=Vt([$e(new er(new Qa(new B(0,.38,0),new B(0,0,.24),new B(0,-.38,0)),16,.016,5),15786176)]);s.position.set(0,-.36,.05),n.armL.add(s)}}});return t.userData.rig.scale.setScalar(e.scale),t}function q_(){const i=new fn,e=new fn;i.add(e);const t={};t.body=Vt([ge(.26,14719568,[0,.24,0],[1,.95,1.15]),ge(.19,16445148,[0,.18,.12],[1,.9,.9]),tt($e(new Bn(.16,3),6993978),[-.26,.36,-.05],[0,-1.2,.4]),tt($e(new Bn(.16,3),6993978),[.26,.36,-.05],[0,1.2,-.4]),ot(.06,.25,6993978,[0,.18,-.36],[-1.9,0,0]),ot(.04,.08,9099354,[0,.3,-.18],[-.5,0,0]),ot(.04,.08,9099354,[0,.36,-.06],[-.3,0,0])]),t.head=Vt([ge(.2,14719568,[0,.12,0]),ge(.11,16445148,[0,.06,.12],[1.2,.8,.8]),ge(.03,16747162,[0,.1,.2]),...tr(.15,.15,.08,1.05),ge(.06,15247482,[-.15,.26,0]),ge(.06,15247482,[.15,.26,0]),ot(.035,.12,16773312,[-.09,.32,-.03],[-.3,0,.3]),ot(.035,.12,16773312,[.09,.32,-.03],[-.3,0,-.3])]),t.head.position.set(0,.4,.12),t.body.add(t.head);const n=()=>Vt([ge(.06,14190666,[0,-.03,.02],[1,.7,1.3])]);return t.legL=n(),t.legL.position.set(-.12,.05,.1),t.legR=n(),t.legR.position.set(.12,.05,.1),e.add(t.body,t.legL,t.legR),i.userData.parts=t,i.userData.rig=e,i.userData.small=!0,i}function wd(){return Lt([Ce(.018,.018,.75,q.woodL,[0,0,0],[Math.PI/2,0,0],6),ot(.045,.13,q.steel,[0,0,.42],[Math.PI/2,0,0],4),tt($e(new Nn(.06,.14),q.red),[0,.03,-.3],[0,Math.PI/2,0]),tt($e(new Nn(.06,.14),q.white),[0,-.03,-.3],[0,Math.PI/2,0])])}function X_(){return Lt([Ce(.02,.02,.45,q.woodD,[0,0,0],[Math.PI/2,0,0],6),ot(.04,.1,q.steelD,[0,0,.27],[Math.PI/2,0,0],4),tt($e(new Nn(.06,.1),q.teal),[0,.03,-.18],[0,Math.PI/2,0])])}function K_(){return Lt([tt($e(new li(.12,.12,.035,18),q.gold),[0,0,0],[Math.PI/2,0,0]),tt($e(new li(.075,.075,.045,18),16771216),[0,0,0],[Math.PI/2,0,0])])}function j_(){return Lt([ge(.1,q.red,[-.07,.05,0]),ge(.1,q.red,[.07,.05,0]),ot(.14,.2,q.red,[0,-.08,0],[Math.PI,0,0],16),ge(.03,16756912,[-.08,.1,.08])])}function ho(i,e,t){i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=z_(i,1e-4);const n=Mi(t),s=i.attributes.position,a=new Map;for(let r=0;r<s.count;r++){const o=`${s.getX(r).toFixed(3)},${s.getY(r).toFixed(3)},${s.getZ(r).toFixed(3)}`;let l=a.get(o);l==null&&(l=1+(n()-.5)*e,a.set(o,l)),s.setXYZ(r,s.getX(r)*l,s.getY(r)*l,s.getZ(r)*l)}return i.computeVertexNormals(),i}function J_(i,e,t=null){const n=Mi(e),s=[],a=t==null?void 0:t.snow;if(i==="pine"){const r=(t==null?void 0:t.pine)||[3046994,4102754];s.push(Ce(.13,.2,1.2,q.bark,[0,.6,0]));for(let o=0;o<4;o++){const l=1+o*.62,c=1.05-o*.22;s.push(tt($e(new As(c,1,14),r[o%2],{grad:.3}),[0,l+.45,0])),a&&s.push(tt($e(new As(c*.6,.42,14),16777215),[0,l+.72,0]))}}else{const r=t?t.leaves[i==="autumn"?1:0]:[4892730,7130186,3836464],o=1.3+n()*.5;if(s.push(Ce(.12,.2,o,q.bark,[0,o/2,0],[0,0,(n()-.5)*.1])),s.push(Ce(.05,.09,.6,q.bark,[.22,o*.8,0],[0,0,-.8])),a&&i==="autumn"){for(let l=0;l<5;l++){const c=n()*6.28;s.push(Ce(.03,.06,.8,q.bark,[Math.cos(c)*.25,o+.25,Math.sin(c)*.25],[Math.sin(c)*.7,0,-Math.cos(c)*.7]))}s.push(ge(.25,16777215,[0,o+.05,0],[1.3,.4,1.3]))}else{const l=4+Math.floor(n()*3);for(let c=0;c<l;c++){const h=n()*6.28,d=c===0?0:.35+n()*.35,f=c===0?.85:.5+n()*.3,p=ho(new ds(f,3),.12,e+c);s.push(tt($e(p,r[c%3],{gradColor:r[1]}),[Math.cos(h)*d,o+.55+n()*.35+(c===0?.15:0),Math.sin(h)*d],[0,0,0],[1,.88,1]))}a&&s.push(ge(.6,16777215,[0,o+1.05,0],[1.2,.35,1.2]))}}return Lt(s)}function Or(i,e=!0,t=null){const n=Mi(i),s=[],a=t?t.leaves[0]:[4892730,7130186,3836464],r=t!=null&&t.snow?16777215:a[1],o=t!=null&&t.snow?3832408:(t==null?void 0:t.id)==="autumn"?10127920:a[0];for(let l=0;l<5;l++){const c=n()*6.28,h=l?.35:0;s.push(tt($e(ho(new ds(l?.38:.5,2),.15,i+l),o,{gradColor:r}),[Math.cos(c)*h,.35+n()*.1,Math.sin(c)*h]))}if(e&&!(t!=null&&t.snow))for(let l=0;l<7;l++){const c=n()*6.28;s.push(ge(.05,q.red,[Math.cos(c)*.55,.35+n()*.35,Math.sin(c)*.55],[1,1,1],8))}return Lt(s)}function Y_(i,e=!1,t=!1){const n=e?.75:.45,s=tt(ho(new ds(n,2),.3,i),[0,n*.45,0],[0,0,0],[1.15,.75,1]),a=[$e(s,q.stone1,{gradColor:t?16777215:q.stone3})];return t||a.push(tt($e(ho(new ds(n*.5,1),.2,i+3),5941311),[n*.2,n*.9,0],[0,0,0],[1.3,.35,1.1])),Lt(a)}function $_(){return Lt([Ce(.26,.26,2.4,q.bark,[0,.26,0],[0,0,Math.PI/2],14),tt($e(new Bn(.24,14),q.woodL),[1.205,.26,0],[0,Math.PI/2,0]),tt($e(new Bn(.24,14),q.woodL),[-1.205,.26,0],[0,-Math.PI/2,0]),ge(.12,5941311,[-.4,.5,0],[1.6,.5,1]),Ce(.02,.03,.12,q.white,[.4,.55,.05]),ge(.07,q.red,[.4,.62,.05],[1,.6,1])])}function Z_(i,e){const t=Mi(e),n=[];if(i==="flowers")for(let s=0;s<5;s++){const a=(t()-.5)*.7,r=(t()-.5)*.7;n.push(Ce(.012,.012,.2,3836464,[a,.1,r],[0,0,0],4),ge(.05,[q.flowerY,q.flowerR,q.flowerW,q.flowerB][Math.floor(t()*4)],[a,.21,r],[1,.6,1],8))}else if(i==="tuft")for(let s=0;s<6;s++){const a=t()*6.28;n.push(ot(.035,.28+t()*.15,t()<.5?4892730:7130186,[Math.cos(a)*.1,.14,Math.sin(a)*.1],[Math.sin(a)*.3,0,-Math.cos(a)*.3],4))}else if(i==="mushroom")n.push(Ce(.04,.05,.14,q.white,[0,.07,0],[0,0,0],8),tt($e(new Ai(.11,12,8,0,Math.PI*2,0,Math.PI/2),q.red),[0,.13,0]),ge(.02,q.white,[.05,.2,.04]));else if(i==="pebbles")for(let s=0;s<4;s++)n.push(ge(.06+t()*.04,t()<.5?q.stone2:q.stone3,[(t()-.5)*.6,.02,(t()-.5)*.6],[1,.5,1],8));else if(i==="wheat")for(let s=0;s<8;s++){const a=(t()-.5)*.5,r=(t()-.5)*.5;n.push(Ce(.01,.01,.4,13152330,[a,.2,r],[0,0,0],4),en(.025,.06,15255642,[a,.42,r]))}else if(i==="leafpile")for(let s=0;s<10;s++)n.push(ge(.07,[14715434,15905850,13127722][s%3],[(t()-.5)*.7,.02,(t()-.5)*.7],[1,.25,.7],8));else if(i==="snowpile")n.push(ge(.35,16777215,[0,0,0],[1.3,.4,1]));else if(i==="icicle")for(let s=0;s<4;s++)n.push(ot(.05,.25+t()*.2,13627135,[(t()-.5)*.4,.15,(t()-.5)*.4],[0,0,0],6));return Lt(n.length?n:[ge(.01,0,[0,-1,0])])}function cn(i){if(i==="crate")return Lt([Ve(.75,.75,.75,q.wood,[0,.375,0],[0,0,0],.06),Ve(.8,.1,.8,q.woodD,[0,.7,0]),Ve(.8,.1,.8,q.woodD,[0,.05,0]),Ve(.1,.9,.06,q.woodD,[0,.38,.39],[0,0,.75])]);if(i==="barrel"){const e=[];for(let t=0;t<=10;t++){const n=t/10;e.push(new ke(.3+Math.sin(n*Math.PI)*.07,n*.9))}return Lt([$e(new Hl(e,16),q.wood),qt(.35,.025,q.steelD,[0,.2,0],[Math.PI/2,0,0]),qt(.35,.025,q.steelD,[0,.7,0],[Math.PI/2,0,0]),tt($e(new Bn(.3,16),q.woodD),[0,.9,0],[-Math.PI/2,0,0])])}if(i==="tent"){const e=new As(1.4,1.9,4,1);return Lt([tt($e(e,q.canvas,{gradColor:q.canvasR}),[0,.95,0],[0,Math.PI/4,0],[1,1,.8]),tt($e(new Bn(.35,3),3811866),[0,.35,.58],[0,0,Math.PI/2-Math.PI/2],[1,1.2,1]),Ce(.03,.03,.5,q.woodD,[0,2,0]),tt($e(new Nn(.35,.22),q.blue),[.18,2.1,0])])}if(i==="wagon"){const e=(t,n)=>qt(.38,.06,q.woodD,[t,.4,n],[0,Math.PI/2,0]);return Lt([Ve(1.4,.15,2.6,q.wood,[0,.55,0]),Ve(.1,.4,2.6,q.woodD,[-.7,.8,0]),Ve(.1,.4,2.6,q.woodD,[.7,.8,0]),e(-.78,-.85),e(.78,-.85),e(-.78,.85),e(.78,.85),Ve(.8,.5,.7,q.woodL,[0,.95,-.6]),Ve(.82,.08,.72,q.gold,[0,1.22,-.6]),ge(.3,14731408,[.1,.9,.5]),Ce(.05,.05,1.2,q.woodD,[0,.5,1.8],[Math.PI/2,0,0])])}if(i==="campfire"){const e=[];for(let t=0;t<9;t++){const n=t/9*Math.PI*2;e.push(ge(.13,t%2?q.stone1:q.stone2,[Math.cos(n)*.5,.06,Math.sin(n)*.5],[1,.7,1],10))}return e.push(Ce(.07,.07,.8,q.bark,[0,.12,0],[0,.6,Math.PI/2]),Ce(.07,.07,.8,q.bark,[0,.15,0],[0,-.6,Math.PI/2])),Lt(e)}if(i==="flame")return Lt([ot(.25,.6,16742944,[0,.35,0],[0,0,0],10),ot(.15,.45,16764992,[0,.33,.02],[0,0,0],10)]);if(i==="chest")return Lt([Ve(.9,.5,.6,q.woodD,[0,.25,0]),tt($e(new li(.3,.3,.9,16,1,!1,0,Math.PI),q.wood),[0,.5,0],[0,0,Math.PI/2]),Ve(.08,.85,.64,q.gold,[-.35,.42,0]),Ve(.08,.85,.64,q.gold,[.35,.42,0]),Ve(.14,.16,.06,q.gold,[0,.45,.31])]);if(i==="fence")return Lt([Ce(.06,.06,.9,q.woodD,[-.9,.45,0]),Ce(.06,.06,.9,q.woodD,[.9,.45,0]),Ve(1.9,.1,.06,q.wood,[0,.35,0]),Ve(1.9,.1,.06,q.wood,[0,.7,0])]);if(i==="stump")return Lt([Ce(.3,.36,.4,q.bark,[0,.2,0]),tt($e(new Bn(.3,16),q.woodL),[0,.401,0],[-Math.PI/2,0,0])]);if(i==="torch")return Lt([Ce(.04,.05,1.3,q.woodD,[0,.65,0]),Ce(.09,.06,.12,q.steelD,[0,1.32,0])]);if(i==="pillory")return Lt([Ve(.14,1.5,.14,q.woodD,[-.7,.75,0]),Ve(.14,1.5,.14,q.woodD,[.7,.75,0]),Ve(1.7,.25,.18,q.wood,[0,1.3,0])]);if(i==="banner")return Lt([Ce(.04,.05,2.8,q.woodD,[0,1.4,0]),Ve(.7,1,.04,q.blue,[.38,2.15,0]),ge(.12,q.gold,[.38,2.2,.04],[1,1,.3])]);if(i==="wall"){const e=[];for(let t=0;t<4;t++)for(let n=0;n<3;n++)e.push(Ve(.66,.6,.7,(n+t)%3?q.stone1:q.stone2,[n*.68-.68+t%2*.2,.3+t*.62,0],[0,0,0],.08));for(let t=0;t<3;t++)t%2===0&&e.push(Ve(.5,.4,.7,q.stone3,[t*.68-.68,2.7,0],[0,0,0],.08));return Lt(e)}return Lt(i==="tower"?[Ce(1,1.1,4.4,q.stone1,[0,2.2,0],[0,0,0],18),Ce(1.2,1.2,.35,q.stone3,[0,4.5,0],[0,0,0],18),ot(1.25,1.6,3824296,[0,5.5,0],[0,0,0],18),Ce(.03,.03,.8,q.woodD,[0,6.6,0]),tt($e(new Nn(.5,.3),q.red),[.25,6.85,0])]:[ge(.1,16711935,[0,0,0])])}function Q_(){return Lt([Ve(.5,2.3,.6,q.stone1,[-1.05,1.15,0],[0,0,0],.08),Ve(.5,2.3,.6,q.stone1,[1.05,1.15,0],[0,0,0],.08),tt($e(new fs(1.05,.25,8,20,Math.PI),q.stone3),[0,2.25,0]),Ve(.36,.36,.65,q.gold,[0,3.35,0],[0,0,Math.PI/4],.05)])}function ev(){const i=[];for(let e=-3;e<=3;e++)i.push(Ce(.04,.04,2.6,q.steelD,[e*.28,1.3,0],[0,0,0],6));return i.push(Ve(2,.08,.08,q.steelD,[0,.8,0]),Ve(2,.08,.08,q.steelD,[0,1.9,0])),Lt(i)}function tv(i,e){const t=[],n={herb:5941311,smith:6975098,tavern:13127738,market:3832528,chapel:9067208,hall:14196800}[i]||13127738;if(e<=0)return t.push(Ve(1.6,.5,.25,q.stone2,[0,.25,-.7],[0,0,0],.06),Ve(.25,.8,1.2,q.stone1,[-.8,.4,-.1],[0,0,.1],.06),Ve(.7,.3,.25,q.stone2,[.6,.15,-.7],[0,0,0],.06)),t.push(Ce(.05,.05,1.2,q.woodD,[.6,.6,.4],[0,0,.4]),tt($e(new Nn(1.2,.9),q.canvas),[.2,.7,.2],[-.6,.2,.2])),Lt(t);const s=1.5+e*.35,a=1.3+e*.25,r=1+e*.3;if(t.push(Ve(s+.2,.25,a+.2,q.stone2,[0,.12,0],[0,0,0],.08)),t.push(Ve(s,r,a,e>=2?15918276:q.woodL,[0,.25+r/2,0],[0,0,0],.06)),e>=2)for(const l of[-s/2+.06,s/2-.06])t.push(Ve(.12,r,a+.04,q.woodD,[l,.25+r/2,0]));t.push(Ve(.42,.7,.08,q.woodD,[0,.6,a/2+.02],[0,0,0],.04),ge(.035,q.gold,[.12,.6,a/2+.07])),t.push(Ve(.34,.3,.06,16765802,[-s/2+.38,.25+r*.62,a/2+.01]),Ve(.34,.3,.06,16765802,[s/2-.38,.25+r*.62,a/2+.01]));const o=new li(0,(a/2+.3)*1.18,s+.45,4,1);if(t.push(tt($e(o,n,{gradColor:new Be(n).multiplyScalar(1.3).getHex()}),[0,.25+r+.42,0],[0,0,Math.PI/2],[1,1,1])),e>=2&&t.push(Ve(.28,.7,.28,q.stone1,[s/3,.25+r+.65,-a/5])),i==="smith"&&t.push(Ve(.5,.35,.3,q.darkSteel,[s/2+.45,.35,.3]),Ve(.7,.12,.25,q.darkSteel,[s/2+.45,.58,.3])),i==="tavern"&&t.push(Ce(.02,.02,.5,q.woodD,[-s/2-.25,.25+r*.8,a/2],[0,0,Math.PI/2]),Ve(.35,.28,.04,q.woodL,[-s/2-.42,.25+r*.65,a/2]),Ce(.3,.3,.5,q.wood,[s/2+.35,.3,.4],[Math.PI/2,0,0])),i==="herb")for(let l=0;l<6;l++)t.push(ge(.14,l%2?5941311:9099354,[-s/2-.25+l%3*.25,.14,a/2+.25+Math.floor(l/3)*.25],[1,.8,1],10));return i==="market"&&t.push(tt($e(new As(.9,.5,4),15786176,{gradColor:q.red}),[s/2+.75,1.3,.4],[0,Math.PI/4,0]),Ce(.04,.04,1.1,q.woodD,[s/2+.75,.55,.4]),Ve(.9,.3,.6,q.wood,[s/2+.75,.4,.4]),ge(.12,q.red,[s/2+.6,.6,.4]),ge(.12,q.gold,[s/2+.85,.6,.45])),i==="chapel"&&t.push(Ve(.6,1.2+e*.3,.6,15918276,[0,.25+r+.4+e*.15,-a/2+.3]),ot(.48,.8,n,[0,.25+r+1.45+e*.3,-a/2+.3],[0,Math.PI/4,0],4),ge(.1,q.gold,[0,.25+r+.9+e*.2,-a/2+.62])),i==="hall"&&t.push(Ce(.03,.03,1.2,q.woodD,[0,.25+r+1.2,0]),tt($e(new Nn(.6,.38),q.robin),[.3,.25+r+1.6,0])),e>=3&&t.push(Ve(.6,.06,.4,q.gold,[0,.25+r+.02,a/2+.05])),Lt(t)}const In=22,Tn=28,Td={fight:{icon:"⚔️",name:"Kampf",color:"#e8e0d0"},elite:{icon:"💀",name:"Elite",color:"#ff7a5a"},treasure:{icon:"🗝️",name:"Schatz",color:"#ffd04a"},camp:{icon:"🔥",name:"Rast",color:"#ffae5a"},merchant:{icon:"🪙",name:"Händler",color:"#7fe0a0"},rescue:{icon:"⛓️",name:"Befreiung",color:"#9fd0ff"},boss:{icon:"👑",name:"Gisborne",color:"#ff4a4a"}};function nv(i){return i>=7?"castle":i>=4?"road":"forest"}const Ed={};function fl(i,e){return Ed[i]||(Ed[i]=e())}function lc(i,e){return Math.sin(i*.37+e*.13)*.5+Math.sin(i*.11-e*.29+1.3)*.5}function iv(i,e,t,n){const s=n.floor,a=n.path,r=In+36,o=Tn+44,l=new Nn(r,o,92,112);l.rotateX(-Math.PI/2);const c=l.attributes.position,h=new Float32Array(c.count*3),d=new Be,f=new Be,p=(M,x)=>{let m=9;for(const S of t){const C=S.x1-S.x0,y=S.z1-S.z0,E=C*C+y*y||1;let A=((M-S.x0)*C+(x-S.z0)*y)/E;A=Math.max(0,Math.min(1,A)),m=Math.min(m,Math.hypot(M-(S.x0+A*C),x-(S.z0+A*y))-S.w-lc(M*2,x*2)*.25)}return m};for(let M=0;M<c.count;M++){const x=c.getX(M),m=c.getZ(M),S=lc(x,m)*.6+lc(x*2.7+3,m*2.3)*.4,C=Math.abs(x)<In/2-.6&&Math.abs(m)<Tn/2-.6;if(i==="castle"&&C){const E=Math.floor(x/1.2+100),A=Math.floor(m/1.2+100);d.set((E+A)%2?11843778:10659506),d.multiplyScalar(.94+(E*7+A*13)%5*.02),n.snow&&S>.2&&d.lerp(f.set(16777215),.6)}else d.set(s[1]).lerp(f.set(s[0]),.5+S*.5),S>.55&&d.lerp(f.set(s[2]),(S-.55)*2),S<-.45&&d.lerp(f.set(s[3]),(-.45-S)*2);const y=p(x,m);y<.5&&d.lerp(f.set(a[1]).lerp(new Be(a[2]),.5+S*.5),Math.min(1,(.5-y)*1.6)),C||c.setY(M,Math.max(0,(Math.abs(x)-In/2)*.04+(Math.abs(m)-Tn/2)*.03)*(.5+S*.5)),h[M*3]=d.r,h[M*3+1]=d.g,h[M*3+2]=d.b}l.setAttribute("color",new mn(h,3)),l.deleteAttribute("uv"),l.computeVertexNormals();const g=new gt(l,za({vertexColors:!0,color:12897460}));return g.receiveShadow=!0,g}class sv{constructor(){this.items=new Map}add(e,t,n,s,a,r=0,o=1,l=!0){this.items.has(e)||this.items.set(e,{geo:fl(e,t),list:[],shadow:l}),this.items.get(e).list.push([n,s,a,r,o])}build(e){const t=new st,n=new un,s=new $n,a=new B,r=new B;for(const[o,l]of this.items){const c=new Gi(l.geo,nn,l.list.length);l.list.forEach(([h,d,f,p,g],M)=>{s.set(0,p,0),n.setFromEuler(s),a.set(h,d,f),r.set(g,g,g),t.compose(a,n,r),c.setMatrixAt(M,t)}),c.castShadow=l.shadow,c.receiveShadow=!0,c.name=o,e.add(c),/^(decor|flowers|tuft|pebbles|wheat|leafpile|snowpile|icicle|mushroom)/.test(o)||Hi(c)}}}function Ad(i,e,t,n,s={}){const a=Mi(t),r=n.id,o=nv(e),l=new fn,c=[],h=[],d=[],f=[],p=new sv,g=In,M=Tn,x={x:0,z:M/2-2},m=i==="boss"?0:e>=9?1:2+(a()<.35?1:0),S=[];for(let R=0;R<m;R++)S.push({x:(R-(m-1)/2)*7,z:-M/2+.6});const C=S.map(R=>({x0:x.x,z0:M/2+3,x1:R.x,z1:R.z-2,w:o==="road"?1.6:.9}));o==="road"&&C.push({x0:-g/2-3,z0:(a()-.5)*6,x1:g/2+3,z1:(a()-.5)*6,w:1.8}),i==="boss"&&C.push({x0:0,z0:M/2+3,x1:0,z1:-M/2,w:2.5}),l.add(iv(o,a,C,n));const y=[{x:x.x,z:x.z,r:2.6},...S.map(R=>({x:R.x,z:R.z+1.2,r:2.4}))],E=(R,N,F)=>Math.abs(R)<g/2-F&&Math.abs(N)<M/2-F&&y.every(z=>Math.hypot(z.x-R,z.z-N)>z.r+F),A=(R,N,F)=>y.push({x:R,z:N,r:F}),I=(R,N=-M/2+2,F=M/2-2,z=60)=>{for(let L=0;L<z;L++){const G=(a()-.5)*(g-2*R-1),U=N+a()*(F-N);if(E(G,U,R))return{x:G,z:U}}return null},w=o==="forest"?["oak","autumn","pine"]:o==="road"?["autumn","oak","pine"]:["pine","oak"],D=R=>`tree_${R}_${Math.floor(a()*2)}_${r}`,O=R=>()=>{const[,N,F]=R.split("_");return J_(N,N.length*31+ +F*97|0,n)};if(o==="castle"){for(let R=-g/2-1;R<g/2+1;R+=2)S.some(F=>Math.abs(F.x-R-1)<1.6)||p.add("wall",()=>cn("wall"),R,0,-M/2-.2,0,1);for(let R=-M/2;R<M/2;R+=2)p.add("wall",()=>cn("wall"),-g/2-.4,0,R,-Math.PI/2,1),p.add("wall",()=>cn("wall"),g/2+.4,0,R+2,Math.PI/2,1);for(const[R,N]of[[-g/2,-M/2],[g/2,-M/2],[-g/2,M/2-2],[g/2,M/2-2]])p.add("tower",()=>cn("tower"),R,0,N,0,1);for(let R=0;R<14;R++){const N=`sbush_${R%3}_${r}`;p.add(N,()=>Or(R%3*13+5,!1,n),(a()-.5)*(g+8),0,M/2+1+a()*3,a()*6,1.2)}}else{const R=[];for(let N=-g/2-1;N<=g/2+1;N+=1.6)R.push([N,-M/2-.8-a()*1.5]),R.push([N,M/2+.8+a()*1.5]),R.push([N+.8,-M/2-3-a()*2]);for(let N=-M/2;N<=M/2;N+=1.6)R.push([-g/2-.8-a()*1.5,N]),R.push([g/2+.8+a()*1.5,N]),R.push([-g/2-3.2-a()*2,N+.8]),R.push([g/2+3.2+a()*2,N+.8]);for(let N=-g/2-10;N<=g/2+10;N+=2.3)for(let F=-M/2-9;F<=M/2+13;F+=2.3)Math.abs(N)<g/2+3.2&&F>-M/2-3.5&&F<M/2+3.2||R.push([N+(a()-.5)*1.4,F+(a()-.5)*1.4]);for(const[N,F]of R){if(S.some(L=>Math.abs(L.x-N)<2.2&&F<0)||Math.abs(N)<2.2&&F>0||o==="road"&&C[C.length-1]&&Math.abs(F-(C[C.length-1].z0+C[C.length-1].z1)/2)<1.8&&Math.abs(N)>g/2)continue;if(F>M/2-1){const L=`sbush_${Math.floor(a()*3)}_${r}`;p.add(L,()=>Or(+L.split("_")[1]*13+5,!1,n),N,0,F,a()*6,1.1+a()*.5);continue}const z=D(w[Math.floor(a()*w.length)]);p.add(z,O(z),N,0,F,a()*6,.9+a()*.4)}}c.push({kind:"box",x0:-g/2-5,z0:-M/2-5,x1:-g/2,z1:M/2+5,arrows:!0}),c.push({kind:"box",x0:g/2,z0:-M/2-5,x1:g/2+5,z1:M/2+5,arrows:!0}),c.push({kind:"box",x0:-g/2-5,z0:M/2,x1:g/2+5,z1:M/2+5,arrows:!0}),c.push({kind:"box",x0:-g/2-5,z0:-M/2-5,x1:g/2+5,z1:-M/2,arrows:!0,gateWall:!0});for(const R of S){const N=new gt(fl("gate",()=>Q_()),nn);N.castShadow=!0,N.receiveShadow=!0,Hi(N),N.position.set(R.x,0,R.z-.4),l.add(N);const F=new gt(fl("bars",()=>ev()),nn);F.position.set(R.x,0,R.z-.4),l.add(F),R.bars=F,R.mesh=N}const W=i==="boss"?6:9+Math.floor(a()*5);for(let R=0;R<W;R++){const N=a();if(o==="castle"&&N<.35){const F=I(.8);if(!F)continue;A(F.x,F.z,1.2);const z=a()<.5?"crate":"barrel";p.add(z,()=>cn(z),F.x,0,F.z,a()*6,1),c.push({kind:"circle",x:F.x,z:F.z,r:.5,arrows:!0})}else if(N<.4){const F=I(.9);if(!F)continue;A(F.x,F.z,1.4);const z=D(w[Math.floor(a()*w.length)]);p.add(z,O(z),F.x,0,F.z,a()*6,.85+a()*.3),c.push({kind:"circle",x:F.x,z:F.z,r:.45,arrows:!0})}else if(N<.62){const F=a()<.4,z=I(F?1.1:.7);if(!z)continue;A(z.x,z.z,F?1.6:1.1);const L=Math.floor(a()*2),G=`rock_${F?1:0}_${L}_${r}`;p.add(G,()=>Y_(F?11+L:7+L*5,F,!!n.snow),z.x,0,z.z,a()*6,1),c.push({kind:"circle",x:z.x,z:z.z,r:F?.85:.5,arrows:!0})}else if(N<.74){const F=I(1.4);if(!F)continue;A(F.x,F.z,1.6);const z=a()<.5?0:Math.PI/2;p.add("log",()=>$_(),F.x,0,F.z,z,1);const L=z?.35:1.25,G=z?1.25:.35;c.push({kind:"box",x0:F.x-L,z0:F.z-G,x1:F.x+L,z1:F.z+G,arrows:!1,low:!0})}else{const F=I(1);if(!F)continue;A(F.x,F.z,1.3),p.add(`bush_${R%2}_${r}`,()=>Or(R%2?21:37,!0,n),F.x,0,F.z,a()*6,1),h.push({x:F.x,z:F.z,r:1})}}for(let R=0;R<3&&i!=="boss";R++){const N=I(1,-2,M/2-4);N&&(A(N.x,N.z,1.3),p.add(`bush_${R%2}_${r}`,()=>Or(R%2?21:37,!0,n),N.x,0,N.z,a()*6,1),h.push({x:N.x,z:N.z,r:1}))}if(o==="road"){for(let N=0;N<2;N++){const F=I(1.6,-M/2+4,4);F&&(A(F.x,F.z,2.2),p.add("tent",()=>cn("tent"),F.x,0,F.z,(a()-.5)*.6,1),c.push({kind:"box",x0:F.x-1.3,z0:F.z-1,x1:F.x+1.3,z1:F.z+1,arrows:!0}))}const R=I(1.8,-M/2+4,2);R&&(A(R.x,R.z,2.2),p.add("wagon",()=>cn("wagon"),R.x,0,R.z,Math.PI/2,1),c.push({kind:"box",x0:R.x-1.5,z0:R.z-.85,x1:R.x+1.5,z1:R.z+.85,arrows:!0}))}const X=o==="castle"?n.snow?["snowpile","pebbles"]:["pebbles","tuft"]:n.decor;for(let R=0;R<34;R++){const N=X[Math.floor(a()*X.length)],F=`decor_${N}_${R%3}`;N==="tuft"&&n.snow||p.add(F,()=>Z_(N,R%3+5),(a()-.5)*g,0,(a()-.5)*M,a()*6,1,!1)}if(o==="castle")for(let R=0;R<4;R++){const N=(R%2?1:-1)*(g/2-1.2),F=(R<2?-1:1)*M/4;p.add("banner",()=>cn("banner"),N,0,F,0,1)}const Y=[];if(i==="camp"){A(0,0,3),p.add("campfire",()=>cn("campfire"),0,0,0,0,1),f.push({kind:"campfire",x:0,z:0});for(const[R,N]of[[-1.6,.8],[1.5,-.9]])p.add("stump",()=>cn("stump"),R,0,N,0,1)}else if(i==="treasure")A(0,-2,2.5),f.push({kind:"chest",x:0,z:-2});else if(i==="merchant"){A(0,-3,4),p.add("tent",()=>cn("tent"),0,0,-6,0,1),c.push({kind:"box",x0:-1.3,z0:-7,x1:1.3,z1:-5,arrows:!0});for(let R=0;R<3;R++)f.push({kind:"pedestal",x:(R-1)*2.6,z:-2.5,slot:R})}else if(i==="rescue"){const R={x:(a()-.5)*6,z:-M/2+6};A(R.x,R.z,2.5),p.add("pillory",()=>cn("pillory"),R.x,0,R.z,0,1),f.push({kind:"prisoner",x:R.x,z:R.z+.5,companion:s.prisoner||null})}if(["fight","elite","rescue","treasure"].includes(i)){const R=e+n.diff*2.5;let N=(i==="treasure"?1.5:3)+R*1.1+(i==="elite"?4+R*.4:0);const z=[{k:"guard",c:1,min:1},{k:"crossbow",c:1.3,min:1},{k:"hound",c:.8,min:2},{k:"knight",c:2.6,min:4}].filter(U=>R>=U.min&&n.roster.includes(U.k)),L=o==="castle"?0:1+(a()<.4?1:0);for(let U=0;U<L;U++){const ee=I(2,-M/2+3,-1);if(!ee)continue;A(ee.x,ee.z,2.6),p.add("campfire",()=>cn("campfire"),ee.x,0,ee.z,0,1),Y.push(ee);const me=2+Math.floor(a()*2);for(let Pe=0;Pe<me&&N>0;Pe++){const lt=Pe/me*Math.PI*2+a(),rt=z[Math.floor(a()*Math.min(z.length,2))];d.push({kind:rt.k,x:ee.x+Math.cos(lt)*1.4,z:ee.z+Math.sin(lt)*1.4,mode:a()<.45?"sleep":"idle",face:Math.atan2(-Math.cos(lt),-Math.sin(lt))}),N-=rt.c}}i==="elite"&&(d.push({kind:"knight",x:0,z:-M/2+5,mode:"idle",face:0,elite:!0}),N-=3);let G=0;for(;N>0&&G++<30;){const U=z[Math.floor(a()*z.length)],ee=I(.6,-M/2+2.5,3);if(!ee)break;const me=a()<.45,Pe={kind:U.k,x:ee.x,z:ee.z,mode:me?"patrol":"idle",face:(a()-.5)*2.4};if(me){const lt=I(.6,-M/2+2.5,4);Pe.path=[{x:ee.x,z:ee.z},lt||{x:-ee.x,z:ee.z}]}U.k==="hound"&&(Pe.mode="patrol",Pe.path=Pe.path||[{x:ee.x,z:ee.z},{x:ee.x+3,z:ee.z}]),d.push(Pe),N-=U.c}}return i==="boss"&&d.push({kind:"boss",boss:s.boss||n.boss,x:0,z:-M/2+6,mode:"boss",face:0}),p.build(l),{type:i,depth:e,biome:o,group:l,colliders:c,bushes:h,spawns:d,special:f,gates:S,entry:x,camps:Y}}const ii=[{id:"spring",name:"Sherwood im Frühling",short:"Frühling",icon:"🌸",diff:0,boss:"warden",roster:["guard","crossbow","hound"],weather:"petals",sky:12576511,fog:14217471,sun:16774368,hemiSky:15267583,hemiGround:6986314,floor:[8376146,7126086,9624674,5941311],path:[12753512,11568212,13675128],leaves:[[5814344,8049242,4168250],[16169168,16767208,15241400]],pine:[3834967,4889188],decor:["flowers","flowers","tuft","tuft","mushroom"]},{id:"summer",name:"Königsstrasse im Sommer",short:"Sommer",icon:"☀️",diff:1,boss:"taxman",roster:["guard","crossbow","hound","knight"],weather:"pollen",sky:10475775,fog:15267032,sun:16773320,hemiSky:15792383,hemiGround:8034874,floor:[9095242,10277974,8042558,12109914],path:[13938810,12753512,14729354],leaves:[[4168250,5419075,3112755],[4890688,6470732,3050038]],pine:[3042890,3834967],decor:["tuft","wheat","wheat","flowers"]},{id:"autumn",name:"Herbstwald von Gisborne",short:"Herbst",icon:"🍂",diff:2,boss:"gisborne",roster:["guard","crossbow","hound","knight"],weather:"leaves",sky:15911056,fog:15782048,sun:16767136,hemiSky:16769208,hemiGround:8018474,floor:[10135626,9083454,12099658,13141578],path:[11568212,10253126,12751968],leaves:[[14715434,15905850,13127722],[14180394,15765552,11024930]],pine:[3042890,3832400],decor:["leafpile","leafpile","mushroom","tuft"]},{id:"winter",name:"Nottingham im Winter",short:"Winter",icon:"❄️",diff:3,boss:"sheriff",roster:["guard","crossbow","hound","knight"],weather:"snow",sky:13162732,fog:14674164,sun:15397631,hemiSky:15791871,hemiGround:9083048,floor:[15922938,15002868,16777215,14213870],path:[12109012,11056324,13161696],leaves:[[16054524,14543090,16777215],[15266040,16777215,13622506]],pine:[3038794,3829336],decor:["snowpile","pebbles","icicle"],snow:!0}],It={common:0,rare:1,epic:2,legendary:3},av=[{name:"Gewöhnlich",color:"#cfd8dc"},{name:"Selten",color:"#4fc3ff"},{name:"Episch",color:"#c58bff"},{name:"Legendär",color:"#ffb52e"}],ws=[{id:"training",name:"Übungsbogen",r:It.common,cost:0,wood:11039807,trail:16769184,desc:"Solide und ehrlich.",mod:()=>{}},{id:"short",name:"Kurzbogen",r:It.common,cost:40,wood:13144152,trail:16773312,desc:"Schneller schiessen, etwas weniger Schaden.",mod:i=>{i.fireInterval*=.78,i.dmg*=.85}},{id:"long",name:"Langbogen",r:It.common,cost:50,wood:8804654,trail:16769184,desc:"+40% Schaden und Reichweite, langsamer.",mod:i=>{i.dmg*=1.4,i.fireInterval*=1.25,i.range*=1.3}},{id:"yew",name:"Eibenbogen",r:It.common,cost:50,wood:8010274,trail:16765088,desc:"+10% kritische Treffer.",mod:i=>{i.crit+=.1}},{id:"hunter",name:"Jagdbogen",r:It.common,cost:60,wood:7030320,trail:16773328,desc:"Pfeile durchbohren 1 Gegner.",mod:i=>{i.pierce+=1}},{id:"willow",name:"Weidenbogen",r:It.common,cost:60,wood:12099680,trail:14745552,desc:"Schneller laufen und rollen.",mod:i=>{i.moveSpeed*=1.1,i.rollCd*=.85}},{id:"gold",name:"Goldbogen",r:It.common,cost:70,wood:15909952,trail:16769120,desc:"+60% Gold.",mod:i=>{i.goldMul+=.6}},{id:"twin",name:"Zwillingsbogen",r:It.rare,cost:110,wood:10119738,trail:16771232,desc:"2 Pfeile pro Schuss, je 80% Schaden.",mod:i=>{i.multishot+=1,i.dmg*=.8}},{id:"fan",name:"Fächerbogen",r:It.rare,cost:120,wood:11041354,trail:16774344,desc:"3 Pfeile im breiten Fächer, je 70% Schaden.",mod:i=>{i.multishot+=2,i.spread*=1.5,i.dmg*=.7}},{id:"flame",name:"Flammenbogen",r:It.rare,cost:120,wood:12073506,trail:16747066,desc:"Treffer entzünden.",mod:i=>{i.fire+=1}},{id:"frost",name:"Frostbogen",r:It.rare,cost:120,wood:9095408,trail:11069695,desc:"Treffer verlangsamen.",mod:i=>{i.frost+=1}},{id:"venom",name:"Giftbogen",r:It.rare,cost:120,wood:5933626,trail:10157930,desc:"Treffer vergiften.",mod:i=>{i.poison+=1}},{id:"storm",name:"Sturmbogen",r:It.rare,cost:140,wood:6978202,trail:13162751,desc:"Pfeile springen zu 1 weiteren Gegner.",mod:i=>{i.ricochet+=1}},{id:"thunder",name:"Donnerbogen",r:It.rare,cost:140,wood:5921386,trail:16771178,desc:"Treffer explodieren klein.",mod:i=>{i.blast+=1}},{id:"fairy",name:"Feenbogen",r:It.rare,cost:140,wood:15247584,trail:16759032,desc:"Pfeile suchen leicht ihr Ziel.",mod:i=>{i.homing+=1}},{id:"hummingbird",name:"Kolibribogen",r:It.rare,cost:150,wood:3848346,trail:9109464,desc:"Doppelt so schnell, 60% Schaden.",mod:i=>{i.fireInterval*=.55,i.dmg*=.62}},{id:"turn",name:"Wendebogen",r:It.rare,cost:130,wood:9071178,trail:16769200,desc:"Schiesst auch nach hinten.",mod:i=>{i.backShot+=1}},{id:"shadow",name:"Schattenbogen",r:It.epic,cost:220,wood:3813448,trail:10514687,desc:"Hinterhalt x5, Schattenrolle.",mod:i=>{i.sneakMul+=2,i.shadowRoll+=1}},{id:"blood",name:"Blutbogen",r:It.epic,cost:220,wood:9050666,trail:16730730,desc:"Alle 10 Kills ein Herz.",mod:i=>{i.killHeal+=1}},{id:"ballista",name:"Riesenbogen",r:It.epic,cost:240,wood:5913122,trail:16767136,desc:"Riesige Pfeile: x2.2 Schaden, durchbohren 2, langsam.",mod:i=>{i.dmg*=2.2,i.fireInterval*=1.7,i.pierce+=2,i.arrowScale=1.8}},{id:"moon",name:"Mondbogen",r:It.epic,cost:240,wood:13160688,trail:14739711,desc:"+15% Krit, Krits x3.",mod:i=>{i.crit+=.15,i.critMul+=1}},{id:"sun",name:"Sonnenbogen",r:It.epic,cost:260,wood:16758842,trail:16764992,desc:"Brennende Explosionen.",mod:i=>{i.fire+=1,i.blast+=1}},{id:"crystal",name:"Eiskristallbogen",r:It.epic,cost:260,wood:11067647,trail:14219519,desc:"Starker Frost, durchbohrt 1.",mod:i=>{i.frost+=2,i.pierce+=1}},{id:"thorn",name:"Dornenbogen",r:It.epic,cost:240,wood:4876842,trail:12124026,desc:"2 Giftpfeile pro Schuss.",mod:i=>{i.poison+=1,i.multishot+=1}},{id:"lucky",name:"Glücksbogen",r:It.epic,cost:220,wood:3844170,trail:9109386,desc:"Seltene Segen häufiger, +5% Krit.",mod:i=>{i.luck+=2,i.crit+=.05}},{id:"lake",name:"Bogen vom See",r:It.legendary,cost:420,wood:3836616,trail:8050943,desc:"Pfeile springen 2x und suchen ihr Ziel.",mod:i=>{i.ricochet+=2,i.homing+=1}},{id:"dragon",name:"Drachenbogen",r:It.legendary,cost:450,wood:11020826,trail:16738858,desc:"Feuer, Explosion, +20% Schaden.",mod:i=>{i.fire+=2,i.blast+=1,i.dmg*=1.2}},{id:"king",name:"Königsbogen",r:It.legendary,cost:450,wood:15909952,trail:16773258,desc:"+30% Schaden, 2 Pfeile, +10% Krit.",mod:i=>{i.dmg*=1.3,i.multishot+=1,i.crit+=.1}},{id:"heart",name:"Herz von Sherwood",r:It.legendary,cost:400,wood:3115578,trail:9109402,desc:"+2 Herzen, heilt nach jedem Raum.",mod:i=>{i.maxHp+=2,i.healOnClear+=1}},{id:"master",name:"Robins Meisterbogen",r:It.legendary,cost:0,unlock:"winter",wood:3107878,trail:16773280,desc:"Nur für Helden: alles ein bisschen besser.",mod:i=>{i.dmg*=1.5,i.multishot+=1,i.pierce+=1,i.homing+=1}}],Vi=[{id:"john",name:"Little John",icon:"🪵",desc:"Schlägt mit dem Stab zu und wirft Gegner zurück.",unlock:"rescue",cost:0},{id:"marian",name:"Prinzessin Marian",icon:"👑",desc:"Schiesst gezielt und markiert Gegner (+30% Schaden).",unlock:"rescue",cost:150},{id:"hamster",name:"Hugo der Hamster",icon:"🐹",desc:"War einmal ein Drache. Speit immer noch Feuer!",unlock:"rescue",cost:180},{id:"tuck",name:"Bruder Tuck",icon:"🍺",desc:"Heilt dich langsam und nach jedem Raum.",unlock:"rescue",cost:140},{id:"wolf",name:"Grauzahn",icon:"🐺",desc:"Treuer Wolf: schnell, beisst und lenkt ab.",unlock:"rescue",cost:160}],Rd={warden:{name:"Wildhüter Grimwald",hp:70,speed:2.8,attacks:["combo","spear","summonHounds","dash"],scale:1.5},taxman:{name:"Steuereintreiber Fettwanst",hp:95,speed:2.1,attacks:["coinbombs","combo","summonGuards","volley"],scale:1.7},gisborne:{name:"Sir Guy von Gisborne",hp:130,speed:2.9,attacks:["combo","dash","volley","summonGuards"],scale:1.7},prince:{name:"Prinz John",hp:240,speed:2.4,attacks:["coinbombs","volley","summonKnights","dash","summonGuards","combo"],scale:1.5},sheriff:{name:"Der Sheriff von Nottingham",hp:170,speed:2.6,attacks:["volley","coinbombs","dash","summonKnights","combo"],scale:1.6}},ul={common:{name:"Gewöhnlich",color:"#cfd8dc",weight:70},rare:{name:"Selten",color:"#4fc3ff",weight:25},legendary:{name:"Legendär",color:"#ffb52e",weight:5}},rv=()=>({dmg:1,fireInterval:.27,arrowSpeed:19,range:.62,multishot:0,spread:.16,pierce:0,ricochet:0,fire:0,frost:0,poison:0,blast:0,crit:.05,critMul:2,homing:0,backShot:0,arrowRain:0,arrowScale:1,shadowRoll:0,moveSpeed:5.6,rollCd:.7,maxHp:5,healOnClear:0,killHeal:0,goldMul:1,magnet:2.2,smokeCd:14,smokeDmg:0,sneakMul:3,thorns:0,luck:0,compLevel:1,heartDrop:.07,execute:0,firstShot:0,spark:0,rollNova:0,bushHeal:0,momentum:0,shield:0,detectMul:1,bounty:0,overdraw:0,revive:0,smokeRoll:0,frenzy:0}),mt=(i,e,t,n,s,a,r)=>({id:i,name:e,icon:t,rarity:n,max:s,desc:a,apply:r}),Mo=[mt("split","Splitterpfeil","🏹","common",4,i=>`+${i} Pfeil${i>1?"e":""} im Fächer`,(i,e)=>{i.multishot+=e}),mt("sharp","Scharfe Spitzen","🗡️","common",5,i=>`+${25*i}% Schaden`,(i,e)=>{i.dmg*=1+.25*e}),mt("quick","Schnellzug","⚡","common",5,i=>`${18*i}% schneller schiessen`,(i,e)=>{i.fireInterval*=Math.pow(.82,e)}),mt("pierce","Durchschuss","➶","common",3,i=>`Pfeile durchbohren ${i} Gegner`,(i,e)=>{i.pierce+=e}),mt("range","Weitschuss","🎯","common",3,i=>`+${20*i}% Reichweite und Pfeiltempo`,(i,e)=>{i.range*=1+.2*e,i.arrowSpeed*=1+.1*e}),mt("luck","Glücksfeder","🍀","common",3,i=>`+${8*i}% kritische Treffer`,(i,e)=>{i.crit+=.08*e}),mt("giant","Riesenpfeile","🪵","common",2,i=>`Grössere Pfeile, +${20*i}% Schaden`,(i,e)=>{i.arrowScale*=1+.35*e,i.dmg*=1+.2*e}),mt("first","Erster Pfeil","1️⃣","common",2,i=>`Erster Schuss im Raum: x${2+i} Schaden`,(i,e)=>{i.firstShot+=e}),mt("fire","Feuerpfeile","🔥","rare",3,i=>`Treffer entzünden (${i+1} Schaden/s)`,(i,e)=>{i.fire+=e}),mt("frost","Eispfeile","❄️","rare",3,i=>`Treffer verlangsamen um ${25+15*i}%`,(i,e)=>{i.frost+=e}),mt("poison","Giftpfeile","☠️","rare",3,i=>`Gift stapelt sich (${i} pro Treffer)`,(i,e)=>{i.poison+=e}),mt("ricochet","Abpraller","↯","rare",3,i=>`Pfeile springen zu ${i} weiteren Gegner${i>1?"n":""}`,(i,e)=>{i.ricochet+=e}),mt("blast","Sprengspitzen","💥","rare",3,i=>`Treffer explodieren (Radius ${(1+.4*i).toFixed(1)} m)`,(i,e)=>{i.blast+=e}),mt("hawk","Falkenauge","🦅","rare",2,i=>i>1?"Pfeile suchen stark ihr Ziel":"Pfeile suchen leicht ihr Ziel",(i,e)=>{i.homing+=e}),mt("back","Rückendeckung","🔙","rare",2,i=>`Schiesst auch ${i} Pfeil${i>1?"e":""} nach hinten`,(i,e)=>{i.backShot+=e}),mt("overdraw","Volle Spannung","🎻","rare",2,i=>`Je weiter der Pfeil fliegt, desto härter (bis +${60*i}%)`,(i,e)=>{i.overdraw+=e}),mt("execute","Gnadenstoss","⚰️","rare",2,i=>`Gegner unter ${12+8*i}% Leben sterben sofort`,(i,e)=>{i.execute=.12+.08*e}),mt("momentum","Jagdfieber","🐗","rare",2,i=>`Jeder Kill: +${4*i}% Feuerrate im Raum (max 10x)`,(i,e)=>{i.momentum+=e}),mt("rain","Pfeilregen","☔","legendary",3,i=>`Alle ${5-i}s regnet es Pfeile auf Gegner`,(i,e)=>{i.arrowRain+=e}),mt("spark","Funkenpfeile","🌩️","legendary",2,i=>`${15*i}% Chance: Blitz springt auf 3 Gegner`,(i,e)=>{i.spark+=e}),mt("feet","Flinke Füsse","👢","common",3,i=>`+${12*i}% Lauftempo`,(i,e)=>{i.moveSpeed*=1+.12*e}),mt("roll","Ausweichmeister","🌀","common",3,i=>`Rolle ${25*i}% schneller bereit`,(i,e)=>{i.rollCd*=Math.pow(.75,e)}),mt("hide","Dicke Haut","❤️","common",4,()=>"+1 Herz (und geheilt)",(i,e)=>{i.maxHp+=e}),mt("herbs","Kräuterkunde","🌿","common",3,i=>`Gegner lassen ${i*6}% öfter Herzen fallen`,(i,e)=>{i.heartDrop+=.06*e}),mt("thorns","Dornenrüstung","🌵","rare",2,i=>`Wer dich trifft, nimmt ${3*i} Schaden`,(i,e)=>{i.thorns+=3*e}),mt("shield","Lederschild","🛡️","rare",2,i=>`Blockt ${i} Treffer pro Raum`,(i,e)=>{i.shield+=e}),mt("rollnova","Rollschuss","✴️","rare",2,i=>`Nach der Rolle: ${4+i*2} Pfeile im Kreis`,(i,e)=>{i.rollNova+=e}),mt("frenzy","Berserker","😤","rare",1,()=>"Mit 2 Herzen oder weniger: +50% Schaden und Tempo",i=>{i.frenzy=1}),mt("vamp","Blutfeder","🩸","legendary",2,i=>`Alle ${14-i*4} Kills ein Herz zurück`,(i,e)=>{i.killHeal+=e}),mt("phoenix","Phönixfeder","🪶","legendary",1,()=>"Einmal im Raubzug mit 3 Herzen wieder aufstehen",i=>{i.revive+=1}),mt("quiet","Leise Sohlen","🤫","common",3,i=>`Wachen bemerken dich ${20*i}% langsamer`,(i,e)=>{i.detectMul*=Math.pow(.8,e)}),mt("shadow","Schattenrolle","🌑","rare",2,i=>`Nach der Rolle ${i}s unsichtbar, nächster Schuss kritisch`,(i,e)=>{i.shadowRoll+=e}),mt("smoke","Rauchmeister","💨","rare",2,i=>`Rauchbombe ${30*i}% schneller, Rauch vergiftet`,(i,e)=>{i.smokeCd*=Math.pow(.7,e),i.smokeDmg+=e}),mt("smokeroll","Rauchrolle","🌫️","rare",1,()=>"Jede Rolle hinterlässt eine kleine Rauchwolke",i=>{i.smokeRoll=1}),mt("bushheal","Waldgeist","🌳","rare",1,()=>"Im Busch versteckt heilst du langsam",i=>{i.bushHeal=1}),mt("ambush","Meuchelmeister","🗝️","rare",2,i=>`Hinterhalt-Schaden +${i*2}x`,(i,e)=>{i.sneakMul+=2*e}),mt("greed","Goldgier","💰","common",3,i=>`+${50*i}% Gold, grösserer Magnet`,(i,e)=>{i.goldMul+=.5*e,i.magnet+=1.2*e}),mt("bounty","Kopfgeld","📜","common",3,i=>`+${2*i} Gold pro besiegter Wache`,(i,e)=>{i.bounty+=2*e}),mt("buddy","Kameradschaft","🤝","common",4,i=>`Dein Begleiter wird stärker (Stufe ${i+1})`,(i,e)=>{i.compLevel+=e})];function ov(i,e,t){const n=rv();n.maxHp+=(e==null?void 0:e.hearts)||0,n.smokeCd*=Math.pow(.85,(e==null?void 0:e.smoke)||0),n.luck+=(e==null?void 0:e.luck)||0,n.dmg*=1+.1*((e==null?void 0:e.smith)||0),n.compLevel+=(e==null?void 0:e.comrade)||0,(ws.find(a=>a.id===t)||ws[0]).mod(n);for(const a of Mo){const r=i[a.id]||0;r&&a.apply(n,r)}return n}function zr(i,e,t,{minRarity:n="common",luck:s=0}={}){const a=["common","rare","legendary"],r=Mo.filter(l=>(i[l.id]||0)<l.max&&a.indexOf(l.rarity)>=a.indexOf(n)),o=[];for(;o.length<e&&r.length;){const l=r.map(d=>ul[d.rarity].weight*(d.rarity==="common"?1:1+s*.45)*(i[d.id]?1.3:1));let c=t()*l.reduce((d,f)=>d+f,0),h=0;for(;h<r.length&&(c-=l[h],!(c<=0));h++);o.push(r.splice(Math.min(h,r.length-1),1)[0])}return o}const qf=[{id:"herb",name:"Kräuterhütte",icon:"🌿",desc:"Die Kräuterfrau macht dich zäher."},{id:"smith",name:"Schmiede",icon:"⚒️",desc:"Neue Bögen und schärfere Pfeile."},{id:"tavern",name:"Taverne",icon:"🍺",desc:"Gerüchte über gefangene Gefährten – mehr Glück, unterwegs einen Begleiter zu finden."},{id:"market",name:"Marktplatz",icon:"🪙",desc:"Händler und Startgold."},{id:"chapel",name:"Kapelle",icon:"🔔",desc:"Segen und Glück für den Raubzug."}],pl=[{id:"hearts",b:"herb",name:"Heilkräuter",desc:"+1 Herz zu Beginn",max:4,cost:i=>[40,90,160,260][i]},{id:"phoenix",b:"herb",name:"Lebenselixier",desc:"Einmal pro Raubzug mit 3 Herzen wieder aufstehen",max:1,cost:()=>350},{id:"smithy",b:"smith",name:"Schmiede ausbauen",desc:"Schaltet seltenere Bögen zum Kauf frei (Selten, Episch, Legendär)",max:3,cost:i=>[60,180,400][i]},{id:"smith",b:"smith",name:"Bogenschmied",desc:"+10% Schaden mit jedem Bogen",max:5,cost:i=>[50,100,170,260,380][i]},{id:"smoke",b:"smith",name:"Rauchbomben-Werkstatt",desc:"Rauchbombe 15% schneller bereit",max:2,cost:i=>[50,110][i]},{id:"tavern",b:"tavern",name:"Gerüchteküche",desc:"Befreiungs-Räume mit Begleitern tauchen öfter auf",max:3,cost:i=>[90,180,320][i]},{id:"comrade",b:"tavern",name:"Festmahl",desc:"Begleiter starten eine Stufe höher",max:3,cost:i=>[80,170,300][i]},{id:"gold",b:"market",name:"Kriegskasse",desc:"+30 Gold zu Beginn jedes Raubzugs",max:3,cost:i=>[30,70,120][i]},{id:"discount",b:"market",name:"Freund der Händler",desc:"Händler 15% günstiger",max:2,cost:i=>[60,140][i]},{id:"start",b:"chapel",name:"Segen des Paters",desc:"Beginne mit einem zufälligen Segen",max:3,cost:i=>[60,140,260][i]},{id:"luck",b:"chapel",name:"Glocke des Glücks",desc:"Seltene Segen häufiger",max:3,cost:i=>[70,160,300][i]},{id:"reroll",b:"chapel",name:"Zweite Wahl",desc:"Segen-Auswahl einmal mehr pro Raubzug neu würfeln",max:3,cost:i=>[80,170,290][i]}];function cv(i,e){const t={move:{x:0,y:0},aim:{x:0,y:0},aiming:!1,firing:!1,roll:!1,smoke:!1,touch:!1,sneak:!1,mouse:{x:0,y:0,down:!1,active:!1}},n=new Set,s={},a=document.getElementById("sticks"),r=56;function o(d,f,p){const g=document.createElement("div");return g.className="stick "+d,g.innerHTML='<div class="knob"></div>',g.style.left=f+"px",g.style.top=p+"px",a.appendChild(g),g}function l(d){var f,p;return(p=(f=d.target)==null?void 0:f.closest)==null?void 0:p.call(f,".btn, .ui-block, button, .blabel, .vchip, #screen")}window.addEventListener("touchstart",d=>{t.touch=!0,document.body.classList.add("touch");const f=e.blocking()||document.getElementById("screen").classList.contains("pass");let p=!1;for(const g of d.changedTouches){if(l(g)){p=!0;continue}if(f)continue;const M=g.clientX<window.innerWidth*.5?"move":"aim";Object.values(s).some(x=>x.kind===M)||(s[g.identifier]={kind:M,ox:g.clientX,oy:g.clientY,x:0,y:0,el:o(M,g.clientX,g.clientY)})}!f&&!p&&d.preventDefault()},{passive:!1}),window.addEventListener("touchmove",d=>{for(const f of d.changedTouches){const p=s[f.identifier];if(!p)continue;let g=f.clientX-p.ox,M=f.clientY-p.oy;const x=Math.hypot(g,M);x>r&&(p.ox+=g/x*(x-r),p.oy+=M/x*(x-r),p.el.style.left=p.ox+"px",p.el.style.top=p.oy+"px",g=f.clientX-p.ox,M=f.clientY-p.oy),p.x=g/r,p.y=M/r,p.el.firstChild.style.transform=`translate(${g}px, ${M}px)`}e.blocking()||d.preventDefault()},{passive:!1});const c=d=>{for(const f of d.changedTouches){const p=s[f.identifier];p&&(p.el.remove(),delete s[f.identifier])}};window.addEventListener("touchend",c),window.addEventListener("touchcancel",c);const h=(d,f)=>{const p=document.getElementById(d);if(!p)return;const g=x=>{x.preventDefault(),x.stopPropagation(),t[f]=!0,p.classList.add("down")},M=()=>p.classList.remove("down");p.addEventListener("touchstart",g,{passive:!1}),p.addEventListener("mousedown",g),p.addEventListener("touchend",M),p.addEventListener("mouseup",M)};return h("btn-roll","roll"),h("btn-smoke","smoke"),window.addEventListener("keydown",d=>{n.add(d.code),(d.code==="Space"||d.code==="ShiftLeft")&&(t.roll=!0),(d.code==="KeyQ"||d.code==="KeyE")&&(t.smoke=!0)}),window.addEventListener("keyup",d=>n.delete(d.code)),i.addEventListener("mousemove",d=>{t.mouse.x=d.clientX,t.mouse.y=d.clientY,t.mouse.active=!0}),i.addEventListener("mousedown",d=>{d.button===0&&(t.mouse.down=!0),t.mouse.active=!0}),window.addEventListener("mouseup",()=>{t.mouse.down=!1}),window.addEventListener("blur",()=>{n.clear(),t.mouse.down=!1}),t.update=d=>{let f=0,p=0;(n.has("KeyA")||n.has("ArrowLeft"))&&(f-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(f+=1),(n.has("KeyW")||n.has("ArrowUp"))&&(p-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(p+=1),t.aiming=!1,t.firing=!1,t.aim.x=0,t.aim.y=0;let g=!1;for(const x of Object.values(s))if(x.kind==="move"&&(f=x.x,p=x.y,g=!0),x.kind==="aim"){const m=Math.hypot(x.x,x.y);m>.25&&(t.aim.x=x.x/m,t.aim.y=x.y/m,t.aiming=!0,t.firing=!0)}const M=Math.hypot(f,p);if(M>1&&(f/=M,p/=M),g&&M<.18&&(f=0,p=0),t.move.x=f,t.move.y=p,t.sneak=g?M>.18&&M<.62:n.has("KeyC")||n.has("ControlLeft"),!t.touch&&t.mouse.active&&d){const x=t.mouse.x-d.x,m=t.mouse.y-d.y,S=Math.hypot(x,m)||1;t.aim.x=x/S,t.aim.y=m/S,t.aiming=!0,t.firing=t.mouse.down}},t.consume=d=>{const f=t[d];return t[d]=!1,f},t.clearSticks=()=>{for(const[d,f]of Object.entries(s))f.el.remove(),delete s[d]},t}const jt=i=>document.getElementById(i),tn=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function lv(){const i=jt("screen"),e=jt("hud"),t=jt("labels");let n=!1,s=0,a=0;function r(R,N=!0){i.classList.remove("pass"),i.innerHTML=R,i.classList.toggle("dim",N),n=!!R}function o(){i.classList.remove("pass"),i.innerHTML="",n=!1}const l=[];function c(R,N){const F=l.pop()||document.createElement("div");return F.className="lbl "+R,F.innerHTML=N,F.style.opacity="1",t.appendChild(F),F}function h(R){R.remove(),l.length<60&&l.push(R)}function d(R,N,F=0){const z=jt("hearts");let L="";for(let G=0;G<N;G++)L+=`<div class="heart${G<R?"":" empty"}"></div>`;for(let G=0;G<F;G++)L+='<div class="heart" style="background:#9fc8ff"></div>';z.dataset.v!==L&&(z.innerHTML=L,z.dataset.v=L)}let f=-1;function p(R,N,F){const z=jt("combo");if(z){if(!R){f!==0&&(z.classList.add("hidden"),f=0);return}z.classList.remove("hidden"),R!==f&&(z.querySelector("b").textContent="KOMBO x"+R,z.querySelector("span").textContent="Gold x"+N.toFixed(1),z.classList.remove("pop"),z.offsetWidth,z.classList.add("pop"),f=R),z.querySelector("em").style.width=(F*100).toFixed(0)+"%"}}function g(R){const N=jt("gold"),F=String(Math.floor(R));N.textContent!==F&&(N.textContent=F)}function M(R,N){jt("room-name").textContent=R,jt("room-sub").textContent=N}function x(R){const N=Mo.filter(z=>R[z.id]).map(z=>`<div class="boon" style="--c:${ul[z.rarity].color}" title="${tn(z.name)}">${z.icon}${R[z.id]>1?`<b>${R[z.id]}</b>`:""}</div>`).join(""),F=jt("boons");F.dataset.v!==N&&(F.innerHTML=N,F.dataset.v=N)}function m(R,N){const F=document.querySelector(`#${R} .cd`);F&&(F.style.transform=`scaleY(${Math.max(0,Math.min(1,N))})`)}function S(R,N){const F=jt("boss-bar");if(N==null){F.classList.add("hidden");return}F.classList.remove("hidden"),F.querySelector(".name").textContent=R,F.querySelector(".fill").style.width=Math.max(0,N*100)+"%"}function C(R,N=1.8){const F=jt("toast");F.innerHTML=R,F.classList.add("show"),s=N}function y(R,N=3){const F=jt("hint");F.textContent=R,F.classList.add("show"),a=N}function E(R){s>0&&(s-=R)<=0&&jt("toast").classList.remove("show"),a>0&&(a-=R)<=0&&jt("hint").classList.remove("show")}function A(R){e.classList.add("hidden"),r(`<div class="panel">
      <h1 class="logo">SHERWOOD<br/><span style="font-size:.52em;color:#9fe07a">SURVIVAL</span></h1>
      <div class="tag">Bestiehl die Reichen · bring das Gold ins Dorf · bau Sherwood wieder auf</div>
      <div class="btns"><button class="big" id="b-play">Spielen</button></div>
      <div class="howto">Linker Daumen: laufen · Rechter Daumen: zielen und schiessen<br/>🌀 Rolle · 💨 Rauchbombe · Busch = Versteck · Unbemerkt treffen = Hinterhalt<br/>Rolle durch Gegner = Taschendieb · schnelle Kills = Kombo-Gold<br/>Am PC: WASD, Maus, Leertaste, Q</div><div class="howto" style="opacity:.6;font-size:11px">Figuren: KayKit Adventurers von Kay Lousberg (CC0)</div>
    </div>`,!1),jt("b-play").onclick=R}function I(R,N){return N==="map"?`<div class="meta-list">${ii.map((F,z)=>{var ee;const L=R.maps.includes(F.id),G=R.beaten[F.id],U={warden:"Wildhüter Grimwald",taxman:"Steuereintreiber Fettwanst",gisborne:"Sir Guy von Gisborne",sheriff:"Der Sheriff, danach Prinz John"}[F.boss];return`<div class="meta" style="${R.map===F.id?"border-color:var(--gold)":""}"><div class="n">${F.icon} ${tn(F.name)} ${G?"✅":""}</div><div class="d">${L?`Boss: ${tn(U)} · Stufe ${z+1}`:`Besiege den Boss von „${tn((ee=ii[z-1])==null?void 0:ee.short)}“`}</div>
          <button data-map="${F.id}" ${L?"":"disabled"}>${R.map===F.id?"Gewählt":L?"Wählen":"🔒"}</button></div>`}).join("")}</div>`:N==="bow"?`<div class="meta-list">${ws.map(F=>{const z=R.bows.includes(F.id),L=av[F.r].color,G=(R.meta.smithy||0)>=F.r,U=F.unlock==="winter"?"Sheriff besiegen":G?`${F.cost} 🪙`:`Schmiede ${F.r}`;return`<div class="meta" style="border-color:${R.bow===F.id?"var(--gold)":L+"55"}"><div class="n"><span style="color:${L}">●</span> ${tn(F.name)}</div><div class="d">${tn(F.desc)}</div>
          <button data-bow="${F.id}" ${z||F.unlock!=="winter"&&G&&R.ruhm>=F.cost?"":"disabled"}>${R.bow===F.id?"Gewählt":z?"Wählen":U}</button></div>`}).join("")}</div>`:N==="comp"?`<div class="meta-list">${Vi.map(F=>{const z=R.companions.includes(F.id);return`<div class="meta" style="${z?"":"opacity:.6"}"><div class="n">${z?F.icon+" "+tn(F.name):"❔ Unbekannt"}</div><div class="d">${z?tn(F.desc):"Noch nie getroffen. Vielleicht wartet er gefangen in einem Befreiungs-Raum …"}</div></div>`}).join("")}</div>`:`<div class="meta-list">${pl.filter(F=>F.b===N).map(F=>{const z=R.meta[F.id]||0,L=z>=F.max,G=L?0:F.cost(z);return`<div class="meta"><div class="n">${tn(F.name)} <span class="pips">${"●".repeat(z)}${"○".repeat(F.max-z)}</span></div><div class="d">${tn(F.desc)}</div>
        <button data-up="${F.id}" ${L||R.ruhm<G?"disabled":""}>${L?"Fertig":`${G} 🪙`}</button></div>`}).join("")}</div>`}function w(R,N){e.classList.add("hidden");const F=ws.find(L=>L.id===R.bow);Vi.find(L=>L.id===R.companion);const z=ii.find(L=>L.id===R.map);n=!1,i.classList.remove("dim"),i.classList.add("pass"),i.innerHTML=`<div class="vtop"><div class="vgold"><span>${R.ruhm}</span> Gold im Dorf</div><div class="vsub">Tippe auf ein Haus, um es auszubauen</div></div>
      <div class="vbottom"><button class="vchip" id="v-map">${z.icon} ${tn(z.short)}</button><button class="vchip" id="v-bow">🏹 ${tn(F.name)}</button>
      <button class="big" id="v-go">Raubzug starten</button></div>`,jt("v-go").onclick=N.go,jt("v-map").onclick=()=>N.open("map"),jt("v-bow").onclick=()=>N.open("smith")}function D(R,N,F){const z=qf.find(U=>U.id===N),L=N==="map"?"🗺️ Wegweiser":`${z.icon} ${z.name}`;let G="";N==="map"?G='<div class="tag">Wähle die Karte für den nächsten Raubzug</div>'+I(R,"map"):(G=I(R,N),N==="smith"&&(G+='<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">🏹 Bögen</h3>'+I(R,"bow")),N==="tavern"&&(G+=`<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">📖 Begleiter-Buch (${R.companions.length}/${Vi.length})</h3><div class="tag" style="text-align:left">Begleiter findest du nur mit Glück unterwegs – befreie sie in einem Befreiungs-Raum. Sie helfen dir dann für den Rest des Raubzugs.</div>`+I(R,"comp"))),i.classList.remove("pass"),n=!0,i.innerHTML=`<div class="sheet ui-block"><div class="sheet-head"><h2 class="title">${L}</h2><div class="vgold small"><span>${R.ruhm}</span> Gold</div><button class="xbtn" id="s-x">✕</button></div>${z?`<div class="tag" style="margin:2px 0 6px">${tn(z.desc||"")}</div>`:""}<div class="sheet-body">${G}</div></div>`,i.classList.add("dim"),jt("s-x").onclick=F.close,i.querySelectorAll("[data-map]").forEach(U=>U.onclick=()=>F.map(U.dataset.map)),i.querySelectorAll("[data-bow]").forEach(U=>U.onclick=()=>F.bow(U.dataset.bow)),i.querySelectorAll("[data-comp]").forEach(U=>U.onclick=()=>F.comp(U.dataset.comp)),i.querySelectorAll("[data-up]").forEach(U=>U.onclick=()=>F.up(U.dataset.up))}function O(R,N,F,z,L){r(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${tn(R)}</h2>
      <div class="cards">${N.map((G,U)=>{const ee=(F[G.id]||0)+1,me=ul[G.rarity];return`<div class="card" data-i="${U}" style="--c:${me.color}"><div class="ic">${G.icon}</div><div class="nm">${tn(G.name)}</div><div class="rr">${me.name}</div><div class="ds">${tn(G.desc(ee))}</div><div class="lv">${ee>1?`Stufe ${ee}`:"Neu"}</div></div>`}).join("")}</div>
      ${L?`<button class="big ghost" id="b-reroll" style="margin-top:8px">🎲 Neu würfeln (${L.left})</button>`:""}</div>`),i.querySelectorAll(".card").forEach(G=>G.onclick=()=>z(N[+G.dataset.i])),L&&(jt("b-reroll").onclick=L.fn)}function W(R,N,F){r(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${tn(R)}</h2><div class="tag">${tn(N)}</div>
      <div class="btns">${F.map((z,L)=>`<button class="big ${z.alt?"alt":""}" data-i="${L}" ${z.disabled?'disabled style="opacity:.5"':""}>${tn(z.label)}</button>`).join("")}</div></div>`),i.querySelectorAll("[data-i]").forEach(z=>z.onclick=()=>F[+z.dataset.i].fn())}function X(R,N,F){e.classList.add("hidden"),r(`<div class="panel"><h1 class="logo" style="font-size:clamp(40px,11vw,72px)">${R?"SIEG!":"GEFANGEN"}</h1>
      <div class="tag">${tn(N.msg)}</div>
      <div class="stat-row"><div><span>${N.rooms}</span>Räume</div><div><span>${N.kills}</span>Wachen</div><div><span>${N.sneak}</span>Hinterhalte</div><div><span>+${N.ruhm}</span>Gold fürs Dorf</div></div>
      ${N.unlocks.length?`<div class="tag" style="color:var(--gold)">${N.unlocks.map(tn).join("<br/>")}</div>`:""}
      <div class="btns"><button class="big" id="b-done">Gold ans Dorf verteilen</button></div></div>`),jt("b-done").onclick=F}function Y(R){r(`<div class="panel"><h2 class="title" style="font-size:34px;margin:0 0 16px">Pause</h2><div class="btns">
      <button class="big" id="b-res">Weiter</button><button class="big ghost" id="b-mute">${R.muted()?"🔇 Ton aus":"🔊 Ton an"}</button>
      <button class="big ghost" id="b-quit">Raubzug aufgeben</button></div>
      <div class="howto">${R.info}</div></div>`),jt("b-res").onclick=R.resume,jt("b-mute").onclick=()=>{R.toggleMute(),Y(R)},jt("b-quit").onclick=R.quit}return{show:r,close:o,blocking:()=>n,label:c,freeLabel:h,setHearts:d,setGold:g,setCombo:p,setRoom:M,setBoons:x,setCooldown:m,setBoss:S,toast:C,hint:y,tick:E,title:A,village:w,sheet:D,cards:O,choice:W,results:X,pause:Y,hud:e}}let Wt=null,Ms=null,eo=null,Xi=null,nr=!1;try{nr=localStorage.getItem("sherwood2.muted")==="1"}catch{}function js(){if(Wt){Wt.state==="suspended"&&Wt.resume();return}const i=window.AudioContext||window.webkitAudioContext;i&&(Wt=new i,Ms=Wt.createGain(),Ms.gain.value=nr?0:.8,Ms.connect(Wt.destination),Xi=Wt.createGain(),Xi.gain.value=.7,Xi.connect(Ms),eo=Wt.createGain(),eo.gain.value=.16,eo.connect(Ms),fv())}function hv(i){nr=i;try{localStorage.setItem("sherwood2.muted",i?"1":"0")}catch{}Ms&&(Ms.gain.value=i?0:.8)}function Cd(){return nr}let Br=null;function dv(){if(!Br){Br=Wt.createBuffer(1,Wt.sampleRate*.5,Wt.sampleRate);const e=Br.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}const i=Wt.createBufferSource();return i.buffer=Br,i}function Xf(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(s,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+n)}function hn(i,e,t,n,s,a=Xi,r=0){const o=Wt.currentTime+r,l=Wt.createOscillator(),c=Wt.createGain();l.type=i,l.frequency.setValueAtTime(e,o),t&&l.frequency.exponentialRampToValueAtTime(t,o+n),Xf(c,o,.005,n,s),l.connect(c),c.connect(a),l.start(o),l.stop(o+n+.05)}function gi(i,e,t=2e3,n=1,s=0){const a=Wt.currentTime+s,r=dv(),o=Wt.createBiquadFilter();o.type="bandpass",o.frequency.value=t,o.Q.value=n;const l=Wt.createGain();Xf(l,a,.005,i,e),r.connect(o),o.connect(l),l.connect(Xi),r.start(a),r.stop(a+i+.05)}let Pd=0;function ht(i){if(!(!Wt||nr))switch(i){case"shoot":{if(Wt.currentTime-Pd<.05)return;Pd=Wt.currentTime,hn("triangle",420+Math.random()*60,180,.12,.25),gi(.08,.12,3e3,2);break}case"hit":hn("square",200,80,.08,.15),gi(.06,.2,900,1);break;case"crit":hn("square",600,1200,.1,.12),hn("triangle",300,90,.15,.25);break;case"block":hn("square",1400,900,.06,.12),gi(.05,.15,5e3,3);break;case"death":hn("sawtooth",240,60,.3,.15),gi(.25,.15,600,.7);break;case"hurt":hn("sawtooth",160,70,.25,.3),gi(.2,.25,400,.6);break;case"roll":gi(.22,.2,700,.5);break;case"coin":hn("square",1320,0,.06,.08),hn("square",1760,0,.1,.08,Xi,.05);break;case"heart":hn("sine",660,990,.2,.2);break;case"alert":hn("square",880,0,.08,.12),hn("square",1175,0,.12,.12,Xi,.08);break;case"suspect":hn("sine",500,700,.15,.1);break;case"bolt":hn("square",300,150,.1,.12),gi(.08,.15,1500,2);break;case"smoke":gi(.6,.3,400,.4);break;case"boom":hn("sawtooth",120,40,.35,.3),gi(.4,.3,300,.5);break;case"gate":hn("triangle",220,330,.4,.2),hn("triangle",330,440,.4,.15,Xi,.15);break;case"pick":[523,659,784,1046].forEach((e,t)=>hn("triangle",e,0,.18,.15,Xi,t*.07));break;case"swing":gi(.15,.2,1200,.8);break;case"sneak":hn("triangle",1046,523,.25,.18);break}}function Ld(i,e,t,n){const s=Wt.createOscillator(),a=Wt.createGain(),r=Wt.createBiquadFilter();s.type="triangle",s.frequency.value=i,r.type="lowpass",r.frequency.setValueAtTime(3200,e),r.frequency.exponentialRampToValueAtTime(500,e+t),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(n,e+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(r),r.connect(a),a.connect(eo),s.start(e),s.stop(e+t+.05)}function fv(){const e=[0,2,3,5,7,9,10,12,14,15,17],t=l=>146.83*Math.pow(2,l/12),n=[[0,7,12],[-2,5,10],[3,10,15],[-5,2,7]],s=[7,9,10,12,10,9,7,5,3,5,7,5,3,2,0,2];let a=0;const r=.36;let o=Wt.currentTime+.2;setInterval(()=>{for(;o<Wt.currentTime+1.2;){const l=n[a%4];for(let c=0;c<8;c++){const h=o+c*r/2;if(Ld(t(l[c%3]-12),h,.5,c%4===0?.35:.18),c%2===0){const d=s[(a*4+c/2)%s.length];(a+c)%3!==2&&Ld(t(e[d%e.length]+12)*(d>10?2:1),h,.35,.12)}}o+=r*4,a++}},300)}const Kf="sherwood-survival.save.v1",hc=()=>({ruhm:0,meta:{},bows:["training"],bow:"training",companions:[],maps:["spring"],map:"spring",beaten:{},stats:{runs:0,wins:0,kills:0,best:0,totalGold:0}});function uv(){try{const i=localStorage.getItem(Kf);if(i){const e=JSON.parse(i),t=["john","marian","hamster","tuck","wolf"];return e.companions=(e.companions||[]).filter(n=>t.includes(n)),delete e.companion,{...hc(),...e,stats:{...hc().stats,...e.stats||{}},meta:e.meta||{}}}}catch{}return hc()}function Aa(i){try{localStorage.setItem(Kf,JSON.stringify(i))}catch{}}const si=Math.PI*2,bi=(i,e,t)=>Math.max(e,Math.min(t,i)),Js=(i,e,t)=>i+(e-i)*t,Bi=(i,e)=>{let t=(e-i)%si;return t>Math.PI&&(t-=si),t<-Math.PI&&(t+=si),t},Sn=(i,e,t,n)=>Math.atan2(t-i,n-e),dc={guard:{hp:3,speed:2.7,r:.38,purse:3,make:G_,color:3102120},crossbow:{hp:2.2,speed:2.3,r:.38,purse:4,make:H_,color:3112838},hound:{hp:2,speed:5.3,r:.36,purse:1,make:Wf,color:9071178},knight:{hp:7.5,speed:1.9,r:.48,purse:8,make:V_,color:12830930},boss:{hp:100,speed:2.6,r:.8,purse:60,color:4869720}};function pv(){const i=document.getElementById("c"),e=matchMedia("(pointer: coarse)").matches,t=new k_({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),t.outputColorSpace=dn,t.toneMapping=vl,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=jd;const n=new mp,s=new Pn(36,1,.5,120),a=new b0(16777215,6982218,1.25);n.add(a);const r=new Nf(16773336,2.5);r.castShadow=!0,r.shadow.mapSize.set(e?1536:2048,e?1536:2048),Object.assign(r.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70}),r.shadow.bias=-5e-4,r.shadow.normalBias=.03,n.add(r,r.target),n.fog=new Nl(14217471,30,62);const o=lv(),l=cv(i,o);let c=uv();const h=wd(),d=X_(),f=new Gi(h,nn,320);f.castShadow=!0,f.count=0,f.frustumCulled=!1;const p=new Gi(d,nn,160);p.castShadow=!0,p.count=0,p.frustumCulled=!1;const g=new hs(1,1,1),M=new Gh({color:16777215}),x=new Gi(g,M,900);x.count=0,x.frustumCulled=!1,x.instanceColor=new ys(new Float32Array(900*3),3);const m=new vn({color:16777215,transparent:!0,opacity:.9,blending:xc,depthWrite:!1}),S=new Gi(g,m,400);S.count=0,S.frustumCulled=!1,S.instanceColor=new ys(new Float32Array(400*3),3);const C=new Gh({color:14673130,transparent:!0,opacity:.72,depthWrite:!1}),y=new Gi(g,C,260);y.count=0,y.frustumCulled=!1;const E=new vn({color:16777215}),A=new Gi(g,E,180);A.frustumCulled=!1,A.instanceColor=new ys(new Float32Array(180*3),3),n.add(f,p,x,S,y,A);const I=K_(),w=j_(),D=new Vl(.85,1,32);D.rotateX(-Math.PI/2);const O=new Bn(1,32);O.rotateX(-Math.PI/2);const W=new st,X=new un,Y=new $n,R=new B,N=new B,F=new Be;let z="menu",L=null,G=null,U=null,ee=null,me=[],Pe=[],lt=[],rt=[],nt=[],ae=[],de=[],Fe=[],Je=[],Ie=[],Qe=0,Bt=0,Ye=0,ut=[];const Ft=new B(0,15,10),it=new B;function wt(u,v,_){return R.set(u,v,_).project(s),{x:(R.x*.5+.5)*innerWidth,y:(-R.y*.5+.5)*innerHeight,ok:R.z<1}}function Ct(u,v,_,b,V="dmg",H=.8){const ie=o.label(V,b);Je.push({el:ie,x:u,y:v,z:_,t:0,life:H,vy:1.4})}function Gt(u,v,_,b,V=8,H=3,ie=.09,ce=.6,ue=9){for(let ye=0;ye<V&&rt.length<880;ye++){const ve=Math.random()*si,ne=Math.random();rt.push({x:u,y:v,z:_,vx:Math.cos(ve)*H*ne,vy:1.5+Math.random()*H,vz:Math.sin(ve)*H*ne,life:ce,t:0,s:ie*(.6+Math.random()*.8),c:b,g:ue})}}function bt(u,v,_,b,V=6,H=1.5,ie=.12,ce=.4){for(let ue=0;ue<V&&nt.length<390;ue++){const ye=Math.random()*si;nt.push({x:u,y:v,z:_,vx:Math.cos(ye)*H*Math.random(),vy:Math.random()*H,vz:Math.sin(ye)*H*Math.random(),life:ce,t:0,s:ie,c:b})}}function Yt(u,v,_,b,V=0){de.push({x:u,z:v,r:_,t:0,dur:b,poison:V,seeds:Array.from({length:Math.round(16+_*12)},()=>[Math.random()*si,Math.sqrt(Math.random()),Math.random()])})}function j(u){if(u.userData.skinned)return u.userData.mat;const v=nn.clone();return v.emissive=new Be(0),u.traverse(_=>{_.isMesh&&!_.userData.ink&&(_.material=v,_.castShadow=!0)}),Hi(u),v}function rn(u,v,_){for(const b of G.colliders)if(b.kind==="circle"){const V=u-b.x,H=v-b.z,ie=Math.hypot(V,H),ce=_+b.r;ie<ce&&ie>1e-5&&(u=b.x+V/ie*ce,v=b.z+H/ie*ce)}else{const V=bi(u,b.x0,b.x1),H=bi(v,b.z0,b.z1),ie=u-V,ce=v-H,ue=Math.hypot(ie,ce);if(ue<_)if(ue>1e-5)u=V+ie/ue*_,v=H+ce/ue*_;else{const ye=u-b.x0,ve=b.x1-u,ne=v-b.z0,pe=b.z1-v,Ae=Math.min(ye,ve,ne,pe);Ae===ye?u=b.x0-_:Ae===ve?u=b.x1+_:Ae===ne?v=b.z0-_:v=b.z1+_}}return[u,v]}function Tt(u,v,_,b,V){if(V.kind==="circle"){const ye=_-u,ve=b-v,ne=ye*ye+ve*ve||1,pe=bi(((V.x-u)*ye+(V.z-v)*ve)/ne,0,1);return Math.hypot(u+ye*pe-V.x,v+ve*pe-V.z)<V.r}let H=0,ie=1;const ce=_-u,ue=b-v;for(const[ye,ve,ne,pe]of[[u,ce,V.x0,V.x1],[v,ue,V.z0,V.z1]]){if(Math.abs(ve)<1e-9){if(ye<ne||ye>pe)return!1;continue}let Ae=(ne-ye)/ve,yt=(pe-ye)/ve;if(Ae>yt&&([Ae,yt]=[yt,Ae]),H=Math.max(H,Ae),ie=Math.min(ie,yt),H>ie)return!1}return!0}function k(u,v,_,b){for(const V of G.colliders)if(V.arrows&&!V.low&&!V.border&&Tt(u,v,_,b,V))return!1;return!0}function T(u,v){return G.bushes.some(_=>Math.hypot(_.x-u,_.z-v)<_.r*.95)}function Z(u,v){return de.some(_=>_.t<_.dur&&Math.hypot(_.x-u,_.z-v)<_.r)}function te(){const u=B_(),v=j(u),_=ws.find(H=>H.id===L.bow),b=u.userData.parts.bow;b&&(b.material=za({vertexColors:!0,emissive:new Be(_.wood).multiplyScalar(.25)})),n.add(u);const V=new gt(D,new vn({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));return V.scale.setScalar(.55),n.add(V),{x:0,z:0,vx:0,vz:0,face:Math.PI,hp:L.hp,model:u,mat:v,parts:u.userData.parts,inv:0,rollT:0,rollCd:0,rollDir:[0,1],smokeCd:0,fireT:0,invis:0,shadowCrit:!1,walk:0,aimFace:Math.PI,ring:V,hold:null,sneaking:!1,inBush:!1,shieldLeft:0,bushHealT:0,tuckT:0,trail:new Be(_.trail)}}function re(u){if(!u)return null;const v=cc(u);return j(v),n.add(v),{id:u,x:U.x-1,z:U.z+1,face:0,model:v,parts:v.userData.parts,t:0,cd:1,target:null,walk:0,swing:0}}function be(u,v={}){const _=dc[u.kind],b=L.map,V=1+(L.depth-1)*.1+b.diff*.45;let H;u.kind==="boss"?H=W_(u.boss):H=_.make();const ie=j(H);H.position.set(u.x,0,u.z),n.add(H);const ce={kind:u.kind,x:u.x,z:u.z,face:u.face??0,baseFace:u.face??0,model:H,mat:ie,parts:H.userData.parts,hp:_.hp*V*(u.elite?1.7:1),speed:_.speed*(u.elite?1.1:1)*(1+b.diff*.06),r:_.r*(u.elite?1.15:1),mode:u.mode,detect:u.mode==="alert"?1:0,alertDelay:0,act:"idle",actT:0,cd:.5+Math.random(),path:u.path,pi:0,wait:0,flash:0,burn:0,burnDps:0,poison:0,poisonT:0,slowT:0,slowF:0,kbx:0,kbz:0,walk:Math.random()*6,elite:!!u.elite,purse:Math.round(_.purse*(1+L.depth*.15)*(u.elite?2.5:1)),robbed:!1,robT:0,icon:null,iconKind:"",mark:0,lastX:0,lastZ:0,searchT:0,lookT:Math.random()*6,hitThisLunge:!1};if(ce.maxHp=ce.hp,u.elite&&H.userData.rig.scale.multiplyScalar(1.15),u.kind==="boss"){const ue=Rd[u.boss];ce.boss=ue,ce.bossId=u.boss,ce.hp=ce.maxHp=ue.hp*(1+b.diff*.15),ce.speed=ue.speed,ce.r=.8,ce.mode="alert",ce.detect=1,ce.phase=1,ce.atkQueue=[],ce.lastAtk="",ce.summons=0,H.userData.rig.scale.setScalar(ue.scale)}if(ce.mode!=="alert"){const ue=new gt(new Bn(1,20,-.62+Math.PI/2,1.24),new vn({color:16777215,transparent:!0,opacity:.16,depthWrite:!1}));ue.geometry.rotateX(-Math.PI/2),ue.position.y=.03,ue.renderOrder=2,n.add(ue),ce.cone=ue}return v.alert&&(ce.mode="alert",ce.detect=1),me.push(ce),ce}function Se(u){return u.kind==="hound"?5.2:u.kind==="crossbow"?7.5:6.4}function oe(u,v=!0){if(u.mode==="alert")return;const _=u.mode;if(u.mode="alert",u.detect=1,u.act="chase",u.cd=.4+Math.random()*.4,u.cone&&(n.remove(u.cone),u.cone.geometry.dispose(),u.cone=null),he(u,"alert",1),v){ht("alert");for(const b of me)b!==u&&b.mode!=="alert"&&Math.hypot(b.x-u.x,b.z-u.z)<(_==="sleep"?5:8.5)&&(b.alertDelay=b.alertDelay||.35+Math.random()*.4);L.alarmed||(L.alarmed=!0)}}function he(u,v,_=0){if(u.iconKind===v&&u.icon){u.iconT=_;return}u.icon&&(o.freeLabel(u.icon),u.icon=null),u.iconKind=v,u.iconT=_,v&&(u.icon=o.label("icon-lbl "+(v==="alert"?"alert":v==="sus"?"sus":v==="zz"?"zz":""),v==="alert"?"!":v==="sus"?"?":v==="zz"?"Zz":v==="purse"?"💰":""))}function xe(u,v,_={}){if(u.dead)return;let b=_.crit,V=!1;if(u.mode!=="alert"&&!u.boss&&!_.dot&&(V=!0,v*=L.stats.sneakMul),u.mark>0&&(v*=1.3),L.stats.frenzy&&U.hp<=2&&(v*=1.5),u.kind==="knight"&&_.dir!=null&&!_.dot&&u.act!=="stun"&&!V){const H=Math.atan2(-Math.sin(_.dir),-Math.cos(_.dir));if(Math.abs(Bi(u.face,H))<1)return Ct(u.x,1.6,u.z,"BLOCK","dmg block",.6),ht("block"),bt(u.x+Math.sin(u.face)*.4,1,u.z+Math.cos(u.face)*.4,16777215,5,2),u.mode!=="alert"&&oe(u),!1}if(u.hp-=v,u.flash=.1,!_.dot){const H=V?`HINTERHALT ${Math.round(v*10)/10}`:String(Math.round(v*10)/10);if(Ct(u.x+(Math.random()-.5)*.4,1.7+(u.boss?1.2:0),u.z,H,V?"dmg sneak":b?"dmg crit":"dmg",.75),Gt(u.x,1,u.z,dc[u.kind].color,b||V?10:5,3,.08,.45),!u.boss&&_.kb!==!1){const ie=_.dir??Sn(U.x,U.z,u.x,u.z),ce=(_.kbForce??2.6)*(u.kind==="knight"?.4:1);u.kbx+=Math.sin(ie)*ce,u.kbz+=Math.cos(ie)*ce}ht(b||V?"crit":"hit"),(b||V)&&(Bt=Math.max(Bt,.045)),V&&ht("sneak")}return!u.boss&&L.stats.execute&&u.hp>0&&u.hp/u.maxHp<L.stats.execute&&(u.hp=0,Ct(u.x,2.1,u.z,"GNADENSTOSS","dmg crit",.7)),u.hp<=0?(qe(u,V),!0):(!_.dot&&u.mode!=="alert"&&oe(u,!0),!0)}function qe(u,v){u.dead=!0,ht("death"),Gt(u.x,.9,u.z,dc[u.kind].color,u.boss?60:18,4.5,u.boss?.16:.1,.9),Gt(u.x,1.2,u.z,15777944,6,3,.08,.7),L.kills++,v&&L.sneak++,u.boss||(L.combo=(L.comboT>0?L.combo:0)+1,L.comboT=3,L.bestCombo=Math.max(L.bestCombo||0,L.combo),([3,5,8].includes(L.combo)||L.combo>=10&&L.combo%5===0)&&(Ct(u.x,2.5,u.z,`KOMBO x${L.combo}`,"dmg combo",.9),L.combo%5===0&&(ht("pick"),Ye=Math.max(Ye,.15))));const _=(u.robbed?Math.ceil(u.purse*.3):u.purse)+L.stats.bounty;_e(u.x,u.z,_),Math.random()<L.stats.heartDrop*(u.elite?3:1)&&!u.boss&&ae.push(Ge("heart",u.x,u.z)),L.stats.killHeal&&(L.killHealCount=(L.killHealCount||0)+1,L.killHealCount>=14-L.stats.killHeal*4&&(L.killHealCount=0,Ze(1))),L.stats.momentum&&(L.momentum=Math.min(10,(L.momentum||0)+1)),u.model.userData.anim&&!u.boss?(u.model.userData.anim.once("Death_A",1.6,!0),ut.push({m:u.model,t:1.4}),u.mat&&u.mat.emissive.set(0)):(n.remove(u.model),u.model.traverse(b=>{var V,H;b.isMesh&&b.material!==nn&&((H=(V=b.material).dispose)==null||H.call(V))})),u.cone&&(n.remove(u.cone),u.cone.geometry.dispose()),u.icon&&o.freeLabel(u.icon),u.boss&&So(u)}function Ee(){return L.comboT>0?Math.min(2.5,1+Math.max(0,(L.combo||0)-1)*.15):1}function _e(u,v,_){_=Math.round(_*L.stats.goldMul*Ee());let b=Math.min(12,Math.max(1,Math.ceil(_/3))),V=_;for(let H=0;H<b;H++){const ie=H===b-1?V:Math.round(_/b);V-=ie;const ce=Ge("coin",u,v);ce.value=ie,ae.push(ce)}}function Ge(u,v,_){const b=new gt(u==="coin"?I:u==="heart"?w:O,u==="orb"?new vn({color:16769162}):nn);b.castShadow=!0,u==="orb"&&(b.geometry=new ds(.32,1),b.material=new oa({color:16765002,emissive:16752672,emissiveIntensity:1.2,flatShading:!0})),n.add(b);const V=Math.random()*si,H=u==="coin"?1+Math.random()*2:0;return{kind:u,x:v,z:_,y:.6,vx:Math.cos(V)*H,vz:Math.sin(V)*H,vy:u==="coin"?4+Math.random()*2:0,mesh:b,t:0,value:1}}function Ke(u=1,v,_,b){var V;if((U==null?void 0:U.inv)<=0&&U.rollT<=0&&((V=U.model.userData.anim)==null||V.once("Hit_A",1.8)),!(U.inv>0||U.rollT>0||z!=="play")){if(U.shieldLeft>0){U.shieldLeft--,U.inv=.6,Ct(U.x,1.8,U.z,"GEBLOCKT","dmg block"),ht("block");return}if(U.hp-=u,U.inv=1,Ye=.35,Bt=.07,ht("hurt"),(L.combo||0)>=3&&Ct(U.x,2.3,U.z,"KOMBO VERLOREN","dmg block",.9),L.combo=0,L.comboT=0,Gt(U.x,1,U.z,13777712,10,3,.08,.5),v!=null){const H=Sn(v,_,U.x,U.z);U.vx+=Math.sin(H)*7,U.vz+=Math.cos(H)*7}if(b&&L.stats.thorns&&xe(b,L.stats.thorns,{kb:!1}),U.hp<=0){if(L.revives>0){L.revives--,U.hp=3,U.inv=2.5,o.toast("Wieder auf den Beinen!<small>Glückspfeil / Phönixfeder</small>"),bt(U.x,1,U.z,16765002,40,4,.15,.9);for(const H of me){const ie=Math.hypot(H.x-U.x,H.z-U.z);ie<4&&!H.boss&&(H.kbx+=(H.x-U.x)/ie*8,H.kbz+=(H.z-U.z)/ie*8)}return}Ls(!1)}}}function Ze(u){const v=U.hp;U.hp=Math.min(L.stats.maxHp,U.hp+u),U.hp>v&&(Ct(U.x,1.9,U.z,`+${U.hp-v} ❤`,"dmg heal"),ht("heart"))}function J(u,v,_,b={}){const V=L.stats,H=b.crit??(Math.random()<V.crit||U.shadowCrit);let ie=V.dmg*(H?V.critMul:1)*(b.mul??1);Pe.push({x:u,z:v,y:.95,dir:_,vx:Math.sin(_)*V.arrowSpeed,vz:Math.cos(_)*V.arrowSpeed,life:V.range,dmg:ie,crit:H,pierce:b.pierce??V.pierce,ric:b.ric??V.ricochet,hits:new Set,dist:0,scale:V.arrowScale*(b.scale??1),knife:!!b.knife,comp:!!b.comp,trail:b.trail||U.trail})}function we(){var ye;(ye=U.model.userData.anim)==null||ye.shoot();const u=L.stats;let v=U.aimFace,_=null,b=.28;for(const ve of me){if(Math.hypot(ve.x-U.x,ve.z-U.z)>12)continue;const pe=Math.abs(Bi(v,Sn(U.x,U.z,ve.x,ve.z)));pe<b&&(b=pe,_=ve)}_&&(v=Sn(U.x,U.z,_.x,_.z)),U.face=v;const V=1+u.multishot;let H=1;L.firstShot&&u.firstShot&&(H=2+u.firstShot,L.firstShot=!1);const ie=Math.random()<u.crit||U.shadowCrit;U.shadowCrit=!1;const ce=U.x+Math.sin(v)*.45,ue=U.z+Math.cos(v)*.45;for(let ve=0;ve<V;ve++)J(ce,ue,v+(V>1?(ve-(V-1)/2)*u.spread*(1+.2/V):0),{crit:ie,mul:H});for(let ve=0;ve<u.backShot;ve++)J(U.x,U.z,v+Math.PI+(ve-(u.backShot-1)/2)*.25,{crit:!1});ht("shoot");for(const ve of me)ve.mode!=="alert"&&Math.hypot(ve.x-U.x,ve.z-U.z)<3.2&&(ve.detect=Math.max(ve.detect,.6),ve.mode=ve.mode==="sleep"?"idle":ve.mode,ve.face=Sn(ve.x,ve.z,U.x,U.z));U.invis=Math.min(U.invis,.2)}function le(){js(),L={map:ii.find(_=>_.id===c.map)||ii[0],depth:1,levels:{},gold:30*(c.meta.gold||0),kills:0,sneak:0,rooms:0,bow:c.bow,companion:null,seed:Math.random()*1e9|0,rerolls:c.meta.reroll||0,revives:c.meta.phoenix||0,killHealCount:0,momentum:0,rescued:[]};const v=Mi(L.seed);for(let _=0;_<(c.meta.start||0);_++){const b=zr(L.levels,1,v)[0];b&&(L.levels[b.id]=(L.levels[b.id]||0)+1)}Me(),L.hp=L.stats.maxHp,c.stats.runs++,Aa(c),yo(),o.close(),o.hud.classList.remove("hidden"),Xe("fight")}function Me(){var v;const u=(v=L.stats)==null?void 0:v.maxHp;L.stats=ov(L.levels,c.meta,L.bow),L.companion==="tuck"&&(L.stats.healOnClear+=1),L.revives=Math.max(L.revives,0)+(L.stats.revive&&!L.phoenixUsed?L.phoenixUsed=1:0),U&&u&&L.stats.maxHp>u&&(U.hp+=L.stats.maxHp-u),o.setBoons(L.levels)}function De(u,v){if(v>=10)return["boss"];const _=Mi(L.seed+v*77),b={fight:46,elite:v>=3?13:0,treasure:10,camp:v>=3?9:0,merchant:v>=2?10:0,rescue:v>=2&&!L.companion?5+4*(c.meta.tavern||0):0},V=[];for(let H=0;H<u;H++){const ie=Object.entries(b).filter(([ue])=>!V.includes(ue)||ue==="fight");let ce=_()*ie.reduce((ue,[,ye])=>ue+ye,0);for(const[ue,ye]of ie)if(ce-=ye,ce<=0){V.push(ue);break}V.length<=H&&V.push("fight")}return v===5&&!V.includes("merchant")&&(V[V.length-1]="merchant"),v===8&&!V.includes("camp")&&(V[0]="camp"),V}function fe(){for(const u of me)n.remove(u.model),u.cone&&n.remove(u.cone),u.icon&&o.freeLabel(u.icon);for(const u of ae)n.remove(u.mesh);for(const u of Je)o.freeLabel(u.el);for(const u of(G==null?void 0:G.extra)||[])u.isObject3D?n.remove(u):o.freeLabel(u);G&&(n.remove(G.group),G.group.traverse(u=>{u.isInstancedMesh&&u.dispose()}));for(const u of ut)n.remove(u.m);ut=[],vt&&(n.remove(vt.mesh),vt=null),me=[],Pe=[],lt=[],ae=[],Je=[],de=[],Fe=[]}function Xe(u){var V;fe();const v=L.map,_=u==="rescue"&&!L.companion?Vi[Math.floor(Math.random()*Vi.length)].id:null;L.bossKind=u==="boss"?L.depth>=11?"prince":v.boss:L.bossKind,G=Ad(u,L.depth,L.seed+L.depth*1013,v,{prisoner:_,boss:L.bossKind}),G.extra=[],G.cleared=!1,G.rewardTaken=!1,G.t=0;for(const H of G.colliders)H.kind==="box"&&(H.x0<-In/2-1||H.x1>In/2+1||H.z1>Tn/2+1||H.z0<-Tn/2-1)&&(H.border=!0);n.add(G.group),n.background=new Be(v.sky),n.fog.color.set(v.fog),a.color.set(v.hemiSky),a.groundColor.set(v.hemiGround),r.color.set(v.sun),r.intensity=v.snow?2.1:2.5,r.position.set(7,16,9),r.target.position.set(0,0,0),G.gateTypes=De(G.gates.length,L.depth+1),G.gates.forEach((H,ie)=>{H.type=G.gateTypes[ie];const ce=Td[H.type];H.label=o.label("gate-lbl",`<span class="i">${ce.icon}</span>${ce.name}`),H.label.style.setProperty("--c",ce.color),G.extra.push(H.label)}),U||(U=te()),U.x=G.entry.x,U.z=G.entry.z,U.vx=U.vz=0,U.face=Math.PI,U.aimFace=Math.PI,U.inv=1,U.shieldLeft=L.stats.shield,U.hold=null,!ee&&L.companion&&(ee=re(L.companion)),ee&&(ee.x=U.x-1,ee.z=U.z+.6),L.firstShot=!0,L.momentum=0;for(const H of G.spawns)be(H);for(const H of G.special){if(H.kind==="chest"&&(H.mesh=new gt(cn("chest"),nn),H.mesh.castShadow=!0,Hi(H.mesh),H.mesh.position.set(H.x,0,H.z),n.add(H.mesh),G.extra.push(H.mesh)),H.kind==="pedestal"){const ie=He();H.item=ie[H.slot],H.mesh=new gt(H.item.kind==="heal"?w:H.item.kind==="boon"?new ds(.28,1):wd(),H.item.kind==="boon"?new oa({color:H.item.rare?5227519:13621468,emissive:H.item.rare?1731240:5592405,flatShading:!0}):nn),H.mesh.position.set(H.x,1,H.z),n.add(H.mesh),G.extra.push(H.mesh);const ce=new gt(cn("crate"),nn);Hi(ce),ce.scale.set(.8,.7,.8),ce.position.set(H.x,0,H.z),n.add(ce),G.extra.push(ce),G.colliders.push({kind:"circle",x:H.x,z:H.z,r:.35,arrows:!1,low:!0}),H.label=o.label("price",`${H.item.name}<br/><span class="n">${H.item.cost} Gold</span>`),G.extra.push(H.label)}if(H.kind==="prisoner"){H.mesh=H.companion?cc(H.companion):yd(),j(H.mesh),H.mesh.position.set(H.x,0,H.z),H.mesh.rotation.y=0,n.add(H.mesh),G.extra.push(H.mesh);const ie=H.mesh.userData.parts;ie!=null&&ie.armL&&(ie.armL.rotation.z=2.6,ie.armR.rotation.z=-2.6),(V=H.mesh.userData.anim)==null||V.loop("Sit_Floor_Idle")}}const b=Td[u];o.setRoom(u==="boss"?"👑 Boss":`${b.icon} ${b.name}`,L.depth>=11?"Thronsaal von Nottingham":`${L.map.short} · Raum ${L.depth}/10`),o.setBoss(null),(u==="fight"||u==="treasure")&&L.depth>=2&&Math.random()<.3&&setTimeout(()=>{z==="play"&&G&&!vt&&Fn()},2500),u==="boss"?o.toast(`${Rd[L.bossKind].name}<small>${L.bossKind==="prince"?"Der falsche König – hol dir das Gold des Volkes zurück!":"Verteidige das Gold von Sherwood!"}</small>`,2.6):L.depth===1?o.hint(e?"Linker Daumen laufen (halb gedrückt = schleichen) · rechter Daumen zielen":"WASD laufen · Maus zielen + klicken · C schleichen · Leertaste Rolle · Q Rauch",5):u==="rescue"?o.hint(_?`Befreie ${Vi.find(H=>H.id===_).name}!`:"Befreie den Dorfbewohner!",3.5):me.some(H=>H.mode!=="alert")&&o.hint("Schleich dich von hinten an Wachen heran, um ihren Geldbeutel zu klauen",3.5),se(),["camp","merchant"].includes(u)&&ir(!0),z="play",Ps(!1)}function He(){const u=Mi(L.seed+L.depth*31),v=1-.15*(c.meta.discount||0),_=H=>Math.round(H*v*(1+L.depth*.06)),b=zr(L.levels,1,u)[0],V=zr(L.levels,1,u,{minRarity:"rare"})[0];return[{kind:"heal",name:"❤ +2 Herzen",cost:_(18)},b?{kind:"boon",boon:b,name:`${b.icon} ${b.name}`,cost:_(40)}:{kind:"heal",name:"❤ +2 Herzen",cost:_(18)},V?{kind:"boon",boon:V,rare:!0,name:`${V.icon} ${V.name}`,cost:_(75)}:{kind:"heal",name:"❤ +2 Herzen",cost:_(18)}]}let vt=null;function Et(){if(!G||G.cleared||!["fight","elite"].includes(G.type)||(G.waves=G.waves??(L.depth>=7?2:1),G.wavesDone>=G.waves)||me.filter(b=>!b.dead).length>1)return!1;G.wavesDone=(G.wavesDone||0)+1;const v=3+Math.floor(L.depth/3)+L.map.diff,_=L.map.roster.filter(b=>b!=="knight"||L.depth>=4);for(let b=0;b<v;b++){const V=(Math.random()-.5)*(In-6),H=-Tn/2+2+Math.random()*3,ie=be({kind:_[Math.floor(Math.random()*_.length)],x:V,z:H,mode:"alert",face:0});ie&&(ie.mode="alert",ie.detect=1),bt(V,1,H,16734778,10,2.5)}return o.toast(`Verstärkung!<small>Welle ${G.wavesDone+1}</small>`,1.4),ht("alert"),Ye=Math.max(Ye,.2),!0}function Fn(){const u=new fn,v=new gt(cn("wagon"),nn);u.add(v);for(let V=0;V<5;V++){const H=new gt(I,nn);H.position.set((Math.random()-.5)*.8,1+Math.random()*.2,(Math.random()-.5)*.6),H.rotation.set(Math.random()*3,Math.random()*3,0),H.scale.setScalar(1.6),u.add(H)}Hi(u),u.traverse(V=>{V.isMesh&&!V.userData.inkOf&&(V.castShadow=!0)});const _=Math.random()<.5?1:-1,b=-Tn/2+5+Math.random()*(Tn-12);vt={mesh:u,x:-_*(In/2+2),z:b,dir:_,hp:10+L.depth*2,maxHp:10+L.depth*2,speed:2.2+L.map.diff*.3,label:o.label("gate-lbl",'<span class="i">💰</span>Goldkutsche!')},u.rotation.y=_>0?Math.PI/2:-Math.PI/2,n.add(u),Je.push({el:vt.label}),o.toast("Eine Goldkutsche!<small>Schiess sie an, bevor sie entkommt</small>",2.2)}function Hn(u){if(!vt)return;const v=vt;v.x+=v.dir*v.speed*u,v.mesh.position.set(v.x,Math.abs(Math.sin(Qe*9))*.05,v.z);const _=wt(v.x,2.4,v.z);v.label.style.transform=`translate(${_.x}px, ${_.y}px) translate(-50%,-100%)`,v.label.querySelector(".i").textContent="💰 "+Math.ceil(v.hp/v.maxHp*100)+"%";for(const b of Pe)if(!(b.comp||b.dead||b.hitWagon)&&Math.abs(b.x-v.x)<1.1&&Math.abs(b.z-v.z)<.8){b.hitWagon=!0,b.life=0,v.hp-=b.dmg||1,Gt(b.x,.9,b.z,16765002,5,2,.06,.4),ht("hit");const V=Ge("coin",v.x,v.z);V.value=1,ae.push(V)}if(v.hp<=0){_e(v.x,v.z,25+L.depth*6),bt(v.x,1,v.z,16765002,40,4,.18,1),Gt(v.x,.8,v.z,10119738,20,4,.12,.9),ht("boom"),Ye=.35,Ct(v.x,2.4,v.z,"GOLDKUTSCHE GEPLÜNDERT!","dmg combo",1.4),n.remove(v.mesh),o.freeLabel(v.label),vt=null;return}Math.abs(v.x)>In/2+3&&(o.toast("Die Kutsche ist entkommen …",1.2),n.remove(v.mesh),o.freeLabel(v.label),vt=null)}function ir(u){if(!G.cleared){G.cleared=!0;for(const v of G.gates)v.opening=!0;if(u||(ht("gate"),L.rooms++),!u&&L.stats.healOnClear&&U.hp<L.stats.maxHp&&Ze(L.stats.healOnClear),!u&&["fight","elite"].includes(G.type)){const v=Ge("orb",0,Math.min(U.z-1,3));v.x=bi(U.x,-6,6),v.z=bi(U.z-2,-8,8),v.y=1,v.elite=G.type==="elite",ae.push(v),o.toast("Raum gesäubert!<small>Hol dir den Segen</small>",1.6)}!u&&G.type==="treasure"&&o.hint("Öffne die Truhe",2.5)}}function Cs(u,v){z="cards",l.clearSticks();const _=Mi(Math.random()*1e9|0),b=()=>zr(L.levels,3,_,{minRarity:v,luck:L.stats.luck});let V=b();if(!V.length){z="play",_e(U.x,U.z-1,30);return}const H=()=>o.cards(u,V,L.levels,ie=>{L.levels[ie.id]=(L.levels[ie.id]||0)+1,Me(),ht("pick"),o.close(),z="play",o.toast(`${ie.icon} ${ie.name}`,1.4)},L.rerolls>0?{left:L.rerolls,fn:()=>{L.rerolls--,V=b(),H()}}:null);H()}function ua(u){z="transition",Ps(!0),ht("gate"),setTimeout(()=>{L.depth++,L.hp=U.hp,Xe(u.type)},380)}function Ps(u){document.getElementById("fade").classList.toggle("on",u)}function So(u){o.setBoss(null),_e(u.x,u.z,80+L.map.diff*40),bt(u.x,1.5,u.z,16765002,60,5,.18,1.2);for(const v of me)v.dead||(v.hp=0,qe(v,!1));if(L.map.id==="winter"&&L.bossKind==="sheriff"){o.toast("Der Sheriff ist besiegt!<small>Prinz John flieht in den Thronsaal … hinterher!</small>",3.2),setTimeout(()=>{z==="play"&&ua({type:"boss"})},5500);return}o.toast(L.bossKind==="prince"?"PRINZ JOHN BESIEGT!<small>Sherwood ist frei!</small>":"SIEG!<small>Sammle das Gold ein</small>",3),setTimeout(()=>{z==="play"&&Ls(!0)},5e3)}function Ls(u){if(z==="results")return;z="results",l.clearSticks();const v=L.map,_=Math.round(u?L.gold*1.5:L.gold*.6),b=[];c.ruhm+=_,c.stats.totalGold=(c.stats.totalGold||0)+_,c.stats.kills+=L.kills,c.stats.best=Math.max(c.stats.best||0,L.depth);for(const H of L.rescued)c.companions.includes(H)||(c.companions.push(H),b.push(`Neu im Begleiter-Buch: ${Vi.find(ie=>ie.id===H).name}`));if(u&&(c.stats.wins++,!c.beaten[v.id])){c.beaten[v.id]=!0;const H=ii.indexOf(v);ii[H+1]&&!c.maps.includes(ii[H+1].id)&&(c.maps.push(ii[H+1].id),b.push(`Neue Karte: ${ii[H+1].name}`)),v.id==="winter"&&!c.bows.includes("master")&&(c.bows.push("master"),b.push("Prinz John ist gestürzt! Robins Meisterbogen freigeschaltet!"))}Aa(c);const V=u?`Du bringst ${_} Gold zurück ins Dorf (inkl. Siegesbonus).`:`Der Sheriff hat dich erwischt. ${_} von ${Math.round(L.gold)} Gold konntest du retten.`;setTimeout(()=>{o.results(u,{msg:V+(L.bestCombo>=3?` · Beste Kombo: x${L.bestCombo}`:""),rooms:L.rooms,kills:L.kills,sneak:L.sneak,ruhm:_,unlocks:b},()=>{sr(),lr()})},u?300:900)}function sr(){fe(),U&&(n.remove(U.model,U.ring),U=null),ee&&(n.remove(ee.model),ee=null),G=null,L=null,z="menu";for(const u of Ie)u.x=9999}const Zn=[{id:"smith",x:-4.3,z:-2.2,ry:.35},{id:"tavern",x:4.3,z:-2.2,ry:-.35},{id:"chapel",x:0,z:-5.6,ry:0},{id:"herb",x:-4.6,z:3,ry:.6},{id:"market",x:4.6,z:3,ry:-.6}];let Zt=null,Di=[],ps=[],Vn=null;function ar(u){const v=pl.filter(_=>_.b===u).reduce((_,b)=>_+(c.meta[b.id]||0),0);return v===0?0:v<=2?1:v<=5?2:3}function $i(){Zt&&(n.remove(Zt),Zt.traverse(ne=>{var pe,Ae;ne.geometry&&ne.geometry!==nn&&((Ae=(pe=ne.geometry).dispose)==null||Ae.call(pe))}));for(const ne of Di)ne.el.remove();Di=[],ps=[],Zt=new fn;const u=ii[0];Ad("camp",1,4242,u,{}).group.children.forEach(ne=>{if(ne.isInstancedMesh&&(ne.name.startsWith("decor")||ne.name.startsWith("tree")||ne.name.startsWith("bush"))){const pe=ne.clone();pe.userData={},Zt.add(pe),ne.name.startsWith("decor")||Hi(pe)}else(ne.isMesh&&ne.geometry.type==="PlaneGeometry"||ne.isMesh&&!ne.isInstancedMesh&&ne.geometry.attributes.position.count>5e3)&&Zt.add(ne)});const _=(ne,pe,Ae,yt=0)=>(ne.position.set(pe,0,Ae),ne.rotation.y=yt,ne.traverse(Rt=>{Rt.isMesh&&!Rt.userData.ink&&(Rt.castShadow=!0,Rt.receiveShadow=!0)}),ne.material!==dl&&Hi(ne),Zt.add(ne),ne),b=new gt(new Bn(3.2,40),za({color:14200954}));b.rotation.x=-Math.PI/2,b.position.y=.01,b.receiveShadow=!0,Zt.add(b);const V=new gt(cn("barrel"),nn);_(V,0,.2),V.scale.set(1.6,.9,1.6),_(new gt(cn("campfire"),nn),1.6,1.3);const H=new gt(cn("flame"),dl);_(H,1.6,1.3),H.userData.flame=!0;for(const ne of Zn){const pe=ar(ne.id),Ae=new gt(tv(ne.id,pe),nn);_(Ae,ne.x,ne.z,ne.ry),Ae.userData.bid=ne.id;const yt=qf.find(Kt=>Kt.id===ne.id),Rt=document.createElement("div");Rt.className="lbl blabel",Rt.innerHTML=`${yt.icon} ${yt.name}<span class="lv">${pe?"★".repeat(pe):"Ruine"}</span>`,Rt.addEventListener("click",Kt=>{Kt.stopPropagation(),fi(ne.id)}),document.getElementById("labels").appendChild(Rt),Di.push({el:Rt,x:ne.x,y:2.2+pe*.45,z:ne.z})}const ie=new fn;ie.add(new gt(cn("torch"),nn));const ce=new gt(new hs(.9,.22,.05),za({color:13144152}));ce.position.set(.3,1.05,0),ie.add(ce);const ue=ce.clone();ue.position.set(-.25,.8,0),ue.rotation.y=.5,ie.add(ue),_(ie,0,4.6),ie.userData.bid="map";{const ne=document.createElement("div");ne.className="lbl blabel",ne.innerHTML="🗺️ Wegweiser",ne.addEventListener("click",pe=>{pe.stopPropagation(),fi("map")}),document.getElementById("labels").appendChild(ne),Di.push({el:ne,x:0,y:1.8,z:4.6})}const ye=Object.values(c.meta).reduce((ne,pe)=>ne+pe,0),ve=Math.min(14,2+ye);for(let ne=0;ne<ve;ne++){const pe=yd(ne);j(pe),_(pe,(Math.random()-.5)*6,(Math.random()-.5)*5),ps.push({m:pe,tx:0,tz:0,t:0,walk:0})}c.companions.forEach((ne,pe)=>{const Ae=cc(ne);j(Ae),_(Ae,-1.5+pe*.8,1.6),ps.push({m:Ae,tx:0,tz:0,t:Math.random()*3,walk:0,slow:!0})}),n.add(Zt)}function rr(u){for(const v of ps){if(v.t-=u,v.t<=0){const ie=Zn[Math.floor(Math.random()*Zn.length)];v.tx=ie.x*.6+(Math.random()-.5)*2,v.tz=ie.z*.6+1+(Math.random()-.5)*2,v.t=3+Math.random()*5}const _=v.tx-v.m.position.x,b=v.tz-v.m.position.z,V=Math.hypot(_,b),H=v.m.userData.parts;if(V>.2){const ie=v.slow?.8:1.2;v.m.position.x+=_/V*ie*u,v.m.position.z+=b/V*ie*u,v.m.rotation.y=$(v.m.rotation.y,Math.atan2(_,b),u*6),v.walk+=u*7}if(v.m.userData.anim)v.m.userData.anim.loop(V>.2?"Walking_A":"Idle"),v.m.userData.anim.update(u);else if(H!=null&&H.legL){const ie=V>.2?Math.sin(v.walk)*.6:0;H.legL.rotation.x=ie,H.legR.rotation.x=-ie,H.armL&&(H.armL.rotation.x=-ie*.6,H.armR.rotation.x=ie*.6)}}Zt.traverse(v=>{v.userData.flame&&v.scale.set(1+Math.sin(Qe*13)*.08,1+Math.sin(Qe*17)*.15,1)}),Math.random()<u*10&&nt.push({x:1.6+(Math.random()-.5)*.3,y:.5,z:1.3,vx:0,vy:1.4,vz:0,life:.7,t:0,s:.08,c:16756800});for(const v of Di){const _=wt(v.x,v.y,v.z),b=(v.el.offsetWidth||120)/2+6;_.x=Math.max(b,Math.min(innerWidth-b,_.x)),v.el.style.transform=`translate(${_.x}px, ${_.y}px) translate(-50%,-100%)`,v.el.style.display=Vn?"none":""}}function or(){const u=innerWidth/innerHeight,_=Math.max(14,12.2/2/(Math.tan(sl.degToRad(s.fov/2))*u)),b=Math.sin(Qe*.15)*.6;s.position.set(b,_*.78,_*.62+.5),s.lookAt(0,0,-.4)}function cr(){n.background=new Be(16766632),n.fog.color.set(16766632),n.fog.near=30,n.fog.far=80,a.color.set(16773340),a.groundColor.set(6982218),a.intensity=1.3,r.color.set(16767136),r.intensity=2.4,r.position.set(-7,12,8),r.target.position.set(0,0,0)}function lr(){z="menu",Vn=null,$i(),cr(),Zt.visible=!0,o.village(c,{go:()=>{js(),le()},open:fi})}function fi(u){Vn=u,js(),ht("pick"),o.sheet(c,u,{close:()=>{Vn=null,o.village(c,{go:()=>{js(),le()},open:fi})},map:v=>{c.map=v,Aa(c),fi(u)},bow:v=>{const _=ws.find(b=>b.id===v);if(!c.bows.includes(v)){if(c.ruhm<_.cost||(c.meta.smithy||0)<_.r)return;c.ruhm-=_.cost,c.bows.push(v),ht("coin")}c.bow=v,Aa(c),fi(u)},up:v=>{const _=pl.find(H=>H.id===v),b=c.meta[v]||0;if(b>=_.max)return;const V=_.cost(b);c.ruhm<V||(c.ruhm-=V,c.meta[v]=b+1,ht("gate"),Aa(c),$i(),bt(0,1,0,16765002,20,3,.15,.8),fi(u))}})}function yo(){Zt&&(Zt.visible=!1);for(const u of Di)u.el.style.display="none";Vn="run"}const pa=new z0,P=new ke;let K=null;i.addEventListener("pointerdown",u=>{K=[u.clientX,u.clientY]}),i.addEventListener("pointerup",u=>{if(z!=="menu"||!Zt||!Zt.visible||Vn||!K||Math.hypot(u.clientX-K[0],u.clientY-K[1])>12)return;P.set(u.clientX/innerWidth*2-1,-(u.clientY/innerHeight)*2+1),pa.setFromCamera(P,s);const v=pa.intersectObjects(Zt.children,!0);for(const _ of v){let b=_.object;for(;b&&!b.userData.bid;)b=b.parent;if(b!=null&&b.userData.bid){fi(b.userData.bid);return}}});function se(){Ie=[];const u=L.map.weather,v={petals:[16763100,16777215,16296136],pollen:[16773280,16777215],leaves:[14715434,15905850,13127722],snow:[16777215,15397631]}[u];for(let _=0;_<160;_++)Ie.push({x:(Math.random()-.5)*30,y:Math.random()*10,z:(Math.random()-.5)*34,s:u==="snow"?.07+Math.random()*.05:u==="leaves"?.1:.06,c:v[_%v.length],ph:Math.random()*si,kind:u})}function Q(u){const v=L.stats,_=U;_.inv=Math.max(0,_.inv-u),_.rollCd=Math.max(0,_.rollCd-u),_.smokeCd=Math.max(0,_.smokeCd-u),_.invis=Math.max(0,_.invis-u),_.fireT=Math.max(0,_.fireT-u);let b=l.move.x,V=l.move.y;_.sneaking=l.sneak&&(b||V);let H=v.moveSpeed*(_.sneaking?.5:1)*(v.frenzy&&_.hp<=2?1.2:1);if(l.consume("roll")&&_.rollCd<=0&&_.rollT<=0){const ne=Math.hypot(b,V);_.rollDir=ne>.1?[b/ne,V/ne]:[Math.sin(_.face),Math.cos(_.face)],_.rollT=.32,_.rollCd=v.rollCd,ht("roll"),_.rollId=(_.rollId||0)+1,v.smokeRoll&&Yt(_.x,_.z,1.7,2.5,v.smokeDmg),Gt(_.x,.2,_.z,14207136,6,2,.08,.4)}if(l.consume("smoke")&&_.smokeCd<=0){_.smokeCd=v.smokeCd,Yt(_.x,_.z,3.2,5.5,v.smokeDmg),ht("smoke");for(const ne of me)ne.mode==="alert"&&!ne.boss&&Math.hypot(ne.x-_.x,ne.z-_.z)<3.4&&(ne.mode="search",ne.searchT=3.5,ne.lastX=_.x,ne.lastZ=_.z,ne.detect=.5)}if(_.rollT>0){for(const ne of me)if(!(ne.dead||ne.boss||ne.rolledBy===_.rollId)&&Math.hypot(ne.x-_.x,ne.z-_.z)<ne.r+.45){ne.rolledBy=_.rollId;const pe=Math.max(1,Math.round(ne.purse*.35));ne.purse=Math.max(0,ne.purse-pe),_e(ne.x,ne.z,pe),Ct(ne.x,2,ne.z,`TASCHENDIEB +${pe}`,"dmg crit",.8),ht("coin"),ne.kbx+=Math.sin(Math.atan2(ne.x-_.x,ne.z-_.z))*5,ne.kbz+=Math.cos(Math.atan2(ne.x-_.x,ne.z-_.z))*5,ne.mode!=="sleep"&&(ne.act="stun",ne.actT=.6),Bt=Math.max(Bt,.03),ne.model.userData.anim&&ne.model.userData.anim.once("Hit_A",1.6)}if(_.rollT-=u,_.vx=_.rollDir[0]*11,_.vz=_.rollDir[1]*11,_.rollT<=0&&(v.shadowRoll&&(_.invis=v.shadowRoll,_.shadowCrit=!0),v.rollNova)){const ne=4+v.rollNova*2;for(let pe=0;pe<ne;pe++)J(_.x,_.z,pe/ne*si,{mul:.8,crit:!1});ht("shoot")}}else{const ne=b*H,pe=V*H;_.vx=Js(_.vx,ne,Math.min(1,u*14)),_.vz=Js(_.vz,pe,Math.min(1,u*14))}if([_.x,_.z]=rn(_.x+_.vx*u,_.z+_.vz*u,.34),G.cleared&&!G.rewardPending()){for(const ne of G.gates)if(ne.open&&Math.abs(_.x-ne.x)<1.2&&_.z<ne.z+1){ua(ne);return}}_.z=Math.max(_.z,-Tn/2+.6),l.aiming?_.aimFace=Math.atan2(l.aim.x,l.aim.y):Math.hypot(b,V)>.15&&(_.aimFace=Math.atan2(b,V));const ie=Math.hypot(_.vx,_.vz)>.4;if(l.firing&&_.rollT<=0){_.face=_.aimFace;const ne=v.fireInterval*(1-(L.momentum||0)*.04*v.momentum);_.fireT<=0&&(we(),_.fireT=ne)}else ie&&(_.face=_.aimFace);_.inBush=T(_.x,_.z),Re(),v.bushHeal&&_.inBush&&_.hp<v.maxHp&&(_.bushHealT+=u,_.bushHealT>6&&(_.bushHealT=0,Ze(1)));const ce=_.model.userData.rig,ue=_.parts;_.model.position.set(_.x,0,_.z),_.model.rotation.y=$(_.model.rotation.y,_.face,Math.min(1,u*18)),_.walk+=Math.hypot(_.vx,_.vz)*u*2.2;const ye=_.model.userData.anim;if(ye){_.rollT>0&&!_.rollAnim?(_.rollAnim=!0,ye.once("Dodge_Forward",1.7)):_.rollT<=0&&(_.rollAnim=!1);const ne=Math.hypot(_.vx,_.vz);ie?ye.loop(_.sneaking?"Walking_B":"Running_A",_.sneaking?1:Math.max(.75,Math.min(1.4,ne/4.6))):ye.loop("Idle"),ye.aim=(l.firing||l.aiming)&&_.rollT<=0,ye.update(u)}else{const ne=ie?Math.sin(_.walk)*.7:0;ue.legL.rotation.x=ne,ue.legR.rotation.x=-ne,ue.armR.rotation.x=l.firing?-1.4:-ne*.6,ue.armL.rotation.x=l.firing?-1.5:ne*.6,ce.position.y=ie?Math.abs(Math.cos(_.walk))*.05:0,ce.rotation.x=_.rollT>0?(.32-_.rollT)/.32*si:0,ce.scale.y=_.sneaking?.85:1,ce.position.y-=_.sneaking?.05:0}const ve=_.inv>0&&_.rollT<=0&&Math.floor(Qe*20)%2?.35:1;_.model.visible=ve>.5||_.inv<=0,_.mat.transparent=_.invis>0||_.inBush,_.mat.opacity=_.invis>0?.35:_.inBush?.65:1,_.ring.position.set(_.x,.04,_.z),_.ring.material.color.set(_.inBush?8060794:_.sneaking?10473727:16777215)}function $(u,v,_){return u+Bi(u,v)*_}function Te(u,v,_,b,V,H,ie,ce){var ve;const ue=U;return Math.hypot(ue.x-v,ue.z-_)<b&&H?((!ue.hold||ue.hold.key!==u)&&((ve=ue.hold)!=null&&ve.el&&o.freeLabel(ue.hold.el),ue.hold={key:u,t:0,el:o.label("ring",""),x:v,z:_}),ue.hold.t+=1/60*(60*Ue),ue.hold.el.style.setProperty("--p",Math.min(100,ue.hold.t/V*100)),ce&&!ue.hold.shown&&(o.hint(ce,1.2),ue.hold.shown=!0),ue.hold.t>=V&&(o.freeLabel(ue.hold.el),ue.hold=null,ie()),!0):(ue.hold&&ue.hold.key===u&&(o.freeLabel(ue.hold.el),ue.hold=null),!1)}let Ue=.016;function Re(){let u=!1;for(const v of G.special)v.done||(v.kind==="chest"&&(u=Te("chest",v.x,v.z,1.5,.7,G.cleared,()=>{v.done=!0,v.mesh.rotation.x=-.4,_e(v.x,v.z+.8,25+L.depth*4),bt(v.x,1,v.z,16765002,30,3),Cs("Schatztruhe!","rare")},"Truhe öffnen…")||u),v.kind==="campfire"&&(u=Te("fire",v.x,v.z,1.8,.6,!0,()=>{v.done=!0,ct()},"Am Feuer rasten…")||u),v.kind==="pedestal"&&(u=Te("ped"+v.slot,v.x,v.z+.2,1,.8,L.gold>=v.item.cost,()=>Oe(v),L.gold>=v.item.cost?"Kaufen…":"Zu wenig Gold")||u),v.kind==="prisoner"&&(u=Te("pris",v.x,v.z,1.6,1,G.cleared,()=>We(v),"Befreien…")||u));for(const v of me)if(!(v.robbed||v.mode==="alert"||v.boss||v.kind==="hound"||Math.hypot(U.x-v.x,U.z-v.z)>1.25||!(Math.abs(Bi(v.face,Sn(v.x,v.z,U.x,U.z)))>1.7||v.mode==="sleep"))&&(u=Te("rob"+me.indexOf(v),v.x,v.z,1.25,.65,!0,()=>{v.robbed=!0;const V=Math.round(v.purse*2*L.stats.goldMul);L.gold+=V,Ct(v.x,2,v.z,`GEKLAUT +${V}`,"dmg crit",1),ht("coin"),ht("sneak"),bt(v.x,1.3,v.z,16765002,14,2),L.stolen=(L.stolen||0)+1},"Geldbeutel klauen…")||u,u))break;!u&&U.hold&&(o.freeLabel(U.hold.el),U.hold=null)}function Oe(u){L.gold<u.item.cost||(L.gold-=u.item.cost,ht("coin"),u.done=!0,n.remove(u.mesh),o.freeLabel(u.label),u.item.kind==="heal"?Ze(2):(L.levels[u.item.boon.id]=(L.levels[u.item.boon.id]||0)+1,Me(),ht("pick"),o.toast(`${u.item.boon.icon} ${u.item.boon.name}`,1.4)))}function We(u){u.done=!0,bt(u.x,1.2,u.z,16777215,30,3);const v=u.mesh.userData.parts;if(v!=null&&v.armL&&(v.armL.rotation.z=0,v.armR.rotation.z=0),u.mesh.userData.anim&&(u.mesh.userData.anim.cur=null,u.mesh.userData.anim.loop("Cheer")),u.companion){const _=Vi.find(b=>b.id===u.companion);L.rescued.push(u.companion),L.companion=u.companion,n.remove(u.mesh),ee=re(u.companion),ee.x=u.x,ee.z=u.z,Me(),o.toast(`${_.icon} ${_.name} schliesst sich an!<small>Begleitet dich für den Rest dieses Raubzugs</small>`,2.8)}else o.toast("Dorfbewohner befreit!<small>+40 Gold zum Dank</small>",2),L.gold+=40;setTimeout(()=>Cs("Dank der Befreiten","common"),900)}function ct(){z="cards",l.clearSticks(),o.choice("Rast am Feuer","Wähle eins",[{label:"❤ Heilen (+3 Herzen)",fn:()=>{o.close(),z="play",Ze(3)}},{label:"✨ Segen verbessern",alt:!0,disabled:!Object.keys(L.levels).length,fn:()=>{const u=Mo.filter(b=>L.levels[b.id]&&L.levels[b.id]<b.max).slice(0,12);if(!u.length){o.close(),z="play",Ze(3);return}const v=Mi(Math.random()*1e9|0),_=u.sort(()=>v()-.5).slice(0,3);o.cards("Segen verbessern",_,L.levels,b=>{L.levels[b.id]++,Me(),ht("pick"),o.close(),z="play"})}}])}function pt(u){const v=U,_=v.invis>0||Z(v.x,v.z);for(const b of me){if(b.dead||(b.flash=Math.max(0,b.flash-u),b.cd=Math.max(0,b.cd-u),b.mark=Math.max(0,b.mark-u),b.burn>0&&(b.burn-=u,b.burnTick=(b.burnTick||0)+u,b.burnTick>.5&&(b.burnTick=0,xe(b,b.burnDps*.5,{dot:!0}),bt(b.x,1.2,b.z,16742954,3,1.2,.1))),b.poisonT>0?(b.poisonT-=u,b.poTick=(b.poTick||0)+u,b.poTick>.6&&(b.poTick=0,xe(b,b.poison*.35,{dot:!0}),bt(b.x,1.2,b.z,9109338,2,1,.08))):b.poison=0,b.dead))continue;for(const Ae of de)Ae.poison&&Ae.t<Ae.dur&&Math.hypot(Ae.x-b.x,Ae.z-b.z)<Ae.r&&(b.smokeTick=(b.smokeTick||0)+u,b.smokeTick>.7&&(b.smokeTick=0,xe(b,.5*Ae.poison,{dot:!0})));if(b.dead)continue;b.slowT=Math.max(0,b.slowT-u);let V=b.slowT>0?1-b.slowF:1;(ee==null?void 0:ee.id)==="alan"&&Math.hypot(ee.x-b.x,ee.z-b.z)<4&&(V*=.75);const H=b.speed*V,ie=Math.hypot(v.x-b.x,v.z-b.z),ce=Sn(b.x,b.z,v.x,v.z);let ue=0,ye=0;if(b.alertDelay>0&&(b.alertDelay-=u,b.alertDelay<=0&&(b.alertDelay=0,oe(b,!1))),b.mode!=="alert"&&b.mode!=="boss"){let Ae=!1;if(!_){const yt=Se(b)*(b.mode==="sleep"?.3:1)*(L.companion==="marian"?.9:1),Rt=Math.abs(Bi(b.face,ce))<.62||ie<1.1,Kt=v.inBush&&ie>1.4;if(ie<yt&&Rt&&!Kt&&k(b.x,b.z,v.x,v.z)){Ae=!0;const An=(1+3.2*(1-ie/yt))*(v.sneaking?.5:1)*L.stats.detectMul*(1+L.map.diff*.12)*(b.mode==="sleep"?.4:1);b.detect+=An*u}!v.sneaking&&ie<2.4&&Math.hypot(v.vx,v.vz)>3&&(b.detect+=u*.9,b.mode==="sleep"&&(b.mode="idle"))}if(Ae||(b.detect=Math.max(0,b.detect-u*.25)),b.detect>=1)oe(b);else if(b.detect>.3&&b.mode!=="sleep")b.iconKind!=="sus"&&(he(b,"sus"),ht("suspect")),b.face=$(b.face,ce,u*3);else if(b.iconKind==="sus"&&he(b,""),b.mode==="sleep")b.iconKind!=="zz"&&he(b,"zz");else if(b.mode==="search"){if(b.searchT-=u,Math.hypot(b.lastX-b.x,b.lastZ-b.z)>.6){const Rt=Sn(b.x,b.z,b.lastX,b.lastZ);ue=Math.sin(Rt)*H*.6,ye=Math.cos(Rt)*H*.6,b.face=$(b.face,Rt,u*6)}else b.face+=u*2.2;b.searchT<=0&&(b.mode="idle",b.baseFace=b.face)}else if(b.mode==="patrol"&&b.path){const yt=b.path[b.pi],Rt=Math.hypot(yt.x-b.x,yt.z-b.z);if(b.wait>0)b.wait-=u,b.face+=Math.sin(Qe*1.3+b.walk)*u*.8;else if(Rt<.3)b.pi=(b.pi+1)%b.path.length,b.wait=1.4;else{const Kt=Sn(b.x,b.z,yt.x,yt.z);ue=Math.sin(Kt)*H*.42,ye=Math.cos(Kt)*H*.42,b.face=$(b.face,Kt,u*5)}}else b.lookT+=u,b.face=b.baseFace+Math.sin(b.lookT*.6)*.9}else if(b.boss){const Ae=Ht(b,u,ie,ce,H);ue=Ae[0],ye=Ae[1]}else if(b.mode==="alert"){_&&ie>2?(b.lostT=(b.lostT||0)+u,b.lostT>1.5&&(b.mode="search",b.searchT=4,b.lastX=v.x,b.lastZ=v.z,b.lostT=0,b.detect=.6)):b.lostT=0;const Ae=Qt(b,u,ie,ce,H);ue=Ae[0],ye=Ae[1]}for(const Ae of me)if(Ae!==b&&!Ae.dead){const yt=b.x-Ae.x,Rt=b.z-Ae.z,Kt=Math.hypot(yt,Rt),An=b.r+Ae.r;Kt<An&&Kt>1e-4&&(ue+=yt/Kt*(An-Kt)*6,ye+=Rt/Kt*(An-Kt)*6)}b.kbx*=Math.pow(.002,u),b.kbz*=Math.pow(.002,u);const ve=b.x,ne=b.z;[b.x,b.z]=rn(b.x+(ue+b.kbx)*u,b.z+(ye+b.kbz)*u,b.r);const pe=Math.hypot(b.x-ve,b.z-ne)/Math.max(u,1e-4);if(b.model.position.set(b.x,0,b.z),b.model.rotation.y=$(b.model.rotation.y,b.face,Math.min(1,u*12)),b.walk+=pe*u*2.6,At(b,pe>.3,u),b.mat.emissive.setRGB(b.flash>0?1:b.burn>0?.25:0,b.flash>0?1:b.poisonT>0?.18:b.burn>0?.08:0,b.flash>0?1:b.slowT>0?.3:0),b.cone){const Ae=Se(b)*(b.mode==="sleep"?.3:1);b.cone.position.set(b.x,.03,b.z),b.cone.rotation.y=b.face,b.cone.scale.setScalar(Ae),b.cone.material.color.setRGB(1,1-b.detect*.8,1-b.detect),b.cone.material.opacity=.1+b.detect*.22,b.cone.visible=b.mode!=="sleep"}if(b.icon){const Ae=wt(b.x,b.boss?3.6:2.2,b.z);b.icon.style.transform=`translate(${Ae.x}px, ${Ae.y}px) translate(-50%,-100%)`,b.iconT>0&&(b.iconT-=u)<=0&&b.iconKind==="alert"&&he(b,"")}}me=me.filter(b=>!b.dead),!(!G.cleared&&z==="play"&&Et())&&!G.cleared&&me.length===0&&z==="play"&&G.type!=="boss"&&ir(!1)}const ze={guard:"1H_Melee_Attack_Stab",knight:"1H_Melee_Attack_Chop",crossbow:"1H_Ranged_Shoot",warden:"1H_Melee_Attack_Stab",taxman:"Throw",gisborne:"1H_Melee_Attack_Slice_Diagonal",sheriff:"1H_Melee_Attack_Chop",prince:"Spellcast_Shoot"};function At(u,v,_){const b=u.model.userData.anim;if(b){const ce=u.model.userData.kind;u.act!==u.lastAct&&(u.act==="reload"?b.once("1H_Ranged_Shoot",1.4):["lunge","swing","swingw","charge","dashing"].includes(u.act)&&b.once(u.act==="dashing"||u.act==="charge"?"Running_B":ze[ce]||"1H_Melee_Attack_Chop",1.4),u.lastAct=u.act);const ue=u.mode==="sleep"?"Lie_Idle":v?u.mode==="alert"||u.mode==="boss"?"Running_A":"Walking_A":u.act==="aim"||u.act==="bwind"?ce==="crossbow"?"1H_Ranged_Aiming":"Spellcasting":u.act==="windup"||ce==="knight"?"Blocking":"Idle";b.loop(ue,v&&u.mode!=="alert"?1:1.1),b.update(_);return}const V=u.parts;if(!V)return;const H=v?Math.sin(u.walk)*.7:0;if(V.legL2){V.legL.rotation.x=H,V.legR.rotation.x=-H,V.legL2.rotation.x=-H,V.legR2.rotation.x=H,V.tail&&(V.tail.rotation.y=Math.sin(Qe*12)*.5);return}V.legL.rotation.x=H,V.legR.rotation.x=-H;const ie=u.act==="windup"||u.act==="aim"||u.act==="bwind";V.armR.rotation.x=ie?-2.4:u.act==="lunge"||u.act==="swing"?-1.2:-H*.5,V.armL.rotation.x=u.kind==="knight"?-.9:ie?-1.4:H*.5,u.mode==="sleep"?(u.model.userData.rig.rotation.z=1.35,u.model.userData.rig.position.y=.25):(u.model.userData.rig.rotation.z=0,u.model.userData.rig.position.y=v?Math.abs(Math.cos(u.walk))*.05:0)}function Qt(u,v,_,b,V){let H=0,ie=0;const ce=U,ue=(ye=1)=>{H=Math.sin(b)*V*ye,ie=Math.cos(b)*V*ye,u.face=$(u.face,b,v*8)};if(u.actT-=v,u.kind==="guard"||u.kind==="hound"){const ye=u.kind==="hound"?1.2:1.7;if(u.act==="windup")u.face=$(u.face,b,v*4),u.actT<=0&&(u.act="lunge",u.actT=u.kind==="hound"?.16:.22,u.hitThisLunge=!1,ht("swing"));else if(u.act==="lunge"){const ve=u.kind==="hound"?10:8;H=Math.sin(u.face)*ve,ie=Math.cos(u.face)*ve,!u.hitThisLunge&&_<u.r+.55&&(u.hitThisLunge=!0,Ke(1,u.x,u.z,u)),u.actT<=0&&(u.act="recover",u.actT=u.kind==="hound"?.5:.6)}else u.act==="recover"?(u.kind==="hound"&&(H=-Math.sin(b)*V*.5,ie=-Math.cos(b)*V*.5),u.actT<=0&&(u.act="chase")):(ue(),_<ye&&u.cd<=0&&(u.act="windup",u.actT=u.kind==="hound"?.25:.45,u.cd=1.1))}else if(u.kind==="crossbow")if(u.act==="aim")u.face=$(u.face,b,v*(u.actT>.25?8:.5)),u.aimLine||(u.aimLine=new gt(new Nn(.06,1),new vn({color:16726570,transparent:!0,opacity:.5,depthWrite:!1})),u.aimLine.geometry.rotateX(-Math.PI/2),u.aimLine.geometry.translate(0,0,.5),n.add(u.aimLine)),u.aimLine.position.set(u.x,.9,u.z),u.aimLine.rotation.y=u.face,u.aimLine.scale.z=14,u.aimLine.material.opacity=u.actT<.25?.9:.35,u.actT<=0&&(n.remove(u.aimLine),u.aimLine=null,lt.push({x:u.x+Math.sin(u.face)*.5,z:u.z+Math.cos(u.face)*.5,vx:Math.sin(u.face)*12,vz:Math.cos(u.face)*12,life:1.6,src:u}),ht("bolt"),u.act="reload",u.actT=1.6);else{u.aimLine&&(n.remove(u.aimLine),u.aimLine=null);const ye=_<4?-1:_>8?1:0,ve=Math.sin(Qe*.7+u.walk)>0?1:-1;H=Math.sin(b)*V*ye+Math.cos(b)*V*.4*ve,ie=Math.cos(b)*V*ye-Math.sin(b)*V*.4*ve,u.face=$(u.face,b,v*6),u.act==="reload"&&u.actT>0||_<11&&k(u.x,u.z,ce.x,ce.z)&&u.cd<=0&&(u.act="aim",u.actT=.85,u.cd=.3)}else u.kind==="knight"&&(u.act==="stun"?u.actT<=0&&(u.act="chase"):u.act==="windup"?(u.face=$(u.face,b,v*3),u.actT<=0&&(u.act="swing",u.actT=.2,ht("swing"),_<2.2&&Math.abs(Bi(u.face,b))<1.1&&Ke(1,u.x,u.z,u))):u.act==="swing"?u.actT<=0&&(u.act="chase",u.cd=1.2):u.act==="cwind"?(u.face=$(u.face,b,v*5),u.actT<=0&&(u.act="charge",u.actT=.55,u.hitThisLunge=!1,ht("swing"))):u.act==="charge"?(H=Math.sin(u.face)*10,ie=Math.cos(u.face)*10,!u.hitThisLunge&&_<u.r+.5&&(u.hitThisLunge=!0,Ke(1,u.x,u.z,u)),u.actT<=0&&(u.act="stun",u.actT=1,Ct(u.x,2.2,u.z,"BENOMMEN","dmg block",.8))):(ue(.9),_<2&&u.cd<=0?(u.act="windup",u.actT=.6):_>4&&_<9&&u.cd<=0&&Math.random()<v*.4&&(u.act="cwind",u.actT=.7,u.cd=4)));return[H,ie]}function Ht(u,v,_,b,V){let H=0,ie=0;const ce=u.boss;u.barShown||(u.barShown=!0),o.setBoss(ce.name,u.hp/u.maxHp),u.phase===1&&u.hp<u.maxHp*.5&&(u.phase=2,u.speed*=1.2,o.toast("Er wird wütend!",1.4),Ye=.5),u.actT-=v;const ue=()=>{const ve=ce.attacks.filter(pe=>pe!==u.lastAtk&&!(pe.startsWith("summon")&&(me.length>3||u.summons>=(u.phase===2?3:1)))),ne=ve[Math.floor(Math.random()*ve.length)];return u.lastAtk=ne,ne};if(u.act==="idle"||u.act==="chase")return H=Math.sin(b)*V,ie=Math.cos(b)*V,u.face=$(u.face,b,v*6),u.actT<=0&&(u.cur=ue(),u.act="bwind",u.step=0,u.actT=u.cur==="combo"?.1:.75,u.cur==="dash"&&(u.dashDir=b)),[H,ie];const ye=()=>{u.act="chase",u.actT=u.phase===2?1:1.6};if(u.cur==="combo")u.act==="bwind"?(H=Math.sin(b)*V*1.3,ie=Math.cos(b)*V*1.3,u.face=$(u.face,b,v*8),(_<2.6||u.actT<-2)&&(u.act="swingw",u.actT=.42)):u.act==="swingw"&&(u.face=$(u.face,b,v*3),u.actT<=0&&(ht("swing"),Gt(u.x+Math.sin(u.face)*1.6,.8,u.z+Math.cos(u.face)*1.6,16777215,8,3),_<3&&Math.abs(Bi(u.face,b))<1.2&&Ke(1,u.x,u.z,u),u.step++,u.step<(u.phase===2?3:2)?(u.act="swingw",u.actT=.38):ye()));else if(u.cur==="dash")u.tele||(u.tele=new gt(new Nn(1.4,1),new vn({color:16726570,transparent:!0,opacity:.35,depthWrite:!1})),u.tele.geometry.rotateX(-Math.PI/2),u.tele.geometry.translate(0,0,.5),n.add(u.tele)),u.act==="bwind"?(u.dashDir=$(u.dashDir,b,v*2),u.face=u.dashDir,u.tele.position.set(u.x,.05,u.z),u.tele.rotation.y=u.dashDir,u.tele.scale.z=9,u.actT<=0&&(u.act="dashing",u.actT=.5,u.hitThisLunge=!1,ht("swing"))):u.act==="dashing"?(H=Math.sin(u.dashDir)*16,ie=Math.cos(u.dashDir)*16,!u.hitThisLunge&&_<1.4&&(u.hitThisLunge=!0,Ke(1,u.x,u.z,u)),u.actT<=0&&(n.remove(u.tele),u.tele=null,u.act="stun",u.actT=.7)):u.act==="stun"&&u.actT<=0&&ye();else if(u.cur==="volley"||u.cur==="spear"){if(u.face=$(u.face,b,v*5),u.actT<=0){const ve=u.cur==="spear"?3:u.phase===2?13:9,ne=u.cur==="spear"?.25:1.6;for(let pe=0;pe<ve;pe++){const Ae=u.face+(pe-(ve-1)/2)*(ne/Math.max(1,ve-1));lt.push({x:u.x+Math.sin(Ae),z:u.z+Math.cos(Ae),vx:Math.sin(Ae)*(u.cur==="spear"?15:9),vz:Math.cos(Ae)*(u.cur==="spear"?15:9),life:2,src:u,big:u.cur==="spear"})}ht("bolt"),u.step++,u.cur==="volley"&&u.step<(u.phase===2?2:1)?u.actT=.6:ye()}}else if(u.cur==="coinbombs"){if(u.act==="bwind"&&u.actT<=0){const ve=u.phase===2?7:5;for(let ne=0;ne<ve;ne++){const pe=Math.random()*si,Ae=ne===0?0:1+Math.random()*3.5,yt=bi(U.x+Math.cos(pe)*Ae,-In/2+1,In/2-1),Rt=bi(U.z+Math.sin(pe)*Ae,-Tn/2+1,Tn/2-1),Kt=new gt(O,new vn({color:16756768,transparent:!0,opacity:.35,depthWrite:!1}));Kt.position.set(yt,.05,Rt),Kt.scale.setScalar(1.5),n.add(Kt),Fe.push({x:yt,z:Rt,t:0,dur:1.2+ne*.08,r:1.5,mesh:Kt,sx:u.x,sz:u.z})}ye()}}else if(u.cur.startsWith("summon")&&u.actT<=0){u.summons++;const ve=u.cur==="summonHounds"?"hound":u.cur==="summonKnights"?"knight":"guard",ne=ve==="knight"?1:2;for(let pe=0;pe<ne;pe++){const Ae=(pe-.5)*6,yt=-Tn/2+2;be({kind:ve,x:Ae,z:yt,mode:"alert",face:0},{alert:!0}),bt(Ae,1,yt,16777215,12,2)}o.hint(`${ce.name} ruft Verstärkung!`,1.5),ye()}return[H,ie]}function Ut(u){var _;const v=L.stats;for(const b of Pe){if(v.homing&&!b.knife){let ce=null,ue=6;for(const ye of me){if(b.hits.has(ye))continue;const ve=Math.hypot(ye.x-b.x,ye.z-b.z);ve<ue&&Math.abs(Bi(b.dir,Sn(b.x,b.z,ye.x,ye.z)))<1.2&&(ue=ve,ce=ye)}if(ce){b.dir=$(b.dir,Sn(b.x,b.z,ce.x,ce.z),Math.min(1,u*3*v.homing));const ye=Math.hypot(b.vx,b.vz);b.vx=Math.sin(b.dir)*ye,b.vz=Math.cos(b.dir)*ye}}const V=b.x+b.vx*u,H=b.z+b.vz*u;b.dist+=Math.hypot(b.vx,b.vz)*u,b.life-=u;let ie=!1;for(const ce of G.colliders)if(ce.arrows&&!ce.low&&Tt(b.x,b.z,V,H,ce)){ie=!0;break}if(ie){b.life=-1,Gt(V,b.y,H,13144152,3,1.5,.05,.3);continue}for(const ce of me){if(ce.dead||b.hits.has(ce))continue;const ue=ce.r+.12*b.scale,ye=V-b.x,ve=H-b.z,ne=ye*ye+ve*ve||1,pe=bi(((ce.x-b.x)*ye+(ce.z-b.z)*ve)/ne,0,1);if(Math.hypot(b.x+ye*pe-ce.x,b.z+ve*pe-ce.z)>ue)continue;b.hits.add(ce);let Ae=b.dmg*(v.overdraw&&!b.comp?1+Math.min(1,b.dist/8)*.6*v.overdraw:1);const yt=xe(ce,Ae,{crit:b.crit,dir:b.dir});if(yt!==!1&&!b.knife&&!b.comp&&xn(ce,b),yt===!1){b.life=-1;break}if(b.ric>0){let Rt=null,Kt=6;for(const An of me){if(An===ce||An.dead||b.hits.has(An))continue;const th=Math.hypot(An.x-ce.x,An.z-ce.z);th<Kt&&(Kt=th,Rt=An)}if(Rt){b.ric--,b.dir=Sn(ce.x,ce.z,Rt.x,Rt.z);const An=Math.hypot(b.vx,b.vz);b.vx=Math.sin(b.dir)*An,b.vz=Math.cos(b.dir)*An,b.life=Math.max(b.life,.5),b.x=ce.x,b.z=ce.z;break}}if(b.pierce>0){b.pierce--;continue}b.life=-1;break}b.life>0&&(b.x=V,b.z=H)}Pe=Pe.filter(b=>b.life>0);for(const b of lt){b.x+=b.vx*u,b.z+=b.vz*u,b.life-=u;for(const V of G.colliders)if(V.arrows&&!V.low&&!V.border&&(V.kind==="circle"?Math.hypot(b.x-V.x,b.z-V.z)<V.r:b.x>V.x0&&b.x<V.x1&&b.z>V.z0&&b.z<V.z1)){b.life=-1,Gt(b.x,.9,b.z,9080988,3,1.5,.05,.3);break}b.life>0&&Math.hypot(b.x-U.x,b.z-U.z)<(b.big?.6:.42)&&(b.life=-1,Ke(1,b.x-b.vx*.05,b.z-b.vz*.05,(_=b.src)!=null&&_.dead?null:b.src)),(Math.abs(b.x)>In/2+1||Math.abs(b.z)>Tn/2+1)&&(b.life=-1)}lt=lt.filter(b=>b.life>0);for(const b of Fe){b.t+=u;const V=b.t/b.dur;b.mesh.material.opacity=.25+V*.45,b.mesh.scale.setScalar(b.r*(.4+.6*Math.min(1,V*1.5))),b.t>=b.dur&&(b.done=!0,n.remove(b.mesh),ht("boom"),Gt(b.x,.3,b.z,16765002,14,4,.1,.6),bt(b.x,.4,b.z,16752672,14,3,.2,.4),Ye=Math.max(Ye,.2),Math.hypot(U.x-b.x,U.z-b.z)<b.r&&Ke(1,b.x,b.z))}Fe=Fe.filter(b=>!b.done)}function xn(u,v){const _=L.stats;if(_.fire&&(u.burn=3,u.burnDps=_.fire+1),_.frost&&(u.slowT=2,u.slowF=.25+.15*_.frost),_.poison&&(u.poison=Math.min(12,u.poison+_.poison),u.poisonT=4),_.blast){const b=1+.4*_.blast;bt(u.x,.8,u.z,16752704,10,3,.16,.35),Gt(u.x,.6,u.z,16765056,6,3,.08,.4);for(const V of me)V!==u&&!V.dead&&Math.hypot(V.x-u.x,V.z-u.z)<b&&xe(V,v.dmg*.6,{dot:!0})}if(_.spark&&Math.random()<.15*_.spark){let b=u;const V=new Set([u]);for(let H=0;H<3;H++){let ie=null,ce=4.5;for(const ue of me){if(V.has(ue)||ue.dead)continue;const ye=Math.hypot(ue.x-b.x,ue.z-b.z);ye<ce&&(ce=ye,ie=ue)}if(!ie)break;V.add(ie);for(let ue=0;ue<=8;ue++)nt.push({x:Js(b.x,ie.x,ue/8),y:1.1+Math.random()*.2,z:Js(b.z,ie.z,ue/8),vx:0,vy:0,vz:0,life:.25,t:0,s:.1,c:11065599});xe(ie,v.dmg*1.5,{dot:!0}),b=ie}}}function Ne(u,v,_){let b=null,V=_;for(const H of me){if(H.dead)continue;const ie=Math.hypot(H.x-u,H.z-v);ie<V&&(V=ie,b=H)}return b}function Mn(u){const v=ee;if(!v)return;const _=L.stats.compLevel;v.cd-=u;const b=Ne(U.x,U.z,7),V=b&&(b.mode==="alert"||["john","wolf"].includes(v.id)&&b.mode==="alert");let H=U.x+Math.cos(U.face)*1.1,ie=U.z-Math.sin(U.face)*1.1+.2;const ce=v.id==="john"||v.id==="wolf";ce&&V&&(H=b.x,ie=b.z);const ue=Math.hypot(H-v.x,ie-v.z),ye=(ce?v.id==="wolf"?7:5:5.5)*(ue>4?1.6:1);let ve=!1;if(ue>(ce&&V?b.r+.6:.6)){const pe=Sn(v.x,v.z,H,ie);[v.x,v.z]=rn(v.x+Math.sin(pe)*ye*u,v.z+Math.cos(pe)*ye*u,.3),v.face=$(v.face,pe,u*8),ve=!0}Math.hypot(U.x-v.x,U.z-v.z)>12&&(v.x=U.x,v.z=U.z+1);const ne=v.parts;if(v.id==="john"||v.id==="wolf")V&&Math.hypot(b.x-v.x,b.z-v.z)<b.r+.9&&v.cd<=0&&(v.cd=v.id==="wolf"?.7:1.1,v.swing=.25,xe(b,(v.id==="wolf"?1.5:2)+_,{dir:v.face,kbForce:v.id==="john"?6:2,dot:!1}),ht("swing"));else if(v.id==="marian"||v.id==="will"){const pe=Ne(v.x,v.z,v.id==="marian"?9:7);if(pe&&pe.mode==="alert"&&v.cd<=0&&k(v.x,v.z,pe.x,pe.z)){v.cd=v.id==="marian"?Math.max(.7,1.7-.2*_):Math.max(.5,1.4-.2*_);const Ae=Sn(v.x,v.z,pe.x,pe.z);v.face=Ae,Pe.push({x:v.x,z:v.z,y:.9,dir:Ae,vx:Math.sin(Ae)*16,vz:Math.cos(Ae)*16,life:.8,dmg:v.id==="marian"?1.4+.5*_:1+.5*_,crit:!1,pierce:0,ric:0,hits:new Set,dist:0,scale:v.id==="will"?.6:.9,knife:v.id==="will",comp:!0,trail:new Be(v.id==="marian"?10475775:16738922)}),v.id==="marian"&&(pe.mark=4),v.swing=.2}}else if(v.id==="hamster"){const pe=Ne(v.x,v.z,3.8);if(pe&&pe.mode==="alert"&&v.cd<=0&&(v.cd=Math.max(1.2,3.2-.4*_),v.breath=.6,v.face=Sn(v.x,v.z,pe.x,pe.z)),v.breath>0){v.breath-=u;for(let Ae=0;Ae<3;Ae++){const yt=v.face+(Math.random()-.5)*.6,Rt=4+Math.random()*3;nt.push({x:v.x+Math.sin(v.face)*.3,y:.45,z:v.z+Math.cos(v.face)*.3,vx:Math.sin(yt)*Rt,vy:.5,vz:Math.cos(yt)*Rt,life:.4,t:0,s:.14,c:Math.random()<.5?16742954:16765002})}if(v.fireTick=(v.fireTick||0)+u,v.fireTick>.15){v.fireTick=0;for(const Ae of me)Math.hypot(Ae.x-v.x,Ae.z-v.z)<3&&Math.abs(Bi(v.face,Sn(v.x,v.z,Ae.x,Ae.z)))<.5&&(xe(Ae,.35+.25*_,{dot:!0}),Ae.burn=2,Ae.burnDps=1+_*.5)}}}else v.id==="tuck"?(v.t+=u,v.t>Math.max(14,34-5*_)&&U.hp<L.stats.maxHp&&(v.t=0,Ze(1),v.swing=.4)):v.id==="alan"&&Math.random()<u*3&&nt.push({x:v.x+(Math.random()-.5)*.6,y:1.4,z:v.z,vx:Math.random()-.5,vy:1.2,vz:0,life:.9,t:0,s:.09,c:15251711});if(v.swing=Math.max(0,v.swing-u),v.model.position.set(v.x,0,v.z),v.model.rotation.y=$(v.model.rotation.y,v.face,Math.min(1,u*10)),v.walk+=(ve?ye:0)*u*2.4,v.model.userData.anim){const pe=v.model.userData.anim;v.swing>0&&!v.swAnim?(v.swAnim=!0,v.id==="marian"?pe.shoot():pe.once(v.id==="john"?"2H_Melee_Attack_Chop":"Use_Item",1.5)):v.swing<=0&&(v.swAnim=!1),v.id==="marian"&&(pe.aim=v.swing>0||v.cd<.4),pe.loop(ve?"Running_A":"Idle"),pe.update(u)}else if(ne){const pe=ve?Math.sin(v.walk)*.7:0;ne.legL2?(ne.legL.rotation.x=pe,ne.legR.rotation.x=-pe,ne.legL2.rotation.x=-pe,ne.legR2.rotation.x=pe):(ne.legL.rotation.x=pe,ne.legR.rotation.x=-pe,ne.armR&&(ne.armR.rotation.x=v.swing>0?-2:-pe*.5),ne.armL&&(ne.armL.rotation.x=pe*.5))}v.model.userData.small&&(v.model.userData.rig.position.y=ve?Math.abs(Math.sin(v.walk*1.5))*.12:0)}let Mt=0;function Dn(u){const v=L.stats.arrowRain;if(v&&(Mt+=u,Mt>5-v)){const _=me.filter(ce=>ce.mode==="alert"&&!ce.dead);if(!_.length)return;Mt=0;const b=_[Math.floor(Math.random()*_.length)],V=b.x,H=b.z,ie=new gt(O,new vn({color:16777215,transparent:!0,opacity:.25,depthWrite:!1}));ie.position.set(V,.05,H),ie.scale.setScalar(1.4),n.add(ie),setTimeout(()=>{if(n.remove(ie),!!L){for(let ce=0;ce<10;ce++)nt.push({x:V+(Math.random()-.5)*2,y:3+Math.random(),z:H+(Math.random()-.5)*2,vx:0,vy:-14,vz:0,life:.22,t:0,s:.07,c:16773312});for(const ce of me)Math.hypot(ce.x-V,ce.z-H)<1.5&&xe(ce,L.stats.dmg*2,{dot:!0});ht("hit")}},500)}}function Wn(u){const v=L.stats;for(const _ of ae){_.t+=u,_.kind!=="orb"?(_.vy-=18*u,_.y+=_.vy*u,_.y<.25&&(_.y=.25,_.vy=Math.abs(_.vy)*.35,_.vx*=.6,_.vz*=.6),_.x+=_.vx*u,_.z+=_.vz*u,_.vx*=.97,_.vz*=.97):_.y=1+Math.sin(_.t*3)*.15;const b=Math.hypot(U.x-_.x,U.z-_.z),V=_.kind==="coin"?v.magnet:_.kind==="heart"?1.2:0;if(_.t>.45&&b<V){const H=Sn(_.x,_.z,U.x,U.z),ie=9;_.x+=Math.sin(H)*ie*u,_.z+=Math.cos(H)*ie*u}(ee==null?void 0:ee.id)==="much"&&_.kind==="coin"&&_.t>.6&&Math.hypot(ee.x-_.x,ee.z-_.z)<1.2&&(_.x=U.x,_.z=U.z),b<(_.kind==="orb"?.9:.55)&&_.t>.3&&(_.kind==="coin"?(L.gold+=_.value,ht("coin"),_.done=!0):_.kind==="heart"?U.hp<v.maxHp&&(Ze(1),_.done=!0):_.kind==="orb"&&(_.done=!0,Cs(_.elite?"Elite-Segen":"Wähle einen Segen",_.elite?"rare":"common"))),_.mesh.position.set(_.x,_.y,_.z),_.mesh.rotation.y=_.t*3,_.done&&n.remove(_.mesh)}ae=ae.filter(_=>!_.done)}function qn(u){let v=0;for(const _ of Pe)Y.set(0,_.dir,0),X.setFromEuler(Y),N.setScalar(_.scale*(_.knife?.7:1)),R.set(_.x,_.y,_.z),W.compose(R,X,N),f.setMatrixAt(v++,W),Math.random()<.7&&nt.length<380&&nt.push({x:_.x-Math.sin(_.dir)*.4,y:_.y,z:_.z-Math.cos(_.dir)*.4,vx:0,vy:0,vz:0,life:.18,t:0,s:.07*_.scale,c:_.trail.getHex()});f.count=v,f.instanceMatrix.needsUpdate=!0,v=0;for(const _ of lt)Y.set(0,Math.atan2(_.vx,_.vz),0),X.setFromEuler(Y),N.setScalar(_.big?2.2:1),R.set(_.x,.9,_.z),W.compose(R,X,N),p.setMatrixAt(v++,W),Math.random()<.5&&nt.length<380&&nt.push({x:_.x,y:.9,z:_.z,vx:0,vy:0,vz:0,life:.15,t:0,s:.07,c:16738890});p.count=v,p.instanceMatrix.needsUpdate=!0,v=0;for(const _ of rt){if(_.t+=u,_.t>_.life)continue;_.vy-=_.g*u,_.x+=_.vx*u,_.y+=_.vy*u,_.z+=_.vz*u,_.y<_.s/2&&(_.y=_.s/2,_.vy*=-.3,_.vx*=.7,_.vz*=.7);const b=1-Math.max(0,(_.t-_.life*.6)/(_.life*.4));Y.set(_.t*5,_.t*3,0),X.setFromEuler(Y),N.setScalar(_.s*b),R.set(_.x,_.y,_.z),W.compose(R,X,N),x.setMatrixAt(v,W),F.set(_.c),x.setColorAt(v,F),v++}rt=rt.filter(_=>_.t<=_.life),x.count=v,x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),v=0;for(const _ of nt){if(_.t+=u,_.t>_.life)continue;_.x+=_.vx*u,_.y+=_.vy*u,_.z+=_.vz*u;const b=1-_.t/_.life;X.identity(),N.setScalar(_.s*(.4+b*.6)),R.set(_.x,_.y,_.z),W.compose(R,X,N),S.setMatrixAt(v,W),F.set(_.c).multiplyScalar(b),S.setColorAt(v,F),v++}nt=nt.filter(_=>_.t<=_.life),S.count=v,S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),v=0;for(const _ of de){_.t+=u;const b=_.t<.3?_.t/.3:_.t>_.dur-.8?Math.max(0,(_.dur-_.t)/.8):1;for(const[V,H,ie]of _.seeds){if(v>=255)break;const ce=_.x+Math.cos(V+_.t*.3)*H*_.r*.85,ue=_.z+Math.sin(V+_.t*.3)*H*_.r*.85;Y.set(_.t+V,V,0),X.setFromEuler(Y),N.setScalar((.35+ie*.4)*b*(_.r/3)*1.15+.01),R.set(ce,.4+ie*1.2+Math.sin(_.t*2+V)*.1,ue),W.compose(R,X,N),y.setMatrixAt(v++,W)}C.color.set(_.poison?13166776:14673130)}de=de.filter(_=>_.t<_.dur),y.count=v,y.instanceMatrix.needsUpdate=!0,v=0;for(const _ of Ie){if(_.x>999)continue;_.ph+=u;const b=_.kind==="snow"?1.2:_.kind==="pollen"?.25:.9;_.y-=b*u,_.x+=Math.sin(_.ph*1.3)*u*(_.kind==="pollen"?.3:.8)+u*.3,_.z+=Math.cos(_.ph)*u*.3,_.y<0&&(_.y=9+Math.random()*2,_.x=it.x+(Math.random()-.5)*26,_.z=it.z+(Math.random()-.5)*30),Y.set(_.ph*2,_.ph,0),X.setFromEuler(Y),N.set(_.s,_.kind==="leaves"||_.kind==="petals"?_.s*.3:_.s,_.s),R.set(_.x,_.y,_.z),W.compose(R,X,N),A.setMatrixAt(v,W),F.set(_.c),A.setColorAt(v,F),v++}A.count=v,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0);for(const _ of Je){_.t+=u,_.y+=_.vy*u,_.vy*=.92;const b=wt(_.x,_.y,_.z);_.el.style.transform=`translate(${b.x}px, ${b.y}px) translate(-50%,-100%)`,_.el.style.opacity=String(Math.min(1,(_.life-_.t)/.25)),_.t>=_.life&&o.freeLabel(_.el)}Je=Je.filter(_=>_.t<_.life)}function Zi(u){var v,_;for(const b of G.gates){b.opening&&!b.open&&(b.bars.position.y-=u*3,b.bars.position.y<-2.2&&(b.open=!0,b.bars.visible=!1));const V=wt(b.x,3.1,b.z);b.label.style.transform=`translate(${V.x}px, ${V.y}px) translate(-50%,-100%)`,b.label.style.opacity=G.cleared?"1":"0.55"}for(const b of G.special){if(b.label&&!b.done){const V=wt(b.x,1.9,b.z);b.label.style.transform=`translate(${V.x}px, ${V.y}px) translate(-50%,-100%)`}b.mesh&&b.kind==="pedestal"&&(b.mesh.rotation.y+=u*1.5),b.kind==="campfire"||(v=G.camps)!=null&&v.length}for(const b of[...G.camps,...G.special.filter(V=>V.kind==="campfire")])Math.random()<u*14&&nt.push({x:b.x+(Math.random()-.5)*.4,y:.25,z:b.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.4,vy:1.5+Math.random(),vz:(Math.random()-.5)*.4,life:.6,t:0,s:.14,c:Math.random()<.5?16742954:16765002});if((_=U.hold)!=null&&_.el){const b=wt(U.hold.x,1.2,U.hold.z);U.hold.el.style.transform=`translate(${b.x}px, ${b.y}px)`}}let Pt=0;function Xt(u,v=!1){const _=innerWidth/innerHeight,b=_<1,V=b?11:Math.min(16,9.5+_*3.6),H=Pt||V/2/(Math.tan(sl.degToRad(s.fov/2))*_),ie=H*.74,ce=H*.67;n.fog.near=H+6,n.fog.far=H+40;let ue=0,ye=0;U&&(ue=bi(U.x,-In/2+(b?4:7),In/2-(b?4:7)),ye=bi(U.z-.8,-Tn/2+3,Tn/2-4));const ve=v?1:Math.min(1,u*5);it.x=Js(it.x,ue,ve),it.z=Js(it.z,ye,ve),Ft.set(it.x,ie,it.z+ce),s.position.copy(Ft),Ye>0&&(s.position.x+=(Math.random()-.5)*Ye,s.position.y+=(Math.random()-.5)*Ye,Ye=Math.max(0,Ye-u*1.5)),s.lookAt(it.x,0,it.z)}function ui(u){o.setHearts(U.hp,L.stats.maxHp,U.shieldLeft),o.setGold(L.gold),o.setCooldown("btn-roll",U.rollCd/L.stats.rollCd),o.setCooldown("btn-smoke",U.smokeCd/L.stats.smokeCd),o.tick(u)}let Dt=performance.now();function Qn(u){var _,b,V;requestAnimationFrame(Qn);let v=Math.min(.05,(u-Dt)/1e3);if(Dt=u,Ue=v,Qe+=v,z==="play"&&L){Bt>0&&(Bt-=v,v*=.08);const H=wt(U.x,1,U.z);if(l.update(H),G.rewardPending=()=>ae.some(ie=>ie.kind==="orb"),Q(v),z==="play"){pt(v),Mn(v),Hn(v),L.comboT>0&&(L.comboT-=v,L.comboT<=0&&L.combo>=3&&Ct(U.x,2.3,U.z,`Kombo ${L.combo} – Gold x${(1+(L.combo-1)*.15).toFixed(1)}`,"dmg",1)),(_=o.setCombo)==null||_.call(o,L.comboT>0&&L.combo>=2?L.combo:0,Ee(),Math.max(0,L.comboT/3));for(const ie of ut)ie.t-=v,(b=ie.m.userData.anim)==null||b.update(v),ie.t<=0&&n.remove(ie.m);ut=ut.filter(ie=>ie.t>0);for(const ie of G.special)(V=ie.mesh)!=null&&V.userData.anim&&ie.mesh.userData.anim.update(v);Ut(v),Dn(v),Wn(v),Zi(v)}Xt(v),U&&ui(v),qn(v)}else z==="menu"?(Zt&&Zt.visible&&(or(),rr(v),qn(v)),o.tick(v)):(U&&(Xt(v),qn(v)),o.tick(v));t.render(n,s)}function Ii(){const u=innerWidth,v=innerHeight;t.setSize(u,v,!1),s.aspect=u/v,s.fov=40,s.far=200,s.updateProjectionMatrix()}addEventListener("resize",Ii),Ii(),document.getElementById("btn-pause").addEventListener("click",u=>{u.stopPropagation(),Ds()}),document.addEventListener("visibilitychange",()=>{document.hidden&&z==="play"&&Ds()}),addEventListener("keydown",u=>{(u.code==="Escape"||u.code==="KeyP")&&(z==="play"?Ds():z==="paused"&&eh())});function Ds(){z==="play"&&(z="paused",l.clearSticks(),o.pause({resume:eh,muted:Cd,toggleMute:()=>hv(!Cd()),quit:()=>{o.close(),z="play",Ls(!1)},info:`${L.map.name} · Bogen: ${ws.find(u=>u.id===L.bow).name}${L.companion?" · "+Vi.find(u=>u.id===L.companion).name:""}<br/>Gold im Beutel: ${Math.round(L.gold)}`}))}function eh(){o.close(),z="play",Dt=performance.now()}$i(),cr(),Vn="title",o.title(()=>{js(),lr()}),requestAnimationFrame(Qn),window.__game={ready:!0,get state(){return z},get run(){return L},get enemies(){return me},get player(){return U},get pickups(){return ae},get room(){return G},startRun:()=>{js(),le()},enterRoom:u=>{L.depth=u==="boss"?10:L.depth,Xe(u)},save:()=>c,openCards:Cs,killAll:()=>{for(const u of[...me])xe(u,9999,{dot:!0})},cam:u=>{Pt=u}}}function jf(i){const e=new Map,t=new Map,n=i.clone();return Jf(i,n,function(s,a){e.set(a,s),t.set(s,a)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const a=s,r=e.get(s),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Jf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Jf(i.children[n],e.children[n],t)}class mv extends da{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vv(t)}),this.register(function(t){return new Mv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new yv(t)}),this.register(function(t){return new wv(t)}),this.register(function(t){return new Tv(t)}),this.register(function(t){return new Ev(t)}),this.register(function(t){return new _v(t)}),this.register(function(t){return new Av(t)}),this.register(function(t){return new Sv(t)}),this.register(function(t){return new Cv(t)}),this.register(function(t){return new Rv(t)}),this.register(function(t){return new bv(t)}),this.register(function(t){return new Dd(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dd(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Iv(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Oa.extractUrlBase(e);r=Oa.resolveURL(c,this.path)}else r=Oa.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Df(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yf){try{r[xt.KHR_BINARY_GLTF]=new Nv(e)}catch(d){s&&s(d);return}a=JSON.parse(r[xt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Kv(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const d=a.extensionsUsed[h],f=a.extensionsRequired||[];switch(d){case xt.KHR_MATERIALS_UNLIT:r[d]=new xv;break;case xt.KHR_DRACO_MESH_COMPRESSION:r[d]=new Fv(a,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:r[d]=new Uv;break;case xt.KHR_MESH_QUANTIZATION:r[d]=new kv;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function gv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function an(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bv{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new Be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Nf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new M0(h),c.distance=d;break;case"spot":c=new _0(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class xv{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return vn}extendParams(e,t,n){const s=[];e.color=new Be(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Gn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,dn))}return Promise.all(s)}}class _v{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class vv{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(a,a)}return Promise.all(s)}}class Mv{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Sv{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class yv{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,dn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class wv{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class Tv{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],Gn),Promise.all(s)}}class Ev{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Av{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const a=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,dn)),Promise.all(s)}}class Rv{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class Cv{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return an(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Pv{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class Lv{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class Dv{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class Dd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,f=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,f,s.mode,s.filter).then(function(p){return p.buffer}):r.ready.then(function(){const p=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(p),h,d,f,s.mode,s.filter),p})})}else return null}}class Iv{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,p=[];for(const g of d){const M=new st,x=new B,m=new un,S=new B(1,1,1),C=new Gi(g.geometry,g.material,f);for(let E=0;E<f;E++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,E),l.SCALE&&S.fromBufferAttribute(l.SCALE,E),C.setMatrixAt(E,M.compose(x,m,S));let y=null;for(const E in l)if(E==="_COLOR_0"){const A=l[E];C.instanceColor=new ys(A.array,A.itemSize,A.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){const I=C.geometry;y=new $t,y.name=I.name;for(const w in I.attributes)y.setAttribute(w,I.attributes[w]);for(const w in I.morphAttributes)y.morphAttributes[w]=I.morphAttributes[w];I.index!==null&&y.setIndex(I.index),y.morphTargetsRelative=I.morphTargetsRelative;for(const w of I.groups)y.addGroup(w.start,w.count,w.materialIndex);I.boundingBox!==null&&(y.boundingBox=I.boundingBox.clone()),I.boundingSphere!==null&&(y.boundingSphere=I.boundingSphere.clone()),y.drawRange.start=I.drawRange.start,y.drawRange.count=I.drawRange.count,y.userData=Object.assign({},I.userData),C.geometry=y}const A=l[E];y.setAttribute(E,new ys(A.array,A.itemSize,A.normalized))}Jt.prototype.copy.call(C,g),this.parser.assignFinalMaterial(C),p.push(C)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const Yf="glTF",Ra=12,Id={JSON:1313821514,BIN:5130562};class Nv{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ra,a=new DataView(e,Ra);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===Id.JSON){const c=new Uint8Array(e,Ra+r,o);this.content=n.decode(c)}else if(l===Id.BIN){const c=Ra+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Fv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const d=ml[h]||h.toLowerCase();o[d]=r[h]}for(const h in e.attributes){const d=ml[h]||h.toLowerCase();if(r[h]!==void 0){const f=n.accessors[e.attributes[h]],p=na[f.componentType];c[d]=p.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(d,f){s.decodeDracoFile(h,function(p){for(const g in p.attributes){const M=p.attributes[g],x=l[g];x!==void 0&&(M.normalized=x)}d(p)},o,c,Gn,f)})})}}class Uv{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class kv{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}}class $f extends ca{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,f=d*d,p=f*d,g=e*c,M=g-c,x=-2*p+3*f,m=p-f,S=1-x,C=m-f+d;for(let y=0;y!==o;y++){const E=r[M+y+o],A=r[M+y+l]*h,I=r[g+y+o],w=r[g+y]*h;a[y]=S*E+C*A+x*I+m*w}return a}}const Ov=new un;class zv extends $f{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return Ov.fromArray(a).normalize().toArray(a),a}}const jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nd={9728:sn,9729:ln,9984:af,9985:Kr,9986:La,9987:Wi},Fd={33071:Si,33648:to,10497:sa},fc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ml={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bv={CUBICSPLINE:void 0,LINEAR:qa,STEP:Wa},uc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new oa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ls})),i.DefaultMaterial}function vs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Hv(i,e,t){let n=!1,s=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;r.push(f)}if(s){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(a){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Vv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wv(i){let e;const t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pc(t.attributes):e=i.indices+":"+pc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pc(i.targets[n]);return e}function pc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Xv=new st;class Kv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?this.textureLoader=new g0(this.options.manager):this.textureLoader=new y0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Df(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return vs(a,o,s),xi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(Oa.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=fc[s.type],o=na[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new mn(c,r,l))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=fc[s.type],c=na[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let M,x;if(p&&p!==d){const m=Math.floor(f/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let C=t.cache.get(S);C||(M=new c(o,m*p,s.count*p/h),C=new _p(M,p/h),t.cache.add(S,C)),x=new Fl(C,l,f%p/h,g)}else o===null?M=new c(s.count*l):M=new c(o,f,s.count*l),x=new mn(M,l,g);if(s.sparse!==void 0){const m=fc.SCALAR,S=na[s.sparse.indices.componentType],C=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new S(r[1],C,s.sparse.count*m),A=new c(r[2],y,s.sparse.count*l);o!==null&&(x=new mn(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let I=0,w=E.length;I<w;I++){const D=E[I];if(x.setX(D,A[I*l]),l>=2&&x.setY(D,A[I*l+1]),l>=3&&x.setZ(D,A[I*l+2]),l>=4&&x.setW(D,A[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(a.samplers||{})[r.sampler]||{};return h.magFilter=Nd[f.magFilter]||ln,h.minFilter=Nd[f.minFilter]||Wi,h.wrapS=Fd[f.wrapS]||sa,h.wrapT=Fd[f.wrapT]||sa,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==ln,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=s.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(M){const x=new pn(M);x.needsUpdate=!0,f(x)}),t.load(Oa.resolveURL(d,a.path),g,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),xi(d,r),d.userData.mimeType=r.mimeType||qv(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[xt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new yf,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Sf,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return oa}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){const d=s[xt.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),c.push(d.extendParams(o,a,t))}else{const d=a.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Gn),o.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,dn)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=vi);const h=a.alphaMode||uc.OPAQUE;if(h===uc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===uc.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==vn&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ke(1,1),a.normalTexture.scale!==void 0)){const d=a.normalTexture.scale;o.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&r!==vn&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==vn){const d=a.emissiveFactor;o.emissive=new Be().setRGB(d[0],d[1],d[2],Gn)}return a.emissiveTexture!==void 0&&r!==vn&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,dn)),Promise.all(c).then(function(){const d=new r(o);return a.name&&(d.name=a.name),xi(d,a),t.associations.set(d,{materials:e}),a.extensions&&vs(s,d,a),d})}createUniqueName(e){const t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ud(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Wv(c),d=s[h];if(d)r.push(d.promise);else{let f;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=Ud(new $t,c,t),c.mode===jn.TRIANGLE_STRIP?f=f.then(p=>Sd(p,uf)):c.mode===jn.TRIANGLE_FAN&&(f=f.then(p=>Sd(p,il))),s[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Gv(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,g=h.length;p<g;p++){const M=h[p],x=r[p];let m;const S=c[p];if(x.mode===jn.TRIANGLES||x.mode===jn.TRIANGLE_STRIP||x.mode===jn.TRIANGLE_FAN||x.mode===void 0){const C=a.isSkinnedMesh===!0,y=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");C&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=C&&y?new vf(M,S):new gt(M,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(x.mode===jn.LINES)m=new Rp(M,S);else if(x.mode===jn.LINE_STRIP)m=new Ol(M,S);else if(x.mode===jn.LINE_LOOP)m=new Cp(M,S);else if(x.mode===jn.POINTS)m=new Pp(M,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(m.geometry.morphAttributes).length>0&&Vv(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),xi(m,a),x.extensions&&vs(s,m,x),t.assignFinalMaterial(m),d.push(m)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return a.extensions&&vs(s,d[0],a),d[0];const f=new fn;a.extensions&&vs(s,f,a),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pn(sl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new go(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d){o.push(d);const f=new st;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ul(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let d=0,f=s.channels.length;d<f;d++){const p=s.channels[d],g=s.samplers[p.sampler],M=p.target,x=M.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(r.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",S)),c.push(g),h.push(M))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],p=d[1],g=d[2],M=d[3],x=d[4],m=[];for(let C=0,y=f.length;C<y;C++){const E=f[C],A=p[C],I=g[C],w=M[C],D=x[C];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const O=n._createAnimationTracks(E,A,I,w,D);if(O)for(let W=0;W<O.length;W++)m.push(O[W])}const S=new rl(a,void 0,m);return xi(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Xv)});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){const p=h.userData.pivot,g=d[0];h.pivot=new B().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Mf:c.length>1?h=new fn:c.length===1?h=c[0]:h=new Jt,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(a.name&&(h.userData.name=a.name,h.name=r),xi(h,a),a.extensions&&vs(n,h,a),a.matrix!==void 0){const d=new st;d.fromArray(a.matrix),h.applyMatrix4(d)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){const d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new fn;n.name&&(a.name=s.createUniqueName(n.name)),xi(a,n),n.extensions&&vs(t,a,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){const f=l[h];f.parent!==null?a.add(jf(f)):a.add(f)}const c=h=>{const d=new Map;for(const[f,p]of s.associations)(f instanceof Yn||f instanceof pn)&&d.set(f,p);return h.traverse(f=>{const p=s.associations.get(f);p!=null&&d.set(f,p)}),d};return s.associations=c(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}ss[a.path]===ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ss[a.path]){case ss.weights:h=Ya;break;case ss.rotation:h=$a;break;case ss.translation:case ss.scale:h=lo;break;default:switch(n.itemSize){case 1:h=Ya;break;case 2:case 3:default:h=lo;break}break}const d=s.interpolation!==void 0?Bv[s.interpolation]:qa,f=this._getArrayFromAccessor(n);for(let p=0,g=l.length;p<g;p++){const M=new h(l[p]+"."+ss[a.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),r.push(M)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=gl(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof $a?zv:$f;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function jv(i,e,t){const n=e.attributes,s=new Ci;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),o.normalized){const h=gl(na[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new B,l=new B;for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const M=gl(na[f.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new Pi;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function Ud(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){i.setAttribute(o,l)})}for(const r in n){const o=ml[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return St.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),xi(i,e),jv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Hv(i,e.targets,t):i})}var Jv=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),a,r=WebAssembly.instantiate(s,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var S=new Uint8Array(m.length),C=0;C<m.length;++C){var y=m.charCodeAt(C);S[C]=y>96?y-97:y>64?y-39:y+4}for(var E=0,C=0;C<m.length;++C)S[E++]=S[C]<60?n[S[C]]:(S[C]-60)*64+S[++C];return S.buffer.slice(0,E)}function l(m,S,C,y,E,A,I){var w=m.exports.sbrk,D=y+3&-4,O=w(D*E),W=w(A.length),X=new Uint8Array(m.exports.memory.buffer);X.set(A,W);var Y=S(O,y,E,W,A.length);if(Y==0&&I&&I(O,D,E),C.set(X.subarray(O,O+y*E)),w(O-w(0)),Y!=0)throw new Error("Malformed buffer data: "+Y)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(m){var S={object:new Worker(m),pending:0,requests:{}};return S.object.onmessage=function(C){var y=C.data;S.pending-=y.count,S.requests[y.id][y.action](y.value),delete S.requests[y.id]},S}function g(m){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+l.toString()+x.toString(),C=new Blob([S],{type:"text/javascript"}),y=URL.createObjectURL(C),E=d.length;E<m;++E)d[E]=p(y);for(var E=m;E<d.length;++E)d[E].object.postMessage({});d.length=m,URL.revokeObjectURL(y)}function M(m,S,C,y,E){for(var A=d[0],I=1;I<d.length;++I)d[I].pending<A.pending&&(A=d[I]);return new Promise(function(w,D){var O=new Uint8Array(C),W=++f;A.pending+=m,A.requests[W]={resolve:w,reject:D},A.object.postMessage({id:W,count:m,size:S,source:O,mode:y,filter:E},[O.buffer])})}function x(m){var S=m.data;self.ready.then(function(C){if(!S.id)return self.close();try{var y=new Uint8Array(S.count*S.size);l(C,C.exports[S.mode],y,S.count,S.size,S.source,C.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:y},[y.buffer])}catch(E){self.postMessage({id:S.id,count:S.count,action:"reject",value:E})}})}return{ready:r,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,S,C,y,E){l(a,a.exports.meshopt_decodeVertexBuffer,m,S,C,y,a.exports[c[E]])},decodeIndexBuffer:function(m,S,C,y){l(a,a.exports.meshopt_decodeIndexBuffer,m,S,C,y)},decodeIndexSequence:function(m,S,C,y){l(a,a.exports.meshopt_decodeIndexSequence,m,S,C,y)},decodeGltfBuffer:function(m,S,C,y,E,A){l(a,a.exports[h[E]],m,S,C,y,a.exports[c[A]])},decodeGltfBufferAsync:function(m,S,C,y,E){return d.length>0?M(m,S,C,h[y],c[E]):r.then(function(){var A=new Uint8Array(m*S);return l(a,a.exports[h[y]],A,m,S,C,a.exports[c[E]]),A})}}}();const Gr=["knight","barbarian","mage","rogue","rogue_hooded"],Ba={};let Zf=[];const kd=1.3;async function Yv(i){const e=new mv;e.setMeshoptDecoder(Jv);const t=new URL("./chars/",document.baseURI).href,n=Gr.map(()=>0),s={knight:182,barbarian:164,mage:147,rogue:159,rogue_hooded:1029},a=Object.values(s).reduce((l,c)=>l+c,0),r=()=>i==null?void 0:i(Gr.reduce((l,c,h)=>l+n[h]*s[c],0)/a),o=await Promise.all(Gr.map((l,c)=>e.loadAsync(t+l+".glb?v=1",h=>{n[c]=h.total?h.loaded/h.total:Math.min(1,h.loaded/(s[l]*1024)),r()})));Gr.forEach((l,c)=>{const h=o[c];Ba[l]=h.scene;let d=null;h.scene.traverse(p=>{p.isMesh&&p.material.map&&!d&&(d=p.material.map)}),Ba[l].userData.tex=d;const f=new Ci().setFromObject(h.scene);Ba[l].userData.h=f.max.y-f.min.y,l==="rogue_hooded"&&(Zf=h.animations)}),Ln.make=dM}const mc=new Map;function $v(i,e,t){const n=Math.max(i,e,t),s=Math.min(i,e,t);let a=0,r=0;const o=(n+s)/2;if(n!==s){const l=n-s;r=o>.5?l/(2-n-s):l/(n+s),a=n===i?(e-t)/l+(e<t?6:0):n===e?(t-i)/l+2:(i-e)/l+4,a*=60}return[a,r,o]}function Zv(i,e,t){if(i/=360,e===0)return[t,t,t];const n=t<.5?t*(1+e):t+e-t*e,s=2*t-n,a=r=>(r=(r+1)%1,r<1/6?s+(n-s)*6*r:r<1/2?n:r<2/3?s+(n-s)*(2/3-r)*6:s);return[a(i+1/3),a(i),a(i-1/3)]}function Qv(i,e,t){const n=i+":"+e;if(mc.has(n))return mc.get(n);const s=Ba[i].userData.tex;if(!(t!=null&&t.length))return s;const a=s.image,r=document.createElement("canvas");r.width=a.width,r.height=a.height;const o=r.getContext("2d");o.drawImage(a,0,0);const l=o.getImageData(0,0,r.width,r.height),c=l.data;for(let d=0;d<c.length;d+=4){let[f,p,g]=$v(c[d]/255,c[d+1]/255,c[d+2]/255);for(const S of t)if((S.h[0]<=S.h[1]?f>=S.h[0]&&f<=S.h[1]:f>=S.h[0]||f<=S.h[1])&&p>=(S.minS??.15)&&g>=(S.minL??0)&&g<=(S.maxL??1)){S.to!=null&&(f=S.to),p=Math.min(1,p*(S.s??1)),g=Math.min(1,g*(S.l??1));break}const[M,x,m]=Zv(f,p,g);c[d]=M*255,c[d+1]=x*255,c[d+2]=m*255}o.putImageData(l,0,0);const h=new Lp(r);return h.flipY=s.flipY,h.colorSpace=dn,h.magFilter=sn,h.minFilter=ln,h.generateMipmaps=!1,mc.set(n,h),h}const Hr=[70,170],gc=[340,10],as=[190,260],Ca=[255,330],di=i=>{const e=new gt(Lt(i),nn);return e.castShadow=!0,e};function bl(){const i=new Qa(new B(0,.55,0),new B(0,0,.34),new B(0,-.55,0)),e=di([$e(new er(i,24,.028,8),9063970),Ce(.005,.005,1.1,16052198,[0,0,0]),Ce(.038,.038,.16,5123096,[0,0,.17]),ge(.04,6961688,[0,.56,0]),ge(.04,6961688,[0,-.56,0])]);return e.geometry.translate(0,0,-.17),e.geometry.scale(.85,.85,.85),e}function eM(){const i=[[.03,0],[-.04,.02],[0,-.035]].flatMap(([e,t])=>[Ce(.012,.012,.25,14196832,[e,.38,t]),ot(.045,.1,3844154,[e,.52,t],[0,0,0],4)]);return di([Ce(.1,.085,.55,9063974,[0,.12,0]),qt(.1,.018,5123096,[0,.32,0],[Math.PI/2,0,0]),qt(.093,.016,5123096,[0,-.08,0],[Math.PI/2,0,0]),...i])}const Od=()=>di([Ce(.035,.035,2.1,11038778,[0,.35,0]),ot(.09,.32,14212840,[0,1.55,0],[0,0,0],4),qt(.045,.015,5921382,[0,1.38,0],[Math.PI/2,0,0])]),tM=()=>di([Ce(.04,.04,2,9067050,[0,.3,0]),qt(.045,.015,5123096,[0,.9,0],[Math.PI/2,0,0]),qt(.045,.015,5123096,[0,-.3,0],[Math.PI/2,0,0])]),nM=(i=16762938)=>di([Ce(.035,.035,.24,2759184,[0,0,0]),Ve(.36,.06,.08,i,[0,.14,0]),Ve(.11,1.05,.03,15002354,[0,.7,0]),ot(.055,.12,15002354,[0,1.28,0],[0,0,0],4)]),iM=()=>di([Ce(.035,.03,1.05,16762938,[0,.35,0]),ge(.12,15216698,[0,.95,0]),qt(.12,.03,16762938,[0,.88,0],[Math.PI/2,0,0]),ot(.05,.16,16762938,[0,1.12,0],[0,0,0],4)]),sM=()=>di([ge(.26,13148256,[0,-.2,0],[1,1.1,1]),ge(.08,16762938,[0,.05,0]),Ce(.08,.1,.08,10517056,[0,.02,0])]),aM=()=>di([Ce(.12,.11,.24,10119738,[0,0,0]),qt(.07,.02,6964258,[.13,0,0],[0,0,0]),Ce(.11,.11,.04,16774352,[0,.12,0])]);function rM(){const i=[0,1,2,3,4,5,6,7].map(e=>{const t=e/8*Math.PI*2;return ot(.07,.2,16762938,[Math.sin(t)*.32,.27,Math.cos(t)*.32],[0,0,0],4)});return di([tt($e(new li(.34,.31,.26,24,1,!0),16762938),[0,.06,0]),ge(.3,9050666,[0,.12,0],[1,.45,1]),...i,ge(.06,15216698,[0,.07,.33]),ge(.05,3836671,[.25,.07,.22]),ge(.05,2803818,[-.25,.07,.22]),qt(.33,.04,16052458,[0,-.07,0],[Math.PI/2,0,0])])}const oM=()=>di([Ce(.26,.33,.24,1710626,[0,.14,0]),Ce(.56,.56,.04,1710626,[0,.02,0],[.12,0,0]),qt(.3,.03,11016746,[0,.07,0],[Math.PI/2,0,0]),en(.03,.45,15216698,[.25,.3,-.08],[.3,0,-.8])]),cM={robin:{file:"rogue_hooded",show:[],hat:null,props:[["handslotl",bl,[0,0,0],[0,0,0]],["chest",eM,[.18,.15,-.32],[.35,0,-.45]]],rules:[{h:Hr,to:100,s:1,l:1}]},guard:{file:"knight",show:["Knight_Helmet"],props:[["handslotr",Od,[0,0,0],[0,0,0]]],rules:[{h:gc,to:220,s:.9}]},crossbow:{file:"rogue_hooded",show:["1H_Crossbow"],rules:[{h:Hr,to:205,s:.55,l:.85}]},knight:{file:"knight",show:["Knight_Helmet","1H_Sword","Badge_Shield"],rules:[{h:gc,to:225,s:.8,l:.8}],scale:1.12},villager:{file:"rogue",show:[],rules:[{h:Hr,to:30,s:.45,l:1.1}]},villager2:{file:"mage",show:[],hide:["Mage_Hat"],rules:[{h:Ca,to:25,s:.35,l:1.15},{h:as,to:40,s:.3,l:1.2}]},villager3:{file:"barbarian",show:[],hide:["Barbarian_Hat"],rules:[{h:as,to:95,s:.35,l:1.1}]},john:{file:"barbarian",show:[],hide:["Barbarian_Hat"],props:[["handslotr",tM,[0,0,0],[0,0,0]]],rules:[{h:as,to:100,s:.6,l:.9}],scale:1.22},marian:{file:"rogue",show:[],props:[["handslotl",bl,[0,0,0],[0,0,0]]],rules:[{h:Hr,to:225,s:1,l:1.05}]},tuck:{file:"mage",show:[],hide:["Mage_Hat"],props:[["handslotr",aM,[0,.05,0],[0,0,0]]],rules:[{h:Ca,to:28,s:.5,l:.95},{h:as,to:30,s:.45}],scale:1.05},warden:{file:"barbarian",show:[],props:[["handslotr",Od,[0,0,0],[0,0,0]]],rules:[{h:as,to:95,s:.7,l:.75}],scale:1.5},taxman:{file:"mage",show:[],hide:["Mage_Hat"],props:[["handslotr",sM,[0,-.1,0],[0,0,0]],["head",lM,[0,.93,0],[0,0,0]]],rules:[{h:Ca,to:285,s:1},{h:as,to:45,s:1.1,l:1.1}],scale:1.6,wide:1.25},gisborne:{file:"knight",show:["1H_Sword"],hide:["Knight_Helmet"],rules:[{h:gc,to:25,s:.5,l:.55},{h:[190,250],to:220,s:.3,l:.6}],scale:1.55},sheriff:{file:"mage",show:[],hide:["Mage_Hat"],props:[["handslotr",()=>nM(),[0,0,0],[0,0,0]],["head",oM,[0,.95,0],[0,0,0]]],rules:[{h:Ca,to:350,s:.9,l:.75},{h:as,to:230,s:.2,l:.45}],scale:1.55},prince:{file:"mage",show:[],hide:["Mage_Hat"],props:[["handslotr",iM,[0,0,0],[0,0,0]],["head",rM,[0,.97,0],[0,0,.12]]],rules:[{h:Ca,to:280,s:1.1,l:1},{h:as,to:352,s:1,l:.9}],scale:1.45}};function lM(){return di([Ce(.24,.27,.42,4856410,[0,.21,0]),Ce(.42,.42,.04,4856410,[0,.01,0]),qt(.255,.04,16762938,[0,.1,0],[Math.PI/2,0,0])])}const hM=["Knife_Offhand","1H_Crossbow","2H_Crossbow","Knife","Throwable","Spellbook","Spellbook_open","1H_Wand","2H_Staff","1H_Axe_Offhand","Barbarian_Round_Shield","1H_Axe","2H_Axe","Mug","1H_Sword_Offhand","Badge_Shield","Rectangle_Shield","Round_Shield","Spike_Shield","1H_Sword","2H_Sword","Knight_Helmet","Mage_Hat","Barbarian_Hat"];function dM(i,e={}){i==="villager"&&(i=["villager","villager2","villager3"][(e.seed??Math.floor(Math.random()*3))%3]);const t=cM[i],n=Ba[t.file],s=jf(n),a=Qv(t.file,i,t.rules),r=za({map:a,emissive:0}),o=new Set(t.show||[]),l=["Knight_Helmet","Mage_Hat","Barbarian_Hat"];s.traverse(g=>{hM.includes(g.name)&&(g.visible=l.includes(g.name)?!(t.hide||[]).includes(g.name):o.has(g.name)),g.isMesh&&(g.material=r,g.castShadow=!0,g.receiveShadow=!1,g.frustumCulled=!1)});const c={};s.traverse(g=>{(g.isBone||g.type==="Object3D")&&(c[g.name]=g)});const h={};for(const[g,M,x,m]of t.props||[]){const S=c[g];if(!S)continue;const C=M();C.position.set(...x),C.rotation.set(...m),C.scale.setScalar((g==="head"?.8:1)/(kd/n.userData.h*(t.scale||1))),S.add(C),M===bl&&(h.bow=C)}Hi(s,.035,.018);const d=kd/n.userData.h*(t.scale||1),f=new fn,p=new fn;return f.add(p),p.add(s),s.scale.setScalar(d),t.wide&&(s.scale.x*=t.wide,s.scale.z*=t.wide),f.userData.parts=h,f.userData.rig=p,f.userData.skinned=!0,f.userData.mat=r,f.userData.kind=i,f.userData.anim=new fM(s,c,h.bow),f}class fM{constructor(e,t={},n=null){this.model=e,this.bones=t,this.bow=n,this.mixer=new O0(e),this.acts={},this.cur=null,this.oneShot=0,this.aimW=0,this.aim=!1,this.release=0}act(e){if(!this.acts[e]){const t=Zf.find(n=>n.name===e);if(!t)return null;this.acts[e]=this.mixer.clipAction(t)}return this.acts[e]}loop(e,t=1){if(this.oneShot>0){const s=this.act(e);s&&(s.timeScale=t);return}if(this.cur===e){this.acts[e].timeScale=t;return}const n=this.act(e);n&&(n.reset().setLoop(nl,1/0),n.timeScale=t,n.enabled=!0,n.setEffectiveWeight(1).play(),this.cur&&this.acts[this.cur]&&n.crossFadeFrom(this.acts[this.cur],.18,!1),this.cur=e)}once(e,t=1,n=!1){const s=this.act(e);if(!s)return;s.reset().setLoop(ff,1),s.clampWhenFinished=n,s.timeScale=t,s.enabled=!0,s.setEffectiveWeight(1).play(),this.cur&&this.acts[this.cur]&&this.cur!==e&&s.crossFadeFrom(this.acts[this.cur],.08,!1),this.oneShot=s.getClip().duration/t*(n?99:.9);const a=this.cur;this.cur=e,this.after=a}update(e){if(this.oneShot>0&&(this.oneShot-=e,this.oneShot<=0&&this.after)){const t=this.acts[this.cur],n=this.after;this.after=null;const s=this.act(n);s.reset().setLoop(nl,1/0),s.enabled=!0,s.setEffectiveWeight(1).play(),t&&s.crossFadeFrom(t,.15,!1),this.cur=n}this.mixer.update(e),this.aimW+=((this.aim?1:0)-this.aimW)*Math.min(1,e*14),this.release=Math.max(0,this.release-e),this.aimW>.02&&this.bones.upperarml&&this.archer(this.aimW)}archer(e){const t=this.bones;this.model.updateMatrixWorld(!0);const n=uM.set(0,1,0),s=this.model.getWorldDirection(pM);s.y=0,s.normalize();const a=t.upperarmr.getWorldPosition(zd).sub(t.upperarml.getWorldPosition(mM));a.y=0,a.normalize();const r=this.release>0?this.release/.16:0;if(qr(t.upperarml,t.lowerarml,Vr.copy(s).addScaledVector(n,.12).normalize(),e),qr(t.lowerarml,t.handl,Vr.copy(s).addScaledVector(n,.1).normalize(),e),qr(t.upperarmr,t.lowerarmr,Vr.copy(a).multiplyScalar(.75).addScaledVector(s,-.25-r*.3).addScaledVector(n,.05).normalize(),e),qr(t.lowerarmr,t.handr,Vr.copy(a).multiplyScalar(-.8).addScaledVector(s,.5-r*1.1).addScaledVector(n,.12).normalize(),e),this.bow){const o=zd.crossVectors(n,s).normalize();Bd.makeBasis(o,n,s),bc.setFromRotationMatrix(Bd),this.bow.parent.getWorldQuaternion(Gd).invert(),bc.premultiply(Gd),this.bowRest||(this.bowRest=this.bow.quaternion.clone()),this.bow.quaternion.copy(this.bowRest).slerp(bc,e)}}shoot(){this.release=.16}}const uM=new B,pM=new B,zd=new B,mM=new B,Vr=new B,Bd=new st,bc=new un,Gd=new un,Hd=new un,Wr=new un,Vd=new B,Wd=new B;function qr(i,e,t,n){if(!i||!e)return;i.getWorldPosition(Vd),e.getWorldPosition(Wd);const s=Wd.sub(Vd).normalize();Hd.setFromUnitVectors(s,t),i.getWorldQuaternion(Wr);const a=Hd.multiply(Wr);i.parent.getWorldQuaternion(Wr).invert(),a.premultiply(Wr),i.quaternion.slerp(a,n),i.updateMatrixWorld(!0)}const qd=document.getElementById("boot-bar"),Xd=document.getElementById("boot-msg");let Kd=!1;function Qf(){var i,e;if(!Kd){Kd=!0,Xd&&(Xd.textContent="Starte …");try{pv(),(i=document.getElementById("boot"))==null||i.remove()}catch(t){throw(e=window.__bootErr)==null||e.call(window,t.message),t}}}const gM=setTimeout(()=>{console.warn("character load timeout"),Qf()},15e3);Yv(i=>{qd&&(qd.style.width=Math.round(5+i*95)+"%")}).catch(i=>console.warn("rigged characters failed, using fallback",i)).finally(()=>{clearTimeout(gM),Qf()});
