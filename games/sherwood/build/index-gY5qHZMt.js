(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="186",Ah=0,wl=1,Rh=2,kr=1,Bc=2,qs=3,Zi=0,_n=1,vi=2,bi=0,Ks=1,Ja=2,El=3,Tl=4,Ch=5,ys=100,Ph=101,Lh=102,Dh=103,Ih=104,Uh=200,Nh=201,Fh=202,zh=203,kc=204,Gc=205,Oh=206,Bh=207,kh=208,Gh=209,Hh=210,Vh=211,Wh=212,Xh=213,$h=214,Qa=0,ja=1,eo=2,tr=3,to=4,no=5,io=6,so=7,qo=0,qh=1,Yh=2,ai=0,Hc=1,Vc=2,Wc=3,Xc=4,$c=5,qc=6,Yo=7,Yc=300,Ji=301,Rs=302,ua=303,da=304,ta=306,ro=1e3,Mi=1001,ao=1002,on=1003,Kh=1004,dr=1005,dn=1006,pa=1007,qi=1008,Cn=1009,Kc=1010,Zc=1011,nr=1012,Ko=1013,oi=1014,Yn=1015,li=1016,Zo=1017,Jo=1018,ir=1020,Jc=35902,Qc=35899,jc=1021,eh=1022,Fn=1023,wi=1026,Yi=1027,Qo=1028,jo=1029,Qi=1030,el=1031,tl=1033,Gr=33776,Hr=33777,Vr=33778,Wr=33779,oo=35840,lo=35841,co=35842,ho=35843,fo=36196,uo=37492,po=37496,mo=37488,go=37489,Yr=37490,xo=37491,_o=37808,vo=37809,Mo=37810,So=37811,bo=37812,yo=37813,wo=37814,Eo=37815,To=37816,Ao=37817,Ro=37818,Co=37819,Po=37820,Lo=37821,Do=36492,Io=36494,Uo=36495,No=36283,Fo=36284,Kr=36285,zo=36286,Zh=3200,sr=0,Jh=1,Ni="",Rn="srgb",Zr="srgb-linear",Jr="linear",It="srgb",ma=7680,Qh=519,jh=512,ef=513,tf=514,nl=515,nf=516,sf=517,il=518,rf=519,af=35044,Al="300 es",ri=2e3,rr=2001;function of(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){const i=Qr("canvas");return i.style.display="block",i}const Rl={};function Cl(...i){const e="THREE."+i.shift();console.log(e,...i)}function th(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=th(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=th(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ts(...i){const e=i.join(" ");e in Rl||(Rl[e]=!0,Ze(...i))}function cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const hf={[Qa]:ja,[eo]:io,[to]:so,[tr]:no,[ja]:Qa,[io]:eo,[so]:to,[no]:tr};class es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const Zs=Math.PI/180,ar=180/Math.PI;function Ps(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function sl(i,e){return(i%e+e)%e}function ff(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function uf(i,e,t){return i!==e?(t-i)/(e-i):0}function Js(i,e,t){return(1-t)*i+t*e}function df(i,e,t,n){return Js(i,e,1-Math.exp(-t*n))}function pf(i,e=1){return e-Math.abs(sl(i,e*2)-e)}function mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _f(i,e){return i+Math.random()*(e-i)}function vf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(Pl=i);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sf(i){return i*Zs}function bf(i){return i*ar}function yf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),l=r((e+n)/2),d=a((e+n)/2),m=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*d,h*m,h*f,o*l);break;case"YZY":i.set(h*f,o*d,h*m,o*l);break;case"ZXZ":i.set(h*m,h*f,o*d,o*l);break;case"XZX":i.set(o*d,h*v,h*u,o*l);break;case"YXY":i.set(h*u,o*d,h*v,o*l);break;case"ZYZ":i.set(h*v,h*u,o*d,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ll={DEG2RAD:Zs,RAD2DEG:ar,generateUUID:Ps,clamp:ht,euclideanModulo:sl,mapLinear:ff,inverseLerp:uf,lerp:Js,damp:df,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:xf,randFloat:_f,randFloatSpread:vf,seededRandom:Mf,degToRad:Sf,radToDeg:bf,isPowerOfTwo:yf,ceilPowerOfTwo:wf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Tf,normalize:gn,denormalize:ws},_l=class _l{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_l.prototype.isVector2=!0;let Fe=_l;class Ei{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],l=n[s+1],d=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],v=r[a+2],y=r[a+3];if(m!==y||h!==f||l!==u||d!==v){let _=h*f+l*u+d*v+m*y;_<0&&(f=-f,u=-u,v=-v,y=-y,_=-_);let x=1-o;if(_<.9995){const w=Math.acos(_),I=Math.sin(w);x=Math.sin(x*w)/I,o=Math.sin(o*w)/I,h=h*x+f*o,l=l*x+u*o,d=d*x+v*o,m=m*x+y*o}else{h=h*x+f*o,l=l*x+u*o,d=d*x+v*o,m=m*x+y*o;const w=1/Math.sqrt(h*h+l*l+d*d+m*m);h*=w,l*=w,d*=w,m*=w}}e[t]=h,e[t+1]=l,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],l=n[s+2],d=n[s+3],m=r[a],f=r[a+1],u=r[a+2],v=r[a+3];return e[t]=o*v+d*m+h*u-l*f,e[t+1]=h*v+d*f+l*m-o*u,e[t+2]=l*v+d*u+o*f-h*m,e[t+3]=d*v-o*m-h*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),d=o(s/2),m=o(r/2),f=h(n/2),u=h(s/2),v=h(r/2);switch(a){case"XYZ":this._x=f*d*m+l*u*v,this._y=l*u*m-f*d*v,this._z=l*d*v+f*u*m,this._w=l*d*m-f*u*v;break;case"YXZ":this._x=f*d*m+l*u*v,this._y=l*u*m-f*d*v,this._z=l*d*v-f*u*m,this._w=l*d*m+f*u*v;break;case"ZXY":this._x=f*d*m-l*u*v,this._y=l*u*m+f*d*v,this._z=l*d*v+f*u*m,this._w=l*d*m-f*u*v;break;case"ZYX":this._x=f*d*m-l*u*v,this._y=l*u*m+f*d*v,this._z=l*d*v-f*u*m,this._w=l*d*m+f*u*v;break;case"YZX":this._x=f*d*m+l*u*v,this._y=l*u*m+f*d*v,this._z=l*d*v-f*u*m,this._w=l*d*m-f*u*v;break;case"XZY":this._x=f*d*m-l*u*v,this._y=l*u*m-f*d*v,this._z=l*d*v+f*u*m,this._w=l*d*m+f*u*v;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],l=t[2],d=t[6],m=t[10],f=n+o+m;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-h)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>m){const u=2*Math.sqrt(1+n-o-m);this._w=(d-h)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>m){const u=2*Math.sqrt(1+o-n-m);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(h+d)/u}else{const u=2*Math.sqrt(1+m-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(h+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*h,this._y=s*d+a*h+r*o-n*l,this._z=r*d+a*l+n*h-s*o,this._w=a*d-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);h=Math.sin(h*l)/d,t=Math.sin(t*l)/d,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vl=class vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+h*l+a*m-o*d,this.y=n+h*d+o*l-r*m,this.z=s+h*m+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;let V=vl;const ga=new V,Dl=new Ei,Ml=class Ml{constructor(e,t,n,s,r,a,o,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l)}set(e,t,n,s,r,a,o,h,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],d=n[4],m=n[7],f=n[2],u=n[5],v=n[8],y=s[0],_=s[3],x=s[6],w=s[1],I=s[4],E=s[7],C=s[2],R=s[5],N=s[8];return r[0]=a*y+o*w+h*C,r[3]=a*_+o*I+h*R,r[6]=a*x+o*E+h*N,r[1]=l*y+d*w+m*C,r[4]=l*_+d*I+m*R,r[7]=l*x+d*E+m*N,r[2]=f*y+u*w+v*C,r[5]=f*_+u*I+v*R,r[8]=f*x+u*E+v*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*h+s*r*l-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],d=e[8],m=d*a-o*l,f=o*h-d*r,u=l*r-a*h,v=t*m+n*f+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=m*y,e[1]=(s*l-d*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(d*t-s*h)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(n*h-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-s*l,s*h,-s*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xa.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ml.prototype.isMatrix3=!0;let it=Ml;const xa=new it,Il=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){const i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}const xt=Af();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class Rf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=Qr("canvas")),os.width=e.width,os.height=e.height;const s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cf=0;class rl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_a(s[a].image)):r.push(_a(s[a]))}else r=_a(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let Pf=0;const va=new V;class vn extends es{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,n=Mi,s=Mi,r=dn,a=qi,o=Fn,h=Cn,l=vn.DEFAULT_ANISOTROPY,d=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Ps(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Yc;vn.DEFAULT_ANISOTROPY=1;const Sl=class Sl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,l=h[0],d=h[4],m=h[8],f=h[1],u=h[5],v=h[9],y=h[2],_=h[6],x=h[10];if(Math.abs(d-f)<.01&&Math.abs(m-y)<.01&&Math.abs(v-_)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+y)<.1&&Math.abs(v+_)<.1&&Math.abs(l+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(l+1)/2,E=(u+1)/2,C=(x+1)/2,R=(d+f)/4,N=(m+y)/4,b=(v+_)/4;return I>E&&I>C?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=R/n,r=N/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=R/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=N/r,s=b/r),this.set(n,s,r,t),this}let w=Math.sqrt((_-v)*(_-v)+(m-y)*(m-y)+(f-d)*(f-d));return Math.abs(w)<.001&&(w=1),this.x=(_-v)/w,this.y=(m-y)/w,this.z=(f-d)/w,this.w=Math.acos((l+u+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sl.prototype.isVector4=!0;let Vt=Sl;class Lf extends es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new vn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends Lf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nh extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Df extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ea=class ea{constructor(e,t,n,s,r,a,o,h,l,d,m,f,u,v,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l,d,m,f,u,v,y,_)}set(e,t,n,s,r,a,o,h,l,d,m,f,u,v,y,_){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=h,x[2]=l,x[6]=d,x[10]=m,x[14]=f,x[3]=u,x[7]=v,x[11]=y,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ea().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const f=a*d,u=a*m,v=o*d,y=o*m;t[0]=h*d,t[4]=-h*m,t[8]=l,t[1]=u+v*l,t[5]=f-y*l,t[9]=-o*h,t[2]=y-f*l,t[6]=v+u*l,t[10]=a*h}else if(e.order==="YXZ"){const f=h*d,u=h*m,v=l*d,y=l*m;t[0]=f+y*o,t[4]=v*o-u,t[8]=a*l,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=u*o-v,t[6]=y+f*o,t[10]=a*h}else if(e.order==="ZXY"){const f=h*d,u=h*m,v=l*d,y=l*m;t[0]=f-y*o,t[4]=-a*m,t[8]=v+u*o,t[1]=u+v*o,t[5]=a*d,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const f=a*d,u=a*m,v=o*d,y=o*m;t[0]=h*d,t[4]=v*l-u,t[8]=f*l+y,t[1]=h*m,t[5]=y*l+f,t[9]=u*l-v,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const f=a*h,u=a*l,v=o*h,y=o*l;t[0]=h*d,t[4]=y-f*m,t[8]=v*m+u,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=u*m+v,t[10]=f-y*m}else if(e.order==="XZY"){const f=a*h,u=a*l,v=o*h,y=o*l;t[0]=h*d,t[4]=-m,t[8]=l*d,t[1]=f*m+y,t[5]=a*d,t[9]=u*m-v,t[2]=v*m-u,t[6]=o*d,t[10]=y*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Uf)}lookAt(e,t,n){const s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ri.crossVectors(n,En),Ri.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ri.crossVectors(n,En)),Ri.normalize(),pr.crossVectors(En,Ri),s[0]=Ri.x,s[4]=pr.x,s[8]=En.x,s[1]=Ri.y,s[5]=pr.y,s[9]=En.y,s[2]=Ri.z,s[6]=pr.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],d=n[1],m=n[5],f=n[9],u=n[13],v=n[2],y=n[6],_=n[10],x=n[14],w=n[3],I=n[7],E=n[11],C=n[15],R=s[0],N=s[4],b=s[8],P=s[12],k=s[1],X=s[5],F=s[9],H=s[13],T=s[2],D=s[6],B=s[10],G=s[14],L=s[3],$=s[7],O=s[11],te=s[15];return r[0]=a*R+o*k+h*T+l*L,r[4]=a*N+o*X+h*D+l*$,r[8]=a*b+o*F+h*B+l*O,r[12]=a*P+o*H+h*G+l*te,r[1]=d*R+m*k+f*T+u*L,r[5]=d*N+m*X+f*D+u*$,r[9]=d*b+m*F+f*B+u*O,r[13]=d*P+m*H+f*G+u*te,r[2]=v*R+y*k+_*T+x*L,r[6]=v*N+y*X+_*D+x*$,r[10]=v*b+y*F+_*B+x*O,r[14]=v*P+y*H+_*G+x*te,r[3]=w*R+I*k+E*T+C*L,r[7]=w*N+I*X+E*D+C*$,r[11]=w*b+I*F+E*B+C*O,r[15]=w*P+I*H+E*G+C*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],l=e[13],d=e[2],m=e[6],f=e[10],u=e[14],v=e[3],y=e[7],_=e[11],x=e[15],w=h*u-l*f,I=o*u-l*m,E=o*f-h*m,C=a*u-l*d,R=a*f-h*d,N=a*m-o*d;return t*(y*w-_*I+x*E)-n*(v*w-_*C+x*R)+s*(v*I-y*C+x*N)-r*(v*E-y*R+_*N)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],h=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*h)+s*(r*l-a*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],d=e[8],m=e[9],f=e[10],u=e[11],v=e[12],y=e[13],_=e[14],x=e[15],w=t*o-n*a,I=t*h-s*a,E=t*l-r*a,C=n*h-s*o,R=n*l-r*o,N=s*l-r*h,b=d*y-m*v,P=d*_-f*v,k=d*x-u*v,X=m*_-f*y,F=m*x-u*y,H=f*x-u*_,T=w*H-I*F+E*X+C*k-R*P+N*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/T;return e[0]=(o*H-h*F+l*X)*D,e[1]=(s*F-n*H-r*X)*D,e[2]=(y*N-_*R+x*C)*D,e[3]=(f*R-m*N-u*C)*D,e[4]=(h*k-a*H-l*P)*D,e[5]=(t*H-s*k+r*P)*D,e[6]=(_*E-v*N-x*I)*D,e[7]=(d*N-f*E+u*I)*D,e[8]=(a*F-o*k+l*b)*D,e[9]=(n*k-t*F-r*b)*D,e[10]=(v*R-y*E+x*w)*D,e[11]=(m*E-d*R-u*w)*D,e[12]=(o*P-a*X-h*b)*D,e[13]=(t*X-n*P+s*b)*D,e[14]=(y*I-v*C-_*w)*D,e[15]=(d*C-m*I+f*w)*D,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,d*o+n,d*h-s*a,0,l*h-s*o,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,l=r+r,d=a+a,m=o+o,f=r*l,u=r*d,v=r*m,y=a*d,_=a*m,x=o*m,w=h*l,I=h*d,E=h*m,C=n.x,R=n.y,N=n.z;return s[0]=(1-(y+x))*C,s[1]=(u+E)*C,s[2]=(v-I)*C,s[3]=0,s[4]=(u-E)*R,s[5]=(1-(f+x))*R,s[6]=(_+w)*R,s[7]=0,s[8]=(v+I)*N,s[9]=(_-w)*N,s[10]=(1-(f+y))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ls.set(s[0],s[1],s[2]).length();const o=ls.set(s[4],s[5],s[6]).length(),h=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);const l=1/a,d=1/o,m=1/h;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=d,Gn.elements[5]*=d,Gn.elements[6]*=d,Gn.elements[8]*=m,Gn.elements[9]*=m,Gn.elements[10]*=m,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=h,this}makePerspective(e,t,n,s,r,a,o=ri,h=!1){const l=this.elements,d=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let v,y;if(h)v=r/(a-r),y=a*r/(a-r);else if(o===ri)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===rr)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,h=!1){const l=this.elements,d=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s);let v,y;if(h)v=1/(a-r),y=a/(a-r);else if(o===ri)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===rr)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ea.prototype.isMatrix4=!0;let Pt=ea;const ls=new V,Gn=new Pt,If=new V(0,0,0),Uf=new V(1,1,1),Ri=new V,pr=new V,En=new V,Nl=new Pt,Fl=new Ei;class zn{constructor(e=0,t=0,n=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],d=s[9],m=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ht(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nf=0;const zl=new V,cs=new Ei,ui=new Pt,mr=new V,zs=new V,Ff=new V,zf=new Ei,Ol=new V(1,0,0),Bl=new V(0,1,0),kl=new V(0,0,1),Gl={type:"added"},Of={type:"removed"},hs={type:"childadded",child:null},Ma={type:"childremoved",child:null};class cn extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new V,t=new zn,n=new Ei,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new it}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Ol,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return zl.copy(e).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ol,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(zs,mr,this.up):ui.lookAt(mr,zs,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ui),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gl),hs.child=e,this.dispatchEvent(hs),hs.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gl),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,Ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let l=0,d=h.length;l<d;l++){const m=h[l];r(e.shapes,m)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),l=a(e.textures),d=a(e.images),m=a(e.shapes),f=a(e.skeletons),u=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const h=[];for(const l in o){const d=o[l];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new V(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pn extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bf={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const _=t.getJointPose(y,n),x=this._getHandJoint(l,y);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}const d=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],f=d.position.distanceTo(m.position),u=.02,v=.005;l.inputState.pinching&&f>u+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},gr={h:0,s:0,l:0};function ba(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=sl(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ba(a,r,e+1/3),this.g=ba(a,r,e),this.b=ba(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return xt.workingToColorSpace(un.copy(this),e),Math.round(ht(un.r*255,0,255))*65536+Math.round(ht(un.g*255,0,255))*256+Math.round(ht(un.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(un.copy(this),t);const n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,l;const d=(o+a)/2;if(o===a)h=0,l=0;else{const m=a-o;switch(l=d<=.5?m/(a+o):m/(2-a-o),a){case n:h=(s-r)/m+(s<r?6:0);break;case s:h=(r-n)/m+2;break;case r:h=(n-s)/m+4;break}h/=6}return e.h=h,e.s=l,e.l=d,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Rn){xt.workingToColorSpace(un.copy(this),e);const t=un.r,n=un.g,s=un.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(gr);const n=Js(Ci.h,gr.h,t),s=Js(Ci.s,gr.s,t),r=Js(Ci.l,gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new qe;qe.NAMES=ih;class ol{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kf extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Hn=new V,di=new V,ya=new V,pi=new V,fs=new V,us=new V,Hl=new V,wa=new V,Ea=new V,Ta=new V,Aa=new Vt,Ra=new Vt,Ca=new Vt;class qn{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),di.subVectors(n,t),ya.subVectors(e,t);const a=Hn.dot(Hn),o=Hn.dot(di),h=Hn.dot(ya),l=di.dot(di),d=di.dot(ya),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;const f=1/m,u=(l*h-o*d)*f,v=(a*d-o*h)*f;return r.set(1-u-v,v,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,pi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,pi.x),h.addScaledVector(a,pi.y),h.addScaledVector(o,pi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ra,r.y),a.addScaledVector(Ca,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),di.subVectors(e,t),Hn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return qn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;fs.subVectors(s,n),us.subVectors(r,n),wa.subVectors(e,n);const h=fs.dot(wa),l=us.dot(wa);if(h<=0&&l<=0)return t.copy(n);Ea.subVectors(e,s);const d=fs.dot(Ea),m=us.dot(Ea);if(d>=0&&m<=d)return t.copy(s);const f=h*m-d*l;if(f<=0&&h>=0&&d<=0)return a=h/(h-d),t.copy(n).addScaledVector(fs,a);Ta.subVectors(e,r);const u=fs.dot(Ta),v=us.dot(Ta);if(v>=0&&u<=v)return t.copy(r);const y=u*l-h*v;if(y<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(us,o);const _=d*v-u*m;if(_<=0&&m-d>=0&&u-v>=0)return Hl.subVectors(r,s),o=(m-d)/(m-d+(u-v)),t.copy(s).addScaledVector(Hl,o);const x=1/(_+y+f);return a=y*x,o=f*x,t.copy(n).addScaledVector(fs,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ts{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),_r.subVectors(this.max,Os),ds.subVectors(e.a,Os),ps.subVectors(e.b,Os),ms.subVectors(e.c,Os),Pi.subVectors(ps,ds),Li.subVectors(ms,ps),ki.subVectors(ds,ms);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-ki.z,ki.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,ki.z,0,-ki.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-ki.y,ki.x,0];return!Pa(t,ds,ps,ms,_r)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,ds,ps,ms,_r))?!1:(vr.crossVectors(Pi,Li),t=[vr.x,vr.y,vr.z],Pa(t,ds,ps,ms,_r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mi=[new V,new V,new V,new V,new V,new V,new V,new V],Vn=new V,xr=new ts,ds=new V,ps=new V,ms=new V,Pi=new V,Li=new V,ki=new V,Os=new V,_r=new V,vr=new V,Gi=new V;function Pa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);const o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),h=e.dot(Gi),l=t.dot(Gi),d=n.dot(Gi);if(Math.max(-Math.max(h,l,d),Math.min(h,l,d))>o)return!1}return!0}const Kt=new V,Mr=new Fe;let Gf=0;class Mn extends es{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class sh extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class rh extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Hf=new ts,Bs=new V,La=new V;class lr{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(La.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(La)),this.expandByPoint(Bs.copy(e.center).sub(La))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vf=0;const Dn=new Pt,Da=new cn,gs=new V,Tn=new ts,ks=new ts,rn=new V;class tn extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?rh:sh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Tn.min,ks.min),Tn.expandByPoint(rn),rn.addVectors(Tn.max,ks.max),Tn.expandByPoint(rn)):(Tn.expandByPoint(ks.min),Tn.expandByPoint(ks.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)rn.fromBufferAttribute(o,l),h&&(gs.fromBufferAttribute(e,l),rn.add(gs)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],h=[];for(let b=0;b<n.count;b++)o[b]=new V,h[b]=new V;const l=new V,d=new V,m=new V,f=new Fe,u=new Fe,v=new Fe,y=new V,_=new V;function x(b,P,k){l.fromBufferAttribute(n,b),d.fromBufferAttribute(n,P),m.fromBufferAttribute(n,k),f.fromBufferAttribute(r,b),u.fromBufferAttribute(r,P),v.fromBufferAttribute(r,k),d.sub(l),m.sub(l),u.sub(f),v.sub(f);const X=1/(u.x*v.y-v.x*u.y);isFinite(X)&&(y.copy(d).multiplyScalar(v.y).addScaledVector(m,-u.y).multiplyScalar(X),_.copy(m).multiplyScalar(u.x).addScaledVector(d,-v.x).multiplyScalar(X),o[b].add(y),o[P].add(y),o[k].add(y),h[b].add(_),h[P].add(_),h[k].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let b=0,P=w.length;b<P;++b){const k=w[b],X=k.start,F=k.count;for(let H=X,T=X+F;H<T;H+=3)x(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const I=new V,E=new V,C=new V,R=new V;function N(b){C.fromBufferAttribute(s,b),R.copy(C);const P=o[b];I.copy(P),I.sub(C.multiplyScalar(C.dot(P))).normalize(),E.crossVectors(R,P);const X=E.dot(h[b])<0?-1:1;a.setXYZW(b,I.x,I.y,I.z,X)}for(let b=0,P=w.length;b<P;++b){const k=w[b],X=k.start,F=k.count;for(let H=X,T=X+F;H<T;H+=3)N(e.getX(H+0)),N(e.getX(H+1)),N(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new V,r=new V,a=new V,o=new V,h=new V,l=new V,d=new V,m=new V;if(e)for(let f=0,u=e.count;f<u;f+=3){const v=e.getX(f+0),y=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,_),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),o.add(d),h.add(d),l.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,h){const l=o.array,d=o.itemSize,m=o.normalized,f=new l.constructor(h.length*d);let u=0,v=0;for(let y=0,_=h.length;y<_;y++){o.isInterleavedBufferAttribute?u=h[y]*o.data.stride+o.offset:u=h[y]*d;for(let x=0;x<d;x++)f[v++]=l[u++]}return new Mn(f,d,m)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],l=e(h,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const h=[],l=r[o];for(let d=0,m=l.length;d<m;d++){const f=l[d],u=e(f,n);h.push(u)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const l=n[h];e.data.attributes[h]=l.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const l=this.morphAttributes[h],d=[];for(let m=0,f=l.length;m<f;m++){const u=l[m];d.push(u.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],m=r[l];for(let f=0,u=m.length;f<u;f++)d.push(m[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ia=new V,Wf=new V,Xf=new it;class Ii{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ia.subVectors(n,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ia),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xf.getNormalMatrix(e),s=this.coplanarPoint(Ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $f=0;class ns extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Ks,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Gc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const gi=new V,Ua=new V,Sr=new V,br=new V;class ah{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ua.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),br.copy(this.origin).sub(Ua);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=br.dot(this.direction),h=-br.dot(Sr),l=br.lengthSq(),d=Math.abs(1-a*a);let m,f,u,v;if(d>0)if(m=a*h-o,f=a*o-h,v=r*d,m>=0)if(f>=-v)if(f<=v){const y=1/d;m*=y,f*=y,u=m*(m+a*f+2*o)+f*(a*m+f+2*h)+l}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*h)+l;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*h)+l;else f<=-v?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-h),r),u=-m*m+f*(f+2*h)+l):f<=v?(m=0,f=Math.min(Math.max(-r,-h),r),u=f*(f+2*h)+l):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-h),r),u=-m*m+f*(f+2*h)+l);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ua).addScaledVector(Sr,f),u}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);const n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const l=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,h=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,h=(e.min.z-f.z)*m),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,h=o.x,l=o.y,d=o.z,m=e.x-a.x,f=e.y-a.y,u=e.z-a.z,v=t.x-a.x,y=t.y-a.y,_=t.z-a.z,x=n.x-a.x,w=n.y-a.y,I=n.z-a.z,E=Math.abs(h),C=Math.abs(l),R=Math.abs(d);let N,b,P,k,X,F,H,T,D,B,G,L;if(E>=C&&E>=R?(P=h,F=m,D=v,L=x,h>=0?(N=l,b=d,k=f,X=u,H=y,T=_,B=w,G=I):(N=d,b=l,k=u,X=f,H=_,T=y,B=I,G=w)):C>=R?(P=l,F=f,D=y,L=w,l>=0?(N=d,b=h,k=u,X=m,H=_,T=v,B=I,G=x):(N=h,b=d,k=m,X=u,H=v,T=_,B=x,G=I)):(P=d,F=u,D=_,L=I,d>=0?(N=h,b=l,k=m,X=f,H=v,T=y,B=x,G=w):(N=l,b=h,k=f,X=m,H=y,T=v,B=w,G=x)),P===0)return null;const $=N/P,O=b/P,te=1/P,me=k-$*F,Pe=X-O*F,at=H-$*D,st=T-O*D,Je=B-$*L,ie=G-O*L,ce=Je*st-ie*at,De=me*ie-Pe*Je,Ye=at*Pe-st*me;if(s){if(ce<0||De<0||Ye<0)return null}else if((ce<0||De<0||Ye<0)&&(ce>0||De>0||Ye>0))return null;const Le=ce+De+Ye;if(Le===0)return null;const Qe=te*(ce*F+De*D+Ye*L);return(Le>0?Qe<0:Qe>0)?null:this.at(Qe/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Un extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vl=new Pt,Hi=new ah,yr=new lr,Wl=new V,wr=new V,Er=new V,Tr=new V,Na=new V,Ar=new V,Xl=new V,Rr=new V;class Mt extends cn{constructor(e=new tn,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let h=0,l=r.length;h<l;h++){const d=o[h],m=r[h];d!==0&&(Na.fromBufferAttribute(m,e),a?Ar.addScaledVector(Na,d):Ar.addScaledVector(Na.sub(t),d))}t.add(Ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(yr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(yr,Wl)===null||Hi.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Vl.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const _=f[v],x=a[_.materialIndex],w=Math.max(_.start,u.start),I=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let E=w,C=I;E<C;E+=3){const R=o.getX(E),N=o.getX(E+1),b=o.getX(E+2);s=Cr(this,x,e,n,l,d,m,R,N,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const v=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let _=v,x=y;_<x;_+=3){const w=o.getX(_),I=o.getX(_+1),E=o.getX(_+2);s=Cr(this,a,e,n,l,d,m,w,I,E),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const _=f[v],x=a[_.materialIndex],w=Math.max(_.start,u.start),I=Math.min(h.count,Math.min(_.start+_.count,u.start+u.count));for(let E=w,C=I;E<C;E+=3){const R=E,N=E+1,b=E+2;s=Cr(this,x,e,n,l,d,m,R,N,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const v=Math.max(0,u.start),y=Math.min(h.count,u.start+u.count);for(let _=v,x=y;_<x;_+=3){const w=_,I=_+1,E=_+2;s=Cr(this,a,e,n,l,d,m,w,I,E),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}}function qf(i,e,t,n,s,r,a,o){let h;if(e.side===_n?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===Zi,o),h===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Rr);return l<t.near||l>t.far?null:{distance:l,point:Rr.clone(),object:i}}function Cr(i,e,t,n,s,r,a,o,h,l){i.getVertexPosition(o,wr),i.getVertexPosition(h,Er),i.getVertexPosition(l,Tr);const d=qf(i,e,t,n,wr,Er,Tr,Xl);if(d){const m=new V;qn.getBarycoord(Xl,wr,Er,Tr,m),s&&(d.uv=qn.getInterpolatedAttribute(s,o,h,l,m,new Fe)),r&&(d.uv1=qn.getInterpolatedAttribute(r,o,h,l,m,new Fe)),a&&(d.normal=qn.getInterpolatedAttribute(a,o,h,l,m,new V),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:h,c:l,normal:new V,materialIndex:0};qn.getNormal(wr,Er,Tr,f.normal),d.face=f,d.barycoord=m}return d}class ll extends vn{constructor(e=null,t=1,n=1,s,r,a,o,h,l=on,d=on,m,f){super(null,a,o,h,l,d,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qs extends Mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const xs=new Pt,$l=new Pt,Pr=[],ql=new ts,Yf=new Pt,Gs=new Mt,Hs=new lr;class Ui extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ql.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(ql)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),Hs.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),$l.multiplyMatrices(n,xs),Gs.matrixWorld=$l,Gs.raycast(e,Pr);for(let a=0,o=Pr.length;a<o;a++){const h=Pr[a];h.instanceId=r,h.object=this,t.push(h)}Pr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(s*this.count),s,this.count,Qo,Yn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=o,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vi=new lr,Kf=new Fe(.5,.5),Lr=new V;class cl{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],l=r[3],d=r[4],m=r[5],f=r[6],u=r[7],v=r[8],y=r[9],_=r[10],x=r[11],w=r[12],I=r[13],E=r[14],C=r[15];if(s[0].setComponents(l-a,u-d,x-v,C-w).normalize(),s[1].setComponents(l+a,u+d,x+v,C+w).normalize(),s[2].setComponents(l+o,u+m,x+y,C+I).normalize(),s[3].setComponents(l-o,u-m,x-y,C-I).normalize(),n)s[4].setComponents(h,f,_,E).normalize(),s[5].setComponents(l-h,u-f,x-_,C-E).normalize();else if(s[4].setComponents(l-h,u-f,x-_,C-E).normalize(),t===ri)s[5].setComponents(l+h,u+f,x+_,C+E).normalize();else if(t===rr)s[5].setComponents(h,f,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);const t=Kf.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class oh extends vn{constructor(e=[],t=Ji,n,s,r,a,o,h,l,d){super(e,t,n,s,r,a,o,h,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class or extends vn{constructor(e,t,n=oi,s,r,a,o=on,h=on,l,d=wi,m=1){if(d!==wi&&d!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:m};super(f,s,r,a,o,h,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Zf extends or{constructor(e,t=oi,n=Ji,s,r,a=on,o=on,h,l=wi){const d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,h,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lh extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fi extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],l=[],d=[],m=[];let f=0,u=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(m,2));function v(y,_,x,w,I,E,C,R,N,b,P){const k=E/N,X=C/b,F=E/2,H=C/2,T=R/2,D=N+1,B=b+1;let G=0,L=0;const $=new V;for(let O=0;O<B;O++){const te=O*X-H;for(let me=0;me<D;me++){const Pe=me*k-F;$[y]=Pe*w,$[_]=te*I,$[x]=T,l.push($.x,$.y,$.z),$[y]=0,$[_]=0,$[x]=R>0?1:-1,d.push($.x,$.y,$.z),m.push(me/N),m.push(1-O/b),G+=1}}for(let O=0;O<b;O++)for(let te=0;te<N;te++){const me=f+te+D*O,Pe=f+te+D*(O+1),at=f+(te+1)+D*(O+1),st=f+(te+1)+D*O;h.push(me,Pe,st),h.push(Pe,at,st),L+=6}o.addGroup(u,L,P),u+=L,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hl extends tn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],h=[],l=[],d=t/2,m=Math.PI/2*e,f=t,u=2*m+f,v=n*2+r,y=s+1,_=new V,x=new V;for(let w=0;w<=v;w++){let I=0,E=0,C=0,R=0;if(w<=n){const P=w/n,k=P*Math.PI/2;E=-d-e*Math.cos(k),C=e*Math.sin(k),R=-e*Math.cos(k),I=P*m}else if(w<=n+r){const P=(w-n)/r;E=-d+P*t,C=e,R=0,I=m+P*f}else{const P=(w-n-r)/n,k=P*Math.PI/2;E=d+e*Math.sin(k),C=e*Math.cos(k),R=e*Math.sin(k),I=m+f+P*m}const N=Math.max(0,Math.min(1,I/u));let b=0;w===0?b=.5/s:w===v&&(b=-.5/s);for(let P=0;P<=s;P++){const k=P/s,X=k*Math.PI*2,F=Math.sin(X),H=Math.cos(X);x.x=-C*H,x.y=E,x.z=C*F,o.push(x.x,x.y,x.z),_.set(-C*H,R,C*F),_.normalize(),h.push(_.x,_.y,_.z),l.push(k+b,N)}if(w>0){const P=(w-1)*y;for(let k=0;k<s;k++){const X=P+k,F=P+k+1,H=w*y+k,T=w*y+k+1;a.push(X,F,H),a.push(F,T,H)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ln extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],h=[],l=new V,d=new Fe;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){const u=n+m/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,h.push(d.x,d.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ci extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],m=[],f=[],u=[];let v=0;const y=[],_=n/2;let x=0;w(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(d),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(u,2));function w(){const E=new V,C=new V;let R=0;const N=(t-e)/n;for(let b=0;b<=r;b++){const P=[],k=b/r,X=k*(t-e)+e;for(let F=0;F<=s;F++){const H=F/s,T=H*h+o,D=Math.sin(T),B=Math.cos(T);C.x=X*D,C.y=-k*n+_,C.z=X*B,m.push(C.x,C.y,C.z),E.set(D,N,B).normalize(),f.push(E.x,E.y,E.z),u.push(H,1-k),P.push(v++)}y.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){const k=y[P][b],X=y[P+1][b],F=y[P+1][b+1],H=y[P][b+1];(e>0||P!==0)&&(d.push(k,X,H),R+=3),(t>0||P!==r-1)&&(d.push(X,F,H),R+=3)}l.addGroup(x,R,0),x+=R}function I(E){const C=v,R=new Fe,N=new V;let b=0;const P=E===!0?e:t,k=E===!0?1:-1;for(let F=1;F<=s;F++)m.push(0,_*k,0),f.push(0,k,0),u.push(.5,.5),v++;const X=v;for(let F=0;F<=s;F++){const T=F/s*h+o,D=Math.cos(T),B=Math.sin(T);N.x=P*B,N.y=_*k,N.z=P*D,m.push(N.x,N.y,N.z),f.push(0,k,0),R.x=D*.5+.5,R.y=B*.5*k+.5,u.push(R.x,R.y),v++}for(let F=0;F<s;F++){const H=C+F,T=X+F;E===!0?d.push(T,T+1,H):d.push(T+1,T,H),b+=3}l.addGroup(x,b,E===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ji extends ci{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ji(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fl extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),d(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const I=new V,E=new V,C=new V;for(let R=0;R<t.length;R+=3)u(t[R+0],I),u(t[R+1],E),u(t[R+2],C),h(I,E,C,w)}function h(w,I,E,C){const R=C+1,N=[];for(let b=0;b<=R;b++){N[b]=[];const P=w.clone().lerp(E,b/R),k=I.clone().lerp(E,b/R),X=R-b;for(let F=0;F<=X;F++)F===0&&b===R?N[b][F]=P:N[b][F]=P.clone().lerp(k,F/X)}for(let b=0;b<R;b++)for(let P=0;P<2*(R-b)-1;P++){const k=Math.floor(P/2);P%2===0?(f(N[b][k+1]),f(N[b+1][k]),f(N[b][k])):(f(N[b][k+1]),f(N[b+1][k+1]),f(N[b+1][k]))}}function l(w){const I=new V;for(let E=0;E<r.length;E+=3)I.x=r[E+0],I.y=r[E+1],I.z=r[E+2],I.normalize().multiplyScalar(w),r[E+0]=I.x,r[E+1]=I.y,r[E+2]=I.z}function d(){const w=new V;for(let I=0;I<r.length;I+=3){w.x=r[I+0],w.y=r[I+1],w.z=r[I+2];const E=_(w)/2/Math.PI+.5,C=x(w)/Math.PI+.5;a.push(E,1-C)}v(),m()}function m(){for(let w=0;w<a.length;w+=6){const I=a[w+0],E=a[w+2],C=a[w+4],R=Math.max(I,E,C),N=Math.min(I,E,C);R>.9&&N<.1&&(I<.2&&(a[w+0]+=1),E<.2&&(a[w+2]+=1),C<.2&&(a[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function u(w,I){const E=w*3;I.x=e[E+0],I.y=e[E+1],I.z=e[E+2]}function v(){const w=new V,I=new V,E=new V,C=new V,R=new Fe,N=new Fe,b=new Fe;for(let P=0,k=0;P<r.length;P+=9,k+=6){w.set(r[P+0],r[P+1],r[P+2]),I.set(r[P+3],r[P+4],r[P+5]),E.set(r[P+6],r[P+7],r[P+8]),R.set(a[k+0],a[k+1]),N.set(a[k+2],a[k+3]),b.set(a[k+4],a[k+5]),C.copy(w).add(I).add(E).divideScalar(3);const X=_(C);y(R,k+0,w,X),y(N,k+2,I,X),y(b,k+4,E,X)}}function y(w,I,E,C){C<0&&w.x===1&&(a[I]=w.x-1),E.x===0&&E.z===0&&(a[I]=C/2/Math.PI+.5)}function _(w){return Math.atan2(w.z,-w.x)}function x(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.vertices,e.indices,e.radius,e.detail)}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,h=r-1,l;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);const d=n[s],f=n[s+1]-d,u=(a-d)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new Fe:new V);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new V,s=[],r=[],a=[],o=new V,h=new Pt;for(let u=0;u<=e;u++){const v=u/e;s[u]=this.getTangentAt(v,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(ht(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(h.makeRotationAxis(o,v))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ht(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let v=1;v<=e;v++)r[v].applyMatrix4(h.makeRotationAxis(s[v],u*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ch extends Ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new Fe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=h-this.aX,u=l-this.aY;h=f*d-u*m+this.aX,l=f*m+u*d+this.aY}return n.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jf extends ch{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ul(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){s(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,d,m){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,u=(o-a)/d-(h-a)/(d+m)+(h-o)/m;f*=d,u*=d,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Yl=new V,Kl=new V,Fa=new ul,za=new ul,Oa=new ul;class Qf extends Ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Kl.subVectors(s[0],s[1]).add(s[0]),l=Kl);const m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(m),u),y=Math.pow(m.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u);y<1e-4&&(y=1),v<1e-4&&(v=y),_<1e-4&&(_=y),Fa.initNonuniformCatmullRom(l.x,m.x,f.x,d.x,v,y,_),za.initNonuniformCatmullRom(l.y,m.y,f.y,d.y,v,y,_),Oa.initNonuniformCatmullRom(l.z,m.z,f.z,d.z,v,y,_)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,m.x,f.x,d.x,this.tension),za.initCatmullRom(l.y,m.y,f.y,d.y,this.tension),Oa.initCatmullRom(l.z,m.z,f.z,d.z,this.tension));return n.set(Fa.calc(h),za.calc(h),Oa.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function jf(i,e){const t=1-i;return t*t*e}function eu(i,e){return 2*(1-i)*i*e}function tu(i,e){return i*i*e}function js(i,e,t,n){return jf(i,e)+eu(i,t)+tu(i,n)}function nu(i,e){const t=1-i;return t*t*t*e}function iu(i,e){const t=1-i;return 3*t*t*i*e}function su(i,e){return 3*(1-i)*i*i*e}function ru(i,e){return i*i*i*e}function er(i,e,t,n,s){return nu(i,e)+iu(i,t)+su(i,n)+ru(i,s)}class au extends Ti{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ou extends Ti{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y),er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lu extends Ti{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Ti{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Ti{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(js(e,s.x,r.x,a.x),js(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class na extends Ti{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(js(e,s.x,r.x,a.x),js(e,s.y,r.y,a.y),js(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fu extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Zl(o,h.x,l.x,d.x,m.x),Zl(o,h.y,l.y,d.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}}var uu=Object.freeze({__proto__:null,ArcCurve:Jf,CatmullRomCurve3:Qf,CubicBezierCurve:au,CubicBezierCurve3:ou,EllipseCurve:ch,LineCurve:lu,LineCurve3:cu,QuadraticBezierCurve:hu,QuadraticBezierCurve3:na,SplineCurve:fu});class zi extends fl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zi(e.radius,e.detail)}}class dl extends tn{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);const r=[],a=[],o=[],h=[],l=[],d=1/t,m=new V,f=new Fe,u=new V,v=new V,y=new V;let _=0,x=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:_=e[w+1].x-e[w].x,x=e[w+1].y-e[w].y,u.x=x*1,u.y=-_,u.z=x*0,y.copy(u),u.normalize(),h.push(u.x,u.y,u.z);break;case e.length-1:h.push(y.x,y.y,y.z);break;default:_=e[w+1].x-e[w].x,x=e[w+1].y-e[w].y,u.x=x*1,u.y=-_,u.z=x*0,v.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),h.push(u.x,u.y,u.z),y.copy(v)}for(let w=0;w<=t;w++){const I=n+w*d*s,E=Math.sin(I),C=Math.cos(I);for(let R=0;R<=e.length-1;R++){m.x=e[R].x*E,m.y=e[R].y,m.z=e[R].x*C,a.push(m.x,m.y,m.z),f.x=w/t,f.y=R/(e.length-1),o.push(f.x,f.y);const N=h[3*R+0]*E,b=h[3*R+1],P=h[3*R+0]*C;l.push(N,b,P)}}for(let w=0;w<t;w++)for(let I=0;I<e.length-1;I++){const E=I+w*e.length,C=E,R=E+e.length,N=E+e.length+1,b=E+1;r.push(C,R,b),r.push(N,b,R)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.points,e.segments,e.phiStart,e.phiLength)}}class bn extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),l=o+1,d=h+1,m=e/o,f=t/h,u=[],v=[],y=[],_=[];for(let x=0;x<d;x++){const w=x*f-a;for(let I=0;I<l;I++){const E=I*m-r;v.push(E,-w,0),y.push(0,0,1),_.push(I/o),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let w=0;w<o;w++){const I=w+l*x,E=w+l*(x+1),C=w+1+l*(x+1),R=w+1+l*x;u.push(I,E,R),u.push(E,C,R)}this.setIndex(u),this.setAttribute("position",new dt(v,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pl extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],h=[],l=[],d=[];let m=e;const f=(t-e)/s,u=new V,v=new Fe;for(let y=0;y<=s;y++){for(let _=0;_<=n;_++){const x=r+_/n*a;u.x=m*Math.cos(x),u.y=m*Math.sin(x),h.push(u.x,u.y,u.z),l.push(0,0,1),v.x=(u.x/t+1)/2,v.y=(u.y/t+1)/2,d.push(v.x,v.y)}m+=f}for(let y=0;y<s;y++){const _=y*(n+1);for(let x=0;x<n;x++){const w=x+_,I=w,E=w+n+1,C=w+n+2,R=w+1;o.push(I,E,R),o.push(E,C,R)}}this.setIndex(o),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class hi extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let l=0;const d=[],m=new V,f=new V,u=[],v=[],y=[],_=[];for(let x=0;x<=n;x++){const w=[],I=x/n,E=a+I*o,C=e*Math.cos(E),R=Math.sqrt(e*e-C*C);let N=0;x===0&&a===0?N=.5/t:x===n&&h===Math.PI&&(N=-.5/t);for(let b=0;b<=t;b++){const P=b/t,k=s+P*r;m.x=-R*Math.cos(k),m.y=C,m.z=R*Math.sin(k),v.push(m.x,m.y,m.z),f.copy(m).normalize(),y.push(f.x,f.y,f.z),_.push(P+N,1-I),w.push(l++)}d.push(w)}for(let x=0;x<n;x++)for(let w=0;w<t;w++){const I=d[x][w+1],E=d[x][w],C=d[x+1][w],R=d[x+1][w+1];(x!==0||a>0)&&u.push(I,E,R),(x!==n-1||h<Math.PI)&&u.push(E,C,R)}this.setIndex(u),this.setAttribute("position",new dt(v,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oi extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const h=[],l=[],d=[],m=[],f=new V,u=new V,v=new V;for(let y=0;y<=n;y++){const _=a+y/n*o;for(let x=0;x<=s;x++){const w=x/s*r;u.x=(e+t*Math.cos(_))*Math.cos(w),u.y=(e+t*Math.cos(_))*Math.sin(w),u.z=t*Math.sin(_),l.push(u.x,u.y,u.z),f.x=e*Math.cos(w),f.y=e*Math.sin(w),v.subVectors(u,f).normalize(),d.push(v.x,v.y,v.z),m.push(x/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){const x=(s+1)*y+_-1,w=(s+1)*(y-1)+_-1,I=(s+1)*(y-1)+_,E=(s+1)*y+_;h.push(x,w,E),h.push(w,I,E)}this.setIndex(h),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ia extends tn{constructor(e=new na(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new V,h=new V,l=new Fe;let d=new V;const m=[],f=[],u=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(u,2));function y(){for(let I=0;I<t;I++)_(I);_(r===!1?t:0),w(),x()}function _(I){d=e.getPointAt(I/t,d);const E=a.normals[I],C=a.binormals[I];for(let R=0;R<=s;R++){const N=R/s*Math.PI*2,b=Math.sin(N),P=-Math.cos(N);h.x=P*E.x+b*C.x,h.y=P*E.y+b*C.y,h.z=P*E.z+b*C.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=d.x+n*h.x,o.y=d.y+n*h.y,o.z=d.z+n*h.z,m.push(o.x,o.y,o.z)}}function x(){for(let I=1;I<=t;I++)for(let E=1;E<=s;E++){const C=(s+1)*(I-1)+(E-1),R=(s+1)*I+(E-1),N=(s+1)*I+E,b=(s+1)*(I-1)+E;v.push(C,R,b),v.push(R,N,b)}}function w(){for(let I=0;I<=t;I++)for(let E=0;E<=s;E++)l.x=I/t,l.y=E/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ia(new uu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Jl(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){const e={};for(let t=0;t<i.length;t++){const n=Cs(i[t]);for(const s in n)e[s]=n[s]}return e}function Jl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function du(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const pu={clone:Cs,merge:xn};var mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xu extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Oo extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fh extends ns{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ql extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _u extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vu extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uh extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Mu extends uh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ba=new Pt,jl=new V,ec=new V;class Su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ba,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Dr=new V,Ir=new Ei,jn=new V;class dh extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dr,Ir,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Ir,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dr,Ir,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Ir,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Di=new V,tc=new Fe,nc=new Fe;class Nn extends dh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ml extends dh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,h=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bu extends Su{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yu extends uh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const _s=-90,vs=1;class wu extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Nn(_s,vs,e,t);s.layers=this.layers,this.add(s);const r=new Nn(_s,vs,e,t);r.layers=this.layers,this.add(r);const a=new Nn(_s,vs,e,t);a.layers=this.layers,this.add(a);const o=new Nn(_s,vs,e,t);o.layers=this.layers,this.add(o);const h=new Nn(_s,vs,e,t);h.layers=this.layers,this.add(h);const l=new Nn(_s,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,l,d]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,f,u),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Eu extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ic=new Pt;class Tu{constructor(e,t,n=0,s=1/0){this.ray=new ah(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ic.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ic),this}intersectObject(e,t=!0,n=[]){return Bo(e,this,n,t),n.sort(sc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bo(e[s],this,n,t);return n.sort(sc),n}}function sc(i,e){return i.distance-e.distance}function Bo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Bo(r[a],e,t,!0)}}const bl=class bl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bl.prototype.isMatrix2=!0;let rc=bl;function ac(i,e,t,n){const s=Au(n);switch(t){case jc:return i*e;case Qo:return i*e/s.components*s.byteLength;case jo:return i*e/s.components*s.byteLength;case Qi:return i*e*2/s.components*s.byteLength;case el:return i*e*2/s.components*s.byteLength;case eh:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case tl:return i*e*4/s.components*s.byteLength;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(e,8)/4;case oo:case co:return Math.max(i,8)*Math.max(e,8)/2;case fo:case uo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case Yr:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Do:case Io:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Au(i){switch(i){case Cn:case Kc:return{byteLength:1,components:1};case nr:case Zc:case li:return{byteLength:2,components:1};case Zo:case Jo:return{byteLength:2,components:4};case oi:case Ko:case Yn:return{byteLength:4,components:1};case Jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ru(i){const e=new WeakMap;function t(o,h){const l=o.array,d=o.usage,m=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,d),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,h,l){const d=h.array,m=h.updateRanges;if(i.bindBuffer(l,o),m.length===0)i.bufferSubData(l,0,d);else{m.sort((u,v)=>u.start-v.start);let f=0;for(let u=1;u<m.length;u++){const v=m[f],y=m[u];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,m[f]=y)}m.length=f+1;for(let u=0,v=m.length;u<v;u++){const y=m[u];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var Cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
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
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zu=`#ifdef USE_BATCHING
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hu=`#ifdef USE_IRIDESCENCE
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qu=`#define PI 3.141592653589793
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
} // validated`,ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ed=`vec3 transformedNormal = objectNormal;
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
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gd=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Md=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sd=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,Ad=`uniform sampler2D dfgLUT;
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
}`,Rd=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ld=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ud=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`#ifdef USE_MORPHTARGETS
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
#endif`,$d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,t0=`#define TOON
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
}`,n0=`#define TOON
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,a0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Cu,alphahash_pars_fragment:Pu,alphamap_fragment:Lu,alphamap_pars_fragment:Du,alphatest_fragment:Iu,alphatest_pars_fragment:Uu,aomap_fragment:Nu,aomap_pars_fragment:Fu,batching_pars_vertex:zu,batching_vertex:Ou,begin_vertex:Bu,beginnormal_vertex:ku,bsdfs:Gu,iridescence_fragment:Hu,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:$u,clipping_planes_vertex:qu,color_fragment:Yu,color_pars_fragment:Ku,color_pars_vertex:Zu,color_vertex:Ju,common:Qu,cube_uv_reflection_fragment:ju,defaultnormal_vertex:ed,displacementmap_pars_vertex:td,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:ad,envmap_fragment:od,envmap_common_pars_fragment:ld,envmap_pars_fragment:cd,envmap_pars_vertex:hd,envmap_physical_pars_fragment:Sd,envmap_vertex:fd,fog_vertex:ud,fog_pars_vertex:dd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:xd,lights_lambert_fragment:_d,lights_lambert_pars_fragment:vd,lights_pars_begin:Md,lights_toon_fragment:bd,lights_toon_pars_fragment:yd,lights_phong_fragment:wd,lights_phong_pars_fragment:Ed,lights_physical_fragment:Td,lights_physical_pars_fragment:Ad,lights_fragment_begin:Rd,lights_fragment_maps:Cd,lights_fragment_end:Pd,lightprobes_pars_fragment:Ld,logdepthbuf_fragment:Dd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Ud,logdepthbuf_vertex:Nd,map_fragment:Fd,map_pars_fragment:zd,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:kd,metalnessmap_pars_fragment:Gd,morphinstance_vertex:Hd,morphcolor_vertex:Vd,morphnormal_vertex:Wd,morphtarget_pars_vertex:Xd,morphtarget_vertex:$d,normal_fragment_begin:qd,normal_fragment_maps:Yd,normal_pars_fragment:Kd,normal_pars_vertex:Zd,normal_vertex:Jd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:jd,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:tp,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:op,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:xp,skinnormal_vertex:_p,specularmap_fragment:vp,specularmap_pars_fragment:Mp,tonemapping_fragment:Sp,tonemapping_pars_fragment:bp,transmission_fragment:yp,transmission_pars_fragment:wp,uv_pars_fragment:Ep,uv_pars_vertex:Tp,uv_vertex:Ap,worldpos_vertex:Rp,background_vert:Cp,background_frag:Pp,backgroundCube_vert:Lp,backgroundCube_frag:Dp,cube_vert:Ip,cube_frag:Up,depth_vert:Np,depth_frag:Fp,distance_vert:zp,distance_frag:Op,equirect_vert:Bp,equirect_frag:kp,linedashed_vert:Gp,linedashed_frag:Hp,meshbasic_vert:Vp,meshbasic_frag:Wp,meshlambert_vert:Xp,meshlambert_frag:$p,meshmatcap_vert:qp,meshmatcap_frag:Yp,meshnormal_vert:Kp,meshnormal_frag:Zp,meshphong_vert:Jp,meshphong_frag:Qp,meshphysical_vert:jp,meshphysical_frag:e0,meshtoon_vert:t0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:a0,sprite_vert:o0,sprite_frag:l0},Ce={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ii={basic:{uniforms:xn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:xn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:xn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:xn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:xn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:xn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:xn([Ce.points,Ce.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:xn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:xn([Ce.common,Ce.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:xn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:xn([Ce.sprite,Ce.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:xn([Ce.common,Ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:xn([Ce.lights,Ce.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ii.physical={uniforms:xn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Ur={r:0,b:0,g:0},c0=new Pt,mh=new it;mh.set(-1,0,0,0,1,0,0,0,1);function h0(i,e,t,n,s,r){const a=new qe(0);let o=s===!0?0:1,h,l,d=null,m=0,f=null;function u(w){let I=w.isScene===!0?w.background:null;if(I&&I.isTexture){const E=w.backgroundBlurriness>0;I=e.get(I,E)}return I}function v(w){let I=!1;const E=u(w);E===null?_(a,o):E&&E.isColor&&(_(E,1),I=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,I){const E=u(I);E&&(E.isCubeTexture||E.mapping===ta)?(l===void 0&&(l=new Mt(new Fi(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Cs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(I.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mh),l.material.toneMapped=xt.getTransfer(E.colorSpace)!==It,(d!==E||m!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=E,m=E.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Mt(new bn(2,2),new fi({name:"BackgroundMaterial",uniforms:Cs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.toneMapped=xt.getTransfer(E.colorSpace)!==It,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||m!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,m=E.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function _(w,I){w.getRGB(Ur,hh(i)),t.buffers.color.setClear(Ur.r,Ur.g,Ur.b,I,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,I=1){a.set(w),o=I,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:v,addToRenderList:y,dispose:x}}function f0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(X,F,H,T,D){let B=!1;const G=m(X,T,H,F);r!==G&&(r=G,l(r.object)),B=u(X,T,H,D),B&&v(X,T,H,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,E(X,F,H,T),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function h(){return i.createVertexArray()}function l(X){return i.bindVertexArray(X)}function d(X){return i.deleteVertexArray(X)}function m(X,F,H,T){const D=T.wireframe===!0;let B=n[F.id];B===void 0&&(B={},n[F.id]=B);const G=X.isInstancedMesh===!0?X.id:0;let L=B[G];L===void 0&&(L={},B[G]=L);let $=L[H.id];$===void 0&&($={},L[H.id]=$);let O=$[D];return O===void 0&&(O=f(h()),$[D]=O),O}function f(X){const F=[],H=[],T=[];for(let D=0;D<t;D++)F[D]=0,H[D]=0,T[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:T,object:X,attributes:{},index:null}}function u(X,F,H,T){const D=r.attributes,B=F.attributes;let G=0;const L=H.getAttributes();for(const $ in L)if(L[$].location>=0){const te=D[$];let me=B[$];if(me===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(me=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(me=X.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==T}function v(X,F,H,T){const D={},B=F.attributes;let G=0;const L=H.getAttributes();for(const $ in L)if(L[$].location>=0){let te=B[$];te===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(te=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(te=X.instanceColor));const me={};me.attribute=te,te&&te.data&&(me.data=te.data),D[$]=me,G++}r.attributes=D,r.attributesNum=G,r.index=T}function y(){const X=r.newAttributes;for(let F=0,H=X.length;F<H;F++)X[F]=0}function _(X){x(X,0)}function x(X,F){const H=r.newAttributes,T=r.enabledAttributes,D=r.attributeDivisors;H[X]=1,T[X]===0&&(i.enableVertexAttribArray(X),T[X]=1),D[X]!==F&&(i.vertexAttribDivisor(X,F),D[X]=F)}function w(){const X=r.newAttributes,F=r.enabledAttributes;for(let H=0,T=F.length;H<T;H++)F[H]!==X[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function I(X,F,H,T,D,B,G){G===!0?i.vertexAttribIPointer(X,F,H,D,B):i.vertexAttribPointer(X,F,H,T,D,B)}function E(X,F,H,T){y();const D=T.attributes,B=H.getAttributes(),G=F.defaultAttributeValues;for(const L in B){const $=B[L];if($.location>=0){let O=D[L];if(O===void 0&&(L==="instanceMatrix"&&X.instanceMatrix&&(O=X.instanceMatrix),L==="instanceColor"&&X.instanceColor&&(O=X.instanceColor)),O!==void 0){const te=O.normalized,me=O.itemSize,Pe=e.get(O);if(Pe===void 0)continue;const at=Pe.buffer,st=Pe.type,Je=Pe.bytesPerElement,ie=st===i.INT||st===i.UNSIGNED_INT||O.gpuType===Ko;if(O.isInterleavedBufferAttribute){const ce=O.data,De=ce.stride,Ye=O.offset;if(ce.isInstancedInterleavedBuffer){for(let Le=0;Le<$.locationSize;Le++)x($.location+Le,ce.meshPerAttribute);X.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<$.locationSize;Le++)_($.location+Le);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Le=0;Le<$.locationSize;Le++)I($.location+Le,me/$.locationSize,st,te,De*Je,(Ye+me/$.locationSize*Le)*Je,ie)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<$.locationSize;ce++)x($.location+ce,O.meshPerAttribute);X.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<$.locationSize;ce++)_($.location+ce);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ce=0;ce<$.locationSize;ce++)I($.location+ce,me/$.locationSize,st,te,me*Je,me/$.locationSize*ce*Je,ie)}}else if(G!==void 0){const te=G[L];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv($.location,te);break;case 3:i.vertexAttrib3fv($.location,te);break;case 4:i.vertexAttrib4fv($.location,te);break;default:i.vertexAttrib1fv($.location,te)}}}}w()}function C(){P();for(const X in n){const F=n[X];for(const H in F){const T=F[H];for(const D in T){const B=T[D];for(const G in B)d(B[G].object),delete B[G];delete T[D]}}delete n[X]}}function R(X){if(n[X.id]===void 0)return;const F=n[X.id];for(const H in F){const T=F[H];for(const D in T){const B=T[D];for(const G in B)d(B[G].object),delete B[G];delete T[D]}}delete n[X.id]}function N(X){for(const F in n){const H=n[F];for(const T in H){const D=H[T];if(D[X.id]===void 0)continue;const B=D[X.id];for(const G in B)d(B[G].object),delete B[G];delete D[X.id]}}}function b(X){for(const F in n){const H=n[F],T=X.isInstancedMesh===!0?X.id:0,D=H[T];if(D!==void 0){for(const B in D){const G=D[B];for(const L in G)d(G[L].object),delete G[L];delete D[B]}delete H[T],Object.keys(H).length===0&&delete n[F]}}}function P(){k(),a=!0,r!==s&&(r=s,l(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:_,disableUnusedAttributes:w}}function u0(i,e,t){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),t.update(l,n,1)}function a(h,l,d){d!==0&&(i.drawArraysInstanced(n,h,l,d),t.update(l,n,d))}function o(h,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,d);let f=0;for(let u=0;u<d;u++)f+=l[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Fn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){const b=N===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Cn&&N!==Yn&&!b&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=h(l);d!==l&&(Ze("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const m=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:E,maxSamples:C,samples:R}}function p0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ii,o=new it,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){const u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=d(m,f,0)},this.setState=function(m,f,u){const v=m.clippingPlanes,y=m.clipIntersection,_=m.clipShadows,x=i.get(m);if(!s||v===null||v.length===0||r&&!_)r?d(null):l();else{const w=r?0:n,I=w*4;let E=x.clippingState||null;h.value=E,E=d(v,f,I,u);for(let C=0;C!==I;++C)E[C]=t[C];x.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(m,f,u,v){const y=m!==null?m.length:0;let _=null;if(y!==0){if(_=h.value,v!==!0||_===null){const x=u+y*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(_===null||_.length<x)&&(_=new Float32Array(x));for(let I=0,E=u;I!==y;++I,E+=4)a.copy(m[I]).applyMatrix4(w,o),a.normal.toArray(_,E),_[E+3]=a.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}const Es=4,m0=6,g0=20,x0=256,Vs=new ml,oc=new qe;let ka=null,Ga=0,Ha=0,Va=!1;const _0=new V,Wi=new V;class lc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_0}=r;ka=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,Ga,Ha),this._renderer.xr.enabled=Va,e.scissorTest=!1,Ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:li,format:Fn,colorSpace:Zr,depthBuffer:!1},s=cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=v0(r)),this._blurMaterial=S0(r,e,t),this._ggxMaterial=M0(r,e,t)}return s}_compileMaterial(e){const t=new Mt(new tn,e);this._renderer.compile(t,Vs)}_sceneToCubeUV(e,t,n,s,r){const h=new Nn(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,f=m.autoClear,u=m.toneMapping;m.getClearColor(oc),m.toneMapping=ai,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Mt(new Fi,new Un({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,_=y.material;let x=!1;const w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,x=!0):(_.color.copy(oc),x=!0);for(let I=0;I<6;I++){const E=I%3;E===0?(h.up.set(0,l[I],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+d[I],r.y,r.z)):E===1?(h.up.set(0,0,l[I]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+d[I],r.z)):(h.up.set(0,l[I],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+d[I]));const C=this._cubeSize;Ms(s,E*C,I>2?C:0,C,C),m.setRenderTarget(s),x&&m.render(y,h),m.render(e,h)}m.toneMapping=u,m.autoClear=f,e.background=w}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ji||e.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;Ms(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Vs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const h=a.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),m=Math.sqrt(l*l-d*d),f=l*1.25,u=m*f,{_lodMax:v}=this,y=this._sizeLods[n],_=3*y*(n>v-Es?n-v+Es:0),x=4*(this._cubeSize-y);h.envMap.value=e.texture,h.roughness.value=u,h.mipInt.value=v-t,Ms(r,_,x,3*y,2*y),s.setRenderTarget(r),s.render(o,Vs),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=v-n,Ms(e,_,x,3*y,2*y),s.setRenderTarget(e),s.render(o,Vs)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,h=this._lodMeshes[s];h.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;const d=this._sizeLods[s],m=3*d*(s>this._lodMax-Es?s-this._lodMax+Es:0),f=4*(this._cubeSize-d);Ms(t,m,f,3*d,2*d),a.setRenderTarget(t),a.render(h,Vs)}}function v0(i){const e=[],t=[];let n=i;const s=i-Es+1+m0;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),h=-o,l=1+o,d=[h,h,l,h,l,l,h,h,l,l,h,l],m=6,f=6,u=3,v=new Float32Array(u*f*m),y=new Float32Array(u*f*m);for(let x=0;x<m;x++){const w=x%3*2/3-1,I=x>2?0:-1,E=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];v.set(E,u*f*x);for(let C=0;C<f;C++){const R=d[C*2]*2-1,N=d[C*2+1]*2-1;x===0?Wi.set(1,N,R):x===1?Wi.set(-R,1,-N):x===2?Wi.set(-R,N,1):x===3?Wi.set(-1,N,-R):x===4?Wi.set(-R,-1,N):Wi.set(R,N,-1),Wi.toArray(y,(x*f+C)*u)}}const _=new tn;_.setAttribute("position",new Mn(v,u)),_.setAttribute("outputDirection",new Mn(y,u)),t.push(new Mt(_,null)),n>Es&&n--}return{lodMeshes:t,sizeLods:e}}function cc(i,e,t){const n=new Kn(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ms(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function M0(i,e,t){return new fi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:x0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sa(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function S0(i,e,t){return new fi({name:"SphericalGaussianBlur",defines:{SAMPLES:g0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:sa(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function hc(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sa(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function fc(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function sa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class gh extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:bi});r.uniforms.tEquirect.value=t;const a=new Mt(s,r),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=dn),new wu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function b0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===ua||u===da)if(e.has(f)){const v=e.get(f).texture;return o(v,f.mapping)}else{const v=f.image;if(v&&v.height>0){const y=new gh(v.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const u=f.mapping,v=u===ua||u===da,y=u===Ji||u===Rs;if(v||y){let _=t.get(f);const x=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new lc(i)),_=v?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const w=f.image;return v&&w&&w.height>0||y&&w&&h(w)?(n===null&&(n=new lc(i)),_=v?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",d),_.texture):null}}}return f}function o(f,u){return u===ua?f.mapping=Ji:u===da&&(f.mapping=Rs),f}function h(f){let u=0;const v=6;for(let y=0;y<v;y++)f[y]!==void 0&&u++;return u===v}function l(f){const u=f.target;u.removeEventListener("dispose",l);const v=e.get(u);v!==void 0&&(e.delete(u),v.dispose())}function d(f){const u=f.target;u.removeEventListener("dispose",d);const v=t.get(u);v!==void 0&&(t.delete(u),v.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function y0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ts("WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,e,t,n){const s={},r=new WeakMap;function a(m){const f=m.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(m,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(m){const f=m.attributes;for(const u in f)e.update(f[u],i.ARRAY_BUFFER)}function l(m){const f=[],u=m.index,v=m.attributes.position;let y=0;if(v===void 0)return;if(u!==null){const w=u.array;y=u.version;for(let I=0,E=w.length;I<E;I+=3){const C=w[I+0],R=w[I+1],N=w[I+2];f.push(C,R,R,N,N,C)}}else{const w=v.array;y=v.version;for(let I=0,E=w.length/3-1;I<E;I+=3){const C=I+0,R=I+1,N=I+2;f.push(C,R,R,N,N,C)}}const _=new(v.count>=65535?rh:sh)(f,1);_.version=y;const x=r.get(m);x&&e.remove(x),r.set(m,_)}function d(m){const f=r.get(m);if(f){const u=m.index;u!==null&&f.version<u.version&&l(m)}else l(m);return r.get(m)}return{get:o,update:h,getWireframeAttribute:d}}function E0(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function h(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function l(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),t.update(f,n,u))}function d(m,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let y=0;for(let _=0;_<u;_++)y+=f[_];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=d}function T0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A0(i,e,t){const n=new WeakMap,s=new Vt;function r(a,o,h){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==m){let k=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",k)};var u=k;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],I=o.morphAttributes.color||[];let E=0;v===!0&&(E=1),y===!0&&(E=2),_===!0&&(E=3);let C=o.attributes.position.count*E,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const N=new Float32Array(C*R*4*m),b=new nh(N,C,R,m);b.type=Yn,b.needsUpdate=!0;const P=E*4;for(let X=0;X<m;X++){const F=x[X],H=w[X],T=I[X],D=C*R*4*X;for(let B=0;B<F.count;B++){const G=B*P;v===!0&&(s.fromBufferAttribute(F,B),N[D+G+0]=s.x,N[D+G+1]=s.y,N[D+G+2]=s.z,N[D+G+3]=0),y===!0&&(s.fromBufferAttribute(H,B),N[D+G+4]=s.x,N[D+G+5]=s.y,N[D+G+6]=s.z,N[D+G+7]=0),_===!0&&(s.fromBufferAttribute(T,B),N[D+G+8]=s.x,N[D+G+9]=s.y,N[D+G+10]=s.z,N[D+G+11]=T.itemSize===4?s.w:1)}}f={count:m,texture:b,size:new Fe(C,R)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let _=0;_<l.length;_++)v+=l[_];const y=o.morphTargetsRelative?1:1-v;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R0(i,e,t,n,s){let r=new WeakMap;function a(l){const d=s.render.frame,m=l.geometry,f=e.get(l,m);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return f}function o(){r=new WeakMap}function h(l){const d=l.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const C0={[Hc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function P0(i,e,t,n,s,r){const a=new Kn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,h=null;const l=new tn;l.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new dt([0,2,0,0,2,0],2));const d=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Mt(l,d),f=new ml(-1,1,1,-1,0,1);let u=null,v=null,y=!1,_,x=null,w=[],I=!1;this.setSize=function(E,C){a.setSize(E,C),o!==null&&o.setSize(E,C),h!==null&&h.setSize(E,C);for(let R=0;R<w.length;R++){const N=w[R];N.setSize&&N.setSize(E,C)}},this.setEffects=function(E){w=E,I=w.length>0&&w[0].isRenderPass===!0;const C=a.width,R=a.height;w.length>0&&o===null&&(o=new Kn(C,R,{type:li,depthBuffer:!1,stencilBuffer:!1}),h=new Kn(C,R,{type:li,depthBuffer:!1,stencilBuffer:!1}));for(let N=0;N<w.length;N++){const b=w[N];b.setSize&&b.setSize(C,R)}},this.begin=function(E,C){if(y||E.toneMapping===ai&&w.length===0)return!1;if(x=C,C!==null){const R=C.width,N=C.height;(a.width!==R||a.height!==N)&&this.setSize(R,N)}return I===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=ai,!0},this.hasRenderPass=function(){return I},this.end=function(E,C){E.toneMapping=_,y=!0;let R=a,N=o;for(let b=0;b<w.length;b++){const P=w[b];P.enabled!==!1&&(P.render(E,N,R,C),P.needsSwap!==!1&&(R=N,N=N===o?h:o))}if(u!==E.outputColorSpace||v!==E.toneMapping){u=E.outputColorSpace,v=E.toneMapping,d.defines={},xt.getTransfer(u)===It&&(d.defines.SRGB_TRANSFER="");const b=C0[v];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(x),E.render(m,f),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l.dispose(),d.dispose()}}const xh=new vn,ko=new or(1,1),_h=new nh,vh=new Df,Mh=new oh,uc=[],dc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function Ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=uc[s];if(r===void 0&&(r=new Float32Array(s),uc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ra(i,e){let t=dc[e];t===void 0&&(t=new Int32Array(e),dc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function N0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),en(t,n)}}function F0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),en(t,n)}}function z0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),en(t,n)}}function O0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function G0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function H0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function $0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ko.compareFunction=t.isReversedDepthBuffer()?il:nl,r=ko):r=xh,t.setTexture2D(e||r,s)}function q0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function Y0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mh,s)}function K0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_h,s)}function Z0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return I0;case 35666:return U0;case 35674:return N0;case 35675:return F0;case 35676:return z0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return k0;case 35669:case 35673:return G0;case 5125:return H0;case 36294:return V0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return K0}}function J0(i,e){i.uniform1fv(this.addr,e)}function Q0(i,e){const t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function j0(i,e){const t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function em(i,e){const t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function tm(i,e){const t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nm(i,e){const t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function im(i,e){const t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sm(i,e){i.uniform1iv(this.addr,e)}function rm(i,e){i.uniform2iv(this.addr,e)}function am(i,e){i.uniform3iv(this.addr,e)}function om(i,e){i.uniform4iv(this.addr,e)}function lm(i,e){i.uniform1uiv(this.addr,e)}function cm(i,e){i.uniform2uiv(this.addr,e)}function hm(i,e){i.uniform3uiv(this.addr,e)}function fm(i,e){i.uniform4uiv(this.addr,e)}function um(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko:a=xh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dm(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vh,r[a])}function pm(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Mh,r[a])}function mm(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_h,r[a])}function gm(i){switch(i){case 5126:return J0;case 35664:return Q0;case 35665:return j0;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return sm;case 35667:case 35671:return rm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return lm;case 36294:return cm;case 36295:return hm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}class xm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}}class _m{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}}class vm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function xc(i,e){i.seq.push(e),i.map[e.id]=e}function Mm(i,e,t){const n=i.name,s=n.length;for(Wa.lastIndex=0;;){const r=Wa.exec(n),a=Wa.lastIndex;let o=r[1];const h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){xc(t,l===void 0?new xm(o,i,e):new _m(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new vm(o),xc(t,m)),t=m}}}class Xr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),h=e.getUniformLocation(t,o.name);Mm(o,h,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function _c(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sm=37297;let bm=0;function ym(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const vc=new it;function wm(i){xt._getMatrix(vc,xt.workingColorSpace,i);const e=`mat3( ${vc.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ym(i.getShaderSource(e),o)}else return r}function Em(i,e){const t=wm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Tm={[Hc]:"Linear",[Vc]:"Reinhard",[Wc]:"Cineon",[Xc]:"ACESFilmic",[qc]:"AgX",[Yo]:"Neutral",[$c]:"Custom"};function Am(i,e){const t=Tm[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nr=new V;function Rm(){xt.getLuminanceCoefficients(Nr);const i=Nr.x.toFixed(4),e=Nr.y.toFixed(4),t=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function Pm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ys(i){return i!==""}function Sc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace(Dm,Um)}const Im=new Map;function Um(i,e){let t=lt[e];if(t===void 0){const n=Im.get(e);if(n!==void 0)t=lt[n],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Go(t)}const Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(i){return i.replace(Nm,Fm)}function Fm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const zm={[kr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Om(i){return zm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Bm={[Ji]:"ENVMAP_TYPE_CUBE",[Rs]:"ENVMAP_TYPE_CUBE",[ta]:"ENVMAP_TYPE_CUBE_UV"};function km(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Bm[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Gm={[Rs]:"ENVMAP_MODE_REFRACTION"};function Hm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vm={[qo]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function Wm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vm[i.combine]||"ENVMAP_BLENDING_NONE"}function Xm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function $m(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=Om(t),l=km(t),d=Hm(t),m=Wm(t),f=Xm(t),u=Cm(t),v=Pm(r),y=s.createProgram();let _,x,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ys).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ys).join(`
`),x.length>0&&(x+=`
`)):(_=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),x=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?lt.tonemapping_pars_fragment:"",t.toneMapping!==ai?Am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Em("linearToOutputTexel",t.outputColorSpace),Rm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),a=Go(a),a=Sc(a,t),a=bc(a,t),o=Go(o),o=Sc(o,t),o=bc(o,t),a=yc(a),o=yc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const I=w+_+a,E=w+x+o,C=_c(s,s.VERTEX_SHADER,I),R=_c(s,s.FRAGMENT_SHADER,E);s.attachShader(y,C),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(X){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(y)||"",H=s.getShaderInfoLog(C)||"",T=s.getShaderInfoLog(R)||"",D=F.trim(),B=H.trim(),G=T.trim();let L=!0,$=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,R);else{const O=Mc(s,C,"vertex"),te=Mc(s,R,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+D+`
`+O+`
`+te)}else D!==""?Ze("WebGLProgram: Program Info Log:",D):(B===""||G==="")&&($=!1);$&&(X.diagnostics={runnable:L,programLog:D,vertexShader:{log:B,prefix:_},fragmentShader:{log:G,prefix:x}})}s.deleteShader(C),s.deleteShader(R),b=new Xr(s,y),P=Lm(s,y)}let b;this.getUniforms=function(){return b===void 0&&N(this),b};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(y,Sm)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=R,this}let qm=0;class Ym{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Km(e),t.set(e,n)),n}}class Km{constructor(e){this.id=qm++,this.code=e,this.usedTimes=0}}function Zm(i){return i===Qi||i===Yr||i===Kr}function Jm(i,e,t,n,s,r){const a=new al,o=new Ym,h=new Set,l=[],d=new Map,m=n.logarithmicDepthBuffer;let f=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function y(b,P,k,X,F,H){const T=X.fog,D=F.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,L=e.get(b.envMap||B,G),$=L&&L.mapping===ta?L.image.height:null,O=u[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&Ze("WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,me=te!==void 0?te.length:0;let Pe=0;D.morphAttributes.position!==void 0&&(Pe=1),D.morphAttributes.normal!==void 0&&(Pe=2),D.morphAttributes.color!==void 0&&(Pe=3);let at,st,Je,ie;if(O){const Dt=ii[O];at=Dt.vertexShader,st=Dt.fragmentShader}else{at=b.vertexShader,st=b.fragmentShader;const Dt=o.getVertexShaderStage(b),bt=o.getFragmentShaderStage(b);o.update(b,Dt,bt),Je=Dt.id,ie=bt.id}const ce=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Ye=F.isInstancedMesh===!0,Le=F.isBatchedMesh===!0,Qe=!!b.map,kt=!!b.matcap,je=!!L,pt=!!b.aoMap,ut=!!b.lightMap,tt=!!b.bumpMap&&b.wireframe===!1,wt=!!b.normalMap,Lt=!!b.displacementMap,Ut=!!b.emissiveMap,Ot=!!b.metalnessMap,Nt=!!b.roughnessMap,K=b.anisotropy>0,Zt=b.clearcoat>0,St=b.dispersion>0,z=b.retroreflectivity>0,S=b.iridescence>0,Z=b.sheen>0,ee=b.transmission>0,se=K&&!!b.anisotropyMap,ge=Zt&&!!b.clearcoatMap,ve=Zt&&!!b.clearcoatNormalMap,re=Zt&&!!b.clearcoatRoughnessMap,ae=S&&!!b.iridescenceMap,be=S&&!!b.iridescenceThicknessMap,ke=Z&&!!b.sheenColorMap,we=Z&&!!b.sheenRoughnessMap,xe=!!b.specularMap,Ne=!!b.specularColorMap,$e=!!b.specularIntensityMap,nt=ee&&!!b.transmissionMap,Y=ee&&!!b.thicknessMap,Me=!!b.gradientMap,le=!!b.alphaMap,ye=b.alphaTest>0,Ae=!!b.alphaHash,ue=!!b.extensions;let We=ai;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(We=i.toneMapping);const ze={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:st,defines:b.defines,customVertexShaderID:Je,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Le,batchingColor:Le&&F._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&F.instanceColor!==null,instancingMorph:Ye&&F.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Qe,matcap:kt,envMap:je,envMapMode:je&&L.mapping,envMapCubeUVHeight:$,aoMap:pt,lightMap:ut,bumpMap:tt,normalMap:wt,displacementMap:Lt,emissiveMap:Ut,normalMapObjectSpace:wt&&b.normalMapType===Jh,normalMapTangentSpace:wt&&b.normalMapType===sr,packedNormalMap:wt&&b.normalMapType===sr&&Zm(b.normalMap.format),metalnessMap:Ot,roughnessMap:Nt,anisotropy:K,anisotropyMap:se,clearcoat:Zt,clearcoatMap:ge,clearcoatNormalMap:ve,clearcoatRoughnessMap:re,dispersion:St,retroreflection:z,iridescence:S,iridescenceMap:ae,iridescenceThicknessMap:be,sheen:Z,sheenColorMap:ke,sheenRoughnessMap:we,specularMap:xe,specularColorMap:Ne,specularIntensityMap:$e,transmission:ee,transmissionMap:nt,thicknessMap:Y,gradientMap:Me,opaque:b.transparent===!1&&b.blending===Ks&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:ye,alphaHash:Ae,combine:b.combine,mapUv:Qe&&v(b.map.channel),aoMapUv:pt&&v(b.aoMap.channel),lightMapUv:ut&&v(b.lightMap.channel),bumpMapUv:tt&&v(b.bumpMap.channel),normalMapUv:wt&&v(b.normalMap.channel),displacementMapUv:Lt&&v(b.displacementMap.channel),emissiveMapUv:Ut&&v(b.emissiveMap.channel),metalnessMapUv:Ot&&v(b.metalnessMap.channel),roughnessMapUv:Nt&&v(b.roughnessMap.channel),anisotropyMapUv:se&&v(b.anisotropyMap.channel),clearcoatMapUv:ge&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ve&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(b.sheenRoughnessMap.channel),specularMapUv:xe&&v(b.specularMap.channel),specularColorMapUv:Ne&&v(b.specularColorMap.channel),specularIntensityMapUv:$e&&v(b.specularIntensityMap.channel),transmissionMapUv:nt&&v(b.transmissionMap.channel),thicknessMapUv:Y&&v(b.thicknessMap.channel),alphaMapUv:le&&v(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(wt||K),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Qe||le),fog:!!T,useFog:b.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&wt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:De,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Pe,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Qe&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===It,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===It,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vi,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ue&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&b.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ze.vertexUv1s=h.has(1),ze.vertexUv2s=h.has(2),ze.vertexUv3s=h.has(3),h.clear(),ze}function _(b){const P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(const k in b.defines)P.push(k),P.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(x(P,b),w(P,b),P.push(i.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function x(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapCubeUVHeight),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.morphAttributeCount),b.push(P.numSunLights),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numSunLightShadows),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function w(b,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function I(b){const P=u[b.type];let k;if(P){const X=ii[P];k=pu.clone(X.uniforms)}else k=b.uniforms;return k}function E(b,P){let k=d.get(P);return k!==void 0?++k.usedTimes:(k=new $m(i,P,b,s),l.push(k),d.set(P,k)),k}function C(b){if(--b.usedTimes===0){const P=l.indexOf(b);l[P]=l[l.length-1],l.pop(),d.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function N(){o.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:I,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:l,dispose:N}}function Qm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ec(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,v,y,_,x){let w=i[e];return w===void 0?(w={id:f.id,object:f,geometry:u,material:v,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:_,group:x},i[e]=w):(w.id=f.id,w.object=f,w.geometry=u,w.material=v,w.materialVariant=a(f),w.groupOrder=y,w.renderOrder=f.renderOrder,w.z=_,w.group=x),e++,w}function h(f,u,v,y,_,x,w){w.reversedDepth===!0&&(_=-_);const I=o(f,u,v,y,_,x);v.transmission>0?n.push(I):v.transparent===!0?s.push(I):t.push(I)}function l(f,u,v,y,_,x){const w=o(f,u,v,y,_,x);v.transmission>0?n.unshift(w):v.transparent===!0?s.unshift(w):t.unshift(w)}function d(f,u){t.length>1&&t.sort(f||jm),n.length>1&&n.sort(u||Ec),s.length>1&&s.sort(u||Ec)}function m(){for(let f=e,u=i.length;f<u;f++){const v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:l,finish:m,sort:d}}function eg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Tc,i.set(n,[a])):s>=r.length?(a=new Tc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new qe};break;case"SpotLight":t={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function ng(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ig=0;function sg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rg(i){const e=new tg,t=ng(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const s=new V,r=new Pt,a=new Pt;function o(l){let d=0,m=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,v=0,y=0,_=0,x=0,w=0,I=0,E=0,C=0,R=0,N=0,b=0,P=0,k=0;l.sort(sg);for(let F=0,H=l.length;F<H;F++){const T=l[F],D=T.color,B=T.intensity,G=T.distance;let L=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Qi?L=T.shadow.map.texture:L=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)d+=D.r*B,m+=D.g*B,f+=D.b*B;else if(T.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(T.sh.coefficients[$],B);k++}else if(T.isSunLight){const $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const O=T.shadow,te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[v]=te,n.sunShadowMap[v]=L;const me=O.getViewportCount();for(let Pe=0;Pe<me;Pe++)n.sunShadowMatrix[y+Pe]=O.getMatrix(Pe),n.sunShadowCascade[y+Pe]=O._cascadeData[Pe];y+=me,v++}n.sun[u]=$,u++}else if(T.isDirectionalLight){const $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const O=T.shadow,te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,n.directionalShadow[_]=te,n.directionalShadowMap[_]=L,n.directionalShadowMatrix[_]=T.shadow.matrix,C++}n.directional[_]=$,_++}else if(T.isSpotLight){const $=e.get(T);$.position.setFromMatrixPosition(T.matrixWorld),$.color.copy(D).multiplyScalar(B),$.distance=G,$.coneCos=Math.cos(T.angle),$.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),$.decay=T.decay,n.spot[w]=$;const O=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,O.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[w]=O.matrix,T.castShadow){const te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,n.spotShadow[w]=te,n.spotShadowMap[w]=L,N++}w++}else if(T.isRectAreaLight){const $=e.get(T);$.color.copy(D).multiplyScalar(B),$.halfWidth.set(T.width*.5,0,0),$.halfHeight.set(0,T.height*.5,0),n.rectArea[I]=$,I++}else if(T.isPointLight){const $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),$.distance=T.distance,$.decay=T.decay,T.castShadow){const O=T.shadow,te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,te.shadowCameraNear=O.camera.near,te.shadowCameraFar=O.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=T.shadow.matrix,R++}n.point[x]=$,x++}else if(T.isHemisphereLight){const $=e.get(T);$.skyColor.copy(T.color).multiplyScalar(B),$.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[E]=$,E++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=f;const X=n.hash;(X.sunLength!==u||X.directionalLength!==_||X.pointLength!==x||X.spotLength!==w||X.rectAreaLength!==I||X.hemiLength!==E||X.numSunShadows!==v||X.numDirectionalShadows!==C||X.numPointShadows!==R||X.numSpotShadows!==N||X.numSpotMaps!==b||X.numLightProbes!==k)&&(n.sun.length=u,n.directional.length=_,n.spot.length=w,n.rectArea.length=I,n.point.length=x,n.hemi.length=E,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=N,n.spotShadowMap.length=N,n.spotLightMatrix.length=N+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=k,X.sunLength=u,X.directionalLength=_,X.pointLength=x,X.spotLength=w,X.rectAreaLength=I,X.hemiLength=E,X.numSunShadows=v,X.numDirectionalShadows=C,X.numPointShadows=R,X.numSpotShadows=N,X.numSpotMaps=b,X.numLightProbes=k,n.version=ig++)}function h(l,d){let m=0,f=0,u=0,v=0,y=0,_=0;const x=d.matrixWorldInverse;for(let w=0,I=l.length;w<I;w++){const E=l[w];if(E.isSunLight){const C=n.sun[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(x),m++}else if(E.isDirectionalLight){const C=n.directional[f];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),f++}else if(E.isSpotLight){const C=n.spot[v];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),v++}else if(E.isRectAreaLight){const C=n.rectArea[y];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){const C=n.point[u];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(x),u++}else if(E.isHemisphereLight){const C=n.hemi[_];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(x),_++}}}return{setup:o,setupView:h,state:n}}function Ac(i){const e=new rg(i),t=[],n=[],s=[];function r(f){m.camera=f,t.length=0,n.length=0,s.length=0}function a(f){t.push(f)}function o(f){n.push(f)}function h(f){s.push(f)}function l(){e.setup(t)}function d(f){e.setupView(t,f)}const m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:l,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:h}}function ag(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ac(i),e.set(s,[o])):r>=a.length?(o=new Ac(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`,cg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],hg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rc=new Pt,Ws=new V,Xa=new V;function fg(i,e,t){let n=new cl;const s=new Fe,r=new Fe,a=new Vt,o=new _u,h=new vu,l={},d=t.maxTextureSize,m={[Zi]:_n,[_n]:Zi,[vi]:vi},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:og,fragmentShader:lg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const v=new tn;v.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Mt(v,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let x=this.type;this.render=function(R,N,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;this.type===Bc&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);const P=i.getRenderTarget(),k=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),F=i.state;F.setBlending(bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=x!==this.type;H&&N.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(D=>D.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,D=R.length;T<D;T++){const B=R[T],G=B.shadow;if(G===void 0){Ze("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const L=G.getFrameExtents();s.multiply(L),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/L.x),s.x=r.x*L.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/L.y),s.y=r.y*L.y,G.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qs){if(B.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Kn(s.x,s.y,{format:Qi,type:li,minFilter:dn,magFilter:dn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new or(s.x,s.y,Yn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=wi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=on,G.map.depthTexture.magFilter=on}else B.isPointLight?(G.map=new gh(s.x),G.map.depthTexture=new Zf(s.x,oi)):(G.map=new Kn(s.x,s.y),G.map.depthTexture=new or(s.x,s.y,oi)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=wi,this.type===kr?(G.map.depthTexture.compareFunction=$?il:nl,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=on,G.map.depthTexture.magFilter=on);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const O=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,b);for(let te=0;te<O;te++){const me=G.getCamera(te);if(B.isPointLight){const Pe=G.camera,at=G.matrix,st=B.distance||Pe.far;st!==Pe.far&&(Pe.far=st,Pe.updateProjectionMatrix()),Ws.setFromMatrixPosition(B.matrixWorld),Pe.position.copy(Ws),Xa.copy(Pe.position),Xa.add(cg[te]),Pe.up.copy(hg[te]),Pe.lookAt(Xa),Pe.updateMatrixWorld(),at.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Rc.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Rc,Pe.coordinateSystem,Pe.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,te),i.clear();else{te===0&&(i.setRenderTarget(G.map),i.clear());const Pe=G.getViewport(te);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),F.viewport(a)}n=G.getFrustum(te),E(N,b,me,B,this.type)}G.isPointLightShadow!==!0&&this.type===qs&&w(G,b),G.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(P,k,X)};function w(R,N){const b=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null?R.mapPass=new Kn(s.x,s.y,{format:Qi,type:li}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(N,null,b,f,y,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(N,null,b,u,y,null)}function I(R,N,b,P){let k=null;const X=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(X!==void 0)k=X;else if(k=b.isPointLight===!0?h:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const F=k.uuid,H=N.uuid;let T=l[F];T===void 0&&(T={},l[F]=T);let D=T[H];D===void 0&&(D=k.clone(),T[H]=D,N.addEventListener("dispose",C)),k=D}if(k.visible=N.visible,k.wireframe=N.wireframe,P===qs?k.side=N.shadowSide!==null?N.shadowSide:N.side:k.side=N.shadowSide!==null?N.shadowSide:m[N.side],k.alphaMap=N.alphaMap,k.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,k.map=N.map,k.clipShadows=N.clipShadows,k.clippingPlanes=N.clippingPlanes,k.clipIntersection=N.clipIntersection,k.displacementMap=N.displacementMap,k.displacementScale=N.displacementScale,k.displacementBias=N.displacementBias,k.wireframeLinewidth=N.wireframeLinewidth,k.linewidth=N.linewidth,b.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const F=i.properties.get(k);F.light=b}return k}function E(R,N,b,P,k){if(R.visible===!1)return;if(R.layers.test(N.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&k===qs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const H=e.update(R),T=R.material;if(Array.isArray(T)){const D=H.groups;for(let B=0,G=D.length;B<G;B++){const L=D[B],$=T[L.materialIndex];if($&&$.visible){const O=I(R,$,P,k);R.onBeforeShadow(i,R,N,b,H,O,L),i.renderBufferDirect(b,null,H,O,R,L),R.onAfterShadow(i,R,N,b,H,O,L)}}}else if(T.visible){const D=I(R,T,P,k);R.onBeforeShadow(i,R,N,b,H,D,null),i.renderBufferDirect(b,null,H,D,R,null),R.onAfterShadow(i,R,N,b,H,D,null)}}const F=R.children;for(let H=0,T=F.length;H<T;H++)E(F[H],N,b,P,k)}function C(R){R.target.removeEventListener("dispose",C);for(const b in l){const P=l[b],k=R.target.uuid;k in P&&(P[k].dispose(),delete P[k])}}}function ug(i,e){function t(){let Y=!1;const Me=new Vt;let le=null;const ye=new Vt(0,0,0,0);return{setMask:function(Ae){le!==Ae&&!Y&&(i.colorMask(Ae,Ae,Ae,Ae),le=Ae)},setLocked:function(Ae){Y=Ae},setClear:function(Ae,ue,We,ze,Dt){Dt===!0&&(Ae*=ze,ue*=ze,We*=ze),Me.set(Ae,ue,We,ze),ye.equals(Me)===!1&&(i.clearColor(Ae,ue,We,ze),ye.copy(Me))},reset:function(){Y=!1,le=null,ye.set(-1,0,0,0)}}}function n(){let Y=!1,Me=!1,le=null,ye=null,Ae=null;return{setReversed:function(ue){if(Me!==ue){const We=e.get("EXT_clip_control");ue?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Me=ue;const ze=Ae;Ae=null,this.setClear(ze)}},getReversed:function(){return Me},setTest:function(ue){ue?ce(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ue){le!==ue&&!Y&&(i.depthMask(ue),le=ue)},setFunc:function(ue){if(Me&&(ue=hf[ue]),ye!==ue){switch(ue){case Qa:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=ue}},setLocked:function(ue){Y=ue},setClear:function(ue){Ae!==ue&&(Ae=ue,Me&&(ue=1-ue),i.clearDepth(ue))},reset:function(){Y=!1,le=null,ye=null,Ae=null,Me=!1}}}function s(){let Y=!1,Me=null,le=null,ye=null,Ae=null,ue=null,We=null,ze=null,Dt=null;return{setTest:function(bt){Y||(bt?ce(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(bt){Me!==bt&&!Y&&(i.stencilMask(bt),Me=bt)},setFunc:function(bt,yn,Sn){(le!==bt||ye!==yn||Ae!==Sn)&&(i.stencilFunc(bt,yn,Sn),le=bt,ye=yn,Ae=Sn)},setOp:function(bt,yn,Sn){(ue!==bt||We!==yn||ze!==Sn)&&(i.stencilOp(bt,yn,Sn),ue=bt,We=yn,ze=Sn)},setLocked:function(bt){Y=bt},setClear:function(bt){Dt!==bt&&(i.clearStencil(bt),Dt=bt)},reset:function(){Y=!1,Me=null,le=null,ye=null,Ae=null,ue=null,We=null,ze=null,Dt=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,l=new WeakMap;let d={},m={},f={},u=new WeakMap,v=[],y=null,_=!1,x=null,w=null,I=null,E=null,C=null,R=null,N=null,b=new qe(0,0,0),P=0,k=!1,X=null,F=null,H=null,T=null,D=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,L=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec($)[1]),G=L>=1):$.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=L>=2);let O=null,te={};const me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),at=new Vt().fromArray(me),st=new Vt().fromArray(Pe);function Je(Y,Me,le,ye){const Ae=new Uint8Array(4),ue=i.createTexture();i.bindTexture(Y,ue),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<le;We++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Me+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return ue}const ie={};ie[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(tr),tt(!1),wt(wl),ce(i.CULL_FACE),pt(bi);function ce(Y){d[Y]!==!0&&(i.enable(Y),d[Y]=!0)}function De(Y){d[Y]!==!1&&(i.disable(Y),d[Y]=!1)}function Ye(Y,Me){return f[Y]!==Me?(i.bindFramebuffer(Y,Me),f[Y]=Me,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Me),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Le(Y,Me){let le=v,ye=!1;if(Y){le=u.get(Me),le===void 0&&(le=[],u.set(Me,le));const Ae=Y.textures;if(le.length!==Ae.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,We=Ae.length;ue<We;ue++)le[ue]=i.COLOR_ATTACHMENT0+ue;le.length=Ae.length,ye=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ye=!0);ye&&i.drawBuffers(le)}function Qe(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}const kt={[ys]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};kt[Dh]=i.MIN,kt[Ih]=i.MAX;const je={[Uh]:i.ZERO,[Nh]:i.ONE,[Fh]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(Y,Me,le,ye,Ae,ue,We,ze,Dt,bt){if(Y===bi){_===!0&&(De(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),Y!==Ch){if(Y!==x||bt!==k){if((w!==ys||C!==ys)&&(i.blendEquation(i.FUNC_ADD),w=ys,C=ys),bt)switch(Y){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",Y);break}I=null,E=null,R=null,N=null,b.set(0,0,0),P=0,x=Y,k=bt}return}Ae=Ae||Me,ue=ue||le,We=We||ye,(Me!==w||Ae!==C)&&(i.blendEquationSeparate(kt[Me],kt[Ae]),w=Me,C=Ae),(le!==I||ye!==E||ue!==R||We!==N)&&(i.blendFuncSeparate(je[le],je[ye],je[ue],je[We]),I=le,E=ye,R=ue,N=We),(ze.equals(b)===!1||Dt!==P)&&(i.blendColor(ze.r,ze.g,ze.b,Dt),b.copy(ze),P=Dt),x=Y,k=!1}function ut(Y,Me){Y.side===vi?De(i.CULL_FACE):ce(i.CULL_FACE);let le=Y.side===_n;Me&&(le=!le),tt(le),Y.blending===Ks&&Y.transparent===!1?pt(bi):pt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const ye=Y.stencilWrite;o.setTest(ye),ye&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ut(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(Y){X!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),X=Y)}function wt(Y){Y!==Ah?(ce(i.CULL_FACE),Y!==F&&(Y===wl?i.cullFace(i.BACK):Y===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),F=Y}function Lt(Y){Y!==H&&(G&&i.lineWidth(Y),H=Y)}function Ut(Y,Me,le){Y?(ce(i.POLYGON_OFFSET_FILL),(T!==Me||D!==le)&&(T=Me,D=le,a.getReversed()&&(Me=-Me),i.polygonOffset(Me,le))):De(i.POLYGON_OFFSET_FILL)}function Ot(Y){Y?ce(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Nt(Y){Y===void 0&&(Y=i.TEXTURE0+B-1),O!==Y&&(i.activeTexture(Y),O=Y)}function K(Y,Me,le){le===void 0&&(O===null?le=i.TEXTURE0+B-1:le=O);let ye=te[le];ye===void 0&&(ye={type:void 0,texture:void 0},te[le]=ye),(ye.type!==Y||ye.texture!==Me)&&(O!==le&&(i.activeTexture(le),O=le),i.bindTexture(Y,Me||ie[Y]),ye.type=Y,ye.texture=Me)}function Zt(){const Y=te[O];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function S(){try{i.texSubImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function Z(){try{i.texSubImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function ge(){try{i.texStorage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function ve(){try{i.texStorage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function re(){try{i.texImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function ae(){try{i.texImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function be(Y){return m[Y]!==void 0?m[Y]:i.getParameter(Y)}function ke(Y,Me){m[Y]!==Me&&(i.pixelStorei(Y,Me),m[Y]=Me)}function we(Y){at.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),at.copy(Y))}function xe(Y){st.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),st.copy(Y))}function Ne(Y,Me){let le=l.get(Me);le===void 0&&(le=new WeakMap,l.set(Me,le));let ye=le.get(Y);ye===void 0&&(ye=i.getUniformBlockIndex(Me,Y.name),le.set(Y,ye))}function $e(Y,Me){const ye=l.get(Me).get(Y);h.get(Me)!==ye&&(i.uniformBlockBinding(Me,ye,Y.__bindingPointIndex),h.set(Me,ye))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},O=null,te={},f={},u=new WeakMap,v=[],y=null,_=!1,x=null,w=null,I=null,E=null,C=null,R=null,N=null,b=new qe(0,0,0),P=0,k=!1,X=null,F=null,H=null,T=null,D=null,at.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:De,bindFramebuffer:Ye,drawBuffers:Le,useProgram:Qe,setBlending:pt,setMaterial:ut,setFlipSided:tt,setCullFace:wt,setLineWidth:Lt,setPolygonOffset:Ut,setScissorTest:Ot,activeTexture:Nt,bindTexture:K,unbindTexture:Zt,compressedTexImage2D:St,compressedTexImage3D:z,texImage2D:re,texImage3D:ae,pixelStorei:ke,getParameter:be,updateUBOMapping:Ne,uniformBlockBinding:$e,texStorage2D:ge,texStorage3D:ve,texSubImage2D:S,texSubImage3D:Z,compressedTexSubImage2D:ee,compressedTexSubImage3D:se,scissor:we,viewport:xe,reset:nt}}function dg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,d=new WeakMap,m=new Set;let f;const u=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,S){return v?new OffscreenCanvas(z,S):Qr("canvas")}function _(z,S,Z){let ee=1;const se=St(z);if((se.width>Z||se.height>Z)&&(ee=Z/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ge=Math.floor(ee*se.width),ve=Math.floor(ee*se.height);f===void 0&&(f=y(ge,ve));const re=S?y(ge,ve):f;return re.width=ge,re.height=ve,re.getContext("2d").drawImage(z,0,0,ge,ve),Ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+ve+")."),re}else return"data"in z&&Ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),z;return z}function x(z){return z.generateMipmaps}function w(z){i.generateMipmap(z)}function I(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(z,S,Z,ee,se,ge=!1){if(z!==null){if(i[z]!==void 0)return i[z];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ve;ee&&(ve=e.get("EXT_texture_norm16"),ve||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=S;if(S===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8),Z===i.UNSIGNED_SHORT&&ve&&(re=ve.R16_EXT),Z===i.SHORT&&ve&&(re=ve.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8),Z===i.UNSIGNED_SHORT&&ve&&(re=ve.RG16_EXT),Z===i.SHORT&&ve&&(re=ve.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_SHORT&&ve&&(re=ve.RGB16_EXT),Z===i.SHORT&&ve&&(re=ve.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),S===i.RGBA){const ae=ge?Jr:xt.getTransfer(se);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=ae===It?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&ve&&(re=ve.RGBA16_EXT),Z===i.SHORT&&ve&&(re=ve.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function C(z,S){let Z;return z?S===null||S===oi||S===ir?Z=i.DEPTH24_STENCIL8:S===Yn?Z=i.DEPTH32F_STENCIL8:S===nr&&(Z=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===oi||S===ir?Z=i.DEPTH_COMPONENT24:S===Yn?Z=i.DEPTH_COMPONENT32F:S===nr&&(Z=i.DEPTH_COMPONENT16),Z}function R(z,S){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==on&&z.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?S.mipmaps.length:1}function N(z){const S=z.target;S.removeEventListener("dispose",N),P(S),S.isVideoTexture&&d.delete(S),S.isHTMLTexture&&m.delete(S)}function b(z){const S=z.target;S.removeEventListener("dispose",b),X(S)}function P(z){const S=n.get(z);if(S.__webglInit===void 0)return;const Z=z.source,ee=u.get(Z);if(ee){const se=ee[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(z),Object.keys(ee).length===0&&u.delete(Z)}n.remove(z)}function k(z){const S=n.get(z);i.deleteTexture(S.__webglTexture);const Z=z.source,ee=u.get(Z);delete ee[S.__cacheKey],a.memory.textures--}function X(z){const S=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let se=0;se<S.__webglFramebuffer[ee].length;se++)i.deleteFramebuffer(S.__webglFramebuffer[ee][se]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Z=z.textures;for(let ee=0,se=Z.length;ee<se;ee++){const ge=n.get(Z[ee]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(Z[ee])}n.remove(z)}let F=0;function H(){F=0}function T(){return F}function D(z){F=z}function B(){const z=F;return z>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,z}function G(z){const S=[];return S.push(z.wrapS),S.push(z.wrapT),S.push(z.wrapR||0),S.push(z.magFilter),S.push(z.minFilter),S.push(z.anisotropy),S.push(z.internalFormat),S.push(z.format),S.push(z.type),S.push(z.generateMipmaps),S.push(z.premultiplyAlpha),S.push(z.flipY),S.push(z.unpackAlignment),S.push(z.colorSpace),S.join()}function L(z,S){const Z=n.get(z);if(z.isVideoTexture&&K(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Z.__version!==z.version){const ee=z.image;if(ee===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{De(Z,z,S);return}}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function $(z,S){const Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){De(Z,z,S);return}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function O(z,S){const Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){De(Z,z,S);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function te(z,S){const Z=n.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&Z.__version!==z.version){Ye(Z,z,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}const me={[ro]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Pe={[on]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},at={[jh]:i.NEVER,[rf]:i.ALWAYS,[ef]:i.LESS,[nl]:i.LEQUAL,[tf]:i.EQUAL,[il]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function st(z,S){if(S.type===Yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===pa||S.magFilter===dr||S.magFilter===qi||S.minFilter===dn||S.minFilter===pa||S.minFilter===dr||S.minFilter===qi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,me[S.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,me[S.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,me[S.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Pe[S.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Pe[S.minFilter]),S.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==dr&&S.minFilter!==qi||S.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Je(z,S){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,S.addEventListener("dispose",N));const ee=S.source;let se=u.get(ee);se===void 0&&(se={},u.set(ee,se));const ge=G(S);if(ge!==z.__cacheKey){se[ge]===void 0&&(se[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),se[ge].usedTimes++;const ve=se[z.__cacheKey];ve!==void 0&&(se[z.__cacheKey].usedTimes--,ve.usedTimes===0&&k(S)),z.__cacheKey=ge,z.__webglTexture=se[ge].texture}return Z}function ie(z,S,Z){return Math.floor(Math.floor(z/Z)/S)}function ce(z,S,Z,ee){const ge=z.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,ee,S.data);else{ge.sort((ke,we)=>ke.start-we.start);let ve=0;for(let ke=1;ke<ge.length;ke++){const we=ge[ve],xe=ge[ke],Ne=we.start+we.count,$e=ie(xe.start,S.width,4),nt=ie(we.start,S.width,4);xe.start<=Ne+1&&$e===nt&&ie(xe.start+xe.count-1,S.width,4)===$e?we.count=Math.max(we.count,xe.start+xe.count-we.start):(++ve,ge[ve]=xe)}ge.length=ve+1;const re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ke=0,we=ge.length;ke<we;ke++){const xe=ge[ke],Ne=Math.floor(xe.start/4),$e=Math.ceil(xe.count/4),nt=Ne%S.width,Y=Math.floor(Ne/S.width),Me=$e,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),t.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,nt,Y,Me,le,Z,ee,S.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function De(z,S,Z){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);const se=Je(z,S),ge=S.source;t.bindTexture(ee,z.__webglTexture,i.TEXTURE0+Z);const ve=n.get(ge);if(ge.version!==ve.__version||se===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const le=xt.getPrimaries(xt.workingColorSpace),ye=S.colorSpace===Ni?null:xt.getPrimaries(S.colorSpace),Ae=S.colorSpace===Ni||le===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=_(S.image,!1,s.maxTextureSize);ae=Zt(S,ae);const be=r.convert(S.format,S.colorSpace),ke=r.convert(S.type);let we=E(S.internalFormat,be,ke,S.normalized,S.colorSpace,S.isVideoTexture);st(ee,S);let xe;const Ne=S.mipmaps,$e=S.isVideoTexture!==!0,nt=ve.__version===void 0||se===!0,Y=ge.dataReady,Me=R(S,ae);if(S.isDepthTexture)we=C(S.format===Yi,S.type),nt&&($e?t.texStorage2D(i.TEXTURE_2D,1,we,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,we,ae.width,ae.height,0,be,ke,null));else if(S.isDataTexture)if(Ne.length>0){$e&&nt&&t.texStorage2D(i.TEXTURE_2D,Me,we,Ne[0].width,Ne[0].height);for(let le=0,ye=Ne.length;le<ye;le++)xe=Ne[le],$e?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,be,ke,xe.data):t.texImage2D(i.TEXTURE_2D,le,we,xe.width,xe.height,0,be,ke,xe.data);S.generateMipmaps=!1}else $e?(nt&&t.texStorage2D(i.TEXTURE_2D,Me,we,ae.width,ae.height),Y&&ce(S,ae,be,ke)):t.texImage2D(i.TEXTURE_2D,0,we,ae.width,ae.height,0,be,ke,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$e&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,we,Ne[0].width,Ne[0].height,ae.depth);for(let le=0,ye=Ne.length;le<ye;le++)if(xe=Ne[le],S.format!==Fn)if(be!==null)if($e){if(Y)if(S.layerUpdates.size>0){const Ae=ac(xe.width,xe.height,S.format,S.type);for(const ue of S.layerUpdates){const We=xe.data.subarray(ue*Ae/xe.data.BYTES_PER_ELEMENT,(ue+1)*Ae/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ue,xe.width,xe.height,1,be,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ae.depth,be,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,we,xe.width,xe.height,ae.depth,0,xe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ae.depth,be,ke,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,we,xe.width,xe.height,ae.depth,0,be,ke,xe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{$e&&nt&&t.texStorage2D(i.TEXTURE_2D,Me,we,Ne[0].width,Ne[0].height);for(let le=0,ye=Ne.length;le<ye;le++)xe=Ne[le],S.format!==Fn?be!==null?$e?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,be,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,we,xe.width,xe.height,0,xe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,be,ke,xe.data):t.texImage2D(i.TEXTURE_2D,le,we,xe.width,xe.height,0,be,ke,xe.data)}else if(S.isDataArrayTexture)if($e){if(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,we,ae.width,ae.height,ae.depth),Y)if(S.layerUpdates.size>0){const le=ac(ae.width,ae.height,S.format,S.type);for(const ye of S.layerUpdates){const Ae=ae.data.subarray(ye*le/ae.data.BYTES_PER_ELEMENT,(ye+1)*le/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,ae.width,ae.height,1,be,ke,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,ke,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ae.width,ae.height,ae.depth,0,be,ke,ae.data);else if(S.isData3DTexture)$e?(nt&&t.texStorage3D(i.TEXTURE_3D,Me,we,ae.width,ae.height,ae.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,ke,ae.data)):t.texImage3D(i.TEXTURE_3D,0,we,ae.width,ae.height,ae.depth,0,be,ke,ae.data);else if(S.isFramebufferTexture){if(nt)if($e)t.texStorage2D(i.TEXTURE_2D,Me,we,ae.width,ae.height);else{let le=ae.width,ye=ae.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,we,le,ye,0,be,ke,null),le>>=1,ye>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ae.parentNode!==le){le.appendChild(ae),m.add(S),le.onpaint=ye=>{const Ae=ye.changedElements;for(const ue of m)Ae.includes(ue.image)&&(ue.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const Ae=i.RGBA,ue=i.RGBA,We=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,ue,We,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if($e&&nt){const le=St(Ne[0]);t.texStorage2D(i.TEXTURE_2D,Me,we,le.width,le.height)}for(let le=0,ye=Ne.length;le<ye;le++)xe=Ne[le],$e?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,be,ke,xe):t.texImage2D(i.TEXTURE_2D,le,we,be,ke,xe);S.generateMipmaps=!1}else if($e){if(nt){const le=St(ae);t.texStorage2D(i.TEXTURE_2D,Me,we,le.width,le.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,ke,ae)}else t.texImage2D(i.TEXTURE_2D,0,we,be,ke,ae);x(S)&&w(ee),ve.__version=ge.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Ye(z,S,Z){if(S.image.length!==6)return;const ee=Je(z,S),se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+Z);const ge=n.get(se);if(se.version!==ge.__version||ee===!0){t.activeTexture(i.TEXTURE0+Z);const ve=xt.getPrimaries(xt.workingColorSpace),re=S.colorSpace===Ni?null:xt.getPrimaries(S.colorSpace),ae=S.colorSpace===Ni||ve===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const be=S.isCompressedTexture||S.image[0].isCompressedTexture,ke=S.image[0]&&S.image[0].isDataTexture,we=[];for(let ue=0;ue<6;ue++)!be&&!ke?we[ue]=_(S.image[ue],!0,s.maxCubemapSize):we[ue]=ke?S.image[ue].image:S.image[ue],we[ue]=Zt(S,we[ue]);const xe=we[0],Ne=r.convert(S.format,S.colorSpace),$e=r.convert(S.type),nt=E(S.internalFormat,Ne,$e,S.normalized,S.colorSpace),Y=S.isVideoTexture!==!0,Me=ge.__version===void 0||ee===!0,le=se.dataReady;let ye=R(S,xe);st(i.TEXTURE_CUBE_MAP,S);let Ae;if(be){Y&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,nt,xe.width,xe.height);for(let ue=0;ue<6;ue++){Ae=we[ue].mipmaps;for(let We=0;We<Ae.length;We++){const ze=Ae[We];S.format!==Fn?Ne!==null?Y?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,0,0,ze.width,ze.height,Ne,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,nt,ze.width,ze.height,0,ze.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,0,0,ze.width,ze.height,Ne,$e,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,nt,ze.width,ze.height,0,Ne,$e,ze.data)}}}else{if(Ae=S.mipmaps,Y&&Me){Ae.length>0&&ye++;const ue=St(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,nt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ke){Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,we[ue].width,we[ue].height,Ne,$e,we[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,nt,we[ue].width,we[ue].height,0,Ne,$e,we[ue].data);for(let We=0;We<Ae.length;We++){const Dt=Ae[We].image[ue].image;Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,0,0,Dt.width,Dt.height,Ne,$e,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,nt,Dt.width,Dt.height,0,Ne,$e,Dt.data)}}else{Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ne,$e,we[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,nt,Ne,$e,we[ue]);for(let We=0;We<Ae.length;We++){const ze=Ae[We];Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,0,0,Ne,$e,ze.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,nt,Ne,$e,ze.image[ue])}}}x(S)&&w(i.TEXTURE_CUBE_MAP),ge.__version=se.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Le(z,S,Z,ee,se,ge){const ve=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),ae=E(Z.internalFormat,ve,re,Z.normalized,Z.colorSpace),be=n.get(S),ke=n.get(Z);if(ke.__renderTarget=S,!be.__hasExternalTextures){const we=Math.max(1,S.width>>ge),xe=Math.max(1,S.height>>ge);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ae,we,xe,S.depth,0,ve,re,null):t.texImage2D(se,ge,ae,we,xe,0,ve,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,se,ke.__webglTexture,0,Ot(S)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,se,ke.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(z,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,z),S.depthBuffer){const ee=S.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,ge=C(S.stencilBuffer,se),ve=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(S),ge,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,z)}else{const ee=S.textures;for(let se=0;se<ee.length;se++){const ge=ee[se],ve=r.convert(ge.format,ge.colorSpace),re=r.convert(ge.type),ae=E(ge.internalFormat,ve,re,ge.normalized,ge.colorSpace);Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(S),ae,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(z,S,Z){const ee=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=n.get(S.depthTexture);if(se.__renderTarget=S,(!se.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ee){if(se.__webglInit===void 0&&(se.__webglInit=!0,S.depthTexture.addEventListener("dispose",N)),se.__webglTexture===void 0){se.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),st(i.TEXTURE_CUBE_MAP,S.depthTexture);const be=r.convert(S.depthTexture.format),ke=r.convert(S.depthTexture.type);let we;S.depthTexture.format===wi?we=i.DEPTH_COMPONENT24:S.depthTexture.format===Yi&&(we=i.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,we,S.width,S.height,0,be,ke,null)}}else L(S.depthTexture,0);const ge=se.__webglTexture,ve=Ot(S),re=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ae=S.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===wi)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,ge,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,ge,0);else if(S.depthTexture.format===Yi)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,ge,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(z){const S=n.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==z.depthTexture){const ee=z.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=ee}if(z.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let ee=0;ee<6;ee++)kt(S.__webglFramebuffer[ee],z,ee);else{const ee=z.texture.mipmaps;ee&&ee.length>0?kt(S.__webglFramebuffer[0],z,0):kt(S.__webglFramebuffer,z,0)}else if(Z){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),Qe(S.__webglDepthbuffer[ee],z,!1);else{const se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}else{const ee=z.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Qe(S.__webglDepthbuffer,z,!1);else{const se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(z,S,Z){const ee=n.get(z);S!==void 0&&Le(ee.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&je(z)}function ut(z){const S=z.texture,Z=n.get(z),ee=n.get(S);z.addEventListener("dispose",b);const se=z.textures,ge=z.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,a.memory.textures++),ge){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let ae=0;ae<S.mipmaps.length;ae++)Z.__webglFramebuffer[re][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)Z.__webglFramebuffer[re]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ve)for(let re=0,ae=se.length;re<ae;re++){const be=n.get(se[re]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&Nt(z)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<se.length;re++){const ae=se[re];Z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);const be=r.convert(ae.format,ae.colorSpace),ke=r.convert(ae.type),we=E(ae.internalFormat,be,ke,ae.normalized,ae.colorSpace,z.isXRRenderTarget===!0),xe=Ot(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,we,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(Z.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),st(i.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Le(Z.__webglFramebuffer[re][ae],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else Le(Z.__webglFramebuffer[re],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);x(S)&&w(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let re=0,ae=se.length;re<ae;re++){const be=se[re],ke=n.get(be);let we=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(we=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ke.__webglTexture),st(we,be),Le(Z.__webglFramebuffer,z,be,i.COLOR_ATTACHMENT0+re,we,0),x(be)&&w(we)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(re=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ee.__webglTexture),st(re,S),S.mipmaps&&S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Le(Z.__webglFramebuffer[ae],z,S,i.COLOR_ATTACHMENT0,re,ae);else Le(Z.__webglFramebuffer,z,S,i.COLOR_ATTACHMENT0,re,0);x(S)&&w(re),t.unbindTexture()}z.depthBuffer&&je(z)}function tt(z){const S=z.textures;for(let Z=0,ee=S.length;Z<ee;Z++){const se=S[Z];if(x(se)){const ge=I(z),ve=n.get(se).__webglTexture;t.bindTexture(ge,ve),w(ge),t.unbindTexture()}}}const wt=[],Lt=[];function Ut(z){if(z.samples>0){if(Nt(z)===!1){const S=z.textures,Z=z.width,ee=z.height;let se=i.COLOR_BUFFER_BIT;const ge=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(z),re=S.length>1;if(re)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const ae=z.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let be=0;be<S.length;be++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);const ke=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,Z,ee,0,0,Z,ee,se,i.NEAREST),h===!0&&(wt.length=0,Lt.length=0,wt.push(i.COLOR_ATTACHMENT0+be),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(wt.push(ge),Lt.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);const ke=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&h){const S=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(z){return Math.min(s.maxSamples,z.samples)}function Nt(z){const S=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function K(z){const S=a.render.frame;d.get(z)!==S&&(d.set(z,S),z.update())}function Zt(z,S){const Z=z.colorSpace,ee=z.format,se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==Zr&&Z!==Ni&&(xt.getTransfer(Z)===It?(ee!==Fn||se!==Cn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",Z)),S}function St(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.getTextureUnits=T,this.setTextureUnits=D,this.setTexture2D=L,this.setTexture2DArray=$,this.setTexture3D=O,this.setTextureCube=te,this.rebindTextures=pt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function pg(i,e){function t(n,s=Ni){let r;const a=xt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===eh)return i.RGB;if(n===Fn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===el)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===Gr||n===Hr||n===Vr||n===Wr)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===uo||n===po||n===mo||n===go||n===Yr||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===uo)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mo)return r.COMPRESSED_R11_EAC;if(n===go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===vo||n===Mo||n===So||n===bo||n===yo||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Po)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===Io||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Fo||n===Kr||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gg=`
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

}`;class xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:mg,fragmentShader:gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _g extends es{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,l=null,d=null,m=null,f=null,u=null,v=null;const y=typeof XRWebGLBinding<"u",_=new xg,x={},w=t.getContextAttributes();let I=null,E=null;const C=[],R=[],N=new Fe;let b=null,P=null;const k=new Nn;k.viewport=new Vt;const X=new Nn;X.viewport=new Vt;const F=[k,X],H=new Eu;let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=C[ie];return ce===void 0&&(ce=new Sa,C[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=C[ie];return ce===void 0&&(ce=new Sa,C[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=C[ie];return ce===void 0&&(ce=new Sa,C[ie]=ce),ce.getHandSpace()};function B(ie){const ce=R.indexOf(ie.inputSource);if(ce===-1)return;const De=C[ce];De!==void 0&&(De.update(ie.inputSource,ie.frame,l||a),De.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",L);for(let ie=0;ie<C.length;ie++){const ce=R[ie];ce!==null&&(R[ie]=null,C[ie].disconnect(ce))}T=null,D=null,_.reset();for(const ie in x)delete x[ie];if(e.setRenderTarget(I),u=null,f=null,m=null,s=null,E=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(N.width,N.height,!1),P!==null){const ie=P.camera;ie.fov=P.fov,ie.zoom=P.zoom,ie.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",L),w.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(N),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ye=null,Le=null;w.depth&&(Le=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=w.stencil?Yi:wi,Ye=w.stencil?ir:oi);const Qe={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Kn(f.textureWidth,f.textureHeight,{format:Fn,type:Cn,depthTexture:new or(f.textureWidth,f.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const De={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Kn(u.framebufferWidth,u.framebufferHeight,{format:Fn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(ie){for(let ce=0;ce<ie.removed.length;ce++){const De=ie.removed[ce],Ye=R.indexOf(De);Ye>=0&&(R[Ye]=null,C[Ye].disconnect(De))}for(let ce=0;ce<ie.added.length;ce++){const De=ie.added[ce];let Ye=R.indexOf(De);if(Ye===-1){for(let Qe=0;Qe<C.length;Qe++)if(Qe>=R.length){R.push(De),Ye=Qe;break}else if(R[Qe]===null){R[Qe]=De,Ye=Qe;break}if(Ye===-1)break}const Le=C[Ye];Le&&Le.connect(De)}}const $=new V,O=new V;function te(ie,ce,De){$.setFromMatrixPosition(ce.matrixWorld),O.setFromMatrixPosition(De.matrixWorld);const Ye=$.distanceTo(O),Le=ce.projectionMatrix.elements,Qe=De.projectionMatrix.elements,kt=Le[14]/(Le[10]-1),je=Le[14]/(Le[10]+1),pt=(Le[9]+1)/Le[5],ut=(Le[9]-1)/Le[5],tt=(Le[8]-1)/Le[0],wt=(Qe[8]+1)/Qe[0],Lt=kt*tt,Ut=kt*wt,Ot=Ye/(-tt+wt),Nt=Ot*-tt;if(ce.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Nt),ie.translateZ(Ot),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Le[10]===-1)ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const K=kt+Ot,Zt=je+Ot,St=Lt-Nt,z=Ut+(Ye-Nt),S=pt*je/Zt*K,Z=ut*je/Zt*K;ie.projectionMatrix.makePerspective(St,z,S,Z,K,Zt),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function me(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ce=ie.near,De=ie.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(De=_.depthFar)),H.near=X.near=k.near=ce,H.far=X.far=k.far=De,(T!==H.near||D!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),T=H.near,D=H.far),H.layers.mask=ie.layers.mask|6,k.layers.mask=H.layers.mask&-5,X.layers.mask=H.layers.mask&-3;const Ye=ie.parent,Le=H.cameras;me(H,Ye);for(let Qe=0;Qe<Le.length;Qe++)me(Le[Qe],Ye);Le.length===2?te(H,k,X):H.projectionMatrix.copy(k.projectionMatrix),P===null&&ie.isPerspectiveCamera&&(P={camera:ie,fov:ie.fov,zoom:ie.zoom}),Pe(ie,H,Ye)};function Pe(ie,ce,De){De===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(De.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ar*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&u===null))return h},this.setFoveation=function(ie){h=ie,f!==null&&(f.fixedFoveation=ie),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(ie){return x[ie]};let at=null;function st(ie,ce){if(d=ce.getViewerPose(l||a),v=ce,d!==null){const De=d.views;u!==null&&(e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E));let Ye=!1;De.length!==H.cameras.length&&(H.cameras.length=0,Ye=!0);for(let je=0;je<De.length;je++){const pt=De[je];let ut=null;if(u!==null)ut=u.getViewport(pt);else{const wt=m.getViewSubImage(f,pt);ut=wt.viewport,je===0&&(e.setRenderTargetTextures(E,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(E))}let tt=F[je];tt===void 0&&(tt=new Nn,tt.layers.enable(je),tt.viewport=new Vt,F[je]=tt),tt.matrix.fromArray(pt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(pt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ut.x,ut.y,ut.width,ut.height),je===0&&(H.matrix.copy(tt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ye===!0&&H.cameras.push(tt)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();const je=m.getDepthInformation(De[0]);je&&je.isValid&&je.texture&&_.init(je,s.renderState)}if(Le&&Le.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let je=0;je<De.length;je++){const pt=De[je].camera;if(pt){let ut=x[pt];ut||(ut=new lh,x[pt]=ut);const tt=m.getCameraImage(pt);ut.sourceTexture=tt}}}}for(let De=0;De<C.length;De++){const Ye=R[De],Le=C[De];Ye!==null&&Le!==void 0&&Le.update(Ye,ce,l||a)}at&&at(ie,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),v=null}const Je=new ph;Je.setAnimationLoop(st),this.setAnimationLoop=function(ie){at=ie},this.dispose=function(){}}}const vg=new Pt,Sh=new it;Sh.set(-1,0,0,0,1,0,0,0,1);function Mg(i,e){function t(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,hh(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,w,I,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),m(_,x)):x.isMeshPhongMaterial?(r(_,x),d(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),f(_,x),x.isMeshPhysicalMaterial&&u(_,x,E)):x.isMeshMatcapMaterial?(r(_,x),v(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),y(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&o(_,x)):x.isPointsMaterial?h(_,x,w,I):x.isSpriteMaterial?l(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,t(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===_n&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,t(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===_n&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,t(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,t(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);const w=e.get(x),I=w.envMap,E=w.envMapRotation;I&&(_.envMap.value=I,_.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Sh),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform))}function o(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,w,I){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*w,_.scale.value=I*.5,x.map&&(_.map.value=x.map,t(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function l(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function d(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function m(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function f(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function u(_,x,w){_.ior.value=x.ior,x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_n&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,x){x.matcap&&(_.matcap.value=x.matcap)}function y(_,x){const w=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(E,C){const R=C.program;n.uniformBlockBinding(E,R)}function l(E,C){let R=s[E.id];R===void 0&&(_(E),R=d(E),s[E.id]=R,E.addEventListener("dispose",w));const N=C.program;n.updateUBOMapping(E,N);const b=e.render.frame;r[E.id]!==b&&(f(E),r[E.id]=b)}function d(E){const C=m();E.__bindingPointIndex=C;const R=i.createBuffer(),N=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,N,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,R),R}function m(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const C=s[E.id],R=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,P=R.length;b<P;b++){const k=R[b];if(Array.isArray(k))for(let X=0,F=k.length;X<F;X++)u(k[X],b,X,N);else u(k,b,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,C,R,N){if(y(E,C,R,N)===!0){const b=E.__offset,P=E.value;if(Array.isArray(P)){let k=0;for(let X=0;X<P.length;X++){const F=P[X],H=x(F);v(F,E.__data,k),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(P,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function v(E,C,R){typeof E=="number"||typeof E=="boolean"?C[0]=E:E.isMatrix3?(C[0]=E.elements[0],C[1]=E.elements[1],C[2]=E.elements[2],C[3]=0,C[4]=E.elements[3],C[5]=E.elements[4],C[6]=E.elements[5],C[7]=0,C[8]=E.elements[6],C[9]=E.elements[7],C[10]=E.elements[8],C[11]=0):ArrayBuffer.isView(E)?C.set(new E.constructor(E.buffer,E.byteOffset,C.length)):E.toArray(C,R)}function y(E,C,R,N){const b=E.value,P=C+"_"+R;if(N[P]===void 0)return typeof b=="number"||typeof b=="boolean"?N[P]=b:ArrayBuffer.isView(b)?N[P]=b.slice():N[P]=b.clone(),!0;{const k=N[P];if(typeof b=="number"||typeof b=="boolean"){if(k!==b)return N[P]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(k.equals(b)===!1)return k.copy(b),!0}}return!1}function _(E){const C=E.uniforms;let R=0;const N=16;for(let P=0,k=C.length;P<k;P++){const X=Array.isArray(C[P])?C[P]:[C[P]];for(let F=0,H=X.length;F<H;F++){const T=X[F],D=Array.isArray(T.value)?T.value:[T.value];for(let B=0,G=D.length;B<G;B++){const L=D[B],$=x(L),O=R%N,te=O%$.boundary,me=O+te;R+=te,me!==0&&N-me<$.storage&&(R+=N-me),T.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=R,R+=$.storage}}}const b=R%N;return b>0&&(R+=N-b),E.__size=R,E.__cache={},this}function x(E){const C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=48,C.storage=48):E.isMatrix4?(C.boundary=64,C.storage=64):E.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",E),C}function w(E){const C=E.target;C.removeEventListener("dispose",w);const R=a.indexOf(C.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function I(){for(const E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:h,update:l,dispose:I}}const bg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ei=null;function yg(){return ei===null&&(ei=new ll(bg,16,16,Qi,li),ei.name="DFG_LUT",ei.minFilter=dn,ei.magFilter=dn,ei.wrapS=Mi,ei.wrapT=Mi,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}class wg{constructor(e={}){const{canvas:t=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Cn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;const y=u,_=new Set([tl,el,jo]),x=new Set([Cn,oi,nr,ir,Zo,Jo]),w=new Uint32Array(4),I=new Int32Array(4),E=new V;let C=null,R=null;const N=[],b=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let X=!1,F=null,H=null,T=null,D=null;this._outputColorSpace=Rn;let B=0,G=0,L=null,$=-1,O=null;const te=new Vt,me=new Vt;let Pe=null;const at=new qe(0);let st=0,Je=t.width,ie=t.height,ce=1,De=null,Ye=null;const Le=new Vt(0,0,Je,ie),Qe=new Vt(0,0,Je,ie);let kt=!1;const je=new cl;let pt=!1,ut=!1;const tt=new Pt,wt=new V,Lt=new Vt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function Nt(){return L===null?ce:1}let K=n;function Zt(A,q){return t.getContext(A,q)}let St,z,S,Z,ee,se,ge,ve,re,ae,be,ke,we,xe,Ne,$e,nt,Y,Me,le,ye,Ae,ue;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$o}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",yn,!1),K===null){const q="webgl2";if(K=Zt(q,A),K===null)throw Zt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(A){throw t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",yn,!1),yt("WebGLRenderer: "+A.message),A}function We(){St=new y0(K),St.init(),ye=new pg(K,St),z=new d0(K,St,e,ye),S=new ug(K,St),z.reversedDepthBuffer&&f&&S.buffers.depth.setReversed(!0),H=K.createFramebuffer(),T=K.createFramebuffer(),D=K.createFramebuffer(),Z=new T0(K),ee=new Qm,se=new dg(K,St,S,ee,z,ye,Z),ge=new b0(k),ve=new Ru(K),Ae=new f0(K,ve),re=new w0(K,ve,Z,Ae),ae=new R0(K,re,ve,Ae,Z),Y=new A0(K,z,se),Ne=new p0(ee),be=new Jm(k,ge,St,z,Ae,Ne),ke=new Mg(k,ee),we=new eg,xe=new ag(St),nt=new h0(k,ge,S,ae,v,h),$e=new fg(k,ae,z),ue=new Sg(K,Z,z,S),Me=new u0(K,St,Z),le=new E0(K,St,Z),Z.programs=be.programs,k.capabilities=z,k.extensions=St,k.properties=ee,k.renderLists=we,k.shadowMap=$e,k.state=S,k.info=Z}y!==Cn&&(P=new P0(y,t.width,t.height,o,s,r));const ze=new _g(k,K);this.xr=ze,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const A=St.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=St.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A!==void 0&&(ce=A,this.setSize(Je,ie,!1))},this.getSize=function(A){return A.set(Je,ie)},this.setSize=function(A,q,ne=!0){if(ze.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=A,ie=q,t.width=Math.floor(A*ce),t.height=Math.floor(q*ce),ne===!0&&(t.style.width=A+"px",t.style.height=q+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Je*ce,ie*ce).floor()},this.setDrawingBufferSize=function(A,q,ne){Je=A,ie=q,ce=ne,t.width=Math.floor(A*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(y===Cn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,q,ne,J){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,q,ne,J),S.viewport(te.copy(Le).multiplyScalar(ce).round())},this.getScissor=function(A){return A.copy(Qe)},this.setScissor=function(A,q,ne,J){A.isVector4?Qe.set(A.x,A.y,A.z,A.w):Qe.set(A,q,ne,J),S.scissor(me.copy(Qe).multiplyScalar(ce).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(A){S.setScissorTest(kt=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){Ye=A},this.getClearColor=function(A){return A.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,ne=!0){let J=0;if(A){let Q=!1;if(L!==null){const Re=L.texture.format;Q=_.has(Re)}if(Q){const Re=L.texture.type,Ue=x.has(Re),Te=nt.getClearColor(),Oe=nt.getClearAlpha(),Ge=Te.r,rt=Te.g,ot=Te.b;Ue?(w[0]=Ge,w[1]=rt,w[2]=ot,w[3]=Oe,K.clearBufferuiv(K.COLOR,0,w)):(I[0]=Ge,I[1]=rt,I[2]=ot,I[3]=Oe,K.clearBufferiv(K.COLOR,0,I))}else J|=K.COLOR_BUFFER_BIT}q&&(J|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&K.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",yn,!1),nt.dispose(),we.dispose(),xe.dispose(),ee.dispose(),ge.dispose(),ae.dispose(),Ae.dispose(),ue.dispose(),be.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Jn),ze.removeEventListener("sessionend",fr),On.stop()};function Dt(A){A.preventDefault(),Cl("WebGLRenderer: Context Lost."),X=!0}function bt(){Cl("WebGLRenderer: Context Restored."),X=!1;const A=Z.autoReset,q=$e.enabled,ne=$e.autoUpdate,J=$e.needsUpdate,Q=$e.type;We(),Z.autoReset=A,$e.enabled=q,$e.autoUpdate=ne,$e.needsUpdate=J,$e.type=Q}function yn(A){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Sn(A){const q=A.target;q.removeEventListener("dispose",Sn),ca(q)}function ca(A){Ds(A),ee.remove(A)}function Ds(A){const q=ee.get(A).programs;q!==void 0&&(q.forEach(function(ne){be.releaseProgram(ne)}),A.isShaderMaterial&&be.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,ne,J,Q,Re){q===null&&(q=Ut);const Ue=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=ha(A,q,ne,J,Q);S.setMaterial(J,Ue);let Oe=ne.index,Ge=1;if(J.wireframe===!0){if(Oe=re.getWireframeAttribute(ne),Oe===void 0)return;Ge=2}const rt=ne.drawRange,ot=ne.attributes.position;let Be=rt.start*Ge,_t=(rt.start+rt.count)*Ge;Re!==null&&(Be=Math.max(Be,Re.start*Ge),_t=Math.min(_t,(Re.start+Re.count)*Ge)),Oe!==null?(Be=Math.max(Be,0),_t=Math.min(_t,Oe.count)):ot!=null&&(Be=Math.max(Be,0),_t=Math.min(_t,ot.count));const Xt=_t-Be;if(Xt<0||Xt===1/0)return;Ae.setup(Q,J,Te,ne,Oe);let Ft,Tt=Me;if(Oe!==null&&(Ft=ve.get(Oe),Tt=le,Tt.setIndex(Ft)),Q.isMesh)J.wireframe===!0?(S.setLineWidth(J.wireframeLinewidth*Nt()),Tt.setMode(K.LINES)):Tt.setMode(K.TRIANGLES);else if(Q.isLine){let nn=J.linewidth;nn===void 0&&(nn=1),S.setLineWidth(nn*Nt()),Q.isLineSegments?Tt.setMode(K.LINES):Q.isLineLoop?Tt.setMode(K.LINE_LOOP):Tt.setMode(K.LINE_STRIP)}else Q.isPoints?Tt.setMode(K.POINTS):Q.isSprite&&Tt.setMode(K.TRIANGLES);if(Q.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const nn=Q._multiDrawStarts,Ie=Q._multiDrawCounts,sn=Q._multiDrawCount,mt=Oe?ve.get(Oe).bytesPerElement:1,hn=ee.get(J).currentProgram.getUniforms();for(let wn=0;wn<sn;wn++)hn.setValue(K,"_gl_DrawID",wn),Tt.render(nn[wn]/mt,Ie[wn])}else if(Q.isInstancedMesh)Tt.renderInstances(Be,Xt,Q.count);else if(ne.isInstancedBufferGeometry){const nn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ie=Math.min(ne.instanceCount,nn);Tt.renderInstances(Be,Xt,Ie)}else Tt.render(Be,Xt)};function $t(A,q,ne,J){F!==null&&A.isNodeMaterial&&F.setObject(J,A),pt===!0&&Ne.setState(A,ne,!1),A.transparent===!0&&A.side===vi&&A.forceSinglePass===!1?(A.side=_n,A.needsUpdate=!0,rs(A,q,J),A.side=Zi,A.needsUpdate=!0,rs(A,q,J),A.side=vi):rs(A,q,J)}this.compile=function(A,q,ne=null){ne===null&&(ne=A),F!==null&&F.renderStart(A,q,ne),R=xe.get(ne),R.init(q),b.push(R),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),A!==ne&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),ut=this.localClippingEnabled,pt=Ne.init(this.clippingPlanes,ut),pt===!0&&Ne.setGlobalState(this.clippingPlanes,q),F!==null&&$e.render(R.state.shadowsArray,ne,q);const J=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Re=Q.material;if(Re)if(Array.isArray(Re))for(let Ue=0;Ue<Re.length;Ue++){const Te=Re[Ue];$t(Te,ne,q,Q),J.add(Te)}else $t(Re,ne,q,Q),J.add(Re)}),R=b.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(A,q,ne=null){const J=this.compile(A,q,ne);return new Promise(Q=>{function Re(){if(J.forEach(function(Ue){const Oe=ee.get(Ue).currentProgram;(Oe===void 0||Oe.isReady())&&J.delete(Ue)}),J.size===0){Q(A);return}setTimeout(Re,10)}St.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Zn=null;function ss(A){Zn&&Zn(A)}function Jn(){On.stop()}function fr(){On.start()}const On=new ph;On.setAnimationLoop(ss),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(A){Zn=A,ze.setAnimationLoop(A),A===null?On.stop():On.start()},ze.addEventListener("sessionstart",Jn),ze.addEventListener("sessionend",fr),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;F!==null&&F.renderStart(A,q);const ne=ze.enabled===!0&&ze.isPresenting===!0,J=P!==null&&(L===null||ne)&&P.begin(k,L);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(q),q=ze.getCamera()),A.isScene===!0&&A.onBeforeRender(k,A,q,L),R=xe.get(A,b.length),R.init(q),R.state.textureUnits=se.getTextureUnits(),b.push(R),tt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),je.setFromProjectionMatrix(tt,ri,q.reversedDepth),ut=this.localClippingEnabled,pt=Ne.init(this.clippingPlanes,ut),C=we.get(A,N.length),C.init(),N.push(C),ze.enabled===!0&&ze.isPresenting===!0){const Ue=k.xr.getDepthSensingMesh();Ue!==null&&Is(Ue,q,-1/0,k.sortObjects)}Is(A,q,0,k.sortObjects),C.finish(),F!==null&&F.updateLights(R.state.lightsArray),k.sortObjects===!0&&C.sort(De,Ye),Ot=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,Ot&&nt.addToRenderList(C,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pt===!0&&Ne.beginShadows();const Q=R.state.shadowsArray;if($e.render(Q,A,q),pt===!0&&Ne.endShadows(),(J&&P.hasRenderPass())===!1){const Ue=C.opaque,Te=C.transmissive;if(R.setupLights(),q.isArrayCamera){const Oe=q.cameras;if(Te.length>0)for(let Ge=0,rt=Oe.length;Ge<rt;Ge++){const ot=Oe[Ge];Us(Ue,Te,A,ot)}Ot&&nt.render(A);for(let Ge=0,rt=Oe.length;Ge<rt;Ge++){const ot=Oe[Ge];ur(C,A,ot,ot.viewport)}}else Te.length>0&&Us(Ue,Te,A,q),Ot&&nt.render(A),ur(C,A,q)}L!==null&&G===0&&(se.updateMultisampleRenderTarget(L),se.updateRenderTargetMipmap(L)),J&&P.end(k),A.isScene===!0&&A.onAfterRender(k,A,q),Ae.resetDefaultState(),$=-1,O=null,b.pop(),b.length>0?(R=b[b.length-1],se.setTextureUnits(R.state.textureUnits),pt===!0&&Ne.setGlobalState(k.clippingPlanes,R.state.camera)):R=null,N.pop(),N.length>0?C=N[N.length-1]:C=null,F!==null&&F.renderEnd()};function Is(A,q,ne,J){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLightProbeGrid)R.pushLightProbeGrid(A);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(je)){J&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tt);const Ue=ae.update(A),Te=A.material;Te.visible&&C.push(A,Ue,Te,ne,Lt.z,null,q)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(je))){const Ue=ae.update(A),Te=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Lt.copy(Ue.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(tt)),Array.isArray(Te)){const Oe=Ue.groups;for(let Ge=0,rt=Oe.length;Ge<rt;Ge++){const ot=Oe[Ge],Be=Te[ot.materialIndex];Be&&Be.visible&&C.push(A,Ue,Be,ne,Lt.z,ot,q)}}else Te.visible&&C.push(A,Ue,Te,ne,Lt.z,null,q)}}const Re=A.children;for(let Ue=0,Te=Re.length;Ue<Te;Ue++)Is(Re[Ue],q,ne,J)}function ur(A,q,ne,J){const{opaque:Q,transmissive:Re,transparent:Ue}=A;R.setupLightsView(ne),pt===!0&&Ne.setGlobalState(k.clippingPlanes,ne),J&&S.viewport(te.copy(J)),Q.length>0&&Bi(Q,q,ne),Re.length>0&&Bi(Re,q,ne),Ue.length>0&&Bi(Ue,q,ne),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Us(A,q,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[J.id]===void 0){const Be=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[J.id]=new Kn(1,1,{generateMipmaps:!0,type:Be?li:Cn,minFilter:qi,samples:Math.max(4,z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const Re=R.state.transmissionRenderTarget[J.id],Ue=J.viewport||te;Re.setSize(Ue.z*k.transmissionResolutionScale,Ue.w*k.transmissionResolutionScale);const Te=k.getRenderTarget(),Oe=k.getActiveCubeFace(),Ge=k.getActiveMipmapLevel();k.setRenderTarget(Re),k.getClearColor(at),st=k.getClearAlpha(),st<1&&k.setClearColor(16777215,.5),k.clear(),Ot&&nt.render(ne);const rt=k.toneMapping;k.toneMapping=ai;const ot=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),R.setupLightsView(J),pt===!0&&Ne.setGlobalState(k.clippingPlanes,J),Bi(A,ne,J),se.updateMultisampleRenderTarget(Re),se.updateRenderTargetMipmap(Re),St.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let _t=0,Xt=q.length;_t<Xt;_t++){const Ft=q[_t],{object:Tt,geometry:nn,material:Ie,group:sn}=Ft;if(Ie.side===vi&&Tt.layers.test(J.layers)){const mt=Ie.side;Ie.side=_n,Ie.needsUpdate=!0,Bn(Tt,ne,J,nn,Ie,sn),Ie.side=mt,Ie.needsUpdate=!0,Be=!0}}Be===!0&&(se.updateMultisampleRenderTarget(Re),se.updateRenderTargetMipmap(Re))}k.setRenderTarget(Te,Oe,Ge),k.setClearColor(at,st),ot!==void 0&&(J.viewport=ot),k.toneMapping=rt}function Bi(A,q,ne){const J=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Re=A.length;Q<Re;Q++){const Ue=A[Q],{object:Te,geometry:Oe,group:Ge}=Ue;let rt=Ue.material;rt.allowOverride===!0&&J!==null&&(rt=J),Te.layers.test(ne.layers)&&Bn(Te,q,ne,Oe,rt,Ge)}}function Bn(A,q,ne,J,Q,Re){F!==null&&Q.isNodeMaterial&&F.setObject(A,Q),A.onBeforeRender(k,q,ne,J,Q,Re),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(k,q,ne,J,A,Re),Q.transparent===!0&&Q.side===vi&&Q.forceSinglePass===!1?(Q.side=_n,Q.needsUpdate=!0,k.renderBufferDirect(ne,q,J,Q,A,Re),Q.side=Zi,Q.needsUpdate=!0,k.renderBufferDirect(ne,q,J,Q,A,Re),Q.side=vi):k.renderBufferDirect(ne,q,J,Q,A,Re),A.onAfterRender(k,q,ne,J,Q,Re)}function rs(A,q,ne){q.isScene!==!0&&(q=Ut);const J=ee.get(A),Q=R.state.lights,Re=R.state.shadowsArray,Ue=Q.state.version,Te=be.getParameters(A,Q.state,Re,q,ne,R.state.lightProbeGridArray),Oe=be.getProgramCacheKey(Te);let Ge=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;const rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=ge.get(A.envMap||J.environment,rt),J.envMapRotation=J.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Sn),Ge=new Map,J.programs=Ge);let ot=Ge.get(Oe);if(ot!==void 0){if(J.currentProgram===ot&&J.lightsStateVersion===Ue)return Fs(A,Te),ot}else Te.uniforms=be.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,ne,Te),A.onBeforeCompile(Te,k),ot=be.acquireProgram(Te,Oe),Ge.set(Oe,ot),J.uniforms=Te.uniforms;const Be=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=Ne.uniform),Fs(A,Te),J.needsLights=Wt(A),J.lightsStateVersion=Ue,J.needsLights&&(Be.ambientLightColor.value=Q.state.ambient,Be.lightProbe.value=Q.state.probe,Be.sunLights.value=Q.state.sun,Be.sunLightShadows.value=Q.state.sunShadow,Be.directionalLights.value=Q.state.directional,Be.directionalLightShadows.value=Q.state.directionalShadow,Be.spotLights.value=Q.state.spot,Be.spotLightShadows.value=Q.state.spotShadow,Be.rectAreaLights.value=Q.state.rectArea,Be.ltc_1.value=Q.state.rectAreaLTC1,Be.ltc_2.value=Q.state.rectAreaLTC2,Be.pointLights.value=Q.state.point,Be.pointLightShadows.value=Q.state.pointShadow,Be.hemisphereLights.value=Q.state.hemi,Be.sunShadowMatrix.value=Q.state.sunShadowMatrix,Be.sunShadowCascade.value=Q.state.sunShadowCascade,Be.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Be.spotLightMatrix.value=Q.state.spotLightMatrix,Be.spotLightMap.value=Q.state.spotLightMap,Be.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.lightProbeGrid=R.state.lightProbeGridArray.length>0,J.currentProgram=ot,J.uniformsList=null,ot}function Ns(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=Xr.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Fs(A,q){const ne=ee.get(A);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function as(A,q){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;E.setFromMatrixPosition(q.matrixWorld);for(let ne=0,J=A.length;ne<J;ne++){const Q=A[ne];if(Q.texture!==null&&Q.boundingBox.containsPoint(E))return Q}return null}function ha(A,q,ne,J,Q){q.isScene!==!0&&(q=Ut),se.resetTextureUnits();const Re=q.fog,Ue=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,Te=L===null?k.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xt.workingColorSpace,Oe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ge=ge.get(J.envMap||Ue,Oe),rt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ot=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!ne.morphAttributes.position,_t=!!ne.morphAttributes.normal,Xt=!!ne.morphAttributes.color;let Ft=ai;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ft=k.toneMapping);const Tt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,nn=Tt!==void 0?Tt.length:0,Ie=ee.get(J),sn=R.state.lights;if(pt===!0&&(ut===!0||A!==O)){const g=A===O&&J.id===$;Ne.setState(J,A,g)}let mt=!1;J.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==sn.state.version||Ie.outputColorSpace!==Te||Q.isBatchedMesh&&Ie.batching===!1||!Q.isBatchedMesh&&Ie.batching===!0||Q.isBatchedMesh&&Ie.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ie.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ie.instancing===!1||!Q.isInstancedMesh&&Ie.instancing===!0||Q.isSkinnedMesh&&Ie.skinning===!1||!Q.isSkinnedMesh&&Ie.skinning===!0||Q.isInstancedMesh&&Ie.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ie.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ie.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ie.instancingMorph===!1&&Q.morphTexture!==null||Ie.envMap!==Ge||J.fog===!0&&Ie.fog!==Re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Ne.numPlanes||Ie.numIntersection!==Ne.numIntersection)||Ie.vertexAlphas!==rt||Ie.vertexTangents!==ot||Ie.morphTargets!==Be||Ie.morphNormals!==_t||Ie.morphColors!==Xt||Ie.toneMapping!==Ft||Ie.morphTargetsCount!==nn||!!Ie.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Ie.__version=J.version);let hn=Ie.currentProgram;mt===!0&&(hn=rs(J,q,Q),F&&J.isNodeMaterial&&F.onUpdateProgram(J,hn,Ie));let wn=!1,kn=!1,Qn=!1;const At=hn.getUniforms(),c=Ie.uniforms;if(S.useProgram(hn.program)&&(wn=!0,kn=!0,Qn=!0),J.id!==$&&($=J.id,kn=!0),Ie.needsLights){const g=as(R.state.lightProbeGridArray,Q);Ie.lightProbeGrid!==g&&(Ie.lightProbeGrid=g,kn=!0)}if(wn||O!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(K,"projectionMatrix",A.projectionMatrix),At.setValue(K,"viewMatrix",A.matrixWorldInverse);const p=At.map.cameraPosition;p!==void 0&&p.setValue(K,wt.setFromMatrixPosition(A.matrixWorld)),z.logarithmicDepthBuffer&&At.setValue(K,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&At.setValue(K,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,kn=!0,Qn=!0)}if(Ie.needsLights&&(sn.state.sunShadowMap.length>0&&At.setValue(K,"sunShadowMap",sn.state.sunShadowMap,se),sn.state.directionalShadowMap.length>0&&At.setValue(K,"directionalShadowMap",sn.state.directionalShadowMap,se),sn.state.spotShadowMap.length>0&&At.setValue(K,"spotShadowMap",sn.state.spotShadowMap,se),sn.state.pointShadowMap.length>0&&At.setValue(K,"pointShadowMap",sn.state.pointShadowMap,se)),Q.isSkinnedMesh){At.setOptional(K,Q,"bindMatrix"),At.setOptional(K,Q,"bindMatrixInverse");const g=Q.skeleton;g&&(g.boneTexture===null&&g.computeBoneTexture(),At.setValue(K,"boneTexture",g.boneTexture,se))}Q.isBatchedMesh&&(At.setOptional(K,Q,"batchingTexture"),At.setValue(K,"batchingTexture",Q._matricesTexture,se),At.setOptional(K,Q,"batchingIdTexture"),At.setValue(K,"batchingIdTexture",Q._indirectTexture,se),At.setOptional(K,Q,"batchingColorTexture"),Q._colorsTexture!==null&&At.setValue(K,"batchingColorTexture",Q._colorsTexture,se));const M=ne.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Y.update(Q,ne,hn),(kn||Ie.receiveShadow!==Q.receiveShadow)&&(Ie.receiveShadow=Q.receiveShadow,At.setValue(K,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(c.envMapIntensity.value=q.environmentIntensity),c.dfgLUT!==void 0&&(c.dfgLUT.value=yg()),kn){if(At.setValue(K,"toneMappingExposure",k.toneMappingExposure),Ie.needsLights&&fa(c,Qn),Re&&J.fog===!0&&ke.refreshFogUniforms(c,Re),ke.refreshMaterialUniforms(c,J,ce,ie,R.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.lightProbeGrid){const g=Ie.lightProbeGrid;c.probesSH.value=g.texture,c.probesMin.value.copy(g.boundingBox.min),c.probesMax.value.copy(g.boundingBox.max),c.probesResolution.value.copy(g.resolution)}Xr.upload(K,Ns(Ie),c,se)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Xr.upload(K,Ns(Ie),c,se),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&At.setValue(K,"center",Q.center),At.setValue(K,"modelViewMatrix",Q.modelViewMatrix),At.setValue(K,"normalMatrix",Q.normalMatrix),At.setValue(K,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const g=J.uniformsGroups;for(let p=0,U=g.length;p<U;p++){const j=g[p];ue.update(j,hn),ue.bind(j,hn)}}return hn}function fa(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Wt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,q,ne){const J=ee.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ee.get(A.texture).__webglTexture=q,ee.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const ne=ee.get(A);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,ne=0){L=A,B=q,G=ne;let J=null,Q=!1,Re=!1;if(A){const Te=ee.get(A);if(Te.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(K.FRAMEBUFFER,Te.__webglFramebuffer),te.copy(A.viewport),me.copy(A.scissor),Pe=A.scissorTest,S.viewport(te),S.scissor(me),S.setScissorTest(Pe),$=-1;return}else if(Te.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(Te.__hasExternalTextures)se.rebindTextures(A,ee.get(A.texture).__webglTexture,ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(Te.__boundDepthTexture!==rt){if(rt!==null&&ee.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Re=!0);const Ge=ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[q])?J=Ge[q][ne]:J=Ge[q],Q=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?J=ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?J=Ge[ne]:J=Ge,te.copy(A.viewport),me.copy(A.scissor),Pe=A.scissorTest}else te.copy(Le).multiplyScalar(ce).floor(),me.copy(Qe).multiplyScalar(ce).floor(),Pe=kt;if(ne!==0&&(J=H),S.bindFramebuffer(K.FRAMEBUFFER,J)&&S.drawBuffers(A,J),S.viewport(te),S.scissor(me),S.setScissorTest(Pe),Q){const Te=ee.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,Te.__webglTexture,ne)}else if(Re){const Te=q;for(let Oe=0;Oe<A.textures.length;Oe++){const Ge=ee.get(A.textures[Oe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Oe,Ge.__webglTexture,ne,Te)}}else if(A!==null&&ne!==0){const Te=ee.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Te.__webglTexture,ne)}$=-1};function Ai(A){const q=ee.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=z.textureFormatReadable(A.format),q.__typeReadable=z.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,ne,J,Q,Re,Ue,Te=0){if(!(A&&A.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){S.bindFramebuffer(K.FRAMEBUFFER,Oe);try{const Ge=A.textures[Te],rt=Ge.format,ot=Ge.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Te);const Be=Ai(Ge);if(Be.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-J&&ne>=0&&ne<=A.height-Q&&K.readPixels(q,ne,J,Q,ye.convert(rt),ye.convert(ot),Re)}finally{const Ge=L!==null?ee.get(L).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,q,ne,J,Q,Re,Ue,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(q>=0&&q<=A.width-J&&ne>=0&&ne<=A.height-Q){S.bindFramebuffer(K.FRAMEBUFFER,Oe);const Ge=A.textures[Te],rt=Ge.format,ot=Ge.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Te);const Be=Ai(Ge);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,_t),K.bufferData(K.PIXEL_PACK_BUFFER,Re.byteLength,K.STREAM_READ),K.readPixels(q,ne,J,Q,ye.convert(rt),ye.convert(ot),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const Xt=L!==null?ee.get(L).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,Xt);const Ft=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await cf(K,Ft,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,_t),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Re),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(_t),K.deleteSync(Ft),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,ne=0){const J=Math.pow(2,-ne),Q=Math.floor(A.image.width*J),Re=Math.floor(A.image.height*J),Ue=q!==null?q.x:0,Te=q!==null?q.y:0;se.setTexture2D(A,0),K.copyTexSubImage2D(K.TEXTURE_2D,ne,0,0,Ue,Te,Q,Re),S.unbindTexture()},this.copyTextureToTexture=function(A,q,ne=null,J=null,Q=0,Re=0){let Ue,Te,Oe,Ge,rt,ot,Be,_t,Xt;const Ft=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(ne!==null)Ue=ne.max.x-ne.min.x,Te=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,rt=ne.min.y,ot=ne.isBox3?ne.min.z:0;else{const c=Math.pow(2,-Q);Ue=Math.floor(Ft.width*c),Te=Math.floor(Ft.height*c),A.isDataArrayTexture?Oe=Ft.depth:A.isData3DTexture?Oe=Math.floor(Ft.depth*c):Oe=1,Ge=0,rt=0,ot=0}J!==null?(Be=J.x,_t=J.y,Xt=J.z):(Be=0,_t=0,Xt=0);const Tt=ye.convert(q.format),nn=ye.convert(q.type);let Ie;q.isData3DTexture?(se.setTexture3D(q,0),Ie=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),Ie=K.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),Ie=K.TEXTURE_2D),S.activeTexture(K.TEXTURE0),S.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),S.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),S.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);const sn=S.getParameter(K.UNPACK_ROW_LENGTH),mt=S.getParameter(K.UNPACK_IMAGE_HEIGHT),hn=S.getParameter(K.UNPACK_SKIP_PIXELS),wn=S.getParameter(K.UNPACK_SKIP_ROWS),kn=S.getParameter(K.UNPACK_SKIP_IMAGES);S.pixelStorei(K.UNPACK_ROW_LENGTH,Ft.width),S.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ft.height),S.pixelStorei(K.UNPACK_SKIP_PIXELS,Ge),S.pixelStorei(K.UNPACK_SKIP_ROWS,rt),S.pixelStorei(K.UNPACK_SKIP_IMAGES,ot);const Qn=A.isDataArrayTexture||A.isData3DTexture,At=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const c=ee.get(A),M=ee.get(q),g=ee.get(c.__renderTarget),p=ee.get(M.__renderTarget);S.bindFramebuffer(K.READ_FRAMEBUFFER,g.__webglFramebuffer),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,p.__webglFramebuffer);for(let U=0;U<Oe;U++)Qn&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ee.get(A).__webglTexture,Q,ot+U),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ee.get(q).__webglTexture,Re,Xt+U)),K.blitFramebuffer(Ge,rt,Ue,Te,Be,_t,Ue,Te,K.DEPTH_BUFFER_BIT,K.NEAREST);S.bindFramebuffer(K.READ_FRAMEBUFFER,null),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||ee.has(A)){const c=ee.get(A),M=ee.get(q);S.bindFramebuffer(K.READ_FRAMEBUFFER,T),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,D);for(let g=0;g<Oe;g++)Qn?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,c.__webglTexture,Q,ot+g):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,c.__webglTexture,Q),At?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,M.__webglTexture,Re,Xt+g):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,M.__webglTexture,Re),Q!==0?K.blitFramebuffer(Ge,rt,Ue,Te,Be,_t,Ue,Te,K.COLOR_BUFFER_BIT,K.NEAREST):At?K.copyTexSubImage3D(Ie,Re,Be,_t,Xt+g,Ge,rt,Ue,Te):K.copyTexSubImage2D(Ie,Re,Be,_t,Ge,rt,Ue,Te);S.bindFramebuffer(K.READ_FRAMEBUFFER,null),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else At?A.isDataTexture||A.isData3DTexture?K.texSubImage3D(Ie,Re,Be,_t,Xt,Ue,Te,Oe,Tt,nn,Ft.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(Ie,Re,Be,_t,Xt,Ue,Te,Oe,Tt,Ft.data):K.texSubImage3D(Ie,Re,Be,_t,Xt,Ue,Te,Oe,Tt,nn,Ft):A.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Re,Be,_t,Ue,Te,Tt,nn,Ft.data):A.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Re,Be,_t,Ft.width,Ft.height,Tt,Ft.data):K.texSubImage2D(K.TEXTURE_2D,Re,Be,_t,Ue,Te,Tt,nn,Ft);S.pixelStorei(K.UNPACK_ROW_LENGTH,sn),S.pixelStorei(K.UNPACK_IMAGE_HEIGHT,mt),S.pixelStorei(K.UNPACK_SKIP_PIXELS,hn),S.pixelStorei(K.UNPACK_SKIP_ROWS,wn),S.pixelStorei(K.UNPACK_SKIP_IMAGES,kn),Re===0&&q.generateMipmaps&&K.generateMipmap(Ie),S.unbindTexture()},this.initRenderTarget=function(A){ee.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){B=0,G=0,L=null,S.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}function Eg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,h=new tn;let l=0;for(let d=0;d<i.length;++d){const m=i[d];let f=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in m.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(m.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in m.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(m.morphAttributes[u])}if(e){let u;if(t)u=m.index.count;else if(m.attributes.position!==void 0)u=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,u,d),l+=u}}if(t){let d=0;const m=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let v=0;v<u.count;++v)m.push(u.getX(v)+d);d+=i[f].attributes.position.count}h.setIndex(m)}for(const d in r){const m=Cc(r[d]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;h.setAttribute(d,m)}for(const d in a){const m=a[d][0].length;if(m!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[d]=[];for(let f=0;f<m;++f){const u=[];for(let y=0;y<a[d].length;++y)u.push(a[d][y][f]);const v=Cc(u);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;h.morphAttributes[d].push(v)}}}return h}function Cc(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const d=i[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),o=new Mn(a,t,n);let h=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const m=h/t;for(let f=0,u=d.count;f<u;f++)for(let v=0;v<t;v++){const y=d.getComponent(f,v);o.setComponent(f+m,v,y)}}else a.set(d.array,h);h+=d.count*t}return s!==void 0&&(o.gpuType=s),o}function Tg(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let a=0;const o=Object.keys(i.attributes),h={},l={},d=[],m=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let w=0,I=o.length;w<I;w++){const E=o[w],C=i.attributes[E];h[E]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);const R=i.morphAttributes[E];R&&(l[E]||(l[E]=[]),R.forEach((N,b)=>{const P=new N.array.constructor(N.count*N.itemSize);l[E][b]=new N.constructor(P,N.itemSize,N.normalized)}))}const u=e*.5,v=Math.log10(1/e),y=Math.pow(10,v),_=u*y;for(let w=0;w<r;w++){const I=n?n.getX(w):w;let E="";for(let C=0,R=o.length;C<R;C++){const N=o[C],b=i.getAttribute(N),P=b.itemSize;for(let k=0;k<P;k++)E+=`${Math.trunc(b[m[k]](I)*y+_)},`}if(E in t)d.push(t[E]);else{for(let C=0,R=o.length;C<R;C++){const N=o[C],b=i.getAttribute(N),P=i.morphAttributes[N],k=b.itemSize,X=h[N],F=l[N];for(let H=0;H<k;H++){const T=m[H],D=f[H];if(X[D](a,b[T](I)),P)for(let B=0,G=P.length;B<G;B++)F[B][D](a,P[B][T](I))}}t[E]=a,d.push(a),a++}}const x=i.clone();for(const w in i.attributes){const I=h[w];if(x.setAttribute(w,new I.constructor(I.array.slice(0,a*I.itemSize),I.itemSize,I.normalized)),w in l)for(let E=0;E<l[w].length;E++){const C=l[w][E];x.morphAttributes[w][E]=new C.constructor(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return x.setIndex(d),x}const Xs=new V;function In(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),h=Math.PI/4;Xs.copy(e),Xs[n]=0,Xs.normalize();const l=.5*a/(a+o),d=1-Xs.angleTo(i)/h;return Math.sign(Xs[t])===1?d*l:o/(a+o)+l+l*(1-d)}class gl extends Fi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const h=new V,l=new V,d=new V(e,t,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,v=m.length/6,y=new V,_=.5/a;for(let x=0,w=0;x<m.length;x+=3,w+=2)switch(h.fromArray(m,x),l.copy(h),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),m[x+0]=d.x*Math.sign(h.x)+l.x*r,m[x+1]=d.y*Math.sign(h.y)+l.y*r,m[x+2]=d.z*Math.sign(h.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/v)){case 0:y.set(1,0,0),u[w+0]=In(y,l,"z","y",r,n),u[w+1]=1-In(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),u[w+0]=1-In(y,l,"z","y",r,n),u[w+1]=1-In(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),u[w+0]=1-In(y,l,"x","z",r,e),u[w+1]=In(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),u[w+0]=1-In(y,l,"x","z",r,e),u[w+1]=1-In(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),u[w+0]=1-In(y,l,"x","y",r,e),u[w+1]=1-In(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),u[w+0]=In(y,l,"x","y",r,e),u[w+1]=1-In(y,l,"y","x",r,t);break}}static fromJSON(e){return new gl(e.width,e.height,e.depth,e.segments,e.radius)}}const bh=(()=>{const i=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),e=new ll(i,3,1,Fn);return e.minFilter=e.magFilter=on,e.generateMipmaps=!1,e.needsUpdate=!0,e})(),an=new fh({vertexColors:!0,gradientMap:bh});function $r(i={}){return new fh({gradientMap:bh,...i})}const $a=(()=>{const i=new Un({color:1840144,side:_n});return i.onBeforeCompile=e=>{e.vertexShader=`attribute float inkw;
`+e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * 0.028 * inkw;")},i.customProgramCacheKey=()=>"ink",i})();function Xi(i){const e=[];i.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&!t.userData.ink&&!t.userData.noInk&&t.material!==Ho&&t.material!==$a&&e.push(t)});for(const t of e){t.geometry.attributes.inkw||t.geometry.setAttribute("inkw",new Mn(new Float32Array(t.geometry.attributes.position.count).fill(1),1));let n;t.isInstancedMesh?(n=new Ui(t.geometry,$a,t.count),n.instanceMatrix=t.instanceMatrix,n.position.copy(t.position),n.rotation.copy(t.rotation),n.scale.copy(t.scale),t.parent.add(n)):(n=new Mt(t.geometry,$a),t.add(n)),n.userData.ink=!0,t.userData.ink=!0,n.castShadow=!1,n.receiveShadow=!1,n.raycast=()=>{}}return i}const Ho=new Oo({vertexColors:!0,roughness:.4,emissive:16777215,emissiveIntensity:.9});function si(i=1){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const W={skin:15905932,skinD:14260852,robin:4171834,boot:4861468,leather:10115626,blue:3105488,blueD:2246298,gold:16762938,steel:13160668,steelD:8292246,mail:10134448,red:15222842,white:16777215,black:1841698,wood:12089406,woodD:8014374,woodL:14196832,bark:8015408,teal:2792090,fur:10512960,furD:7226408,canvas:15787208,canvasR:14834246,darkSteel:4870240,stone1:10133674,stone2:8817814,stone3:11843778,flowerY:16767050,flowerR:16734826,flowerW:16777215,flowerB:8031487},Fr=new qe;function Ke(i,e,{grad:t=0,gradColor:n=null}={}){i=(i.index,i);const s=i.attributes.position,r=new Float32Array(s.count*3);Fr.set(e);const a=n!=null?new qe(n):null;i.computeBoundingBox();const o=i.boundingBox,h=o.max.y-o.min.y||1;for(let d=0;d<s.count;d++){let m=Fr.r,f=Fr.g,u=Fr.b;if(t){const v=(s.getY(d)-o.min.y)/h,y=1-t+t*v;m*=y,f*=y,u*=y}if(a){const v=(s.getY(d)-o.min.y)/h;m=m+(a.r-m)*v,f=f+(a.g-f)*v,u=u+(a.b-u)*v}r[d*3]=m,r[d*3+1]=f,r[d*3+2]=u}i.setAttribute("color",new Mn(r,3)),i.computeBoundingSphere();const l=i.boundingSphere.radius<.075?0:i.boundingSphere.radius<.12?.5:1;i.setAttribute("inkw",new Mn(new Float32Array(s.count).fill(l),1));for(const d of Object.keys(i.attributes))["position","normal","color","inkw"].includes(d)||i.deleteAttribute(d);return i}function et(i,e=[0,0,0],t=[0,0,0],n=[1,1,1]){return i.applyMatrix4(new Pt().compose(new V(...e),new Ei().setFromEuler(new zn(...t)),new V(...Array.isArray(n)?n:[n,n,n]))),i}const _e=(i,e,t,n=[1,1,1],s=18)=>et(Ke(new hi(i,s,Math.ceil(s*.7)),e),t,[0,0,0],n),Yt=(i,e,t,n,s=[0,0,0],r=[1,1,1])=>et(Ke(new hl(i,e,6,14),t),n,s,r),He=(i,e,t,n,s,r=[0,0,0],a=16)=>et(Ke(new ci(i,e,t,a),n),s,r),ft=(i,e,t,n,s=[0,0,0],r=16)=>et(Ke(new ji(i,e,r),t),n,s),Ve=(i,e,t,n,s,r=[0,0,0],a=.04)=>et(Ke(new gl(i,e,t,3,Math.min(a,i/2.2,e/2.2,t/2.2)),n),s,r),pn=(i,e,t,n,s=[0,0,0],r=Math.PI*2)=>et(Ke(new Oi(i,e,8,24,r),t),n,s);function Ct(i){const e=i.filter(Boolean).map(t=>t.index?t.toNonIndexed():t);return Eg(e,!1)}function zt(i,e=an){const t=new Mt(Ct(i),e);return t.castShadow=!0,t.receiveShadow=!0,t}function is(i){const e=new Pn,t=new Pn;e.add(t);const n={},s=()=>i.leg?zt(i.leg()):zt([Yt(.085,.2,i.pants,[0,-.17,0]),Ve(.17,.12,.26,i.boot,[0,-.36,.04],[0,0,0],.05)]);n.legL=s(),n.legL.position.set(-.11,.42,0),n.legR=s(),n.legR.position.set(.11,.42,0),n.body=zt(i.body()),n.body.position.set(0,.42,0),n.head=zt(i.head()),n.head.position.set(0,.5,0),i.headScale&&n.head.scale.setScalar(i.headScale),n.body.add(n.head);const r=a=>i.arm?zt(i.arm(a)):zt([Yt(.07,.22,i.sleeve,[0,-.15,0]),...i.cuff?[He(.085,.085,.09,i.cuff,[0,-.25,0])]:[],_e(.085,i.hand||W.skin,[0,-.36,.01])]);return n.armL=r(-1),n.armL.position.set(-.27,.44,0),n.armR=r(1),n.armR.position.set(.27,.44,0),n.body.add(n.armL,n.armR),t.add(n.legL,n.legR,n.body),i.extra&&i.extra(n,t),e.userData.parts=n,e.userData.rig=t,e}function cr(i=.205,e=.2,t=.075,n=1,s=W.black){return[_e(.055*n,W.white,[-t,e,i],[1,1.25,.6]),_e(.055*n,W.white,[t,e,i],[1,1.25,.6]),_e(.03*n,s,[-t,e-.005,i+.03],[1,1.25,.6]),_e(.03*n,s,[t,e-.005,i+.03],[1,1.25,.6]),_e(.011*n,W.white,[-t+.012,e+.02,i+.045]),_e(.011*n,W.white,[t+.012,e+.02,i+.045])]}function aa(i=W.skin,{nose:e=!0,ears:t=!0}={}){return[_e(.23,i,[0,.21,0],[1,.95,.95],24),...e?[_e(.04,W.skinD,[0,.16,.22])]:[],...t?[_e(.05,i,[-.22,.2,0],[.6,1,1]),_e(.05,i,[.22,.2,0],[.6,1,1])]:[],...cr(.205,.23)]}function oa(i,{belt:e=W.leather,buckle:t=W.gold,flare:n=null,wide:s=1}={}){return[Yt(.19*s,.14,i,[0,.27,0],[0,0,0],[1,1,.85]),He(.2*s,(n?.27:.21)*s,.16,n||i,[0,.07,0]),pn(.205*s,.035,e,[0,.15,0],[Math.PI/2,0,0]),Ve(.08,.06,.03,t,[0,.15,.2*s],[0,0,0],.01)]}function Ag(){const h=(l,d,m,f,u=.09,v=0)=>{const y=[];for(let _=0;_<m;_++){const x=_/m*Math.PI*2+.2;y.push(ft(.045,u,f,[Math.sin(x)*l,d-u/2,Math.cos(x)*l],[Math.PI+Math.cos(x)*v,0,-Math.sin(x)*v],6))}return y};return is({headScale:1.16,leg:()=>[Yt(.08,.08,3942944,[0,-.08,0]),Yt(.07,.1,7305786,[0,-.2,0]),He(.1,.09,.16,8013350,[0,-.3,.01]),He(.115,.115,.05,5123096,[0,-.22,.01]),Ve(.16,.1,.25,8013350,[0,-.38,.05],[0,0,0],.045)],arm:()=>[_e(.09,5147182,[0,-.04,0],[1,1.1,1]),Yt(.06,.2,W.skin,[0,-.17,0]),He(.075,.07,.12,8013350,[0,-.27,0]),pn(.072,.012,5123096,[0,-.22,0],[Math.PI/2,0,0]),_e(.075,W.skin,[0,-.37,.01])],body:()=>[Yt(.18,.14,5147182,[0,.27,0],[0,0,0],[1,1,.85]),He(.19,.25,.18,5147182,[0,.06,0]),...h(.23,-.02,11,3499295,.1,.35),pn(.2,.035,8013350,[0,.13,0],[Math.PI/2,0,0]),Ve(.09,.075,.03,14212324,[0,.13,.2],[0,0,0],.01),Ve(.05,.035,.035,5123096,[0,.13,.205],[0,0,0],.008),Ve(.11,.1,.06,8013350,[.17,.06,.12],[0,-.5,0],.025),et(Ke(new Oi(.22,.022,6,28),5123096),[0,.26,0],[Math.PI/2-.15,.75,0],[1,1.35,.85]),ft(.29,.16,5147182,[0,.42,-.01],[0,0,0],22),...h(.27,.35,12,3499295,.08,.9),He(.075,.06,.4,8013350,[.07,.32,-.21],[.3,0,-.35]),pn(.075,.012,5123096,[.12,.45,-.24],[Math.PI/2+.3,0,-.35]),...[[.15,.55,-.27],[.19,.57,-.29],[.12,.58,-.25]].flatMap(([l,d,m])=>[He(.01,.01,.14,W.woodL,[l,d,m],[.3,0,-.35]),ft(.035,.07,15920352,[l+.03,d+.09,m-.03],[.3,0,-.35],4)])],head:()=>[_e(.23,W.skin,[0,.2,0],[1,.95,.95],24),_e(.035,W.skinD,[0,.15,.22]),_e(.05,W.skin,[-.22,.19,0],[.6,1,1]),_e(.05,W.skin,[.22,.19,0],[.6,1,1]),...[-1,1].flatMap(l=>[_e(.052,W.white,[l*.08,.21,.195],[1,1.25,.55]),_e(.036,6961688,[l*.08,.205,.222],[1,1.25,.55]),_e(.02,W.black,[l*.08,.205,.235],[1,1.25,.5]),_e(.011,W.white,[l*.08+.014,.23,.245])]),Yt(.013,.06,8008720,[-.08,.3,.2],[0,0,Math.PI/2-.25]),Yt(.013,.06,8008720,[.08,.3,.2],[0,0,Math.PI/2+.25]),et(Ke(new Oi(.05,.011,5,12,Math.PI*.75),6957594),[.02,.1,.205],[0,0,Math.PI+.35]),...[[-.13,.14],[-.11,.12],[-.15,.12],[.13,.14],[.11,.12],[.15,.12]].map(([l,d])=>_e(.008,12085824,[l,d,.19])),_e(.035,15764090,[-.14,.13,.17],[1.2,.7,.4]),_e(.035,15764090,[.14,.13,.17],[1.2,.7,.4]),_e(.235,11817500,[0,.27,-.03],[1.02,.9,1]),...[[-.15,.36,.15,.9,-.6],[-.06,.4,.17,1.1,-.2],[.04,.4,.18,1.1,.15],[.13,.37,.16,.9,.55],[-.1,.44,.08,.3,-.4],[.09,.45,.07,.3,.4]].map(([l,d,m,f,u],v)=>ft(.075,.19,v%2?14185262:11817500,[l,d,m],[Math.PI/2+f,0,u],7)),ft(.045,.14,11817500,[-.2,.15,.06],[.2,0,-.25],6),ft(.045,.14,11817500,[.2,.15,.06],[.2,0,.25],6),et(Ke(new hi(.27,24,16,0,Math.PI*2,0,Math.PI*.55),5147182),[0,.22,-.12],[-1,0,0],[1.05,1,1.05]),pn(.24,.045,6989884,[0,.33,-.02],[Math.PI/2-1,0,0]),ft(.14,.34,5147182,[0,.2,-.42],[-2.4,0,0],16)],extra:l=>{const d=new na(new V(0,.5,-.02),new V(0,0,.32),new V(0,-.5,-.02)),m=new Mt(Ct([Ke(new ia(d,20,.024,6),9063970),He(.004,.004,1,W.white,[0,0,-.02]),He(.032,.032,.12,5123096,[0,0,.16])]),an);m.castShadow=!0,m.position.set(0,-.36,.05),l.armL.add(m),l.bow=m}})}function xl({tabard:i=W.blue,tabardD:e=W.blueD,helm:t="kettle",sleeve:n=W.mail,beard:s=!0}={}){return{pants:3817046,boot:3024416,sleeve:n,cuff:W.leather,hand:W.leather,body:()=>[...oa(W.mail,{flare:i}),Ve(.26,.3,.06,i,[0,.18,.17],[0,0,0],.03),Ve(.26,.3,.06,i,[0,.18,-.17],[0,0,0],.03),et(Ke(new Ln(.06,5),W.gold),[0,.24,.205]),_e(.1,W.steelD,[-.22,.36,0],[1.2,.7,1.1]),_e(.1,W.steelD,[.22,.36,0],[1.2,.7,1.1])],head:()=>{const r=[...aa(W.skin)];return s&&r.push(_e(.13,8014378,[0,.08,.1],[1.1,.6,.8]),...cr(.205,.23)),t==="kettle"&&r.push(He(.24,.25,.14,W.steel,[0,.38,0],[0,0,0],20),_e(.24,W.steel,[0,.44,0],[1,.55,1]),He(.37,.37,.025,W.steelD,[0,.32,0],[0,0,0],24)),t==="hood"&&r.push(et(Ke(new hi(.255,24,16,0,Math.PI*2,0,Math.PI*.55),e),[0,.23,-.02]),He(.2,.22,.08,W.steelD,[0,.42,0]),pn(.24,.03,e,[0,.27,.03],[Math.PI/2-.15,0,0])),t==="great"&&r.push(He(.26,.26,.42,W.steel,[0,.22,0],[0,0,0],20),_e(.26,W.steel,[0,.43,0],[1,.4,1]),Ve(.36,.035,.04,W.black,[0,.24,.24]),Ve(.04,.16,.04,W.steelD,[0,.12,.26]),Yt(.05,.22,W.red,[0,.58,-.04],[Math.PI/2-.4,0,0])),r}}}function Rg(){const i=xl({});return i.extra=e=>{const t=zt([He(.022,.022,1.7,W.wood,[0,.3,0]),ft(.06,.22,W.steel,[0,1.25,0],[0,0,0],4),pn(.04,.02,W.red,[0,1.1,0],[Math.PI/2,0,0])]);t.position.set(0,-.36,.06),e.armR.add(t),e.weapon=t},is(i)}function Cg(){const i=xl({tabard:W.teal,tabardD:2059886,helm:"hood",beard:!1});return i.extra=e=>{const t=zt([Ve(.07,.07,.55,W.woodD,[0,0,.12]),et(Ke(new Oi(.28,.018,6,16,Math.PI*.8),W.steelD),[0,0,.42],[Math.PI/2,0,Math.PI*.1]),He(.004,.004,.5,W.white,[0,.02,.3],[0,0,Math.PI/2])]);t.position.set(0,-.36,.08),e.armR.add(t),e.weapon=t},is(i)}function Pg(){const i=xl({helm:"great",sleeve:W.steel,beard:!1}),e=i.body;i.body=()=>[...e(),_e(.22,W.steel,[0,.3,.02],[1,.9,.85])],i.extra=n=>{const s=zt([et(Ke(new ci(.28,.28,.06,24,1,!1),W.blue),[0,0,0],[Math.PI/2,0,0],[1,1.25,1]),et(Ke(new Oi(.28,.03,6,24),W.steelD),[0,0,.03],[0,0,0],[1,1.25,1]),Ve(.06,.34,.03,W.gold,[0,0,.05]),Ve(.24,.06,.03,W.gold,[0,.06,.05])]);s.position.set(-.05,-.38,.2),n.armL.add(s),n.shield=s;const r=zt([He(.025,.025,.14,W.leather,[0,0,0]),Ve(.22,.04,.05,W.gold,[0,.08,0]),Ve(.07,.7,.02,W.steel,[0,.45,0])]);r.position.set(0,-.38,.06),r.rotation.x=1.2,n.armR.add(r),n.weapon=r};const t=is(i);return t.userData.rig.scale.setScalar(1.15),t}function yh(){const i=new Pn,e=new Pn;i.add(e);const t={};t.body=zt([Yt(.17,.4,W.fur,[0,0,0],[Math.PI/2,0,0]),pn(.15,.03,W.red,[0,.03,.27],[0,0,0])]),t.body.position.set(0,.4,0),t.head=zt([_e(.16,W.fur,[0,.08,.08]),Yt(.08,.12,W.furD,[0,.03,.22],[Math.PI/2,0,0]),_e(.035,W.black,[0,.06,.33]),ft(.06,.14,W.furD,[-.1,.24,.02],[0,0,.3]),ft(.06,.14,W.furD,[.1,.24,.02],[0,0,-.3]),...cr(.18,.13,.065,.8)]),t.head.position.set(0,.12,.3),t.body.add(t.head),t.tail=zt([Yt(.035,.22,W.furD,[0,.1,0],[.6,0,0])]),t.tail.position.set(0,.06,-.35),t.body.add(t.tail);const n=()=>zt([Yt(.05,.22,W.furD,[0,-.15,0]),_e(.06,W.furD,[0,-.3,.02],[1,.7,1.2])]);return t.legL=n(),t.legL.position.set(-.1,.36,.22),t.legR=n(),t.legR.position.set(.1,.36,.22),t.legL2=n(),t.legL2.position.set(-.1,.36,-.22),t.legR2=n(),t.legR2.position.set(.1,.36,-.22),e.add(t.body,t.legL,t.legR,t.legL2,t.legR2),i.userData.parts=t,i.userData.rig=e,i}function Pc(i=0){const e=[14205080,13131850,5933760,10141802,14721088],t=[8014370,3811866,14725200,10504736],n=e[i%e.length],s=t[i*3%t.length];return is({pants:6969928,boot:W.boot,sleeve:n,body:()=>[...oa(n,{flare:i%2?15261904:n,belt:W.leather,buckle:W.leather})],head:()=>[...aa(),i%2?et(Ke(new hi(.25,20,14,0,Math.PI*2,0,Math.PI*.5),s),[0,.24,-.02]):_e(.24,s,[0,.3,-.04],[1,.6,1]),...i%2?[Yt(.06,.25,s,[0,.08,-.15],[.3,0,0])]:[]]})}function Lg(i){const e={warden:{cloth:4876842,mantle:8018482,hat:"fur",weapon:"spear",scale:1.55},taxman:{cloth:8010394,mantle:16762938,hat:"tall",weapon:"bag",scale:1.7,fat:!0},gisborne:{cloth:3817034,mantle:6964264,hat:"horse",weapon:"sword",scale:1.65},sheriff:{cloth:2763316,mantle:11016746,hat:"sheriff",weapon:"sword",scale:1.6},prince:{cloth:6957722,mantle:12853306,hat:"crown",weapon:"scepter",scale:1.5,ermine:!0}}[i],t=is({pants:2763312,boot:W.black,sleeve:e.cloth,cuff:e.mantle,hand:W.leather,body:()=>[...oa(e.cloth,{flare:e.mantle,wide:e.fat?1.35:1,buckle:W.gold}),ft(.36,.25,e.mantle,[0,.42,-.04],[0,0,0],20),...e.ermine?[pn(.27,.075,16052458,[0,.4,0],[Math.PI/2,0,0]),...[0,1,2,3,4,5,6,7].map(n=>_e(.022,W.black,[Math.sin(n*.8)*.3,.42,Math.cos(n*.8)*.3],[1,1.6,1])),pn(.2,.03,W.gold,[0,.15,0],[Math.PI/2,0,0])]:[]],head:()=>{const n=[...aa(W.skinD)];return n.push(_e(.03,W.red,[-.075,.27,.2]),_e(.03,W.red,[.075,.27,.2])),i==="prince"?n.push(Yt(.014,.12,6961690,[-.06,.12,.215],[0,0,1.2]),Yt(.014,.12,6961690,[.06,.12,.215],[0,0,-1.2]),ft(.05,.1,6961690,[0,0,.17],[Math.PI+.4,0,0])):i!=="taxman"&&n.push(_e(.14,i==="sheriff"?2759184:6974058,[0,.07,.11],[1.1,.7,.8])),e.hat==="fur"&&n.push(He(.25,.26,.18,6965802,[0,.42,0]),_e(.25,6965802,[0,.5,0],[1,.4,1]),ft(.05,.16,15261904,[-.18,.62,0],[0,0,.5]),ft(.05,.16,15261904,[.18,.62,0],[0,0,-.5])),e.hat==="tall"&&n.push(He(.2,.22,.34,4856410,[0,.52,0]),He(.3,.3,.03,4856410,[0,.36,0]),pn(.205,.03,W.gold,[0,.42,0],[Math.PI/2,0,0])),e.hat==="horse"&&n.push(et(Ke(new hi(.27,20,14,0,Math.PI*2,0,Math.PI*.55),6964264),[0,.22,-.03]),ft(.05,.14,4860440,[-.15,.5,-.04]),ft(.05,.14,4860440,[.15,.5,-.04]),Yt(.05,.3,3810324,[0,.4,-.22],[1.2,0,0])),e.hat==="crown"&&n.push(et(Ke(new ci(.27,.24,.2,20,1,!0),W.gold),[.03,.43,0],[0,0,-.18]),...[0,1,2,3,4,5].map(s=>ft(.05,.14,W.gold,[.03+Math.sin(s*1.047)*.25-.05,.56+Math.sin(s*1.047)*.04,Math.cos(s*1.047)*.25],[0,0,-.18],4)),_e(.04,W.red,[.03,.43,.26]),_e(.032,3836671,[-.2,.47,.14]),_e(.032,2803818,[.24,.4,.14]),_e(.24,8002090,[.02,.42,0],[1,.35,1])),e.hat==="sheriff"&&n.push(He(.18,.24,.16,1710624,[0,.48,0]),He(.4,.4,.03,1710624,[0,.4,0],[.15,0,0]),Yt(.025,.3,W.red,[.18,.6,-.05],[.3,0,-.7]),_e(.04,W.gold,[0,.48,.18])),n},extra:n=>{let s;e.weapon==="spear"?s=zt([He(.03,.03,1.8,W.wood,[0,.3,0]),ft(.08,.3,W.steel,[0,1.35,0],[0,0,0],4)]):e.weapon==="scepter"?s=zt([He(.025,.025,.9,W.gold,[0,.3,0]),_e(.09,W.red,[0,.78,0]),pn(.09,.02,W.gold,[0,.72,0],[Math.PI/2,0,0]),ft(.04,.12,W.gold,[0,.9,0],[0,0,0],4)]):e.weapon==="bag"?s=zt([_e(.2,13148256,[0,-.15,0],[1,1.1,1]),_e(.06,W.gold,[0,.05,0]),He(.06,.08,.06,10517056,[0,.02,0])]):(s=zt([He(.03,.03,.18,W.black,[0,0,0]),Ve(.3,.05,.06,i==="sheriff"?W.gold:W.red,[0,.1,0]),Ve(.09,.95,.025,14673648,[0,.6,0])]),s.rotation.x=1.2),s.position.set(0,-.38,.06),n.armR.add(s),n.weapon=s;const r=zt([Ve(.5,.75,.04,e.mantle,[0,-.37,0],[0,0,0],.02)]);r.position.set(0,.42,-.2),r.rotation.x=.12,n.body.add(r),n.cape=r}});return t.userData.rig.scale.setScalar(e.scale),t}function qa(i){if(i==="hamster")return Dg();if(i==="wolf"){const n=yh();return n.traverse(s=>{if(s.isMesh){const r=s.geometry.attributes.color;for(let a=0;a<r.count;a++){const o=r.getX(a),h=r.getY(a),l=r.getZ(a),d=(o+h+l)/3;o>h*1.1&&r.setXYZ(a,d*.95,d,d*1.08)}}}),n.userData.rig.scale.setScalar(1.15),n}const e={john:{cloth:9075258,hat:6973994,beard:5913114,scale:1.22},tuck:{cloth:8020552,hat:null,beard:null,scale:1.12,bald:!0,fat:!0},will:{cloth:13777466,hat:10100254,beard:null,scale:1},marian:{cloth:3836600,hat:null,beard:null,scale:1,hair:14184490,crown:!0},alan:{cloth:9063096,hat:5909114,beard:null,scale:1},much:{cloth:14733480,hat:12099696,beard:null,scale:.95}}[i],t=is({pants:5916210,boot:W.boot,sleeve:e.cloth,body:()=>[...oa(e.cloth,{flare:e.crown?2779800:e.cloth,wide:e.fat?1.3:1}),...i==="much"?[_e(.2,15788240,[0,.3,-.24])]:[]],head:()=>{const n=[...aa()];return e.beard&&n.push(_e(.15,e.beard,[0,.07,.1],[1.1,.75,.8]),...cr(.205,.23)),e.bald&&n.push(pn(.22,.05,9071178,[0,.22,-.02],[Math.PI/2+.3,0,0])),e.hair&&n.push(et(Ke(new hi(.26,20,14,0,Math.PI*2,0,Math.PI*.55),e.hair),[0,.23,-.02]),Yt(.11,.3,e.hair,[0,.05,-.14],[.2,0,0])),e.crown&&n.push(He(.12,.13,.07,W.gold,[0,.47,0]),ft(.025,.06,W.gold,[0,.53,.11]),ft(.025,.06,W.gold,[.1,.53,.04]),ft(.025,.06,W.gold,[-.1,.53,.04]),_e(.02,W.red,[0,.48,.13])),e.hat&&n.push(et(Ke(new hi(.255,20,14,0,Math.PI*2,0,Math.PI*.5),e.hat),[0,.24,-.02]),ft(.12,.22,e.hat,[0,.46,-.1],[-.9,0,0])),n},extra:n=>{if(i==="john"){const s=zt([He(.03,.03,1.8,W.woodD,[0,.25,0])]);s.position.set(0,-.38,.06),n.armR.add(s),n.weapon=s}if(i==="will"){const s=zt([He(.015,.015,.08,W.leather,[0,0,0]),ft(.03,.2,W.steel,[0,.14,0],[0,0,0],4)]);s.position.set(0,-.38,.06),s.rotation.x=1.4,n.armR.add(s)}if(i==="tuck"){const s=zt([He(.07,.06,.14,W.woodL,[0,0,0]),_e(.07,W.white,[0,.07,0],[1,.5,1])]);s.position.set(0,-.4,.08),n.armR.add(s)}if(i==="alan"){const s=zt([_e(.13,W.woodL,[0,0,0],[1,1.2,.5]),He(.02,.02,.35,W.woodD,[0,.28,0]),_e(.035,W.black,[0,0,.065])]);s.position.set(.05,-.35,.16),s.rotation.z=.8,n.armR.add(s)}if(i==="marian"){const s=zt([Ke(new ia(new na(new V(0,.38,0),new V(0,0,.24),new V(0,-.38,0)),16,.016,5),15786176)]);s.position.set(0,-.36,.05),n.armL.add(s)}}});return t.userData.rig.scale.setScalar(e.scale),t}function Dg(){const i=new Pn,e=new Pn;i.add(e);const t={};t.body=zt([_e(.26,14719568,[0,.24,0],[1,.95,1.15]),_e(.19,16445148,[0,.18,.12],[1,.9,.9]),et(Ke(new Ln(.16,3),6993978),[-.26,.36,-.05],[0,-1.2,.4]),et(Ke(new Ln(.16,3),6993978),[.26,.36,-.05],[0,1.2,-.4]),ft(.06,.25,6993978,[0,.18,-.36],[-1.9,0,0]),ft(.04,.08,9099354,[0,.3,-.18],[-.5,0,0]),ft(.04,.08,9099354,[0,.36,-.06],[-.3,0,0])]),t.head=zt([_e(.2,14719568,[0,.12,0]),_e(.11,16445148,[0,.06,.12],[1.2,.8,.8]),_e(.03,16747162,[0,.1,.2]),...cr(.15,.15,.08,1.05),_e(.06,15247482,[-.15,.26,0]),_e(.06,15247482,[.15,.26,0]),ft(.035,.12,16773312,[-.09,.32,-.03],[-.3,0,.3]),ft(.035,.12,16773312,[.09,.32,-.03],[-.3,0,-.3])]),t.head.position.set(0,.4,.12),t.body.add(t.head);const n=()=>zt([_e(.06,14190666,[0,-.03,.02],[1,.7,1.3])]);return t.legL=n(),t.legL.position.set(-.12,.05,.1),t.legR=n(),t.legR.position.set(.12,.05,.1),e.add(t.body,t.legL,t.legR),i.userData.parts=t,i.userData.rig=e,i.userData.small=!0,i}function Lc(){return Ct([He(.018,.018,.75,W.woodL,[0,0,0],[Math.PI/2,0,0],6),ft(.045,.13,W.steel,[0,0,.42],[Math.PI/2,0,0],4),et(Ke(new bn(.06,.14),W.red),[0,.03,-.3],[0,Math.PI/2,0]),et(Ke(new bn(.06,.14),W.white),[0,-.03,-.3],[0,Math.PI/2,0])])}function Ig(){return Ct([He(.02,.02,.45,W.woodD,[0,0,0],[Math.PI/2,0,0],6),ft(.04,.1,W.steelD,[0,0,.27],[Math.PI/2,0,0],4),et(Ke(new bn(.06,.1),W.teal),[0,.03,-.18],[0,Math.PI/2,0])])}function Ug(){return Ct([et(Ke(new ci(.12,.12,.035,18),W.gold),[0,0,0],[Math.PI/2,0,0]),et(Ke(new ci(.075,.075,.045,18),16771216),[0,0,0],[Math.PI/2,0,0])])}function Ng(){return Ct([_e(.1,W.red,[-.07,.05,0]),_e(.1,W.red,[.07,.05,0]),ft(.14,.2,W.red,[0,-.08,0],[Math.PI,0,0],16),_e(.03,16756912,[-.08,.1,.08])])}function jr(i,e,t){i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=Tg(i,1e-4);const n=si(t),s=i.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=`${s.getX(a).toFixed(3)},${s.getY(a).toFixed(3)},${s.getZ(a).toFixed(3)}`;let h=r.get(o);h==null&&(h=1+(n()-.5)*e,r.set(o,h)),s.setXYZ(a,s.getX(a)*h,s.getY(a)*h,s.getZ(a)*h)}return i.computeVertexNormals(),i}function Fg(i,e,t=null){const n=si(e),s=[],r=t==null?void 0:t.snow;if(i==="pine"){const a=(t==null?void 0:t.pine)||[3046994,4102754];s.push(He(.13,.2,1.2,W.bark,[0,.6,0]));for(let o=0;o<4;o++){const h=1+o*.62,l=1.05-o*.22;s.push(et(Ke(new ji(l,1,14),a[o%2],{grad:.3}),[0,h+.45,0])),r&&s.push(et(Ke(new ji(l*.6,.42,14),16777215),[0,h+.72,0]))}}else{const a=t?t.leaves[i==="autumn"?1:0]:[4892730,7130186,3836464],o=1.3+n()*.5;if(s.push(He(.12,.2,o,W.bark,[0,o/2,0],[0,0,(n()-.5)*.1])),s.push(He(.05,.09,.6,W.bark,[.22,o*.8,0],[0,0,-.8])),r&&i==="autumn"){for(let h=0;h<5;h++){const l=n()*6.28;s.push(He(.03,.06,.8,W.bark,[Math.cos(l)*.25,o+.25,Math.sin(l)*.25],[Math.sin(l)*.7,0,-Math.cos(l)*.7]))}s.push(_e(.25,16777215,[0,o+.05,0],[1.3,.4,1.3]))}else{const h=4+Math.floor(n()*3);for(let l=0;l<h;l++){const d=n()*6.28,m=l===0?0:.35+n()*.35,f=l===0?.85:.5+n()*.3,u=jr(new zi(f,3),.12,e+l);s.push(et(Ke(u,a[l%3],{gradColor:a[1]}),[Math.cos(d)*m,o+.55+n()*.35+(l===0?.15:0),Math.sin(d)*m],[0,0,0],[1,.88,1]))}r&&s.push(_e(.6,16777215,[0,o+1.05,0],[1.2,.35,1.2]))}}return Ct(s)}function zr(i,e=!0,t=null){const n=si(i),s=[],r=t?t.leaves[0]:[4892730,7130186,3836464],a=t!=null&&t.snow?16777215:r[1],o=t!=null&&t.snow?3832408:(t==null?void 0:t.id)==="autumn"?10127920:r[0];for(let h=0;h<5;h++){const l=n()*6.28,d=h?.35:0;s.push(et(Ke(jr(new zi(h?.38:.5,2),.15,i+h),o,{gradColor:a}),[Math.cos(l)*d,.35+n()*.1,Math.sin(l)*d]))}if(e&&!(t!=null&&t.snow))for(let h=0;h<7;h++){const l=n()*6.28;s.push(_e(.05,W.red,[Math.cos(l)*.55,.35+n()*.35,Math.sin(l)*.55],[1,1,1],8))}return Ct(s)}function zg(i,e=!1,t=!1){const n=e?.75:.45,s=et(jr(new zi(n,2),.3,i),[0,n*.45,0],[0,0,0],[1.15,.75,1]),r=[Ke(s,W.stone1,{gradColor:t?16777215:W.stone3})];return t||r.push(et(Ke(jr(new zi(n*.5,1),.2,i+3),5941311),[n*.2,n*.9,0],[0,0,0],[1.3,.35,1.1])),Ct(r)}function Og(){return Ct([He(.26,.26,2.4,W.bark,[0,.26,0],[0,0,Math.PI/2],14),et(Ke(new Ln(.24,14),W.woodL),[1.205,.26,0],[0,Math.PI/2,0]),et(Ke(new Ln(.24,14),W.woodL),[-1.205,.26,0],[0,-Math.PI/2,0]),_e(.12,5941311,[-.4,.5,0],[1.6,.5,1]),He(.02,.03,.12,W.white,[.4,.55,.05]),_e(.07,W.red,[.4,.62,.05],[1,.6,1])])}function Bg(i,e){const t=si(e),n=[];if(i==="flowers")for(let s=0;s<5;s++){const r=(t()-.5)*.7,a=(t()-.5)*.7;n.push(He(.012,.012,.2,3836464,[r,.1,a],[0,0,0],4),_e(.05,[W.flowerY,W.flowerR,W.flowerW,W.flowerB][Math.floor(t()*4)],[r,.21,a],[1,.6,1],8))}else if(i==="tuft")for(let s=0;s<6;s++){const r=t()*6.28;n.push(ft(.035,.28+t()*.15,t()<.5?4892730:7130186,[Math.cos(r)*.1,.14,Math.sin(r)*.1],[Math.sin(r)*.3,0,-Math.cos(r)*.3],4))}else if(i==="mushroom")n.push(He(.04,.05,.14,W.white,[0,.07,0],[0,0,0],8),et(Ke(new hi(.11,12,8,0,Math.PI*2,0,Math.PI/2),W.red),[0,.13,0]),_e(.02,W.white,[.05,.2,.04]));else if(i==="pebbles")for(let s=0;s<4;s++)n.push(_e(.06+t()*.04,t()<.5?W.stone2:W.stone3,[(t()-.5)*.6,.02,(t()-.5)*.6],[1,.5,1],8));else if(i==="wheat")for(let s=0;s<8;s++){const r=(t()-.5)*.5,a=(t()-.5)*.5;n.push(He(.01,.01,.4,13152330,[r,.2,a],[0,0,0],4),Yt(.025,.06,15255642,[r,.42,a]))}else if(i==="leafpile")for(let s=0;s<10;s++)n.push(_e(.07,[14715434,15905850,13127722][s%3],[(t()-.5)*.7,.02,(t()-.5)*.7],[1,.25,.7],8));else if(i==="snowpile")n.push(_e(.35,16777215,[0,0,0],[1.3,.4,1]));else if(i==="icicle")for(let s=0;s<4;s++)n.push(ft(.05,.25+t()*.2,13627135,[(t()-.5)*.4,.15,(t()-.5)*.4],[0,0,0],6));return Ct(n.length?n:[_e(.01,0,[0,-1,0])])}function Qt(i){if(i==="crate")return Ct([Ve(.75,.75,.75,W.wood,[0,.375,0],[0,0,0],.06),Ve(.8,.1,.8,W.woodD,[0,.7,0]),Ve(.8,.1,.8,W.woodD,[0,.05,0]),Ve(.1,.9,.06,W.woodD,[0,.38,.39],[0,0,.75])]);if(i==="barrel"){const e=[];for(let t=0;t<=10;t++){const n=t/10;e.push(new Fe(.3+Math.sin(n*Math.PI)*.07,n*.9))}return Ct([Ke(new dl(e,16),W.wood),pn(.35,.025,W.steelD,[0,.2,0],[Math.PI/2,0,0]),pn(.35,.025,W.steelD,[0,.7,0],[Math.PI/2,0,0]),et(Ke(new Ln(.3,16),W.woodD),[0,.9,0],[-Math.PI/2,0,0])])}if(i==="tent"){const e=new ji(1.4,1.9,4,1);return Ct([et(Ke(e,W.canvas,{gradColor:W.canvasR}),[0,.95,0],[0,Math.PI/4,0],[1,1,.8]),et(Ke(new Ln(.35,3),3811866),[0,.35,.58],[0,0,Math.PI/2-Math.PI/2],[1,1.2,1]),He(.03,.03,.5,W.woodD,[0,2,0]),et(Ke(new bn(.35,.22),W.blue),[.18,2.1,0])])}if(i==="wagon"){const e=(t,n)=>pn(.38,.06,W.woodD,[t,.4,n],[0,Math.PI/2,0]);return Ct([Ve(1.4,.15,2.6,W.wood,[0,.55,0]),Ve(.1,.4,2.6,W.woodD,[-.7,.8,0]),Ve(.1,.4,2.6,W.woodD,[.7,.8,0]),e(-.78,-.85),e(.78,-.85),e(-.78,.85),e(.78,.85),Ve(.8,.5,.7,W.woodL,[0,.95,-.6]),Ve(.82,.08,.72,W.gold,[0,1.22,-.6]),_e(.3,14731408,[.1,.9,.5]),He(.05,.05,1.2,W.woodD,[0,.5,1.8],[Math.PI/2,0,0])])}if(i==="campfire"){const e=[];for(let t=0;t<9;t++){const n=t/9*Math.PI*2;e.push(_e(.13,t%2?W.stone1:W.stone2,[Math.cos(n)*.5,.06,Math.sin(n)*.5],[1,.7,1],10))}return e.push(He(.07,.07,.8,W.bark,[0,.12,0],[0,.6,Math.PI/2]),He(.07,.07,.8,W.bark,[0,.15,0],[0,-.6,Math.PI/2])),Ct(e)}if(i==="flame")return Ct([ft(.25,.6,16742944,[0,.35,0],[0,0,0],10),ft(.15,.45,16764992,[0,.33,.02],[0,0,0],10)]);if(i==="chest")return Ct([Ve(.9,.5,.6,W.woodD,[0,.25,0]),et(Ke(new ci(.3,.3,.9,16,1,!1,0,Math.PI),W.wood),[0,.5,0],[0,0,Math.PI/2]),Ve(.08,.85,.64,W.gold,[-.35,.42,0]),Ve(.08,.85,.64,W.gold,[.35,.42,0]),Ve(.14,.16,.06,W.gold,[0,.45,.31])]);if(i==="fence")return Ct([He(.06,.06,.9,W.woodD,[-.9,.45,0]),He(.06,.06,.9,W.woodD,[.9,.45,0]),Ve(1.9,.1,.06,W.wood,[0,.35,0]),Ve(1.9,.1,.06,W.wood,[0,.7,0])]);if(i==="stump")return Ct([He(.3,.36,.4,W.bark,[0,.2,0]),et(Ke(new Ln(.3,16),W.woodL),[0,.401,0],[-Math.PI/2,0,0])]);if(i==="torch")return Ct([He(.04,.05,1.3,W.woodD,[0,.65,0]),He(.09,.06,.12,W.steelD,[0,1.32,0])]);if(i==="pillory")return Ct([Ve(.14,1.5,.14,W.woodD,[-.7,.75,0]),Ve(.14,1.5,.14,W.woodD,[.7,.75,0]),Ve(1.7,.25,.18,W.wood,[0,1.3,0])]);if(i==="banner")return Ct([He(.04,.05,2.8,W.woodD,[0,1.4,0]),Ve(.7,1,.04,W.blue,[.38,2.15,0]),_e(.12,W.gold,[.38,2.2,.04],[1,1,.3])]);if(i==="wall"){const e=[];for(let t=0;t<4;t++)for(let n=0;n<3;n++)e.push(Ve(.66,.6,.7,(n+t)%3?W.stone1:W.stone2,[n*.68-.68+t%2*.2,.3+t*.62,0],[0,0,0],.08));for(let t=0;t<3;t++)t%2===0&&e.push(Ve(.5,.4,.7,W.stone3,[t*.68-.68,2.7,0],[0,0,0],.08));return Ct(e)}return Ct(i==="tower"?[He(1,1.1,4.4,W.stone1,[0,2.2,0],[0,0,0],18),He(1.2,1.2,.35,W.stone3,[0,4.5,0],[0,0,0],18),ft(1.25,1.6,3824296,[0,5.5,0],[0,0,0],18),He(.03,.03,.8,W.woodD,[0,6.6,0]),et(Ke(new bn(.5,.3),W.red),[.25,6.85,0])]:[_e(.1,16711935,[0,0,0])])}function kg(){return Ct([Ve(.5,2.3,.6,W.stone1,[-1.05,1.15,0],[0,0,0],.08),Ve(.5,2.3,.6,W.stone1,[1.05,1.15,0],[0,0,0],.08),et(Ke(new Oi(1.05,.25,8,20,Math.PI),W.stone3),[0,2.25,0]),Ve(.36,.36,.65,W.gold,[0,3.35,0],[0,0,Math.PI/4],.05)])}function Gg(){const i=[];for(let e=-3;e<=3;e++)i.push(He(.04,.04,2.6,W.steelD,[e*.28,1.3,0],[0,0,0],6));return i.push(Ve(2,.08,.08,W.steelD,[0,.8,0]),Ve(2,.08,.08,W.steelD,[0,1.9,0])),Ct(i)}function Hg(i,e){const t=[],n={herb:5941311,smith:6975098,tavern:13127738,market:3832528,chapel:9067208,hall:14196800}[i]||13127738;if(e<=0)return t.push(Ve(1.6,.5,.25,W.stone2,[0,.25,-.7],[0,0,0],.06),Ve(.25,.8,1.2,W.stone1,[-.8,.4,-.1],[0,0,.1],.06),Ve(.7,.3,.25,W.stone2,[.6,.15,-.7],[0,0,0],.06)),t.push(He(.05,.05,1.2,W.woodD,[.6,.6,.4],[0,0,.4]),et(Ke(new bn(1.2,.9),W.canvas),[.2,.7,.2],[-.6,.2,.2])),Ct(t);const s=1.5+e*.35,r=1.3+e*.25,a=1+e*.3;if(t.push(Ve(s+.2,.25,r+.2,W.stone2,[0,.12,0],[0,0,0],.08)),t.push(Ve(s,a,r,e>=2?15918276:W.woodL,[0,.25+a/2,0],[0,0,0],.06)),e>=2)for(const h of[-s/2+.06,s/2-.06])t.push(Ve(.12,a,r+.04,W.woodD,[h,.25+a/2,0]));t.push(Ve(.42,.7,.08,W.woodD,[0,.6,r/2+.02],[0,0,0],.04),_e(.035,W.gold,[.12,.6,r/2+.07])),t.push(Ve(.34,.3,.06,16765802,[-s/2+.38,.25+a*.62,r/2+.01]),Ve(.34,.3,.06,16765802,[s/2-.38,.25+a*.62,r/2+.01]));const o=new ci(0,(r/2+.3)*1.18,s+.45,4,1);if(t.push(et(Ke(o,n,{gradColor:new qe(n).multiplyScalar(1.3).getHex()}),[0,.25+a+.42,0],[0,0,Math.PI/2],[1,1,1])),e>=2&&t.push(Ve(.28,.7,.28,W.stone1,[s/3,.25+a+.65,-r/5])),i==="smith"&&t.push(Ve(.5,.35,.3,W.darkSteel,[s/2+.45,.35,.3]),Ve(.7,.12,.25,W.darkSteel,[s/2+.45,.58,.3])),i==="tavern"&&t.push(He(.02,.02,.5,W.woodD,[-s/2-.25,.25+a*.8,r/2],[0,0,Math.PI/2]),Ve(.35,.28,.04,W.woodL,[-s/2-.42,.25+a*.65,r/2]),He(.3,.3,.5,W.wood,[s/2+.35,.3,.4],[Math.PI/2,0,0])),i==="herb")for(let h=0;h<6;h++)t.push(_e(.14,h%2?5941311:9099354,[-s/2-.25+h%3*.25,.14,r/2+.25+Math.floor(h/3)*.25],[1,.8,1],10));return i==="market"&&t.push(et(Ke(new ji(.9,.5,4),15786176,{gradColor:W.red}),[s/2+.75,1.3,.4],[0,Math.PI/4,0]),He(.04,.04,1.1,W.woodD,[s/2+.75,.55,.4]),Ve(.9,.3,.6,W.wood,[s/2+.75,.4,.4]),_e(.12,W.red,[s/2+.6,.6,.4]),_e(.12,W.gold,[s/2+.85,.6,.45])),i==="chapel"&&t.push(Ve(.6,1.2+e*.3,.6,15918276,[0,.25+a+.4+e*.15,-r/2+.3]),ft(.48,.8,n,[0,.25+a+1.45+e*.3,-r/2+.3],[0,Math.PI/4,0],4),_e(.1,W.gold,[0,.25+a+.9+e*.2,-r/2+.62])),i==="hall"&&t.push(He(.03,.03,1.2,W.woodD,[0,.25+a+1.2,0]),et(Ke(new bn(.6,.38),W.robin),[.3,.25+a+1.6,0])),e>=3&&t.push(Ve(.6,.06,.4,W.gold,[0,.25+a+.02,r/2+.05])),Ct(t)}const $n=22,An=28,Dc={fight:{icon:"⚔️",name:"Kampf",color:"#e8e0d0"},elite:{icon:"💀",name:"Elite",color:"#ff7a5a"},treasure:{icon:"🗝️",name:"Schatz",color:"#ffd04a"},camp:{icon:"🔥",name:"Rast",color:"#ffae5a"},merchant:{icon:"🪙",name:"Händler",color:"#7fe0a0"},rescue:{icon:"⛓️",name:"Befreiung",color:"#9fd0ff"},boss:{icon:"👑",name:"Gisborne",color:"#ff4a4a"}};function Vg(i){return i>=7?"castle":i>=4?"road":"forest"}const Ic={};function Vo(i,e){return Ic[i]||(Ic[i]=e())}function Ya(i,e){return Math.sin(i*.37+e*.13)*.5+Math.sin(i*.11-e*.29+1.3)*.5}function Wg(i,e,t,n){const s=n.floor,r=n.path,a=$n+36,o=An+44,h=new bn(a,o,92,112);h.rotateX(-Math.PI/2);const l=h.attributes.position,d=new Float32Array(l.count*3),m=new qe,f=new qe,u=(y,_)=>{let x=9;for(const w of t){const I=w.x1-w.x0,E=w.z1-w.z0,C=I*I+E*E||1;let R=((y-w.x0)*I+(_-w.z0)*E)/C;R=Math.max(0,Math.min(1,R)),x=Math.min(x,Math.hypot(y-(w.x0+R*I),_-(w.z0+R*E))-w.w-Ya(y*2,_*2)*.25)}return x};for(let y=0;y<l.count;y++){const _=l.getX(y),x=l.getZ(y),w=Ya(_,x)*.6+Ya(_*2.7+3,x*2.3)*.4,I=Math.abs(_)<$n/2-.6&&Math.abs(x)<An/2-.6;if(i==="castle"&&I){const C=Math.floor(_/1.2+100),R=Math.floor(x/1.2+100);m.set((C+R)%2?11843778:10659506),m.multiplyScalar(.94+(C*7+R*13)%5*.02),n.snow&&w>.2&&m.lerp(f.set(16777215),.6)}else m.set(s[1]).lerp(f.set(s[0]),.5+w*.5),w>.55&&m.lerp(f.set(s[2]),(w-.55)*2),w<-.45&&m.lerp(f.set(s[3]),(-.45-w)*2);const E=u(_,x);E<.5&&m.lerp(f.set(r[1]).lerp(new qe(r[2]),.5+w*.5),Math.min(1,(.5-E)*1.6)),I||l.setY(y,Math.max(0,(Math.abs(_)-$n/2)*.04+(Math.abs(x)-An/2)*.03)*(.5+w*.5)),d[y*3]=m.r,d[y*3+1]=m.g,d[y*3+2]=m.b}h.setAttribute("color",new Mn(d,3)),h.deleteAttribute("uv"),h.computeVertexNormals();const v=new Mt(h,$r({vertexColors:!0,color:12897460}));return v.receiveShadow=!0,v}class Xg{constructor(){this.items=new Map}add(e,t,n,s,r,a=0,o=1,h=!0){this.items.has(e)||this.items.set(e,{geo:Vo(e,t),list:[],shadow:h}),this.items.get(e).list.push([n,s,r,a,o])}build(e){const t=new Pt,n=new Ei,s=new zn,r=new V,a=new V;for(const[o,h]of this.items){const l=new Ui(h.geo,an,h.list.length);h.list.forEach(([d,m,f,u,v],y)=>{s.set(0,u,0),n.setFromEuler(s),r.set(d,m,f),a.set(v,v,v),t.compose(r,n,a),l.setMatrixAt(y,t)}),l.castShadow=h.shadow,l.receiveShadow=!0,l.name=o,e.add(l),/^(decor|flowers|tuft|pebbles|wheat|leafpile|snowpile|icicle|mushroom)/.test(o)||Xi(l)}}}function Uc(i,e,t,n,s={}){const r=si(t),a=n.id,o=Vg(e),h=new Pn,l=[],d=[],m=[],f=[],u=new Xg,v=$n,y=An,_={x:0,z:y/2-2},x=i==="boss"?0:e>=9?1:2+(r()<.35?1:0),w=[];for(let T=0;T<x;T++)w.push({x:(T-(x-1)/2)*7,z:-y/2+.6});const I=w.map(T=>({x0:_.x,z0:y/2+3,x1:T.x,z1:T.z-2,w:o==="road"?1.6:.9}));o==="road"&&I.push({x0:-v/2-3,z0:(r()-.5)*6,x1:v/2+3,z1:(r()-.5)*6,w:1.8}),i==="boss"&&I.push({x0:0,z0:y/2+3,x1:0,z1:-y/2,w:2.5}),h.add(Wg(o,r,I,n));const E=[{x:_.x,z:_.z,r:2.6},...w.map(T=>({x:T.x,z:T.z+1.2,r:2.4}))],C=(T,D,B)=>Math.abs(T)<v/2-B&&Math.abs(D)<y/2-B&&E.every(G=>Math.hypot(G.x-T,G.z-D)>G.r+B),R=(T,D,B)=>E.push({x:T,z:D,r:B}),N=(T,D=-y/2+2,B=y/2-2,G=60)=>{for(let L=0;L<G;L++){const $=(r()-.5)*(v-2*T-1),O=D+r()*(B-D);if(C($,O,T))return{x:$,z:O}}return null},b=o==="forest"?["oak","autumn","pine"]:o==="road"?["autumn","oak","pine"]:["pine","oak"],P=T=>`tree_${T}_${Math.floor(r()*2)}_${a}`,k=T=>()=>{const[,D,B]=T.split("_");return Fg(D,D.length*31+ +B*97|0,n)};if(o==="castle"){for(let T=-v/2-1;T<v/2+1;T+=2)w.some(B=>Math.abs(B.x-T-1)<1.6)||u.add("wall",()=>Qt("wall"),T,0,-y/2-.2,0,1);for(let T=-y/2;T<y/2;T+=2)u.add("wall",()=>Qt("wall"),-v/2-.4,0,T,-Math.PI/2,1),u.add("wall",()=>Qt("wall"),v/2+.4,0,T+2,Math.PI/2,1);for(const[T,D]of[[-v/2,-y/2],[v/2,-y/2],[-v/2,y/2-2],[v/2,y/2-2]])u.add("tower",()=>Qt("tower"),T,0,D,0,1);for(let T=0;T<14;T++){const D=`sbush_${T%3}_${a}`;u.add(D,()=>zr(T%3*13+5,!1,n),(r()-.5)*(v+8),0,y/2+1+r()*3,r()*6,1.2)}}else{const T=[];for(let D=-v/2-1;D<=v/2+1;D+=1.6)T.push([D,-y/2-.8-r()*1.5]),T.push([D,y/2+.8+r()*1.5]),T.push([D+.8,-y/2-3-r()*2]);for(let D=-y/2;D<=y/2;D+=1.6)T.push([-v/2-.8-r()*1.5,D]),T.push([v/2+.8+r()*1.5,D]),T.push([-v/2-3.2-r()*2,D+.8]),T.push([v/2+3.2+r()*2,D+.8]);for(let D=-v/2-10;D<=v/2+10;D+=2.3)for(let B=-y/2-9;B<=y/2+13;B+=2.3)Math.abs(D)<v/2+3.2&&B>-y/2-3.5&&B<y/2+3.2||T.push([D+(r()-.5)*1.4,B+(r()-.5)*1.4]);for(const[D,B]of T){if(w.some(L=>Math.abs(L.x-D)<2.2&&B<0)||Math.abs(D)<2.2&&B>0||o==="road"&&I[I.length-1]&&Math.abs(B-(I[I.length-1].z0+I[I.length-1].z1)/2)<1.8&&Math.abs(D)>v/2)continue;if(B>y/2-1){const L=`sbush_${Math.floor(r()*3)}_${a}`;u.add(L,()=>zr(+L.split("_")[1]*13+5,!1,n),D,0,B,r()*6,1.1+r()*.5);continue}const G=P(b[Math.floor(r()*b.length)]);u.add(G,k(G),D,0,B,r()*6,.9+r()*.4)}}l.push({kind:"box",x0:-v/2-5,z0:-y/2-5,x1:-v/2,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:v/2,z0:-y/2-5,x1:v/2+5,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:-v/2-5,z0:y/2,x1:v/2+5,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:-v/2-5,z0:-y/2-5,x1:v/2+5,z1:-y/2,arrows:!0,gateWall:!0});for(const T of w){const D=new Mt(Vo("gate",()=>kg()),an);D.castShadow=!0,D.receiveShadow=!0,Xi(D),D.position.set(T.x,0,T.z-.4),h.add(D);const B=new Mt(Vo("bars",()=>Gg()),an);B.position.set(T.x,0,T.z-.4),h.add(B),T.bars=B,T.mesh=D}const X=i==="boss"?6:9+Math.floor(r()*5);for(let T=0;T<X;T++){const D=r();if(o==="castle"&&D<.35){const B=N(.8);if(!B)continue;R(B.x,B.z,1.2);const G=r()<.5?"crate":"barrel";u.add(G,()=>Qt(G),B.x,0,B.z,r()*6,1),l.push({kind:"circle",x:B.x,z:B.z,r:.5,arrows:!0})}else if(D<.4){const B=N(.9);if(!B)continue;R(B.x,B.z,1.4);const G=P(b[Math.floor(r()*b.length)]);u.add(G,k(G),B.x,0,B.z,r()*6,.85+r()*.3),l.push({kind:"circle",x:B.x,z:B.z,r:.45,arrows:!0})}else if(D<.62){const B=r()<.4,G=N(B?1.1:.7);if(!G)continue;R(G.x,G.z,B?1.6:1.1);const L=Math.floor(r()*2),$=`rock_${B?1:0}_${L}_${a}`;u.add($,()=>zg(B?11+L:7+L*5,B,!!n.snow),G.x,0,G.z,r()*6,1),l.push({kind:"circle",x:G.x,z:G.z,r:B?.85:.5,arrows:!0})}else if(D<.74){const B=N(1.4);if(!B)continue;R(B.x,B.z,1.6);const G=r()<.5?0:Math.PI/2;u.add("log",()=>Og(),B.x,0,B.z,G,1);const L=G?.35:1.25,$=G?1.25:.35;l.push({kind:"box",x0:B.x-L,z0:B.z-$,x1:B.x+L,z1:B.z+$,arrows:!1,low:!0})}else{const B=N(1);if(!B)continue;R(B.x,B.z,1.3),u.add(`bush_${T%2}_${a}`,()=>zr(T%2?21:37,!0,n),B.x,0,B.z,r()*6,1),d.push({x:B.x,z:B.z,r:1})}}for(let T=0;T<3&&i!=="boss";T++){const D=N(1,-2,y/2-4);D&&(R(D.x,D.z,1.3),u.add(`bush_${T%2}_${a}`,()=>zr(T%2?21:37,!0,n),D.x,0,D.z,r()*6,1),d.push({x:D.x,z:D.z,r:1}))}if(o==="road"){for(let D=0;D<2;D++){const B=N(1.6,-y/2+4,4);B&&(R(B.x,B.z,2.2),u.add("tent",()=>Qt("tent"),B.x,0,B.z,(r()-.5)*.6,1),l.push({kind:"box",x0:B.x-1.3,z0:B.z-1,x1:B.x+1.3,z1:B.z+1,arrows:!0}))}const T=N(1.8,-y/2+4,2);T&&(R(T.x,T.z,2.2),u.add("wagon",()=>Qt("wagon"),T.x,0,T.z,Math.PI/2,1),l.push({kind:"box",x0:T.x-1.5,z0:T.z-.85,x1:T.x+1.5,z1:T.z+.85,arrows:!0}))}const F=o==="castle"?n.snow?["snowpile","pebbles"]:["pebbles","tuft"]:n.decor;for(let T=0;T<34;T++){const D=F[Math.floor(r()*F.length)],B=`decor_${D}_${T%3}`;D==="tuft"&&n.snow||u.add(B,()=>Bg(D,T%3+5),(r()-.5)*v,0,(r()-.5)*y,r()*6,1,!1)}if(o==="castle")for(let T=0;T<4;T++){const D=(T%2?1:-1)*(v/2-1.2),B=(T<2?-1:1)*y/4;u.add("banner",()=>Qt("banner"),D,0,B,0,1)}const H=[];if(i==="camp"){R(0,0,3),u.add("campfire",()=>Qt("campfire"),0,0,0,0,1),f.push({kind:"campfire",x:0,z:0});for(const[T,D]of[[-1.6,.8],[1.5,-.9]])u.add("stump",()=>Qt("stump"),T,0,D,0,1)}else if(i==="treasure")R(0,-2,2.5),f.push({kind:"chest",x:0,z:-2});else if(i==="merchant"){R(0,-3,4),u.add("tent",()=>Qt("tent"),0,0,-6,0,1),l.push({kind:"box",x0:-1.3,z0:-7,x1:1.3,z1:-5,arrows:!0});for(let T=0;T<3;T++)f.push({kind:"pedestal",x:(T-1)*2.6,z:-2.5,slot:T})}else if(i==="rescue"){const T={x:(r()-.5)*6,z:-y/2+6};R(T.x,T.z,2.5),u.add("pillory",()=>Qt("pillory"),T.x,0,T.z,0,1),f.push({kind:"prisoner",x:T.x,z:T.z+.5,companion:s.prisoner||null})}if(["fight","elite","rescue","treasure"].includes(i)){const T=e+n.diff*2.5;let D=(i==="treasure"?1.5:3)+T*1.1+(i==="elite"?4+T*.4:0);const G=[{k:"guard",c:1,min:1},{k:"crossbow",c:1.3,min:1},{k:"hound",c:.8,min:2},{k:"knight",c:2.6,min:4}].filter(O=>T>=O.min&&n.roster.includes(O.k)),L=o==="castle"?0:1+(r()<.4?1:0);for(let O=0;O<L;O++){const te=N(2,-y/2+3,-1);if(!te)continue;R(te.x,te.z,2.6),u.add("campfire",()=>Qt("campfire"),te.x,0,te.z,0,1),H.push(te);const me=2+Math.floor(r()*2);for(let Pe=0;Pe<me&&D>0;Pe++){const at=Pe/me*Math.PI*2+r(),st=G[Math.floor(r()*Math.min(G.length,2))];m.push({kind:st.k,x:te.x+Math.cos(at)*1.4,z:te.z+Math.sin(at)*1.4,mode:r()<.45?"sleep":"idle",face:Math.atan2(-Math.cos(at),-Math.sin(at))}),D-=st.c}}i==="elite"&&(m.push({kind:"knight",x:0,z:-y/2+5,mode:"idle",face:0,elite:!0}),D-=3);let $=0;for(;D>0&&$++<30;){const O=G[Math.floor(r()*G.length)],te=N(.6,-y/2+2.5,3);if(!te)break;const me=r()<.45,Pe={kind:O.k,x:te.x,z:te.z,mode:me?"patrol":"idle",face:(r()-.5)*2.4};if(me){const at=N(.6,-y/2+2.5,4);Pe.path=[{x:te.x,z:te.z},at||{x:-te.x,z:te.z}]}O.k==="hound"&&(Pe.mode="patrol",Pe.path=Pe.path||[{x:te.x,z:te.z},{x:te.x+3,z:te.z}]),m.push(Pe),D-=O.c}}return i==="boss"&&m.push({kind:"boss",boss:s.boss||n.boss,x:0,z:-y/2+6,mode:"boss",face:0}),u.build(h),{type:i,depth:e,biome:o,group:h,colliders:l,bushes:d,spawns:m,special:f,gates:w,entry:_,camps:H}}const Wn=[{id:"spring",name:"Sherwood im Frühling",short:"Frühling",icon:"🌸",diff:0,boss:"warden",roster:["guard","crossbow","hound"],weather:"petals",sky:12576511,fog:14217471,sun:16774368,hemiSky:15267583,hemiGround:6986314,floor:[8376146,7126086,9624674,5941311],path:[12753512,11568212,13675128],leaves:[[5814344,8049242,4168250],[16169168,16767208,15241400]],pine:[3834967,4889188],decor:["flowers","flowers","tuft","tuft","mushroom"]},{id:"summer",name:"Königsstrasse im Sommer",short:"Sommer",icon:"☀️",diff:1,boss:"taxman",roster:["guard","crossbow","hound","knight"],weather:"pollen",sky:10475775,fog:15267032,sun:16773320,hemiSky:15792383,hemiGround:8034874,floor:[9095242,10277974,8042558,12109914],path:[13938810,12753512,14729354],leaves:[[4168250,5419075,3112755],[4890688,6470732,3050038]],pine:[3042890,3834967],decor:["tuft","wheat","wheat","flowers"]},{id:"autumn",name:"Herbstwald von Gisborne",short:"Herbst",icon:"🍂",diff:2,boss:"gisborne",roster:["guard","crossbow","hound","knight"],weather:"leaves",sky:15911056,fog:15782048,sun:16767136,hemiSky:16769208,hemiGround:8018474,floor:[10135626,9083454,12099658,13141578],path:[11568212,10253126,12751968],leaves:[[14715434,15905850,13127722],[14180394,15765552,11024930]],pine:[3042890,3832400],decor:["leafpile","leafpile","mushroom","tuft"]},{id:"winter",name:"Nottingham im Winter",short:"Winter",icon:"❄️",diff:3,boss:"sheriff",roster:["guard","crossbow","hound","knight"],weather:"snow",sky:13162732,fog:14674164,sun:15397631,hemiSky:15791871,hemiGround:9083048,floor:[15922938,15002868,16777215,14213870],path:[12109012,11056324,13161696],leaves:[[16054524,14543090,16777215],[15266040,16777215,13622506]],pine:[3038794,3829336],decor:["snowpile","pebbles","icicle"],snow:!0}],Rt={common:0,rare:1,epic:2,legendary:3},$g=[{name:"Gewöhnlich",color:"#cfd8dc"},{name:"Selten",color:"#4fc3ff"},{name:"Episch",color:"#c58bff"},{name:"Legendär",color:"#ffb52e"}],Ki=[{id:"training",name:"Übungsbogen",r:Rt.common,cost:0,wood:11039807,trail:16769184,desc:"Solide und ehrlich.",mod:()=>{}},{id:"short",name:"Kurzbogen",r:Rt.common,cost:40,wood:13144152,trail:16773312,desc:"Schneller schiessen, etwas weniger Schaden.",mod:i=>{i.fireInterval*=.78,i.dmg*=.85}},{id:"long",name:"Langbogen",r:Rt.common,cost:50,wood:8804654,trail:16769184,desc:"+40% Schaden und Reichweite, langsamer.",mod:i=>{i.dmg*=1.4,i.fireInterval*=1.25,i.range*=1.3}},{id:"yew",name:"Eibenbogen",r:Rt.common,cost:50,wood:8010274,trail:16765088,desc:"+10% kritische Treffer.",mod:i=>{i.crit+=.1}},{id:"hunter",name:"Jagdbogen",r:Rt.common,cost:60,wood:7030320,trail:16773328,desc:"Pfeile durchbohren 1 Gegner.",mod:i=>{i.pierce+=1}},{id:"willow",name:"Weidenbogen",r:Rt.common,cost:60,wood:12099680,trail:14745552,desc:"Schneller laufen und rollen.",mod:i=>{i.moveSpeed*=1.1,i.rollCd*=.85}},{id:"gold",name:"Goldbogen",r:Rt.common,cost:70,wood:15909952,trail:16769120,desc:"+60% Gold.",mod:i=>{i.goldMul+=.6}},{id:"twin",name:"Zwillingsbogen",r:Rt.rare,cost:110,wood:10119738,trail:16771232,desc:"2 Pfeile pro Schuss, je 80% Schaden.",mod:i=>{i.multishot+=1,i.dmg*=.8}},{id:"fan",name:"Fächerbogen",r:Rt.rare,cost:120,wood:11041354,trail:16774344,desc:"3 Pfeile im breiten Fächer, je 70% Schaden.",mod:i=>{i.multishot+=2,i.spread*=1.5,i.dmg*=.7}},{id:"flame",name:"Flammenbogen",r:Rt.rare,cost:120,wood:12073506,trail:16747066,desc:"Treffer entzünden.",mod:i=>{i.fire+=1}},{id:"frost",name:"Frostbogen",r:Rt.rare,cost:120,wood:9095408,trail:11069695,desc:"Treffer verlangsamen.",mod:i=>{i.frost+=1}},{id:"venom",name:"Giftbogen",r:Rt.rare,cost:120,wood:5933626,trail:10157930,desc:"Treffer vergiften.",mod:i=>{i.poison+=1}},{id:"storm",name:"Sturmbogen",r:Rt.rare,cost:140,wood:6978202,trail:13162751,desc:"Pfeile springen zu 1 weiteren Gegner.",mod:i=>{i.ricochet+=1}},{id:"thunder",name:"Donnerbogen",r:Rt.rare,cost:140,wood:5921386,trail:16771178,desc:"Treffer explodieren klein.",mod:i=>{i.blast+=1}},{id:"fairy",name:"Feenbogen",r:Rt.rare,cost:140,wood:15247584,trail:16759032,desc:"Pfeile suchen leicht ihr Ziel.",mod:i=>{i.homing+=1}},{id:"hummingbird",name:"Kolibribogen",r:Rt.rare,cost:150,wood:3848346,trail:9109464,desc:"Doppelt so schnell, 60% Schaden.",mod:i=>{i.fireInterval*=.55,i.dmg*=.62}},{id:"turn",name:"Wendebogen",r:Rt.rare,cost:130,wood:9071178,trail:16769200,desc:"Schiesst auch nach hinten.",mod:i=>{i.backShot+=1}},{id:"shadow",name:"Schattenbogen",r:Rt.epic,cost:220,wood:3813448,trail:10514687,desc:"Hinterhalt x5, Schattenrolle.",mod:i=>{i.sneakMul+=2,i.shadowRoll+=1}},{id:"blood",name:"Blutbogen",r:Rt.epic,cost:220,wood:9050666,trail:16730730,desc:"Alle 10 Kills ein Herz.",mod:i=>{i.killHeal+=1}},{id:"ballista",name:"Riesenbogen",r:Rt.epic,cost:240,wood:5913122,trail:16767136,desc:"Riesige Pfeile: x2.2 Schaden, durchbohren 2, langsam.",mod:i=>{i.dmg*=2.2,i.fireInterval*=1.7,i.pierce+=2,i.arrowScale=1.8}},{id:"moon",name:"Mondbogen",r:Rt.epic,cost:240,wood:13160688,trail:14739711,desc:"+15% Krit, Krits x3.",mod:i=>{i.crit+=.15,i.critMul+=1}},{id:"sun",name:"Sonnenbogen",r:Rt.epic,cost:260,wood:16758842,trail:16764992,desc:"Brennende Explosionen.",mod:i=>{i.fire+=1,i.blast+=1}},{id:"crystal",name:"Eiskristallbogen",r:Rt.epic,cost:260,wood:11067647,trail:14219519,desc:"Starker Frost, durchbohrt 1.",mod:i=>{i.frost+=2,i.pierce+=1}},{id:"thorn",name:"Dornenbogen",r:Rt.epic,cost:240,wood:4876842,trail:12124026,desc:"2 Giftpfeile pro Schuss.",mod:i=>{i.poison+=1,i.multishot+=1}},{id:"lucky",name:"Glücksbogen",r:Rt.epic,cost:220,wood:3844170,trail:9109386,desc:"Seltene Segen häufiger, +5% Krit.",mod:i=>{i.luck+=2,i.crit+=.05}},{id:"lake",name:"Bogen vom See",r:Rt.legendary,cost:420,wood:3836616,trail:8050943,desc:"Pfeile springen 2x und suchen ihr Ziel.",mod:i=>{i.ricochet+=2,i.homing+=1}},{id:"dragon",name:"Drachenbogen",r:Rt.legendary,cost:450,wood:11020826,trail:16738858,desc:"Feuer, Explosion, +20% Schaden.",mod:i=>{i.fire+=2,i.blast+=1,i.dmg*=1.2}},{id:"king",name:"Königsbogen",r:Rt.legendary,cost:450,wood:15909952,trail:16773258,desc:"+30% Schaden, 2 Pfeile, +10% Krit.",mod:i=>{i.dmg*=1.3,i.multishot+=1,i.crit+=.1}},{id:"heart",name:"Herz von Sherwood",r:Rt.legendary,cost:400,wood:3115578,trail:9109402,desc:"+2 Herzen, heilt nach jedem Raum.",mod:i=>{i.maxHp+=2,i.healOnClear+=1}},{id:"master",name:"Robins Meisterbogen",r:Rt.legendary,cost:0,unlock:"winter",wood:3107878,trail:16773280,desc:"Nur für Helden: alles ein bisschen besser.",mod:i=>{i.dmg*=1.5,i.multishot+=1,i.pierce+=1,i.homing+=1}}],_i=[{id:"john",name:"Little John",icon:"🪵",desc:"Schlägt mit dem Stab zu und wirft Gegner zurück.",unlock:"rescue",cost:0},{id:"marian",name:"Prinzessin Marian",icon:"👑",desc:"Schiesst gezielt und markiert Gegner (+30% Schaden).",unlock:"rescue",cost:150},{id:"hamster",name:"Hugo der Hamster",icon:"🐹",desc:"War einmal ein Drache. Speit immer noch Feuer!",unlock:"rescue",cost:180},{id:"tuck",name:"Bruder Tuck",icon:"🍺",desc:"Heilt dich langsam und nach jedem Raum.",unlock:"rescue",cost:140},{id:"wolf",name:"Grauzahn",icon:"🐺",desc:"Treuer Wolf: schnell, beisst und lenkt ab.",unlock:"rescue",cost:160}],Nc={warden:{name:"Wildhüter Grimwald",hp:70,speed:2.8,attacks:["combo","spear","summonHounds","dash"],scale:1.5},taxman:{name:"Steuereintreiber Fettwanst",hp:95,speed:2.1,attacks:["coinbombs","combo","summonGuards","volley"],scale:1.7},gisborne:{name:"Sir Guy von Gisborne",hp:130,speed:2.9,attacks:["combo","dash","volley","summonGuards"],scale:1.7},prince:{name:"Prinz John",hp:240,speed:2.4,attacks:["coinbombs","volley","summonKnights","dash","summonGuards","combo"],scale:1.5},sheriff:{name:"Der Sheriff von Nottingham",hp:170,speed:2.6,attacks:["volley","coinbombs","dash","summonKnights","combo"],scale:1.6}},Wo={common:{name:"Gewöhnlich",color:"#cfd8dc",weight:70},rare:{name:"Selten",color:"#4fc3ff",weight:25},legendary:{name:"Legendär",color:"#ffb52e",weight:5}},qg=()=>({dmg:1,fireInterval:.32,arrowSpeed:19,range:.62,multishot:0,spread:.16,pierce:0,ricochet:0,fire:0,frost:0,poison:0,blast:0,crit:.05,critMul:2,homing:0,backShot:0,arrowRain:0,arrowScale:1,shadowRoll:0,moveSpeed:5.2,rollCd:.9,maxHp:5,healOnClear:0,killHeal:0,goldMul:1,magnet:1.6,smokeCd:14,smokeDmg:0,sneakMul:3,thorns:0,luck:0,compLevel:1,heartDrop:.07,execute:0,firstShot:0,spark:0,rollNova:0,bushHeal:0,momentum:0,shield:0,detectMul:1,bounty:0,overdraw:0,revive:0,smokeRoll:0,frenzy:0}),ct=(i,e,t,n,s,r,a)=>({id:i,name:e,icon:t,rarity:n,max:s,desc:r,apply:a}),la=[ct("split","Splitterpfeil","🏹","common",4,i=>`+${i} Pfeil${i>1?"e":""} im Fächer`,(i,e)=>{i.multishot+=e}),ct("sharp","Scharfe Spitzen","🗡️","common",5,i=>`+${25*i}% Schaden`,(i,e)=>{i.dmg*=1+.25*e}),ct("quick","Schnellzug","⚡","common",5,i=>`${18*i}% schneller schiessen`,(i,e)=>{i.fireInterval*=Math.pow(.82,e)}),ct("pierce","Durchschuss","➶","common",3,i=>`Pfeile durchbohren ${i} Gegner`,(i,e)=>{i.pierce+=e}),ct("range","Weitschuss","🎯","common",3,i=>`+${20*i}% Reichweite und Pfeiltempo`,(i,e)=>{i.range*=1+.2*e,i.arrowSpeed*=1+.1*e}),ct("luck","Glücksfeder","🍀","common",3,i=>`+${8*i}% kritische Treffer`,(i,e)=>{i.crit+=.08*e}),ct("giant","Riesenpfeile","🪵","common",2,i=>`Grössere Pfeile, +${20*i}% Schaden`,(i,e)=>{i.arrowScale*=1+.35*e,i.dmg*=1+.2*e}),ct("first","Erster Pfeil","1️⃣","common",2,i=>`Erster Schuss im Raum: x${2+i} Schaden`,(i,e)=>{i.firstShot+=e}),ct("fire","Feuerpfeile","🔥","rare",3,i=>`Treffer entzünden (${i+1} Schaden/s)`,(i,e)=>{i.fire+=e}),ct("frost","Eispfeile","❄️","rare",3,i=>`Treffer verlangsamen um ${25+15*i}%`,(i,e)=>{i.frost+=e}),ct("poison","Giftpfeile","☠️","rare",3,i=>`Gift stapelt sich (${i} pro Treffer)`,(i,e)=>{i.poison+=e}),ct("ricochet","Abpraller","↯","rare",3,i=>`Pfeile springen zu ${i} weiteren Gegner${i>1?"n":""}`,(i,e)=>{i.ricochet+=e}),ct("blast","Sprengspitzen","💥","rare",3,i=>`Treffer explodieren (Radius ${(1+.4*i).toFixed(1)} m)`,(i,e)=>{i.blast+=e}),ct("hawk","Falkenauge","🦅","rare",2,i=>i>1?"Pfeile suchen stark ihr Ziel":"Pfeile suchen leicht ihr Ziel",(i,e)=>{i.homing+=e}),ct("back","Rückendeckung","🔙","rare",2,i=>`Schiesst auch ${i} Pfeil${i>1?"e":""} nach hinten`,(i,e)=>{i.backShot+=e}),ct("overdraw","Volle Spannung","🎻","rare",2,i=>`Je weiter der Pfeil fliegt, desto härter (bis +${60*i}%)`,(i,e)=>{i.overdraw+=e}),ct("execute","Gnadenstoss","⚰️","rare",2,i=>`Gegner unter ${12+8*i}% Leben sterben sofort`,(i,e)=>{i.execute=.12+.08*e}),ct("momentum","Jagdfieber","🐗","rare",2,i=>`Jeder Kill: +${4*i}% Feuerrate im Raum (max 10x)`,(i,e)=>{i.momentum+=e}),ct("rain","Pfeilregen","☔","legendary",3,i=>`Alle ${5-i}s regnet es Pfeile auf Gegner`,(i,e)=>{i.arrowRain+=e}),ct("spark","Funkenpfeile","🌩️","legendary",2,i=>`${15*i}% Chance: Blitz springt auf 3 Gegner`,(i,e)=>{i.spark+=e}),ct("feet","Flinke Füsse","👢","common",3,i=>`+${12*i}% Lauftempo`,(i,e)=>{i.moveSpeed*=1+.12*e}),ct("roll","Ausweichmeister","🌀","common",3,i=>`Rolle ${25*i}% schneller bereit`,(i,e)=>{i.rollCd*=Math.pow(.75,e)}),ct("hide","Dicke Haut","❤️","common",4,()=>"+1 Herz (und geheilt)",(i,e)=>{i.maxHp+=e}),ct("herbs","Kräuterkunde","🌿","common",3,i=>`Gegner lassen ${i*6}% öfter Herzen fallen`,(i,e)=>{i.heartDrop+=.06*e}),ct("thorns","Dornenrüstung","🌵","rare",2,i=>`Wer dich trifft, nimmt ${3*i} Schaden`,(i,e)=>{i.thorns+=3*e}),ct("shield","Lederschild","🛡️","rare",2,i=>`Blockt ${i} Treffer pro Raum`,(i,e)=>{i.shield+=e}),ct("rollnova","Rollschuss","✴️","rare",2,i=>`Nach der Rolle: ${4+i*2} Pfeile im Kreis`,(i,e)=>{i.rollNova+=e}),ct("frenzy","Berserker","😤","rare",1,()=>"Mit 2 Herzen oder weniger: +50% Schaden und Tempo",i=>{i.frenzy=1}),ct("vamp","Blutfeder","🩸","legendary",2,i=>`Alle ${14-i*4} Kills ein Herz zurück`,(i,e)=>{i.killHeal+=e}),ct("phoenix","Phönixfeder","🪶","legendary",1,()=>"Einmal im Raubzug mit 3 Herzen wieder aufstehen",i=>{i.revive+=1}),ct("quiet","Leise Sohlen","🤫","common",3,i=>`Wachen bemerken dich ${20*i}% langsamer`,(i,e)=>{i.detectMul*=Math.pow(.8,e)}),ct("shadow","Schattenrolle","🌑","rare",2,i=>`Nach der Rolle ${i}s unsichtbar, nächster Schuss kritisch`,(i,e)=>{i.shadowRoll+=e}),ct("smoke","Rauchmeister","💨","rare",2,i=>`Rauchbombe ${30*i}% schneller, Rauch vergiftet`,(i,e)=>{i.smokeCd*=Math.pow(.7,e),i.smokeDmg+=e}),ct("smokeroll","Rauchrolle","🌫️","rare",1,()=>"Jede Rolle hinterlässt eine kleine Rauchwolke",i=>{i.smokeRoll=1}),ct("bushheal","Waldgeist","🌳","rare",1,()=>"Im Busch versteckt heilst du langsam",i=>{i.bushHeal=1}),ct("ambush","Meuchelmeister","🗝️","rare",2,i=>`Hinterhalt-Schaden +${i*2}x`,(i,e)=>{i.sneakMul+=2*e}),ct("greed","Goldgier","💰","common",3,i=>`+${50*i}% Gold, grösserer Magnet`,(i,e)=>{i.goldMul+=.5*e,i.magnet+=1.2*e}),ct("bounty","Kopfgeld","📜","common",3,i=>`+${2*i} Gold pro besiegter Wache`,(i,e)=>{i.bounty+=2*e}),ct("buddy","Kameradschaft","🤝","common",4,i=>`Dein Begleiter wird stärker (Stufe ${i+1})`,(i,e)=>{i.compLevel+=e})];function Yg(i,e,t){const n=qg();n.maxHp+=(e==null?void 0:e.hearts)||0,n.smokeCd*=Math.pow(.85,(e==null?void 0:e.smoke)||0),n.luck+=(e==null?void 0:e.luck)||0,n.dmg*=1+.1*((e==null?void 0:e.smith)||0),n.compLevel+=(e==null?void 0:e.comrade)||0,(Ki.find(r=>r.id===t)||Ki[0]).mod(n);for(const r of la){const a=i[r.id]||0;a&&r.apply(n,a)}return n}function Or(i,e,t,{minRarity:n="common",luck:s=0}={}){const r=["common","rare","legendary"],a=la.filter(h=>(i[h.id]||0)<h.max&&r.indexOf(h.rarity)>=r.indexOf(n)),o=[];for(;o.length<e&&a.length;){const h=a.map(m=>Wo[m.rarity].weight*(m.rarity==="common"?1:1+s*.45)*(i[m.id]?1.3:1));let l=t()*h.reduce((m,f)=>m+f,0),d=0;for(;d<a.length&&(l-=h[d],!(l<=0));d++);o.push(a.splice(Math.min(d,a.length-1),1)[0])}return o}const wh=[{id:"herb",name:"Kräuterhütte",icon:"🌿",desc:"Die Kräuterfrau macht dich zäher."},{id:"smith",name:"Schmiede",icon:"⚒️",desc:"Neue Bögen und schärfere Pfeile."},{id:"tavern",name:"Taverne",icon:"🍺",desc:"Gerüchte über gefangene Gefährten – mehr Glück, unterwegs einen Begleiter zu finden."},{id:"market",name:"Marktplatz",icon:"🪙",desc:"Händler und Startgold."},{id:"chapel",name:"Kapelle",icon:"🔔",desc:"Segen und Glück für den Raubzug."}],Xo=[{id:"hearts",b:"herb",name:"Heilkräuter",desc:"+1 Herz zu Beginn",max:4,cost:i=>[40,90,160,260][i]},{id:"phoenix",b:"herb",name:"Lebenselixier",desc:"Einmal pro Raubzug mit 3 Herzen wieder aufstehen",max:1,cost:()=>350},{id:"smithy",b:"smith",name:"Schmiede ausbauen",desc:"Schaltet seltenere Bögen zum Kauf frei (Selten, Episch, Legendär)",max:3,cost:i=>[60,180,400][i]},{id:"smith",b:"smith",name:"Bogenschmied",desc:"+10% Schaden mit jedem Bogen",max:5,cost:i=>[50,100,170,260,380][i]},{id:"smoke",b:"smith",name:"Rauchbomben-Werkstatt",desc:"Rauchbombe 15% schneller bereit",max:2,cost:i=>[50,110][i]},{id:"tavern",b:"tavern",name:"Gerüchteküche",desc:"Befreiungs-Räume mit Begleitern tauchen öfter auf",max:3,cost:i=>[90,180,320][i]},{id:"comrade",b:"tavern",name:"Festmahl",desc:"Begleiter starten eine Stufe höher",max:3,cost:i=>[80,170,300][i]},{id:"gold",b:"market",name:"Kriegskasse",desc:"+30 Gold zu Beginn jedes Raubzugs",max:3,cost:i=>[30,70,120][i]},{id:"discount",b:"market",name:"Freund der Händler",desc:"Händler 15% günstiger",max:2,cost:i=>[60,140][i]},{id:"start",b:"chapel",name:"Segen des Paters",desc:"Beginne mit einem zufälligen Segen",max:3,cost:i=>[60,140,260][i]},{id:"luck",b:"chapel",name:"Glocke des Glücks",desc:"Seltene Segen häufiger",max:3,cost:i=>[70,160,300][i]},{id:"reroll",b:"chapel",name:"Zweite Wahl",desc:"Segen-Auswahl einmal mehr pro Raubzug neu würfeln",max:3,cost:i=>[80,170,290][i]}];function Kg(i,e){const t={move:{x:0,y:0},aim:{x:0,y:0},aiming:!1,firing:!1,roll:!1,smoke:!1,touch:!1,sneak:!1,mouse:{x:0,y:0,down:!1,active:!1}},n=new Set,s={},r=document.getElementById("sticks"),a=56;function o(m,f,u){const v=document.createElement("div");return v.className="stick "+m,v.innerHTML='<div class="knob"></div>',v.style.left=f+"px",v.style.top=u+"px",r.appendChild(v),v}function h(m){var f,u;return(u=(f=m.target)==null?void 0:f.closest)==null?void 0:u.call(f,".btn, .ui-block, button, .blabel, .vchip, #screen")}window.addEventListener("touchstart",m=>{t.touch=!0,document.body.classList.add("touch");const f=e.blocking()||document.getElementById("screen").classList.contains("pass");let u=!1;for(const v of m.changedTouches){if(h(v)){u=!0;continue}if(f)continue;const y=v.clientX<window.innerWidth*.5?"move":"aim";Object.values(s).some(_=>_.kind===y)||(s[v.identifier]={kind:y,ox:v.clientX,oy:v.clientY,x:0,y:0,el:o(y,v.clientX,v.clientY)})}!f&&!u&&m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",m=>{for(const f of m.changedTouches){const u=s[f.identifier];if(!u)continue;let v=f.clientX-u.ox,y=f.clientY-u.oy;const _=Math.hypot(v,y);_>a&&(u.ox+=v/_*(_-a),u.oy+=y/_*(_-a),u.el.style.left=u.ox+"px",u.el.style.top=u.oy+"px",v=f.clientX-u.ox,y=f.clientY-u.oy),u.x=v/a,u.y=y/a,u.el.firstChild.style.transform=`translate(${v}px, ${y}px)`}e.blocking()||m.preventDefault()},{passive:!1});const l=m=>{for(const f of m.changedTouches){const u=s[f.identifier];u&&(u.el.remove(),delete s[f.identifier])}};window.addEventListener("touchend",l),window.addEventListener("touchcancel",l);const d=(m,f)=>{const u=document.getElementById(m);if(!u)return;const v=_=>{_.preventDefault(),_.stopPropagation(),t[f]=!0,u.classList.add("down")},y=()=>u.classList.remove("down");u.addEventListener("touchstart",v,{passive:!1}),u.addEventListener("mousedown",v),u.addEventListener("touchend",y),u.addEventListener("mouseup",y)};return d("btn-roll","roll"),d("btn-smoke","smoke"),window.addEventListener("keydown",m=>{n.add(m.code),(m.code==="Space"||m.code==="ShiftLeft")&&(t.roll=!0),(m.code==="KeyQ"||m.code==="KeyE")&&(t.smoke=!0)}),window.addEventListener("keyup",m=>n.delete(m.code)),i.addEventListener("mousemove",m=>{t.mouse.x=m.clientX,t.mouse.y=m.clientY,t.mouse.active=!0}),i.addEventListener("mousedown",m=>{m.button===0&&(t.mouse.down=!0),t.mouse.active=!0}),window.addEventListener("mouseup",()=>{t.mouse.down=!1}),window.addEventListener("blur",()=>{n.clear(),t.mouse.down=!1}),t.update=m=>{let f=0,u=0;(n.has("KeyA")||n.has("ArrowLeft"))&&(f-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(f+=1),(n.has("KeyW")||n.has("ArrowUp"))&&(u-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(u+=1),t.aiming=!1,t.firing=!1,t.aim.x=0,t.aim.y=0;let v=!1;for(const _ of Object.values(s))if(_.kind==="move"&&(f=_.x,u=_.y,v=!0),_.kind==="aim"){const x=Math.hypot(_.x,_.y);x>.25&&(t.aim.x=_.x/x,t.aim.y=_.y/x,t.aiming=!0,t.firing=!0)}const y=Math.hypot(f,u);if(y>1&&(f/=y,u/=y),v&&y<.18&&(f=0,u=0),t.move.x=f,t.move.y=u,t.sneak=v?y>.18&&y<.62:n.has("KeyC")||n.has("ControlLeft"),!t.touch&&t.mouse.active&&m){const _=t.mouse.x-m.x,x=t.mouse.y-m.y,w=Math.hypot(_,x)||1;t.aim.x=_/w,t.aim.y=x/w,t.aiming=!0,t.firing=t.mouse.down}},t.consume=m=>{const f=t[m];return t[m]=!1,f},t.clearSticks=()=>{for(const[m,f]of Object.entries(s))f.el.remove(),delete s[m]},t}const Ht=i=>document.getElementById(i),qt=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Zg(){const i=Ht("screen"),e=Ht("hud"),t=Ht("labels");let n=!1,s=0,r=0;function a(F,H=!0){i.classList.remove("pass"),i.innerHTML=F,i.classList.toggle("dim",H),n=!!F}function o(){i.classList.remove("pass"),i.innerHTML="",n=!1}const h=[];function l(F,H){const T=h.pop()||document.createElement("div");return T.className="lbl "+F,T.innerHTML=H,T.style.opacity="1",t.appendChild(T),T}function d(F){F.remove(),h.length<60&&h.push(F)}function m(F,H,T=0){const D=Ht("hearts");let B="";for(let G=0;G<H;G++)B+=`<div class="heart${G<F?"":" empty"}"></div>`;for(let G=0;G<T;G++)B+='<div class="heart" style="background:#9fc8ff"></div>';D.dataset.v!==B&&(D.innerHTML=B,D.dataset.v=B)}function f(F){const H=Ht("gold"),T=String(Math.floor(F));H.textContent!==T&&(H.textContent=T)}function u(F,H){Ht("room-name").textContent=F,Ht("room-sub").textContent=H}function v(F){const H=la.filter(D=>F[D.id]).map(D=>`<div class="boon" style="--c:${Wo[D.rarity].color}" title="${qt(D.name)}">${D.icon}${F[D.id]>1?`<b>${F[D.id]}</b>`:""}</div>`).join(""),T=Ht("boons");T.dataset.v!==H&&(T.innerHTML=H,T.dataset.v=H)}function y(F,H){const T=document.querySelector(`#${F} .cd`);T&&(T.style.transform=`scaleY(${Math.max(0,Math.min(1,H))})`)}function _(F,H){const T=Ht("boss-bar");if(H==null){T.classList.add("hidden");return}T.classList.remove("hidden"),T.querySelector(".name").textContent=F,T.querySelector(".fill").style.width=Math.max(0,H*100)+"%"}function x(F,H=1.8){const T=Ht("toast");T.innerHTML=F,T.classList.add("show"),s=H}function w(F,H=3){const T=Ht("hint");T.textContent=F,T.classList.add("show"),r=H}function I(F){s>0&&(s-=F)<=0&&Ht("toast").classList.remove("show"),r>0&&(r-=F)<=0&&Ht("hint").classList.remove("show")}function E(F){e.classList.add("hidden"),a(`<div class="panel">
      <h1 class="logo">SHERWOOD<br/><span style="font-size:.52em;color:#9fe07a">SURVIVAL</span></h1>
      <div class="tag">Bestiehl die Reichen · bring das Gold ins Dorf · bau Sherwood wieder auf</div>
      <div class="btns"><button class="big" id="b-play">Spielen</button></div>
      <div class="howto">Linker Daumen: laufen · Rechter Daumen: zielen und schiessen<br/>🌀 Rolle · 💨 Rauchbombe · Busch = Versteck · Unbemerkt treffen = Hinterhalt<br/>Am PC: WASD, Maus, Leertaste, Q</div>
    </div>`,!1),Ht("b-play").onclick=F}function C(F,H){return H==="map"?`<div class="meta-list">${Wn.map((T,D)=>{var $;const B=F.maps.includes(T.id),G=F.beaten[T.id],L={warden:"Wildhüter Grimwald",taxman:"Steuereintreiber Fettwanst",gisborne:"Sir Guy von Gisborne",sheriff:"Der Sheriff, danach Prinz John"}[T.boss];return`<div class="meta" style="${F.map===T.id?"border-color:var(--gold)":""}"><div class="n">${T.icon} ${qt(T.name)} ${G?"✅":""}</div><div class="d">${B?`Boss: ${qt(L)} · Stufe ${D+1}`:`Besiege den Boss von „${qt(($=Wn[D-1])==null?void 0:$.short)}“`}</div>
          <button data-map="${T.id}" ${B?"":"disabled"}>${F.map===T.id?"Gewählt":B?"Wählen":"🔒"}</button></div>`}).join("")}</div>`:H==="bow"?`<div class="meta-list">${Ki.map(T=>{const D=F.bows.includes(T.id),B=$g[T.r].color,G=(F.meta.smithy||0)>=T.r,L=T.unlock==="winter"?"Sheriff besiegen":G?`${T.cost} 🪙`:`Schmiede ${T.r}`;return`<div class="meta" style="border-color:${F.bow===T.id?"var(--gold)":B+"55"}"><div class="n"><span style="color:${B}">●</span> ${qt(T.name)}</div><div class="d">${qt(T.desc)}</div>
          <button data-bow="${T.id}" ${D||T.unlock!=="winter"&&G&&F.ruhm>=T.cost?"":"disabled"}>${F.bow===T.id?"Gewählt":D?"Wählen":L}</button></div>`}).join("")}</div>`:H==="comp"?`<div class="meta-list">${_i.map(T=>{const D=F.companions.includes(T.id);return`<div class="meta" style="${D?"":"opacity:.6"}"><div class="n">${D?T.icon+" "+qt(T.name):"❔ Unbekannt"}</div><div class="d">${D?qt(T.desc):"Noch nie getroffen. Vielleicht wartet er gefangen in einem Befreiungs-Raum …"}</div></div>`}).join("")}</div>`:`<div class="meta-list">${Xo.filter(T=>T.b===H).map(T=>{const D=F.meta[T.id]||0,B=D>=T.max,G=B?0:T.cost(D);return`<div class="meta"><div class="n">${qt(T.name)} <span class="pips">${"●".repeat(D)}${"○".repeat(T.max-D)}</span></div><div class="d">${qt(T.desc)}</div>
        <button data-up="${T.id}" ${B||F.ruhm<G?"disabled":""}>${B?"Fertig":`${G} 🪙`}</button></div>`}).join("")}</div>`}function R(F,H){e.classList.add("hidden");const T=Ki.find(B=>B.id===F.bow);_i.find(B=>B.id===F.companion);const D=Wn.find(B=>B.id===F.map);n=!1,i.classList.remove("dim"),i.classList.add("pass"),i.innerHTML=`<div class="vtop"><div class="vgold"><span>${F.ruhm}</span> Gold im Dorf</div><div class="vsub">Tippe auf ein Haus, um es auszubauen</div></div>
      <div class="vbottom"><button class="vchip" id="v-map">${D.icon} ${qt(D.short)}</button><button class="vchip" id="v-bow">🏹 ${qt(T.name)}</button>
      <button class="big" id="v-go">Raubzug starten</button></div>`,Ht("v-go").onclick=H.go,Ht("v-map").onclick=()=>H.open("map"),Ht("v-bow").onclick=()=>H.open("smith")}function N(F,H,T){const D=wh.find(L=>L.id===H),B=H==="map"?"🗺️ Wegweiser":`${D.icon} ${D.name}`;let G="";H==="map"?G='<div class="tag">Wähle die Karte für den nächsten Raubzug</div>'+C(F,"map"):(G=C(F,H),H==="smith"&&(G+='<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">🏹 Bögen</h3>'+C(F,"bow")),H==="tavern"&&(G+=`<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">📖 Begleiter-Buch (${F.companions.length}/${_i.length})</h3><div class="tag" style="text-align:left">Begleiter findest du nur mit Glück unterwegs – befreie sie in einem Befreiungs-Raum. Sie helfen dir dann für den Rest des Raubzugs.</div>`+C(F,"comp"))),i.classList.remove("pass"),n=!0,i.innerHTML=`<div class="sheet ui-block"><div class="sheet-head"><h2 class="title">${B}</h2><div class="vgold small"><span>${F.ruhm}</span> Gold</div><button class="xbtn" id="s-x">✕</button></div>${D?`<div class="tag" style="margin:2px 0 6px">${qt(D.desc||"")}</div>`:""}<div class="sheet-body">${G}</div></div>`,i.classList.add("dim"),Ht("s-x").onclick=T.close,i.querySelectorAll("[data-map]").forEach(L=>L.onclick=()=>T.map(L.dataset.map)),i.querySelectorAll("[data-bow]").forEach(L=>L.onclick=()=>T.bow(L.dataset.bow)),i.querySelectorAll("[data-comp]").forEach(L=>L.onclick=()=>T.comp(L.dataset.comp)),i.querySelectorAll("[data-up]").forEach(L=>L.onclick=()=>T.up(L.dataset.up))}function b(F,H,T,D,B){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${qt(F)}</h2>
      <div class="cards">${H.map((G,L)=>{const $=(T[G.id]||0)+1,O=Wo[G.rarity];return`<div class="card" data-i="${L}" style="--c:${O.color}"><div class="ic">${G.icon}</div><div class="nm">${qt(G.name)}</div><div class="rr">${O.name}</div><div class="ds">${qt(G.desc($))}</div><div class="lv">${$>1?`Stufe ${$}`:"Neu"}</div></div>`}).join("")}</div>
      ${B?`<button class="big ghost" id="b-reroll" style="margin-top:8px">🎲 Neu würfeln (${B.left})</button>`:""}</div>`),i.querySelectorAll(".card").forEach(G=>G.onclick=()=>D(H[+G.dataset.i])),B&&(Ht("b-reroll").onclick=B.fn)}function P(F,H,T){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${qt(F)}</h2><div class="tag">${qt(H)}</div>
      <div class="btns">${T.map((D,B)=>`<button class="big ${D.alt?"alt":""}" data-i="${B}" ${D.disabled?'disabled style="opacity:.5"':""}>${qt(D.label)}</button>`).join("")}</div></div>`),i.querySelectorAll("[data-i]").forEach(D=>D.onclick=()=>T[+D.dataset.i].fn())}function k(F,H,T){e.classList.add("hidden"),a(`<div class="panel"><h1 class="logo" style="font-size:clamp(40px,11vw,72px)">${F?"SIEG!":"GEFANGEN"}</h1>
      <div class="tag">${qt(H.msg)}</div>
      <div class="stat-row"><div><span>${H.rooms}</span>Räume</div><div><span>${H.kills}</span>Wachen</div><div><span>${H.sneak}</span>Hinterhalte</div><div><span>+${H.ruhm}</span>Gold fürs Dorf</div></div>
      ${H.unlocks.length?`<div class="tag" style="color:var(--gold)">${H.unlocks.map(qt).join("<br/>")}</div>`:""}
      <div class="btns"><button class="big" id="b-done">Gold ans Dorf verteilen</button></div></div>`),Ht("b-done").onclick=T}function X(F){a(`<div class="panel"><h2 class="title" style="font-size:34px;margin:0 0 16px">Pause</h2><div class="btns">
      <button class="big" id="b-res">Weiter</button><button class="big ghost" id="b-mute">${F.muted()?"🔇 Ton aus":"🔊 Ton an"}</button>
      <button class="big ghost" id="b-quit">Raubzug aufgeben</button></div>
      <div class="howto">${F.info}</div></div>`),Ht("b-res").onclick=F.resume,Ht("b-mute").onclick=()=>{F.toggleMute(),X(F)},Ht("b-quit").onclick=F.quit}return{show:a,close:o,blocking:()=>n,label:l,freeLabel:d,setHearts:m,setGold:f,setRoom:u,setBoons:v,setCooldown:y,setBoss:_,toast:x,hint:w,tick:I,title:E,village:R,sheet:N,cards:b,choice:P,results:k,pause:X,hud:e}}let Bt=null,$i=null,qr=null,Si=null,hr=!1;try{hr=localStorage.getItem("sherwood2.muted")==="1"}catch{}function Ss(){if(Bt){Bt.state==="suspended"&&Bt.resume();return}const i=window.AudioContext||window.webkitAudioContext;i&&(Bt=new i,$i=Bt.createGain(),$i.gain.value=hr?0:.8,$i.connect(Bt.destination),Si=Bt.createGain(),Si.gain.value=.7,Si.connect($i),qr=Bt.createGain(),qr.gain.value=.16,qr.connect($i),jg())}function Jg(i){hr=i;try{localStorage.setItem("sherwood2.muted",i?"1":"0")}catch{}$i&&($i.gain.value=i?0:.8)}function Fc(){return hr}let Br=null;function Qg(){if(!Br){Br=Bt.createBuffer(1,Bt.sampleRate*.5,Bt.sampleRate);const e=Br.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}const i=Bt.createBufferSource();return i.buffer=Br,i}function Eh(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(s,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+n)}function Jt(i,e,t,n,s,r=Si,a=0){const o=Bt.currentTime+a,h=Bt.createOscillator(),l=Bt.createGain();h.type=i,h.frequency.setValueAtTime(e,o),t&&h.frequency.exponentialRampToValueAtTime(t,o+n),Eh(l,o,.005,n,s),h.connect(l),l.connect(r),h.start(o),h.stop(o+n+.05)}function ti(i,e,t=2e3,n=1,s=0){const r=Bt.currentTime+s,a=Qg(),o=Bt.createBiquadFilter();o.type="bandpass",o.frequency.value=t,o.Q.value=n;const h=Bt.createGain();Eh(h,r,.005,i,e),a.connect(o),o.connect(h),h.connect(Si),a.start(r),a.stop(r+i+.05)}let zc=0;function gt(i){if(!(!Bt||hr))switch(i){case"shoot":{if(Bt.currentTime-zc<.05)return;zc=Bt.currentTime,Jt("triangle",420+Math.random()*60,180,.12,.25),ti(.08,.12,3e3,2);break}case"hit":Jt("square",200,80,.08,.15),ti(.06,.2,900,1);break;case"crit":Jt("square",600,1200,.1,.12),Jt("triangle",300,90,.15,.25);break;case"block":Jt("square",1400,900,.06,.12),ti(.05,.15,5e3,3);break;case"death":Jt("sawtooth",240,60,.3,.15),ti(.25,.15,600,.7);break;case"hurt":Jt("sawtooth",160,70,.25,.3),ti(.2,.25,400,.6);break;case"roll":ti(.22,.2,700,.5);break;case"coin":Jt("square",1320,0,.06,.08),Jt("square",1760,0,.1,.08,Si,.05);break;case"heart":Jt("sine",660,990,.2,.2);break;case"alert":Jt("square",880,0,.08,.12),Jt("square",1175,0,.12,.12,Si,.08);break;case"suspect":Jt("sine",500,700,.15,.1);break;case"bolt":Jt("square",300,150,.1,.12),ti(.08,.15,1500,2);break;case"smoke":ti(.6,.3,400,.4);break;case"boom":Jt("sawtooth",120,40,.35,.3),ti(.4,.3,300,.5);break;case"gate":Jt("triangle",220,330,.4,.2),Jt("triangle",330,440,.4,.15,Si,.15);break;case"pick":[523,659,784,1046].forEach((e,t)=>Jt("triangle",e,0,.18,.15,Si,t*.07));break;case"swing":ti(.15,.2,1200,.8);break;case"sneak":Jt("triangle",1046,523,.25,.18);break}}function Oc(i,e,t,n){const s=Bt.createOscillator(),r=Bt.createGain(),a=Bt.createBiquadFilter();s.type="triangle",s.frequency.value=i,a.type="lowpass",a.frequency.setValueAtTime(3200,e),a.frequency.exponentialRampToValueAtTime(500,e+t),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n,e+.01),r.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(a),a.connect(r),r.connect(qr),s.start(e),s.stop(e+t+.05)}function jg(){const e=[0,2,3,5,7,9,10,12,14,15,17],t=h=>146.83*Math.pow(2,h/12),n=[[0,7,12],[-2,5,10],[3,10,15],[-5,2,7]],s=[7,9,10,12,10,9,7,5,3,5,7,5,3,2,0,2];let r=0;const a=.36;let o=Bt.currentTime+.2;setInterval(()=>{for(;o<Bt.currentTime+1.2;){const h=n[r%4];for(let l=0;l<8;l++){const d=o+l*a/2;if(Oc(t(h[l%3]-12),d,.5,l%4===0?.35:.18),l%2===0){const m=s[(r*4+l/2)%s.length];(r+l)%3!==2&&Oc(t(e[m%e.length]+12)*(m>10?2:1),d,.35,.12)}}o+=a*4,r++}},300)}const Th="sherwood-survival.save.v1",Ka=()=>({ruhm:0,meta:{},bows:["training"],bow:"training",companions:[],maps:["spring"],map:"spring",beaten:{},stats:{runs:0,wins:0,kills:0,best:0,totalGold:0}});function ex(){try{const i=localStorage.getItem(Th);if(i){const e=JSON.parse(i),t=["john","marian","hamster","tuck","wolf"];return e.companions=(e.companions||[]).filter(n=>t.includes(n)),delete e.companion,{...Ka(),...e,stats:{...Ka().stats,...e.stats||{}},meta:e.meta||{}}}}catch{}return Ka()}function $s(i){try{localStorage.setItem(Th,JSON.stringify(i))}catch{}}const Xn=Math.PI*2,ni=(i,e,t)=>Math.max(e,Math.min(t,i)),bs=(i,e,t)=>i+(e-i)*t,xi=(i,e)=>{let t=(e-i)%Xn;return t>Math.PI&&(t-=Xn),t<-Math.PI&&(t+=Xn),t},ln=(i,e,t,n)=>Math.atan2(t-i,n-e),Za={guard:{hp:3,speed:2.7,r:.38,purse:3,make:Rg,color:3102120},crossbow:{hp:2.2,speed:2.3,r:.38,purse:4,make:Cg,color:3112838},hound:{hp:2,speed:5.3,r:.36,purse:1,make:yh,color:9071178},knight:{hp:7.5,speed:1.9,r:.48,purse:8,make:Pg,color:12830930},boss:{hp:100,speed:2.6,r:.8,purse:60,color:4869720}};function tx(){const i=document.getElementById("c"),e=matchMedia("(pointer: coarse)").matches,t=new wg({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),t.outputColorSpace=Rn,t.toneMapping=Yo,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=Bc;const n=new kf,s=new Nn(36,1,.5,120),r=new Mu(16777215,6982218,1.25);n.add(r);const a=new yu(16773336,2.5);a.castShadow=!0,a.shadow.mapSize.set(e?1536:2048,e?1536:2048),Object.assign(a.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70}),a.shadow.bias=-5e-4,a.shadow.normalBias=.03,n.add(a,a.target),n.fog=new ol(14217471,30,62);const o=Zg(),h=Kg(i,o);let l=ex();const d=Lc(),m=Ig(),f=new Ui(d,an,320);f.castShadow=!0,f.count=0,f.frustumCulled=!1;const u=new Ui(m,an,160);u.castShadow=!0,u.count=0,u.frustumCulled=!1;const v=new Fi(1,1,1),y=new Ql({color:16777215}),_=new Ui(v,y,900);_.count=0,_.frustumCulled=!1,_.instanceColor=new Qs(new Float32Array(900*3),3);const x=new Un({color:16777215,transparent:!0,opacity:.9,blending:Ja,depthWrite:!1}),w=new Ui(v,x,400);w.count=0,w.frustumCulled=!1,w.instanceColor=new Qs(new Float32Array(400*3),3);const I=new Ql({color:14673130,transparent:!0,opacity:.72,depthWrite:!1}),E=new Ui(v,I,260);E.count=0,E.frustumCulled=!1;const C=new Un({color:16777215}),R=new Ui(v,C,180);R.frustumCulled=!1,R.instanceColor=new Qs(new Float32Array(180*3),3),n.add(f,u,_,w,E,R);const N=Ug(),b=Ng(),P=new pl(.85,1,32);P.rotateX(-Math.PI/2);const k=new Ln(1,32);k.rotateX(-Math.PI/2);const X=new Pt,F=new Ei,H=new zn,T=new V,D=new V,B=new qe;let G="menu",L=null,$=null,O=null,te=null,me=[],Pe=[],at=[],st=[],Je=[],ie=[],ce=[],De=[],Ye=[],Le=[],Qe=0,kt=0,je=0;const pt=new V(0,15,10),ut=new V;function tt(c,M,g){return T.set(c,M,g).project(s),{x:(T.x*.5+.5)*innerWidth,y:(-T.y*.5+.5)*innerHeight,ok:T.z<1}}function wt(c,M,g,p,U="dmg",j=.8){const oe=o.label(U,p);Ye.push({el:oe,x:c,y:M,z:g,t:0,life:j,vy:1.4})}function Lt(c,M,g,p,U=8,j=3,oe=.09,fe=.6,pe=9){for(let de=0;de<U&&st.length<880;de++){const Xe=Math.random()*Xn,he=Math.random();st.push({x:c,y:M,z:g,vx:Math.cos(Xe)*j*he,vy:1.5+Math.random()*j,vz:Math.sin(Xe)*j*he,life:fe,t:0,s:oe*(.6+Math.random()*.8),c:p,g:pe})}}function Ut(c,M,g,p,U=6,j=1.5,oe=.12,fe=.4){for(let pe=0;pe<U&&Je.length<390;pe++){const de=Math.random()*Xn;Je.push({x:c,y:M,z:g,vx:Math.cos(de)*j*Math.random(),vy:Math.random()*j,vz:Math.sin(de)*j*Math.random(),life:fe,t:0,s:oe,c:p})}}function Ot(c,M,g,p,U=0){ce.push({x:c,z:M,r:g,t:0,dur:p,poison:U,seeds:Array.from({length:Math.round(16+g*12)},()=>[Math.random()*Xn,Math.sqrt(Math.random()),Math.random()])})}function Nt(c){const M=an.clone();return M.emissive=new qe(0),c.traverse(g=>{g.isMesh&&!g.userData.ink&&(g.material=M,g.castShadow=!0)}),Xi(c),M}function K(c,M,g){for(const p of $.colliders)if(p.kind==="circle"){const U=c-p.x,j=M-p.z,oe=Math.hypot(U,j),fe=g+p.r;oe<fe&&oe>1e-5&&(c=p.x+U/oe*fe,M=p.z+j/oe*fe)}else{const U=ni(c,p.x0,p.x1),j=ni(M,p.z0,p.z1),oe=c-U,fe=M-j,pe=Math.hypot(oe,fe);if(pe<g)if(pe>1e-5)c=U+oe/pe*g,M=j+fe/pe*g;else{const de=c-p.x0,Xe=p.x1-c,he=M-p.z0,Se=p.z1-M,Ee=Math.min(de,Xe,he,Se);Ee===de?c=p.x0-g:Ee===Xe?c=p.x1+g:Ee===he?M=p.z0-g:M=p.z1+g}}return[c,M]}function Zt(c,M,g,p,U){if(U.kind==="circle"){const de=g-c,Xe=p-M,he=de*de+Xe*Xe||1,Se=ni(((U.x-c)*de+(U.z-M)*Xe)/he,0,1);return Math.hypot(c+de*Se-U.x,M+Xe*Se-U.z)<U.r}let j=0,oe=1;const fe=g-c,pe=p-M;for(const[de,Xe,he,Se]of[[c,fe,U.x0,U.x1],[M,pe,U.z0,U.z1]]){if(Math.abs(Xe)<1e-9){if(de<he||de>Se)return!1;continue}let Ee=(he-de)/Xe,vt=(Se-de)/Xe;if(Ee>vt&&([Ee,vt]=[vt,Ee]),j=Math.max(j,Ee),oe=Math.min(oe,vt),j>oe)return!1}return!0}function St(c,M,g,p){for(const U of $.colliders)if(U.arrows&&!U.low&&!U.border&&Zt(c,M,g,p,U))return!1;return!0}function z(c,M){return $.bushes.some(g=>Math.hypot(g.x-c,g.z-M)<g.r*.95)}function S(c,M){return ce.some(g=>g.t<g.dur&&Math.hypot(g.x-c,g.z-M)<g.r)}function Z(){const c=Ag(),M=Nt(c),g=Ki.find(j=>j.id===L.bow),p=c.userData.parts.bow;p&&(p.material=$r({vertexColors:!0,emissive:new qe(g.wood).multiplyScalar(.25)})),n.add(c);const U=new Mt(P,new Un({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));return U.scale.setScalar(.55),n.add(U),{x:0,z:0,vx:0,vz:0,face:Math.PI,hp:L.hp,model:c,mat:M,parts:c.userData.parts,inv:0,rollT:0,rollCd:0,rollDir:[0,1],smokeCd:0,fireT:0,invis:0,shadowCrit:!1,walk:0,aimFace:Math.PI,ring:U,hold:null,sneaking:!1,inBush:!1,shieldLeft:0,bushHealT:0,tuckT:0,trail:new qe(g.trail)}}function ee(c){if(!c)return null;const M=qa(c);return Nt(M),n.add(M),{id:c,x:O.x-1,z:O.z+1,face:0,model:M,parts:M.userData.parts,t:0,cd:1,target:null,walk:0,swing:0}}function se(c,M={}){const g=Za[c.kind],p=L.map,U=1+(L.depth-1)*.1+p.diff*.45;let j;c.kind==="boss"?j=Lg(c.boss):j=g.make();const oe=Nt(j);j.position.set(c.x,0,c.z),n.add(j);const fe={kind:c.kind,x:c.x,z:c.z,face:c.face??0,baseFace:c.face??0,model:j,mat:oe,parts:j.userData.parts,hp:g.hp*U*(c.elite?1.7:1),speed:g.speed*(c.elite?1.1:1)*(1+p.diff*.06),r:g.r*(c.elite?1.15:1),mode:c.mode,detect:c.mode==="alert"?1:0,alertDelay:0,act:"idle",actT:0,cd:.5+Math.random(),path:c.path,pi:0,wait:0,flash:0,burn:0,burnDps:0,poison:0,poisonT:0,slowT:0,slowF:0,kbx:0,kbz:0,walk:Math.random()*6,elite:!!c.elite,purse:Math.round(g.purse*(1+L.depth*.15)*(c.elite?2.5:1)),robbed:!1,robT:0,icon:null,iconKind:"",mark:0,lastX:0,lastZ:0,searchT:0,lookT:Math.random()*6,hitThisLunge:!1};if(fe.maxHp=fe.hp,c.elite&&j.userData.rig.scale.multiplyScalar(1.15),c.kind==="boss"){const pe=Nc[c.boss];fe.boss=pe,fe.bossId=c.boss,fe.hp=fe.maxHp=pe.hp*(1+p.diff*.15),fe.speed=pe.speed,fe.r=.8,fe.mode="alert",fe.detect=1,fe.phase=1,fe.atkQueue=[],fe.lastAtk="",fe.summons=0,j.userData.rig.scale.setScalar(pe.scale)}if(fe.mode!=="alert"){const pe=new Mt(new Ln(1,20,-.62+Math.PI/2,1.24),new Un({color:16777215,transparent:!0,opacity:.16,depthWrite:!1}));pe.geometry.rotateX(-Math.PI/2),pe.position.y=.03,pe.renderOrder=2,n.add(pe),fe.cone=pe}return M.alert&&(fe.mode="alert",fe.detect=1),me.push(fe),fe}function ge(c){return c.kind==="hound"?5.2:c.kind==="crossbow"?7.5:6.4}function ve(c,M=!0){if(c.mode==="alert")return;const g=c.mode;if(c.mode="alert",c.detect=1,c.act="chase",c.cd=.4+Math.random()*.4,c.cone&&(n.remove(c.cone),c.cone.geometry.dispose(),c.cone=null),re(c,"alert",1),M){gt("alert");for(const p of me)p!==c&&p.mode!=="alert"&&Math.hypot(p.x-c.x,p.z-c.z)<(g==="sleep"?5:8.5)&&(p.alertDelay=p.alertDelay||.35+Math.random()*.4);L.alarmed||(L.alarmed=!0)}}function re(c,M,g=0){if(c.iconKind===M&&c.icon){c.iconT=g;return}c.icon&&(o.freeLabel(c.icon),c.icon=null),c.iconKind=M,c.iconT=g,M&&(c.icon=o.label("icon-lbl "+(M==="alert"?"alert":M==="sus"?"sus":M==="zz"?"zz":""),M==="alert"?"!":M==="sus"?"?":M==="zz"?"Zz":M==="purse"?"💰":""))}function ae(c,M,g={}){if(c.dead)return;let p=g.crit,U=!1;if(c.mode!=="alert"&&!c.boss&&!g.dot&&(U=!0,M*=L.stats.sneakMul),c.mark>0&&(M*=1.3),L.stats.frenzy&&O.hp<=2&&(M*=1.5),c.kind==="knight"&&g.dir!=null&&!g.dot&&c.act!=="stun"&&!U){const j=Math.atan2(-Math.sin(g.dir),-Math.cos(g.dir));if(Math.abs(xi(c.face,j))<1)return wt(c.x,1.6,c.z,"BLOCK","dmg block",.6),gt("block"),Ut(c.x+Math.sin(c.face)*.4,1,c.z+Math.cos(c.face)*.4,16777215,5,2),c.mode!=="alert"&&ve(c),!1}if(c.hp-=M,c.flash=.1,!g.dot){const j=U?`HINTERHALT ${Math.round(M*10)/10}`:String(Math.round(M*10)/10);if(wt(c.x+(Math.random()-.5)*.4,1.7+(c.boss?1.2:0),c.z,j,U?"dmg sneak":p?"dmg crit":"dmg",.75),Lt(c.x,1,c.z,Za[c.kind].color,p||U?10:5,3,.08,.45),!c.boss&&g.kb!==!1){const oe=g.dir??ln(O.x,O.z,c.x,c.z),fe=(g.kbForce??2.6)*(c.kind==="knight"?.4:1);c.kbx+=Math.sin(oe)*fe,c.kbz+=Math.cos(oe)*fe}gt(p||U?"crit":"hit"),(p||U)&&(kt=Math.max(kt,.045)),U&&gt("sneak")}return!c.boss&&L.stats.execute&&c.hp>0&&c.hp/c.maxHp<L.stats.execute&&(c.hp=0,wt(c.x,2.1,c.z,"GNADENSTOSS","dmg crit",.7)),c.hp<=0?(be(c,U),!0):(!g.dot&&c.mode!=="alert"&&ve(c,!0),!0)}function be(c,M){c.dead=!0,gt("death"),Lt(c.x,.9,c.z,Za[c.kind].color,c.boss?60:18,4.5,c.boss?.16:.1,.9),Lt(c.x,1.2,c.z,15777944,6,3,.08,.7),L.kills++,M&&L.sneak++;const g=(c.robbed?Math.ceil(c.purse*.3):c.purse)+L.stats.bounty;ke(c.x,c.z,g),Math.random()<L.stats.heartDrop*(c.elite?3:1)&&!c.boss&&ie.push(we("heart",c.x,c.z)),L.stats.killHeal&&(L.killHealCount=(L.killHealCount||0)+1,L.killHealCount>=14-L.stats.killHeal*4&&(L.killHealCount=0,Ne(1))),L.stats.momentum&&(L.momentum=Math.min(10,(L.momentum||0)+1)),n.remove(c.model),c.model.traverse(p=>{var U,j;p.isMesh&&p.material!==an&&((j=(U=p.material).dispose)==null||j.call(U))}),c.cone&&(n.remove(c.cone),c.cone.geometry.dispose()),c.icon&&o.freeLabel(c.icon),c.boss&&yn(c)}function ke(c,M,g){g=Math.round(g*L.stats.goldMul);let p=Math.min(12,Math.max(1,Math.ceil(g/3))),U=g;for(let j=0;j<p;j++){const oe=j===p-1?U:Math.round(g/p);U-=oe;const fe=we("coin",c,M);fe.value=oe,ie.push(fe)}}function we(c,M,g){const p=new Mt(c==="coin"?N:c==="heart"?b:k,c==="orb"?new Un({color:16769162}):an);p.castShadow=!0,c==="orb"&&(p.geometry=new zi(.32,1),p.material=new Oo({color:16765002,emissive:16752672,emissiveIntensity:1.2,flatShading:!0})),n.add(p);const U=Math.random()*Xn,j=c==="coin"?1+Math.random()*2:0;return{kind:c,x:M,z:g,y:.6,vx:Math.cos(U)*j,vz:Math.sin(U)*j,vy:c==="coin"?4+Math.random()*2:0,mesh:p,t:0,value:1}}function xe(c=1,M,g,p){if(!(O.inv>0||O.rollT>0||G!=="play")){if(O.shieldLeft>0){O.shieldLeft--,O.inv=.6,wt(O.x,1.8,O.z,"GEBLOCKT","dmg block"),gt("block");return}if(O.hp-=c,O.inv=1,je=.35,kt=.07,gt("hurt"),Lt(O.x,1,O.z,13777712,10,3,.08,.5),M!=null){const U=ln(M,g,O.x,O.z);O.vx+=Math.sin(U)*7,O.vz+=Math.cos(U)*7}if(p&&L.stats.thorns&&ae(p,L.stats.thorns,{kb:!1}),O.hp<=0){if(L.revives>0){L.revives--,O.hp=3,O.inv=2.5,o.toast("Wieder auf den Beinen!<small>Glückspfeil / Phönixfeder</small>"),Ut(O.x,1,O.z,16765002,40,4,.15,.9);for(const U of me){const j=Math.hypot(U.x-O.x,U.z-O.z);j<4&&!U.boss&&(U.kbx+=(U.x-O.x)/j*8,U.kbz+=(U.z-O.z)/j*8)}return}Sn(!1)}}}function Ne(c){const M=O.hp;O.hp=Math.min(L.stats.maxHp,O.hp+c),O.hp>M&&(wt(O.x,1.9,O.z,`+${O.hp-M} ❤`,"dmg heal"),gt("heart"))}function $e(c,M,g,p={}){const U=L.stats,j=p.crit??(Math.random()<U.crit||O.shadowCrit);let oe=U.dmg*(j?U.critMul:1)*(p.mul??1);Pe.push({x:c,z:M,y:.95,dir:g,vx:Math.sin(g)*U.arrowSpeed,vz:Math.cos(g)*U.arrowSpeed,life:U.range,dmg:oe,crit:j,pierce:p.pierce??U.pierce,ric:p.ric??U.ricochet,hits:new Set,dist:0,scale:U.arrowScale*(p.scale??1),knife:!!p.knife,comp:!!p.comp,trail:p.trail||O.trail})}function nt(){const c=L.stats;let M=O.aimFace,g=null,p=.28;for(const de of me){if(Math.hypot(de.x-O.x,de.z-O.z)>12)continue;const he=Math.abs(xi(M,ln(O.x,O.z,de.x,de.z)));he<p&&(p=he,g=de)}g&&(M=ln(O.x,O.z,g.x,g.z)),O.face=M;const U=1+c.multishot;let j=1;L.firstShot&&c.firstShot&&(j=2+c.firstShot,L.firstShot=!1);const oe=Math.random()<c.crit||O.shadowCrit;O.shadowCrit=!1;const fe=O.x+Math.sin(M)*.45,pe=O.z+Math.cos(M)*.45;for(let de=0;de<U;de++)$e(fe,pe,M+(U>1?(de-(U-1)/2)*c.spread*(1+.2/U):0),{crit:oe,mul:j});for(let de=0;de<c.backShot;de++)$e(O.x,O.z,M+Math.PI+(de-(c.backShot-1)/2)*.25,{crit:!1});gt("shoot");for(const de of me)de.mode!=="alert"&&Math.hypot(de.x-O.x,de.z-O.z)<3.2&&(de.detect=Math.max(de.detect,.6),de.mode=de.mode==="sleep"?"idle":de.mode,de.face=ln(de.x,de.z,O.x,O.z));O.invis=Math.min(O.invis,.2)}function Y(){Ss(),L={map:Wn.find(g=>g.id===l.map)||Wn[0],depth:1,levels:{},gold:30*(l.meta.gold||0),kills:0,sneak:0,rooms:0,bow:l.bow,companion:null,seed:Math.random()*1e9|0,rerolls:l.meta.reroll||0,revives:l.meta.phoenix||0,killHealCount:0,momentum:0,rescued:[]};const M=si(L.seed);for(let g=0;g<(l.meta.start||0);g++){const p=Or(L.levels,1,M)[0];p&&(L.levels[p.id]=(L.levels[p.id]||0)+1)}Me(),L.hp=L.stats.maxHp,l.stats.runs++,$s(l),rs(),o.close(),o.hud.classList.remove("hidden"),Ae("fight")}function Me(){var M;const c=(M=L.stats)==null?void 0:M.maxHp;L.stats=Yg(L.levels,l.meta,L.bow),L.companion==="tuck"&&(L.stats.healOnClear+=1),L.revives=Math.max(L.revives,0)+(L.stats.revive&&!L.phoenixUsed?L.phoenixUsed=1:0),O&&c&&L.stats.maxHp>c&&(O.hp+=L.stats.maxHp-c),o.setBoons(L.levels)}function le(c,M){if(M>=10)return["boss"];const g=si(L.seed+M*77),p={fight:46,elite:M>=3?13:0,treasure:10,camp:M>=3?9:0,merchant:M>=2?10:0,rescue:M>=2&&!L.companion?5+4*(l.meta.tavern||0):0},U=[];for(let j=0;j<c;j++){const oe=Object.entries(p).filter(([pe])=>!U.includes(pe)||pe==="fight");let fe=g()*oe.reduce((pe,[,de])=>pe+de,0);for(const[pe,de]of oe)if(fe-=de,fe<=0){U.push(pe);break}U.length<=j&&U.push("fight")}return M===5&&!U.includes("merchant")&&(U[U.length-1]="merchant"),M===8&&!U.includes("camp")&&(U[0]="camp"),U}function ye(){for(const c of me)n.remove(c.model),c.cone&&n.remove(c.cone),c.icon&&o.freeLabel(c.icon);for(const c of ie)n.remove(c.mesh);for(const c of Ye)o.freeLabel(c.el);for(const c of($==null?void 0:$.extra)||[])c.isObject3D?n.remove(c):o.freeLabel(c);$&&(n.remove($.group),$.group.traverse(c=>{c.isInstancedMesh&&c.dispose()})),me=[],Pe=[],at=[],ie=[],Ye=[],ce=[],De=[]}function Ae(c){ye();const M=L.map,g=c==="rescue"&&!L.companion?_i[Math.floor(Math.random()*_i.length)].id:null;L.bossKind=c==="boss"?L.depth>=11?"prince":M.boss:L.bossKind,$=Uc(c,L.depth,L.seed+L.depth*1013,M,{prisoner:g,boss:L.bossKind}),$.extra=[],$.cleared=!1,$.rewardTaken=!1,$.t=0;for(const U of $.colliders)U.kind==="box"&&(U.x0<-$n/2-1||U.x1>$n/2+1||U.z1>An/2+1||U.z0<-An/2-1)&&(U.border=!0);n.add($.group),n.background=new qe(M.sky),n.fog.color.set(M.fog),r.color.set(M.hemiSky),r.groundColor.set(M.hemiGround),a.color.set(M.sun),a.intensity=M.snow?2.1:2.5,a.position.set(7,16,9),a.target.position.set(0,0,0),$.gateTypes=le($.gates.length,L.depth+1),$.gates.forEach((U,j)=>{U.type=$.gateTypes[j];const oe=Dc[U.type];U.label=o.label("gate-lbl",`<span class="i">${oe.icon}</span>${oe.name}`),U.label.style.setProperty("--c",oe.color),$.extra.push(U.label)}),O||(O=Z()),O.x=$.entry.x,O.z=$.entry.z,O.vx=O.vz=0,O.face=Math.PI,O.aimFace=Math.PI,O.inv=1,O.shieldLeft=L.stats.shield,O.hold=null,!te&&L.companion&&(te=ee(L.companion)),te&&(te.x=O.x-1,te.z=O.z+.6),L.firstShot=!0,L.momentum=0;for(const U of $.spawns)se(U);for(const U of $.special){if(U.kind==="chest"&&(U.mesh=new Mt(Qt("chest"),an),U.mesh.castShadow=!0,Xi(U.mesh),U.mesh.position.set(U.x,0,U.z),n.add(U.mesh),$.extra.push(U.mesh)),U.kind==="pedestal"){const j=ue();U.item=j[U.slot],U.mesh=new Mt(U.item.kind==="heal"?b:U.item.kind==="boon"?new zi(.28,1):Lc(),U.item.kind==="boon"?new Oo({color:U.item.rare?5227519:13621468,emissive:U.item.rare?1731240:5592405,flatShading:!0}):an),U.mesh.position.set(U.x,1,U.z),n.add(U.mesh),$.extra.push(U.mesh);const oe=new Mt(Qt("crate"),an);Xi(oe),oe.scale.set(.8,.7,.8),oe.position.set(U.x,0,U.z),n.add(oe),$.extra.push(oe),$.colliders.push({kind:"circle",x:U.x,z:U.z,r:.35,arrows:!1,low:!0}),U.label=o.label("price",`${U.item.name}<br/><span class="n">${U.item.cost} Gold</span>`),$.extra.push(U.label)}if(U.kind==="prisoner"){U.mesh=U.companion?qa(U.companion):Pc(),Nt(U.mesh),U.mesh.position.set(U.x,0,U.z),U.mesh.rotation.y=0,n.add(U.mesh),$.extra.push(U.mesh);const j=U.mesh.userData.parts;j!=null&&j.armL&&(j.armL.rotation.z=2.6,j.armR.rotation.z=-2.6)}}const p=Dc[c];o.setRoom(c==="boss"?"👑 Boss":`${p.icon} ${p.name}`,L.depth>=11?"Thronsaal von Nottingham":`${L.map.short} · Raum ${L.depth}/10`),o.setBoss(null),c==="boss"?o.toast(`${Nc[L.bossKind].name}<small>${L.bossKind==="prince"?"Der falsche König – hol dir das Gold des Volkes zurück!":"Verteidige das Gold von Sherwood!"}</small>`,2.6):L.depth===1?o.hint(e?"Linker Daumen laufen (halb gedrückt = schleichen) · rechter Daumen zielen":"WASD laufen · Maus zielen + klicken · C schleichen · Leertaste Rolle · Q Rauch",5):c==="rescue"?o.hint(g?`Befreie ${_i.find(U=>U.id===g).name}!`:"Befreie den Dorfbewohner!",3.5):me.some(U=>U.mode!=="alert")&&o.hint("Schleich dich von hinten an Wachen heran, um ihren Geldbeutel zu klauen",3.5),ha(),["camp","merchant"].includes(c)&&We(!0),G="play",bt(!1)}function ue(){const c=si(L.seed+L.depth*31),M=1-.15*(l.meta.discount||0),g=j=>Math.round(j*M*(1+L.depth*.06)),p=Or(L.levels,1,c)[0],U=Or(L.levels,1,c,{minRarity:"rare"})[0];return[{kind:"heal",name:"❤ +2 Herzen",cost:g(18)},p?{kind:"boon",boon:p,name:`${p.icon} ${p.name}`,cost:g(40)}:{kind:"heal",name:"❤ +2 Herzen",cost:g(18)},U?{kind:"boon",boon:U,rare:!0,name:`${U.icon} ${U.name}`,cost:g(75)}:{kind:"heal",name:"❤ +2 Herzen",cost:g(18)}]}function We(c){if(!$.cleared){$.cleared=!0;for(const M of $.gates)M.opening=!0;if(c||(gt("gate"),L.rooms++),!c&&L.stats.healOnClear&&O.hp<L.stats.maxHp&&Ne(L.stats.healOnClear),!c&&["fight","elite"].includes($.type)){const M=we("orb",0,Math.min(O.z-1,3));M.x=ni(O.x,-6,6),M.z=ni(O.z-2,-8,8),M.y=1,M.elite=$.type==="elite",ie.push(M),o.toast("Raum gesäubert!<small>Hol dir den Segen</small>",1.6)}!c&&$.type==="treasure"&&o.hint("Öffne die Truhe",2.5)}}function ze(c,M){G="cards",h.clearSticks();const g=si(Math.random()*1e9|0),p=()=>Or(L.levels,3,g,{minRarity:M,luck:L.stats.luck});let U=p();if(!U.length){G="play",ke(O.x,O.z-1,30);return}const j=()=>o.cards(c,U,L.levels,oe=>{L.levels[oe.id]=(L.levels[oe.id]||0)+1,Me(),gt("pick"),o.close(),G="play",o.toast(`${oe.icon} ${oe.name}`,1.4)},L.rerolls>0?{left:L.rerolls,fn:()=>{L.rerolls--,U=p(),j()}}:null);j()}function Dt(c){G="transition",bt(!0),gt("gate"),setTimeout(()=>{L.depth++,L.hp=O.hp,Ae(c.type)},380)}function bt(c){document.getElementById("fade").classList.toggle("on",c)}function yn(c){o.setBoss(null),ke(c.x,c.z,80+L.map.diff*40),Ut(c.x,1.5,c.z,16765002,60,5,.18,1.2);for(const M of me)M.dead||(M.hp=0,be(M,!1));if(L.map.id==="winter"&&L.bossKind==="sheriff"){o.toast("Der Sheriff ist besiegt!<small>Prinz John flieht in den Thronsaal … hinterher!</small>",3.2),setTimeout(()=>{G==="play"&&Dt({type:"boss"})},5500);return}o.toast(L.bossKind==="prince"?"PRINZ JOHN BESIEGT!<small>Sherwood ist frei!</small>":"SIEG!<small>Sammle das Gold ein</small>",3),setTimeout(()=>{G==="play"&&Sn(!0)},5e3)}function Sn(c){if(G==="results")return;G="results",h.clearSticks();const M=L.map,g=Math.round(c?L.gold*1.5:L.gold*.6),p=[];l.ruhm+=g,l.stats.totalGold=(l.stats.totalGold||0)+g,l.stats.kills+=L.kills,l.stats.best=Math.max(l.stats.best||0,L.depth);for(const j of L.rescued)l.companions.includes(j)||(l.companions.push(j),p.push(`Neu im Begleiter-Buch: ${_i.find(oe=>oe.id===j).name}`));if(c&&(l.stats.wins++,!l.beaten[M.id])){l.beaten[M.id]=!0;const j=Wn.indexOf(M);Wn[j+1]&&!l.maps.includes(Wn[j+1].id)&&(l.maps.push(Wn[j+1].id),p.push(`Neue Karte: ${Wn[j+1].name}`)),M.id==="winter"&&!l.bows.includes("master")&&(l.bows.push("master"),p.push("Prinz John ist gestürzt! Robins Meisterbogen freigeschaltet!"))}$s(l);const U=c?`Du bringst ${g} Gold zurück ins Dorf (inkl. Siegesbonus).`:`Der Sheriff hat dich erwischt. ${g} von ${Math.round(L.gold)} Gold konntest du retten.`;setTimeout(()=>{o.results(c,{msg:U,rooms:L.rooms,kills:L.kills,sneak:L.sneak,ruhm:g,unlocks:p},()=>{ca(),Bi()})},c?300:900)}function ca(){ye(),O&&(n.remove(O.model,O.ring),O=null),te&&(n.remove(te.model),te=null),$=null,L=null,G="menu";for(const c of Le)c.x=9999}const Ds=[{id:"smith",x:-4.3,z:-2.2,ry:.35},{id:"tavern",x:4.3,z:-2.2,ry:-.35},{id:"chapel",x:0,z:-5.6,ry:0},{id:"herb",x:-4.6,z:3,ry:.6},{id:"market",x:4.6,z:3,ry:-.6}];let $t=null,Zn=[],ss=[],Jn=null;function fr(c){const M=Xo.filter(g=>g.b===c).reduce((g,p)=>g+(l.meta[p.id]||0),0);return M===0?0:M<=2?1:M<=5?2:3}function On(){$t&&(n.remove($t),$t.traverse(he=>{var Se,Ee;he.geometry&&he.geometry!==an&&((Ee=(Se=he.geometry).dispose)==null||Ee.call(Se))}));for(const he of Zn)he.el.remove();Zn=[],ss=[],$t=new Pn;const c=Wn[0];Uc("camp",1,4242,c,{}).group.children.forEach(he=>{if(he.isInstancedMesh&&(he.name.startsWith("decor")||he.name.startsWith("tree")||he.name.startsWith("bush"))){const Se=he.clone();Se.userData={},$t.add(Se),he.name.startsWith("decor")||Xi(Se)}else(he.isMesh&&he.geometry.type==="PlaneGeometry"||he.isMesh&&!he.isInstancedMesh&&he.geometry.attributes.position.count>5e3)&&$t.add(he)});const g=(he,Se,Ee,vt=0)=>(he.position.set(Se,0,Ee),he.rotation.y=vt,he.traverse(Et=>{Et.isMesh&&!Et.userData.ink&&(Et.castShadow=!0,Et.receiveShadow=!0)}),he.material!==Ho&&Xi(he),$t.add(he),he),p=new Mt(new Ln(3.2,40),$r({color:14200954}));p.rotation.x=-Math.PI/2,p.position.y=.01,p.receiveShadow=!0,$t.add(p);const U=new Mt(Qt("barrel"),an);g(U,0,.2),U.scale.set(1.6,.9,1.6),g(new Mt(Qt("campfire"),an),1.6,1.3);const j=new Mt(Qt("flame"),Ho);g(j,1.6,1.3),j.userData.flame=!0;for(const he of Ds){const Se=fr(he.id),Ee=new Mt(Hg(he.id,Se),an);g(Ee,he.x,he.z,he.ry),Ee.userData.bid=he.id;const vt=wh.find(Gt=>Gt.id===he.id),Et=document.createElement("div");Et.className="lbl blabel",Et.innerHTML=`${vt.icon} ${vt.name}<span class="lv">${Se?"★".repeat(Se):"Ruine"}</span>`,Et.addEventListener("click",Gt=>{Gt.stopPropagation(),Bn(he.id)}),document.getElementById("labels").appendChild(Et),Zn.push({el:Et,x:he.x,y:2.2+Se*.45,z:he.z})}const oe=new Pn;oe.add(new Mt(Qt("torch"),an));const fe=new Mt(new Fi(.9,.22,.05),$r({color:13144152}));fe.position.set(.3,1.05,0),oe.add(fe);const pe=fe.clone();pe.position.set(-.25,.8,0),pe.rotation.y=.5,oe.add(pe),g(oe,0,4.6),oe.userData.bid="map";{const he=document.createElement("div");he.className="lbl blabel",he.innerHTML="🗺️ Wegweiser",he.addEventListener("click",Se=>{Se.stopPropagation(),Bn("map")}),document.getElementById("labels").appendChild(he),Zn.push({el:he,x:0,y:1.8,z:4.6})}const de=Object.values(l.meta).reduce((he,Se)=>he+Se,0),Xe=Math.min(14,2+de);for(let he=0;he<Xe;he++){const Se=Pc(he);Nt(Se),g(Se,(Math.random()-.5)*6,(Math.random()-.5)*5),ss.push({m:Se,tx:0,tz:0,t:0,walk:0})}l.companions.forEach((he,Se)=>{const Ee=qa(he);Nt(Ee),g(Ee,-1.5+Se*.8,1.6),ss.push({m:Ee,tx:0,tz:0,t:Math.random()*3,walk:0,slow:!0})}),n.add($t)}function Is(c){for(const M of ss){if(M.t-=c,M.t<=0){const oe=Ds[Math.floor(Math.random()*Ds.length)];M.tx=oe.x*.6+(Math.random()-.5)*2,M.tz=oe.z*.6+1+(Math.random()-.5)*2,M.t=3+Math.random()*5}const g=M.tx-M.m.position.x,p=M.tz-M.m.position.z,U=Math.hypot(g,p),j=M.m.userData.parts;if(U>.2){const oe=M.slow?.8:1.2;M.m.position.x+=g/U*oe*c,M.m.position.z+=p/U*oe*c,M.m.rotation.y=Wt(M.m.rotation.y,Math.atan2(g,p),c*6),M.walk+=c*7}if(j!=null&&j.legL){const oe=U>.2?Math.sin(M.walk)*.6:0;j.legL.rotation.x=oe,j.legR.rotation.x=-oe,j.armL&&(j.armL.rotation.x=-oe*.6,j.armR.rotation.x=oe*.6)}}$t.traverse(M=>{M.userData.flame&&M.scale.set(1+Math.sin(Qe*13)*.08,1+Math.sin(Qe*17)*.15,1)}),Math.random()<c*10&&Je.push({x:1.6+(Math.random()-.5)*.3,y:.5,z:1.3,vx:0,vy:1.4,vz:0,life:.7,t:0,s:.08,c:16756800});for(const M of Zn){const g=tt(M.x,M.y,M.z),p=(M.el.offsetWidth||120)/2+6;g.x=Math.max(p,Math.min(innerWidth-p,g.x)),M.el.style.transform=`translate(${g.x}px, ${g.y}px) translate(-50%,-100%)`,M.el.style.display=Jn?"none":""}}function ur(){const c=innerWidth/innerHeight,g=Math.max(14,12.2/2/(Math.tan(Ll.degToRad(s.fov/2))*c)),p=Math.sin(Qe*.15)*.6;s.position.set(p,g*.78,g*.62+.5),s.lookAt(0,0,-.4)}function Us(){n.background=new qe(16766632),n.fog.color.set(16766632),n.fog.near=30,n.fog.far=80,r.color.set(16773340),r.groundColor.set(6982218),r.intensity=1.3,a.color.set(16767136),a.intensity=2.4,a.position.set(-7,12,8),a.target.position.set(0,0,0)}function Bi(){G="menu",Jn=null,On(),Us(),$t.visible=!0,o.village(l,{go:()=>{Ss(),Y()},open:Bn})}function Bn(c){Jn=c,Ss(),gt("pick"),o.sheet(l,c,{close:()=>{Jn=null,o.village(l,{go:()=>{Ss(),Y()},open:Bn})},map:M=>{l.map=M,$s(l),Bn(c)},bow:M=>{const g=Ki.find(p=>p.id===M);if(!l.bows.includes(M)){if(l.ruhm<g.cost||(l.meta.smithy||0)<g.r)return;l.ruhm-=g.cost,l.bows.push(M),gt("coin")}l.bow=M,$s(l),Bn(c)},up:M=>{const g=Xo.find(j=>j.id===M),p=l.meta[M]||0;if(p>=g.max)return;const U=g.cost(p);l.ruhm<U||(l.ruhm-=U,l.meta[M]=p+1,gt("gate"),$s(l),On(),Ut(0,1,0,16765002,20,3,.15,.8),Bn(c))}})}function rs(){$t&&($t.visible=!1);for(const c of Zn)c.el.style.display="none";Jn="run"}const Ns=new Tu,Fs=new Fe;let as=null;i.addEventListener("pointerdown",c=>{as=[c.clientX,c.clientY]}),i.addEventListener("pointerup",c=>{if(G!=="menu"||!$t||!$t.visible||Jn||!as||Math.hypot(c.clientX-as[0],c.clientY-as[1])>12)return;Fs.set(c.clientX/innerWidth*2-1,-(c.clientY/innerHeight)*2+1),Ns.setFromCamera(Fs,s);const M=Ns.intersectObjects($t.children,!0);for(const g of M){let p=g.object;for(;p&&!p.userData.bid;)p=p.parent;if(p!=null&&p.userData.bid){Bn(p.userData.bid);return}}});function ha(){Le=[];const c=L.map.weather,M={petals:[16763100,16777215,16296136],pollen:[16773280,16777215],leaves:[14715434,15905850,13127722],snow:[16777215,15397631]}[c];for(let g=0;g<160;g++)Le.push({x:(Math.random()-.5)*30,y:Math.random()*10,z:(Math.random()-.5)*34,s:c==="snow"?.07+Math.random()*.05:c==="leaves"?.1:.06,c:M[g%M.length],ph:Math.random()*Xn,kind:c})}function fa(c){const M=L.stats,g=O;g.inv=Math.max(0,g.inv-c),g.rollCd=Math.max(0,g.rollCd-c),g.smokeCd=Math.max(0,g.smokeCd-c),g.invis=Math.max(0,g.invis-c),g.fireT=Math.max(0,g.fireT-c);let p=h.move.x,U=h.move.y;g.sneaking=h.sneak&&(p||U);let j=M.moveSpeed*(g.sneaking?.5:1)*(M.frenzy&&g.hp<=2?1.2:1);if(h.consume("roll")&&g.rollCd<=0&&g.rollT<=0){const he=Math.hypot(p,U);g.rollDir=he>.1?[p/he,U/he]:[Math.sin(g.face),Math.cos(g.face)],g.rollT=.32,g.rollCd=M.rollCd,gt("roll"),M.smokeRoll&&Ot(g.x,g.z,1.7,2.5,M.smokeDmg),Lt(g.x,.2,g.z,14207136,6,2,.08,.4)}if(h.consume("smoke")&&g.smokeCd<=0){g.smokeCd=M.smokeCd,Ot(g.x,g.z,3.2,5.5,M.smokeDmg),gt("smoke");for(const he of me)he.mode==="alert"&&!he.boss&&Math.hypot(he.x-g.x,he.z-g.z)<3.4&&(he.mode="search",he.searchT=3.5,he.lastX=g.x,he.lastZ=g.z,he.detect=.5)}if(g.rollT>0){if(g.rollT-=c,g.vx=g.rollDir[0]*11,g.vz=g.rollDir[1]*11,g.rollT<=0&&(M.shadowRoll&&(g.invis=M.shadowRoll,g.shadowCrit=!0),M.rollNova)){const he=4+M.rollNova*2;for(let Se=0;Se<he;Se++)$e(g.x,g.z,Se/he*Xn,{mul:.8,crit:!1});gt("shoot")}}else{const he=p*j,Se=U*j;g.vx=bs(g.vx,he,Math.min(1,c*14)),g.vz=bs(g.vz,Se,Math.min(1,c*14))}if([g.x,g.z]=K(g.x+g.vx*c,g.z+g.vz*c,.34),$.cleared&&!$.rewardPending()){for(const he of $.gates)if(he.open&&Math.abs(g.x-he.x)<1.2&&g.z<he.z+1){Dt(he);return}}g.z=Math.max(g.z,-An/2+.6),h.aiming?g.aimFace=Math.atan2(h.aim.x,h.aim.y):Math.hypot(p,U)>.15&&(g.aimFace=Math.atan2(p,U));const oe=Math.hypot(g.vx,g.vz)>.4;if(h.firing&&g.rollT<=0){g.face=g.aimFace;const he=M.fireInterval*(1-(L.momentum||0)*.04*M.momentum);g.fireT<=0&&(nt(),g.fireT=he)}else oe&&(g.face=g.aimFace);g.inBush=z(g.x,g.z),q(),M.bushHeal&&g.inBush&&g.hp<M.maxHp&&(g.bushHealT+=c,g.bushHealT>6&&(g.bushHealT=0,Ne(1)));const fe=g.model.userData.rig,pe=g.parts;g.model.position.set(g.x,0,g.z),g.model.rotation.y=Wt(g.model.rotation.y,g.face,Math.min(1,c*18)),g.walk+=Math.hypot(g.vx,g.vz)*c*2.2;const de=oe?Math.sin(g.walk)*.7:0;pe.legL.rotation.x=de,pe.legR.rotation.x=-de,pe.armR.rotation.x=h.firing?-1.4:-de*.6,pe.armL.rotation.x=h.firing?-1.5:de*.6,fe.position.y=oe?Math.abs(Math.cos(g.walk))*.05:0,fe.rotation.x=g.rollT>0?(.32-g.rollT)/.32*Xn:0,fe.scale.y=g.sneaking?.85:1,fe.position.y-=g.sneaking?.05:0;const Xe=g.inv>0&&g.rollT<=0&&Math.floor(Qe*20)%2?.35:1;g.model.visible=Xe>.5||g.inv<=0,g.mat.transparent=g.invis>0||g.inBush,g.mat.opacity=g.invis>0?.35:g.inBush?.65:1,g.ring.position.set(g.x,.04,g.z),g.ring.material.color.set(g.inBush?8060794:g.sneaking?10473727:16777215)}function Wt(c,M,g){return c+xi(c,M)*g}function Ai(c,M,g,p,U,j,oe,fe){var Xe;const pe=O;return Math.hypot(pe.x-M,pe.z-g)<p&&j?((!pe.hold||pe.hold.key!==c)&&((Xe=pe.hold)!=null&&Xe.el&&o.freeLabel(pe.hold.el),pe.hold={key:c,t:0,el:o.label("ring",""),x:M,z:g}),pe.hold.t+=1/60*(60*A),pe.hold.el.style.setProperty("--p",Math.min(100,pe.hold.t/U*100)),fe&&!pe.hold.shown&&(o.hint(fe,1.2),pe.hold.shown=!0),pe.hold.t>=U&&(o.freeLabel(pe.hold.el),pe.hold=null,oe()),!0):(pe.hold&&pe.hold.key===c&&(o.freeLabel(pe.hold.el),pe.hold=null),!1)}let A=.016;function q(){let c=!1;for(const M of $.special)M.done||(M.kind==="chest"&&(c=Ai("chest",M.x,M.z,1.5,.7,$.cleared,()=>{M.done=!0,M.mesh.rotation.x=-.4,ke(M.x,M.z+.8,25+L.depth*4),Ut(M.x,1,M.z,16765002,30,3),ze("Schatztruhe!","rare")},"Truhe öffnen…")||c),M.kind==="campfire"&&(c=Ai("fire",M.x,M.z,1.8,.6,!0,()=>{M.done=!0,Q()},"Am Feuer rasten…")||c),M.kind==="pedestal"&&(c=Ai("ped"+M.slot,M.x,M.z+.2,1,.8,L.gold>=M.item.cost,()=>ne(M),L.gold>=M.item.cost?"Kaufen…":"Zu wenig Gold")||c),M.kind==="prisoner"&&(c=Ai("pris",M.x,M.z,1.6,1,$.cleared,()=>J(M),"Befreien…")||c));for(const M of me)if(!(M.robbed||M.mode==="alert"||M.boss||M.kind==="hound"||Math.hypot(O.x-M.x,O.z-M.z)>1.25||!(Math.abs(xi(M.face,ln(M.x,M.z,O.x,O.z)))>1.7||M.mode==="sleep"))&&(c=Ai("rob"+me.indexOf(M),M.x,M.z,1.25,.65,!0,()=>{M.robbed=!0;const U=Math.round(M.purse*2*L.stats.goldMul);L.gold+=U,wt(M.x,2,M.z,`GEKLAUT +${U}`,"dmg crit",1),gt("coin"),gt("sneak"),Ut(M.x,1.3,M.z,16765002,14,2),L.stolen=(L.stolen||0)+1},"Geldbeutel klauen…")||c,c))break;!c&&O.hold&&(o.freeLabel(O.hold.el),O.hold=null)}function ne(c){L.gold<c.item.cost||(L.gold-=c.item.cost,gt("coin"),c.done=!0,n.remove(c.mesh),o.freeLabel(c.label),c.item.kind==="heal"?Ne(2):(L.levels[c.item.boon.id]=(L.levels[c.item.boon.id]||0)+1,Me(),gt("pick"),o.toast(`${c.item.boon.icon} ${c.item.boon.name}`,1.4)))}function J(c){c.done=!0,Ut(c.x,1.2,c.z,16777215,30,3);const M=c.mesh.userData.parts;if(M!=null&&M.armL&&(M.armL.rotation.z=0,M.armR.rotation.z=0),c.companion){const g=_i.find(p=>p.id===c.companion);L.rescued.push(c.companion),L.companion=c.companion,n.remove(c.mesh),te=ee(c.companion),te.x=c.x,te.z=c.z,Me(),o.toast(`${g.icon} ${g.name} schliesst sich an!<small>Begleitet dich für den Rest dieses Raubzugs</small>`,2.8)}else o.toast("Dorfbewohner befreit!<small>+40 Gold zum Dank</small>",2),L.gold+=40;setTimeout(()=>ze("Dank der Befreiten","common"),900)}function Q(){G="cards",h.clearSticks(),o.choice("Rast am Feuer","Wähle eins",[{label:"❤ Heilen (+3 Herzen)",fn:()=>{o.close(),G="play",Ne(3)}},{label:"✨ Segen verbessern",alt:!0,disabled:!Object.keys(L.levels).length,fn:()=>{const c=la.filter(p=>L.levels[p.id]&&L.levels[p.id]<p.max).slice(0,12);if(!c.length){o.close(),G="play",Ne(3);return}const M=si(Math.random()*1e9|0),g=c.sort(()=>M()-.5).slice(0,3);o.cards("Segen verbessern",g,L.levels,p=>{L.levels[p.id]++,Me(),gt("pick"),o.close(),G="play"})}}])}function Re(c){const M=O,g=M.invis>0||S(M.x,M.z);for(const p of me){if(p.dead||(p.flash=Math.max(0,p.flash-c),p.cd=Math.max(0,p.cd-c),p.mark=Math.max(0,p.mark-c),p.burn>0&&(p.burn-=c,p.burnTick=(p.burnTick||0)+c,p.burnTick>.5&&(p.burnTick=0,ae(p,p.burnDps*.5,{dot:!0}),Ut(p.x,1.2,p.z,16742954,3,1.2,.1))),p.poisonT>0?(p.poisonT-=c,p.poTick=(p.poTick||0)+c,p.poTick>.6&&(p.poTick=0,ae(p,p.poison*.35,{dot:!0}),Ut(p.x,1.2,p.z,9109338,2,1,.08))):p.poison=0,p.dead))continue;for(const Ee of ce)Ee.poison&&Ee.t<Ee.dur&&Math.hypot(Ee.x-p.x,Ee.z-p.z)<Ee.r&&(p.smokeTick=(p.smokeTick||0)+c,p.smokeTick>.7&&(p.smokeTick=0,ae(p,.5*Ee.poison,{dot:!0})));if(p.dead)continue;p.slowT=Math.max(0,p.slowT-c);let U=p.slowT>0?1-p.slowF:1;(te==null?void 0:te.id)==="alan"&&Math.hypot(te.x-p.x,te.z-p.z)<4&&(U*=.75);const j=p.speed*U,oe=Math.hypot(M.x-p.x,M.z-p.z),fe=ln(p.x,p.z,M.x,M.z);let pe=0,de=0;if(p.alertDelay>0&&(p.alertDelay-=c,p.alertDelay<=0&&(p.alertDelay=0,ve(p,!1))),p.mode!=="alert"&&p.mode!=="boss"){let Ee=!1;if(!g){const vt=ge(p)*(p.mode==="sleep"?.3:1)*(L.companion==="marian"?.9:1),Et=Math.abs(xi(p.face,fe))<.62||oe<1.1,Gt=M.inBush&&oe>1.4;if(oe<vt&&Et&&!Gt&&St(p.x,p.z,M.x,M.z)){Ee=!0;const mn=(1+3.2*(1-oe/vt))*(M.sneaking?.5:1)*L.stats.detectMul*(1+L.map.diff*.12)*(p.mode==="sleep"?.4:1);p.detect+=mn*c}!M.sneaking&&oe<2.4&&Math.hypot(M.vx,M.vz)>3&&(p.detect+=c*.9,p.mode==="sleep"&&(p.mode="idle"))}if(Ee||(p.detect=Math.max(0,p.detect-c*.25)),p.detect>=1)ve(p);else if(p.detect>.3&&p.mode!=="sleep")p.iconKind!=="sus"&&(re(p,"sus"),gt("suspect")),p.face=Wt(p.face,fe,c*3);else if(p.iconKind==="sus"&&re(p,""),p.mode==="sleep")p.iconKind!=="zz"&&re(p,"zz");else if(p.mode==="search"){if(p.searchT-=c,Math.hypot(p.lastX-p.x,p.lastZ-p.z)>.6){const Et=ln(p.x,p.z,p.lastX,p.lastZ);pe=Math.sin(Et)*j*.6,de=Math.cos(Et)*j*.6,p.face=Wt(p.face,Et,c*6)}else p.face+=c*2.2;p.searchT<=0&&(p.mode="idle",p.baseFace=p.face)}else if(p.mode==="patrol"&&p.path){const vt=p.path[p.pi],Et=Math.hypot(vt.x-p.x,vt.z-p.z);if(p.wait>0)p.wait-=c,p.face+=Math.sin(Qe*1.3+p.walk)*c*.8;else if(Et<.3)p.pi=(p.pi+1)%p.path.length,p.wait=1.4;else{const Gt=ln(p.x,p.z,vt.x,vt.z);pe=Math.sin(Gt)*j*.42,de=Math.cos(Gt)*j*.42,p.face=Wt(p.face,Gt,c*5)}}else p.lookT+=c,p.face=p.baseFace+Math.sin(p.lookT*.6)*.9}else if(p.boss){const Ee=Oe(p,c,oe,fe,j);pe=Ee[0],de=Ee[1]}else if(p.mode==="alert"){g&&oe>2?(p.lostT=(p.lostT||0)+c,p.lostT>1.5&&(p.mode="search",p.searchT=4,p.lastX=M.x,p.lastZ=M.z,p.lostT=0,p.detect=.6)):p.lostT=0;const Ee=Te(p,c,oe,fe,j);pe=Ee[0],de=Ee[1]}for(const Ee of me)if(Ee!==p&&!Ee.dead){const vt=p.x-Ee.x,Et=p.z-Ee.z,Gt=Math.hypot(vt,Et),mn=p.r+Ee.r;Gt<mn&&Gt>1e-4&&(pe+=vt/Gt*(mn-Gt)*6,de+=Et/Gt*(mn-Gt)*6)}p.kbx*=Math.pow(.002,c),p.kbz*=Math.pow(.002,c);const Xe=p.x,he=p.z;[p.x,p.z]=K(p.x+(pe+p.kbx)*c,p.z+(de+p.kbz)*c,p.r);const Se=Math.hypot(p.x-Xe,p.z-he)/Math.max(c,1e-4);if(p.model.position.set(p.x,0,p.z),p.model.rotation.y=Wt(p.model.rotation.y,p.face,Math.min(1,c*12)),p.walk+=Se*c*2.6,Ue(p,Se>.3),p.mat.emissive.setRGB(p.flash>0?1:p.burn>0?.25:0,p.flash>0?1:p.poisonT>0?.18:p.burn>0?.08:0,p.flash>0?1:p.slowT>0?.3:0),p.cone){const Ee=ge(p)*(p.mode==="sleep"?.3:1);p.cone.position.set(p.x,.03,p.z),p.cone.rotation.y=p.face,p.cone.scale.setScalar(Ee),p.cone.material.color.setRGB(1,1-p.detect*.8,1-p.detect),p.cone.material.opacity=.1+p.detect*.22,p.cone.visible=p.mode!=="sleep"}if(p.icon){const Ee=tt(p.x,p.boss?3.6:2.2,p.z);p.icon.style.transform=`translate(${Ee.x}px, ${Ee.y}px) translate(-50%,-100%)`,p.iconT>0&&(p.iconT-=c)<=0&&p.iconKind==="alert"&&re(p,"")}}me=me.filter(p=>!p.dead),!$.cleared&&me.length===0&&G==="play"&&$.type!=="boss"&&We(!1)}function Ue(c,M,g){const p=c.parts;if(!p)return;const U=M?Math.sin(c.walk)*.7:0;if(p.legL2){p.legL.rotation.x=U,p.legR.rotation.x=-U,p.legL2.rotation.x=-U,p.legR2.rotation.x=U,p.tail&&(p.tail.rotation.y=Math.sin(Qe*12)*.5);return}p.legL.rotation.x=U,p.legR.rotation.x=-U;const j=c.act==="windup"||c.act==="aim"||c.act==="bwind";p.armR.rotation.x=j?-2.4:c.act==="lunge"||c.act==="swing"?-1.2:-U*.5,p.armL.rotation.x=c.kind==="knight"?-.9:j?-1.4:U*.5,c.mode==="sleep"?(c.model.userData.rig.rotation.z=1.35,c.model.userData.rig.position.y=.25):(c.model.userData.rig.rotation.z=0,c.model.userData.rig.position.y=M?Math.abs(Math.cos(c.walk))*.05:0)}function Te(c,M,g,p,U){let j=0,oe=0;const fe=O,pe=(de=1)=>{j=Math.sin(p)*U*de,oe=Math.cos(p)*U*de,c.face=Wt(c.face,p,M*8)};if(c.actT-=M,c.kind==="guard"||c.kind==="hound"){const de=c.kind==="hound"?1.2:1.7;if(c.act==="windup")c.face=Wt(c.face,p,M*4),c.actT<=0&&(c.act="lunge",c.actT=c.kind==="hound"?.16:.22,c.hitThisLunge=!1,gt("swing"));else if(c.act==="lunge"){const Xe=c.kind==="hound"?10:8;j=Math.sin(c.face)*Xe,oe=Math.cos(c.face)*Xe,!c.hitThisLunge&&g<c.r+.55&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(c.act="recover",c.actT=c.kind==="hound"?.5:.6)}else c.act==="recover"?(c.kind==="hound"&&(j=-Math.sin(p)*U*.5,oe=-Math.cos(p)*U*.5),c.actT<=0&&(c.act="chase")):(pe(),g<de&&c.cd<=0&&(c.act="windup",c.actT=c.kind==="hound"?.25:.45,c.cd=1.1))}else if(c.kind==="crossbow")if(c.act==="aim")c.face=Wt(c.face,p,M*(c.actT>.25?8:.5)),c.aimLine||(c.aimLine=new Mt(new bn(.06,1),new Un({color:16726570,transparent:!0,opacity:.5,depthWrite:!1})),c.aimLine.geometry.rotateX(-Math.PI/2),c.aimLine.geometry.translate(0,0,.5),n.add(c.aimLine)),c.aimLine.position.set(c.x,.9,c.z),c.aimLine.rotation.y=c.face,c.aimLine.scale.z=14,c.aimLine.material.opacity=c.actT<.25?.9:.35,c.actT<=0&&(n.remove(c.aimLine),c.aimLine=null,at.push({x:c.x+Math.sin(c.face)*.5,z:c.z+Math.cos(c.face)*.5,vx:Math.sin(c.face)*12,vz:Math.cos(c.face)*12,life:1.6,src:c}),gt("bolt"),c.act="reload",c.actT=1.6);else{c.aimLine&&(n.remove(c.aimLine),c.aimLine=null);const de=g<4?-1:g>8?1:0,Xe=Math.sin(Qe*.7+c.walk)>0?1:-1;j=Math.sin(p)*U*de+Math.cos(p)*U*.4*Xe,oe=Math.cos(p)*U*de-Math.sin(p)*U*.4*Xe,c.face=Wt(c.face,p,M*6),c.act==="reload"&&c.actT>0||g<11&&St(c.x,c.z,fe.x,fe.z)&&c.cd<=0&&(c.act="aim",c.actT=.85,c.cd=.3)}else c.kind==="knight"&&(c.act==="stun"?c.actT<=0&&(c.act="chase"):c.act==="windup"?(c.face=Wt(c.face,p,M*3),c.actT<=0&&(c.act="swing",c.actT=.2,gt("swing"),g<2.2&&Math.abs(xi(c.face,p))<1.1&&xe(1,c.x,c.z,c))):c.act==="swing"?c.actT<=0&&(c.act="chase",c.cd=1.2):c.act==="cwind"?(c.face=Wt(c.face,p,M*5),c.actT<=0&&(c.act="charge",c.actT=.55,c.hitThisLunge=!1,gt("swing"))):c.act==="charge"?(j=Math.sin(c.face)*10,oe=Math.cos(c.face)*10,!c.hitThisLunge&&g<c.r+.5&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(c.act="stun",c.actT=1,wt(c.x,2.2,c.z,"BENOMMEN","dmg block",.8))):(pe(.9),g<2&&c.cd<=0?(c.act="windup",c.actT=.6):g>4&&g<9&&c.cd<=0&&Math.random()<M*.4&&(c.act="cwind",c.actT=.7,c.cd=4)));return[j,oe]}function Oe(c,M,g,p,U){let j=0,oe=0;const fe=c.boss;c.barShown||(c.barShown=!0),o.setBoss(fe.name,c.hp/c.maxHp),c.phase===1&&c.hp<c.maxHp*.5&&(c.phase=2,c.speed*=1.2,o.toast("Er wird wütend!",1.4),je=.5),c.actT-=M;const pe=()=>{const Xe=fe.attacks.filter(Se=>Se!==c.lastAtk&&!(Se.startsWith("summon")&&(me.length>3||c.summons>=(c.phase===2?3:1)))),he=Xe[Math.floor(Math.random()*Xe.length)];return c.lastAtk=he,he};if(c.act==="idle"||c.act==="chase")return j=Math.sin(p)*U,oe=Math.cos(p)*U,c.face=Wt(c.face,p,M*6),c.actT<=0&&(c.cur=pe(),c.act="bwind",c.step=0,c.actT=c.cur==="combo"?.1:.75,c.cur==="dash"&&(c.dashDir=p)),[j,oe];const de=()=>{c.act="chase",c.actT=c.phase===2?1:1.6};if(c.cur==="combo")c.act==="bwind"?(j=Math.sin(p)*U*1.3,oe=Math.cos(p)*U*1.3,c.face=Wt(c.face,p,M*8),(g<2.6||c.actT<-2)&&(c.act="swingw",c.actT=.42)):c.act==="swingw"&&(c.face=Wt(c.face,p,M*3),c.actT<=0&&(gt("swing"),Lt(c.x+Math.sin(c.face)*1.6,.8,c.z+Math.cos(c.face)*1.6,16777215,8,3),g<3&&Math.abs(xi(c.face,p))<1.2&&xe(1,c.x,c.z,c),c.step++,c.step<(c.phase===2?3:2)?(c.act="swingw",c.actT=.38):de()));else if(c.cur==="dash")c.tele||(c.tele=new Mt(new bn(1.4,1),new Un({color:16726570,transparent:!0,opacity:.35,depthWrite:!1})),c.tele.geometry.rotateX(-Math.PI/2),c.tele.geometry.translate(0,0,.5),n.add(c.tele)),c.act==="bwind"?(c.dashDir=Wt(c.dashDir,p,M*2),c.face=c.dashDir,c.tele.position.set(c.x,.05,c.z),c.tele.rotation.y=c.dashDir,c.tele.scale.z=9,c.actT<=0&&(c.act="dashing",c.actT=.5,c.hitThisLunge=!1,gt("swing"))):c.act==="dashing"?(j=Math.sin(c.dashDir)*16,oe=Math.cos(c.dashDir)*16,!c.hitThisLunge&&g<1.4&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(n.remove(c.tele),c.tele=null,c.act="stun",c.actT=.7)):c.act==="stun"&&c.actT<=0&&de();else if(c.cur==="volley"||c.cur==="spear"){if(c.face=Wt(c.face,p,M*5),c.actT<=0){const Xe=c.cur==="spear"?3:c.phase===2?13:9,he=c.cur==="spear"?.25:1.6;for(let Se=0;Se<Xe;Se++){const Ee=c.face+(Se-(Xe-1)/2)*(he/Math.max(1,Xe-1));at.push({x:c.x+Math.sin(Ee),z:c.z+Math.cos(Ee),vx:Math.sin(Ee)*(c.cur==="spear"?15:9),vz:Math.cos(Ee)*(c.cur==="spear"?15:9),life:2,src:c,big:c.cur==="spear"})}gt("bolt"),c.step++,c.cur==="volley"&&c.step<(c.phase===2?2:1)?c.actT=.6:de()}}else if(c.cur==="coinbombs"){if(c.act==="bwind"&&c.actT<=0){const Xe=c.phase===2?7:5;for(let he=0;he<Xe;he++){const Se=Math.random()*Xn,Ee=he===0?0:1+Math.random()*3.5,vt=ni(O.x+Math.cos(Se)*Ee,-$n/2+1,$n/2-1),Et=ni(O.z+Math.sin(Se)*Ee,-An/2+1,An/2-1),Gt=new Mt(k,new Un({color:16756768,transparent:!0,opacity:.35,depthWrite:!1}));Gt.position.set(vt,.05,Et),Gt.scale.setScalar(1.5),n.add(Gt),De.push({x:vt,z:Et,t:0,dur:1.2+he*.08,r:1.5,mesh:Gt,sx:c.x,sz:c.z})}de()}}else if(c.cur.startsWith("summon")&&c.actT<=0){c.summons++;const Xe=c.cur==="summonHounds"?"hound":c.cur==="summonKnights"?"knight":"guard",he=Xe==="knight"?1:2;for(let Se=0;Se<he;Se++){const Ee=(Se-.5)*6,vt=-An/2+2;se({kind:Xe,x:Ee,z:vt,mode:"alert",face:0},{alert:!0}),Ut(Ee,1,vt,16777215,12,2)}o.hint(`${fe.name} ruft Verstärkung!`,1.5),de()}return[j,oe]}function Ge(c){var g;const M=L.stats;for(const p of Pe){if(M.homing&&!p.knife){let fe=null,pe=6;for(const de of me){if(p.hits.has(de))continue;const Xe=Math.hypot(de.x-p.x,de.z-p.z);Xe<pe&&Math.abs(xi(p.dir,ln(p.x,p.z,de.x,de.z)))<1.2&&(pe=Xe,fe=de)}if(fe){p.dir=Wt(p.dir,ln(p.x,p.z,fe.x,fe.z),Math.min(1,c*3*M.homing));const de=Math.hypot(p.vx,p.vz);p.vx=Math.sin(p.dir)*de,p.vz=Math.cos(p.dir)*de}}const U=p.x+p.vx*c,j=p.z+p.vz*c;p.dist+=Math.hypot(p.vx,p.vz)*c,p.life-=c;let oe=!1;for(const fe of $.colliders)if(fe.arrows&&!fe.low&&Zt(p.x,p.z,U,j,fe)){oe=!0;break}if(oe){p.life=-1,Lt(U,p.y,j,13144152,3,1.5,.05,.3);continue}for(const fe of me){if(fe.dead||p.hits.has(fe))continue;const pe=fe.r+.12*p.scale,de=U-p.x,Xe=j-p.z,he=de*de+Xe*Xe||1,Se=ni(((fe.x-p.x)*de+(fe.z-p.z)*Xe)/he,0,1);if(Math.hypot(p.x+de*Se-fe.x,p.z+Xe*Se-fe.z)>pe)continue;p.hits.add(fe);let Ee=p.dmg*(M.overdraw&&!p.comp?1+Math.min(1,p.dist/8)*.6*M.overdraw:1);const vt=ae(fe,Ee,{crit:p.crit,dir:p.dir});if(vt!==!1&&!p.knife&&!p.comp&&rt(fe,p),vt===!1){p.life=-1;break}if(p.ric>0){let Et=null,Gt=6;for(const mn of me){if(mn===fe||mn.dead||p.hits.has(mn))continue;const yl=Math.hypot(mn.x-fe.x,mn.z-fe.z);yl<Gt&&(Gt=yl,Et=mn)}if(Et){p.ric--,p.dir=ln(fe.x,fe.z,Et.x,Et.z);const mn=Math.hypot(p.vx,p.vz);p.vx=Math.sin(p.dir)*mn,p.vz=Math.cos(p.dir)*mn,p.life=Math.max(p.life,.5),p.x=fe.x,p.z=fe.z;break}}if(p.pierce>0){p.pierce--;continue}p.life=-1;break}p.life>0&&(p.x=U,p.z=j)}Pe=Pe.filter(p=>p.life>0);for(const p of at){p.x+=p.vx*c,p.z+=p.vz*c,p.life-=c;for(const U of $.colliders)if(U.arrows&&!U.low&&!U.border&&(U.kind==="circle"?Math.hypot(p.x-U.x,p.z-U.z)<U.r:p.x>U.x0&&p.x<U.x1&&p.z>U.z0&&p.z<U.z1)){p.life=-1,Lt(p.x,.9,p.z,9080988,3,1.5,.05,.3);break}p.life>0&&Math.hypot(p.x-O.x,p.z-O.z)<(p.big?.6:.42)&&(p.life=-1,xe(1,p.x-p.vx*.05,p.z-p.vz*.05,(g=p.src)!=null&&g.dead?null:p.src)),(Math.abs(p.x)>$n/2+1||Math.abs(p.z)>An/2+1)&&(p.life=-1)}at=at.filter(p=>p.life>0);for(const p of De){p.t+=c;const U=p.t/p.dur;p.mesh.material.opacity=.25+U*.45,p.mesh.scale.setScalar(p.r*(.4+.6*Math.min(1,U*1.5))),p.t>=p.dur&&(p.done=!0,n.remove(p.mesh),gt("boom"),Lt(p.x,.3,p.z,16765002,14,4,.1,.6),Ut(p.x,.4,p.z,16752672,14,3,.2,.4),je=Math.max(je,.2),Math.hypot(O.x-p.x,O.z-p.z)<p.r&&xe(1,p.x,p.z))}De=De.filter(p=>!p.done)}function rt(c,M){const g=L.stats;if(g.fire&&(c.burn=3,c.burnDps=g.fire+1),g.frost&&(c.slowT=2,c.slowF=.25+.15*g.frost),g.poison&&(c.poison=Math.min(12,c.poison+g.poison),c.poisonT=4),g.blast){const p=1+.4*g.blast;Ut(c.x,.8,c.z,16752704,10,3,.16,.35),Lt(c.x,.6,c.z,16765056,6,3,.08,.4);for(const U of me)U!==c&&!U.dead&&Math.hypot(U.x-c.x,U.z-c.z)<p&&ae(U,M.dmg*.6,{dot:!0})}if(g.spark&&Math.random()<.15*g.spark){let p=c;const U=new Set([c]);for(let j=0;j<3;j++){let oe=null,fe=4.5;for(const pe of me){if(U.has(pe)||pe.dead)continue;const de=Math.hypot(pe.x-p.x,pe.z-p.z);de<fe&&(fe=de,oe=pe)}if(!oe)break;U.add(oe);for(let pe=0;pe<=8;pe++)Je.push({x:bs(p.x,oe.x,pe/8),y:1.1+Math.random()*.2,z:bs(p.z,oe.z,pe/8),vx:0,vy:0,vz:0,life:.25,t:0,s:.1,c:11065599});ae(oe,M.dmg*1.5,{dot:!0}),p=oe}}}function ot(c,M,g){let p=null,U=g;for(const j of me){if(j.dead)continue;const oe=Math.hypot(j.x-c,j.z-M);oe<U&&(U=oe,p=j)}return p}function Be(c){const M=te;if(!M)return;const g=L.stats.compLevel;M.cd-=c;const p=ot(O.x,O.z,7),U=p&&(p.mode==="alert"||["john","wolf"].includes(M.id)&&p.mode==="alert");let j=O.x+Math.cos(O.face)*1.1,oe=O.z-Math.sin(O.face)*1.1+.2;const fe=M.id==="john"||M.id==="wolf";fe&&U&&(j=p.x,oe=p.z);const pe=Math.hypot(j-M.x,oe-M.z),de=(fe?M.id==="wolf"?7:5:5.5)*(pe>4?1.6:1);let Xe=!1;if(pe>(fe&&U?p.r+.6:.6)){const Se=ln(M.x,M.z,j,oe);[M.x,M.z]=K(M.x+Math.sin(Se)*de*c,M.z+Math.cos(Se)*de*c,.3),M.face=Wt(M.face,Se,c*8),Xe=!0}Math.hypot(O.x-M.x,O.z-M.z)>12&&(M.x=O.x,M.z=O.z+1);const he=M.parts;if(M.id==="john"||M.id==="wolf")U&&Math.hypot(p.x-M.x,p.z-M.z)<p.r+.9&&M.cd<=0&&(M.cd=M.id==="wolf"?.7:1.1,M.swing=.25,ae(p,(M.id==="wolf"?1.5:2)+g,{dir:M.face,kbForce:M.id==="john"?6:2,dot:!1}),gt("swing"));else if(M.id==="marian"||M.id==="will"){const Se=ot(M.x,M.z,M.id==="marian"?9:7);if(Se&&Se.mode==="alert"&&M.cd<=0&&St(M.x,M.z,Se.x,Se.z)){M.cd=M.id==="marian"?Math.max(.7,1.7-.2*g):Math.max(.5,1.4-.2*g);const Ee=ln(M.x,M.z,Se.x,Se.z);M.face=Ee,Pe.push({x:M.x,z:M.z,y:.9,dir:Ee,vx:Math.sin(Ee)*16,vz:Math.cos(Ee)*16,life:.8,dmg:M.id==="marian"?1.4+.5*g:1+.5*g,crit:!1,pierce:0,ric:0,hits:new Set,dist:0,scale:M.id==="will"?.6:.9,knife:M.id==="will",comp:!0,trail:new qe(M.id==="marian"?10475775:16738922)}),M.id==="marian"&&(Se.mark=4),M.swing=.2}}else if(M.id==="hamster"){const Se=ot(M.x,M.z,3.8);if(Se&&Se.mode==="alert"&&M.cd<=0&&(M.cd=Math.max(1.2,3.2-.4*g),M.breath=.6,M.face=ln(M.x,M.z,Se.x,Se.z)),M.breath>0){M.breath-=c;for(let Ee=0;Ee<3;Ee++){const vt=M.face+(Math.random()-.5)*.6,Et=4+Math.random()*3;Je.push({x:M.x+Math.sin(M.face)*.3,y:.45,z:M.z+Math.cos(M.face)*.3,vx:Math.sin(vt)*Et,vy:.5,vz:Math.cos(vt)*Et,life:.4,t:0,s:.14,c:Math.random()<.5?16742954:16765002})}if(M.fireTick=(M.fireTick||0)+c,M.fireTick>.15){M.fireTick=0;for(const Ee of me)Math.hypot(Ee.x-M.x,Ee.z-M.z)<3&&Math.abs(xi(M.face,ln(M.x,M.z,Ee.x,Ee.z)))<.5&&(ae(Ee,.35+.25*g,{dot:!0}),Ee.burn=2,Ee.burnDps=1+g*.5)}}}else M.id==="tuck"?(M.t+=c,M.t>Math.max(14,34-5*g)&&O.hp<L.stats.maxHp&&(M.t=0,Ne(1),M.swing=.4)):M.id==="alan"&&Math.random()<c*3&&Je.push({x:M.x+(Math.random()-.5)*.6,y:1.4,z:M.z,vx:Math.random()-.5,vy:1.2,vz:0,life:.9,t:0,s:.09,c:15251711});if(M.swing=Math.max(0,M.swing-c),M.model.position.set(M.x,0,M.z),M.model.rotation.y=Wt(M.model.rotation.y,M.face,Math.min(1,c*10)),M.walk+=(Xe?de:0)*c*2.4,he){const Se=Xe?Math.sin(M.walk)*.7:0;he.legL2?(he.legL.rotation.x=Se,he.legR.rotation.x=-Se,he.legL2.rotation.x=-Se,he.legR2.rotation.x=Se):(he.legL.rotation.x=Se,he.legR.rotation.x=-Se,he.armR&&(he.armR.rotation.x=M.swing>0?-2:-Se*.5),he.armL&&(he.armL.rotation.x=Se*.5))}M.model.userData.small&&(M.model.userData.rig.position.y=Xe?Math.abs(Math.sin(M.walk*1.5))*.12:0)}let _t=0;function Xt(c){const M=L.stats.arrowRain;if(M&&(_t+=c,_t>5-M)){const g=me.filter(fe=>fe.mode==="alert"&&!fe.dead);if(!g.length)return;_t=0;const p=g[Math.floor(Math.random()*g.length)],U=p.x,j=p.z,oe=new Mt(k,new Un({color:16777215,transparent:!0,opacity:.25,depthWrite:!1}));oe.position.set(U,.05,j),oe.scale.setScalar(1.4),n.add(oe),setTimeout(()=>{if(n.remove(oe),!!L){for(let fe=0;fe<10;fe++)Je.push({x:U+(Math.random()-.5)*2,y:3+Math.random(),z:j+(Math.random()-.5)*2,vx:0,vy:-14,vz:0,life:.22,t:0,s:.07,c:16773312});for(const fe of me)Math.hypot(fe.x-U,fe.z-j)<1.5&&ae(fe,L.stats.dmg*2,{dot:!0});gt("hit")}},500)}}function Ft(c){const M=L.stats;for(const g of ie){g.t+=c,g.kind!=="orb"?(g.vy-=18*c,g.y+=g.vy*c,g.y<.25&&(g.y=.25,g.vy=Math.abs(g.vy)*.35,g.vx*=.6,g.vz*=.6),g.x+=g.vx*c,g.z+=g.vz*c,g.vx*=.97,g.vz*=.97):g.y=1+Math.sin(g.t*3)*.15;const p=Math.hypot(O.x-g.x,O.z-g.z),U=g.kind==="coin"?M.magnet:g.kind==="heart"?1.2:0;if(g.t>.45&&p<U){const j=ln(g.x,g.z,O.x,O.z),oe=9;g.x+=Math.sin(j)*oe*c,g.z+=Math.cos(j)*oe*c}(te==null?void 0:te.id)==="much"&&g.kind==="coin"&&g.t>.6&&Math.hypot(te.x-g.x,te.z-g.z)<1.2&&(g.x=O.x,g.z=O.z),p<(g.kind==="orb"?.9:.55)&&g.t>.3&&(g.kind==="coin"?(L.gold+=g.value,gt("coin"),g.done=!0):g.kind==="heart"?O.hp<M.maxHp&&(Ne(1),g.done=!0):g.kind==="orb"&&(g.done=!0,ze(g.elite?"Elite-Segen":"Wähle einen Segen",g.elite?"rare":"common"))),g.mesh.position.set(g.x,g.y,g.z),g.mesh.rotation.y=g.t*3,g.done&&n.remove(g.mesh)}ie=ie.filter(g=>!g.done)}function Tt(c){let M=0;for(const g of Pe)H.set(0,g.dir,0),F.setFromEuler(H),D.setScalar(g.scale*(g.knife?.7:1)),T.set(g.x,g.y,g.z),X.compose(T,F,D),f.setMatrixAt(M++,X),Math.random()<.7&&Je.length<380&&Je.push({x:g.x-Math.sin(g.dir)*.4,y:g.y,z:g.z-Math.cos(g.dir)*.4,vx:0,vy:0,vz:0,life:.18,t:0,s:.07*g.scale,c:g.trail.getHex()});f.count=M,f.instanceMatrix.needsUpdate=!0,M=0;for(const g of at)H.set(0,Math.atan2(g.vx,g.vz),0),F.setFromEuler(H),D.setScalar(g.big?2.2:1),T.set(g.x,.9,g.z),X.compose(T,F,D),u.setMatrixAt(M++,X),Math.random()<.5&&Je.length<380&&Je.push({x:g.x,y:.9,z:g.z,vx:0,vy:0,vz:0,life:.15,t:0,s:.07,c:16738890});u.count=M,u.instanceMatrix.needsUpdate=!0,M=0;for(const g of st){if(g.t+=c,g.t>g.life)continue;g.vy-=g.g*c,g.x+=g.vx*c,g.y+=g.vy*c,g.z+=g.vz*c,g.y<g.s/2&&(g.y=g.s/2,g.vy*=-.3,g.vx*=.7,g.vz*=.7);const p=1-Math.max(0,(g.t-g.life*.6)/(g.life*.4));H.set(g.t*5,g.t*3,0),F.setFromEuler(H),D.setScalar(g.s*p),T.set(g.x,g.y,g.z),X.compose(T,F,D),_.setMatrixAt(M,X),B.set(g.c),_.setColorAt(M,B),M++}st=st.filter(g=>g.t<=g.life),_.count=M,_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),M=0;for(const g of Je){if(g.t+=c,g.t>g.life)continue;g.x+=g.vx*c,g.y+=g.vy*c,g.z+=g.vz*c;const p=1-g.t/g.life;F.identity(),D.setScalar(g.s*(.4+p*.6)),T.set(g.x,g.y,g.z),X.compose(T,F,D),w.setMatrixAt(M,X),B.set(g.c).multiplyScalar(p),w.setColorAt(M,B),M++}Je=Je.filter(g=>g.t<=g.life),w.count=M,w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),M=0;for(const g of ce){g.t+=c;const p=g.t<.3?g.t/.3:g.t>g.dur-.8?Math.max(0,(g.dur-g.t)/.8):1;for(const[U,j,oe]of g.seeds){if(M>=255)break;const fe=g.x+Math.cos(U+g.t*.3)*j*g.r*.85,pe=g.z+Math.sin(U+g.t*.3)*j*g.r*.85;H.set(g.t+U,U,0),F.setFromEuler(H),D.setScalar((.35+oe*.4)*p*(g.r/3)*1.15+.01),T.set(fe,.4+oe*1.2+Math.sin(g.t*2+U)*.1,pe),X.compose(T,F,D),E.setMatrixAt(M++,X)}I.color.set(g.poison?13166776:14673130)}ce=ce.filter(g=>g.t<g.dur),E.count=M,E.instanceMatrix.needsUpdate=!0,M=0;for(const g of Le){if(g.x>999)continue;g.ph+=c;const p=g.kind==="snow"?1.2:g.kind==="pollen"?.25:.9;g.y-=p*c,g.x+=Math.sin(g.ph*1.3)*c*(g.kind==="pollen"?.3:.8)+c*.3,g.z+=Math.cos(g.ph)*c*.3,g.y<0&&(g.y=9+Math.random()*2,g.x=ut.x+(Math.random()-.5)*26,g.z=ut.z+(Math.random()-.5)*30),H.set(g.ph*2,g.ph,0),F.setFromEuler(H),D.set(g.s,g.kind==="leaves"||g.kind==="petals"?g.s*.3:g.s,g.s),T.set(g.x,g.y,g.z),X.compose(T,F,D),R.setMatrixAt(M,X),B.set(g.c),R.setColorAt(M,B),M++}R.count=M,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0);for(const g of Ye){g.t+=c,g.y+=g.vy*c,g.vy*=.92;const p=tt(g.x,g.y,g.z);g.el.style.transform=`translate(${p.x}px, ${p.y}px) translate(-50%,-100%)`,g.el.style.opacity=String(Math.min(1,(g.life-g.t)/.25)),g.t>=g.life&&o.freeLabel(g.el)}Ye=Ye.filter(g=>g.t<g.life)}function nn(c){var M,g;for(const p of $.gates){p.opening&&!p.open&&(p.bars.position.y-=c*3,p.bars.position.y<-2.2&&(p.open=!0,p.bars.visible=!1));const U=tt(p.x,3.1,p.z);p.label.style.transform=`translate(${U.x}px, ${U.y}px) translate(-50%,-100%)`,p.label.style.opacity=$.cleared?"1":"0.55"}for(const p of $.special){if(p.label&&!p.done){const U=tt(p.x,1.9,p.z);p.label.style.transform=`translate(${U.x}px, ${U.y}px) translate(-50%,-100%)`}p.mesh&&p.kind==="pedestal"&&(p.mesh.rotation.y+=c*1.5),p.kind==="campfire"||(M=$.camps)!=null&&M.length}for(const p of[...$.camps,...$.special.filter(U=>U.kind==="campfire")])Math.random()<c*14&&Je.push({x:p.x+(Math.random()-.5)*.4,y:.25,z:p.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.4,vy:1.5+Math.random(),vz:(Math.random()-.5)*.4,life:.6,t:0,s:.14,c:Math.random()<.5?16742954:16765002});if((g=O.hold)!=null&&g.el){const p=tt(O.hold.x,1.2,O.hold.z);O.hold.el.style.transform=`translate(${p.x}px, ${p.y}px)`}}let Ie=0;function sn(c,M=!1){const g=innerWidth/innerHeight,p=g<1,U=p?11:Math.min(16,9.5+g*3.6),j=Ie||U/2/(Math.tan(Ll.degToRad(s.fov/2))*g),oe=j*.74,fe=j*.67;n.fog.near=j+6,n.fog.far=j+40;let pe=0,de=0;O&&(pe=ni(O.x,-$n/2+(p?4:7),$n/2-(p?4:7)),de=ni(O.z-.8,-An/2+3,An/2-4));const Xe=M?1:Math.min(1,c*5);ut.x=bs(ut.x,pe,Xe),ut.z=bs(ut.z,de,Xe),pt.set(ut.x,oe,ut.z+fe),s.position.copy(pt),je>0&&(s.position.x+=(Math.random()-.5)*je,s.position.y+=(Math.random()-.5)*je,je=Math.max(0,je-c*1.5)),s.lookAt(ut.x,0,ut.z)}function mt(c){o.setHearts(O.hp,L.stats.maxHp,O.shieldLeft),o.setGold(L.gold),o.setCooldown("btn-roll",O.rollCd/L.stats.rollCd),o.setCooldown("btn-smoke",O.smokeCd/L.stats.smokeCd),o.tick(c)}let hn=performance.now();function wn(c){requestAnimationFrame(wn);let M=Math.min(.05,(c-hn)/1e3);if(hn=c,A=M,Qe+=M,G==="play"&&L){kt>0&&(kt-=M,M*=.08);const g=tt(O.x,1,O.z);h.update(g),$.rewardPending=()=>ie.some(p=>p.kind==="orb"),fa(M),G==="play"&&(Re(M),Be(M),Ge(M),Xt(M),Ft(M),nn(M)),sn(M),O&&mt(M),Tt(M)}else G==="menu"?($t&&$t.visible&&(ur(),Is(M),Tt(M)),o.tick(M)):(O&&(sn(M),Tt(M)),o.tick(M));t.render(n,s)}function kn(){const c=innerWidth,M=innerHeight;t.setSize(c,M,!1),s.aspect=c/M,s.fov=40,s.far=200,s.updateProjectionMatrix()}addEventListener("resize",kn),kn(),document.getElementById("btn-pause").addEventListener("click",c=>{c.stopPropagation(),Qn()}),document.addEventListener("visibilitychange",()=>{document.hidden&&G==="play"&&Qn()}),addEventListener("keydown",c=>{(c.code==="Escape"||c.code==="KeyP")&&(G==="play"?Qn():G==="paused"&&At())});function Qn(){G==="play"&&(G="paused",h.clearSticks(),o.pause({resume:At,muted:Fc,toggleMute:()=>Jg(!Fc()),quit:()=>{o.close(),G="play",Sn(!1)},info:`${L.map.name} · Bogen: ${Ki.find(c=>c.id===L.bow).name}${L.companion?" · "+_i.find(c=>c.id===L.companion).name:""}<br/>Gold im Beutel: ${Math.round(L.gold)}`}))}function At(){o.close(),G="play",hn=performance.now()}On(),Us(),Jn="title",o.title(()=>{Ss(),Bi()}),requestAnimationFrame(wn),window.__game={ready:!0,get state(){return G},get run(){return L},get enemies(){return me},get player(){return O},get pickups(){return ie},get room(){return $},startRun:()=>{Ss(),Y()},enterRoom:c=>{L.depth=c==="boss"?10:L.depth,Ae(c)},save:()=>l,openCards:ze,killAll:()=>{for(const c of[...me])ae(c,9999,{dot:!0})},cam:c=>{Ie=c}}}tx();
